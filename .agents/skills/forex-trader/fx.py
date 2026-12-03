#!/usr/bin/env python3
"""forex-trader: a session-breakout day-trading workflow for forex pairs.

    sessions -> scan -> calendar -> plan -> sim -> size -> risk -> ticket -> journal

Nothing here places an order. It writes files in ./forex/ and prints tickets
you enter yourself in MetaTrader (demo account first). Standard library only.
Run `python3 fx.py <command> -h` for the flags of each command.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import shutil
import sys
import time as _time
from datetime import date, datetime, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import fxcore as fc  # noqa: E402
import fxdata as fd  # noqa: E402

# ------------------------------------------------------------------ plumbing


class Stop(Exception):
    """A plain-language refusal: printed, exit code 1."""


def path(args, *parts):
    return os.path.join(args.dir, *parts)


def read_json(p, default=None):
    if not os.path.exists(p):
        return default
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def write_json(p, obj):
    os.makedirs(os.path.dirname(p) or ".", exist_ok=True)
    tmp = p + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False, default=str)
    os.replace(tmp, p)


def merge(a, b):
    out = dict(a)
    for k, v in (b or {}).items():
        out[k] = merge(out[k], v) if isinstance(v, dict) and isinstance(out.get(k), dict) else v
    return out


def load_config(args):
    base = read_json(os.path.join(HERE, "config.example.json"))
    user = read_json(args.config or path(args, "config.json"), {})
    cfg = merge(base, user)
    if args.balance is not None:
        cfg["account"]["balance"] = args.balance
    return cfg


def now_of(args):
    if args.now:
        try:
            local = datetime.strptime(args.now, "%Y-%m-%d %H:%M")
        except ValueError:
            raise Stop('--now wants "YYYY-MM-DD HH:MM" (in --tz, default london)')
        return fc.epoch(fc.to_utc(local, args.tz))
    return int(_time.time())


def setup_of(cfg, name):
    allsets = merge(fc.SETUPS, cfg.get("setups") or {})
    name = name or cfg.get("default_setup", "asian-breakout")
    if name not in allsets:
        raise Stop("unknown setup %r. Known: %s" % (name, ", ".join(sorted(allsets))))
    s = dict(allsets[name])
    s["name"] = name
    return s


def dist(pair, pips):
    """'30.3 pips', or for metals '30.3 pips ($3.03)'."""
    if fc.is_metal(pair):
        return "%.1f pips ($%.2f)" % (pips, pips * fc.pip_size(pair))
    return "%.1f pips" % pips


def spread_of(cfg, pair):
    sp = cfg.get("spreads_pips", {})
    return float(sp.get(pair, sp.get("default", 2.0)))


def tstr(t, zone, cfg, with_day=False):
    """'10:15 London (12:15 Baghdad)'."""
    lt = fc.to_local(t, zone)
    s = lt.strftime("%a %d %b %H:%M" if with_day else "%H:%M") + " " + fc.ZONE_LABEL[zone]
    dz = cfg.get("display_zone")
    if dz and dz != zone:
        s += " (%s %s)" % (fc.to_local(t, dz).strftime("%H:%M"), fc.ZONE_LABEL[dz])
    return s


_NOTED = set()


def get_bars(pair, args, cfg, quiet=False):
    """Bars for a pair: --csv / --csv-dir first, else Yahoo with a 2-minute cache."""
    pair = fc.norm_pair(pair)
    if getattr(args, "csv", None):
        return fd.load_csv(args.csv, args.csv_tz)
    if getattr(args, "csv_dir", None):
        names = [pair] + [a for a, v in fc.ALIASES.items() if v == pair]
        for f in sorted(os.listdir(args.csv_dir)):
            if f.upper().startswith(tuple(names)) and f.lower().endswith((".csv", ".txt")):
                return fd.load_csv(os.path.join(args.csv_dir, f), args.csv_tz)
        raise Stop("no CSV for %s in %s (name it %s....csv)" % (pair, args.csv_dir, pair))
    cp = path(args, "cache", "%s-5m.json" % pair)
    cached = read_json(cp)
    if cached and (args.offline or _time.time() - cached["fetched"] < 120):
        return [tuple(b) for b in cached["bars"]]
    if args.offline:
        raise Stop("--offline and no cached bars for %s" % pair)
    bars, _ = fd.fetch_bars(pair)
    if fc.is_metal(pair) and pair not in _NOTED:
        _NOTED.add(pair)
        print("(note: %s comes from Yahoo's %s futures, a few dollars away from your broker's spot price. "
              "For real levels use your MT5 bars: --csv-dir)" % (pair, fd.yahoo_symbol(pair)))
    write_json(cp, {"fetched": int(_time.time()), "pair": pair, "bars": bars})
    return bars


def price_at(bars, now):
    done = [b for b in bars if b[0] + fc.BAR_SEC <= now]
    if not done or now - (done[-1][0] + fc.BAR_SEC) > 20 * 60:
        return None
    return done[-1][4]


def load_events(args):
    cal = read_json(path(args, "calendar.json"), {})
    events = list(cal.get("events", []))
    for e in read_json(path(args, "events.json"), []) or []:
        try:
            u = datetime.fromisoformat(e["time"].replace("Z", "+00:00"))
            if u.tzinfo is None:
                u = u.replace(tzinfo=fc.UTC)
            events.append({"t": fc.epoch(u), "currency": e["currency"].upper(),
                           "impact": e.get("impact", "High"), "title": e.get("title", "manual event"),
                           "forecast": "", "previous": ""})
        except (KeyError, ValueError):
            continue
    return events, cal.get("fetched")


def journal(args):
    return read_json(path(args, "state", "journal.json"), []) or []


def save_journal(args, j):
    write_json(path(args, "state", "journal.json"), j)


def today_entries(j, day):
    return [e for e in j if e.get("day") == day and e.get("status") in ("approved", "open", "closed")]


def open_entries(j):
    return [e for e in j if e.get("status") in ("approved", "open")]


def realized_today(j, day):
    return sum(e.get("pnl") or 0 for e in j if e.get("status") == "closed" and e.get("closed_day") == day)


# ------------------------------------------------------------------ MT5 bridge
# fx.py and the FxTicketBridge EA talk through two CSV files in MetaTrader's
# shared folder (Terminal/Common/Files): fx.py appends approved tickets to
# fx_signals.csv; the EA appends what it did to fx_results.csv.

SIGNALS = "fx_signals.csv"
RESULTS = "fx_results.csv"
SIG_COLS = ["id", "fingerprint", "pair", "side", "lots", "entry", "sl", "tp", "max_dev_pips",
            "expires_utc", "flat_utc", "mode", "pip_size", "max_spread_pips"]


def mt5_dir(args, cfg):
    d = getattr(args, "mt5_dir", None) or (cfg.get("mt5") or {}).get("common_dir") or ""
    if d == "auto":
        appdata = os.environ.get("APPDATA")
        if not appdata:
            raise Stop("--mt5-dir auto works on Windows only; give the folder path instead")
        d = os.path.join(appdata, "MetaQuotes", "Terminal", "Common", "Files")
    if d and not os.path.isdir(d):
        raise Stop("the MetaTrader folder %s does not exist" % d)
    return d


def send_signal(mdir, e, cfg, now):
    m = cfg.get("mt5") or {}
    expires = min(now + int(m.get("expiry_min", 10)) * 60, e["window_end"])
    sig = {"id": "%d-%s" % (e["id"], e["fingerprint"][:6]), "fingerprint": e["fingerprint"],
           "pair": e["pair"], "side": e["side"], "lots": "%.2f" % e["lots"],
           "entry": fc.fmt(e["pair"], e["entry"]), "sl": fc.fmt(e["pair"], e["stop"]),
           "tp": fc.fmt(e["pair"], e["target"]),
           "max_dev_pips": "%.2f" % (cfg["risk"]["max_chase_r"] * e["stop_pips"]),
           "expires_utc": int(expires), "flat_utc": int(e["flat"]),
           "mode": "demo" if e["paper"] else "live",
           "pip_size": repr(fc.pip_size(e["pair"])),
           "max_spread_pips": "%.1f" % float(cfg["risk"]["max_spread_pips"].get(
               e["pair"], cfg["risk"]["max_spread_pips"].get("default", 3.0)))}
    p = os.path.join(mdir, SIGNALS)
    new = not os.path.exists(p)
    with open(p, "a", newline="", encoding="ascii") as f:
        if new:
            f.write(",".join(SIG_COLS) + "\r\n")
        f.write(",".join(str(sig[c]) for c in SIG_COLS) + "\r\n")
    sig["expires"] = sig["expires_utc"]
    return sig


def read_results(mdir):
    p = os.path.join(mdir, RESULTS)
    if not os.path.exists(p):
        return []
    rows = []
    with open(p, encoding="latin-1") as f:
        for line in f:
            parts = line.strip().split(",")
            if len(parts) < 9 or parts[0] == "id":
                continue
            rows.append({"id": parts[0], "fingerprint": parts[1], "event": parts[2], "t": int(parts[3] or 0),
                         "position": parts[4], "price": float(parts[5] or 0), "lots": float(parts[6] or 0),
                         "profit": float(parts[7] or 0), "note": ",".join(parts[8:])})
    return rows


def sync_results(mdir, j, now):
    """Apply the EA's results to the journal. Safe to run any number of times."""
    by_sig = {e.get("signal_id"): e for e in j if e.get("signal_id")}
    out = []
    for r in read_results(mdir):
        e = by_sig.get(r["id"])
        if not e:
            continue
        key = "%s:%s" % (r["id"], r["event"])
        if key in e.get("events", []):
            continue
        e.setdefault("events", []).append(key)
        if r["event"] == "OPENED":
            e.update(status="open", fill=r["price"], position=r["position"], lots_filled=r["lots"])
            out.append("trade %d OPENED: %.2f lots %s at %s (position %s)"
                       % (e["id"], r["lots"], e["pair"], fc.fmt(e["pair"], r["price"]), r["position"]))
        elif r["event"] == "CLOSED":
            e.update(status="closed", exit=r["price"], pnl=round(r["profit"], 2), closed_at=r["t"] or now,
                     closed_day=fc.fx_day(r["t"] or now).isoformat(), close_reason=r["note"],
                     r=round(r["profit"] / e["risk_amount"], 2) if e.get("risk_amount") else None)
            out.append("trade %d CLOSED (%s) at %s: %+.2f %s (%+.2fR)"
                       % (e["id"], r["note"], fc.fmt(e["pair"], r["price"]), e["pnl"], e["currency"], e["r"] or 0))
        elif r["event"] in ("REFUSED", "EXPIRED", "ERROR"):
            e.update(status="cancelled", cancel_reason="%s: %s" % (r["event"], r["note"]))
            out.append("trade %d not opened, %s: %s" % (e["id"], r["event"], r["note"]))
    return out or ["nothing new from the EA"]


