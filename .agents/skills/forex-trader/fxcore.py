"""fxcore: the pure math of the forex-trader skill.

Standard library only, Python 3.8+. No network, no files: fx.py does those.
Every time is an aware UTC datetime or a UTC epoch second unless a name says
"local". A bar is a tuple (t, open, high, low, close), t = the bar's open time
in UTC epoch seconds.
"""
from __future__ import annotations

import hashlib
import json
import math
import random
from datetime import date, datetime, time, timedelta, timezone

UTC = timezone.utc
CONTRACT = 100_000          # units in one standard lot
BAR_SEC = 300               # 5-minute bars

# ------------------------------------------------------------------ pairs

# Market order of currencies: the earlier one is the base of the real pair.
CCY_ORDER = ["EUR", "GBP", "AUD", "NZD", "USD", "CAD", "CHF", "JPY"]


# Metals quoted against a currency, like a pair: XAUUSD = dollars per ounce.
# "pip" for gold is 0.10 dollar (10 points on the usual 2-digit MT5 quote);
# for silver 0.01. One lot is 100 oz of gold, 5,000 oz of silver.
METALS = {
    "XAU": {"name": "gold", "contract": 100, "pip": 0.10, "digits": 2, "yahoo": "GC=F"},
    "XAG": {"name": "silver", "contract": 5000, "pip": 0.01, "digits": 3, "yahoo": "SI=F"},
}
ALIASES = {"GOLD": "XAUUSD", "SILVER": "XAGUSD"}


def norm_pair(sym):
    s = str(sym).upper().replace("/", "").replace("_", "").replace("=X", "").strip()
    s = ALIASES.get(s, s)
    if len(s) != 6 or not s.isalpha():
        raise ValueError("not a currency pair or metal: %r (want six letters like EURUSD or XAUUSD)" % sym)
    return s


def split_pair(sym):
    s = norm_pair(sym)
    return s[:3], s[3:]


def metal(sym):
    """The metal's spec if `sym` is a metal (XAUUSD, XAGUSD), else None."""
    return METALS.get(split_pair(sym)[0])


def is_metal(sym):
    return metal(sym) is not None


def contract_size(sym):
    m = metal(sym)
    return m["contract"] if m else CONTRACT


def pip_size(sym):
    m = metal(sym)
    if m:
        return m["pip"]
    return 0.01 if split_pair(sym)[1] == "JPY" else 0.0001


def digits(sym):
    m = metal(sym)
    if m:
        return m["digits"]
    return 3 if split_pair(sym)[1] == "JPY" else 5


def unit_label(sym, units):
    """'5 oz of gold' or '6,000 EUR'."""
    m = metal(sym)
    if m:
        return "%s oz of %s" % ("{:,}".format(units), m["name"])
    return "%s %s" % ("{:,}".format(units), split_pair(sym)[0])


def to_pips(sym, diff):
    return diff / pip_size(sym)


def floor_to(p, d):
    f = 10 ** d
    return math.floor(p * f + 1e-7) / f


def ceil_to(p, d):
    f = 10 ** d
    return math.ceil(p * f - 1e-7) / f


def fmt(sym, p):
    return ("%." + str(digits(sym)) + "f") % p


def market_name(c1, c2):
    """The pair as the market quotes it: market_name('USD','EUR') -> 'EURUSD'."""
    if c1 in CCY_ORDER and c2 in CCY_ORDER:
        return c1 + c2 if CCY_ORDER.index(c1) < CCY_ORDER.index(c2) else c2 + c1
    return c1 + c2


# ------------------------------------------------------------------ clocks
# DST rules written out so the tool needs no tz database (Windows Python
# has none without pip install tzdata).

def _last_sunday(year, month):
    nxt = date(year + 1, 1, 1) if month == 12 else date(year, month + 1, 1)
    d = nxt - timedelta(days=1)
    return d - timedelta(days=(d.weekday() - 6) % 7)


def _nth_sunday(year, month, n):
    d = date(year, month, 1)
    d += timedelta(days=(6 - d.weekday()) % 7)
    return d + timedelta(weeks=n - 1)


