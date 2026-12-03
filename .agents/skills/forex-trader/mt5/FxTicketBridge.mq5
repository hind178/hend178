//+------------------------------------------------------------------+
//| FxTicketBridge.mq5                                               |
//| Part of the forex-trader skill.                                  |
//|                                                                  |
//| Opens ONLY the trades you approved with:                         |
//|   fx.py ticket approve --reply "yes"                             |
//| fx.py writes each approved ticket to fx_signals.csv in the       |
//| terminal's shared folder (File > Open Data Folder, then up to    |
//| Terminal/Common/Files). This EA reads it, re-checks the ticket   |
//| against the live market, sends it once, closes it at the flat-by |
//| time and writes what happened to fx_results.csv for             |
//|   fx.py ticket sync                                              |
//|                                                                  |
//| It never invents a trade, never sizes up, never moves a stop.    |
//| Real-money accounts are refused unless AllowLive = true AND the  |
//| ticket itself was approved as live (config "paper": false).      |
//+------------------------------------------------------------------+
#property copyright "forex-trader skill"
#property version   "1.00"
#property description "Executes only tickets approved in fx.py. Demo accounts only unless AllowLive=true."

#include <Trade/Trade.mqh>

input bool   Enabled         = true;            // master switch
input bool   AllowLive       = false;           // allow a REAL-money account
input string SignalsFile     = "fx_signals.csv"; // in Terminal/Common/Files
input string ResultsFile     = "fx_results.csv";
input string DoneFile        = "fx_done.csv";
input string SymbolPrefix    = "";              // broker symbol prefix, if any
input string SymbolSuffix    = "";              // e.g. ".m" or "m" for EURUSD.m / EURUSDm
input string SymbolMap       = "";              // exact names, e.g. "XAUUSD=GOLD;XAGUSD=SILVER"
input double MaxRiskPercent  = 2.0;             // refuse if the loss at SL > this % of equity
input double MaxLots         = 2.0;             // refuse anything bigger
input double MaxSpreadPips   = 3.0;             // wait while the spread is wider (if the ticket sets none)
input int    SlippagePoints  = 20;              // max slippage for the market order
input int    PollSeconds     = 2;
input bool   CloseAtFlatTime = true;            // close at the ticket's flat-by time
input long   Magic           = 178178;

struct Signal
  {
   string   id;
   string   fp;
   string   pair;
   string   side;
   double   lots;
   double   entry;
   double   sl;
   double   tp;
   double   maxdev;
   datetime expires;
   datetime flat;
   string   mode;
   double   pip;        // pip size from fx.py: 0.0001, 0.01 for JPY, 0.10 for gold
   double   maxspread;  // spread limit in pips from fx.py's config
  };

struct Tracked
  {
   string   id;
   string   fp;
   ulong    pos;
   datetime flat;
  };

CTrade   trade;
string   g_done[];
Tracked  g_track[];
string   g_wait_id  = "";
string   g_wait_why = "";

//+------------------------------------------------------------------+
int OnInit()
  {
   trade.SetExpertMagicNumber(Magic);
   trade.SetDeviationInPoints(SlippagePoints);
   if(!FileIsExist(ResultsFile, FILE_COMMON))
      AppendLine(ResultsFile, "id,fingerprint,event,time_utc,position,price,lots,profit,note");
   LoadDone();
   RebuildTracking();
   EventSetTimer(PollSeconds < 1 ? 1 : PollSeconds);
   PrintFormat("FxTicketBridge: %s account %I64d, live trading %s, watching %s, %d open trade(s) tracked",
               IsDemo() ? "DEMO" : "REAL", AccountInfoInteger(ACCOUNT_LOGIN),
               AllowLive ? "ALLOWED" : "blocked", SignalsFile, ArraySize(g_track));
   return(INIT_SUCCEEDED);
  }

void OnDeinit(const int reason) { EventKillTimer(); }