# ------------------------------------------------------------------ commands

def cmd_init(args, cfg):
    dst = path(args, "config.json")
    if os.path.exists(dst):
        print("%s already exists; edit it directly." % dst)
        return
    os.makedirs(args.dir, exist_ok=True)
    shutil.copy(os.path.join(HERE, "config.example.json"), dst)
    print("Wrote %s. Set account.balance, account.leverage, your broker's spreads and your limits." % dst)


def cmd_sessions(args, cfg):
    now = now_of(args)
    ok, why = fc.market_status(datetime.fromtimestamp(now, fc.UTC))
    print("Now: %s | %s | %s | %s" % tuple(fc.to_local(now, z).strftime("%a %H:%M ") + fc.ZONE_LABEL[z]
                                          for z in ("utc", "london", "newyork", cfg.get("display_zone", "baghdad"))))
    print("Forex: %s" % ("OPEN" if ok else "CLOSED (%s)" % why))
    gok, gwhy = fc.market_status(datetime.fromtimestamp(now, fc.UTC), "XAUUSD")
    print("Gold:  %s" % ("OPEN" if gok else "CLOSED (%s)" % gwhy))
    print()
    for name in sorted(merge(fc.SETUPS, cfg.get("setups") or {})):
        s = setup_of(cfg, name)
        day = fc.to_local(now, s["zone"]).date()
        if day.weekday() >= 5:
            day += timedelta(days=7 - day.weekday())
        T = fc.session_times(s, day)
        if now < T["range_start"]:
            st = "starts later"
        elif now < T["range_end"]:
            st = "RANGE FORMING"
        elif now < T["window_end"]:
            st = "ENTRY WINDOW OPEN"
        elif now < T["flat"]:
            st = "window closed, trades still open until flat-by"
        else:
            st = "done for today"
        print("%-15s %s" % (name, st))
        print("   range %s to %s, entries until %s, flat by %s"
              % (tstr(T["range_start"], s["zone"], cfg, True), tstr(T["range_end"], s["zone"], cfg),
                 tstr(T["window_end"], s["zone"], cfg), tstr(T["flat"], s["zone"], cfg)))