def london_offset(u):
    y = u.year
    start = datetime.combine(_last_sunday(y, 3), time(1), UTC)
    end = datetime.combine(_last_sunday(y, 10), time(1), UTC)
    return 1 if start <= u < end else 0


def newyork_offset(u):
    y = u.year
    start = datetime.combine(_nth_sunday(y, 3, 2), time(7), UTC)   # 2:00 EST
    end = datetime.combine(_nth_sunday(y, 11, 1), time(6), UTC)    # 2:00 EDT
    return -4 if start <= u < end else -5


ZONES = {
    "london": london_offset,
    "newyork": newyork_offset,
    "tokyo": lambda u: 9,
    "baghdad": lambda u: 3,      # Iraq, Kurdistan Region included: UTC+3, no DST
    "utc": lambda u: 0,
}
ZONE_LABEL = {"london": "London", "newyork": "New York", "tokyo": "Tokyo",
              "baghdad": "Baghdad", "utc": "UTC"}


def zone_offset(zone, u):
    if zone not in ZONES:
        raise ValueError("unknown zone %r (use one of %s)" % (zone, ", ".join(ZONES)))
    return ZONES[zone](u)


def to_local(u, zone):
    if isinstance(u, (int, float)):
        u = datetime.fromtimestamp(u, UTC)
    return (u + timedelta(hours=zone_offset(zone, u))).replace(tzinfo=None)


def to_utc(local, zone):
    """Local naive datetime in `zone` -> aware UTC datetime."""
    std = zone_offset(zone, datetime(local.year, 1, 15, tzinfo=UTC))
    guess = (local - timedelta(hours=std)).replace(tzinfo=UTC)
    off = zone_offset(zone, guess)
    u = (local - timedelta(hours=off)).replace(tzinfo=UTC)
    off2 = zone_offset(zone, u)
    if off2 != off:
        u = (local - timedelta(hours=off2)).replace(tzinfo=UTC)
    return u


def epoch(u):
    return int(u.timestamp())


def hm(s):
    h, m = str(s).split(":")
    return int(h) * 60 + int(m)


def market_status(u, sym=None):
    """(open?, reason). Forex runs Sunday 17:00 to Friday 17:00 New York time.
    Gold and silver open an hour later on Sunday (18:00) and stop for an hour
    every day, 17:00-18:00 New York."""
    ny = to_local(u, "newyork")
    wd, t = ny.weekday(), ny.time()
    met = sym is not None and is_metal(sym)
    opens = time(18) if met else time(17)
    if wd == 5 or (wd == 4 and t >= time(17)) or (wd == 6 and t < opens):
        return False, "weekend: reopens Sunday %s New York time" % opens.strftime("%H:%M")
    if (ny.month, ny.day) in ((12, 25), (1, 1)):
        return False, "holiday: most brokers are closed on %s" % ny.strftime("%b %d")
    if met and wd in (0, 1, 2, 3) and time(17) <= t < time(18):
        return False, "daily break: metals trade again at 18:00 New York time"
    return True, "open"


def fx_day(u):
    """The trading day a moment belongs to. A day ends 17:00 New York time,
    so Sunday evening belongs to Monday."""
    if isinstance(u, (int, float)):
        u = datetime.fromtimestamp(u, UTC)
    ny = to_local(u, "newyork")
    d = ny.date()
    if ny.time() >= time(17):
        d += timedelta(days=1)
    return d


# ------------------------------------------------------------------ setups

SETUPS = {
    "asian-breakout": {
        "zone": "london", "range": ["00:00", "07:00"], "window": ["07:00", "11:00"], "flat": "16:00",
        "about": "Asian-session range (00:00-07:00 London), then the first 5-minute close outside it "
                 "between 07:00 and 11:00 London. Flat by 16:00 London.",
    },
    "london-orb": {
        "zone": "london", "range": ["08:00", "08:30"], "window": ["08:30", "11:30"], "flat": "16:00",
        "about": "London opening range (08:00-08:30 London), first 5-minute close outside it by 11:30.",
    },
    "newyork-orb": {
        "zone": "newyork", "range": ["08:00", "08:30"], "window": ["08:30", "11:30"], "flat": "16:00",
        "about": "New York opening range (08:00-08:30 New York), first 5-minute close outside it by 11:30.",
    },
    "tokyo-orb": {
        "zone": "tokyo", "range": ["09:00", "09:30"], "window": ["09:30", "12:00"], "flat": "15:00",
        "about": "Tokyo opening range (09:00-09:30 Tokyo), first 5-minute close outside it by 12:00.",
    },
}