void OnTimer()
  {
   if(!Enabled)
      return;
   ProcessSignals();
   ManageTracked();
  }

//+------------------------------------------------------------------+
bool IsDemo() { return(AccountInfoInteger(ACCOUNT_TRADE_MODE) == ACCOUNT_TRADE_MODE_DEMO); }

void AppendLine(const string file, const string line)
  {
   int h = FileOpen(file, FILE_READ | FILE_WRITE | FILE_TXT | FILE_ANSI | FILE_COMMON |
                    FILE_SHARE_READ | FILE_SHARE_WRITE);
   if(h == INVALID_HANDLE)
     {
      PrintFormat("FxTicketBridge: cannot open %s (error %d)", file, GetLastError());
      return;
     }
   FileSeek(h, 0, SEEK_END);
   FileWriteString(h, line + "\r\n");
   FileClose(h);
  }

int ReadLines(const string file, string &lines[])
  {
   ArrayResize(lines, 0);
   if(!FileIsExist(file, FILE_COMMON))
      return(0);
   int h = FileOpen(file, FILE_READ | FILE_TXT | FILE_ANSI | FILE_COMMON | FILE_SHARE_READ | FILE_SHARE_WRITE);
   if(h == INVALID_HANDLE)
      return(0);
   while(!FileIsEnding(h))
     {
      string s = FileReadString(h);
      StringTrimLeft(s);
      StringTrimRight(s);
      if(StringLen(s) == 0)
         continue;
      int n = ArraySize(lines);
      ArrayResize(lines, n + 1);
      lines[n] = s;
     }
   FileClose(h);
   return(ArraySize(lines));
  }

void LoadDone()
  {
   string lines[];
   int n = ReadLines(DoneFile, lines);
   ArrayResize(g_done, n);
   for(int i = 0; i < n; i++)
      g_done[i] = lines[i];
  }

bool IsDone(const string id)
  {
   for(int i = 0; i < ArraySize(g_done); i++)
      if(g_done[i] == id)
         return(true);
   return(false);
  }

void MarkDone(const string id)
  {
   int n = ArraySize(g_done);
   ArrayResize(g_done, n + 1);
   g_done[n] = id;
   AppendLine(DoneFile, id);
  }

void Result(const string id, const string fp, const string ev, const ulong pos,
            const double price, const double lots, const double profit, string note)
  {
   StringReplace(note, ",", ";");
   AppendLine(ResultsFile, StringFormat("%s,%s,%s,%I64d,%I64u,%.5f,%.2f,%.2f,%s",
                                        id, fp, ev, (long)TimeGMT(), pos, price, lots, profit, note));
  }

// Final answer for a ticket: it is never looked at again.
void Finish(Signal &s, const string ev, const string why)
  {
   MarkDone(s.id);
   Result(s.id, s.fp, ev, 0, 0, s.lots, 0, why);
   PrintFormat("FxTicketBridge: %s %s %s: %s", s.id, s.pair, ev, why);
  }

// Not now, maybe in a moment (until the ticket expires).
void Wait(Signal &s, const string why)
  {
   if(g_wait_id != s.id || g_wait_why != why)
      PrintFormat("FxTicketBridge: %s %s waiting: %s", s.id, s.pair, why);
   g_wait_id  = s.id;
   g_wait_why = why;
  }

// fx.py's name -> the broker's name: SymbolMap first, else prefix + name + suffix.
string BrokerSymbol(const string pair)
  {
   string items[];
   int n = StringSplit(SymbolMap, ';', items);
   for(int i = 0; i < n; i++)
     {
      string kv[];
      if(StringSplit(items[i], '=', kv) == 2)
        {
         string k = kv[0], v = kv[1];
         StringTrimLeft(k);
         StringTrimRight(k);
         StringTrimLeft(v);
         StringTrimRight(v);
         if(k == pair && StringLen(v) > 0)
            return(v);
        }
     }
   return(SymbolPrefix + pair + SymbolSuffix);
  }