def cmd_scan(args, cfg):
    now = now_of(args)
    s = setup_of(cfg, args.setup)
    day = date.fromisoformat(args.date) if args.date else fc.to_local(now, s["zone"]).date()
    pairs = [fc.norm_pair(p) for p in (args.pairs.split(",") if args.pairs else cfg["pairs"])]
    events, _ = load_events(args)
    T = fc.session_times(s, day)
    rows, errors = [], []
    for p in pairs:
        try:
            bars = get_bars(p, args, cfg)
        except (fd.DataError, Stop, OSError) as e:
            errors.append("%s: %s" % (p, e))
            continue
        ev = fc.evaluate(bars, s, day, now=now, side=args.side)
        a = fc.atr(fc.daily_bars(bars), before=fc.fx_day(T["range_end"]))
        row = {"pair": p, "state": ev["state"], "side": ev["side"], "entry": ev["entry"],
               "entry_time": ev["entry_time"], "range_high": ev["range_high"], "range_low": ev["range_low"],
               "atr_pips": round(fc.to_pips(p, a), 1) if a else None, "last": ev["last"]}
        if ev["range_high"] is not None:
            row["range_pips"] = round(fc.to_pips(p, ev["range_high"] - ev["range_low"]), 1)
            if a:
                row["range_atr"] = round((ev["range_high"] - ev["range_low"]) / a, 2)
        if ev["state"] == "waiting" and ev["last"] is not None:
            row["to_high_pips"] = round(fc.to_pips(p, ev["range_high"] - ev["last"]), 1)
            row["to_low_pips"] = round(fc.to_pips(p, ev["last"] - ev["range_low"]), 1)
        news = fc.events_for(events, p, max(now, T["range_end"]) - 3600, T["flat"], cfg["risk"]["news_impact"])
        row["news"] = ["%s %s %s" % (fc.to_local(e["t"], s["zone"]).strftime("%H:%M"), e["currency"], e["title"])
                       for e in news]
        mx = cfg.get("scan", {}).get("max_range_atr", 0.8)
        row["flags"] = []
        if row.get("range_atr") and row["range_atr"] > mx:
            row["flags"].append("range wide (%.2f x ATR): the day's move may be spent" % row["range_atr"])
        if row["news"]:
            row["flags"].append("high-impact news in the session")
        rows.append(row)
    order = {"triggered": 0, "waiting": 1, "range-forming": 2, "expired": 3, "no-data": 4, "weekend": 5}
    rows.sort(key=lambda r: (order.get(r["state"], 9), r["pair"]))
    print("%s on %s. %s" % (s["name"], day.isoformat(), s["about"]))
    print("Clock: %s\n" % tstr(now, s["zone"], cfg, True))
    print("%-7s %-13s %-6s %-9s %-14s %7s %6s %6s  %s"
          % ("pair", "state", "side", "entry", "at", "range", "ATR", "r/ATR", "notes"))
    for r in rows:
        notes = list(r["flags"])
        if r["state"] == "waiting":
            notes.insert(0, "%.1f pips to the high, %.1f to the low" % (r["to_high_pips"], r["to_low_pips"]))
        print("%-7s %-13s %-6s %-9s %-14s %7s %6s %6s  %s" % (
            r["pair"], r["state"], r["side"] or "", fc.fmt(r["pair"], r["entry"]) if r["entry"] else "",
            fc.to_local(r["entry_time"], s["zone"]).strftime("%H:%M ") + fc.ZONE_LABEL[s["zone"]][:3]
            if r["entry_time"] else "",
            r.get("range_pips", ""), r["atr_pips"] or "", r.get("range_atr", ""), "; ".join(notes)))
    for e in errors:
        print("  ! " + e)
    if not events:
        print("\n(no calendar loaded: run `fx.py calendar` so the scan can flag news)")
    write_json(path(args, "watchlist.json"), {"setup": s["name"], "day": day.isoformat(), "at": now, "rows": rows})
    print("\nWrote %s" % path(args, "watchlist.json"))


def cmd_calendar(args, cfg):
    now = now_of(args)
    if not args.offline:
        try:
            ev = fd.fetch_calendar()
            write_json(path(args, "calendar.json"), {"fetched": int(_time.time()), "source": fd.CALENDAR,
                                                      "events": ev})
        except fd.DataError as e:
            print("! %s. Using the saved calendar if there is one; you can also list events in %s"
                  % (e, path(args, "events.json")))
    events, fetched = load_events(args)
    if not events:
        raise Stop("no calendar. Add events by hand to %s as "
                   '[{"time": "2026-12-04T13:30:00Z", "currency": "USD", "impact": "High", "title": "NFP"}]'
                   % path(args, "events.json"))
    pairs = [fc.norm_pair(p) for p in (args.pairs.split(",") if args.pairs else cfg["pairs"])]
    ccys = {c for p in pairs for c in fc.split_pair(p)}
    imps = [i.strip().lower() for i in args.impact.split(",")]
    lo, hi = now - args.past * 3600, now + args.hours * 3600
    shown = [e for e in events if lo <= e["t"] <= hi and e["impact"].lower() in imps
             and (e["currency"] in ccys or e["currency"] == "ALL")]
    if fetched:
        print("Calendar fetched %s" % tstr(fetched, "london", cfg, True))
    print("%d events, %s, next %dh, currencies %s\n" % (len(shown), "/".join(imps), args.hours, ",".join(sorted(ccys))))
    for e in shown:
        print("%-32s %-4s %-7s %-40s fc %-8s prev %s" % (tstr(e["t"], "london", cfg, True), e["currency"],
                                                     e["impact"], e["title"][:40], e["forecast"], e["previous"]))