def session_times(setup, day):
    """Epoch seconds of range start/end, window end and flat-by for a local date."""
    z = setup["zone"]
    mid = datetime.combine(day, time())

    def at(s):
        return epoch(to_utc(mid + timedelta(minutes=hm(s)), z))

    return {"range_start": at(setup["range"][0]), "range_end": at(setup["range"][1]),
            "window_end": at(setup["window"][1]), "flat": at(setup["flat"])}


def local_days(bars, zone):
    """Distinct local dates (weekdays only) that have bars, sorted."""
    seen = sorted({to_local(b[0], zone).date() for b in bars})
    return [d for d in seen if d.weekday() < 5]


def evaluate(bars, setup, day, now=None, side="both", bar_sec=BAR_SEC, min_fill=0.8):
    """Run the range-breakout rule on one local day.

    state: weekend | no-data | range-forming | waiting | triggered | expired
    A bar counts only once complete (t + bar_sec <= now). The trigger is the
    first window bar that CLOSES beyond the range; entry = that close, at the
    bar's close time.
    """
    T = session_times(setup, day)
    out = dict(T, day=day.isoformat(), state=None, range_high=None, range_low=None,
               side=None, entry=None, entry_time=None, last=None)
    if day.weekday() >= 5:
        out["state"] = "weekend"
        return out

    def done(b):
        return now is None or b[0] + bar_sec <= now

    rb = [b for b in bars if T["range_start"] <= b[0] < T["range_end"] and done(b)]
    if rb:
        out["range_high"] = max(b[2] for b in rb)
        out["range_low"] = min(b[3] for b in rb)
        out["last"] = rb[-1][4]
    if now is not None and now < T["range_end"]:
        out["state"] = "range-forming"
        return out
    expected = (T["range_end"] - T["range_start"]) // bar_sec
    if len(rb) < expected * min_fill:
        out["state"] = "no-data"
        out["note"] = "%d of %d range bars" % (len(rb), expected)
        return out
    hi, lo = out["range_high"], out["range_low"]
    wb = [b for b in bars if T["range_end"] <= b[0] < T["window_end"] and done(b)]
    for b in wb:
        if side in ("long", "both") and b[4] > hi:
            out.update(state="triggered", side="long", entry=b[4], entry_time=b[0] + bar_sec)
            return out
        if side in ("short", "both") and b[4] < lo:
            out.update(state="triggered", side="short", entry=b[4], entry_time=b[0] + bar_sec)
            return out
    if wb:
        out["last"] = wb[-1][4]
    out["state"] = "expired" if (now is None or now >= T["window_end"]) else "waiting"
    return out


# ------------------------------------------------------------------ volatility

def daily_bars(bars, min_bars=100):
    """Group 5-minute bars into trading days (17:00 New York rollover)."""
    days = {}
    for b in bars:
        days.setdefault(fx_day(b[0]), []).append(b)
    out = []
    for d in sorted(days):
        bs = days[d]
        if len(bs) < min_bars:
            continue
        out.append((d, bs[0][1], max(x[2] for x in bs), min(x[3] for x in bs), bs[-1][4]))
    return out


def atr(daily, n=14, before=None):
    """Average true range of the last n full days before `before` (a date)."""
    ds = [x for x in daily if before is None or x[0] < before]
    if len(ds) < 6:
        return None
    trs = []
    for prev, cur in zip(ds, ds[1:]):
        pc = prev[4]
        trs.append(max(cur[2] - cur[3], abs(cur[2] - pc), abs(cur[3] - pc)))
    trs = trs[-n:]
    return sum(trs) / len(trs)