bool ParseSignal(const string line, Signal &s)
  {
   string f[];
   if(StringSplit(line, ',', f) < 12 || f[0] == "id")
      return(false);
   s.id      = f[0];
   s.fp      = f[1];
   s.pair    = f[2];
   s.side    = f[3];
   s.lots    = StringToDouble(f[4]);
   s.entry   = StringToDouble(f[5]);
   s.sl      = StringToDouble(f[6]);
   s.tp      = StringToDouble(f[7]);
   s.maxdev  = StringToDouble(f[8]);
   s.expires = (datetime)StringToInteger(f[9]);
   s.flat    = (datetime)StringToInteger(f[10]);
   s.mode    = f[11];
   s.pip       = (ArraySize(f) > 12) ? StringToDouble(f[12]) : 0.0;
   s.maxspread = (ArraySize(f) > 13) ? StringToDouble(f[13]) : 0.0;
   return(StringLen(s.id) > 0);
  }

void ProcessSignals()
  {
   string lines[];
   int n = ReadLines(SignalsFile, lines);
   for(int i = 0; i < n; i++)
     {
      Signal s;
      if(!ParseSignal(lines[i], s) || IsDone(s.id))
         continue;
      Execute(s);
     }
  }

//+------------------------------------------------------------------+
void Execute(Signal &s)
  {
   if(TimeGMT() > s.expires)
     {
      Finish(s, "EXPIRED", "not sent before it expired" +
             (g_wait_id == s.id ? " (last: " + g_wait_why + ")" : ""));
      return;
     }
   bool demo = IsDemo();
   if(!demo && !AllowLive)
     {
      Finish(s, "REFUSED", "real-money account and AllowLive=false");
      return;
     }
   if(!demo && s.mode != "live")
     {
      Finish(s, "REFUSED", "ticket was approved for demo but this is a real-money account");
      return;
     }
   if(s.side != "long" && s.side != "short")
     {
      Finish(s, "REFUSED", "unknown side " + s.side);
      return;
     }
   string sym = BrokerSymbol(s.pair);
   if(!SymbolSelect(sym, true))
     {
      Finish(s, "REFUSED", "symbol " + sym + " not found: set SymbolPrefix/SymbolSuffix or SymbolMap");
      return;
     }
   if(!TerminalInfoInteger(TERMINAL_TRADE_ALLOWED) || !MQLInfoInteger(MQL_TRADE_ALLOWED))
     {
      Wait(s, "Algo Trading is switched off");
      return;
     }
   MqlTick tk;
   if(!SymbolInfoTick(sym, tk) || tk.bid <= 0 || tk.ask <= 0)
     {
      Wait(s, "no price yet");
      return;
     }
   int    digits = (int)SymbolInfoInteger(sym, SYMBOL_DIGITS);
   double point  = SymbolInfoDouble(sym, SYMBOL_POINT);
   double pip    = (s.pip > 0) ? s.pip : ((digits == 3 || digits == 5) ? point * 10.0 : point);
   double spmax  = (s.maxspread > 0) ? s.maxspread : MaxSpreadPips;
   bool   buy    = (s.side == "long");
   double price  = buy ? tk.ask : tk.bid;
   double spread = (tk.ask - tk.bid) / pip;
   if(spread > spmax)
     {
      Wait(s, StringFormat("spread %.1f pips is over %.1f", spread, spmax));
      return;
     }
   // no chasing: the price may not have run past the planned entry by more than maxdev
   double ran = (buy ? price - s.entry : s.entry - price) / pip;
   if(ran > s.maxdev)
     {
      Finish(s, "REFUSED", StringFormat("price %s ran %.1f pips past the entry %s (limit %.1f): re-plan",
                                        DoubleToString(price, digits), ran, DoubleToString(s.entry, digits), s.maxdev));
      return;
     }
   double lvl = (double)SymbolInfoInteger(sym, SYMBOL_TRADE_STOPS_LEVEL) * point;
   double sl  = NormalizeDouble(s.sl, digits);
   double tp  = NormalizeDouble(s.tp, digits);
   if(buy ? (tk.bid - sl <= lvl) : (sl - tk.ask <= lvl))
     {
      Finish(s, "REFUSED", "the price is at or through the stop loss " + DoubleToString(sl, digits));
      return;
     }
   if(buy ? (tp - tk.ask <= lvl) : (tk.bid - tp <= lvl))
     {
      Finish(s, "REFUSED", "the price is at or past the take profit " + DoubleToString(tp, digits));
      return;
     }
   double step = SymbolInfoDouble(sym, SYMBOL_VOLUME_STEP);
   double vmin = SymbolInfoDouble(sym, SYMBOL_VOLUME_MIN);
   double vmax = SymbolInfoDouble(sym, SYMBOL_VOLUME_MAX);
   double lots = NormalizeDouble(MathFloor(s.lots / step + 1e-9) * step, 2);
   if(lots < vmin || lots > vmax || lots > MaxLots)
     {
      Finish(s, "REFUSED", StringFormat("%.2f lots is outside %.2f to %.2f (MaxLots %.2f)",
                                        s.lots, vmin, vmax, MaxLots));
      return;
     }
   ENUM_ORDER_TYPE ot = buy ? ORDER_TYPE_BUY : ORDER_TYPE_SELL;
   double loss = 0, margin = 0;
   if(!OrderCalcProfit(ot, sym, lots, price, sl, loss) || !OrderCalcMargin(ot, sym, lots, price, margin))
     {
      Wait(s, "could not compute the risk yet");
      return;
     }
   double equity = AccountInfoDouble(ACCOUNT_EQUITY);
   if(-loss > equity * MaxRiskPercent / 100.0)
     {
      Finish(s, "REFUSED", StringFormat("loss at the stop %.2f is over %.1f%% of equity %.2f",
                                        -loss, MaxRiskPercent, equity));
      return;
     }
   if(margin > AccountInfoDouble(ACCOUNT_MARGIN_FREE))
     {
      Finish(s, "REFUSED", StringFormat("not enough free margin (needs %.2f)", margin));
      return;
     }

   // At most once: the ticket is marked done BEFORE sending, so a crash or
   // restart can never send it twice.
   MarkDone(s.id);
   trade.SetTypeFillingBySymbol(sym);
   string cmt = "fx-" + StringSubstr(s.fp, 0, 6);
   bool ok = buy ? trade.Buy(lots, sym, 0.0, sl, tp, cmt) : trade.Sell(lots, sym, 0.0, sl, tp, cmt);
   uint rc = trade.ResultRetcode();
   if(!ok || (rc != TRADE_RETCODE_DONE && rc != TRADE_RETCODE_DONE_PARTIAL && rc != TRADE_RETCODE_PLACED))
     {
      string why = StringFormat("broker said %u %s", rc, trade.ResultRetcodeDescription());
      Result(s.id, s.fp, "ERROR", 0, 0, lots, 0, why);
      PrintFormat("FxTicketBridge: %s %s ERROR: %s", s.id, s.pair, why);
      return;
     }
   ulong pos  = 0;
   ulong deal = trade.ResultDeal();
   if(deal > 0 && HistoryDealSelect(deal))
      pos = (ulong)HistoryDealGetInteger(deal, DEAL_POSITION_ID);
   if(pos == 0)
      pos = trade.ResultOrder();
   Result(s.id, s.fp, "OPENED", pos, trade.ResultPrice(), trade.ResultVolume(), 0, cmt);
   PrintFormat("FxTicketBridge: %s OPENED %s %.2f %s at %s, SL %s, TP %s", s.id, buy ? "BUY" : "SELL",
               trade.ResultVolume(), sym, DoubleToString(trade.ResultPrice(), digits),
               DoubleToString(sl, digits), DoubleToString(tp, digits));
   Track(s.id, s.fp, pos, s.flat);
  }