def cmd_plan(args, cfg):
    now = now_of(args)
    s = setup_of(cfg, args.setup)
    pair = fc.norm_pair(args.pair)
    day = date.fromisoformat(args.date) if args.date else fc.to_local(now, s["zone"]).date()
    bars = get_bars(pair, args, cfg)
    pnow = now if not args.date else None
    ev = fc.evaluate(bars, s, day, now=pnow, side=args.side or "both")
    if args.entry is not None:
        if not args.side or args.side == "both":
            raise Stop("a manual --entry needs --side long or short")
        side, entry = args.side, args.entry
        entry_time = now
        if args.at:
            entry_time = fc.epoch(fc.to_utc(datetime.combine(day, datetime.strptime(args.at, "%H:%M").time()),
                                            s["zone"]))
    else:
        if ev["state"] != "triggered":
            extra = ""
            if ev["state"] == "waiting" and ev["last"] is not None:
                extra = " Last %s; range %s to %s." % (fc.fmt(pair, ev["last"]), fc.fmt(pair, ev["range_high"]),
                                                        fc.fmt(pair, ev["range_low"]))
            raise Stop("%s %s is %s, not triggered.%s Plan by hand with --side and --entry if you mean to."
                       % (pair, s["name"], ev["state"], extra))
        side, entry, entry_time = ev["side"], ev["entry"], ev["entry_time"]
    a = fc.atr(fc.daily_bars(bars), before=fc.fx_day(entry_time))
    stop_m = args.stop or cfg["plan"]["stop"]
    tgt_m = args.target or cfg["plan"]["target"]
    try:
        stop = fc.stop_price(pair, side, entry, stop_m, ev["range_high"], ev["range_low"], a)
        target = fc.target_price(pair, side, entry, stop, tgt_m)
    except ValueError as e:
        raise Stop(str(e))
    spread = spread_of(cfg, pair)
    probs = fc.check_plan(pair, side, entry, stop, target, spread, cfg["plan"].get("min_stop_spreads", 3))
    if probs:
        raise Stop("No plan: " + "; ".join(probs) + ".")
    risk_p = abs(fc.to_pips(pair, entry - stop))
    tgt_p = abs(fc.to_pips(pair, target - entry))
    plan = {"pair": pair, "side": side, "setup": s["name"], "day": day.isoformat(),
            "entry": entry, "entry_time": entry_time, "stop": stop, "target": target,
            "stop_method": stop_m, "target_method": tgt_m, "target_r": round(tgt_p / risk_p, 2),
            "stop_pips": round(risk_p, 1), "target_pips": round(tgt_p, 1),
            "range_high": ev["range_high"], "range_low": ev["range_low"],
            "atr_pips": round(fc.to_pips(pair, a), 1) if a else None,
            "window_end": ev["window_end"], "flat": ev["flat"], "spread_pips": spread, "created": now}
    events, _ = load_events(args)
    news = fc.events_for(events, pair, entry_time, ev["flat"], cfg["risk"]["news_impact"])
    plan["news_in_trade"] = [{"t": e["t"], "currency": e["currency"], "title": e["title"]} for e in news]
    print("PLAN %s %s (%s)" % (side.upper(), pair, s["name"]))
    print("  entry   %s at %s" % (fc.fmt(pair, entry), tstr(entry_time, s["zone"], cfg)))
    print("  stop    %s  %s  = %s at risk" % (fc.fmt(pair, stop), stop_m, dist(pair, risk_p)))
    print("  target  %s  %s  = %s, %.2fR" % (fc.fmt(pair, target), tgt_m, dist(pair, tgt_p), plan["target_r"]))
    print("  flat by %s either way" % tstr(ev["flat"], s["zone"], cfg))
    print("  spread  ~%s = %.2fR of cost on every trade" % (dist(pair, spread), spread / risk_p))
    if a:
        print("  daily ATR %s; stop is %.0f%% of it" % (dist(pair, fc.to_pips(pair, a)), 100 * risk_p / fc.to_pips(pair, a)))
    for e in news:
        print("  ! %s %s during the trade: %s" % (tstr(e["t"], s["zone"], cfg), e["currency"], e["title"]))
    if args.write:
        write_json(path(args, "plan.json"), plan)
        print("Wrote %s. Next: fx.py sim" % path(args, "plan.json"))


def load_plan(args):
    plan = read_json(args.plan or path(args, "plan.json"))
    if not plan:
        raise Stop("no plan: run `fx.py plan PAIR --write` first")
    return plan


def cmd_sim(args, cfg):
    plan = load_plan(args)
    s = setup_of(cfg, plan["setup"])
    bars = get_bars(plan["pair"], args, cfg)
    day = date.fromisoformat(plan["day"])
    days = [d for d in fc.local_days(bars, s["zone"]) if d < day][-args.lookback:]
    if len(days) < 10:
        raise Stop("only %d past days of bars; need at least 10" % len(days))
    pool = fc.build_pool(bars, s, days)
    try:
        mc = fc.simulate(plan, pool, s, runs=args.runs, seed=args.seed, spread_pips=plan["spread_pips"])
    except ValueError as e:
        raise Stop(str(e))
    rows = fc.replay_history(bars, s, plan, days, plan["spread_pips"])
    hist = fc.summarize(rows)
    v = fc.verdict(mc, hist, plan["target_r"])
    print("TIME MACHINE %s %s, entry %s, stop %s, target %s (%.2fR), flat by %s" % (
        plan["side"].upper(), plan["pair"], fc.fmt(plan["pair"], plan["entry"]), fc.fmt(plan["pair"], plan["stop"]),
        fc.fmt(plan["pair"], plan["target"]), plan["target_r"], tstr(plan["flat"], s["zone"], cfg)))
    print("%d replays (seed %d) from %d past days, %d bars each:" % (mc["runs"], mc["seed"], len(days), mc["bars_left"]))
    print("  target first %5.1f%%   stop first %5.1f%%   still open at flat-by %5.1f%%"
          % (100 * mc["p_target"], 100 * mc["p_stop"], 100 * mc["p_flat"]))
    print("  average %+.2fR after a %.2fR spread cost; 10%%/50%%/90%% of outcomes: %+.2fR / %+.2fR / %+.2fR"
          % (mc["mean_r_net"], mc["cost_r"], mc["r_p10"], mc["r_p50"], mc["r_p90"]))
    if hist["n"]:
        print("Same rule on those %d past days: fired %d times: %d target, %d stop, %d flat, average %+.2fR"
              % (len(days), hist["n"], hist["target"], hist["stop"], hist["flat"], hist["mean_r_net"]))
    else:
        print("Same rule on those %d past days: never fired." % len(days))
    if args.rows:
        for r in rows:
            print("   %s %-5s %-6s %+.2fR" % (r["day"], r["side"], r["outcome"], r["r_net"]))
    print(v)
    if args.write:
        write_json(path(args, "timemachine.json"), {"plan": plan, "mc": mc, "history": hist, "rows": rows,
                                                     "verdict": v, "days": len(days)})
        print("Wrote %s. Next: fx.py size" % path(args, "timemachine.json"))