# ------------------------------------------------------------------ plan

def parse_method(s):
    s = str(s).strip().lower()
    if s in ("range-mid", "range-opposite"):
        return s, None
    if s.endswith("r") and s[:-1].replace(".", "", 1).isdigit():
        return "r", float(s[:-1])
    if ":" in s:
        k, v = s.split(":", 1)
        if k in ("pips", "atr", "price", "r"):
            return k, float(v)
    raise ValueError("unknown method %r (try range-mid, range-opposite, pips:20, atr:0.3, "
                     "price:1.0832, 2R)" % s)


def _sign(side):
    return 1 if side == "long" else -1


def stop_price(pair, side, entry, method, rng_high=None, rng_low=None, atr_val=None):
    kind, v = parse_method(method)
    sg = _sign(side)
    if kind == "range-mid":
        if rng_high is None:
            raise ValueError("range-mid needs the session range")
        p = (rng_high + rng_low) / 2
    elif kind == "range-opposite":
        if rng_high is None:
            raise ValueError("range-opposite needs the session range")
        p = rng_low if side == "long" else rng_high
    elif kind == "pips":
        p = entry - sg * v * pip_size(pair)
    elif kind == "atr":
        if not atr_val:
            raise ValueError("atr stop needs a daily ATR (not enough history)")
        p = entry - sg * v * atr_val
    elif kind == "price":
        p = v
    else:
        raise ValueError("%r is a target method, not a stop" % method)
    d = digits(pair)
    return floor_to(p, d) if side == "long" else ceil_to(p, d)


def target_price(pair, side, entry, stop, method):
    kind, v = parse_method(method)
    sg = _sign(side)
    if kind == "r":
        p = entry + sg * v * abs(entry - stop)
    elif kind == "pips":
        p = entry + sg * v * pip_size(pair)
    elif kind == "price":
        p = v
    else:
        raise ValueError("%r is a stop method, not a target" % method)
    d = digits(pair)
    # round toward the entry: the target you plan is never further than the math
    return floor_to(p, d) if side == "long" else ceil_to(p, d)


def check_plan(pair, side, entry, stop, target, spread_pips, min_stop_spreads=3.0):
    """Problems with a plan, as plain sentences. Empty list = fine."""
    probs = []
    sg = _sign(side)
    if stop is None:
        return ["no stop: every trade needs one"]
    if sg * (entry - stop) <= 0:
        probs.append("the stop %s is on the wrong side of the entry %s for a %s"
                     % (fmt(pair, stop), fmt(pair, entry), side))
    if target is not None and sg * (target - entry) <= 0:
        probs.append("the target %s is on the wrong side of the entry %s for a %s"
                     % (fmt(pair, target), fmt(pair, entry), side))
    sp = abs(to_pips(pair, entry - stop))
    if not probs and spread_pips and sp < min_stop_spreads * spread_pips:
        probs.append("the stop is %.1f pips away, under %.0f x the %.1f-pip spread: the spread alone "
                     "could stop you out" % (sp, min_stop_spreads, spread_pips))
    return probs


def r_multiple(side, entry, stop, exit_price):
    risk = abs(entry - stop)
    return _sign(side) * (exit_price - entry) / risk if risk else 0.0


def walk(bars, side, entry, stop, target):
    """Follow real bars after the entry. Stop wins a bar that touches both.
    A bar that opens past the stop fills at its open (a gap).
    Returns (outcome, exit_price, exit_t)."""
    for b in bars:
        t, o, h, l, c = b
        if side == "long":
            if o <= stop:
                return "stop", o, t
            if l <= stop:
                return "stop", stop, t
            if target is not None and h >= target:
                return "target", target, t
        else:
            if o >= stop:
                return "stop", o, t
            if h >= stop:
                return "stop", stop, t
            if target is not None and l <= target:
                return "target", target, t
    if not bars:
        return "flat", entry, None
    return "flat", bars[-1][4], bars[-1][0] + BAR_SEC


