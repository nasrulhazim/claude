# Rules script

Save the block below as `~/.claude/sell-item/rules.py`. It holds the arithmetic and the limits so the
model does not have to: a price under the lowest cannot pass, however good the buyer's story is.

| Command | Does |
|---|---|
| `price --sold … ` or `--asking …` | List price, private lowest, confidence |
| `item NAME --list N --lowest N` | Save or update an item; also `--status`, `--listed YYYY-MM-DD` |
| `items` | Everything saved, lowest prices included, for the seller only |
| `offer NAME --offer N --quoted …` | Next move for one buyer |
| `check NAME --price N` | Reads a reply on stdin. PASS, or FAIL with reasons and exit code 1 |
| `drops --percent 10 --every 7` | Which listings are due a price drop |
| `dropped NAME --price N` | Record a drop the seller has made |
| `bundle NAME NAME …` | Price for a lot, never under the sum of the lowest prices |
| `flip --buy N --sold … --fee % --cost N` | Profit from buying to resell |
| `sold NAME --price N` | Log a sale to `sales.csv`; `--paid` for flips, `--where` for the channel |
| `sales 2026-12` | Totals for a period |

Data stays in `~/.claude/sell-item/`. Set `SELL_ITEM_HOME` or `SELL_ITEM_CURRENCY` to change the folder
or the currency. The script opens no network connection and sends nothing.

`check` catches patterns, not meaning. It knows `RM65`, `RM1.3k`, `65 ringgit`, `65 nett` and
`last 65`; it can miss a price written in words. A person still reads every reply.

<!-- file: rules.py -->
````python
#!/usr/bin/env python3
"""Price rules for /sell-item. Plain Python 3.9+, no installs, no network."""
import argparse
import csv
import datetime as dt
import json
import math
import os
import re
import statistics
import sys
from pathlib import Path

HOME = Path(os.environ.get("SELL_ITEM_HOME", Path.home() / ".claude" / "sell-item"))
CUR = os.environ.get("SELL_ITEM_CURRENCY", "RM")
ITEMS, SALES = HOME / "items.json", HOME / "sales.csv"


def fail(msg):
    sys.exit(f"ERROR  {msg}")


def show(n):
    return f"{CUR}{n:,.0f}" if float(n).is_integer() else f"{CUR}{n:,.2f}"


def step(n):
    return 1 if n < 20 else 5 if n < 200 else 10 if n < 1000 else 50


def up(n):
    return math.ceil(round(n / step(n), 6)) * step(n)


def load():
    return json.loads(ITEMS.read_text()) if ITEMS.exists() else {}


def save(items):
    HOME.mkdir(parents=True, exist_ok=True)
    ITEMS.write_text(json.dumps(items, indent=2, ensure_ascii=False))


def get(items, name):
    hits = [k for k in items if k.lower() == name.lower()] or [k for k in items if name.lower() in k.lower()]
    if len(hits) != 1:
        fail(f"{'no item' if not hits else 'more than one item'} matches '{name}'. Known: {', '.join(items) or 'none'}")
    return hits[0], items[hits[0]]


def trim(values):
    """Drop prices more than 2x away from the median: other models, lots, broken units."""
    mid = statistics.median(values)
    return sorted(v for v in values if mid / 2 <= v <= mid * 2)


def cmd_price(a):
    """Real sales beat asking prices. Asking prices are discounted and never score above LOW."""
    if not a.sold and not a.asking:
        fail("give --sold or --asking")
    if min((a.sold or []) + (a.asking or [])) <= 0:
        fail("prices must be above zero")
    kept = trim(a.sold or a.asking)
    typical = statistics.median(kept) * (1 if a.sold else 0.9)
    low = (statistics.quantiles(kept, n=4)[0] if len(kept) >= 4 else kept[0]) * (1 if a.sold else 0.85)
    conf = "LOW" if not a.sold or len(kept) < 4 else "MEDIUM" if len(kept) < 8 else "HIGH"
    listing, lowest = up(typical * 1.1), min(up(low), up(typical))
    print(f"BASED ON    {len(kept)} {'sales' if a.sold else 'asking prices, not sales'}"
          f" ({len(a.sold or a.asking) - len(kept)} dropped)")
    print(f"TYPICAL     {show(round(typical))}\nLIST AT     {show(listing)}\nLOWEST      {show(lowest)}  private")
    print(f"CONFIDENCE  {conf}")