def rates_for(pair, args, cfg, entry):
    acct = cfg["account"]["currency"].upper()
    rates = {fc.norm_pair(pair): entry}
    for r in args.rate or []:
        k, v = r.split("=")
        rates[fc.norm_pair(k)] = float(v)
    for need in fc.needed_rates(pair, acct):
        if need in rates:
            continue
        if getattr(args, "csv", None):
            raise Stop("need the %s rate to value pips in %s; with --csv pass it: --rate %s=PRICE"
                       % (need, acct, need))
        try:
            bars = get_bars(need, args, cfg)
            rates[need] = bars[-1][4]
        except (fd.DataError, Stop, OSError) as e:
            raise Stop("need the %s rate to value pips in %s (%s). Pass --rate %s=PRICE" % (need, acct, e, need))
    return rates


def cmd_size(args, cfg):
    plan = load_plan(args)
    acct = cfg["account"]
    R = cfg["risk"]
    pair = plan["pair"]
    bal = float(acct["balance"])
    risk_amount = args.risk_amount if args.risk_amount is not None else bal * (args.risk_pct or R["risk_pct"]) / 100
    rates = rates_for(pair, args, cfg, plan["entry"])
    j = journal(args)
    used = sum(e.get("margin", 0) for e in open_entries(j))
    budget = bal * R["max_margin_use_pct"] / 100 - used
    z = fc.size_position(pair, plan["entry"], plan["stop"], acct["currency"].upper(), rates, risk_amount,
                         plan["spread_pips"], acct["lot_step"], acct["min_lot"], acct.get("max_lots"),
                         acct["leverage"], budget)
    cur = acct["currency"].upper()
    if not z["lots"]:
        raise Stop("No order: %s. Do not move the stop just to make it fit: skip this trade, "
                   "or plan it again with a stop rule that still makes sense." % z["refused"])
    reward = z["lots"] * plan["target_pips"] * z["pip_value_per_lot"]
    order = {"index": 1, "pair": pair, "side": plan["side"], "lots": z["lots"], "units": z["units"],
             "entry": plan["entry"], "stop": plan["stop"], "target": plan["target"],
             "stop_pips": plan["stop_pips"], "target_pips": plan["target_pips"], "target_r": plan["target_r"],
             "risk_amount": round(z["loss_at_stop"], 2), "reward_amount": round(reward, 2),
             "margin": round(z["margin"], 2), "pip_value": round(z["lots"] * z["pip_value_per_lot"], 4),
             "currency": cur, "setup": plan["setup"], "day": fc.fx_day(plan["entry_time"]).isoformat(),
             "entry_time": plan["entry_time"], "window_end": plan["window_end"], "flat": plan["flat"],
             "spread_pips": plan["spread_pips"], "paper": bool(cfg.get("paper", True)), "rates": rates,
             "decided_by": z["decided_by"]}
    order["fingerprint"] = fc.fingerprint(order)
    print("SIZE %s %s: %.2f lots (%s)" % (plan["side"].upper(), pair, z["lots"], fc.unit_label(pair, z["units"])))
    print("  balance %.2f %s, risk allowed %.2f %s (%.2f%%)" % (bal, cur, risk_amount, cur, 100 * risk_amount / bal))
    print("  one pip on 1 lot = %.2f %s; stop %.1f pips + spread %.1f = %.2f %s per lot"
          % (z["pip_value_per_lot"], cur, z["stop_pips"], plan["spread_pips"], z["loss_per_lot"], cur))
    print("  loss at the stop %.2f %s (spread included); profit at the target ~%.2f %s"
          % (z["loss_at_stop"], cur, reward, cur))
    print("  margin %.2f %s at 1:%d leverage; decided by the %s limit"
          % (z["margin"], cur, acct["leverage"], z["decided_by"]))
    if args.write:
        write_json(path(args, "orders.json"), [order])
        print("Wrote %s. Next: fx.py risk" % path(args, "orders.json"))


