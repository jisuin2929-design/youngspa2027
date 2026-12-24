/* 홈페이지 내용은 이 파일만 고치면 됩니다.
   따옴표 "" 안의 글자를 바꾸고 저장하세요. 비워 두면("") 해당 버튼이나 줄이 숨겨집니다. */
window.CONTENT = {
  // 날짜: "2027-02-03" 형식. 요일과 D-day는 자동 계산. ""로 비우면 "날짜 추후 안내"로 표시
  date: "2027-02-03",
  doors: "16:00",   // 접수
  start: "16:30",   // 행사 시작
  end: "21:00",     // 종료

  place: "대한약사회관 4층 강당",
  address: "서울 서초구 효령로 194",
  target: "2027년 약사 국가시험 응시자 등 신규 약사",
  gift: "도시락, 웰컴 키트",
  tel: "02-581-1001",
  host: "지수인 청년약사이사", // 사회

  // 링크
  // 신청 버튼 주소. 신청 페이지를 쓰려면 "apply.html", 구글폼을 바로 열려면 구글폼 주소
  applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc6mKDTpGz-LzmfVpZOiND8hhEu92lvTnsPnIEhJu4r1iUfXA/viewform",
  // 구글폼에서 로그인 없이 응답을 받도록 바꾼 뒤 true로 바꾸세요. false면 apply.html에서 신청을 보내지 않습니다
  formReady: false,
  // 신청서가 전달되는 구글폼
  formId: "1FAIpQLSc6mKDTpGz-LzmfVpZOiND8hhEu92lvTnsPnIEhJu4r1iUfXA",
  // 모집 인원 (화면에 "선착순 150명"으로 표시. 인원이 차도 자동으로 닫히지 않으니 아래 applyClosed를 true로)
  capacity: 150,
  // 신청 마감일. ""면 날짜 제한 없이 행사 전까지 받음. 예) "2027-01-27"
  applyUntil: "",
  // 선착순이 차면 true로 바꾸세요
  applyClosed: false,
  // 세미나 오픈채팅방 (당일 Q&A, 행사 진행)
  chatUrl: "https://open.kakao.com/o/g8HoxAdi",

  /* 프로그램
     people: 연자가 여러 명일 때 한 줄에 한 명씩 표시. [["이름", "직함"], ...]
     short: 강의자료 목록에 쓰는 짧은 직함. 비워 두면 speaker를 씀
     bio : 연자 약력. 넣으면 "연자 약력" 버튼이 생김. 줄바꿈은 \n
     file: 암호로 잠근 강의자료. 예) "files/law.lock"
           잠그지 않은 원본 PDF는 저장소에 올리지 마세요. tools/lock.html에서 잠근 파일만 올립니다.
     note: 자료를 공유할 수 없을 때 안내 문구. 예) "공유가 어려워요. 강연을 촬영해 주세요" */
  program: [
    { time: "16:00 ~ 16:30", title: "접수", desc: "참석자 등록, 도시락 및 웰컴 키트 배부" },
    { time: "16:30 ~ 16:40", title: "개회", desc: "오프닝 및 회장 인사말", speaker: "김위학", role: "서울특별시약사회 회장" },
    { part: "1부", time: "16:40 ~ 18:20" },
    { time: "16:40 ~ 17:10", title: "법률 실전 특강", desc: "근무 계약·노무, 조제 분쟁, 사기 사례", speaker: "김문관", short: "김문관 국장", role: "서울특별시약사회 사무국 국장 / 전문위원", talk: true, bio: "", file: "" },
    { time: "17:10 ~ 17:40", title: "K뷰티 강연", desc: "", speaker: "김정은", short: "김정은 이사", people: [["김정은", "K-뷰티이사"]], talk: true, bio: "", file: "" },
    { time: "17:40 ~ 18:20", title: "AI 활용 강의", desc: "정보 검색, 복약지도 자료, 개인정보 유의", speaker: "김명규 교수", role: "이화여자대학교 약학대학", talk: true, bio: "", file: "" },
    { time: "18:20 ~ 18:40", title: "휴식", rest: true },
    { part: "2부", time: "18:40 ~ 20:30" },
    { time: "18:40 ~ 19:10", title: "약사회 이야기", desc: "신상신고·연수교육, 청년약사 활동 소개", speaker: "이경희, 여인준", short: "이경희 본부장, 여인준 이사", people: [["이경희", "약바로쓰기운동본부장"], ["여인준", "청년약사이사"]], talk: true, bio: "", file: "" },
    { time: "19:10 ~ 20:30", title: "REAL 새내기약사", desc: "직속 선배가 전하는 실전 1년. 산업, 병원, 약국", speaker: "청년약사위원회", role: "", talk: true, bio: "", file: "" },
    { time: "20:30 ~ 21:00", title: "클로징", desc: "폐회, 만족도 조사 안내", speaker: "김병주, 지수인", people: [["김병주", "부회장"], ["지수인", "청년약사이사"]] }
  ],

  /* 후원사: 로고 파일을 img/sponsors 폴더에 올리고 한 줄씩 추가하세요.
     logo나 url은 비워도 됩니다. logo가 없으면 이름이 글자로 나옵니다. 목록이 비어 있으면 영역 전체가 숨겨집니다.
     예) { name: "회사 이름", logo: "img/sponsors/company.png", url: "https://회사주소" }, */
  sponsors: [
  ],

  // 강의자료를 받을 수 있는 시간 (행사 당일 기준)
  materials: { from: "16:00", to: "23:59" },

  /* 작년 세미나 후기. 비어 있으면 숨겨집니다.
     예) { text: "후기 내용", who: "2026년 참가자" }, */
  reviews: [
  ],
  /* 작년 세미나 사진. 예) { src: "img/2026/1.jpg", alt: "강연을 듣는 참가자들" }, */
  photos: [
  ],

  // 지난 세미나 (접어서 표시)
  past: {
    title: "2026년 세미나에서는 이런 이야기를 나눴어요",
    items: [
      ["현장에서 만나는 공직약사: 마약 대응부터 정책까지, 약사의 역할", "유희정 서울특별시 보건의료정책과 마약대응팀장"],
      ["법률 실전 특강: 신규약사가 가장 많이 겪는 분쟁·사기 예방법", "조승현 변호사"],
      ["뉴미디어 시대의 약사 커리어 확장", "이상곤 약사(안될과학 약)"],
      ["약사회 이야기: 서울시약에 젊은약사로 다니는 김부(회)장 이야기", "김병주 서울특별시약사회 부회장"],
      ["REAL 새내기약사: 직속선배가 전하는 실전 1년", "청년약사위원회 지수인, 권나윤, 신현수"]
    ]
  }
};
