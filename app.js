{
  const C = window.CONTENT;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  // 날짜: 한국 시간 기준
  const DAY = 86400000;
  let dateText = "날짜 추후 안내", over = false;
  if (C.date) {
    const [y, m, d] = C.date.split("-").map(Number);
    const event = Date.UTC(y, m - 1, d);
    dateText = `${y}. ${m}. ${d}. (${"일월화수목금토"[new Date(event).getUTCDay()]})`;
    over = Date.now() > new Date(`${C.date}T${C.end}:00+09:00`).getTime();
    const today = Math.floor((Date.now() + 9 * 3600000) / DAY) * DAY;
    const left = Math.round((event - today) / DAY);
    $("dday").textContent = over ? "종료" : left ? `D-${left}` : "D-DAY";
    $("dday").hidden = false;
  }

  // 링크: 비어 있으면 숨기고, 행사가 끝나면 신청 버튼도 숨김
  document.querySelectorAll("[data-link]").forEach(a => {
    const url = C[a.dataset.link];
    if (!url || (a.dataset.link === "applyUrl" && over)) { a.hidden = true; return; }
    a.href = url; a.target = "_blank"; a.rel = "noopener";
  });

  // 약봉투
  const fact = (name, main, extra) => {
    if (!main) return;
    const dd = el("dd");
    dd.append(el("b", "", main));
    if (extra) dd.append(el("br"), extra);
    $("facts").append(el("dt", "", name), dd);
  };
  fact("일시", dateText, `${C.start} ~ ${C.end} (접수 ${C.doors})`);
  fact("장소", C.place);
  fact("대상", C.target);
  fact("제공", C.gift);

  // 프로그램
  $("when").textContent = `${dateText} ${C.start} ~ ${C.end}`;
  $("host").textContent = C.host ? `사회 ${C.host}` : "";
  C.program.forEach(p => {
    const li = el("li", p.part ? "part" : p.rest ? "rest" : p.talk ? "talk" : "");
    li.append(el("span", "time", p.time));
    if (p.part) { li.append(el("span", "", p.part)); $("list").append(li); return; }
    const body = el("div");
    body.append(el("h3", "", p.title));
    if (p.desc) body.append(el("p", "", p.desc));
    if (p.bio || p.file) {
      const more = el("div", "more");
      if (p.bio) {
        const b = el("button", "", "연자 약력");
        b.type = "button";
        b.onclick = () => { $("bioname").textContent = p.speaker; $("biotext").textContent = p.bio; $("bio").showModal(); };
        more.append(b);
      }
      if (p.file) {
        const a = el("a", "", "강의록");
        a.href = p.file; a.target = "_blank"; a.rel = "noopener";
        more.append(a);
      }
      body.append(more);
    }
    li.append(body);
    if (p.speaker) {
      const who = el("div", "who");
      who.append(el("b", "", p.speaker));
      if (p.role) who.append(el("span", "", p.role));
      li.append(who);
    }
    $("list").append(li);
  });

  // 지난 세미나
  if (C.past && C.past.items.length) {
    $("past").querySelector("summary").textContent = C.past.title;
    C.past.items.forEach(([title, who]) => {
      const li = el("li", "", title);
      li.append(el("span", "", who));
      $("past").querySelector("ul").append(li);
    });
  } else $("past").hidden = true;

  // 후원사
  (C.sponsors || []).forEach(s => {
    const li = el("li"), box = el(s.url ? "a" : "span");
    if (s.url) { box.href = s.url; box.target = "_blank"; box.rel = "noopener"; }
    if (s.logo) {
      const img = el("img");
      img.src = s.logo; img.alt = s.name;
      img.onerror = () => { box.textContent = s.name; };
      box.append(img);
    } else box.textContent = s.name;
    li.append(box);
    $("sponsors").querySelector("ul").append(li);
    $("sponsors").hidden = false;
  });

  // 오시는 길
  $("pname").textContent = C.place;
  $("paddr").textContent = C.address;
  const q = encodeURIComponent(C.address);
  $("naver").href = `https://map.naver.com/p/search/${q}`;
  $("kakao").href = `https://map.kakao.com/?q=${q}`;
  $("tel").textContent = C.tel;
  $("tel").href = "tel:" + C.tel.replace(/\D/g, "");
}
