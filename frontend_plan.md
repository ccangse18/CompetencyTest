# Frontend 작업 계획

## 작업 전제
- 지원ON_개인실습과제_요약서.md를 화면 요구사항 기준으로 사용한다.
- Frontend 작업은 이 계획서를 먼저 갱신하고 진행한다.
- HTML·CSS·Vanilla JavaScript로 공통 화면 틀과 회원가입·로그인 화면을 먼저 구현한다. 세부 시각 디자인과 AI 상담 화면은 다음 단계다.
- DB가 필요한 작업은 sql/schema.sql을 먼저 반영한다.

## 구현 순서
- [x] templates/ 및 static/css/, static/js/ 기본 파일 생성
- [x] index.html: 서비스 소개·이용 흐름·로그인 상태 안내
- [ ] 홈에서 지원사업 검색 화면으로 연결
- [x] signup.html, login.html: 회원가입·로그인·현재 탭 로그아웃
- [ ] profile.html: 사용자 프로필 등록·조회·수정·삭제
- [ ] support.html: 공고 목록·상세·검색·필터 및 원문 링크
- [ ] recommend.html: 추천 목록·이유·자격 확인 사항
- [ ] bookmarks.html: 관심 지원사업 조회·삭제
- [ ] chat.html: RAG 상담·근거 공고·상담 내역
- [ ] admin.html: 권한 확인 후 공고 수집·관리
- [x] 공통 CSS와 API 호출·인증 상태 처리
- [x] 현재 3개 페이지의 제출 중·입력/서버 오류·반응형·키보드 포커스 확인
- [ ] 이후 목록 화면의 빈 상태·로딩·접근성 확인

## 연결 및 화면 기준
- Backend 구조 개편에 맞춰 서버 진입점은 src/app/main.py를 사용한다. templates/와 static/은 루트 위치를 유지한다.
- src/app/pages_app.py가 string.Template로 layout.html에 본문을 넣어 제공하고 main.py에서 /static을 제공한다.
- API 경로·요청·응답 계약은 Backend 구현에 맞춰 확정한다.
- 서버용 Supabase 키와 AI 키는 프론트엔드에 넣지 않는다.
- 사용자/AI 텍스트는 안전한 텍스트 렌더링을 기본으로 한다.
- AI 추천은 참고 정보임을 표시하고 최종 신청 자격은 공식 공고로 안내한다.
- 홈·회원가입·로그인 화면과 인증 API 연결은 구현했다. 프로필·AI 상담·공고 등 다른 HTML은 아직 자리 표시용이다.

## 공통 틀·회원가입·로그인 구현 계획
- [x] templates/layout.html 공통 헤더·본문·안내·로그인 상태 영역 구성.
- [x] index.html 서비스 이용 흐름과 로그인 상태 안내, login.html/signup.html 입력 폼 구현.
- [x] src/app/pages_app.py에서 /, /login, /signup을 제공하고 main.py에 정적 파일 연결.
- [x] 기존 POST /auth/signup, /auth/login, GET /auth/me를 동일 출처 fetch로 연결.
- [x] 비밀번호 확인·보기·이메일 형식·제출 중 중복 요청 방지·성공/실패/메일 인증 대기 안내.
- [x] access_token과 만료 시각만 sessionStorage에 저장. 비밀번호·refresh_token·관리자 키는 저장하지 않는다.
- [x] 페이지 진입 시 /auth/me 검증, 만료·401 처리와 현재 탭 로그아웃 구현.
- [x] 비밀번호 확인 값은 브라우저에서만 비교하고 API에 보내지 않는다.
- [x] 동적 문자열은 textContent로 렌더링하고 브라우저 저장소 실패·네트워크 오류도 안내.
- [x] 기본 반응형·명시적 입력 라벨·키보드 포커스·상태 안내·비밀번호 자동완성 속성 적용.
- [x] API/페이지 자동 테스트와 외부 연결 없는 브라우저 테스트로 주요 화면 흐름 확인.
- [x] README에 실행·테스트·현재 범위와 이후 AI 상담 화면 연결 순서 반영.
- 이 단계에서 실제 회원 생성·개인 계정 로그인은 자동 실행하지 않는다.
- 로그아웃은 현재 탭의 토큰 삭제이며 서버 토큰 폐기/갱신은 후속 Backend 작업이다.
- DB/SQL 변경 없음. 실제 프로필·상담·공고 화면은 이번 범위에 포함하지 않는다.

검증: Python 테스트 153개 및 Node 테스트 10개 통과. 실제 브라우저 모의 인증 서버에서 가입 확인 메일 대기·비밀번호 불일치·로그인 실패/성공·제출 중 비활성화·새로고침 유지·로그아웃·모바일 가로 넘침 없음을 확인했다. 실제 회원/메일/DB 변경 없음.