def risk_check(order, cfg, now, j, events, cal_fetched, price, live_spread=None):
    R, acct = cfg["risk"], cfg["account"]
    bal = float(acct["balance"])
    cur = order["currency"]
    pair, side = order["pair"], order["side"]
    out = []

    def add(st, rule, msg):
        out.append({"status": st, "rule": rule, "msg": msg})

    nowdt = datetime.fromtimestamp(now, fc.UTC)
    ok, why = fc.market_status(nowdt, pair)
    add("PASS" if ok else "BLOCK", "market", "open" if ok else why)
    if pair in [fc.norm_pair(p) for p in R.get("blocked_pairs", [])]:
        add("BLOCK", "blocked", "%s is on your blocked list" % pair)
    probs = fc.check_plan(pair, side, order["entry"], order["stop"], order["target"], order["spread_pips"],
                          cfg["plan"].get("min_stop_spreads", 3))
    for p in probs:
        add("BLOCK", "stop/target", p)
    if not probs:
        add("PASS", "stop/target", "stop %s, target %s" % (fc.fmt(pair, order["stop"]), fc.fmt(pair, order["target"])))
    lots, step = order["lots"], acct["lot_step"]
    if lots < acct["min_lot"] or (acct.get("max_lots") and lots > acct["max_lots"]) \
            or abs(round(lots / step) * step - lots) > 1e-9:
        add("BLOCK", "lots", "%.2f lots is outside %.2f to %s in steps of %.2f"
            % (lots, acct["min_lot"], acct.get("max_lots"), step))
    else:
        add("PASS", "lots", "%.2f lots" % lots)
    max_risk = bal * R["max_risk_pct"] / 100
    risk = order["risk_amount"]
    if price is not None:
        sg = 1 if side == "long" else -1
        if sg * (price - order["stop"]) <= 0:
            add("BLOCK", "price", "the price %s is already through the stop" % fc.fmt(pair, price))
        else:
            ran = sg * (price - order["entry"]) / abs(order["entry"] - order["stop"])
            if ran > R["max_chase_r"]:
                add("BLOCK", "price", "the price %s has run %.2fR past the planned entry: do not chase, re-plan"
                    % (fc.fmt(pair, price), ran))
            else:
                worse = max(0.0, ran)
                risk = order["risk_amount"] * (1 + worse)
                add("PASS", "price", "now %s, %+.2fR from the planned entry" % (fc.fmt(pair, price), ran))
    else:
        add("WARN", "price", "no fresh price; check it in MetaTrader before you enter")
    add("BLOCK" if risk > max_risk + 1e-9 else "PASS", "max loss",
        "%.2f %s at the stop, limit %.2f %s (%.1f%% of %.2f)" % (risk, cur, max_risk, cur, R["max_risk_pct"], bal))
    rr = order["target_pips"] / order["stop_pips"]
    add("BLOCK" if rr + 1e-9 < R["min_rr"] else "PASS", "reward:risk", "%.2f, minimum %.2f" % (rr, R["min_rr"]))
    day = fc.fx_day(nowdt).isoformat()
    if order["day"] != day:
        add("BLOCK", "stale", "this order is for %s; today is %s" % (order["day"], day))
    if now >= order["window_end"]:
        add("BLOCK", "window", "the setup's entry window has closed")
    elif now >= order["flat"] - 30 * 60:
        add("BLOCK", "window", "under 30 minutes to the flat-by time")
    else:
        add("PASS", "window", "inside the entry window")
    ny = fc.to_local(now, "newyork")
    if ny.weekday() == 4 and ny.strftime("%H:%M") >= R["friday_cutoff_ny"]:
        add("BLOCK", "friday", "no new trades after %s New York on Friday: weekend gap risk" % R["friday_cutoff_ny"])
    sp = live_spread if live_spread is not None else order["spread_pips"]
    msp = R["max_spread_pips"].get(pair, R["max_spread_pips"].get("default", 3.0))
    add("BLOCK" if sp > msp else "PASS", "spread", "%.1f pips%s, maximum %.1f"
        % (sp, " (live)" if live_spread is not None else " (typical, from config)", msp))
    if not events:
        add("BLOCK" if R["require_calendar"] else "WARN", "news",
            "no economic calendar loaded: run `fx.py calendar` or check one yourself")
    else:
        if cal_fetched and now - cal_fetched > 24 * 3600:
            add("WARN", "news", "the calendar is more than a day old")
        b, a = R["news_before_min"] * 60, R["news_after_min"] * 60
        near = fc.events_for(events, pair, now - a, now + b, R["news_impact"])
        during = [e for e in fc.events_for(events, pair, now + b, order["flat"], R["news_impact"])]
        if near:
            add("BLOCK", "news", "; ".join("%s %s %s" % (fc.to_local(e["t"], "london").strftime("%H:%M London"),
                                                         e["currency"], e["title"]) for e in near)
                + " (blackout %d min before, %d after)" % (R["news_before_min"], R["news_after_min"]))
        else:
            add("PASS", "news", "no %s-impact news for %s within the blackout" % ("/".join(R["news_impact"]), pair))
        if during:
            add("BLOCK" if R["block_news_during_trade"] else "WARN", "news later",
                "during the trade: " + "; ".join("%s %s %s" % (
                    fc.to_local(e["t"], "london").strftime("%H:%M London"), e["currency"], e["title"]) for e in during))
    te = today_entries(j, day)
    add("BLOCK" if len(te) >= R["max_trades_per_day"] else "PASS", "trades today",
        "%d taken, limit %d" % (len(te), R["max_trades_per_day"]))
    lost = max(0.0, -realized_today(j, day))
    opn = open_entries(j)
    at_risk = sum(e.get("risk_amount", 0) for e in opn)
    lim = bal * R["daily_loss_limit_pct"] / 100
    tot = lost + at_risk + risk
    add("BLOCK" if tot > lim + 1e-9 else "PASS", "daily loss",
        "lost %.2f + open risk %.2f + this %.2f = %.2f %s, limit %.2f" % (lost, at_risk, risk, tot, cur, lim))
    used = sum(e.get("margin", 0) for e in opn)
    mlim = bal * R["max_margin_use_pct"] / 100
    add("BLOCK" if used + order["margin"] > mlim + 1e-9 else "PASS", "margin",
        "%.2f used + %.2f = %.2f %s, limit %.2f" % (used, order["margin"], used + order["margin"], cur, mlim))
    if any(e["pair"] == pair for e in opn):
        add("BLOCK", "duplicate", "you already have a %s trade open" % pair)
    ex = fc.exposure(opn + [order])
    over = {c: n for c, n in ex.items() if abs(n) > R["max_same_currency"]}
    if over:
        add("BLOCK", "exposure", "too much on one currency: %s (limit %d same-direction trades)"
            % (", ".join("%s %+d" % kv for kv in over.items()), R["max_same_currency"]))
    else:
        add("PASS", "exposure", ", ".join("%s %+d" % kv for kv in sorted(ex.items()) if kv[1]))
    verdict = "BLOCK" if any(r["status"] == "BLOCK" for r in out) else "PASS"
    return verdict, out


