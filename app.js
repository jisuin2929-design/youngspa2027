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
    a.href = url;
    if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
    if (a.dataset.link === "applyUrl" && (C.applyClosed || (C.applyUntil && Date.now() > new Date(`${C.applyUntil}T23:59:59+09:00`).getTime()))) a.textContent = "신청 마감";
  });

  // 약봉투
  const fact = (name, main, extra) => {
    if (!main) return;
    const dd = el("dd");
    dd.append(el("b", "", main));
    if (extra) dd.append(el("br"), extra);
    $("facts").append(el("dt", "", name), dd);
  };
  fact("일시", dateText, `${C.start} ~ ${C.end} (접수 ${C.doors}부터)`);
  fact("장소", C.place);
  fact("대상", C.target);
  fact("모집", C.capacity && `선착순 ${C.capacity}명`);
  fact("제공", C.gift);

  // 프로그램
  $("when").textContent = `${dateText} ${C.start} ~ ${C.end}`;
  if (C.host) {
    const [name, ...role] = C.host.split(" ");
    $("host").append(el("b", "", `사회 ${name}`), ` ${role.join(" ")}`);
  }
  // "16:40 ~ 17:10"을 시작과 끝으로 나눔 (모바일에서 두 줄로 표시)
  const timeEl = t => {
    const [from, to] = t.split(" ~ "), e = el("span", "time", from);
    e.append(el("i", "", ` ~ ${to}`));
    return e;
  };
  C.program.forEach(p => {
    const li = el("li", p.part ? "part" : p.rest ? "rest" : p.talk ? "talk" : "");
    li.append(timeEl(p.time));
    if (p.part) { li.append(el("span", "", p.part)); $("list").append(li); return; }
    const body = el("div");
    const h = el("h3", "", p.title);
    if (p.aside) h.append(" ", el("small", "", `(${p.aside})`));
    body.append(h);
    if (p.desc) body.append(el("p", "", p.desc));
    if (p.bio) {
      const more = el("div", "more"), b = el("button", "", "연자 약력");
      b.type = "button";
      b.onclick = () => { $("bioname").textContent = p.speaker; $("biotext").textContent = p.bio; $("bio").showModal(); };
      more.append(b);
      body.append(more);
    }
    li.append(body);
    if (!p.speaker) li.classList.add("solo");
    if (p.speaker) {
      const who = el("div", "who");
      if (p.people) p.people.forEach(([name, role]) => {
        const line = el("p", "one");
        line.append(el("b", "", name), el("span", "", role));
        who.append(line);
      });
      else {
        who.append(el("b", "", p.speaker));
        if (p.role) who.append(el("span", "", p.role));
      }
      li.append(who);
    }
    $("list").append(li);
  });

  // 면허증 신청 안내: 모바일에서는 버튼을 누르면 같은 내용을 팝업으로 옮겨 보여줌
  const lic = $("lic"), licbox = $("licbox"), licopen = $("licopen");
  licopen.onclick = () => { $("licslot").append(licbox); lic.showModal(); lic.scrollTop = 0; };
  $("licclose").onclick = () => lic.close();
  lic.addEventListener("click", e => { if (e.target === lic) lic.close(); });
  lic.addEventListener("close", () => licopen.after(licbox));

  // 강의자료: 행사 당일 정해진 시간에만 받기 버튼을 보여줌
  const M = C.materials, at = t => new Date(`${C.date}T${t}:00+09:00`).getTime();
  const phase = !C.date || Date.now() < at(M.from) ? "before" : Date.now() > at(M.to) + 59999 ? "after" : "open";
  $("mwhen").textContent = C.date ? `${dateText} ${M.from}부터 ${M.to}까지` : "";
  let password = "", target = null;
  C.program.filter(p => p.talk).forEach(p => {
    const li = el("li"), info = el("div");
    info.append(el("h3", "", p.title), el("p", "", p.short || p.speaker));
    li.append(info);
    if (!p.note && phase === "open" && p.file) {
      const b = el("button", "btn small", "자료 받기");
      b.type = "button";
      b.setAttribute("aria-label", `${p.title} 자료 받기`);
      b.onclick = () => {
        target = p;
        $("lockname").textContent = p.title;
        $("lockmsg").textContent = "";
        $("pw").value = password;
        $("lock").showModal();
      };
      li.append(b);
    } else li.append(el("span", "state", p.note || { before: "당일 공개", open: "준비 중", after: "다운로드 종료" }[phase]));
    $("mlist").append(li);
  });
  $("lockclose").onclick = () => $("lock").close();
  $("lockform").onsubmit = async e => {
    e.preventDefault();
    const pw = $("pw").value.trim(), p = target;
    $("lockgo").disabled = true;
    $("lockmsg").textContent = "파일을 여는 중입니다.";
    try {
      const res = await fetch(p.file);
      if (!res.ok) throw new Error("load");
      const { name, data } = await Lock.open(await res.arrayBuffer(), pw);
      password = pw;
      const a = el("a");
      a.href = URL.createObjectURL(new Blob([data], { type: "application/octet-stream" }));
      a.download = name;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      $("lockmsg").textContent = "";
      $("lock").close();
    } catch (err) {
      $("lockmsg").textContent = err.name === "OperationError" ? "암호가 맞지 않습니다. 다시 확인해 주세요." : "파일을 받지 못했습니다. 잠시 후 다시 시도해 주세요.";
    }
    $("lockgo").disabled = false;
  };

  // 작년 후기
  const R = $("reviews");
  C.reviews.forEach(r => {
    const li = el("li", "", r.text);
    if (r.who) li.append(el("span", "", r.who));
    R.querySelector("ul").append(li);
  });
  C.photos.forEach(f => {
    const img = el("img");
    img.src = f.src; img.alt = f.alt || ""; img.loading = "lazy";
    R.querySelector(".photos").append(img);
  });
  if (C.reviews.length || C.photos.length) {
    R.hidden = false;
    document.querySelector('.nav a[href="#reviews"]').hidden = false;
  }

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
