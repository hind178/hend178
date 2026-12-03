---
name: forex-trader
description: >-
  Forex day-trading workflow for currency pairs, built on the Day Trader
  method: scan session breakouts (Asian range into the London open, London,
  New York and Tokyo opening ranges), check the economic calendar, plan the
  stop and target in pips before entering, replay the rest of the session
  10,000 times plus every past day the rule fired (the Time Machine), size
  the position in lots from a fixed risk per trade, run a PASS/BLOCK risk
  check (news blackout, spread, daily loss, margin, currency exposure,
  Friday cutoff, no chasing), then show a MetaTrader 5 ticket the user
  enters by hand after typing yes. Never places orders. Demo account first.
  Use when the user says "forex", "فوركس", "scan the pairs", "EURUSD
  setup", "London breakout", "Asian range", "how many lots", "lot size",
  "pip value", "حجم اللوت", "كم لوت", "خطة صفقة", "وقف الخسارة", "is there
  news on USD", "economic calendar", "الأخبار الاقتصادية", "simulate this
  trade", "time machine", "risk check", "my trading journal", or
  "adapt the day trader to forex".
argument-hint: "[command] [PAIR]"
---

# forex-trader

The Day Trader method (plan before you enter, size from the loss you accept,
replay before you risk, nothing goes through without a yes), rebuilt for
forex. One tool, `fx.py`, with one command per step. Everything lands in a
`forex/` folder in the user's project, and each step reads what the last one
wrote.

```
sessions -> scan -> calendar -> plan -> sim -> size -> risk -> ticket -> journal
```

`${CLAUDE_SKILL_DIR}` is this skill's folder. Standard-library Python 3.8+,
nothing to install. Run every command from the user's project folder.

```bash
F="python3 ${CLAUDE_SKILL_DIR}/fx.py"
$F init                                     # forex/config.json: balance, leverage, spreads, limits
$F sessions                                 # market open? which session window is live, in Baghdad time too
$F scan                                     # default setup on every configured pair -> forex/watchlist.json
$F scan --setup london-orb --pairs EURUSD,GBPUSD
$F calendar                                 # high-impact events for the pairs' currencies -> forex/calendar.json
$F plan GBPUSD --write                      # from today's trigger: stop range-mid, target 2R -> forex/plan.json
$F plan EURUSD --side short --entry 1.0850 --stop pips:20 --target 2R --write   # by hand
$F sim --write                              # Time Machine: 10,000 replays (seed 19) + history
$F size --write                             # lots from risk_pct -> forex/orders.json
$F risk --spread 1.2                        # PASS / BLOCK every rule; pass the live spread from MT5
$F ticket show                              # the ticket in plain words + the MT5 fields
$F ticket approve --index 1 --reply "<the user's words, verbatim>"
$F ticket result --id 1 --exit 1.08310      # or --pnl -9.60 from the MT5 statement
$F journal --out forex/journal.csv          # every trade, a CSV that opens in Excel
```

Common flags: `--now "2026-12-08 09:00" --tz london` pins the clock,
`--offline` uses only cached data, `--csv FILE` / `--csv-dir DIR` reads bars
exported from MetaTrader 5 instead of Yahoo, `--csv-tz mt5` (default: the
usual broker server clock, UTC+2 winter / UTC+3 summer) or a number of hours,
`--balance N`, `--dir forex`.

## The setups

| setup | range | entries | flat by |
| --- | --- | --- | --- |
| `asian-breakout` (default) | 00:00-07:00 London | 07:00-11:00 London | 16:00 London |
| `london-orb` | 08:00-08:30 London | 08:30-11:30 London | 16:00 London |
| `newyork-orb` | 08:00-08:30 New York | 08:30-11:30 New York | 16:00 New York |
| `tokyo-orb` | 09:00-09:30 Tokyo | 09:30-12:00 Tokyo | 15:00 Tokyo |

The trigger is the first completed 5-minute bar that CLOSES outside the
range, long above or short below (both by default; `--side`). DST for London
and New York is computed in code, so the sessions move correctly in March and
October/November. More setups can be added under `"setups"` in the config
with the same fields (`zone`, `range`, `window`, `flat`, `about`).

Stop rules: `range-mid` (default), `range-opposite`, `pips:N`, `atr:X` (X
times the daily ATR), `price:P`. Target rules: `2R` (default), `pips:N`,
`price:P`. A stop under 3x the spread is refused: the spread alone could hit it.

## What changed from the stock version, and why

| stocks (day-trader-skill) | forex (this skill) |
| --- | --- |
| NYSE 9:30-16:00 | 24 hours, Sunday 17:00 to Friday 17:00 New York; sessions instead of one open |
| long only | long and short: selling a pair is normal |
| shares, dollars | pips (0.0001, or 0.01 for JPY pairs), lots of 100,000 units, pip value converted to the account currency |
| no leverage | leverage is built in, so margin is a checked limit |
| 8-K filings, earnings | economic calendar: NFP, CPI, rate decisions, by currency |
| commissions | the spread is the cost; it is charged in R on every replay and in the size |
| one stock | currency exposure: long EURUSD and long GBPUSD are both short USD |
| close of day | flat by the session end, and no new trades after Friday 12:00 New York (weekend gap) |
| Alpaca MCP order | a MetaTrader 5 ticket the user enters by hand; this tool has no broker connection |