def cmd_risk(args, cfg):
    orders = read_json(path(args, "orders.json"))
    if not orders:
        raise Stop("no orders: run `fx.py size --write` first")
    now = now_of(args)
    j = journal(args)
    events, fetched = load_events(args)
    st = read_json(path(args, "state", "risk.json"), {"verdicts": []})
    for o in orders:
        price = args.price
        if price is None and not args.no_price:
            try:
                price = price_at(get_bars(o["pair"], args, cfg), now)
            except (fd.DataError, Stop, OSError):
                price = None
        v, rules = risk_check(o, cfg, now, j, events, fetched, price, args.spread)
        print("#%d %s %s %.2f lots: %s" % (o["index"], o["side"].upper(), o["pair"], o["lots"], v))
        for r in rules:
            print("   %-5s %-13s %s" % (r["status"], r["rule"], r["msg"]))
        st["verdicts"].append({"fingerprint": o["fingerprint"], "index": o["index"], "verdict": v, "at": now,
                               "day": fc.fx_day(now).isoformat(), "rules": rules})
    st["verdicts"] = st["verdicts"][-200:]
    write_json(path(args, "state", "risk.json"), st)


def ready(o, args, now):
    st = read_json(path(args, "state", "risk.json"), {"verdicts": []})
    day = fc.fx_day(now).isoformat()
    vs = [v for v in st["verdicts"] if v["fingerprint"] == o["fingerprint"] and v["day"] == day]
    if not vs:
        return False, "not risk-checked today: run `fx.py risk`"
    if vs[-1]["verdict"] != "PASS":
        return False, "risk check said BLOCK"
    if any(e.get("fingerprint") == o["fingerprint"] for e in journal(args)):
        return False, "already approved"
    return True, "risk PASS at %s" % fc.to_local(vs[-1]["at"], "london").strftime("%H:%M London")


def ticket_text(o, cfg):
    p = o["pair"]
    cur = o["currency"]
    mt = "Buy" if o["side"] == "long" else "Sell"
    return "\n".join([
        "  %s %.2f lots %s (%s)  [%s]" % (mt.upper(), o["lots"], p, fc.unit_label(p, o["units"]),
                                          "DEMO / PAPER" if o["paper"] else "LIVE MONEY"),
        "  entry   %s  market order now (do not chase: re-plan if it ran away)" % fc.fmt(p, o["entry"]),
        "  stop    %s  %s -> loss at the stop about %.2f %s" % (fc.fmt(p, o["stop"]), dist(p, o["stop_pips"]),
                                                               o["risk_amount"], cur),
        "  target  %s  %s -> profit about %.2f %s (%.2fR)" % (fc.fmt(p, o["target"]), dist(p, o["target_pips"]),
                                                              o["reward_amount"], cur, o["target_r"]),
        "  close it by %s whatever happens" % tstr(o["flat"], fc.SETUPS.get(o["setup"], {"zone": "london"})["zone"], cfg),
        "  MT5: Symbol %s | Type %s | Volume %.2f | SL %s | TP %s | Comment fx-%s"
        % (p, mt, o["lots"], fc.fmt(p, o["stop"]), fc.fmt(p, o["target"]), o["fingerprint"][:6]),
    ])


def cmd_ticket(args, cfg):
    now = now_of(args)
    if args.action == "show":
        orders = read_json(path(args, "orders.json"), []) or []
        if not orders:
            print("No orders.")
        for o in orders:
            ok, why = ready(o, args, now)
            print("#%d  %s  (%s)" % (o["index"], "READY" if ok else "NOT READY", why))
            print(ticket_text(o, cfg))
        return
    if args.action == "approve":
        orders = read_json(path(args, "orders.json"), []) or []
        o = next((x for x in orders if x["index"] == args.index), None)
        if not o:
            raise Stop("no order #%d" % args.index)
        ok, why = ready(o, args, now)
        if not ok:
            raise Stop("order #%d is not ready: %s" % (args.index, why))
        if args.reply is None or not fc.is_yes(args.reply):
            raise Stop("not approved: the reply %r is not a plain yes for this exact order" % args.reply)
        j = journal(args)
        e = dict(o, id=len(j) + 1, status="approved", approved_at=now, reply=args.reply,
                 mode="paper" if o["paper"] else "live")
        j.append(e)
        save_journal(args, j)
        mdir = mt5_dir(args, cfg)
        if mdir:
            sig = send_signal(mdir, e, cfg, now)
            e["signal_id"] = sig["id"]
            save_journal(args, j)
            print("Approved as trade %d (%s) and handed to the FxTicketBridge EA:" % (e["id"], e["mode"]))
            print(ticket_text(o, cfg))
            print("  signal %s, valid until %s, refused by the EA if the price ran more than %s pips"
                  % (sig["id"], tstr(sig["expires"], "london", cfg), sig["max_dev_pips"]))
            print("  file: %s" % os.path.join(mdir, SIGNALS))
            print("Then: fx.py ticket sync   (reads what the EA did into the journal)")
            return
        print("Approved as trade %d (%s). Enter it yourself in MetaTrader now:" % (e["id"], e["mode"]))
        print(ticket_text(o, cfg))
        print("Afterwards: fx.py ticket result --id %d --exit PRICE (or --pnl AMOUNT from your statement)" % e["id"])
        return
    if args.action == "sync":
        mdir = mt5_dir(args, cfg)
        if not mdir:
            raise Stop("no MetaTrader folder: set mt5.common_dir in the config or pass --mt5-dir")
        j = journal(args)
        for line in sync_results(mdir, j, now):
            print(line)
        save_journal(args, j)
        return
    j = journal(args)
    e = next((x for x in j if x["id"] == args.id), None)
    if not e:
        raise Stop("no trade %s in the journal" % args.id)
    if args.action == "cancel":
        e["status"] = "cancelled"
        save_journal(args, j)
        print("Trade %d cancelled (never filled)." % e["id"])
        return
    if args.exit is None and args.pnl is None:
        raise Stop("give --exit PRICE or --pnl AMOUNT")
    sg = 1 if e["side"] == "long" else -1
    if args.pnl is not None:
        pnl = args.pnl
    else:
        quote = fc.split_pair(e["pair"])[1]
        rates = dict(e.get("rates") or {})
        rates[e["pair"]] = args.exit
        pnl = sg * (args.exit - e["entry"]) * fc.contract_size(e["pair"]) * e["lots"] * fc.convert(1.0, quote, e["currency"], rates)
    e.update(status="closed", exit=args.exit, pnl=round(pnl, 2), closed_at=now,
             closed_day=fc.fx_day(now).isoformat(),
             r=round(pnl / e["risk_amount"], 2) if e.get("risk_amount") else None)
    save_journal(args, j)
    print("Trade %d closed: %+.2f %s (%+.2fR)" % (e["id"], e["pnl"], e["currency"], e["r"] or 0))