def history_methods(plan):
    """Stop/target rules that can be re-run on past days. A fixed price
    becomes the same distance in pips (stop) or the same R (target)."""
    sk, _ = parse_method(plan["stop_method"])
    stop_m = plan["stop_method"]
    if sk == "price":
        stop_m = "pips:%.1f" % abs(to_pips(plan["pair"], plan["entry"] - plan["stop"]))
    tk, _ = parse_method(plan["target_method"])
    tgt_m = plan["target_method"]
    if tk == "price":
        tgt_m = "%.2fR" % plan["target_r"]
    return stop_m, tgt_m


def replay_history(bars, setup, plan, days, spread_pips, daily=None):
    """Run the plan's own rule on each past day. Returns rows."""
    pair, side_rule = plan["pair"], plan.get("history_side", plan["side"])
    stop_m, tgt_m = history_methods(plan)
    daily = daily if daily is not None else daily_bars(bars)
    rows = []
    for d in days:
        ev = evaluate(bars, setup, d, now=None, side=side_rule)
        if ev["state"] != "triggered":
            continue
        a = atr(daily, before=fx_day(ev["entry_time"]))
        try:
            st = stop_price(pair, ev["side"], ev["entry"], stop_m, ev["range_high"], ev["range_low"], a)
            tg = target_price(pair, ev["side"], ev["entry"], st, tgt_m)
        except ValueError:
            continue
        if _sign(ev["side"]) * (ev["entry"] - st) <= 0:
            continue
        after = [b for b in bars if ev["entry_time"] <= b[0] < ev["flat"]]
        outcome, px, _ = walk(after, ev["side"], ev["entry"], st, tg)
        risk_pips = abs(to_pips(pair, ev["entry"] - st))
        r = r_multiple(ev["side"], ev["entry"], st, px)
        rows.append({"day": d.isoformat(), "side": ev["side"], "entry": ev["entry"], "stop": st,
                     "target": tg, "outcome": outcome, "exit": px, "r": r,
                     "r_net": r - spread_pips / risk_pips})
    return rows


def summarize(rows):
    n = len(rows)
    if not n:
        return {"n": 0}
    c = {k: sum(1 for r in rows if r["outcome"] == k) for k in ("target", "stop", "flat")}
    return {"n": n, "target": c["target"], "stop": c["stop"], "flat": c["flat"],
            "mean_r_net": sum(r["r_net"] for r in rows) / n,
            "win_share": sum(1 for r in rows if r["r_net"] > 0) / n}


# ------------------------------------------------------------------ time machine

def build_pool(bars, setup, days):
    """Ratios of each past bar to the bar before it, keyed by local minute of day.
    Only bars from the window start to flat-by of full past days."""
    z = setup["zone"]
    pool = {}
    for d in days:
        T = session_times(setup, d)
        seg = [b for b in bars if T["range_end"] - BAR_SEC <= b[0] < T["flat"]]
        for prev, b in zip(seg, seg[1:]):
            if b[0] - prev[0] != BAR_SEC or prev[4] <= 0:
                continue
            pc = prev[4]
            lt = to_local(b[0], z)
            key = lt.hour * 60 + lt.minute
            pool.setdefault(key, []).append((b[1] / pc, b[2] / pc, b[3] / pc, b[4] / pc))
    return pool


