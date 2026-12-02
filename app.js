(function () {
  const KEY = "xianglan-recall-v1";
  const INTERVAL = { again: 1, hard: 2, good: 4 };
  const GRADE_LABEL = { again: "说不出", hard: "含糊", good: "会了" };

  const deck = Array.isArray(window.DECK) ? window.DECK : [];
  const byId = new Map(deck.map((c) => [c.id, c]));

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { studyDay: 1, cards: {}, blankDay: 0 };
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return { studyDay: 1, cards: {}, blankDay: 0 };
      data.cards = data.cards || {};
      data.studyDay = clampDay(data.studyDay || 1);
      data.blankDay = data.blankDay || 0;
      return data;
    } catch (e) {
      return { studyDay: 1, cards: {}, blankDay: 0 };
    }
  }

  function save(store) {
    localStorage.setItem(KEY, JSON.stringify(store));
  }

  function clampDay(n) {
    n = parseInt(n, 10);
    if (!n || n < 1) return 1;
    if (n > 14) return 14;
    return n;
  }

  function params() {
    return new URLSearchParams(location.search);
  }

  const store = load();
  const q = params();
  if (q.get("day")) store.studyDay = clampDay(q.get("day"));
  let mode = q.get("mode") || "today";
  let block = q.get("block") || "全部";
  let chapter = q.get("chapter") || "";
  let cursor = 0;
  let revealed = false;
  let timer = null;
  let timerLeft = 0;

  function cardState(id) {
    return store.cards[id] || null;
  }

  function inBlock(card) {
    return block === "全部" || card.block === block;
  }

  function queue() {
    const day = store.studyDay;
    let list = deck.filter(inBlock);
    if (chapter) list = list.filter((c) => c.chapter === chapter);

    if (mode === "cases") {
      return list.filter((c) => c.type === "case");
    }
    if (mode === "weak") {
      return list.filter((c) => {
        const s = cardState(c.id);
        if (!s || (s.grade !== "again" && s.grade !== "hard")) return false;
        if (day === 13 && c.block !== "解剖" && c.block !== "生理") return false;
        return true;
      });
    }
    if (mode === "chapter") {
      return list;
    }

    const due = [];
    const fresh = [];
    list.forEach((c) => {
      const s = cardState(c.id);
      if (s && s.dueDay <= day) due.push(c);
      else if (!s && c.day === day && day <= 11) fresh.push(c);
    });
    const ordered = interleave(due).concat(fresh);
    if (day === 12) {
      const seen = new Set(ordered.map((c) => c.id));
      list.forEach((c) => {
        if (c.type === "case" && !seen.has(c.id)) ordered.push(c);
      });
    }
    return ordered;
  }

  function interleave(cards) {
    const buckets = new Map();
    cards.forEach((c) => {
      if (!buckets.has(c.block)) buckets.set(c.block, []);
      buckets.get(c.block).push(c);
    });
    const out = [];
    let added = true;
    while (added) {
      added = false;
      buckets.forEach((bucket) => {
        if (bucket.length) {
          out.push(bucket.shift());
          added = true;
        }
      });
    }
    return out;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function clozeHtml(prompt) {
    return escapeHtml(prompt).replace(/\{\{(.+?)\}\}/g, function (_, ans) {
      return '<button type="button" class="blank" data-open="0" data-answer="' +
        escapeHtml(ans) + '">　　</button>';
    });
  }

  function renderCard(card, index, total) {
    const s = cardState(card.id);
    const status = s ? GRADE_LABEL[s.grade] + " · 第" + s.dueDay + "天再看" : "还没做过";
    const kind = { cloze: "挖空", table: "遮表", list: "默写条目", case: "案例" }[card.type] || card.type;
    let body = "";
    if (card.type === "cloze") {
      body = '<p class="prompt">' + clozeHtml(card.prompt) + "</p>";
    } else if (card.type === "table") {
      const heads = card.headers.map((h) => "<th>" + escapeHtml(h) + "</th>").join("");
      const rows = card.rows.map((row) => {
        const cells = row.map((cell, i) => {
          if (i === 0) return "<td>" + escapeHtml(cell) + "</td>";
          return '<td class="hidable" data-open="0" data-answer="' + escapeHtml(cell) + '">　</td>';
        }).join("");
        return "<tr>" + cells + "</tr>";
      }).join("");
      body = "<p class=\"prompt\">" + escapeHtml(card.caption || "盖住其余各列，先说出行名对应的内容。") +
        "</p><table><thead><tr>" + heads + "</tr></thead><tbody>" + rows + "</tbody></table>";
    } else if (card.type === "list") {
      const items = (card.items || []).map((item) => {
        return '<li data-open="0" data-answer="' + escapeHtml(item) + '">　</li>';
      }).join("");
      body = '<p class="prompt">' + escapeHtml(card.prompt) + "</p>" +
        '<p class="keys">先在纸上写全，再点「对答案」。</p><ol class="recall">' + items + "</ol>";
    } else if (card.type === "case") {
      const qs = (card.prompts || []).map((p, i) => {
        return '<div class="qa"><p>' + (i + 1) + ". " + escapeHtml(p.q) + "</p>" +
          '<textarea aria-label="作答"></textarea>' +
          '<div class="answer" hidden><strong>参考</strong> ' + escapeHtml(p.a) + "</div></div>";
      }).join("");
      body = '<p class="stem">' + escapeHtml(card.stem) + "</p>" + qs;
    }
    const note = card.note ? '<p class="note" hidden>' + escapeHtml(card.note) + "</p>" : "";
    return '<p class="meta">' + (index + 1) + " / " + total + " · " + escapeHtml(card.block) +
      " · " + escapeHtml(card.chapter) + " · " + kind + " · " + status + "</p>" +
      '<article class="card">' +
      '<p class="kicker">第' + card.day + "天引入</p>" +
      body + note +
      '<div class="grades">' +
      '<button type="button" class="reveal-btn">对答案</button>' +
      '<button type="button" data-grade="again">说不出 · 明天</button>' +
      '<button type="button" data-grade="hard">含糊 · 两天</button>' +
      '<button type="button" data-grade="good">会了 · 四天</button>' +
      "</div></article>" +
      '<p class="keys">空格对答案。评完自动下一张。1 说不出，2 含糊，3 会了。</p>';
  }

  function stats() {
    let again = 0, hard = 0, good = 0, seen = 0;
    deck.forEach((c) => {
      const s = cardState(c.id);
      if (!s) return;
      seen += 1;
      if (s.grade === "again") again += 1;
      else if (s.grade === "hard") hard += 1;
      else if (s.grade === "good") good += 1;
    });
    return { again, hard, good, seen, total: deck.length };
  }

  function setOpen(el, open) {
    el.dataset.open = open ? "1" : "0";
    if (el.dataset.answer != null && (el.classList.contains("blank") || el.classList.contains("hidable") || el.tagName === "LI")) {
      el.textContent = open ? el.dataset.answer : (el.tagName === "BUTTON" ? "　　" : "　");
    }
  }

  function openAll(root) {
    root.querySelectorAll(".blank, td.hidable, ol.recall li").forEach((el) => setOpen(el, true));
    root.querySelectorAll(".answer, .note").forEach((el) => {
      el.hidden = false;
    });
    revealed = true;
  }

  function render() {
    const root = document.getElementById("stage");
    const bar = document.getElementById("bar");
    const stat = document.getElementById("stat");
    const list = queue();
    if (cursor >= list.length) cursor = 0;
    const st = stats();
    stat.textContent = "整套 " + st.total + " 张 · 做过 " + st.seen +
      " · 会了 " + st.good + " · 含糊 " + st.hard + " · 说不出 " + st.again;

    const showTimer = mode === "today" && !chapter && store.blankDay !== store.studyDay && store.studyDay <= 11;
    if (showTimer && timerLeft <= 0 && !timer) timerLeft = 10 * 60;

    if (showTimer && timerLeft > 0) {
      const m = String(Math.floor(timerLeft / 60)).padStart(2, "0");
      const s = String(timerLeft % 60).padStart(2, "0");
      root.innerHTML = '<section class="card"><p class="kicker">先闭卷</p>' +
        "<p>第 " + store.studyDay + " 天的新卡先别看。用十分钟把昨天和今天的章节在纸上写出来，写不出的晚上再做卡。</p>" +
        '<p class="timer" id="clock">' + m + ":" + s + "</p>" +
        '<div class="grades"><button type="button" id="skip-blank">跳过，直接做卡</button></div></section>';
      bar.style.width = "0%";
      document.getElementById("skip-blank").onclick = function () {
        stopTimer();
        store.blankDay = store.studyDay;
        save(store);
        render();
      };
      if (!timer) {
        timer = setInterval(function () {
          timerLeft -= 1;
          if (timerLeft <= 0) {
            stopTimer();
            store.blankDay = store.studyDay;
            save(store);
            render();
          } else {
            const clock = document.getElementById("clock");
            if (clock) {
              const mm = String(Math.floor(timerLeft / 60)).padStart(2, "0");
              const ss = String(timerLeft % 60).padStart(2, "0");
              clock.textContent = mm + ":" + ss;
            }
          }
        }, 1000);
      }
      return;
    }

    if (!list.length) {
      root.innerHTML = '<div class="empty"><p>这一筛下没有卡。</p><p>' + emptyHint() + "</p></div>";
      bar.style.width = "100%";
      return;
    }

    const card = list[cursor];
    root.innerHTML = renderCard(card, cursor, list.length);
    bar.style.width = Math.round((cursor / list.length) * 100) + "%";
    revealed = false;

    root.querySelectorAll(".blank, td.hidable, ol.recall li").forEach((el) => {
      el.addEventListener("click", function () {
        setOpen(el, el.dataset.open !== "1");
      });
    });
    root.querySelector(".reveal-btn").onclick = function () { openAll(root); };
    root.querySelectorAll("[data-grade]").forEach((btn) => {
      btn.onclick = function () { grade(card.id, btn.dataset.grade); };
    });
  }

  function emptyHint() {
    if (mode === "weak") {
      return store.studyDay === 13
        ? "解剖和生理里还没有标成「说不出」或「含糊」的卡。先做第 5–11 天。"
        : "还没有标成「说不出」或「含糊」的卡。";
    }
    if (mode === "cases") return "案例卡还没装进这套数据。";
    if (store.studyDay >= 12) return "第 12–14 天不发新卡。第 12 天做案例，第 13–14 天只清说不出和含糊的。";
    return "今天的新卡做完了，到期的也清完了。把「今天是第几天」往后拨，或到十四天页看下一天。";
  }

  function grade(id, g) {
    const before = queue();
    const idx = before.findIndex((c) => c.id === id);
    const prev = cardState(id);
    store.cards[id] = {
      grade: g,
      dueDay: store.studyDay + INTERVAL[g],
      seen: (prev && prev.seen ? prev.seen : 0) + 1
    };
    save(store);
    const after = queue();
    if (!after.length) {
      cursor = 0;
      render();
      return;
    }
    const still = after.findIndex((c) => c.id === id);
    if (still === -1) cursor = idx >= after.length ? 0 : idx;
    else cursor = (still + 1) % after.length;
    render();
  }

  function stopTimer() {
    if (timer) clearInterval(timer);
    timer = null;
    timerLeft = 0;
  }

  function fillChapters() {
    const sel = document.getElementById("chapter");
    const names = [];
    deck.forEach((c) => {
      if (!names.includes(c.chapter)) names.push(c.chapter);
    });
    sel.innerHTML = '<option value="">全部章节</option>' +
      names.map((n) => '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + "</option>").join("");
    if (chapter) sel.value = chapter;
  }

  function bind() {
    document.getElementById("day").value = String(store.studyDay);
    document.getElementById("day").onchange = function (e) {
      stopTimer();
      store.studyDay = clampDay(e.target.value);
      save(store);
      cursor = 0;
      mode = "today";
      setModePressed();
      render();
    };
    document.querySelectorAll(".filters button").forEach((btn) => {
      btn.onclick = function () {
        block = btn.dataset.block;
        cursor = 0;
        document.querySelectorAll(".filters button").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        render();
      };
    });
    document.getElementById("chapter").onchange = function (e) {
      chapter = e.target.value;
      mode = chapter ? "chapter" : "today";
      cursor = 0;
      setModePressed();
      render();
    };
    document.getElementById("mode-today").onclick = function () {
      mode = "today";
      chapter = "";
      document.getElementById("chapter").value = "";
      cursor = 0;
      setModePressed();
      render();
    };
    document.getElementById("mode-cases").onclick = function () {
      mode = "cases";
      block = "全部";
      chapter = "";
      document.getElementById("chapter").value = "";
      cursor = 0;
      setBlockPressed();
      setModePressed();
      render();
    };
    document.getElementById("mode-weak").onclick = function () {
      mode = "weak";
      block = "全部";
      chapter = "";
      document.getElementById("chapter").value = "";
      cursor = 0;
      setBlockPressed();
      setModePressed();
      render();
    };
    document.getElementById("reset-day").onclick = function () {
      if (!confirm("只清除本机复习记录，卡还在。")) return;
      store.cards = {};
      store.blankDay = 0;
      save(store);
      cursor = 0;
      render();
    };
    document.addEventListener("keydown", function (e) {
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "textarea" || tag === "input" || tag === "select") return;
      if (e.key === " ") {
        e.preventDefault();
        const root = document.getElementById("stage");
        openAll(root);
      } else if (e.key === "1" || e.key === "2" || e.key === "3") {
        const map = { 1: "again", 2: "hard", 3: "good" };
        const list = queue();
        if (!list.length) return;
        const card = list[cursor];
        if (!card) return;
        grade(card.id, map[e.key]);
      }
    });
  }

  function setModePressed() {
    const map = { today: "mode-today", cases: "mode-cases", weak: "mode-weak", chapter: "mode-today" };
    ["mode-today", "mode-cases", "mode-weak"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute("aria-pressed", id === map[mode] ? "true" : "false");
    });
  }

  function setBlockPressed() {
    document.querySelectorAll(".filters button").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.block === block ? "true" : "false");
    });
  }

  function boot() {
    if (!document.getElementById("stage")) return;
    if (q.get("mode")) mode = q.get("mode");
    if (q.get("block")) block = q.get("block");
    if (q.get("chapter")) {
      chapter = q.get("chapter");
      mode = "chapter";
    }
    fillChapters();
    bind();
    document.querySelectorAll(".filters button").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.block === block ? "true" : "false");
    });
    setModePressed();
    render();
  }

  function bootPlan() {
    const root = document.getElementById("day-counts");
    if (!root) return;
    const counts = {};
    deck.forEach((c) => {
      counts[c.day] = (counts[c.day] || 0) + 1;
    });
    root.querySelectorAll("[data-day]").forEach((el) => {
      const d = el.getAttribute("data-day");
      const n = counts[d] || 0;
      el.textContent = n ? "新卡 " + n + " 张" : "不发新卡";
    });
    const caseN = deck.filter((c) => c.type === "case").length;
    const caseEl = document.getElementById("case-count");
    if (caseEl) caseEl.textContent = "案例 " + caseN + " 道";
  }

  document.addEventListener("DOMContentLoaded", function () {
    boot();
    bootPlan();
  });

  window.RecallDeck = { deck: deck, byId: byId };
})();
