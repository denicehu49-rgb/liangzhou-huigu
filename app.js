(function () {
  const KEY = "xianglan-recall-v1";
  const INTERVAL = { again: 1, hard: 2, good: 4 };
  const GRADE_LABEL = { again: "说不出", hard: "含糊", good: "会了" };
  const READINGS = {
    1: [
      "打开《公共卫生管理岗讲义汇总》流行病学开头，只看三块：疾病频率的测量指标表、流行强度、三间分布。肺结核那道实务题先看题，先不要看参考答案。",
      "再打开《公共卫生讲义汇总》：流行病学概论（定义、研究对象、三间），以及疾病分布里的测量指标、患病率升降、流行强度、三间分布。研究方法、营养及后面的章节今天不翻。",
      "两份讲义合上，再开始回忆。同一指标只记一次，不要边看讲义边填空。"
    ],
    2: [
      "《公共卫生管理岗讲义汇总》：流行病学研究方法那张对照表（病例对照、队列、实验）。血脂和冠心病那道实务题只看题干，优缺点留到做卡时再写。",
      "《公共卫生讲义汇总》按这个顺序读：现况研究（普查和五种抽样）、队列研究、病例对照研究、两者比较、实验流行病学和盲法、筛检（灵敏度、特异度、串联和并联）。",
      "「疾病监测与疾病预防」里今天只看疾病监测：主动、被动、哨点。三级预防留到第 4 天。读完合上再做卡。"
    ],
    3: [
      "今天以《公共卫生管理岗讲义汇总》为主。先看突发公共卫生事件：定义、主要特征、四级和预警颜色、现场调查步骤、应急反应终止的条件。",
      "接着看传染病学：流行过程的三个环节、预防、甲类病种和报告时限、乙类按甲类管理的两种。分论只看流感、霍乱、登革热的诊断和预防要点。",
      "《公共卫生讲义汇总》今天不必另开新章。暴发步骤先在纸上按条默写，缺的晚上用卡补，不要抄成提纲。"
    ],
    4: [
      "这一天最长。读完一块就用页面上的章节下拉做对应的卡，不要六块全部读完再回忆。",
      "第一块，章节选「三级预防」：两份讲义里的第一、二、三级预防。",
      "第二块，章节选「营养」：《公共卫生管理岗讲义汇总》和《公共卫生讲义汇总》的营养部分。只抓膳食里的盐、油克数，肥胖、糖尿病、高血压的饮食原则，维生素的共同特点和缺乏表现。",
      "第三块，章节选「食品卫生」：食物中毒的发病特点、分类，以及沙门氏菌、副溶血性弧菌、金黄色葡萄球菌、肉毒梭菌、亚硝酸盐。",
      "第四块，章节选「职业卫生」：铅、汞、苯、尘肺、中暑、噪声的表现和预防原则。",
      "第五块，章节选「环境卫生」：碘缺乏、地方性氟中毒、地方性砷中毒，水俣病和痛痛病，大气污染的间接危害。",
      "第六块，章节选「卫生监督」：监督主体、监督检查方式、听证、证据、许可。做完若还有时间，章节选「社会医学」，只看定义、三次卫生革命、医学模式、初级卫生保健和社区卫生服务。"
    ],
    5: [
      "只打开《基础医学讲义汇总》第一部分解剖学。病理、药理、生化这两周不看。",
      "绪论：解剖学姿势、轴和面，并把该节例题做一遍。",
      "第一章骨学：骨的分类，椎骨，胸骨角，颅骨和翼点，加上例题。",
      "第二章关节学：脊柱的韧带，肩关节、髋关节、膝关节。第三章肌学只看膈的三个裂孔和例题，肌肉名称少记。读完合上再做卡。"
    ],
    6: [
      "《基础医学讲义汇总》第一部分。第四章消化系统：食管三个狭窄、胃的分部、十二指肠、阑尾麦氏点、肝外胆道和胆囊三角、胰。",
      "第五章呼吸系统：鼻旁窦的开口、左右主支气管的区别、肺叶和肺段里左肺没有中叶、胸膜腔和肋膈隐窝。",
      "每章先做讲义里的例题，再合上讲义做卡。例题没写到的肌肉和毗邻，今天不扩展。"
    ],
    7: [
      "《基础医学讲义汇总》第一部分，第六到十二章。",
      "泌尿生殖：肾蒂的前后排列、输尿管三个狭窄、膀胱三角、男性尿道的两个弯曲、子宫的固定装置。",
      "第九章腹膜：内位、间位、外位器官。",
      "心血管和淋巴：心的各腔出入口、传导系、主动脉弓的分支、面部危险三角、肝门静脉的交通、胸导管收集的范围。读完一块可先做对应章节的卡。"
    ],
    8: [
      "《基础医学讲义汇总》第一部分，第十三到十九章。",
      "视器：眼球壁、房水循环、眼外肌由哪条神经支配。前庭蜗器：听骨链和声音的传导途径。",
      "神经：语言中枢的位置、内囊损伤、臂丛损伤后的畸形手、十二对脑神经、视觉通路不同部位损伤后的视野。",
      "第十九章脑和脊髓被膜：硬膜外隙里有什么。这天卡多，感官和神经可以分两次读、分两次做。"
    ],
    9: [
      "打开《基础医学讲义汇总》第二部分生理学。从第一章绪论到第三章血液。第一部分解剖今天不复习，病理不要翻。",
      "绪论：内环境、神经调节、体液调节、自身调节，负反馈和正反馈。",
      "细胞：跨膜转运、钠钾泵、静息电位、动作电位、不应期的顺序。",
      "血液：血浆渗透压、红细胞白细胞血小板的正常值、ABO 和 Rh。数字看的时候盖住再默一遍，然后合上做卡。"
    ],
    10: [
      "《基础医学讲义汇总》第二部分，第四章循环生理和第五章呼吸。",
      "循环：心动周期里瓣膜的开关、搏出量、射血分数、后负荷、心肌动作电位的平台期、动脉血压的影响因素、中心静脉压。",
      "呼吸：肺容积和肺容量、氧解离曲线的左移右移、中枢和外周化学感受器。",
      "调节环路用自己的话在纸上画一圈，再打开网站对卡。"
    ],
    11: [
      "《基础医学讲义汇总》第二部分，第六到十章。读完一章就做这一章的卡。",
      "消化和吸收：胃液的成分、胰液里的酶、糖脂肪蛋白质主要在哪一段吸收。",
      "能量代谢与体温：测基础代谢的条件、体温升高到什么程度主要靠蒸发散热。",
      "尿：肾小球有效滤过压、水利尿和渗透性利尿的差别、抗利尿激素。",
      "神经功能：交感和副交感的对照。内分泌：生长激素过多过少、呆小症、胰岛素、糖皮质激素的来源和效应。"
    ],
    12: [
      "今天不打开新章节，也不把前几天的讲义再读一遍。",
      "只做《公共卫生管理岗讲义汇总》里的实务题：肺结核的发病率患病率死亡率和病死率、队列研究的设计与优缺点、暴发调查步骤。",
      "在网站的输入框里先写完，再对参考答案。缺的条目记下来，不要把答案抄回讲义。"
    ],
    13: [
      "不看新的章节。只复习解剖和生理里标过「说不出」或「含糊」的卡。",
      "某一张连续说不出，再翻《基础医学讲义汇总》里对应的那一节，看完立刻合上，只重做这一张。",
      "公卫今天不用开讲义，除非这张卡你已经完全对不上概念。"
    ],
    14: [
      "三块里仍然是「说不出」或「含糊」的卡，过一遍就结束。",
      "会了的内容不要再翻讲义。讲义只在某张卡对不上时，打开那一节看一遍。"
    ],
    15: [
      "打开《医学相关知识讲义汇总》考点 4 传染病防治法和考点 5 突发公共卫生事件。药品法、医师法、护士条例不看。",
      "只记分类、谁负责报告、2 小时和 24 小时、隔离和紧急措施、菌种审批、预防接种异常反应、艾滋病自愿检测。",
      "突发事件再记省级 1 小时、机构 2 小时这条报告链。合上后再做第 15 天的卡。"
    ],
    16: [
      "打开《小科目讲义汇总》的医学微生物学，从绪论到厌氧性细菌。",
      "只抓三类微生物、革兰染色和内毒素、芽胞与高压蒸汽、消毒和灭菌的差别、内外毒素、球菌、肠杆菌、弧菌、破伤风和肉毒。",
      "噬菌体、真菌形态、铜绿假单胞菌今天不看。支原体和立克次体留到第 17 天。"
    ],
    17: [
      "继续医学微生物学：病毒绪论，以及呼吸道、肠道、乙肝、狂犬。支原体只留肺炎支原体的传播。立克次体只留媒介。真菌只留黄曲霉毒素。",
      "手足口、脊灰、轮状病毒、诺如病毒各记一条途径或人群。",
      "人乳头瘤病毒和噬菌体不排。"
    ],
    18: [
      "打开《小科目讲义汇总》医学免疫学四章，细胞生物学不要往后翻。",
      "细只细在：骨髓和胸腺、CD4 与 CD8、抗原和半抗原、五类免疫球蛋白、四型超敏反应。",
      "口诀要能自己说出来：一超过敏和哮喘，二超溶血甲亢，三超风肾，四超接触结核。"
    ],
    19: [
      "打开《小科目讲义汇总》里的传染病学，不打开临床医学讲义。",
      "总论只看五种感染过程、水平传播和垂直传播。各论只看病毒性肝炎、伤寒、疟疾、艾滋病。",
      "血吸虫只记接触疫水这一条途径。寄生虫章里的疟原虫厚薄血膜和乙胺嘧啶，对照着看一遍。蛔虫、蛲虫、钩虫放到第 20 天。"
    ],
    20: [
      "仍用《小科目讲义汇总》。传染病学看肾综合征出血热、霍乱的四无和补液、医院感染的定义和 48 小时。",
      "人体寄生虫学只抓检验和宿主：阿米巴的 4 核包囊和果酱便，肺吸虫的烂桃痰，蛔虫粪检，蛲虫透明胶纸，钩虫饱和盐水浮聚，丝虫夜间采血，猪带绦虫的虫卵和囊尾蚴。",
      "血吸虫的粪检方法这本讲义没写，不要自己补生活史。内科、外科、妇产科、儿科仍然不打开。"
    ]
  };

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
      data.readDay = data.readDay || 0;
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
    if (n > 20) return 20;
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
      else if (!s && c.day === day && (day <= 11 || day >= 15)) fresh.push(c);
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

    const showReading = store.readDay !== store.studyDay && mode !== "cases" && mode !== "weak" &&
      (store.studyDay <= 11 || store.studyDay >= 15);
    if (showReading) {
      const steps = READINGS[store.studyDay] || [];
      root.innerHTML = '<section class="card"><p class="kicker">第 ' + store.studyDay + ' 天 · 先看讲义</p>' +
        "<p>下面这几节读一遍就合上。只抓数字、名称、方向、时限，以及两个概念差在哪，不要抄笔记。</p>" +
        '<ol class="task">' + steps.map((s) => "<li>" + escapeHtml(s) + "</li>").join("") + "</ol>" +
        '<div class="grades"><button type="button" id="read-done">讲义看完了，开始回忆</button></div></section>';
      bar.style.width = "0%";
      document.getElementById("read-done").onclick = function () {
        store.readDay = store.studyDay;
        save(store);
        render();
      };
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
    if (store.studyDay >= 12 && store.studyDay <= 14) return "第 12–14 天不发新卡。第 12 天做案例，第 13–14 天只清说不出和含糊的。";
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
      store.readDay = 0;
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
    root.querySelectorAll("[data-read]").forEach((el) => {
      const steps = READINGS[el.getAttribute("data-read")] || [];
      el.innerHTML = steps.map((s) => "<li>" + escapeHtml(s) + "</li>").join("");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    boot();
    bootPlan();
  });

  window.RecallDeck = { deck: deck, byId: byId };
})();
