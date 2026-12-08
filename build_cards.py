# -*- coding: utf-8 -*-
"""把三块卡写成 cards/*.json，并生成可双击打开的 cards.js。"""
import json
from pathlib import Path

from cards_lib import Deck
import data_ph
import data_anat
import data_phys
import data_extra
import data_added

ROOT = Path(__file__).resolve().parent


def main():
    deck = Deck()
    data_ph.load(deck)
    data_anat.load(deck)
    data_phys.load(deck)
    data_extra.load(deck)
    data_added.load(deck)
    by_block = {}
    by_day = {}
    by_type = {}
    for card in deck.cards:
        by_block[card["block"]] = by_block.get(card["block"], 0) + 1
        by_day[card["day"]] = by_day.get(card["day"], 0) + 1
        by_type[card["type"]] = by_type.get(card["type"], 0) + 1
        if card["type"] == "table":
            if not card["headers"] or not card["rows"]:
                raise SystemExit("empty table " + card["id"])
            width = len(card["headers"])
            for row in card["rows"]:
                if len(row) != width:
                    raise SystemExit("row width " + card["id"])
        if card["type"] == "list" and len(card["items"]) < 2:
            raise SystemExit("short list " + card["id"])
        if card["type"] == "case" and not card["prompts"]:
            raise SystemExit("empty case " + card["id"])
    out_dir = ROOT / "cards"
    out_dir.mkdir(exist_ok=True)
    groups = {"公卫": [], "公卫管理": [], "解剖": [], "生理": [], "法规": [], "微生物": [], "免疫": [], "传染病": []}
    for card in deck.cards:
        key = card["block"]
        if key not in groups:
            raise SystemExit("unknown block " + key)
        groups[key].append(card)
    names = {
        "公卫": "gongwei.json", "公卫管理": "guanli.json",
        "解剖": "anatomy.json", "生理": "physio.json",
        "法规": "law.json", "微生物": "micro.json",
        "免疫": "immuno.json", "传染病": "infect.json",
    }
    for key, name in names.items():
        path = out_dir / name
        path.write_text(json.dumps(groups[key], ensure_ascii=False, indent=2), encoding="utf-8")
    js = "window.DECK = " + json.dumps(deck.cards, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (ROOT / "cards.js").write_text(js, encoding="utf-8")
    print("total", len(deck.cards))
    print("block", by_block)
    print("day", dict(sorted(by_day.items())))
    print("type", by_type)


if __name__ == "__main__":
    main()
