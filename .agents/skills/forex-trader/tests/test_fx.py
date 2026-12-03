"""Offline tests for the forex-trader skill. Run from anywhere:

    python3 -m unittest discover -s .agents/skills/forex-trader/tests -v
"""
import contextlib
import io
import json
import os
import random
import sys
import tempfile
import unittest
from datetime import date, datetime, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import fxcore as fc  # noqa: E402
import fxdata as fd  # noqa: E402
import fx  # noqa: E402

U = fc.UTC


def ep(y, mo, d, h, mi=0):
    return fc.epoch(datetime(y, mo, d, h, mi, tzinfo=U))


def flat_day(day_utc_start, price=1.1000, n=288):
    return [(day_utc_start + i * 300, price, price + 0.0002, price - 0.0002, price) for i in range(n)]


class Pips(unittest.TestCase):
    def test_pip_size_and_digits(self):
        self.assertEqual(fc.pip_size("EURUSD"), 0.0001)
        self.assertEqual(fc.pip_size("usd/jpy"), 0.01)
        self.assertEqual(fc.digits("GBPJPY"), 3)
        self.assertAlmostEqual(fc.to_pips("EURUSD", 0.0025), 25.0)
        with self.assertRaises(ValueError):
            fc.norm_pair("TSLA")

    def test_market_name(self):
        self.assertEqual(fc.market_name("USD", "EUR"), "EURUSD")
        self.assertEqual(fc.market_name("JPY", "USD"), "USDJPY")
        self.assertEqual(fc.market_name("GBP", "AUD"), "GBPAUD")


class Clocks(unittest.TestCase):
    def test_london_dst_2026(self):  # last Sundays: Mar 29, Oct 25
        self.assertEqual(fc.london_offset(datetime(2026, 3, 29, 0, 59, tzinfo=U)), 0)
        self.assertEqual(fc.london_offset(datetime(2026, 3, 29, 1, 0, tzinfo=U)), 1)
        self.assertEqual(fc.london_offset(datetime(2026, 10, 25, 0, 59, tzinfo=U)), 1)
        self.assertEqual(fc.london_offset(datetime(2026, 10, 25, 1, 0, tzinfo=U)), 0)

    def test_newyork_dst_2026(self):  # Mar 8, Nov 1
        self.assertEqual(fc.newyork_offset(datetime(2026, 3, 8, 6, 59, tzinfo=U)), -5)
        self.assertEqual(fc.newyork_offset(datetime(2026, 3, 8, 7, 0, tzinfo=U)), -4)
        self.assertEqual(fc.newyork_offset(datetime(2026, 11, 1, 5, 59, tzinfo=U)), -4)
        self.assertEqual(fc.newyork_offset(datetime(2026, 11, 1, 6, 0, tzinfo=U)), -5)

    def test_round_trip(self):
        for zone in ("london", "newyork", "tokyo", "baghdad"):
            for m in (1, 4, 7, 11):
                local = datetime(2026, m, 15, 8, 0)
                self.assertEqual(fc.to_local(fc.to_utc(local, zone), zone), local)

    def test_market_hours(self):
        self.assertFalse(fc.market_status(datetime(2026, 12, 5, 12, tzinfo=U))[0])        # Saturday
        self.assertFalse(fc.market_status(datetime(2026, 12, 4, 22, 30, tzinfo=U))[0])    # Fri 17:30 NY
        self.assertTrue(fc.market_status(datetime(2026, 12, 6, 22, 30, tzinfo=U))[0])     # Sun 17:30 NY
        self.assertTrue(fc.market_status(datetime(2026, 12, 3, 10, tzinfo=U))[0])

    def test_fx_day_rollover(self):
        self.assertEqual(fc.fx_day(datetime(2026, 12, 6, 22, 30, tzinfo=U)), date(2026, 12, 7))  # Sunday eve -> Mon
        self.assertEqual(fc.fx_day(datetime(2026, 12, 3, 21, 59, tzinfo=U)), date(2026, 12, 3))
        self.assertEqual(fc.fx_day(datetime(2026, 12, 3, 22, 0, tzinfo=U)), date(2026, 12, 4))