def cmd_journal(args, cfg):
    j = journal(args)
    if not j:
        print("The journal is empty.")
        return
    cols = ["id", "day", "mode", "pair", "side", "lots", "entry", "stop", "target", "exit", "status",
            "risk_amount", "pnl", "r", "setup"]
    for e in j:
        print("%3s %s %-5s %s %-5s %5.2f %-8s %-8s %-8s %-8s %-9s %7s %8s %6s" % (
            e["id"], e["day"], e["mode"], e["pair"], e["side"], e["lots"], e["entry"], e["stop"], e["target"],
            e.get("exit") if e.get("exit") is not None else "", e["status"], e.get("risk_amount", ""),
            e.get("pnl") if e.get("pnl") is not None else "", e.get("r") if e.get("r") is not None else ""))
    closed = [e for e in j if e["status"] == "closed"]
    if closed:
        wins = sum(1 for e in closed if e["pnl"] > 0)
        print("\n%d closed: %d won (%.0f%%), net %+.2f, average %+.2fR" % (
            len(closed), wins, 100 * wins / len(closed), sum(e["pnl"] for e in closed),
            sum(e.get("r") or 0 for e in closed) / len(closed)))
    if args.out:
        with open(args.out, "w", newline="", encoding="utf-8-sig") as f:
            w = csv.writer(f)
            w.writerow(cols)
            for e in j:
                w.writerow([e.get(c, "") for c in cols])
        print("Wrote %s (opens in Excel)" % args.out)


# ------------------------------------------------------------------ CLI

def main(argv=None):
    ap = argparse.ArgumentParser(prog="fx.py", description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--dir", default="forex", help="data folder (default ./forex)")
    common.add_argument("--config", help="config file (default <dir>/config.json)")
    common.add_argument("--now", help='pin the clock: "YYYY-MM-DD HH:MM" in --tz')
    common.add_argument("--tz", default="london", choices=sorted(fc.ZONES))
    common.add_argument("--offline", action="store_true", help="no network: cached bars and calendar only")
    common.add_argument("--csv", help="bars from this CSV (MT5 export) instead of Yahoo")
    common.add_argument("--csv-dir", help="folder of CSVs named PAIR....csv")
    common.add_argument("--csv-tz", default="mt5", help="clock of the CSV: mt5 (UTC+2/+3) or hours from UTC")
    common.add_argument("--balance", type=float, help="override account.balance")
    sub = ap.add_subparsers(dest="cmd", required=True)

    sub.add_parser("init", parents=[common], help="create forex/config.json")
    sub.add_parser("sessions", parents=[common], help="market hours and today's session windows")
    p = sub.add_parser("scan", parents=[common], help="session breakouts across your pairs")
    p.add_argument("--setup")
    p.add_argument("--pairs", help="comma list, default config pairs")
    p.add_argument("--date", help="YYYY-MM-DD local date of the session")
    p.add_argument("--side", default="both", choices=["long", "short", "both"])
    p = sub.add_parser("calendar", parents=[common], help="economic calendar for your pairs")
    p.add_argument("--pairs")
    p.add_argument("--hours", type=int, default=48)
    p.add_argument("--past", type=int, default=2)
    p.add_argument("--impact", default="high", help="comma list: high,medium,low")
    p = sub.add_parser("plan", parents=[common], help="entry, stop, target -> forex/plan.json")
    p.add_argument("pair")
    p.add_argument("--setup")
    p.add_argument("--date")
    p.add_argument("--side", choices=["long", "short", "both"])
    p.add_argument("--entry", type=float, help="manual entry price")
    p.add_argument("--at", help="manual entry time HH:MM (setup zone)")
    p.add_argument("--stop", help="range-mid | range-opposite | pips:N | atr:X | price:P")
    p.add_argument("--target", help="2R | pips:N | price:P")
    p.add_argument("--write", action="store_true")
    p = sub.add_parser("sim", parents=[common], help="time machine: replays + history")
    p.add_argument("--plan")
    p.add_argument("--runs", type=int, default=10000)
    p.add_argument("--seed", type=int, default=19)
    p.add_argument("--lookback", type=int, default=40, help="past days to learn from")
    p.add_argument("--rows", action="store_true", help="list every past fire")
    p.add_argument("--write", action="store_true")
    p = sub.add_parser("size", parents=[common], help="lots from your risk -> forex/orders.json")
    p.add_argument("--plan")
    p.add_argument("--risk-pct", type=float)
    p.add_argument("--risk-amount", type=float)
    p.add_argument("--rate", action="append", help="conversion rate, e.g. GBPUSD=1.27")
    p.add_argument("--write", action="store_true")
    p = sub.add_parser("risk", parents=[common], help="PASS or BLOCK each order")
    p.add_argument("--price", type=float, help="current price (else the latest bar)")
    p.add_argument("--no-price", action="store_true")
    p.add_argument("--spread", type=float, help="live spread in pips from MetaTrader")
    p = sub.add_parser("ticket", parents=[common], help="show / approve / result / cancel / sync")
    p.add_argument("action", choices=["show", "approve", "result", "cancel", "sync"])
    p.add_argument("--mt5-dir", help="MetaTrader Common/Files folder for the EA bridge, or auto (Windows)")
    p.add_argument("--index", type=int, default=1)
    p.add_argument("--reply", help="the user's reply, word for word")
    p.add_argument("--id", type=int)
    p.add_argument("--exit", type=float)
    p.add_argument("--pnl", type=float)
    p = sub.add_parser("journal", parents=[common], help="every trade, and a CSV for Excel")
    p.add_argument("--out", help="write the journal as CSV (Excel) to this file")

    args = ap.parse_args(argv)
    try:
        cfg = load_config(args)
        {"init": cmd_init, "sessions": cmd_sessions, "scan": cmd_scan, "calendar": cmd_calendar,
         "plan": cmd_plan, "sim": cmd_sim, "size": cmd_size, "risk": cmd_risk, "ticket": cmd_ticket,
         "journal": cmd_journal}[args.cmd](args, cfg)
    except Stop as e:
        print(str(e))
        return 1
    except fd.DataError as e:
        print("Data problem: %s" % e)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