def simulate(plan, pool, setup, runs=10000, seed=19, window=2, spread_pips=0.0):
    """Replay the rest of the session `runs` times from the pair's own bars."""
    pair, side = plan["pair"], plan["side"]
    entry, stop, target = plan["entry"], plan["stop"], plan["target"]
    z = setup["zone"]
    start = int(math.ceil(plan["entry_time"] / BAR_SEC) * BAR_SEC)
    flat = plan["flat"]
    keys = []
    for t in range(start, flat, BAR_SEC):
        lt = to_local(t, z)
        keys.append(lt.hour * 60 + lt.minute)
    if not keys:
        raise ValueError("no time left before the flat-by time")
    allbars = [x for v in pool.values() for x in v]
    if len(allbars) < 50:
        raise ValueError("not enough past bars to replay (%d)" % len(allbars))
    choices = []
    for k in keys:
        s = []
        for dk in range(-window, window + 1):
            s.extend(pool.get(k + dk * 5, []))
        choices.append(s if len(s) >= 10 else allbars)
    rng = random.Random(seed)
    risk = abs(entry - stop)
    cost_r = spread_pips / abs(to_pips(pair, entry - stop))
    long_ = side == "long"
    counts = {"target": 0, "stop": 0, "flat": 0}
    rs = []
    for _ in range(runs):
        p = entry
        res = None
        for s in choices:
            ro, rh, rl, rc = s[rng.randrange(len(s))]
            o, h, l, c = p * ro, p * rh, p * rl, p * rc
            if long_:
                if o <= stop:
                    res = ("stop", o); break
                if l <= stop:
                    res = ("stop", stop); break
                if h >= target:
                    res = ("target", target); break
            else:
                if o >= stop:
                    res = ("stop", o); break
                if h >= stop:
                    res = ("stop", stop); break
                if l <= target:
                    res = ("target", target); break
            p = c
        if res is None:
            res = ("flat", p)
        counts[res[0]] += 1
        r = (res[1] - entry) / risk * (1 if long_ else -1)
        rs.append(r - cost_r)
    rs.sort()

    def pct(q):
        return rs[min(len(rs) - 1, int(q * len(rs)))]

    return {"runs": runs, "seed": seed, "bars_left": len(keys),
            "p_target": counts["target"] / runs, "p_stop": counts["stop"] / runs,
            "p_flat": counts["flat"] / runs, "mean_r_net": sum(rs) / runs,
            "p_profit": sum(1 for r in rs if r > 0) / runs, "cost_r": cost_r,
            "r_p10": pct(0.10), "r_p50": pct(0.50), "r_p90": pct(0.90)}


def verdict(mc, hist, target_r):
    """One honest line. Break-even win share for a target of R is 1/(1+R)."""
    be = 1 / (1 + target_r)
    decided = mc["p_target"] + mc["p_stop"]
    share = mc["p_target"] / decided if decided else 0
    gap = share - be
    if abs(gap) < 0.05:
        lean = "close to break-even"
    elif gap > 0:
        lean = "leans toward the target" if gap < 0.15 else "strongly toward the target"
    else:
        lean = "leans toward the stop" if gap > -0.15 else "strongly toward the stop"
    parts = ["Replays: %s (target first in %.0f%% of decided replays; break-even at %.0f%%), "
             "average %+.2fR after the spread." % (lean, 100 * share, 100 * be, mc["mean_r_net"])]
    if hist.get("n", 0) < 10:
        parts.append("History: only %d past fires, too few to judge." % hist.get("n", 0))
    else:
        parts.append("History: %d fires, %d target, %d stop, %d flat, average %+.2fR after the spread."
                     % (hist["n"], hist["target"], hist["stop"], hist["flat"], hist["mean_r_net"]))
    m, h = mc["mean_r_net"], hist.get("mean_r_net") if hist.get("n", 0) >= 10 else None
    if h is not None and m > 0.1 and h > 0.1:
        parts.append("Verdict: positive in both, which is still a small sample. Paper trade it first.")
    elif (h is not None and h < -0.1 and m <= 0) or (m < -0.1 and (h is None or h <= 0)):
        parts.append("Verdict: the odds and the costs work against this plan. Skip it or change it.")
    else:
        parts.append("Verdict: close to a coin flip after costs. That is the point of looking first.")
    return " ".join(parts)


# ------------------------------------------------------------------ money

def convert(amount, frm, to, rates):
    """Convert with market rates: rates = {'EURUSD': 1.08, 'USDJPY': 150.2, ...}."""
    if frm == to:
        return amount
    if frm + to in rates:
        return amount * rates[frm + to]
    if to + frm in rates:
        return amount / rates[to + frm]
    if "USD" not in (frm, to):
        try:
            return convert(convert(amount, frm, "USD", rates), "USD", to, rates)
        except KeyError:
            pass
    raise KeyError("need a %s rate to convert %s to %s" % (market_name(frm, to), frm, to))


