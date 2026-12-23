// 브라우저 저장소와 fetch를 모의 처리한다. 실제 키·계정은 사용하지 않는다.
const test = require("node:test");
const assert = require("node:assert/strict");
const auth = require("../static/js/app.js");

function storage() {
  const map = new Map();
  return { getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: key => map.delete(key) };
}

test("only access token and expiry are saved", () => {
  const store = storage();
  auth.storeSession({ access_token: "test-access", refresh_token: "do-not-save", expires_in: 3600, password: "do-not-save-password" }, store, 1000);
  const saved = JSON.parse(store.getItem(auth.SESSION_KEY));
  assert.deepEqual(saved, { access_token: "test-access", expires_at: 3601000 });
});

test("expired, malformed and missing sessions are removed", () => {
  const store = storage();
  for (const value of ["invalid-json", "null", JSON.stringify({ access_token: "a", expires_at: 1000 }), JSON.stringify({ expires_at: 5000 })]) {
    store.setItem(auth.SESSION_KEY, value);
    assert.equal(auth.readSession(store, 1000), null);
    assert.equal(store.getItem(auth.SESSION_KEY), null);
  }
});

test("storage restrictions produce actionable login error", () => {
  const store = { getItem() { throw Error("blocked"); }, setItem() { throw Error("blocked"); }, removeItem() { throw Error("blocked"); } };
  assert.equal(auth.readSession(store), null);
  assert.throws(() => auth.storeSession({ access_token: "a", expires_in: 3600 }, store), /저장소/);
});

test("invalid session responses are not stored", () => {
  for (const value of [null, {}, { access_token: "a", expires_in: 0 }, { access_token: "a", expires_in: "3600" }]) {
    assert.throws(() => auth.storeSession(value, storage()), /로그인 정보/);
  }
});

test("API errors are mapped without echoing passwords or internal messages", () => {
  assert.match(auth.apiErrorMessage({ detail: { code: "weak_password", message: "private" } }, 400), /비밀번호/);
  assert.match(auth.apiErrorMessage({ detail: [{ input: "private-password" }] }, 422), /형식/);
  assert.doesNotMatch(auth.apiErrorMessage({ detail: "private-config" }, 503), /private/);
  assert.match(auth.apiErrorMessage(null, 429), /잠시/);
});

test("authenticated API request uses Bearer and JSON", async t => {
  const previousFetch = global.fetch;
  const previousStorage = global.sessionStorage;
  t.after(() => { global.fetch = previousFetch; global.sessionStorage = previousStorage; });
  global.sessionStorage = storage();
  auth.storeSession({ access_token: "test-access", expires_in: 3600 });
  global.fetch = async (path, options) => {
    assert.equal(path, "/auth/me");
    assert.equal(options.headers.Authorization, "Bearer test-access");
    assert.equal(options.credentials, "same-origin");
    return { ok: true, status: 200, json: async () => ({ id: "user" }) };
  };
  assert.deepEqual(await auth.apiRequest("/auth/me", { authenticated: true }), { id: "user" });
});

test("expired tokens are rejected before fetch; server 401 clears token", async t => {
  const previousFetch = global.fetch;
  const previousStorage = global.sessionStorage;
  t.after(() => { global.fetch = previousFetch; global.sessionStorage = previousStorage; });
  global.sessionStorage = storage();
  let calls = 0;
  global.fetch = async () => { calls++; return { ok: false, status: 401, json: async () => ({ detail: "private" }) }; };
  await assert.rejects(auth.apiRequest("/auth/me", { authenticated: true }), error => error.status === 401);
  assert.equal(calls, 0);
  auth.storeSession({ access_token: "test-access", expires_in: 3600 });
  await assert.rejects(auth.apiRequest("/auth/me", { authenticated: true }), error => error.status === 401);
  assert.equal(global.sessionStorage.getItem(auth.SESSION_KEY), null);
});

test("failed login does not attach a previously saved token", async t => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  global.fetch = async (path, options) => {
    assert.equal(options.headers.Authorization, undefined);
    assert.deepEqual(JSON.parse(options.body), { email: "test@example.test", password: "test-password" });
    return { ok: false, status: 401, json: async () => ({ detail: { code: "authentication_failed" } }) };
  };
  await assert.rejects(auth.apiRequest("/auth/login", { method: "POST", body: { email: "test@example.test", password: "test-password" } }), error => error.status === 401);
});

test("network failures and non-JSON responses show safe messages", async t => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  global.fetch = async () => { throw Error("private-network-data"); };
  await assert.rejects(auth.apiRequest("/auth/login"), error => error.status === 0 && !error.message.includes("private"));
  global.fetch = async () => ({ ok: true, json: async () => { throw Error("bad-json"); } });
  await assert.rejects(auth.apiRequest("/auth/login"), error => error.status === 502);
});

test("external URLs cannot receive a token through shared API helper", async () => {
  for (const path of ["https://other.example", "//other.example", "/\\other.example"]) {
    await assert.rejects(auth.apiRequest(path, { authenticated: true }), /현재 사이트/);
  }
});