class Setup(unittest.TestCase):
    """Tue 1 Dec 2026, London = UTC. Asian range 00:00-07:00 London."""

    def bars(self):
        d0 = ep(2026, 12, 1, 0)
        bs = []
        for i in range(192):  # 00:00 to 16:00
            t = d0 + i * 300
            if t < ep(2026, 12, 1, 7):
                bs.append((t, 1.1000, 1.1010, 1.0990, 1.1000))
            elif t < ep(2026, 12, 1, 7, 30):
                bs.append((t, 1.1000, 1.1009, 1.0995, 1.1005))
            elif t == ep(2026, 12, 1, 7, 30):
                bs.append((t, 1.1005, 1.1014, 1.1004, 1.1012))   # closes above 1.1010
            else:
                bs.append((t, 1.1012, 1.1040, 1.1010, 1.1030))
        return bs

    def test_trigger_long(self):
        s = fc.SETUPS["asian-breakout"]
        ev = fc.evaluate(self.bars(), s, date(2026, 12, 1))
        self.assertEqual(ev["state"], "triggered")
        self.assertEqual(ev["side"], "long")
        self.assertEqual(ev["entry"], 1.1012)
        self.assertEqual(ev["entry_time"], ep(2026, 12, 1, 7, 35))
        self.assertEqual((ev["range_high"], ev["range_low"]), (1.1010, 1.0990))

    def test_incomplete_bar_waits(self):
        s = fc.SETUPS["asian-breakout"]
        ev = fc.evaluate(self.bars(), s, date(2026, 12, 1), now=ep(2026, 12, 1, 7, 32))
        self.assertEqual(ev["state"], "waiting")
        ev = fc.evaluate(self.bars(), s, date(2026, 12, 1), now=ep(2026, 12, 1, 6, 0))
        self.assertEqual(ev["state"], "range-forming")

    def test_short_only_never_fires(self):
        ev = fc.evaluate(self.bars(), fc.SETUPS["asian-breakout"], date(2026, 12, 1), side="short")
        self.assertEqual(ev["state"], "expired")

    def test_summer_session_is_an_hour_earlier_in_utc(self):
        T = fc.session_times(fc.SETUPS["london-orb"], date(2026, 7, 1))
        self.assertEqual(T["range_start"], ep(2026, 7, 1, 7))   # 08:00 BST = 07:00 UTC
        T = fc.session_times(fc.SETUPS["london-orb"], date(2026, 12, 1))
        self.assertEqual(T["range_start"], ep(2026, 12, 1, 8))

    def test_stop_and_target(self):
        st = fc.stop_price("EURUSD", "long", 1.1012, "range-mid", 1.1010, 1.0990)
        self.assertEqual(st, 1.1)
        self.assertEqual(fc.target_price("EURUSD", "long", 1.1012, st, "2R"), 1.1036)
        st = fc.stop_price("USDJPY", "short", 150.25, "pips:20")
        self.assertEqual(st, 150.45)
        self.assertEqual(fc.target_price("USDJPY", "short", 150.25, st, "1.5R"), 149.95)
        self.assertEqual(fc.stop_price("EURUSD", "long", 1.1, "range-opposite", 1.101, 1.099), 1.099)

    def test_check_plan(self):
        self.assertEqual(fc.check_plan("EURUSD", "long", 1.1012, 1.1, 1.1036, 1.0), [])
        self.assertTrue(fc.check_plan("EURUSD", "long", 1.1012, 1.1020, 1.1036, 1.0))
        self.assertIn("spread", fc.check_plan("EURUSD", "long", 1.1012, 1.1010, 1.1036, 1.0)[0])


