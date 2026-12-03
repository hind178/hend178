"""fxdata: where the forex-trader skill gets its numbers.

- Yahoo Finance chart JSON (free, unofficial, indicative mid prices, can lag)
- a CSV you export from MetaTrader 5 (your broker's own bars; best source)
- the weekly economic calendar JSON published for ForexFactory (unofficial)
Standard library only.
"""
from __future__ import annotations

import csv
import json
import time as _time
import urllib.error
import urllib.request
from datetime import datetime, timedelta

import fxcore as fc

UA = "Mozilla/5.0 (compatible; forex-trader-skill/1.0)"
YAHOO = "https://query1.finance.yahoo.com/v8/finance/chart/{sym}?interval={iv}&range={rg}"


def yahoo_symbol(pair):
    """EURUSD -> EURUSD=X. Gold and silver have no spot series on Yahoo, so
    they use the COMEX futures (GC=F, SI=F): same ounces, but the futures
    price sits a few dollars away from spot. Prefer your broker's MT5 bars."""
    m = fc.metal(pair)
    return m["yahoo"] if m else fc.norm_pair(pair) + "=X"
CALENDAR = "https://nfs.faireconomy.media/ff_calendar_thisweek.json"


class DataError(Exception):
    pass


def http_get(url, timeout=20, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            last = e
            if e.code not in (429, 500, 502, 503, 504):
                break
        except (urllib.error.URLError, OSError) as e:
            last = e
        _time.sleep(1.5 * (i + 1))
    raise DataError("could not fetch %s: %s" % (url.split("?")[0], last))


def parse_yahoo(raw):
    try:
        res = json.loads(raw)["chart"]["result"][0]
        ts = res.get("timestamp") or []
        q = res["indicators"]["quote"][0]
    except (KeyError, IndexError, TypeError, ValueError) as e:
        raise DataError("unexpected Yahoo reply: %s" % e)
    bars = {}
    for i, t in enumerate(ts):
        o, h, l, c = q["open"][i], q["high"][i], q["low"][i], q["close"][i]
        if None in (o, h, l, c) or min(o, h, l, c) <= 0:
            continue
        t = int(t) - int(t) % fc.BAR_SEC
        bars[t] = (t, float(o), float(max(h, o, c)), float(min(l, o, c)), float(c))
    price = res.get("meta", {}).get("regularMarketPrice")
    return [bars[t] for t in sorted(bars)], price


def fetch_bars(pair, interval="5m", rng="60d"):
    raw = http_get(YAHOO.format(sym=yahoo_symbol(pair), iv=interval, rg=rng))
    return parse_yahoo(raw)


# ------------------------------------------------------------------ MT5 CSV

def server_offset(spec):
    """'mt5' = the usual broker server clock (UTC+2 winter, UTC+3 summer, it
    follows New York's DST). A number = fixed hours from UTC."""
    if str(spec).lower() == "mt5":
        return lambda u: fc.newyork_offset(u) + 7
    h = float(spec)
    return lambda u: h


def _parse_dt(d, t):
    d = d.strip().replace("/", ".").replace("-", ".")
    s = (d + " " + t.strip()).strip()
    for f in ("%Y.%m.%d %H:%M:%S", "%Y.%m.%d %H:%M", "%d.%m.%Y %H:%M:%S", "%d.%m.%Y %H:%M",
              "%Y.%m.%dT%H:%M:%S", "%Y.%m.%d"):
        try:
            return datetime.strptime(s, f)
        except ValueError:
            pass
    raise DataError("cannot read the date %r" % s)


def load_csv(path, tz="mt5"):
    """Bars from a MetaTrader 5 export (<DATE> <TIME> <OPEN> ...; tab, comma or
    semicolon) or any CSV with date/time/open/high/low/close columns.
    Times are converted from the file's clock (`tz`) to UTC."""
    off = server_offset(tz)
    with open(path, newline="", encoding="utf-8-sig") as f:
        head = f.readline()
        delim = "\t" if "\t" in head else (";" if ";" in head else ",")
        cols = [c.strip().strip("<>").lower() for c in head.strip().split(delim)]
        rows = list(csv.reader(f, delimiter=delim))
    idx = {c: i for i, c in enumerate(cols)}
    for need in ("open", "high", "low", "close"):
        if need not in idx:
            raise DataError("%s has no %r column (columns: %s)" % (path, need, ", ".join(cols)))
    dcol = idx.get("date", idx.get("datetime", idx.get("time")))
    tcol = idx.get("time") if "date" in idx else None
    if dcol is None:
        raise DataError("%s has no date column" % path)
    bars = {}
    for r in rows:
        if not r or len(r) < len(cols):
            continue
        local = _parse_dt(r[dcol], r[tcol] if tcol is not None else "")
        guess = local.replace(tzinfo=fc.UTC) - timedelta(hours=2)
        u = local.replace(tzinfo=fc.UTC) - timedelta(hours=off(guess))
        t = fc.epoch(u)
        t -= t % fc.BAR_SEC
        o, h, l, c = (float(r[idx[k]]) for k in ("open", "high", "low", "close"))
        bars[t] = (t, o, h, l, c)
    return [bars[t] for t in sorted(bars)]


# ------------------------------------------------------------------ calendar

def parse_calendar(raw):
    try:
        items = json.loads(raw)
    except ValueError as e:
        raise DataError("unexpected calendar reply: %s" % e)
    out = []
    for e in items:
        try:
            u = datetime.fromisoformat(str(e["date"]).replace("Z", "+00:00"))
        except (KeyError, ValueError):
            continue
        if u.tzinfo is None:
            u = u.replace(tzinfo=fc.UTC)
        out.append({"t": fc.epoch(u), "currency": str(e.get("country", "")).upper(),
                    "impact": str(e.get("impact", "")), "title": str(e.get("title", "")),
                    "forecast": e.get("forecast") or "", "previous": e.get("previous") or ""})
    return sorted(out, key=lambda x: x["t"])


def fetch_calendar():
    return parse_calendar(http_get(CALENDAR))
