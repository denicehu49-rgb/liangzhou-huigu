# -*- coding: utf-8 -*-
"""Shared helpers for recall cards."""


class Deck:
    def __init__(self):
        self.cards = []
        self.ids = set()

    def put(self, card):
        if card["id"] in self.ids:
            raise SystemExit("duplicate id: " + card["id"])
        if card["type"] == "cloze" and "{{" not in card["prompt"]:
            raise SystemExit("cloze missing blank: " + card["id"])
        self.ids.add(card["id"])
        self.cards.append(card)

    def z(self, i, block, chapter, day, prompt, note="", source=""):
        self.put({
            "id": i, "block": block, "chapter": chapter, "day": day,
            "type": "cloze", "prompt": prompt, "note": note, "source": source,
        })

    def t(self, i, block, chapter, day, caption, headers, rows, note="", source=""):
        self.put({
            "id": i, "block": block, "chapter": chapter, "day": day,
            "type": "table", "caption": caption, "headers": headers, "rows": rows,
            "note": note, "source": source,
        })

    def L(self, i, block, chapter, day, prompt, items, note="", source=""):
        self.put({
            "id": i, "block": block, "chapter": chapter, "day": day,
            "type": "list", "prompt": prompt, "items": items,
            "note": note, "source": source,
        })

    def c(self, i, block, chapter, day, stem, prompts, note="", source=""):
        self.put({
            "id": i, "block": block, "chapter": chapter, "day": day,
            "type": "case", "stem": stem, "prompts": prompts,
            "note": note, "source": source,
        })

    def table_cloze(self, prefix, block, chapter, day, caption, headers, rows,
                    note="", source="", max_len=40):
        self.t(prefix + "-table", block, chapter, day, caption, headers, rows, note, source)
        for r, row in enumerate(rows):
            for c, val in enumerate(row):
                if c == 0 or not val or len(val) > max_len:
                    continue
                prompt = "{h0}是{name}时，{h}是{{{{{val}}}}}".format(
                    h0=headers[0], name=row[0], h=headers[c], val=val)
                self.z(f"{prefix}-r{r}c{c}", block, chapter, day, prompt, note, source)