class Walk(unittest.TestCase):
    def test_tie_goes_to_stop(self):
        bars = [(0, 1.1, 1.103, 1.098, 1.1)]
        self.assertEqual(fc.walk(bars, "long", 1.1, 1.099, 1.102)[0], "stop")

    def test_gap_fills_at_open(self):
        bars = [(0, 1.1, 1.1005, 1.0995, 1.1), (300, 1.0980, 1.0985, 1.0975, 1.098)]
        out, px, _ = fc.walk(bars, "long", 1.1, 1.099, 1.102)
        self.assertEqual((out, px), ("stop", 1.098))

    def test_flat_at_close(self):
        bars = [(0, 1.1, 1.1005, 1.0995, 1.1003)]
        out, px, _ = fc.walk(bars, "short", 1.1, 1.101, 1.098)
        self.assertEqual((out, px), ("flat", 1.1003))
        self.assertAlmostEqual(fc.r_multiple("short", 1.1, 1.101, 1.1003), -0.3)


class Money(unittest.TestCase):
    def test_pip_values(self):
        self.assertAlmostEqual(fc.pip_value("EURUSD", "USD", {}), 10.0)
        self.assertAlmostEqual(fc.pip_value("USDJPY", "USD", {"USDJPY": 150.0}), 1000 / 150.0)
        self.assertAlmostEqual(fc.pip_value("EURGBP", "USD", {"GBPUSD": 1.25}), 12.5)
        self.assertAlmostEqual(fc.convert(100, "EUR", "JPY", {"EURUSD": 1.1, "USDJPY": 150}), 16500)

    def test_needed_rates(self):
        self.assertEqual(fc.needed_rates("EURUSD", "USD"), [])
        self.assertEqual(fc.needed_rates("EURGBP", "USD"), ["GBPUSD", "EURUSD"])
        self.assertEqual(fc.needed_rates("USDJPY", "USD"), [])

    def test_size_by_risk(self):
        # 20-pip stop + 1 spread = 21 pips x $10 = $210 a lot; $10 risk -> 0.047 -> 0.04
        z = fc.size_position("EURUSD", 1.1, 1.098, "USD", {}, 10.0, 1.0)
        self.assertEqual(z["lots"], 0.04)
        self.assertEqual(z["decided_by"], "risk")
        self.assertAlmostEqual(z["loss_at_stop"], 8.4)
        self.assertAlmostEqual(z["margin"], 44.0)

    def test_size_refuses_when_min_lot_too_big(self):
        z = fc.size_position("EURUSD", 1.1, 1.09, "USD", {}, 5.0, 1.0)   # 100 pips: 0.01 lot = $10.10
        self.assertEqual(z["lots"], 0.0)
        self.assertIn("minimum", z["refused"])

    def test_size_capped_by_margin(self):
        z = fc.size_position("EURUSD", 1.1, 1.098, "USD", {}, 1000.0, 1.0, leverage=100, margin_budget=110)
        self.assertEqual((z["lots"], z["decided_by"]), (0.1, "margin"))

    def test_exposure(self):
        ex = fc.exposure([{"pair": "EURUSD", "side": "long"}, {"pair": "GBPUSD", "side": "long"},
                          {"pair": "USDJPY", "side": "short"}])
        self.assertEqual(ex["USD"], -3)
        self.assertEqual(ex["JPY"], 1)

    def test_yes(self):
        for r in ("yes", "Yes", " نعم ", "موافق"):
            self.assertTrue(fc.is_yes(r), r)
        for r in ("yes but half", "maybe", "", "no", "ok"):
            self.assertFalse(fc.is_yes(r), r)