//+------------------------------------------------------------------+
void Track(const string id, const string fp, const ulong pos, const datetime flat)
  {
   int n = ArraySize(g_track);
   ArrayResize(g_track, n + 1);
   g_track[n].id   = id;
   g_track[n].fp   = fp;
   g_track[n].pos  = pos;
   g_track[n].flat = flat;
  }

void Untrack(const int i)
  {
   int n = ArraySize(g_track);
   for(int k = i; k < n - 1; k++)
      g_track[k] = g_track[k + 1];
   ArrayResize(g_track, n - 1);
  }

string ReasonText(const long r)
  {
   if(r == DEAL_REASON_SL)     return("stop");
   if(r == DEAL_REASON_TP)     return("target");
   if(r == DEAL_REASON_EXPERT) return("flat-by");
   if(r == DEAL_REASON_SO)     return("stop-out");
   return("manual");
  }

void ManageTracked()
  {
   datetime now = TimeGMT();
   for(int i = ArraySize(g_track) - 1; i >= 0; i--)
     {
      ulong pos = g_track[i].pos;
      if(PositionSelectByTicket(pos))
        {
         if(CloseAtFlatTime && g_track[i].flat > 0 && now >= g_track[i].flat)
           {
            if(trade.PositionClose(pos, SlippagePoints))
               PrintFormat("FxTicketBridge: %s closed at the flat-by time", g_track[i].id);
           }
         continue;
        }
      if(!HistorySelectByPosition(pos))
         continue;
      double profit = 0, exitp = 0, vol = 0;
      long   reason = -1;
      bool   closed = false;
      int    nd     = HistoryDealsTotal();
      for(int k = 0; k < nd; k++)
        {
         ulong d = HistoryDealGetTicket(k);
         profit += HistoryDealGetDouble(d, DEAL_PROFIT) + HistoryDealGetDouble(d, DEAL_SWAP) +
                   HistoryDealGetDouble(d, DEAL_COMMISSION) + HistoryDealGetDouble(d, DEAL_FEE);
         long entry = HistoryDealGetInteger(d, DEAL_ENTRY);
         if(entry == DEAL_ENTRY_OUT || entry == DEAL_ENTRY_OUT_BY)
           {
            exitp  = HistoryDealGetDouble(d, DEAL_PRICE);
            vol   += HistoryDealGetDouble(d, DEAL_VOLUME);
            reason = HistoryDealGetInteger(d, DEAL_REASON);
            closed = true;
           }
        }
      if(!closed)
         continue;
      Result(g_track[i].id, g_track[i].fp, "CLOSED", pos, exitp, vol, profit, ReasonText(reason));
      PrintFormat("FxTicketBridge: %s CLOSED (%s), profit %.2f", g_track[i].id, ReasonText(reason), profit);
      Untrack(i);
     }
  }

// After a restart: every OPENED without a CLOSED is still ours to watch.
void RebuildTracking()
  {
   ArrayResize(g_track, 0);
   string res[], sig[];
   int nr = ReadLines(ResultsFile, res);
   int ns = ReadLines(SignalsFile, sig);
   for(int i = 0; i < nr; i++)
     {
      string f[];
      if(StringSplit(res[i], ',', f) < 9 || f[2] != "OPENED")
         continue;
      bool closed = false;
      for(int k = i + 1; k < nr && !closed; k++)
        {
         string g[];
         if(StringSplit(res[k], ',', g) >= 9 && g[0] == f[0] && g[2] == "CLOSED")
            closed = true;
        }
      if(closed)
         continue;
      datetime flat = 0;
      for(int k = 0; k < ns; k++)
        {
         Signal s;
         if(ParseSignal(sig[k], s) && s.id == f[0])
            flat = s.flat;
        }
      Track(f[0], f[1], (ulong)StringToInteger(f[4]), flat);
     }
  }
//+------------------------------------------------------------------+