## Rules for Claude

1. **Never place, or claim to place, an order.** The ticket is entered by the
   user in MetaTrader. Never ask for broker passwords or API keys in chat.
2. **Order of steps.** `risk` must PASS the exact order (matched by
   fingerprint, same trading day) before `ticket approve`. If anything in the
   order changes, run `size` and `risk` again.
3. **The yes is the user's.** Pass the user's reply to `--reply` word for
   word. Only a plain yes counts ("yes", "نعم", "موافق"...). "Yes but half
   the size" is not a yes: re-size and ask again. Never approve on your own.
4. **Do not loosen a limit to make a trade fit.** If `size` refuses or `risk`
   blocks, say why and stop. Change the config only when the user asks for
   that change, and say what it does.
5. **Demo first.** `"paper": true` is the default and the ticket says DEMO.
   If the user turns it off, remind them once what live money means.
6. **Say what the numbers are.** The Time Machine is a resampling of the
   pair's own recent bars, not a forecast: it knows nothing about a central
   bank surprise tomorrow. History rows are a small sample. Report the
   verdict line as it is, including "close to a coin flip".
7. **Speak the user's language.** The tool prints English; explain it in the
   language the user writes in (Arabic for this user), keeping the numbers,
   pair names and MT5 field names as printed. Show times in the display zone
   (Baghdad by default) as the tool does.
8. **News is a rule, not a footnote.** If no calendar is loaded, say so
   plainly and suggest checking one before entering.

## Data

- **Prices:** Yahoo Finance chart JSON, `PAIR=X`, 5-minute bars for 60 days.
  Free, unofficial, indicative mid prices without the spread, and it can lag.
  Cached for 2 minutes in `forex/cache/`.
- **Better: the user's broker bars.** In MT5: View > Symbols > Bars, pick the
  pair and M5, set the dates (60 days or more), Request, then Export. Save as
  `PAIR_M5.csv` in one folder and pass `--csv-dir thatfolder`. Then sessions,
  ranges and the replays use the broker's own prices.
- **Calendar:** the weekly JSON behind ForexFactory's calendar
  (nfs.faireconomy.media), unofficial. If it fails, events can be listed by
  hand in `forex/events.json`:
  `[{"time": "2026-12-04T13:30:00Z", "currency": "USD", "impact": "High", "title": "NFP"}]`.
- **Spreads:** typical values in the config. Pass the live one with
  `risk --spread` before entering.

## Files

| file | written by | what |
| --- | --- | --- |
| `forex/config.json` | `init`, the user | account, pairs, spreads, plan defaults, risk limits |
| `forex/watchlist.json` | `scan` | each pair's state, range, trigger, ATR, news |
| `forex/calendar.json`, `forex/events.json` | `calendar`, the user | events |
| `forex/plan.json` | `plan` | entry, stop, target, methods, range, flat-by |
| `forex/timemachine.json` | `sim` | odds, R percentiles, history rows, verdict |
| `forex/orders.json` | `size` | the order with lots, risk, margin, fingerprint |
| `forex/state/risk.json` | `risk` | every verdict with its rules |
| `forex/state/journal.json` | `ticket` | approvals, results, P&L; counts trades and losses for the daily limits |

## Risk rules (config `risk`)

`risk_pct` 1 (sizing), `max_risk_pct` 2, `daily_loss_limit_pct` 3 (realized
loss today + open risk + this trade), `max_trades_per_day` 3, `min_rr` 1.5,
`max_margin_use_pct` 30, `max_same_currency` 2, `max_chase_r` 0.25 (the price
may not have run more than a quarter of the risk past the planned entry),
`news_impact` ["High"] with a blackout `news_before_min` 30 /
`news_after_min` 15, `block_news_during_trade` false (a warning instead),
`require_calendar` false, `friday_cutoff_ny` "12:00", `max_spread_pips`,
`blocked_pairs`. The trading day rolls over at 17:00 New York.

## Fine print

Not financial advice. Most retail traders lose money with leveraged forex;
the risk warnings EU-regulated brokers must publish typically put it at 60% to
80% of retail accounts. A stop is a plan,
not a guarantee: in fast news or over a weekend gap it can fill worse. The
size includes the typical spread, not slippage or swap. Results on Yahoo's
indicative prices can differ from the broker's. Method adapted from
github.com/Jakeschincariol/day-trader-skill (MIT); this code is new.

Tests (offline, generated data): `python3 -m unittest discover -s "${CLAUDE_SKILL_DIR}/tests" -v`