class Data(unittest.TestCase):
    def test_mt5_csv_clock(self):
        with tempfile.TemporaryDirectory() as d:
            p = os.path.join(d, "EURUSD_M5.csv")
            with open(p, "w") as f:
                f.write("<DATE>\t<TIME>\t<OPEN>\t<HIGH>\t<LOW>\t<CLOSE>\t<TICKVOL>\t<VOL>\t<SPREAD>\n")
                f.write("2026.07.01\t10:00:00\t1.1\t1.1002\t1.0998\t1.1001\t100\t0\t5\n")
                f.write("2026.12.01\t10:00:00\t1.1\t1.1002\t1.0998\t1.1001\t100\t0\t5\n")
            bars = fd.load_csv(p, "mt5")
        self.assertEqual(bars[0][0], ep(2026, 7, 1, 7))    # server UTC+3 in summer
        self.assertEqual(bars[1][0], ep(2026, 12, 1, 8))   # server UTC+2 in winter

    def test_calendar_and_blackout(self):
        raw = json.dumps([
            {"title": "Non-Farm Employment Change", "country": "USD", "date": "2026-12-04T08:30:00-05:00",
             "impact": "High", "forecast": "180K", "previous": "150K"},
            {"title": "German Buba President Speaks", "country": "EUR", "date": "2026-12-04T09:00:00+01:00",
             "impact": "Medium"},
        ]).encode()
        ev = fd.parse_calendar(raw)
        self.assertEqual(ev[1]["t"], ep(2026, 12, 4, 13, 30))
        hits = fc.events_for(ev, "EURUSD", ep(2026, 12, 4, 13), ep(2026, 12, 4, 14), ["High"])
        self.assertEqual([e["title"] for e in hits], ["Non-Farm Employment Change"])
        self.assertEqual(fc.events_for(ev, "AUDJPY", 0, 2 ** 40, ["High"]), [])

    def test_yahoo_parse(self):
        raw = json.dumps({"chart": {"result": [{"meta": {"regularMarketPrice": 1.1},
                                                 "timestamp": [1764547200, 1764547500],
                                                 "indicators": {"quote": [{"open": [1.1, None], "high": [1.11, 1],
                                                                           "low": [1.09, 1], "close": [1.1, 1]}]}}]}})
        bars, price = fd.parse_yahoo(raw.encode())
        self.assertEqual(len(bars), 1)
        self.assertEqual(price, 1.1)


def load(d, name):
    with open(os.path.join(d, name), encoding="utf-8") as f:
        return json.load(f)


def synthetic_csv(path, start=date(2026, 10, 26), days=46, seed=7, price=1.1000, scale=1.0, sym="EURUSD"):
    """A random walk with a little intraday volatility shape, written as an MT5 export."""
    rng = random.Random(seed)
    p = price
    off = fd.server_offset("mt5")
    with open(path, "w") as f:
        f.write("<DATE>\t<TIME>\t<OPEN>\t<HIGH>\t<LOW>\t<CLOSE>\t<TICKVOL>\t<VOL>\t<SPREAD>\n")
        t = datetime(start.year, start.month, start.day, tzinfo=U) - timedelta(hours=2)
        end = t + timedelta(days=days)
        while t < end:
            ok, _ = fc.market_status(t, sym)
            if ok:
                hour = t.hour
                vol = (0.00025 if 7 <= hour < 17 else 0.0001) * scale
                o = p
                c = o + rng.gauss(0, vol)
                h = max(o, c) + abs(rng.gauss(0, vol / 2))
                l = min(o, c) - abs(rng.gauss(0, vol / 2))
                s = t + timedelta(hours=off(t))
                f.write("%s\t%s\t%.5f\t%.5f\t%.5f\t%.5f\t100\t0\t8\n"
                        % (s.strftime("%Y.%m.%d"), s.strftime("%H:%M:%S"), o, h, l, c))
                p = c
            t += timedelta(minutes=5)


