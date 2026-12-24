"""공통 레이아웃에 페이지 본문을 넣어 HTML로 제공한다."""

from html import escape
from uuid import UUID
from string import Template

from fastapi import APIRouter, Depends
from fastapi.responses import HTMLResponse

from src.api.config import PROJECT_ROOT
from src.app.admin_auth import require_admin


router = APIRouter(include_in_schema=False)
TEMPLATE_DIR = PROJECT_ROOT / "templates"


def render_page(filename: str, title: str, page: str) -> HTMLResponse:
    # filename은 아래 라우터의 고정값만 사용한다. 사용자 입력으로 파일을 열지 않는다.
    layout = Template((TEMPLATE_DIR / "layout.html").read_text(encoding="utf-8"))
    content = (TEMPLATE_DIR / filename).read_text(encoding="utf-8")
    workspace = (TEMPLATE_DIR / "chat_workspace.html").read_text(encoding="utf-8")
    if page == "chat":
        content = content.replace("$chat_workspace", workspace)
    else:
        # 다른 화면에서는 공통 입력창이 사용하는 상담 상태만 보이지 않게 준비한다.
        content += '<div hidden>' + workspace + "</div>"
    return HTMLResponse(layout.substitute(title=escape(title), page=page, content=content, chat_modal=(TEMPLATE_DIR / "chat_modal.html").read_text(encoding="utf-8")))


@router.get("/", response_class=HTMLResponse)
def home_page():
    return render_page("index.html", "내게 맞는 지원을 찾는 시작", "home")


@router.get("/login", response_class=HTMLResponse)
def login_page():
    return render_page("login.html", "로그인", "login")


@router.get("/signup", response_class=HTMLResponse)
def signup_page():
    return render_page("signup.html", "회원가입", "signup")


@router.get("/chat", response_class=HTMLResponse)
def chat_page():
    # HTML 경로는 GET /chat, 상담 전송 API는 POST /chat/다.
    return render_page("chat.html", "AI 상담", "chat")


@router.get("/recommendations", response_class=HTMLResponse)
def recommendations_page():
    return render_page("recommend.html", "맞춤 추천", "recommendations")


@router.get("/programs/{program_id}", response_class=HTMLResponse)
def program_page(program_id: UUID):
    # UUID 경로만 받는다. 실제 공고 존재 여부는 기존 상세 API에서 확인한다.
    return render_page("program_detail.html", "공고 상세", "program")


@router.get("/bookmarks", response_class=HTMLResponse)
def bookmarks_page():
    return render_page("bookmarks.html", "관심 공고", "bookmarks")


@router.get("/programs", response_class=HTMLResponse)
def programs_page():
    return render_page("programs.html", "지원사업 찾기", "programs")


@router.get("/admin", response_class=HTMLResponse)
def admin_page():
    # 화면 진입과 실행 권한은 다르다. 실제 수집/색인은 기존 API에서 검증한다.
    return render_page("admin.html", "공고 관리", "admin")


@router.get("/admin/workspace", dependencies=[Depends(require_admin)])
def admin_workspace():
    # sessionStorage Bearer 방식은 페이지 이동에 인증 헤더를 붙이지 못한다.
    # /admin은 안내 화면만 제공하고 실제 작업 폼은 검증된 fetch에만 전달한다.
    return {"html": (TEMPLATE_DIR / "admin_workspace.html").read_text(encoding="utf-8")}


@router.get("/profile", response_class=HTMLResponse)
def profile_page():
    return render_page("profile.html", "내 프로필", "profile")