def cmd_item(a):
    items = load()
    old = items.get(a.name, {})
    price = a.list if a.list is not None else old.get("list")
    if price is None:
        fail("a new item needs --list")
    lowest = a.lowest if a.lowest is not None else old.get("lowest", price)
    if not 0 < lowest <= price:
        fail("lowest must be above zero and not above the list price")
    listed = a.listed or old.get("listed")
    if listed:
        dt.date.fromisoformat(listed)
    items[a.name] = {"list": price, "lowest": lowest, "listed": listed, "status": a.status or old.get("status", "ready")}
    save(items)
    print(f"SAVED  {a.name}: list {show(price)}, lowest {show(lowest)} (private), {items[a.name]['status']}")


def cmd_items(_):
    for name, i in load().items():
        print(f"{i['status']:<8} {name}: list {show(i['list'])}, lowest {show(i['lowest'])}, listed {i['listed'] or '-'}")


def cmd_offer(a):
    """Next move for one buyer. --quoted holds every price already given to them, oldest first."""
    name, i = get(load(), a.name)
    top, floor, quoted = i["list"], i["lowest"], a.quoted or []
    if i["status"] in ("pending", "sold"):
        return print(f"MOVE  {i['status'].upper()}: tell them, offer to keep them as a backup")
    if a.offer > top:
        return print("MOVE  STOP: offer above the asking price is a common scam opening. Ask the seller")
    last = min(quoted) if quoted else top
    share = {0: 0.7, 1: 0.35}.get(len(quoted), 0)
    target = min(last, max(floor, up(floor + (top - floor) * share)))
    if quoted and target >= last:  # rounding must not repeat a price already refused
        target = max(floor, last - step(last))
    if a.offer >= target:
        return print(f"MOVE  ACCEPT at {show(a.offer)}")
    if len(quoted) >= 3:
        return print("MOVE  CLOSE: thank them, leave the door open, no new price")
    kind = "FIRM" if top == floor else "FINAL" if target == floor or len(quoted) == 2 else "COUNTER"
    print(f"MOVE  {kind} at {show(target)}")


MONEY = re.compile(
    r"(?:\b(?:rm|myr)|\$)\s*(\d[\d,]*(?:\.\d+)?)\s*(k\b)?"
    r"|\b(\d[\d,]*(?:\.\d+)?)\s*(k\b)?\s*(?:ringgit|nett?\b|nego\b)"
    r"|\b(?:last|final|harga|price|bagi|kasi|lepas|offer)\s+(?:price\s+)?(\d[\d,]*(?:\.\d+)?)\s*(k\b)?"
    r"|\b(\d[\d,]*(?:\.\d+)?)(k)\b", re.I)
LEAKS = {
    "a link": r"https?://|www\.|\bwa\.me\b",
    "an email address": r"[\w.+-]+@[\w-]+\.\w+",
    "a phone, account or IC number": r"(?:\d[\s-]?){9,}",
    "a home address": r"\b(?:no\.?|lot|unit)\s*\d+\w*\s*,?\s*(?:jalan|jln|lorong|persiaran|taman)\b",
    "a code request": r"\b(?:otp|tac)\b",
}


def amounts(text):
    out = []
    for g in MONEY.findall(text):
        for num, k in zip(g[::2], g[1::2]):
            if num:
                out.append(float(num.replace(",", "")) * (1000 if k else 1))
    return out


def cmd_check(a):
    """Gate for one reply (stdin). Only the agreed price or the public list price may appear."""
    _, i = get(load(), a.name)
    text = sys.stdin.read().strip()
    bad = [] if text else ["empty reply"]
    if a.price is not None and a.price < i["lowest"]:
        bad.append("the price is under the lowest")
    found = amounts(text)
    for n in found:
        if n < i["lowest"]:
            bad.append(f"says {show(n)}, under the lowest")
        elif n not in (a.price, i["list"]):
            bad.append(f"says {show(n)}, which is not the agreed price")
    if a.price is not None and a.price not in found:
        bad.append(f"does not say {show(a.price)} with {CUR} in front")
    bad += [f"contains {what}" for what, pattern in LEAKS.items() if re.search(pattern, text, re.I)]
    if len(text.split()) > 45:
        bad.append("longer than 45 words")
    print("PASS  a person still reads it and sends it" if not bad else "FAIL  " + "\nFAIL  ".join(bad))
    sys.exit(1 if bad else 0)