class Gold(unittest.TestCase):
    def test_spec(self):
        self.assertEqual(fc.norm_pair("gold"), "XAUUSD")
        self.assertEqual(fc.norm_pair("XAU/USD"), "XAUUSD")
        self.assertEqual((fc.pip_size("XAUUSD"), fc.digits("XAUUSD"), fc.contract_size("XAUUSD")), (0.10, 2, 100))
        self.assertEqual((fc.pip_size("XAGUSD"), fc.digits("XAGUSD"), fc.contract_size("XAGUSD")), (0.01, 3, 5000))
        self.assertAlmostEqual(fc.to_pips("XAUUSD", 5.0), 50.0)          # $5 = 50 pips
        self.assertEqual(fc.unit_label("XAUUSD", 5), "5 oz of gold")
        self.assertEqual(fd.yahoo_symbol("XAUUSD"), "GC=F")
        self.assertEqual(fd.yahoo_symbol("EURUSD"), "EURUSD=X")

    def test_pip_value_and_size(self):
        # 1 lot = 100 oz: a $0.10 pip = $10 a lot
        self.assertAlmostEqual(fc.pip_value("XAUUSD", "USD", {}), 10.0)
        # $5 stop = 50 pips + 3 pips spread = 53 x $10 = $530 a lot; $10 risk -> 0.0188 -> 0.01
        z = fc.size_position("XAUUSD", 2650.0, 2645.0, "USD", {}, 10.0, 3.0)
        self.assertEqual(z["lots"], 0.01)
        self.assertAlmostEqual(z["loss_at_stop"], 5.30)
        self.assertAlmostEqual(z["margin"], 26.50)                       # 100 oz x 2650 / 100 x 0.01
        self.assertEqual(z["units"], 1)
        # $20 stop with only $10 to risk: even 0.01 lot loses $20.30 -> refused
        z = fc.size_position("XAUUSD", 2650.0, 2630.0, "USD", {}, 10.0, 3.0)
        self.assertEqual(z["lots"], 0.0)

    def test_other_account_currency(self):
        self.assertEqual(fc.needed_rates("XAUUSD", "EUR"), ["EURUSD"])
        rates = {"XAUUSD": 2650.0, "EURUSD": 1.10}
        self.assertAlmostEqual(fc.pip_value("XAUUSD", "EUR", rates), 10.0 / 1.10)
        self.assertAlmostEqual(fc.margin("XAUUSD", "EUR", rates, 1.0, 100), 2650 / 1.10)

    def test_stop_target(self):
        st = fc.stop_price("XAUUSD", "long", 2650.37, "pips:50")
        self.assertEqual(st, 2645.37)
        self.assertEqual(fc.target_price("XAUUSD", "long", 2650.37, st, "2R"), 2660.37)
        st = fc.stop_price("XAUUSD", "short", 2650.37, "range-mid", 2652.0, 2641.25)
        self.assertEqual(st, 2646.63)                                    # mid 2646.625, rounded up for a short

    def test_hours(self):
        # Monday 17:30 New York (22:30 UTC in December): gold's daily break, forex open
        u = datetime(2026, 12, 7, 22, 30, tzinfo=U)
        self.assertFalse(fc.market_status(u, "XAUUSD")[0])
        self.assertTrue(fc.market_status(u, "EURUSD")[0])
        # Sunday 17:30 New York: forex open, gold not yet
        u = datetime(2026, 12, 6, 22, 30, tzinfo=U)
        self.assertFalse(fc.market_status(u, "XAUUSD")[0])
        self.assertTrue(fc.market_status(u, "EURUSD")[0])
        self.assertTrue(fc.market_status(datetime(2026, 12, 8, 9, tzinfo=U), "XAUUSD")[0])

    def test_usd_news_hits_gold(self):
        ev = [{"t": 100, "currency": "USD", "impact": "High", "title": "CPI"}]
        self.assertEqual(len(fc.events_for(ev, "XAUUSD", 0, 200, ["High"])), 1)

    def test_exposure_counts_usd(self):
        ex = fc.exposure([{"pair": "XAUUSD", "side": "long"}, {"pair": "EURUSD", "side": "long"}])
        self.assertEqual((ex["XAU"], ex["USD"]), (1, -2))


