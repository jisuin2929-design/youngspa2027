{
  const C = window.CONTENT;
  const $ = id => document.getElementById(id);

  // 구글폼 항목 번호. 구글폼에서 질문을 지우고 새로 만들거나 선택지를 바꾸면 여기도 맞춰야 합니다.
  const ENTRY = { agree: "1884265043", name: "1212348438", phone: "1777370932", email: "543794376", who: "1238736983" };
  const WHO = {
    student: { label: "약학대학생 (26년도 졸업예정자)", field: "school", entry: "2128253407", page: 1, title: "출신학교" },
    worker: { label: "근무약사(1~3년차)", field: "pharmacy", entry: "1063433547", page: 2, title: "약국명과 지역" },
    etc: { label: "기타", field: "reason", entry: "1934653135", page: 3, title: "기타 사유" }
  };
  const SCHOOLS = ["가천대", "가톨릭대", "강원대", "경북대", "경상국립대", "경성대", "경희대", "계명대", "고려대", "단국대", "대구가톨릭대", "덕성여대", "동국대", "동덕여대", "목포대", "부산대", "삼육대", "서울대", "성균관대", "숙명여대", "순천대", "아주대", "연세대", "영남대", "우석대", "원광대", "이화여대", "인제대", "전남대", "전북대", "제주대", "조선대", "중앙대", "차의과대", "충남대", "충북대", "한양대", "기타(외국약대)"];
  SCHOOLS.forEach(s => $("school").append(new Option(s, s)));

  const day = s => {
    const [y, m, d] = s.split("-").map(Number);
    return `${y}. ${m}. ${d}. (${"일월화수목금토"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]})`;
  };
  const row = (dl, k, v) => {
    if (!v) return;
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = k; dd.textContent = v;
    dl.append(dt, dd);
  };
  row($("facts"), "일시", C.date ? `${day(C.date)} ${C.start} ~ ${C.end}` : "날짜 추후 안내");
  row($("facts"), "장소", C.place);
  row($("facts"), "마감", C.applyUntil && `${day(C.applyUntil)}까지, 선착순`);

  const closed = () => C.applyClosed || (C.applyUntil && Date.now() > new Date(`${C.applyUntil}T23:59:59+09:00`).getTime());
  const showClosed = () => { $("form").hidden = true; $("closed").hidden = false; };
  if (closed()) showClosed();

  const who = () => document.querySelector('[name="who"]:checked')?.value;
  const val = id => $(id).value.trim();
  const phone = () => val("phone").replace(/[\s-]/g, "");
  document.querySelectorAll('[name="who"]').forEach(r => r.addEventListener("change", () => {
    document.querySelectorAll("[data-for]").forEach(d => { d.hidden = d.dataset.for !== who(); });
    mark("who", "");
  }));

  function mark(id, msg) {
    $(id + "-e").textContent = msg;
    if (id !== "send") $(id).toggleAttribute("data-bad", !!msg);
    if ($(id).matches("input,select")) $(id).setAttribute("aria-invalid", String(!!msg));
    return !msg;
  }
  const RULES = {
    name: () => val("name") ? "" : "성함을 입력해 주세요.",
    phone: () => /^01[016789]\d{7,8}$/.test(phone()) ? "" : "휴대폰 번호를 숫자로 입력해 주세요. 예) 01012345678",
    email: () => /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(val("email")) ? "" : "이메일 주소를 확인해 주세요. 예) abcdef@naver.com",
    who: () => who() ? "" : "하나를 선택해 주세요.",
    school: () => who() !== "student" || val("school") ? "" : "학교를 선택해 주세요.",
    pharmacy: () => who() !== "worker" || val("pharmacy") ? "" : "약국명과 지역을 입력해 주세요.",
    reason: () => who() !== "etc" || val("reason") ? "" : "사유를 입력해 주세요.",
    agree: () => $("agree").checked ? "" : "동의해 주셔야 신청할 수 있습니다."
  };
  Object.keys(RULES).filter(id => id !== "who").forEach(id =>
    $(id).addEventListener("change", () => mark(id, RULES[id]())));

  let sending = false;
  $("form").addEventListener("submit", async e => {
    e.preventDefault();
    if (sending) return;
    if (closed()) { showClosed(); return; }
    const bad = Object.keys(RULES).filter(id => !mark(id, RULES[id]()));
    if (bad.length) {
      (bad[0] === "who" ? document.querySelector('[name="who"]') : $(bad[0])).focus();
      return;
    }
    if (!C.formReady) {
      // 구글폼이 받지 못하는 상태에서 "보냈어요"가 나오지 않도록 막음
      mark("send", "신청 페이지를 준비하고 있습니다. 아직 신청이 접수되지 않았습니다.");
      return;
    }
    const w = WHO[who()];
    const body = new URLSearchParams({
      [`entry.${ENTRY.agree}`]: "예",
      [`entry.${ENTRY.name}`]: val("name"),
      [`entry.${ENTRY.phone}`]: phone(),
      [`entry.${ENTRY.email}`]: val("email"),
      [`entry.${ENTRY.who}`]: w.label,
      [`entry.${w.entry}`]: val(w.field),
      fvv: "1",
      pageHistory: `0,${w.page},4`
    });
    sending = true;
    $("send").disabled = true;
    $("send").textContent = "보내는 중";
    mark("send", "");
    try {
      // 구글폼은 다른 사이트에 결과를 알려주지 않으므로, 여기서는 전송 실패(인터넷 끊김)만 알 수 있습니다.
      await fetch(`https://docs.google.com/forms/d/e/${C.formId}/formResponse`, { method: "POST", mode: "no-cors", body });
      row($("sum"), "성함", val("name"));
      row($("sum"), "연락처", phone());
      row($("sum"), "이메일", val("email"));
      row($("sum"), w.title, val(w.field));
      $("form").hidden = true;
      $("done").hidden = false;
      $("done").focus({ preventScroll: true });
      $("done").scrollIntoView({ block: "center" });
    } catch {
      mark("send", "보내지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.");
      sending = false;
      $("send").disabled = false;
      $("send").textContent = "신청하기";
    }
  });
}
