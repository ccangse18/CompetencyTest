# Frontend 작업 계획

## 작업 전제
- 지원ON_개인실습과제_요약서.md를 화면 요구사항 기준으로 사용한다.
- Frontend 작업은 이 계획서를 먼저 갱신하고 진행한다.
- HTML·CSS·Vanilla JavaScript를 사용하며 현재는 파일 뼈대만 생성한다.
- DB가 필요한 작업은 sql/schema.sql을 먼저 반영한다.

## 구현 순서
- [x] templates/ 및 static/css/, static/js/ 기본 파일 생성
- [ ] index.html: 서비스 소개와 지원사업 검색 진입
- [ ] signup.html, login.html: 회원가입·로그인·로그아웃
- [ ] profile.html: 사용자 프로필 등록·조회·수정·삭제
- [ ] support.html: 공고 목록·상세·검색·필터 및 원문 링크
- [ ] recommend.html: 추천 목록·이유·자격 확인 사항
- [ ] bookmarks.html: 관심 지원사업 조회·삭제
- [ ] chat.html: RAG 상담·근거 공고·상담 내역
- [ ] admin.html: 권한 확인 후 공고 수집·관리
- [ ] 공통 CSS와 API 호출·인증 상태 처리
- [ ] 로딩·빈 목록·입력 오류·서버 오류·반응형 및 접근성 확인

## 연결 및 화면 기준
- Backend 구조 개편에 맞춰 서버 진입점은 src/app/main.py를 사용한다. templates/와 static/은 루트 위치를 유지한다.
- FastAPI에서 templates와 정적 파일을 제공하는 구체적 방법은 구현 단계에 정한다.
- API 경로·요청·응답 계약은 Backend 구현에 맞춰 확정한다.
- 서버용 Supabase 키와 AI 키는 프론트엔드에 넣지 않는다.
- 사용자/AI 텍스트는 안전한 텍스트 렌더링을 기본으로 한다.
- AI 추천은 참고 정보임을 표시하고 최종 신청 자격은 공식 공고로 안내한다.
- 현재 HTML은 자리 표시용 문서이며 UI나 API 연결은 구현하지 않았다.