class Pipeline(unittest.TestCase):
    """The whole flow on generated bars: plan -> sim -> size -> risk -> ticket -> journal."""

    def run_fx(self, *argv):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            code = fx.main(list(argv) + ["--dir", self.dir, "--csv-dir", self.csvdir])
        return code, buf.getvalue()

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = os.path.join(self.tmp.name, "forex")
        self.csvdir = os.path.join(self.tmp.name, "csv")
        os.makedirs(self.csvdir)
        synthetic_csv(os.path.join(self.csvdir, "EURUSD_M5.csv"))

    def tearDown(self):
        self.tmp.cleanup()

    def test_flow(self):
        now = ["--now", "2026-12-08 09:00"]           # Tuesday, London = UTC in December
        code, out = self.run_fx("sessions", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("Forex: OPEN", out)
        code, out = self.run_fx("scan", "--pairs", "EURUSD", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("EURUSD", out)

        code, out = self.run_fx("plan", "EURUSD", "--side", "long", "--entry", "1.10000", "--at", "08:55",
                                "--stop", "pips:15", "--target", "2R", "--write", *now)
        self.assertEqual(code, 0, out)
        plan = load(self.dir, "plan.json")
        self.assertEqual((plan["stop"], plan["target"], plan["target_r"]), (1.0985, 1.103, 2.0))

        code, out1 = self.run_fx("sim", "--runs", "2000", "--write", *now)
        self.assertEqual(code, 0, out1)
        code, out2 = self.run_fx("sim", "--runs", "2000", *now)
        self.assertEqual(out1.split("Wrote")[0], out2)                 # same seed, same answer
        mc = load(self.dir, "timemachine.json")["mc"]
        self.assertAlmostEqual(mc["p_target"] + mc["p_stop"] + mc["p_flat"], 1.0)

        code, out = self.run_fx("size", "--write", *now)
        self.assertEqual(code, 0, out)
        order = load(self.dir, "orders.json")[0]
        # $10 risk / ((15 + 1) pips x $10) = 0.0625 -> 0.06 lots
        self.assertEqual(order["lots"], 0.06)

        code, out = self.run_fx("ticket", "approve", "--reply", "yes", *now)
        self.assertEqual(code, 1)
        self.assertIn("not risk-checked", out)

        code, out = self.run_fx("risk", "--price", "1.10010", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("PASS", out.splitlines()[0], out)
        self.assertIn("WARN  news", out)

        code, out = self.run_fx("ticket", "approve", "--reply", "yes, but make it smaller", *now)
        self.assertEqual(code, 1)
        code, out = self.run_fx("ticket", "approve", "--reply", "نعم", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("MT5: Symbol EURUSD | Type Buy | Volume 0.06 | SL 1.09850 | TP 1.10300", out)

        code, out = self.run_fx("risk", "--price", "1.10010", *now)        # same pair already open
        self.assertIn("BLOCK", out.splitlines()[0])
        self.assertIn("duplicate", out)

        code, out = self.run_fx("ticket", "result", "--id", "1", "--exit", "1.0985", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("-9.00 USD (-0.94R)", out)
        csvp = os.path.join(self.tmp.name, "j.csv")
        code, out = self.run_fx("journal", "--out", csvp, *now)
        self.assertIn("1 closed: 0 won", out)
        self.assertTrue(os.path.exists(csvp))

    def test_risk_blocks(self):
        now = ["--now", "2026-12-08 09:00"]
        self.run_fx("plan", "EURUSD", "--side", "long", "--entry", "1.10000", "--at", "08:55",
                    "--stop", "pips:15", "--target", "1R", "--write", *now)
        self.run_fx("size", "--write", *now)
        os.makedirs(self.dir, exist_ok=True)
        with open(os.path.join(self.dir, "events.json"), "w") as f:
            json.dump([{"time": "2026-12-08T09:15:00Z", "currency": "EUR", "impact": "High",
                        "title": "German ZEW"}], f)
        code, out = self.run_fx("risk", "--price", "1.10080", *now)
        self.assertIn("BLOCK", out.splitlines()[0])
        self.assertIn("reward:risk", out)          # 1R under the 1.5 minimum
        self.assertIn("do not chase", out)         # 8 pips = 0.53R past the entry
        self.assertIn("German ZEW", out)           # inside the 30-minute blackout
        code, out = self.run_fx("risk", "--price", "1.10000", "--now", "2026-12-11 18:00")
        self.assertIn("weekend gap", out)          # Friday 18:00 London = 13:00 New York, after the cutoff
        self.assertIn("stale", out)

    def approve_via_bridge(self, mdir):
        now = ["--now", "2026-12-08 09:00"]
        self.run_fx("plan", "EURUSD", "--side", "long", "--entry", "1.10000", "--at", "08:55",
                    "--stop", "pips:15", "--target", "2R", "--write", *now)
        self.run_fx("size", "--write", *now)
        self.run_fx("risk", "--price", "1.10010", *now)
        return self.run_fx("ticket", "approve", "--reply", "yes", "--mt5-dir", mdir, *now)

    def test_bridge_signal(self):
        mdir = os.path.join(self.tmp.name, "Common", "Files")
        os.makedirs(mdir)
        code, out = self.approve_via_bridge(mdir)
        self.assertEqual(code, 0, out)
        self.assertIn("FxTicketBridge EA", out)
        with open(os.path.join(mdir, "fx_signals.csv"), encoding="ascii", newline="") as f:
            lines = f.read().split("\r\n")
        self.assertEqual(lines[0], ",".join(fx.SIG_COLS))
        row = dict(zip(fx.SIG_COLS, lines[1].split(",")))
        fp = load(self.dir, "orders.json")[0]["fingerprint"]
        self.assertEqual(row["id"], "1-" + fp[:6])
        self.assertEqual((row["pair"], row["side"], row["lots"]), ("EURUSD", "long", "0.06"))
        self.assertEqual((row["entry"], row["sl"], row["tp"]), ("1.10000", "1.09850", "1.10300"))
        self.assertEqual(row["max_dev_pips"], "3.75")                   # 0.25R of 15 pips
        self.assertEqual(int(row["expires_utc"]), ep(2026, 12, 8, 9, 10))  # 10 minutes
        self.assertEqual(int(row["flat_utc"]), ep(2026, 12, 8, 16))
        self.assertEqual(row["mode"], "demo")
        self.assertEqual((row["pip_size"], row["max_spread_pips"]), ("0.0001", "3.0"))

    def test_bridge_sync(self):
        mdir = os.path.join(self.tmp.name, "Files")
        os.makedirs(mdir)
        self.approve_via_bridge(mdir)
        sid = load(self.dir, "state/journal.json")[0]["signal_id"]
        with open(os.path.join(mdir, "fx_results.csv"), "w", newline="") as f:   # what the EA writes
            f.write("id,fingerprint,event,time_utc,position,price,lots,profit,note\r\n")
            f.write("%s,abc,OPENED,%d,5551234,1.10003,0.06,0.00,fx-abc\r\n" % (sid, ep(2026, 12, 8, 9, 1)))
        code, out = self.run_fx("ticket", "sync", "--mt5-dir", mdir, "--now", "2026-12-08 09:05")
        self.assertIn("OPENED: 0.06 lots EURUSD at 1.10003 (position 5551234)", out)
        e = load(self.dir, "state/journal.json")[0]
        self.assertEqual((e["status"], e["fill"]), ("open", 1.10003))
        with open(os.path.join(mdir, "fx_results.csv"), "a", newline="") as f:
            f.write("%s,abc,CLOSED,%d,5551234,1.10300,0.06,17.40,target\r\n" % (sid, ep(2026, 12, 8, 11)))
        code, out = self.run_fx("ticket", "sync", "--mt5-dir", mdir, "--now", "2026-12-08 11:05")
        self.assertIn("CLOSED (target) at 1.10300: +17.40 USD", out)
        code, out = self.run_fx("ticket", "sync", "--mt5-dir", mdir, "--now", "2026-12-08 11:06")
        self.assertIn("nothing new", out)                                 # idempotent
        e = load(self.dir, "state/journal.json")[0]
        self.assertEqual((e["status"], e["pnl"], e["r"]), ("closed", 17.4, 1.81))

    def test_bridge_refused_cancels(self):
        mdir = os.path.join(self.tmp.name, "Files")
        os.makedirs(mdir)
        self.approve_via_bridge(mdir)
        sid = load(self.dir, "state/journal.json")[0]["signal_id"]
        with open(os.path.join(mdir, "fx_results.csv"), "w", newline="") as f:
            f.write("%s,abc,REFUSED,%d,0,0,0.06,0,price ran 5.0 pips past the entry\r\n" % (sid, ep(2026, 12, 8, 9)))
        code, out = self.run_fx("ticket", "sync", "--mt5-dir", mdir, "--now", "2026-12-08 09:05")
        self.assertIn("not opened, REFUSED", out)
        self.assertEqual(load(self.dir, "state/journal.json")[0]["status"], "cancelled")

    def test_gold_flow(self):
        # broker names it GOLD: the file GOLD_M5.csv is found for XAUUSD
        synthetic_csv(os.path.join(self.csvdir, "GOLD_M5.csv"), price=2650.0, scale=2650 / 1.1 * 1.6,
                      seed=3, sym="XAUUSD")
        now = ["--now", "2026-12-08 09:00"]
        code, out = self.run_fx("scan", "--pairs", "XAUUSD", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("XAUUSD", out)
        code, out = self.run_fx("plan", "GOLD", "--side", "long", "--entry", "2650.00", "--at", "08:55",
                                "--stop", "pips:60", "--target", "2R", "--write", *now)
        self.assertEqual(code, 0, out)
        plan = load(self.dir, "plan.json")
        self.assertEqual((plan["pair"], plan["stop"], plan["target"]), ("XAUUSD", 2644.0, 2662.0))
        code, out = self.run_fx("sim", "--runs", "1000", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("TIME MACHINE LONG XAUUSD", out)
        code, out = self.run_fx("size", "--write", "--balance", "5000", *now)
        self.assertEqual(code, 0, out)
        # 1% of 5000 = $50 / ((60 + 3) pips x $10) = 0.079 -> 0.07 lots = 7 oz
        o = load(self.dir, "orders.json")[0]
        self.assertEqual((o["lots"], o["units"]), (0.07, 7))
        self.assertIn("7 oz of gold", out)
        code, out = self.run_fx("risk", "--price", "2650.20", "--balance", "5000", *now)
        self.assertIn("PASS", out.splitlines()[0], out)
        mdir = os.path.join(self.tmp.name, "Files")
        os.makedirs(mdir)
        code, out = self.run_fx("ticket", "approve", "--reply", "yes", "--mt5-dir", mdir, "--balance", "5000", *now)
        self.assertEqual(code, 0, out)
        self.assertIn("MT5: Symbol XAUUSD | Type Buy | Volume 0.07 | SL 2644.00 | TP 2662.00", out)
        with open(os.path.join(mdir, "fx_signals.csv"), encoding="ascii", newline="") as f:
            row = dict(zip(fx.SIG_COLS, f.read().split("\r\n")[1].split(",")))
        self.assertEqual((row["pip_size"], row["max_spread_pips"], row["max_dev_pips"]), ("0.1", "5.0", "15.00"))
        # a 7 oz loss from 2650.00 to 2644.00 = -$42.00
        code, out = self.run_fx("ticket", "result", "--id", "1", "--exit", "2644.00", "--balance", "5000", *now)
        self.assertIn("-42.00 USD", out)

    def test_refuses_untriggered_plan(self):
        code, out = self.run_fx("plan", "EURUSD", "--side", "long", "--now", "2026-12-08 06:00")
        self.assertEqual(code, 1)
        self.assertIn("range-forming", out)


if __name__ == "__main__":
    unittest.main()