def needed_rates(pair, account):
    base, quote = split_pair(pair)
    need = []
    for c in (quote, base):
        if c in METALS:          # valued through its own quote (XAU -> USD -> account)
            continue
        if c != account and market_name(c, account) != norm_pair(pair):
            need.append(market_name(c, account))
    return list(dict.fromkeys(need))


def pip_value(pair, account, rates, lots=1.0):
    """Value of one pip on `lots` lots, in the account currency."""
    quote = split_pair(pair)[1]
    return contract_size(pair) * lots * pip_size(pair) * convert(1.0, quote, account, rates)


def margin(pair, account, rates, lots, leverage):
    base = split_pair(pair)[0]
    return contract_size(pair) * lots * convert(1.0, base, account, rates) / leverage


def size_position(pair, entry, stop, account, rates, risk_amount, spread_pips,
                  lot_step=0.01, min_lot=0.01, max_lots=None, leverage=100,
                  margin_budget=None):
    """Lots so the loss at the stop (plus the spread) fits risk_amount.
    Returns dict with lots (0 = refused) and which limit decided."""
    rates = dict(rates)
    rates.setdefault(norm_pair(pair), entry)
    stop_pips = abs(to_pips(pair, entry - stop))
    pv = pip_value(pair, account, rates)
    loss_per_lot = (stop_pips + spread_pips) * pv
    mpl = margin(pair, account, rates, 1.0, leverage)
    caps = {"risk": risk_amount / loss_per_lot}
    if max_lots:
        caps["max lots"] = max_lots
    if margin_budget is not None:
        caps["margin"] = margin_budget / mpl
    decided = min(caps, key=caps.get)
    raw = caps[decided]
    steps = math.floor(raw / lot_step + 1e-9)
    lots = round(steps * lot_step, 2)
    out = {"lots": lots, "decided_by": decided, "stop_pips": stop_pips, "pip_value_per_lot": pv,
           "loss_per_lot": loss_per_lot, "margin_per_lot": mpl, "caps": caps}
    if lots < min_lot:
        out["lots"] = 0.0
        out["refused"] = ("even the minimum %.2f lot loses %.2f %s at this %.1f-pip stop (spread included), "
                          "over the %.2f %s allowed" % (min_lot, loss_per_lot * min_lot, account,
                                                       stop_pips, risk_amount, account)
                          if decided == "risk" else
                          "the %s limit allows only %.3f lots, under the %.2f minimum" % (decided, raw, min_lot))
        return out
    out["loss_at_stop"] = lots * loss_per_lot
    out["margin"] = lots * mpl
    out["units"] = int(round(lots * contract_size(pair)))
    return out


def fingerprint(order):
    keys = ("pair", "side", "lots", "entry", "stop", "target", "day")
    blob = json.dumps({k: order.get(k) for k in keys}, sort_keys=True)
    return hashlib.sha256(blob.encode()).hexdigest()[:12]


def exposure(positions):
    """Signed count per currency: long EURUSD = EUR +1, USD -1."""
    ex = {}
    for p in positions:
        base, quote = split_pair(p["pair"])
        s = _sign(p["side"])
        ex[base] = ex.get(base, 0) + s
        ex[quote] = ex.get(quote, 0) - s
    return ex


# ------------------------------------------------------------------ news

def events_for(events, pair, start, end, impacts):
    """Calendar events touching either currency of `pair` with start <= t <= end."""
    base, quote = split_pair(pair)
    imp = {i.lower() for i in impacts}
    out = []
    for e in events:
        cur = str(e.get("currency", "")).upper()
        if cur not in (base, quote, "ALL"):
            continue
        if str(e.get("impact", "")).lower() not in imp:
            continue
        t = e["t"]
        if start <= t <= end:
            out.append(e)
    return sorted(out, key=lambda e: e["t"])


YES_WORDS = {"yes", "y", "yes.", "yes!", "نعم", "اي", "أي", "ايوه", "موافق", "موافقة", "confirm", "approved"}


def is_yes(reply):
    """Only a plain yes counts. 'yes but smaller' is not a yes for this order."""
    r = " ".join(str(reply).strip().lower().split())
    return r in YES_WORDS