def cmd_drops(a):
    today = dt.date.fromisoformat(a.today) if a.today else dt.date.today()
    for name, i in load().items():
        if i["status"] != "listed" or not i["listed"]:
            continue
        days = (today - dt.date.fromisoformat(i.get("dropped") or i["listed"])).days
        if i["list"] <= i["lowest"]:
            print(f"AT LOWEST  {name}: fix the photo, title or channel, not the price")
        elif days < a.every:
            print(f"WAIT       {name}: {a.every - days} more days")
        else:
            cut = i["list"] * (1 - a.percent / 100)
            new = max(i["lowest"], math.floor(cut / step(cut)) * step(cut))
            print(f"DUE        {name}: {show(i['list'])} to {show(new)}")


def cmd_dropped(a):
    items = load()
    name, i = get(items, a.name)
    if not i["lowest"] <= a.price <= i["list"]:
        fail("the new price must sit between the lowest and the current price")
    i.update(list=a.price, dropped=a.date or dt.date.today().isoformat())
    save(items)
    print(f"SAVED  {name}: now {show(a.price)}")


def cmd_bundle(a):
    items = load()
    parts = [get(items, n)[1] for n in a.names]
    total, floor = sum(p["list"] for p in parts), sum(p["lowest"] for p in parts)
    off = 0.10 if len(parts) < 4 else 0.20 if len(parts) < 10 else 0.25
    print(f"SEPARATELY  {show(total)}\nBUNDLE AT   {show(max(floor, up(total * (1 - off))))}\nLOWEST      {show(floor)}  private")


def cmd_flip(a):
    typical = statistics.median(trim(a.sold))
    profit = typical * (1 - a.fee / 100) - a.buy - a.cost
    verdict = "THIN DATA" if len(a.sold) < 4 else "GOOD" if profit >= a.buy * 0.5 else "THIN" if profit > 0 else "PASS"
    print(f"RESELLS AT  {show(round(typical))}\nPROFIT      {show(round(profit))} after fees and costs\nVERDICT     {verdict}")


def cmd_sold(a):
    items = load()
    name, i = get(items, a.name)
    new = not SALES.exists()
    HOME.mkdir(parents=True, exist_ok=True)
    with SALES.open("a", newline="") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["date", "item", "price", "asking", "paid", "where"])
        w.writerow([a.date or dt.date.today().isoformat(), name, a.price, i["list"], a.paid, a.where])
    i["status"] = "sold"
    save(items)
    print(f"SOLD  {name} for {show(a.price)}. Take it down everywhere else it is listed")


def cmd_sales(a):
    rows = [r for r in csv.DictReader(SALES.open()) if r["date"].startswith(a.period)] if SALES.exists() else []
    made, spent = sum(float(r["price"]) for r in rows), sum(float(r["paid"]) for r in rows)
    print(f"{len(rows)} sold, {show(made)} in" + (f", {show(made - spent)} after what was paid for stock" if spent else ""))


def main():
    p = argparse.ArgumentParser(description=__doc__)
    s = p.add_subparsers(dest="cmd", required=True)

    def add(name, fn, *args):
        c = s.add_parser(name)
        c.set_defaults(fn=fn)
        for flags, kw in args:
            c.add_argument(*flags, **kw)

    name = (["name"], {})
    many = {"type": float, "nargs": "+"}
    need = {"type": float, "required": True}
    add("price", cmd_price, (["--sold"], many), (["--asking"], many))
    add("item", cmd_item, name, (["--list"], {"type": float}), (["--lowest"], {"type": float}), (["--listed"], {}),
        (["--status"], {"choices": ["ready", "listed", "pending", "sold"]}))
    add("items", cmd_items)
    add("offer", cmd_offer, name, (["--offer"], need), (["--quoted"], many))
    add("check", cmd_check, name, (["--price"], {"type": float}))
    add("drops", cmd_drops, (["--percent"], {"type": float, "default": 10}), (["--every"], {"type": int, "default": 7}),
        (["--today"], {}))
    add("dropped", cmd_dropped, name, (["--price"], need), (["--date"], {}))
    add("bundle", cmd_bundle, (["names"], {"nargs": "+"}))
    add("flip", cmd_flip, (["--buy"], need), (["--sold"], {**many, "required": True}),
        (["--fee"], {"type": float, "default": 0}), (["--cost"], {"type": float, "default": 0}))
    add("sold", cmd_sold, name, (["--price"], need), (["--paid"], {"type": float, "default": 0}),
        (["--where"], {"default": "Facebook Marketplace"}), (["--date"], {}))
    add("sales", cmd_sales, (["period"], {"nargs": "?", "default": ""}))
    a = p.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
````
