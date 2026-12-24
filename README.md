# 2027 새내기약사 세미나 홈페이지

서울특별시약사회 청년약사위원회 새내기약사 세미나 안내 페이지입니다. 설치나 빌드 없이 `index.html`을 열면 됩니다.

- 날짜, 시간표, 연자 약력, 강의록, 신청 링크: `content.js`
- 참가 신청: `apply.html`에서 받은 내용이 구글폼으로 전달됩니다. 마감은 `content.js`의 `applyUntil`, `applyClosed`. 구글폼의 질문이나 선택지를 바꾸면 `apply.js`도 맞춰야 합니다.
- 작년 후기와 사진: `content.js`의 `reviews`, `photos`
- 강의자료: `tools/lock.html`을 열어 PDF를 암호로 잠근 뒤 `.lock` 파일만 `files/`에 올리고, `content.js`의 `file`에 주소를 적습니다. 원본 PDF와 암호는 저장소에 올리지 마세요.
- 후원사 로고: 파일은 `img/sponsors/`, 목록은 `content.js`의 `sponsors`
- 회원 혜택, 신고 안내 문구: `index.html`
- 로고: `img/logo-color.svg`(공식 CI 13번), `img/logo-white.svg`(03번). 색과 모양을 바꾸지 마세요.
- 디자인: `style.css`
- 카카오톡 썸네일: 홈페이지 `img/og-2.png`, 신청 페이지 `img/og-apply-3.png`. 그림을 바꿀 때는 파일 이름도 바꾸고 각 html의 `og:image`를 맞춰 주세요
