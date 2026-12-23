/* 공통 인증 처리. 비밀번호/서버 키/refresh_token은 브라우저 저장소에 보관하지 않는다. */
(() => {
  "use strict";
  const SESSION_KEY = "supporton.session.v1";
  let expiryTimer = null;
  let authState = { user: null, status: "guest" };

  function clearSession(storage = sessionStorage) {
    try { storage.removeItem(SESSION_KEY); } catch { /* 저장소 제한 상태에서도 화면은 동작한다. */ }
  }

  function readSession(storage = sessionStorage, now = Date.now()) {
    try {
      const value = JSON.parse(storage.getItem(SESSION_KEY) || "null");
      if (!value || typeof value.access_token !== "string" || !value.access_token ||
          !Number.isFinite(value.expires_at) || value.expires_at <= now) {
        clearSession(storage);
        return null;
      }
      return value;
    } catch { clearSession(storage); return null; }
  }

  function storeSession(session, storage = sessionStorage, now = Date.now()) {
    if (!session || typeof session.access_token !== "string" || !session.access_token ||
        !Number.isFinite(session.expires_in) || session.expires_in <= 0 || session.expires_in > 604800) {
      throw new Error("로그인 정보를 확인하지 못했습니다. 다시 로그인해 주세요.");
    }
    // refresh_token을 포함한 전체 응답을 그대로 저장하지 않는다.
    const safe = { access_token: session.access_token, expires_at: now + session.expires_in * 1000 };
    try { storage.setItem(SESSION_KEY, JSON.stringify(safe)); }
    catch { throw new Error("브라우저 저장소를 사용할 수 없습니다. 현재 사이트의 저장소 설정을 확인해 주세요."); }
  }

  function apiErrorMessage(data, status, path = "/auth/login") {
    if (path.startsWith("/admin/")) {
      if (status === 401) return "로그인이 만료되었습니다. 다시 로그인해 주세요.";
      if (status === 403) return "등록된 운영자 계정만 사용할 수 있습니다. 운영자 계정으로 다시 로그인하세요.";
      if (status === 422 || status === 400) return "수집 건수·페이지·선택한 공고를 확인해 주세요.";
      if (status === 503) return "서버 API 키 또는 DB 준비 상태를 확인해 주세요.";
      const adminMessages = {
        welfare_unauthorized:"복지 API 인증키와 활용신청 승인 상태를 확인해 주세요.",
        welfare_rate_limited:"복지 API 호출 한도에 도달했습니다. 잠시 후 사용량을 확인해 주세요.",
        welfare_no_valid_records:"저장할 복지 상세 자료를 확인하지 못했습니다. API 응답과 한도를 확인해 주세요.",
        bizinfo_unauthorized:"기업마당 API 인증키와 사용 승인을 확인해 주세요.",
        bizinfo_rate_limited:"기업마당 API 호출 한도를 확인해 주세요.",
        rag_index_failed:"선택한 공고의 색인에 실패했습니다. Gemini 설정·사용량과 DB 준비 상태를 확인해 주세요.",
      };
      return adminMessages[data?.detail?.code] || "관리자 작업을 완료하지 못했습니다. 외부 API·DB 상태를 확인하세요. 일부 처리가 완료되었을 수 있으니 결과를 조회한 뒤 다시 실행하세요.";
    }
    if (path.startsWith("/profile/") || path.startsWith("/intake/")) {
      if (status === 409) return "프로필이 변경됐습니다. 다시 불러온 뒤 답변을 확인해 주세요.";
      if (status === 422 || status === 400) return "가구원·자녀 수, 선택한 범위와 저장 동의를 확인해 주세요.";
      if (status === 503) return "프로필 저장 설정을 확인하지 못했습니다. SQL 적용과 서버 설정을 확인해 주세요.";
    }
    if (!path.startsWith("/auth/")) {
      if (status === 401) return "로그인이 만료되었거나 유효하지 않습니다. 다시 로그인해 주세요.";
      if (status === 409) return "이미 반영했거나 프로필이 바뀐 변경안입니다. 최신 정보로 다시 상담해 주세요.";
      if (status === 404) return "요청한 본인 기록을 찾지 못했습니다. 기록을 새로고침해 주세요.";
      if (status === 422 || status === 400) return "입력한 상담 내용과 선택한 변경 항목을 확인해 주세요.";
    }
    const code = data?.detail?.code;
    const messages = {
      weak_password: "비밀번호가 보안 조건을 충족하지 않습니다. 다른 비밀번호로 다시 시도해 주세요.",
      email_address_invalid: "인증 메일을 받을 수 있는 올바른 이메일을 입력해 주세요.",
      email_address_not_authorized: "인증 메일을 발송하지 못했습니다. 서비스 관리자에게 문의해 주세요.",
      signup_disabled: "현재 신규 가입을 받을 수 없습니다. 잠시 후 다시 확인해 주세요.",
      email_provider_disabled: "이메일로 로그인할 수 없는 상태입니다. 관리자에게 문의해 주세요.",
      captcha_failed: "가입 요청을 확인하지 못했습니다. 관리자에게 문의해 주세요.",
      auth_request_failed: "가입 요청을 완료하지 못했습니다. 이미 가입했다면 로그인해 주세요.",
    };
    if (status === 401) return "이메일과 비밀번호를 확인해 주세요. 가입 후 이메일 인증도 필요합니다.";
    if (status === 429) return "요청이 많습니다. 잠시 기다린 뒤 다시 시도해 주세요.";
    if (status >= 500) return "일시적으로 서비스를 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.";
    if (messages[code]) return messages[code];
    if (status === 422) return "입력한 이메일과 비밀번호의 형식·길이를 확인해 주세요.";
    return "요청을 완료하지 못했습니다. 입력 내용을 확인하고 다시 시도해 주세요.";
  }

  class ApiError extends Error {
    constructor(message, status) { super(message); this.status = status; }
  }

  async function apiRequest(path, { method = "GET", body, authenticated = false, timeoutMs = 20000, adminKey } = {}) {
    if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//") || path.includes("\\")) {
      throw new ApiError("현재 사이트의 API 경로만 사용할 수 있습니다.", 0);
    }
    // 기존 관리자 키 옵션은 더 이상 허용하지 않는다. 운영자 여부는 서버가 검증한다.
    const adminPaths = ["/admin/support-programs/sync", "/admin/welfare-programs/sync", "/admin/support-documents/index"];
    if (adminKey !== undefined) throw new ApiError("관리자 키 방식은 종료되었습니다. 운영자 계정으로 로그인하세요.", 0);
    if (adminPaths.includes(path) && !authenticated) throw new ApiError("운영자 로그인이 필요합니다.", 401);
    let requestToken = null;
    const headers = { Accept: "application/json" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (authenticated) {
      const session = readSession();
      if (!session) throw new ApiError("로그인이 만료되었습니다. 다시 로그인해 주세요.", 401);
      requestToken = session.access_token;
      headers.Authorization = `Bearer ${requestToken}`;
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), Math.max(1000, Math.min(timeoutMs, adminPaths.includes(path) ? 600000 : 120000)));
    try {
      // 상대 경로를 사용해 HTML과 같은 서버에만 요청한다.
      const response = await fetch(path, {
        method, headers, signal: controller.signal, credentials: "same-origin",
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const data = response.status === 204 ? {} : await response.json().catch(() => null);
      if (!response.ok) {
        if (authenticated && response.status === 401 && readSession()?.access_token === requestToken) {
          clearSession();
          if (typeof document !== "undefined") endSession("로그인이 만료되었거나 유효하지 않습니다. 다시 로그인해 주세요.");
        }
        throw new ApiError(apiErrorMessage(data, response.status, path), response.status);
      }
      if (!data) throw new ApiError("서버 응답을 확인하지 못했습니다. 다시 시도해 주세요.", 502);
      return data;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(path.startsWith("/admin/") ? "작업 결과를 확인하지 못했습니다. 처리가 이어지고 있을 수 있으니 목록과 결과를 확인한 뒤 다시 실행하세요." : "연결 결과를 확인하지 못했습니다. 인터넷 연결을 확인해 주세요. 가입 요청 중이었다면 인증 메일이 왔는지도 확인해 주세요.", 0);
    } finally { clearTimeout(timeout); }
  }

  function showMessage(element, message, kind = "info") {
    if (!element) return;
    element.textContent = message;
    element.className = `notice${kind === "error" ? " notice-error" : kind === "success" ? " notice-success" : ""}`;
    element.setAttribute("role", kind === "error" ? "alert" : "status");
    element.hidden = false;
  }

  function renderAuth(user = null, checking = false) {
    const hasSession = Boolean(readSession());
    authState = { user, status: user ? "authenticated" : checking ? "loading" : hasSession ? "unavailable" : "guest" };
    document.querySelectorAll("[data-admin]").forEach(element => { element.hidden = user?.is_admin !== true; });
    document.querySelectorAll("[data-guest]").forEach(element => { element.hidden = Boolean(user); });
    const label = document.getElementById("account-label");
    label.hidden = !user && !checking;
    label.textContent = user ? (user.email || "로그인한 사용자") : "로그인 상태 확인 중";
    document.getElementById("logout-button").hidden = !hasSession;
    const message = document.getElementById("home-account-message");
    if (message) {
      message.textContent = user ? `${user.email || "사용자"} 님, 로그인되어 있습니다. AI 상담에서 나의 정보를 정리하고 지원사업을 찾아보세요.` :
        checking ? "로그인 상태를 확인하고 있습니다." : "가입 후 이메일 인증을 마치면 로그인할 수 있습니다.";
    }
    // 이미 로그인했다면 가입 폼 대신 홈으로 이동할 수 있게 한다.
    const panel = document.querySelector(".auth-panel");
    const signedIn = document.getElementById("signed-in-notice");
    if (panel && signedIn) { panel.hidden = Boolean(user); signedIn.hidden = !user; }
    document.dispatchEvent(new CustomEvent("supporton:auth", { detail: authState }));
  }

  function endSession(message = "현재 탭에서 로그아웃했습니다.") {
    clearTimeout(expiryTimer);
    clearSession();
    renderAuth();
    showMessage(document.getElementById("session-notice"), message, "info");
  }

  async function refreshAuth() {
    clearTimeout(expiryTimer);
    const session = readSession();
    if (!session) { renderAuth(); return; }
    renderAuth(null, true);
    try {
      const user = await apiRequest("/auth/me", { authenticated: true });
      // 조회 중 로그아웃하거나 다른 계정으로 바뀌었다면 이전 응답은 버린다.
      if (readSession()?.access_token !== session.access_token) { renderAuth(); return; }
      renderAuth(user);
      expiryTimer = setTimeout(() => endSession("로그인이 만료되었습니다. 다시 로그인해 주세요."), Math.min(session.expires_at - Date.now(), 2147483647));
    } catch (error) {
      if (error.status === 401) endSession("로그인이 만료되었거나 유효하지 않습니다. 다시 로그인해 주세요.");
      else {
        renderAuth();
        showMessage(document.getElementById("session-notice"), "로그인 상태를 확인하지 못했습니다. 연결을 확인한 뒤 새로고침해 주세요.", "error");
      }
    }
  }

  function setupForm(form) {
    const kind = form.dataset.authForm;
    const password = form.querySelector("[name=password]");
    const confirm = form.querySelector("[name=password_confirm]");
    const message = document.getElementById("form-message");
    const submit = form.querySelector("[data-submit]");
    const fieldset = form.querySelector("fieldset");
    const originalLabel = submit.textContent;
    let busy = false;
    function clearValidation() {
      if (confirm) { confirm.setCustomValidity(""); confirm.removeAttribute("aria-invalid"); }
    }
    password.addEventListener("input", clearValidation);
    if (confirm) confirm.addEventListener("input", clearValidation);
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (busy) return;
      const email = form.querySelector("[name=email]").value.trim();
      clearValidation();
      if (confirm && confirm.value !== password.value) {
        confirm.setCustomValidity("비밀번호가 서로 다릅니다.");
        confirm.setAttribute("aria-invalid", "true");
        showMessage(message, "비밀번호 확인 값이 다릅니다. 다시 입력해 주세요.", "error");
        confirm.reportValidity();
        return;
      }
      if (!form.reportValidity()) return;
      const payload = { email, password: password.value };
      busy = true;
      fieldset.disabled = true;
      form.setAttribute("aria-busy", "true");
      submit.textContent = kind === "signup" ? "가입 요청 중…" : "로그인 중…";
      message.hidden = true;
      const nextStep = document.getElementById("signup-success");
      if (nextStep) nextStep.hidden = true;
      try {
        const data = await apiRequest(kind === "signup" ? "/auth/signup" : "/auth/login", { method: "POST", body: payload });
        password.value = "";
        if (confirm) confirm.value = "";
        if (data.session) {
          storeSession(data.session);
          const next = new URLSearchParams(window.location.search).get("next");
          const destination = next === "chat" ? "/chat" : next === "recommendations" ? "/recommendations" : next === "bookmarks" ? "/bookmarks" : next === "admin" ? "/admin" : next === "profile" ? "/profile" : "/";
          window.location.assign(destination);
        } else if (kind === "signup") {
          showMessage(message, "가입 요청을 처리했습니다. 받은 메일에서 이메일 인증을 마친 뒤 로그인해 주세요.", "success");
          document.getElementById("signup-success").hidden = false;
          message.focus();
        } else {
          throw new Error("로그인 정보를 확인하지 못했습니다. 다시 시도해 주세요.");
        }
      } catch (error) {
        showMessage(message, error.message || "요청을 완료하지 못했습니다.", "error");
        message.focus();
      } finally {
        // 요청이 끝나면 다시 입력 가능하게 한다. 비밀번호 확인 값은 API에 보내지 않는다.
        busy = false;
        fieldset.disabled = false;
        form.removeAttribute("aria-busy");
        submit.textContent = originalLabel;
      }
    });
  }

  function init() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach(link => {
      if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
    });
    document.querySelectorAll("[data-password-toggle]").forEach(button => {
      button.addEventListener("click", () => {
        const field = document.getElementById(button.dataset.passwordToggle);
        const show = field.type === "password";
        field.type = show ? "text" : "password";
        button.textContent = show ? "숨기기" : "보기";
        button.setAttribute("aria-pressed", String(show));
        button.setAttribute("aria-label", show ? "비밀번호 숨기기" : "비밀번호 보기");
      });
    });
    document.querySelectorAll("[data-auth-form]").forEach(setupForm);
    document.getElementById("logout-button").addEventListener("click", () => endSession());
    window.addEventListener("pageshow", event => { if (event.persisted) refreshAuth(); });
    refreshAuth();
  }

  // 추후 상담·프로필 화면에서도 같은 인증 요청 함수를 재사용한다.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SESSION_KEY, readSession, storeSession, clearSession, apiErrorMessage, apiRequest, ApiError };
  } else {
    window.SupportON = Object.freeze({ apiRequest, getAccessToken: () => readSession()?.access_token || null, getAuthState: () => authState, refreshAuth, logout: endSession });
    init();
  }
})();
