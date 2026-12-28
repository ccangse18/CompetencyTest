function t1(N) {
  return N && N.__esModule && Object.prototype.hasOwnProperty.call(N, "default") ? N.default : N;
}
var Sm = { exports: {} }, X = {};
var ks;
function e1() {
  if (ks) return X;
  ks = 1;
  var N = /* @__PURE__ */ Symbol.for("react.transitional.element"), fl = /* @__PURE__ */ Symbol.for("react.portal"), R = /* @__PURE__ */ Symbol.for("react.fragment"), E = /* @__PURE__ */ Symbol.for("react.strict_mode"), Pl = /* @__PURE__ */ Symbol.for("react.profiler"), Mt = /* @__PURE__ */ Symbol.for("react.consumer"), qt = /* @__PURE__ */ Symbol.for("react.context"), de = /* @__PURE__ */ Symbol.for("react.forward_ref"), Sl = /* @__PURE__ */ Symbol.for("react.suspense"), Rl = /* @__PURE__ */ Symbol.for("react.memo"), q = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), Y = /* @__PURE__ */ Symbol.for("react.view_transition"), Al = Symbol.iterator;
  function lt(v) {
    return v === null || typeof v != "object" ? null : (v = Al && v[Al] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var Jl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ol = Object.assign, dt = {};
  function tt(v, z, C) {
    this.props = v, this.context = z, this.refs = dt, this.updater = C || Jl;
  }
  tt.prototype.isReactComponent = {}, tt.prototype.setState = function(v, z) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, z, "setState");
  }, tt.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function Je() {
  }
  Je.prototype = tt.prototype;
  function Bt(v, z, C) {
    this.props = v, this.context = z, this.refs = dt, this.updater = C || Jl;
  }
  var Gt = Bt.prototype = new Je();
  Gt.constructor = Bt, ol(Gt, tt.prototype), Gt.isPureReactComponent = !0;
  var et = Array.isArray;
  function x() {
  }
  var I = { H: null, A: null, T: null, S: null }, Qt = Object.prototype.hasOwnProperty;
  function ht(v, z, C) {
    var H = C.ref;
    return {
      $$typeof: N,
      type: v,
      key: z,
      ref: H !== void 0 ? H : null,
      props: C
    };
  }
  function gt(v, z) {
    return ht(v.type, z, v.props);
  }
  function at(v) {
    return typeof v == "object" && v !== null && v.$$typeof === N;
  }
  function he(v) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(C) {
      return z[C];
    });
  }
  var we = /\/+/g;
  function Ml(v, z) {
    return typeof v == "object" && v !== null && v.key != null ? he("" + v.key) : z.toString(36);
  }
  function _(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(x, x) : (v.status = "pending", v.then(
          function(z) {
            v.status === "pending" && (v.status = "fulfilled", v.value = z);
          },
          function(z) {
            v.status === "pending" && (v.status = "rejected", v.reason = z);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function B(v, z, C, H, $) {
    var F = typeof v;
    (F === "undefined" || F === "boolean") && (v = null);
    var P = !1;
    if (v === null) P = !0;
    else
      switch (F) {
        case "bigint":
        case "string":
        case "number":
          P = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case N:
            case fl:
              P = !0;
              break;
            case q:
              return P = v._init, B(
                P(v._payload),
                z,
                C,
                H,
                $
              );
          }
      }
    if (P)
      return $ = $(v), P = H === "" ? "." + Ml(v, 0) : H, et($) ? (C = "", P != null && (C = P.replace(we, "$&/") + "/"), B($, z, C, "", function(Pt) {
        return Pt;
      })) : $ != null && (at($) && ($ = gt(
        $,
        C + ($.key == null || v && v.key === $.key ? "" : ("" + $.key).replace(
          we,
          "$&/"
        ) + "/") + P
      )), z.push($)), 1;
    P = 0;
    var D = H === "" ? "." : H + ":";
    if (et(v))
      for (var Q = 0; Q < v.length; Q++)
        H = v[Q], F = D + Ml(H, Q), P += B(
          H,
          z,
          C,
          F,
          $
        );
    else if (Q = lt(v), typeof Q == "function")
      for (v = Q.call(v), Q = 0; !(H = v.next()).done; )
        H = H.value, F = D + Ml(H, Q++), P += B(
          H,
          z,
          C,
          F,
          $
        );
    else if (F === "object") {
      if (typeof v.then == "function")
        return B(
          _(v),
          z,
          C,
          H,
          $
        );
      throw z = String(v), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return P;
  }
  function G(v, z, C) {
    if (v == null) return v;
    var H = [], $ = 0;
    return B(v, H, "", "", function(F) {
      return z.call(C, F, $++);
    }), H;
  }
  function il(v) {
    if (v._status === -1) {
      var z = v._result, C = z();
      C.then(
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = H, C.status === void 0 && (C.status = "fulfilled", C.value = H));
        },
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = H, C.status === void 0 && (C.status = "rejected", C.reason = H));
        }
      ), v._status === -1 && (v._status = 0, v._result = C);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var tl = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function Dt(v) {
    var z = I.T, C = {};
    C.types = z !== null ? z.types : null, I.T = C;
    try {
      var H = v(), $ = I.S;
      $ !== null && $(C, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(x, tl);
    } catch (F) {
      tl(F);
    } finally {
      z !== null && C.types !== null && (z.types = C.types), I.T = z;
    }
  }
  function It(v) {
    var z = I.T;
    if (z !== null) {
      var C = z.types;
      C === null ? z.types = [v] : C.indexOf(v) === -1 && C.push(v);
    } else Dt(It.bind(null, v));
  }
  var We = {
    map: G,
    forEach: function(v, z, C) {
      G(
        v,
        function() {
          z.apply(this, arguments);
        },
        C
      );
    },
    count: function(v) {
      var z = 0;
      return G(v, function() {
        z++;
      }), z;
    },
    toArray: function(v) {
      return G(v, function(z) {
        return z;
      }) || [];
    },
    only: function(v) {
      if (!at(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return X.Activity = T, X.Children = We, X.Component = tt, X.Fragment = R, X.Profiler = Pl, X.PureComponent = Bt, X.StrictMode = E, X.Suspense = Sl, X.ViewTransition = Y, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return I.H.useMemoCache(v);
    }
  }, X.addTransitionType = It, X.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(v, z, C) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var H = ol({}, v.props), $ = v.key;
    if (z != null)
      for (F in z.key !== void 0 && ($ = "" + z.key), z)
        !Qt.call(z, F) || F === "key" || F === "__self" || F === "__source" || F === "ref" && z.ref === void 0 || (H[F] = z[F]);
    var F = arguments.length - 2;
    if (F === 1) H.children = C;
    else if (1 < F) {
      for (var P = Array(F), D = 0; D < F; D++)
        P[D] = arguments[D + 2];
      H.children = P;
    }
    return ht(v.type, $, H);
  }, X.createContext = function(v) {
    return v = {
      $$typeof: qt,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: Mt,
      _context: v
    }, v;
  }, X.createElement = function(v, z, C) {
    var H, $ = {}, F = null;
    if (z != null)
      for (H in z.key !== void 0 && (F = "" + z.key), z)
        Qt.call(z, H) && H !== "key" && H !== "__self" && H !== "__source" && ($[H] = z[H]);
    var P = arguments.length - 2;
    if (P === 1) $.children = C;
    else if (1 < P) {
      for (var D = Array(P), Q = 0; Q < P; Q++)
        D[Q] = arguments[Q + 2];
      $.children = D;
    }
    if (v && v.defaultProps)
      for (H in P = v.defaultProps, P)
        $[H] === void 0 && ($[H] = P[H]);
    return ht(v, F, $);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(v) {
    return { $$typeof: de, render: v };
  }, X.isValidElement = at, X.lazy = function(v) {
    return {
      $$typeof: q,
      _payload: { _status: -1, _result: v },
      _init: il
    };
  }, X.memo = function(v, z) {
    return {
      $$typeof: Rl,
      type: v,
      compare: z === void 0 ? null : z
    };
  }, X.startTransition = Dt, X.unstable_useCacheRefresh = function() {
    return I.H.useCacheRefresh();
  }, X.use = function(v) {
    return I.H.use(v);
  }, X.useActionState = function(v, z, C) {
    return I.H.useActionState(v, z, C);
  }, X.useCallback = function(v, z) {
    return I.H.useCallback(v, z);
  }, X.useContext = function(v) {
    return I.H.useContext(v);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(v, z) {
    return I.H.useDeferredValue(v, z);
  }, X.useEffect = function(v, z) {
    return I.H.useEffect(v, z);
  }, X.useEffectEvent = function(v) {
    return I.H.useEffectEvent(v);
  }, X.useId = function() {
    return I.H.useId();
  }, X.useImperativeHandle = function(v, z, C) {
    return I.H.useImperativeHandle(v, z, C);
  }, X.useInsertionEffect = function(v, z) {
    return I.H.useInsertionEffect(v, z);
  }, X.useLayoutEffect = function(v, z) {
    return I.H.useLayoutEffect(v, z);
  }, X.useMemo = function(v, z) {
    return I.H.useMemo(v, z);
  }, X.useOptimistic = function(v, z) {
    return I.H.useOptimistic(v, z);
  }, X.useReducer = function(v, z, C) {
    return I.H.useReducer(v, z, C);
  }, X.useRef = function(v) {
    return I.H.useRef(v);
  }, X.useState = function(v) {
    return I.H.useState(v);
  }, X.useSyncExternalStore = function(v, z, C) {
    return I.H.useSyncExternalStore(
      v,
      z,
      C
    );
  }, X.useTransition = function() {
    return I.H.useTransition();
  }, X.version = "19.3.1", X;
}
var Is;
function _m() {
  return Is || (Is = 1, Sm.exports = e1()), Sm.exports;
}
var nn = _m();
const m = /* @__PURE__ */ t1(nn);
var Tm = { exports: {} }, an = {}, bm = { exports: {} }, zm = {};
var Ps;
function a1() {
  return Ps || (Ps = 1, (function(N) {
    function fl(_, B) {
      var G = _.length;
      _.push(B);
      l: for (; 0 < G; ) {
        var il = G - 1 >>> 1, tl = _[il];
        if (0 < Pl(tl, B))
          _[il] = B, _[G] = tl, G = il;
        else break l;
      }
    }
    function R(_) {
      return _.length === 0 ? null : _[0];
    }
    function E(_) {
      if (_.length === 0) return null;
      var B = _[0], G = _.pop();
      if (G !== B) {
        _[0] = G;
        l: for (var il = 0, tl = _.length, Dt = tl >>> 1; il < Dt; ) {
          var It = 2 * (il + 1) - 1, We = _[It], v = It + 1, z = _[v];
          if (0 > Pl(We, G))
            v < tl && 0 > Pl(z, We) ? (_[il] = z, _[v] = G, il = v) : (_[il] = We, _[It] = G, il = It);
          else if (v < tl && 0 > Pl(z, G))
            _[il] = z, _[v] = G, il = v;
          else break l;
        }
      }
      return B;
    }
    function Pl(_, B) {
      var G = _.sortIndex - B.sortIndex;
      return G !== 0 ? G : _.id - B.id;
    }
    if (N.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Mt = performance;
      N.unstable_now = function() {
        return Mt.now();
      };
    } else {
      var qt = Date, de = qt.now();
      N.unstable_now = function() {
        return qt.now() - de;
      };
    }
    var Sl = [], Rl = [], q = 1, T = null, Y = 3, Al = !1, lt = !1, Jl = !1, ol = !1, dt = typeof setTimeout == "function" ? setTimeout : null, tt = typeof clearTimeout == "function" ? clearTimeout : null, Je = typeof setImmediate < "u" ? setImmediate : null;
    function Bt(_) {
      for (var B = R(Rl); B !== null; ) {
        if (B.callback === null) E(Rl);
        else if (B.startTime <= _)
          E(Rl), B.sortIndex = B.expirationTime, fl(Sl, B);
        else break;
        B = R(Rl);
      }
    }
    function Gt(_) {
      if (Jl = !1, Bt(_), !lt)
        if (R(Sl) !== null)
          lt = !0, et || (et = !0, at());
        else {
          var B = R(Rl);
          B !== null && Ml(Gt, B.startTime - _);
        }
    }
    var et = !1, x = -1, I = 5, Qt = -1;
    function ht() {
      return ol ? !0 : !(N.unstable_now() - Qt < I);
    }
    function gt() {
      if (ol = !1, et) {
        var _ = N.unstable_now();
        Qt = _;
        var B = !0;
        try {
          l: {
            lt = !1, Jl && (Jl = !1, tt(x), x = -1), Al = !0;
            var G = Y;
            try {
              t: {
                for (Bt(_), T = R(Sl); T !== null && !(T.expirationTime > _ && ht()); ) {
                  var il = T.callback;
                  if (typeof il == "function") {
                    T.callback = null, Y = T.priorityLevel;
                    var tl = il(
                      T.expirationTime <= _
                    );
                    if (_ = N.unstable_now(), typeof tl == "function") {
                      T.callback = tl, Bt(_), B = !0;
                      break t;
                    }
                    T === R(Sl) && E(Sl), Bt(_);
                  } else E(Sl);
                  T = R(Sl);
                }
                if (T !== null) B = !0;
                else {
                  var Dt = R(Rl);
                  Dt !== null && Ml(
                    Gt,
                    Dt.startTime - _
                  ), B = !1;
                }
              }
              break l;
            } finally {
              T = null, Y = G, Al = !1;
            }
            B = void 0;
          }
        } finally {
          B ? at() : et = !1;
        }
      }
    }
    var at;
    if (typeof Je == "function")
      at = function() {
        Je(gt);
      };
    else if (typeof MessageChannel < "u") {
      var he = new MessageChannel(), we = he.port2;
      he.port1.onmessage = gt, at = function() {
        we.postMessage(null);
      };
    } else
      at = function() {
        dt(gt, 0);
      };
    function Ml(_, B) {
      x = dt(function() {
        _(N.unstable_now());
      }, B);
    }
    N.unstable_IdlePriority = 5, N.unstable_ImmediatePriority = 1, N.unstable_LowPriority = 4, N.unstable_NormalPriority = 3, N.unstable_Profiling = null, N.unstable_UserBlockingPriority = 2, N.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, N.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : I = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, N.unstable_getCurrentPriorityLevel = function() {
      return Y;
    }, N.unstable_next = function(_) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = Y;
      }
      var G = Y;
      Y = B;
      try {
        return _();
      } finally {
        Y = G;
      }
    }, N.unstable_requestPaint = function() {
      ol = !0;
    }, N.unstable_runWithPriority = function(_, B) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var G = Y;
      Y = _;
      try {
        return B();
      } finally {
        Y = G;
      }
    }, N.unstable_scheduleCallback = function(_, B, G) {
      var il = N.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? il + G : il) : G = il, _) {
        case 1:
          var tl = -1;
          break;
        case 2:
          tl = 250;
          break;
        case 5:
          tl = 1073741823;
          break;
        case 4:
          tl = 1e4;
          break;
        default:
          tl = 5e3;
      }
      return tl = G + tl, _ = {
        id: q++,
        callback: B,
        priorityLevel: _,
        startTime: G,
        expirationTime: tl,
        sortIndex: -1
      }, G > il ? (_.sortIndex = G, fl(Rl, _), R(Sl) === null && _ === R(Rl) && (Jl ? (tt(x), x = -1) : Jl = !0, Ml(Gt, G - il))) : (_.sortIndex = tl, fl(Sl, _), lt || Al || (lt = !0, et || (et = !0, at()))), _;
    }, N.unstable_shouldYield = ht, N.unstable_wrapCallback = function(_) {
      var B = Y;
      return function() {
        var G = Y;
        Y = B;
        try {
          return _.apply(this, arguments);
        } finally {
          Y = G;
        }
      };
    };
  })(zm)), zm;
}
var ly;
function u1() {
  return ly || (ly = 1, bm.exports = a1()), bm.exports;
}
var Nm = { exports: {} }, jl = {};
var ty;
function n1() {
  if (ty) return jl;
  ty = 1;
  var N = _m();
  function fl(q) {
    var T = "https://react.dev/errors/" + q;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Y = 2; Y < arguments.length; Y++)
        T += "&args[]=" + encodeURIComponent(arguments[Y]);
    }
    return "Minified React error #" + q + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function R() {
  }
  var E = {
    d: {
      f: R,
      r: function() {
        throw Error(fl(522));
      },
      D: R,
      C: R,
      L: R,
      m: R,
      X: R,
      S: R,
      M: R
    },
    p: 0,
    findDOMNode: null
  }, Pl = /* @__PURE__ */ Symbol.for("react.portal"), Mt = /* @__PURE__ */ Symbol.for("react.recoverable"), qt = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function de(q, T, Y) {
    var Al = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Pl,
      key: Al == null ? null : Al === qt ? qt : "" + Al,
      children: q,
      containerInfo: T,
      implementation: Y
    };
  }
  var Sl = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Rl(q, T) {
    if (q === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return jl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = E, jl.browser = function(q) {
    return { $$typeof: Mt, _reason: q };
  }, jl.createPortal = function(q, T) {
    var Y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(fl(299));
    return de(q, T, null, Y);
  }, jl.flushSync = function(q) {
    var T = Sl.T, Y = E.p;
    try {
      if (Sl.T = null, E.p = 2, q) return q();
    } finally {
      Sl.T = T, E.p = Y, E.d.f();
    }
  }, jl.preconnect = function(q, T) {
    typeof q == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, E.d.C(q, T));
  }, jl.prefetchDNS = function(q) {
    typeof q == "string" && E.d.D(q);
  }, jl.preinit = function(q, T) {
    if (typeof q == "string" && T && typeof T.as == "string") {
      var Y = T.as, Al = Rl(Y, T.crossOrigin), lt = typeof T.integrity == "string" ? T.integrity : void 0, Jl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      Y === "style" ? E.d.S(
        q,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: Al,
          integrity: lt,
          fetchPriority: Jl
        }
      ) : Y === "script" && E.d.X(q, {
        crossOrigin: Al,
        integrity: lt,
        fetchPriority: Jl,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, jl.preinitModule = function(q, T) {
    if (typeof q == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var Y = Rl(
            T.as,
            T.crossOrigin
          );
          E.d.M(q, {
            crossOrigin: Y,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && E.d.M(q);
  }, jl.preload = function(q, T) {
    if (typeof q == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var Y = T.as, Al = Rl(Y, T.crossOrigin);
      E.d.L(q, Y, {
        crossOrigin: Al,
        integrity: typeof T.integrity == "string" ? T.integrity : void 0,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0,
        type: typeof T.type == "string" ? T.type : void 0,
        fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
        referrerPolicy: typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
        imageSrcSet: typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
        imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
        media: typeof T.media == "string" ? T.media : void 0
      });
    }
  }, jl.preloadModule = function(q, T) {
    if (typeof q == "string")
      if (T) {
        var Y = Rl(T.as, T.crossOrigin);
        E.d.m(q, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: Y,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else E.d.m(q);
  }, jl.requestFormReset = function(q) {
    E.d.r(q);
  }, jl.unstable_batchedUpdates = function(q, T) {
    return q(T);
  }, jl.useFormState = function(q, T, Y) {
    return Sl.H.useFormState(q, T, Y);
  }, jl.useFormStatus = function() {
    return Sl.H.useHostTransitionStatus();
  }, jl.version = "19.3.1", jl;
}
var ey;
function c1() {
  if (ey) return Nm.exports;
  ey = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (fl) {
        console.error(fl);
      }
  }
  return N(), Nm.exports = n1(), Nm.exports;
}
var ay;
function f1() {
  if (ay) return an;
  ay = 1;
  var N = u1(), fl = _m(), R = c1();
  function E(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Pl(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Mt(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function qt(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function de(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Sl(l) {
    if (Mt(l) !== l)
      throw Error(E(188));
  }
  function Rl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Mt(l), t === null) throw Error(E(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return Sl(u), l;
          if (n === a) return Sl(u), t;
          n = n.sibling;
        }
        throw Error(E(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var c = !1, f = u.child; f; ) {
          if (f === e) {
            c = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            c = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!c) {
          for (f = n.child; f; ) {
            if (f === e) {
              c = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              c = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!c) throw Error(E(189));
        }
      }
      if (e.alternate !== a) throw Error(E(190));
    }
    if (e.tag !== 3) throw Error(E(188));
    return e.stateNode.current === e ? l : t;
  }
  function q(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = q(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function T(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && T(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function Y(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Al(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function lt(l) {
    var t = [null, null], e = Y(l);
    return e === null || Jl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Jl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Jl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function ol(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(E(559));
    }
  }
  var dt = null, tt = null;
  function Je(l, t, e) {
    return l === e ? !0 : l === t ? (dt = l, !0) : !1;
  }
  function Bt(l, t, e) {
    return l === e ? (tt = l, !1) : l === t ? (tt !== null && (dt = l), !0) : !1;
  }
  function Gt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function et(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var x = Object.assign, I = /* @__PURE__ */ Symbol.for("react.element"), Qt = /* @__PURE__ */ Symbol.for("react.transitional.element"), ht = /* @__PURE__ */ Symbol.for("react.portal"), gt = /* @__PURE__ */ Symbol.for("react.fragment"), at = /* @__PURE__ */ Symbol.for("react.strict_mode"), he = /* @__PURE__ */ Symbol.for("react.profiler"), we = /* @__PURE__ */ Symbol.for("react.consumer"), Ml = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.suspense_list"), il = /* @__PURE__ */ Symbol.for("react.memo"), tl = /* @__PURE__ */ Symbol.for("react.lazy"), Dt = /* @__PURE__ */ Symbol.for("react.activity"), It = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), We = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = C && l[C] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var $ = /* @__PURE__ */ Symbol.for("react.client.reference");
  function F(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === $ ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case gt:
        return "Fragment";
      case he:
        return "Profiler";
      case at:
        return "StrictMode";
      case B:
        return "Suspense";
      case G:
        return "SuspenseList";
      case Dt:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ht:
          return "Portal";
        case Ml:
          return l.displayName || "Context";
        case we:
          return (l._context.displayName || "Context") + ".Consumer";
        case _:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case il:
          return t = l.displayName || null, t !== null ? t : F(l.type) || "Memo";
        case tl:
          t = l._payload, l = l._init;
          try {
            return F(l(t));
          } catch {
          }
      }
    return null;
  }
  var P = Array.isArray, D = fl.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Q = R.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Pt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Gc = [], Ea = -1;
  function Xt(l) {
    return { current: l };
  }
  function pl(l) {
    0 > Ea || (l.current = Gc[Ea], Gc[Ea] = null, Ea--);
  }
  function vl(l, t) {
    Ea++, Gc[Ea] = l.current, l.current = t;
  }
  var jt = Xt(null), mu = Xt(null), ge = Xt(null), cn = Xt(null);
  function fn(l, t) {
    switch (vl(ge, t), vl(mu, l), vl(jt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? cs(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = cs(t), l = fs(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    pl(jt), vl(jt, l);
  }
  function Sa() {
    pl(jt), pl(mu), pl(ge);
  }
  function Qc(l) {
    var t = l.memoizedState;
    t !== null && (cu._currentValue = t.memoizedState, vl(cn, l)), t = jt.current;
    var e = fs(t, l.type);
    t !== e && (vl(mu, l), vl(jt, e));
  }
  function mn(l) {
    mu.current === l && (pl(jt), pl(mu)), cn.current === l && (pl(cn), cu._currentValue = Pt);
  }
  var Xc, Am;
  function Ee(l) {
    if (Xc === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Xc = t && t[1] || "", Am = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xc + l + Am;
  }
  var jc = !1;
  function Zc(l, t) {
    if (!l || jc) return "";
    jc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var b = function() {
                throw Error();
              };
              if (Object.defineProperty(b.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(b, []);
                } catch (O) {
                  var s = O;
                }
                Reflect.construct(l, [], b);
              } else {
                try {
                  b.call();
                } catch (O) {
                  s = O;
                }
                b = !1;
                try {
                  var h = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), b = !0, new l();
                } finally {
                  b && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                s = O;
              }
              (b = l()) && typeof b.catch == "function" && b.catch(function() {
              });
            }
          } catch (O) {
            if (O && s && typeof O.stack == "string")
              return [O.stack, s.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), c = n[0], f = n[1];
      if (c && f) {
        var i = c.split(`
`), r = f.split(`
`);
        for (u = a = 0; a < i.length && !i[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < r.length && !r[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === i.length || u === r.length)
          for (a = i.length - 1, u = r.length - 1; 1 <= a && 0 <= u && i[a] !== r[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (i[a] !== r[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || i[a] !== r[u]) {
                  var g = `
` + i[a].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      jc = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Ee(e) : "";
  }
  function ny(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ee(l.type);
      case 16:
        return Ee("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ee("Suspense Fallback") : Ee("Suspense");
      case 19:
        return Ee("SuspenseList");
      case 0:
      case 15:
        return Zc(l.type, !1);
      case 11:
        return Zc(l.type.render, !1);
      case 1:
        return Zc(l.type, !0);
      case 31:
        return Ee("Activity");
      case 30:
        return Ee("ViewTransition");
      default:
        return "";
    }
  }
  function Mm(l) {
    try {
      var t = "", e = null;
      do
        t += ny(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Vc = Object.prototype.hasOwnProperty, xc = N.unstable_scheduleCallback, Lc = N.unstable_cancelCallback, cy = N.unstable_shouldYield, fy = N.unstable_requestPaint, ut = N.unstable_now, iy = N.unstable_getCurrentPriorityLevel, Dm = N.unstable_ImmediatePriority, Um = N.unstable_UserBlockingPriority, on = N.unstable_NormalPriority, my = N.unstable_LowPriority, Cm = N.unstable_IdlePriority, oy = N.log, vy = N.unstable_setDisableYieldValue, ou = null, nt = null;
  function Se(l) {
    if (typeof oy == "function" && vy(l), nt && typeof nt.setStrictMode == "function")
      try {
        nt.setStrictMode(ou, l);
      } catch {
      }
  }
  var ct = Math.clz32 ? Math.clz32 : ry, sy = Math.log, yy = Math.LN2;
  function ry(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (sy(l) / yy | 0) | 0;
  }
  var vn = 256, sn = 262144, yn = 4194304;
  function $e(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function rn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = $e(a) : (c &= f, c !== 0 ? u = $e(c) : e || (e = f & ~l, e !== 0 && (u = $e(e))))) : (f = a & ~n, f !== 0 ? u = $e(f) : c !== 0 ? u = $e(c) : e || (e = a & ~l, e !== 0 && (u = $e(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function vu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Hm(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - ct(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function dy(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Rm() {
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function Kc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function su(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function hy(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, i = l.expirationTimes, r = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var g = 31 - ct(e), b = 1 << g;
      f[g] = 0, i[g] = -1;
      var s = r[g];
      if (s !== null)
        for (r[g] = null, g = 0; g < s.length; g++) {
          var h = s[g];
          h !== null && (h.lane &= -536870913);
        }
      e &= ~b;
    }
    a !== 0 && pm(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function pm(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - ct(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Ym(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - ct(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function qm(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Jc(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Jc(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function wc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Bm() {
    var l = Q.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ls(l.type));
  }
  function Gm(l, t) {
    var e = Q.p;
    try {
      return Q.p = l, t();
    } finally {
      Q.p = e;
    }
  }
  var le = Math.random().toString(36).slice(2), Yl = "__reactFiber$" + le, wl = "__reactProps$" + le, Ta = "__reactContainer$" + le, Qm = "__reactEvents$" + le, gy = "__reactListeners$" + le, Ey = "__reactHandles$" + le, Xm = "__reactResources$" + le, yu = "__reactMarker$" + le, dn = "__reactLoad$" + le;
  function hn(l) {
    delete l[Yl], delete l[wl], delete l[gy], delete l[Ey];
  }
  function Fe(l) {
    var t;
    if (t = l[Yl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Yl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Os(l); l !== null; ) {
            if (e = l[Yl]) return e;
            l = Os(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function ba(l) {
    if (l = l[Yl] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function ru(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(E(33));
  }
  function za(l) {
    var t = l[Xm];
    return t || (t = l[Xm] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Dl(l) {
    l[yu] = !0;
  }
  function jm(l) {
    l[dn] = void 0;
  }
  var Zm = /* @__PURE__ */ new Set(), Vm = {};
  function ke(l, t) {
    Na(l, t), Na(l + "Capture", t);
  }
  function Na(l, t) {
    for (Vm[l] = t, l = 0; l < t.length; l++)
      Zm.add(t[l]);
  }
  var Sy = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), xm = {}, Lm = {};
  function Ty(l) {
    return Vc.call(Lm, l) ? !0 : Vc.call(xm, l) ? !1 : Sy.test(l) ? Lm[l] = !0 : (xm[l] = !0, !1);
  }
  var k = !1;
  function Km() {
    var l = k;
    return k = !1, l;
  }
  function gn(l, t, e) {
    if (Ty(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function En(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function te(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function ft(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Jm(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function by(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(c) {
          e = "" + c, n.call(this, c);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Wc(l) {
    if (!l._valueTracker) {
      var t = Jm(l) ? "checked" : "value";
      l._valueTracker = by(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function wm(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Jm(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var zy = /[\n"\\]/g;
  function Et(l) {
    return l.replace(
      zy,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function $c(l, t, e, a, u, n, c, f) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ft(t)) : l.value !== "" + ft(t) && (l.value = "" + ft(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? Fc(l, ft(l.value)) : Fc(l, ft(t)) : e != null ? Fc(l, ft(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + ft(f) : l.removeAttribute("name");
  }
  function Wm(l, t, e, a, u, n, c, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Wc(l);
        return;
      }
      e = e != null ? "" + ft(e) : "", t = t != null ? "" + ft(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), Wc(l);
  }
  function Fc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Oa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + ft(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function $m(l, t, e) {
    if (t != null && (t = "" + ft(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + ft(e) : "";
  }
  function Fm(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(E(92));
        if (P(a)) {
          if (1 < a.length) throw Error(E(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = ft(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Wc(l);
  }
  function _a(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Ny = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function km(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Ny.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function Im(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(E(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", k = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (km(l, u, a), k = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && km(l, n, t[n]);
  }
  function kc(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Oy = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), _y = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sn(l) {
    return _y.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Zt() {
  }
  var Ic = null;
  function Pc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Aa = null, Ma = null;
  function Pm(l) {
    var t = ba(l);
    if (t && (l = t.stateNode)) {
      var e = l[wl] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if ($c(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Et(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[wl] || null;
                if (!u) throw Error(E(90));
                $c(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && wm(a);
          }
          break l;
        case "textarea":
          $m(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Oa(l, !!e.multiple, t, !1);
      }
    }
  }
  var lf = !1;
  function l0(l, t, e) {
    if (lf) return l(t, e);
    lf = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (lf = !1, (Aa !== null || Ma !== null) && (Sc(), Aa && (t = Aa, l = Ma, Ma = Aa = null, Pm(t), l)))
        for (t = 0; t < l.length; t++) Pm(l[t]);
    }
  }
  function du(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[wl] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        E(231, t, typeof e)
      );
    return e;
  }
  var ee = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tf = !1;
  if (ee)
    try {
      var hu = {};
      Object.defineProperty(hu, "passive", {
        get: function() {
          tf = !0;
        }
      }), window.addEventListener("test", hu, hu), window.removeEventListener("test", hu, hu);
    } catch {
      tf = !1;
    }
  var Te = null, ef = null, Tn = null;
  function t0() {
    if (Tn) return Tn;
    var l, t = ef, e = t.length, a, u = "value" in Te ? Te.value : Te.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return Tn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function bn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function zn() {
    return !0;
  }
  function e0() {
    return !1;
  }
  function Vl(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? zn : e0, this.isPropagationStopped = e0, this;
    }
    return x(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = zn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = zn);
      },
      persist: function() {
      },
      isPersistent: zn
    }), t;
  }
  var be = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = Vl(be), gu = x({}, be, { view: 0, detail: 0 }), Ay = Vl(gu), af, uf, Eu, On = x({}, gu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: cf,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Eu && (Eu && l.type === "mousemove" ? (af = l.screenX - Eu.screenX, uf = l.screenY - Eu.screenY) : uf = af = 0, Eu = l), af);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : uf;
    }
  }), a0 = Vl(On), My = x({}, On, { dataTransfer: 0 }), Dy = Vl(My), Uy = x({}, gu, { relatedTarget: 0 }), nf = Vl(Uy), Cy = x({}, be, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hy = Vl(Cy), Ry = x({}, be, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), py = Vl(Ry), Yy = x({}, be, { data: 0 }), u0 = Vl(Yy), qy = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, By = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Gy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Qy(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Gy[l]) ? !!t[l] : !1;
  }
  function cf() {
    return Qy;
  }
  var Xy = x({}, gu, {
    key: function(l) {
      if (l.key) {
        var t = qy[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = bn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? By[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: cf,
    charCode: function(l) {
      return l.type === "keypress" ? bn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? bn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), jy = Vl(Xy), Zy = x({}, On, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), n0 = Vl(Zy), Vy = x({}, be, { submitter: 0 }), xy = Vl(Vy), Ly = x({}, gu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cf
  }), Ky = Vl(Ly), Jy = x({}, be, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wy = Vl(Jy), Wy = x({}, On, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $y = Vl(Wy), Fy = x({}, be, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ky = Vl(Fy), Iy = [9, 13, 27, 32], ff = ee && "CompositionEvent" in window, Su = null;
  ee && "documentMode" in document && (Su = document.documentMode);
  var Py = ee && "TextEvent" in window && !Su, c0 = ee && (!ff || Su && 8 < Su && 11 >= Su), f0 = " ", i0 = !1;
  function m0(l, t) {
    switch (l) {
      case "keyup":
        return Iy.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function o0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Da = !1;
  function lr(l, t) {
    switch (l) {
      case "compositionend":
        return o0(t);
      case "keypress":
        return t.which !== 32 ? null : (i0 = !0, f0);
      case "textInput":
        return l = t.data, l === f0 && i0 ? null : l;
      default:
        return null;
    }
  }
  function tr(l, t) {
    if (Da)
      return l === "compositionend" || !ff && m0(l, t) ? (l = t0(), Tn = ef = Te = null, Da = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return c0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var er = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function v0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!er[l.type] : t === "textarea";
  }
  function s0(l, t, e, a) {
    Aa ? Ma ? Ma.push(a) : Ma = [a] : Aa = a, t = _c(t, "onChange"), 0 < t.length && (e = new Nn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Tu = null, bu = null;
  function ar(l) {
    ls(l, 0);
  }
  function _n(l) {
    var t = ru(l);
    if (wm(t)) return l;
  }
  function y0(l, t) {
    if (l === "change") return t;
  }
  var r0 = !1;
  if (ee) {
    var mf;
    if (ee) {
      var of = "oninput" in document;
      if (!of) {
        var d0 = document.createElement("div");
        d0.setAttribute("oninput", "return;"), of = typeof d0.oninput == "function";
      }
      mf = of;
    } else mf = !1;
    r0 = mf && (!document.documentMode || 9 < document.documentMode);
  }
  function h0() {
    Tu && (Tu.detachEvent("onpropertychange", g0), bu = Tu = null);
  }
  function g0(l) {
    if (l.propertyName === "value" && _n(bu)) {
      var t = [];
      s0(
        t,
        bu,
        l,
        Pc(l)
      ), l0(ar, t);
    }
  }
  function ur(l, t, e) {
    l === "focusin" ? (h0(), Tu = t, bu = e, Tu.attachEvent("onpropertychange", g0)) : l === "focusout" && h0();
  }
  function nr(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return _n(bu);
  }
  function cr(l, t) {
    if (l === "click") return _n(t);
  }
  function fr(l, t) {
    if (l === "input" || l === "change")
      return _n(t);
  }
  function ir(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var it = typeof Object.is == "function" ? Object.is : ir;
  function zu(l, t) {
    if (it(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Vc.call(t, u) || !it(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function vf(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function E0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function S0(l, t) {
    var e = E0(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = E0(e);
    }
  }
  function T0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? T0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function b0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = vf(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = vf(l.document);
    }
    return t;
  }
  function sf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var mr = ee && "documentMode" in document && 11 >= document.documentMode, Ua = null, yf = null, Nu = null, rf = !1;
  function z0(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    rf || Ua == null || Ua !== vf(a) || (a = Ua, "selectionStart" in a && sf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Nu && zu(Nu, a) || (Nu = a, a = _c(yf, "onSelect"), 0 < a.length && (t = new Nn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ua)));
  }
  function Ie(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ca = {
    animationend: Ie("Animation", "AnimationEnd"),
    animationiteration: Ie("Animation", "AnimationIteration"),
    animationstart: Ie("Animation", "AnimationStart"),
    transitionrun: Ie("Transition", "TransitionRun"),
    transitionstart: Ie("Transition", "TransitionStart"),
    transitioncancel: Ie("Transition", "TransitionCancel"),
    transitionend: Ie("Transition", "TransitionEnd")
  }, df = {}, N0 = {};
  ee && (N0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ca.animationend.animation, delete Ca.animationiteration.animation, delete Ca.animationstart.animation), "TransitionEvent" in window || delete Ca.transitionend.transition);
  function Pe(l) {
    if (df[l]) return df[l];
    if (!Ca[l]) return l;
    var t = Ca[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in N0)
        return df[l] = t[e];
    return l;
  }
  var O0 = Pe("animationend"), _0 = Pe("animationiteration"), A0 = Pe("animationstart"), or = Pe("transitionrun"), vr = Pe("transitionstart"), sr = Pe("transitioncancel"), M0 = Pe("transitionend"), D0 = /* @__PURE__ */ new Map(), hf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hf.push("scrollEnd");
  function Ut(l, t) {
    D0.set(l, t), ke(t, [l]);
  }
  var yr = 0;
  function ae(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = pt.identifierPrefix;
    var e = yr++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function U0(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Fa;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function ue(l, t) {
    return l = U0(l), t = U0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var An = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, St = [], Ha = 0, gf = 0;
  function Mn() {
    for (var l = Ha, t = gf = Ha = 0; t < l; ) {
      var e = St[t];
      St[t++] = null;
      var a = St[t];
      St[t++] = null;
      var u = St[t];
      St[t++] = null;
      var n = St[t];
      if (St[t++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && C0(e, u, n);
    }
  }
  function Dn(l, t, e, a) {
    St[Ha++] = l, St[Ha++] = t, St[Ha++] = e, St[Ha++] = a, gf |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ef(l, t, e, a) {
    return Dn(l, t, e, a), Un(l);
  }
  function la(l, t) {
    return Dn(l, null, null, t), Un(l);
  }
  function C0(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - ct(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Un(l) {
    if (50 < Ku)
      throw Ku = 0, Ec = null, Error(E(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ra = {};
  function rr(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Wl(l, t, e, a) {
    return new rr(l, t, e, a);
  }
  function Sf(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function ne(l, t) {
    var e = l.alternate;
    return e === null ? (e = Wl(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function H0(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Cn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") Sf(a) && (c = 1);
    else if (typeof a == "string")
      c = Vd(
        l,
        e,
        jt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Dt:
          return l = Wl(31, e, t, u), l.elementType = Dt, l.lanes = n, l;
        case gt:
          return ta(e.children, u, n, t);
        case at:
          c = 8, u |= 24;
          break;
        case he:
          return l = Wl(12, e, t, u | 2), l.elementType = he, l.lanes = n, l;
        case B:
          return l = Wl(13, e, t, u), l.elementType = B, l.lanes = n, l;
        case G:
          return l = Wl(19, e, t, u), l.elementType = G, l.lanes = n, l;
        case It:
        case v:
          return l = u | 32, l = Wl(30, e, t, l), l.elementType = v, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ml:
                c = 10;
                break l;
              case we:
                c = 9;
                break l;
              case _:
                c = 11;
                break l;
              case il:
                c = 14;
                break l;
              case tl:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            E(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = Wl(c, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ta(l, t, e, a) {
    return l = Wl(7, l, a, t), l.lanes = e, l;
  }
  function Tf(l, t, e) {
    return l = Wl(6, l, null, t), l.lanes = e, l;
  }
  function R0(l) {
    var t = Wl(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function bf(l, t, e) {
    return t = Wl(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var p0 = /* @__PURE__ */ new WeakMap();
  function Tt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = p0.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Mm(t)
      }, p0.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Mm(t)
    };
  }
  var pa = [], Ya = 0, Hn = null, Ou = 0, bt = [], zt = 0, ze = null, Vt = 1, xt = "";
  function ce(l, t) {
    pa[Ya++] = Ou, pa[Ya++] = Hn, Hn = l, Ou = t;
  }
  function Y0(l, t, e) {
    bt[zt++] = Vt, bt[zt++] = xt, bt[zt++] = ze, ze = l;
    var a = Vt;
    l = xt;
    var u = 32 - ct(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - ct(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Vt = 1 << 32 - ct(t) + u | e << u | a, xt = n + l;
    } else
      Vt = 1 << n | e << u | a, xt = l;
  }
  function Rn(l) {
    l.return !== null && (ce(l, 1), Y0(l, 1, 0));
  }
  function zf(l) {
    for (; l === Hn; )
      Hn = pa[--Ya], pa[Ya] = null, Ou = pa[--Ya], pa[Ya] = null;
    for (; l === ze; )
      ze = bt[--zt], bt[zt] = null, xt = bt[--zt], bt[zt] = null, Vt = bt[--zt], bt[zt] = null;
  }
  function q0(l, t) {
    bt[zt++] = Vt, bt[zt++] = xt, bt[zt++] = ze, Vt = t.id, xt = t.overflow, ze = l;
  }
  var Ul = null, sl = null, V = !1, Ne = null, Nt = !1, Nf = Error(E(519));
  function Oe(l) {
    var t = Error(
      E(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw _u(Tt(t, l)), Nf;
  }
  function B0(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Yl] = l, t[wl] = a, e) {
      case "dialog":
        K("cancel", t), K("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        K("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < wu.length; e++)
          K(wu[e], t);
        break;
      case "source":
        K("error", t);
        break;
      case "img":
      case "image":
      case "link":
        K("error", t), K("load", t);
        break;
      case "details":
        K("toggle", t);
        break;
      case "input":
        K("invalid", t), Wm(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        K("invalid", t);
        break;
      case "textarea":
        K("invalid", t), Fm(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || us(t.textContent, e) ? (a.popover != null && (K("beforetoggle", t), K("toggle", t)), a.onScroll != null && K("scroll", t), a.onScrollEnd != null && K("scrollend", t), a.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || Oe(l, !0);
  }
  function pn(l) {
    for (Ul = l.return; Ul; )
      switch (Ul.tag) {
        case 5:
        case 31:
        case 13:
          Nt = !1;
          return;
        case 27:
        case 3:
          Nt = !0;
          return;
        default:
          Ul = Ul.return;
      }
  }
  function qa(l) {
    if (l !== Ul) return !1;
    if (!V) return pn(l), V = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || Pi(l.type, l.memoizedProps)), e = !e), e && sl && Oe(l), pn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(E(317));
      sl = Ns(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(E(317));
      sl = Ns(l);
    } else
      t === 27 ? (t = sl, je(l.type) ? (l = im, im = null, sl = l) : sl = t) : sl = Ul ? _t(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    sl = Ul = null, V = !1;
  }
  function Of() {
    var l = Ne;
    return l !== null && (kl === null ? kl = l : kl.push.apply(
      kl,
      l
    ), Ne = null), l;
  }
  function _u(l) {
    Ne === null ? Ne = [l] : Ne.push(l);
  }
  var _f = Xt(null), aa = null, fe = null;
  function _e(l, t, e) {
    vl(_f, t._currentValue), t._currentValue = e;
  }
  function ie(l) {
    l._currentValue = _f.current, pl(_f);
  }
  function Yn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Af(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var i = 0; i < t.length; i++)
            if (f.context === t[i]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Yn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(E(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Yn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Yn(
          u.return,
          e,
          l
        ), c = u.child, c = c !== null ? c.sibling : null) : c = u.child;
      if (c !== null) c.return = u;
      else
        for (c = u; c !== null; ) {
          if (c === l) {
            c = null;
            break;
          }
          if (u = c.sibling, u !== null) {
            u.return = c.return, c = u;
            break;
          }
          c = c.return;
        }
      u = c;
    }
  }
  function ua(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(E(387));
        if (c = c.memoizedProps, c !== null) {
          var f = u.type;
          it(u.pendingProps.value, c.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === cn.current) {
        if (c = u.alternate, c === null) throw Error(E(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(cu) : l = [cu]);
      }
      u = u.return;
    }
    return l !== null && Af(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!it(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function na(l) {
    aa = l, fe = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function ql(l) {
    return G0(aa, l);
  }
  function Bn(l, t) {
    return aa === null && na(l), G0(l, t);
  }
  function G0(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, fe === null) {
      if (l === null) throw Error(E(308));
      fe = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else fe = fe.next = t;
    return e;
  }
  var dr = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, hr = N.unstable_scheduleCallback, gr = N.unstable_NormalPriority, Tl = {
    $$typeof: Ml,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Mf() {
    return {
      controller: new dr(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Au(l) {
    l.refCount--, l.refCount === 0 && hr(gr, function() {
      l.controller.abort();
    });
  }
  function Q0(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Mu = null;
  function Er(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Du = null, Df = 0, ca = 0, Ba = null;
  function Sr(l, t) {
    if (Du === null) {
      var e = Du = [];
      Df = 0, ca = Li(), Ba = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Df++, t.then(X0, X0), t;
  }
  function X0() {
    if (--Df === 0 && (Mu = null, Du !== null)) {
      Ba !== null && (Ba.status = "fulfilled");
      var l = Du;
      Du = null, ca = 0, Ba = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Tr(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var j0 = D.S;
  D.S = function(l, t) {
    if (pv = ut(), typeof t == "object" && t !== null && typeof t.then == "function" && Sr(l, t), Mu !== null)
      for (var e = lu; e !== null; )
        Q0(e, Mu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = lu; a !== null; )
        Q0(a, e), a = a.next;
      if (ca !== 0) {
        a = Mu, a === null && (a = Mu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    j0 !== null && j0(l, t);
  };
  var fa = Xt(null);
  function Uf() {
    var l = fa.current;
    return l !== null ? l : ml.pooledCache;
  }
  function Gn(l, t) {
    t === null ? vl(fa, fa.current) : vl(fa, t.pool);
  }
  function Z0() {
    var l = Uf();
    return l === null ? null : { parent: Tl._currentValue, pool: l };
  }
  var Ga = Error(E(460)), Cf = Error(E(474)), Qn = Error(E(542)), Xn = { then: function() {
  } };
  function V0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function x0(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Zt, Zt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, K0(l), l === void 0 && !("reason" in t) ? Error(E(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Zt, Zt);
        else {
          if (l = ml, l !== null && 100 < l.shellSuspendCounter)
            throw Error(E(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, K0(l), l;
        }
        throw ma = t, Ga;
    }
  }
  function ia(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ma = e, Ga) : e;
    }
  }
  var ma = null;
  function L0() {
    if (ma === null) throw Error(E(459));
    var l = ma;
    return ma = null, l;
  }
  function K0(l) {
    if (l === Ga || l === Qn)
      throw Error(E(483));
  }
  var Qa = null, Uu = 0;
  function jn(l) {
    var t = Uu;
    return Uu += 1, Qa === null && (Qa = []), x0(Qa, l, t);
  }
  function Ae(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Zn(l, t) {
    throw t.$$typeof === I ? Error(E(525)) : (l = Object.prototype.toString.call(t), Error(
      E(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function J0(l) {
    function t(y, o) {
      if (l) {
        var d = y.deletions;
        d === null ? (y.deletions = [o], y.flags |= 16) : d.push(o);
      }
    }
    function e(y, o) {
      if (!l) return null;
      for (; o !== null; )
        t(y, o), o = o.sibling;
      return null;
    }
    function a(y) {
      for (var o = /* @__PURE__ */ new Map(); y !== null; )
        y.key === null ? o.set(y.index, y) : o.set(y.key, y), y = y.sibling;
      return o;
    }
    function u(y, o) {
      return y = ne(y, o), y.index = 0, y.sibling = null, y;
    }
    function n(y, o, d) {
      return y.index = d, l ? (d = y.alternate, d !== null ? (d = d.index, d < o ? (y.flags |= 2, o) : d) : (y.flags |= 134217730, o)) : (y.flags |= 1048576, o);
    }
    function c(y) {
      return l && y.alternate === null && (y.flags |= 134217730), y;
    }
    function f(y, o, d, S) {
      return o === null || o.tag !== 6 ? (o = Tf(d, y.mode, S), o.return = y, o) : (o = u(o, d), o.return = y, o);
    }
    function i(y, o, d, S) {
      var A = d.type;
      return A === gt ? (y = g(
        y,
        o,
        d.props.children,
        S,
        d.key
      ), Ae(y, d), y) : o !== null && (o.elementType === A || typeof A == "object" && A !== null && A.$$typeof === tl && ia(A) === o.type) ? (o = u(o, d.props), Ae(o, d), o.return = y, o) : (o = Cn(
        d.type,
        d.key,
        d.props,
        null,
        y.mode,
        S
      ), Ae(o, d), o.return = y, o);
    }
    function r(y, o, d, S) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== d.containerInfo || o.stateNode.implementation !== d.implementation ? (o = bf(d, y.mode, S), o.return = y, o) : (o = u(o, d.children || []), o.return = y, o);
    }
    function g(y, o, d, S, A) {
      return o === null || o.tag !== 7 ? (o = ta(
        d,
        y.mode,
        S,
        A
      ), o.return = y, o) : (o = u(o, d), o.return = y, o);
    }
    function b(y, o, d) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Tf(
          "" + o,
          y.mode,
          d
        ), o.return = y, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Qt:
            return d = Cn(
              o.type,
              o.key,
              o.props,
              null,
              y.mode,
              d
            ), Ae(d, o), d.return = y, d;
          case ht:
            return o = bf(
              o,
              y.mode,
              d
            ), o.return = y, o;
          case tl:
            return o = ia(o), b(y, o, d);
        }
        if (P(o) || H(o))
          return o = ta(
            o,
            y.mode,
            d,
            null
          ), o.return = y, o;
        if (typeof o.then == "function")
          return b(y, jn(o), d);
        if (o.$$typeof === Ml)
          return b(
            y,
            Bn(y, o),
            d
          );
        Zn(y, o);
      }
      return null;
    }
    function s(y, o, d, S) {
      var A = o !== null ? o.key : null;
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return A !== null ? null : f(y, o, "" + d, S);
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Qt:
            return d.key === A ? i(y, o, d, S) : null;
          case ht:
            return d.key === A ? r(y, o, d, S) : null;
          case tl:
            return d = ia(d), s(y, o, d, S);
        }
        if (P(d) || H(d))
          return A !== null ? null : g(y, o, d, S, null);
        if (typeof d.then == "function")
          return s(
            y,
            o,
            jn(d),
            S
          );
        if (d.$$typeof === Ml)
          return s(
            y,
            o,
            Bn(y, d),
            S
          );
        Zn(y, d);
      }
      return null;
    }
    function h(y, o, d, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return y = y.get(d) || null, f(o, y, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Qt:
            return y = y.get(
              S.key === null ? d : S.key
            ) || null, i(o, y, S, A);
          case ht:
            return y = y.get(
              S.key === null ? d : S.key
            ) || null, r(o, y, S, A);
          case tl:
            return S = ia(S), h(
              y,
              o,
              d,
              S,
              A
            );
        }
        if (P(S) || H(S))
          return y = y.get(d) || null, g(o, y, S, A, null);
        if (typeof S.then == "function")
          return h(
            y,
            o,
            d,
            jn(S),
            A
          );
        if (S.$$typeof === Ml)
          return h(
            y,
            o,
            d,
            Bn(o, S),
            A
          );
        Zn(o, S);
      }
      return null;
    }
    function O(y, o, d, S) {
      for (var A = null, w = null, U = o, p = o = 0, Nl = null; U !== null && p < d.length; p++) {
        U.index > p ? (Nl = U, U = null) : Nl = U.sibling;
        var W = s(
          y,
          U,
          d[p],
          S
        );
        if (W === null) {
          U === null && (U = Nl);
          break;
        }
        l && U && W.alternate === null && t(y, U), o = n(W, o, p), w === null ? A = W : w.sibling = W, w = W, U = Nl;
      }
      if (p === d.length)
        return e(y, U), V && ce(y, p), A;
      if (U === null) {
        for (; p < d.length; p++)
          U = b(y, d[p], S), U !== null && (o = n(
            U,
            o,
            p
          ), w === null ? A = U : w.sibling = U, w = U);
        return V && ce(y, p), A;
      }
      for (U = a(U); p < d.length; p++)
        Nl = h(
          U,
          y,
          p,
          d[p],
          S
        ), Nl !== null && (l && (W = Nl.alternate, W !== null && U.delete(W.key === null ? p : W.key)), o = n(
          Nl,
          o,
          p
        ), w === null ? A = Nl : w.sibling = Nl, w = Nl);
      return l && U.forEach(function(Ke) {
        return t(y, Ke);
      }), V && ce(y, p), A;
    }
    function M(y, o, d, S) {
      if (d == null) throw Error(E(151));
      for (var A = null, w = null, U = o, p = o = 0, Nl = null, W = d.next(); U !== null && !W.done; p++, W = d.next()) {
        U.index > p ? (Nl = U, U = null) : Nl = U.sibling;
        var Ke = s(y, U, W.value, S);
        if (Ke === null) {
          U === null && (U = Nl);
          break;
        }
        l && U && Ke.alternate === null && t(y, U), o = n(Ke, o, p), w === null ? A = Ke : w.sibling = Ke, w = Ke, U = Nl;
      }
      if (W.done)
        return e(y, U), V && ce(y, p), A;
      if (U === null) {
        for (; !W.done; p++, W = d.next())
          W = b(y, W.value, S), W !== null && (o = n(W, o, p), w === null ? A = W : w.sibling = W, w = W);
        return V && ce(y, p), A;
      }
      for (U = a(U); !W.done; p++, W = d.next())
        W = h(U, y, p, W.value, S), W !== null && (l && (Nl = W.alternate, Nl !== null && U.delete(
          Nl.key === null ? p : Nl.key
        )), o = n(W, o, p), w === null ? A = W : w.sibling = W, w = W);
      return l && U.forEach(function(l1) {
        return t(y, l1);
      }), V && ce(y, p), A;
    }
    function Z(y, o, d, S) {
      if (typeof d == "object" && d !== null && d.type === gt && d.key === null && d.props.ref === void 0 && (d = d.props.children), typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Qt:
            l: {
              for (var A = d.key; o !== null; ) {
                if (o.key === A) {
                  if (A = d.type, A === gt) {
                    if (o.tag === 7) {
                      e(
                        y,
                        o.sibling
                      ), S = u(
                        o,
                        d.props.children
                      ), Ae(S, d), S.return = y, y = S;
                      break l;
                    }
                  } else if (o.elementType === A || typeof A == "object" && A !== null && A.$$typeof === tl && ia(A) === o.type) {
                    e(
                      y,
                      o.sibling
                    ), S = u(o, d.props), Ae(S, d), S.return = y, y = S;
                    break l;
                  }
                  e(y, o);
                  break;
                } else t(y, o);
                o = o.sibling;
              }
              d.type === gt ? (S = ta(
                d.props.children,
                y.mode,
                S,
                d.key
              ), Ae(S, d), S.return = y, y = S) : (S = Cn(
                d.type,
                d.key,
                d.props,
                null,
                y.mode,
                S
              ), Ae(S, d), S.return = y, y = S);
            }
            return c(y);
          case ht:
            l: {
              for (A = d.key; o !== null; ) {
                if (o.key === A)
                  if (o.tag === 4 && o.stateNode.containerInfo === d.containerInfo && o.stateNode.implementation === d.implementation) {
                    e(
                      y,
                      o.sibling
                    ), S = u(o, d.children || []), S.return = y, y = S;
                    break l;
                  } else {
                    e(y, o);
                    break;
                  }
                else t(y, o);
                o = o.sibling;
              }
              S = bf(d, y.mode, S), S.return = y, y = S;
            }
            return c(y);
          case tl:
            return d = ia(d), Z(
              y,
              o,
              d,
              S
            );
        }
        if (P(d))
          return O(
            y,
            o,
            d,
            S
          );
        if (H(d)) {
          if (A = H(d), typeof A != "function") throw Error(E(150));
          return d = A.call(d), M(
            y,
            o,
            d,
            S
          );
        }
        if (typeof d.then == "function")
          return Z(
            y,
            o,
            jn(d),
            S
          );
        if (d.$$typeof === Ml)
          return Z(
            y,
            o,
            Bn(y, d),
            S
          );
        Zn(y, d);
      }
      return typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint" ? (d = "" + d, o !== null && o.tag === 6 ? (e(y, o.sibling), S = u(o, d), S.return = y, y = S) : (e(y, o), S = Tf(d, y.mode, S), S.return = y, y = S), c(y)) : e(y, o);
    }
    return function(y, o, d, S) {
      try {
        Uu = 0;
        var A = Z(
          y,
          o,
          d,
          S
        );
        return Qa = null, A;
      } catch (U) {
        if (U === Ga || U === Qn) throw U;
        var w = Wl(29, U, null, y.mode);
        return w.lanes = S, w.return = y, w;
      }
    };
  }
  var oa = J0(!0), w0 = J0(!1), Me = !1;
  function Hf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rf(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function De(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ue(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ll & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Un(l), C0(l, null, e), t;
    }
    return Dn(l, a, t, e), Un(l);
  }
  function Cu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Ym(l, e);
    }
  }
  function pf(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = c : n = n.next = c, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Yf = !1;
  function Hu() {
    if (Yf) {
      var l = Ba;
      if (l !== null) throw l;
    }
  }
  function Ru(l, t, e, a) {
    Yf = !1;
    var u = l.updateQueue;
    Me = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var i = f, r = i.next;
      i.next = null, c === null ? n = r : c.next = r, c = i;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, f = g.lastBaseUpdate, f !== c && (f === null ? g.firstBaseUpdate = r : f.next = r, g.lastBaseUpdate = i));
    }
    if (n !== null) {
      var b = u.baseState;
      c = 0, g = r = i = null, f = n;
      do {
        var s = f.lane & -536870913, h = s !== f.lane;
        if (h ? (J & s) === s : (a & s) === s) {
          s !== 0 && s === ca && (Yf = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, M = f;
            s = t;
            var Z = e;
            switch (M.tag) {
              case 1:
                if (O = M.payload, typeof O == "function") {
                  b = O.call(Z, b, s);
                  break l;
                }
                b = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = M.payload, s = typeof O == "function" ? O.call(Z, b, s) : O, s == null) break l;
                b = x({}, b, s);
                break l;
              case 2:
                Me = !0;
            }
          }
          s = f.callback, s !== null && (l.flags |= 64, h && (l.flags |= 8192), h = u.callbacks, h === null ? u.callbacks = [s] : h.push(s));
        } else
          h = {
            lane: s,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, g === null ? (r = g = h, i = b) : g = g.next = h, c |= s;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          h = f, f = h.next, h.next = null, u.lastBaseUpdate = h, u.shared.pending = null;
        }
      } while (!0);
      g === null && (i = b), u.baseState = i, u.firstBaseUpdate = r, u.lastBaseUpdate = g, n === null && (u.shared.lanes = 0), Be |= c, l.lanes = c, l.memoizedState = b;
    }
  }
  function W0(l, t) {
    if (typeof l != "function")
      throw Error(E(191, l));
    l.call(t);
  }
  function $0(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        W0(e[l], t);
  }
  var Ce = Xt(null), Vn = Xt(0);
  function F0(l, t) {
    l = ye, vl(Vn, l), vl(Ce, t), ye = l | t.baseLanes;
  }
  function qf() {
    vl(Vn, ye), vl(Ce, Ce.current);
  }
  function Bf() {
    ye = Vn.current, pl(Ce), pl(Vn);
  }
  var Bl = Xt(null), Zl = null;
  function He(l) {
    var t = l.alternate;
    vl(Gl, Gl.current & 1), vl(Bl, l), Zl === null && (t === null || Ce.current !== null || t.memoizedState !== null) && (Zl = l);
  }
  function Gf(l) {
    vl(Gl, Gl.current), vl(Bl, l), Zl === null && (Zl = l);
  }
  function k0(l) {
    l.tag === 22 ? (vl(Gl, Gl.current), vl(Bl, l), Zl === null && (Zl = l)) : Re();
  }
  function Re() {
    vl(Gl, Gl.current), vl(Bl, Bl.current);
  }
  function mt(l) {
    pl(Bl), Zl === l && (Zl = null), pl(Gl);
  }
  var Gl = Xt(0);
  function pu(l, t) {
    vl(Bl, Bl.current), vl(Gl, t);
  }
  function Qf(l) {
    pl(Gl), pl(Bl), Zl === l && (Zl = null);
  }
  function xn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || cm(e) || fm(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var me = 0, j = null, cl = null, bl = null, Ln = !1, Xa = !1, va = !1, Kn = 0, Yu = 0, ja = null, br = 0;
  function hl() {
    throw Error(E(321));
  }
  function Xf(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!it(l[e], t[e])) return !1;
    return !0;
  }
  function jf(l, t, e, a, u, n) {
    return me = n, j = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = l === null || l.memoizedState === null ? qo : Bo, va = !1, n = e(a, u), va = !1, Xa && (n = P0(
      t,
      e,
      a,
      u
    )), I0(l), n;
  }
  function I0(l) {
    D.H = In;
    var t = cl !== null && cl.next !== null;
    if (me = 0, bl = cl = j = null, Ln = !1, Yu = 0, ja = null, t) throw Error(E(300));
    l === null || zl || (l = l.dependencies, l !== null && qn(l) && (zl = !0));
  }
  function P0(l, t, e, a) {
    j = l;
    var u = 0;
    do {
      if (Xa && (ja = null), Yu = 0, Xa = !1, 25 <= u) throw Error(E(301));
      if (u += 1, bl = cl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      D.H = Ur, n = t(e, a);
    } while (Xa);
    return n;
  }
  function zr() {
    var l = D.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qu(t) : t, l = l.useState()[0], (cl !== null ? cl.memoizedState : null) !== l && (j.flags |= 1024), t;
  }
  function Zf() {
    var l = Kn !== 0;
    return Kn = 0, l;
  }
  function Vf(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function xf(l) {
    if (Ln) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Ln = !1;
    }
    me = 0, bl = cl = j = null, Xa = !1, Yu = Kn = 0, ja = null;
  }
  function xl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return bl === null ? j.memoizedState = bl = l : bl = bl.next = l, bl;
  }
  function El() {
    if (cl === null) {
      var l = j.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = cl.next;
    var t = bl === null ? j.memoizedState : bl.next;
    if (t !== null)
      bl = t, cl = l;
    else {
      if (l === null)
        throw j.alternate === null ? Error(E(467)) : Error(E(310));
      cl = l, l = {
        memoizedState: cl.memoizedState,
        baseState: cl.baseState,
        baseQueue: cl.baseQueue,
        queue: cl.queue,
        next: null
      }, bl === null ? j.memoizedState = bl = l : bl = bl.next = l;
    }
    return bl;
  }
  function Jn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qu(l) {
    var t = Yu;
    return Yu += 1, ja === null && (ja = []), l = x0(ja, l, t), t = j, (bl === null ? t.memoizedState : bl.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? qo : Bo), l;
  }
  function wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qu(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Ml) return ql(l);
    }
    throw Error(E(438, String(l)));
  }
  function Lf(l) {
    var t = null, e = j.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = j.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Jn(), j.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = We;
    return t.index++, e;
  }
  function oe(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Wn(l) {
    var t = El();
    return Kf(t, cl, l);
  }
  function Kf(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(E(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var c = u.next;
        u.next = n.next, n.next = c;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var f = c = null, i = null, r = t, g = !1;
      do {
        var b = r.lane & -536870913;
        if (b !== r.lane ? (J & b) === b : (me & b) === b) {
          var s = r.revertLane;
          if (s === 0)
            i !== null && (i = i.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }), b === ca && (g = !0);
          else if ((me & s) === s) {
            r = r.next, s === ca && (g = !0);
            continue;
          } else
            b = {
              lane: 0,
              revertLane: r.revertLane,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = b, c = n) : i = i.next = b, j.lanes |= s, Be |= s;
          b = r.action, va && e(n, b), n = r.hasEagerState ? r.eagerState : e(n, b);
        } else
          s = {
            lane: b,
            revertLane: r.revertLane,
            gesture: r.gesture,
            action: r.action,
            hasEagerState: r.hasEagerState,
            eagerState: r.eagerState,
            next: null
          }, i === null ? (f = i = s, c = n) : i = i.next = s, j.lanes |= b, Be |= b;
        r = r.next;
      } while (r !== null && r !== t);
      if (i === null ? c = n : i.next = f, !it(n, l.memoizedState) && (zl = !0, g && (e = Ba, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = i, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Jf(l) {
    var t = El(), e = t.queue;
    if (e === null) throw Error(E(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = l(n, c.action), c = c.next;
      while (c !== u);
      it(n, t.memoizedState) || (zl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function lo(l, t, e) {
    var a = j, u = El(), n = V;
    if (n) {
      if (e === void 0) throw Error(E(407));
      e = e();
    } else e = t();
    var c = !it(
      (cl || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, zl = !0), u = u.queue, $f(ao.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || bl !== null && (bl.memoizedState.tag & 1) !== 0, Za(
      l ? 9 : 8,
      { destroy: void 0 },
      eo.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, ml === null) throw Error(E(349));
      n || (me & 127) !== 0 || to(a, t, e);
    }
    return e;
  }
  function to(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = j.updateQueue, t === null ? (t = Jn(), j.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function eo(l, t, e, a) {
    t.value = e, t.getSnapshot = a, uo(t) && no(l);
  }
  function ao(l, t, e) {
    return e(function() {
      uo(t) && no(l);
    });
  }
  function uo(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !it(l, e);
    } catch {
      return !0;
    }
  }
  function no(l) {
    var t = la(l, 2);
    t !== null && Il(t, l, 2);
  }
  function wf(l) {
    var t = xl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), va) {
        Se(!0);
        try {
          e();
        } finally {
          Se(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: oe,
      lastRenderedState: l
    }, t;
  }
  function co(l, t, e, a) {
    return l.baseState = e, Kf(
      l,
      cl,
      typeof a == "function" ? a : oe
    );
  }
  function Nr(l, t, e, a, u) {
    if (kn(l)) throw Error(E(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          n.listeners.push(c);
        }
      };
      D.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, fo(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function fo(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = D.T, c = {};
      c.types = n !== null ? n.types : null, D.T = c;
      try {
        var f = e(u, a), i = D.S;
        i !== null && i(c, f), io(l, t, f);
      } catch (r) {
        Wf(l, t, r);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), D.T = n;
      }
    } else
      try {
        n = e(u, a), io(l, t, n);
      } catch (r) {
        Wf(l, t, r);
      }
  }
  function io(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        mo(l, t, a);
      },
      function(a) {
        return Wf(l, t, a);
      }
    ) : mo(l, t, e);
  }
  function mo(l, t, e) {
    t.status = "fulfilled", t.value = e, oo(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, fo(l, e)));
  }
  function Wf(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, oo(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function oo(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function vo(l, t) {
    return t;
  }
  function so(l, t) {
    if (V) {
      var e = ml.formState;
      if (e !== null) {
        l: {
          var a = j;
          if (V) {
            if (sl) {
              t: {
                for (var u = sl, n = Nt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = _t(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                sl = _t(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Oe(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = xl(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vo,
      lastRenderedState: t
    }, e.queue = a, e = Ro.bind(
      null,
      j,
      a
    ), a.dispatch = e, a = wf(!1), n = li.bind(
      null,
      j,
      !1,
      a.queue
    ), a = xl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Nr.bind(
      null,
      j,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function yo(l) {
    var t = El();
    return ro(t, cl, l);
  }
  function ro(l, t, e) {
    if (t = Kf(
      l,
      t,
      vo
    )[0], l = Wn(oe)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = qu(t);
      } catch (c) {
        throw c === Ga ? Qn : c;
      }
    else a = t;
    t = El();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (j.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      Or.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Or(l, t) {
    l.action = t;
  }
  function ho(l) {
    var t = El(), e = cl;
    if (e !== null)
      return ro(t, e, l);
    El(), t = t.memoizedState, e = El();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Za(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = j.updateQueue, t === null && (t = Jn(), j.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function go() {
    return El().memoizedState;
  }
  function $n(l, t, e, a) {
    var u = xl();
    j.flags |= l, u.memoizedState = Za(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Fn(l, t, e, a) {
    var u = El();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    cl !== null && a !== null && Xf(a, cl.memoizedState.deps) ? u.memoizedState = Za(t, n, e, a) : (j.flags |= l, u.memoizedState = Za(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Eo(l, t) {
    $n(8390656, 8, l, t);
  }
  function $f(l, t) {
    Fn(2048, 8, l, t);
  }
  function _r(l) {
    j.flags |= 4;
    var t = j.updateQueue;
    if (t === null)
      t = Jn(), j.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function So(l) {
    var t = El().memoizedState;
    return _r({ ref: t, nextImpl: l }), function() {
      if ((ll & 2) !== 0) throw Error(E(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function To(l, t) {
    return Fn(4, 2, l, t);
  }
  function bo(l, t) {
    return Fn(4, 4, l, t);
  }
  function zo(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function No(l, t, e) {
    e = e != null ? e.concat([l]) : null, Fn(4, 4, zo.bind(null, t, l), e);
  }
  function Ff() {
  }
  function Oo(l, t) {
    var e = El();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Xf(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function _o(l, t) {
    var e = El();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Xf(t, a[1]))
      return a[0];
    if (a = l(), va) {
      Se(!0);
      try {
        l();
      } finally {
        Se(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function kf(l, t, e) {
    return e === void 0 || (me & 1073741824) !== 0 && (J & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = qv(), j.lanes |= l, Be |= l, e);
  }
  function Ao(l, t, e, a) {
    return it(e, t) ? e : Ce.current !== null ? (l = kf(l, e, a), it(l, t) || (zl = !0), l) : (me & 106) === 0 || (me & 1073741824) !== 0 && (J & 261930) === 0 ? (zl = !0, l.memoizedState = e) : (l = qv(), j.lanes |= l, Be |= l, t);
  }
  function Mo(l, t, e, a, u) {
    var n = Q.p;
    Q.p = n !== 0 && 8 > n ? n : 8;
    var c = D.T, f = {};
    f.types = c !== null ? c.types : null, D.T = f, li(l, !1, t, e);
    try {
      var i = u(), r = D.S;
      if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
        var g = Tr(
          i,
          a
        );
        Bu(
          l,
          t,
          g,
          yt(l)
        );
      } else
        Bu(
          l,
          t,
          a,
          yt(l)
        );
    } catch (b) {
      Bu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: b },
        yt()
      );
    } finally {
      Q.p = n, c !== null && f.types !== null && (c.types = f.types), D.T = c;
    }
  }
  function Ar() {
  }
  function If(l, t, e, a) {
    if (l.tag !== 5) throw Error(E(476));
    var u = Do(l).queue;
    Mo(
      l,
      u,
      t,
      Pt,
      e === null ? Ar : function() {
        return Uo(l), e(a);
      }
    );
  }
  function Do(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Pt,
      baseState: Pt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: oe,
        lastRenderedState: Pt
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: oe,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Uo(l) {
    var t = Do(l);
    t.next === null && (t = l.alternate.memoizedState), Bu(
      l,
      t.next.queue,
      {},
      yt()
    );
  }
  function Pf() {
    return ql(cu);
  }
  function Co() {
    return El().memoizedState;
  }
  function Ho() {
    return El().memoizedState;
  }
  function Mr(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = yt();
          l = De(e);
          var a = Ue(t, l, e);
          a !== null && (Il(a, t, e), Cu(a, t, e)), t = { cache: Mf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Dr(l, t, e) {
    var a = yt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(l) ? po(t, e) : (e = Ef(l, t, e, a), e !== null && (Il(e, l, a), Yo(e, t, a)));
  }
  function Ro(l, t, e) {
    var a = yt();
    Bu(l, t, e, a);
  }
  function Bu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (kn(l)) po(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, f = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = f, it(f, c))
            return Dn(l, t, u, 0), ml === null && Mn(), !1;
        } catch {
        }
      if (e = Ef(l, t, u, a), e !== null)
        return Il(e, l, a), Yo(e, t, a), !0;
    }
    return !1;
  }
  function li(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Li(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(l)) {
      if (t) throw Error(E(479));
    } else
      t = Ef(
        l,
        e,
        a,
        2
      ), t !== null && Il(t, l, 2);
  }
  function kn(l) {
    var t = l.alternate;
    return l === j || t !== null && t === j;
  }
  function po(l, t) {
    Xa = Ln = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Yo(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Ym(l, e);
    }
  }
  var In = {
    readContext: ql,
    use: wn,
    useCallback: hl,
    useContext: hl,
    useEffect: hl,
    useImperativeHandle: hl,
    useLayoutEffect: hl,
    useInsertionEffect: hl,
    useMemo: hl,
    useReducer: hl,
    useRef: hl,
    useState: hl,
    useDebugValue: hl,
    useDeferredValue: hl,
    useTransition: hl,
    useSyncExternalStore: hl,
    useId: hl,
    useHostTransitionStatus: hl,
    useFormState: hl,
    useActionState: hl,
    useOptimistic: hl,
    useMemoCache: hl,
    useCacheRefresh: hl,
    useEffectEvent: hl
  }, qo = {
    readContext: ql,
    use: wn,
    useCallback: function(l, t) {
      return xl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: ql,
    useEffect: Eo,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, $n(
        4194308,
        4,
        zo.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return $n(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      $n(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = xl();
      t = t === void 0 ? null : t;
      var a = l();
      if (va) {
        Se(!0);
        try {
          l();
        } finally {
          Se(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = xl();
      if (e !== void 0) {
        var u = e(t);
        if (va) {
          Se(!0);
          try {
            e(t);
          } finally {
            Se(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = Dr.bind(
        null,
        j,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = xl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = wf(l);
      var t = l.queue, e = Ro.bind(null, j, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Ff,
    useDeferredValue: function(l, t) {
      var e = xl();
      return kf(e, l, t);
    },
    useTransition: function() {
      var l = wf(!1);
      return l = Mo.bind(
        null,
        j,
        l.queue,
        !0,
        !1
      ), xl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = j, u = xl();
      if (V) {
        if (e === void 0)
          throw Error(E(407));
        e = e();
      } else {
        if (e = t(), ml === null)
          throw Error(E(349));
        (J & 127) !== 0 || to(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Eo(ao.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        eo.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = xl(), t = ml.identifierPrefix;
      if (V) {
        var e = xt, a = Vt;
        e = (a & ~(1 << 32 - ct(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Kn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = br++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Pf,
    useFormState: so,
    useActionState: so,
    useOptimistic: function(l) {
      var t = xl();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = li.bind(
        null,
        j,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Lf,
    useCacheRefresh: function() {
      return xl().memoizedState = Mr.bind(
        null,
        j
      );
    },
    useEffectEvent: function(l) {
      var t = xl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((ll & 2) !== 0)
          throw Error(E(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Bo = {
    readContext: ql,
    use: wn,
    useCallback: Oo,
    useContext: ql,
    useEffect: $f,
    useImperativeHandle: No,
    useInsertionEffect: To,
    useLayoutEffect: bo,
    useMemo: _o,
    useReducer: Wn,
    useRef: go,
    useState: function() {
      return Wn(oe);
    },
    useDebugValue: Ff,
    useDeferredValue: function(l, t) {
      var e = El();
      return Ao(
        e,
        cl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wn(oe)[0], t = El().memoizedState;
      return [
        typeof l == "boolean" ? l : qu(l),
        t
      ];
    },
    useSyncExternalStore: lo,
    useId: Co,
    useHostTransitionStatus: Pf,
    useFormState: yo,
    useActionState: yo,
    useOptimistic: function(l, t) {
      var e = El();
      return co(e, cl, l, t);
    },
    useMemoCache: Lf,
    useCacheRefresh: Ho,
    useEffectEvent: So
  }, Ur = {
    readContext: ql,
    use: wn,
    useCallback: Oo,
    useContext: ql,
    useEffect: $f,
    useImperativeHandle: No,
    useInsertionEffect: To,
    useLayoutEffect: bo,
    useMemo: _o,
    useReducer: Jf,
    useRef: go,
    useState: function() {
      return Jf(oe);
    },
    useDebugValue: Ff,
    useDeferredValue: function(l, t) {
      var e = El();
      return cl === null ? kf(e, l, t) : Ao(
        e,
        cl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jf(oe)[0], t = El().memoizedState;
      return [
        typeof l == "boolean" ? l : qu(l),
        t
      ];
    },
    useSyncExternalStore: lo,
    useId: Co,
    useHostTransitionStatus: Pf,
    useFormState: ho,
    useActionState: ho,
    useOptimistic: function(l, t) {
      var e = El();
      return cl !== null ? co(e, cl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Lf,
    useCacheRefresh: Ho,
    useEffectEvent: So
  };
  function ti(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : x({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ei = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = yt(), u = De(a);
      u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (Il(t, l, a), Cu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = yt(), u = De(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (Il(t, l, a), Cu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = yt(), a = De(e);
      a.tag = 2, t != null && (a.callback = t), t = Ue(l, a, e), t !== null && (Il(t, l, e), Cu(t, l, e));
    }
  };
  function Go(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !zu(e, a) || !zu(u, n) : !0;
  }
  function Qo(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && ei.enqueueReplaceState(t, t.state, null);
  }
  function sa(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = x({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Xo(l) {
    An(l);
  }
  function jo(l) {
    console.error(l);
  }
  function Zo(l) {
    An(l);
  }
  function Pn(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Vo(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function ai(l, t, e) {
    return e = De(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Pn(l, t);
    }, e;
  }
  function xo(l) {
    return l = De(l), l.tag = 3, l;
  }
  function Lo(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Vo(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      Vo(t, e, a), typeof u != "function" && (Ge === null ? Ge = /* @__PURE__ */ new Set([this]) : Ge.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Cr(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ua(
        t,
        e,
        u,
        !0
      ), e = Bl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Zl === null ? Tc() : e.alternate === null && gl === 0 && (gl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Zi(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Zi(l, a, u)), !1;
        }
        throw Error(E(435, e.tag));
      }
      return Zi(l, a, u), Tc(), !1;
    }
    if (V)
      return t = Bl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Nf && (l = Error(E(422), { cause: a }), _u(Tt(l, e)))) : (a !== Nf && (t = Error(E(423), {
        cause: a
      }), _u(
        Tt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Tt(a, e), u = ai(
        l.stateNode,
        a,
        u
      ), pf(l, u), gl !== 4 && (gl = 2)), !1;
    var n = Error(E(520), { cause: a });
    if (n = Tt(n, e), Lu === null ? Lu = [n] : Lu.push(n), gl !== 4 && (gl = 2), t === null) return !0;
    a = Tt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = ai(e.stateNode, a, l), pf(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ge === null || !Ge.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = xo(u), Lo(
              u,
              l,
              e,
              a
            ), pf(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var ui = Error(E(461)), zl = !1;
  function _l(l, t, e, a) {
    t.child = l === null ? w0(t, null, e, a) : oa(
      t,
      l.child,
      e,
      a
    );
  }
  function Ko(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return na(t), a = jf(
      l,
      t,
      e,
      c,
      n,
      u
    ), f = Zf(), l !== null && !zl ? (Vf(l, t, u), ve(l, t, u)) : (V && f && Rn(t), t.flags |= 1, _l(l, t, a, u), t.child);
  }
  function Jo(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Sf(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, wo(
        l,
        t,
        n,
        a,
        u
      )) : (l = Cn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !si(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : zu, e(c, a) && l.ref === t.ref)
        return ve(l, t, u);
    }
    return t.flags |= 1, l = ne(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function wo(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (zu(n, a) && l.ref === t.ref)
        if (zl = !1, t.pendingProps = a = n, si(l, u))
          (l.flags & 131072) !== 0 && (zl = !0);
        else
          return t.lanes = l.lanes, ve(l, t, u);
    }
    return ni(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Wo(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return $o(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? F0(t, n) : qf(), k0(t);
      else
        return a = t.lanes = 536870912, $o(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), F0(t, n), Re(), t.memoizedState = null) : (l !== null && Gn(t, null), qf(), Re());
    return _l(l, t, u, e), t.child;
  }
  function Gu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function $o(l, t, e, a, u) {
    var n = Uf();
    return n = n === null ? null : { parent: Tl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Gn(t, null), qf(), k0(t), l !== null && ua(l, t, a, !0), t.childLanes = u, null;
  }
  function lc(l, t) {
    return t = tc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Fo(l, t, e) {
    return oa(t, l.child, null, e), l = lc(t, t.pendingProps), l.flags |= 2, mt(t), t.memoizedState = null, l;
  }
  function Hr(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (V) {
        if (a.mode === "hidden")
          return l = lc(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Gu(null, l);
        if (Gf(t), (l = sl) ? (l = zs(
          l,
          Nt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ze !== null ? { id: Vt, overflow: xt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = R0(l), e.return = t, t.child = e, Ul = t, sl = null)) : l = null, l === null) throw Oe(t);
        return t.lanes = 536870912, null;
      }
      return lc(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Gf(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Fo(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(E(558));
      else if (zl || ua(l, t, e, !1), u = (e & l.childLanes) !== 0, zl || u) {
        if (Ce.current === null) {
          if (a = ml, a !== null && (c = qm(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, la(l, c), Il(a, l, c), ui;
          Tc();
        }
        t = Fo(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, sl = _t(c.nextSibling), Ul = t, V = !0, Ne = null, Nt = !1, l !== null && q0(t, l), t = lc(t, a), t.flags |= 134221824;
      return t;
    }
    return l = ne(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Va(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(E(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function ni(l, t, e, a, u) {
    return na(t), e = jf(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Zf(), l !== null && !zl ? (Vf(l, t, u), ve(l, t, u)) : (V && a && Rn(t), t.flags |= 1, _l(l, t, e, u), t.child);
  }
  function ko(l, t, e, a, u, n) {
    return na(t), t.updateQueue = null, e = P0(
      t,
      a,
      e,
      u
    ), I0(l), a = Zf(), l !== null && !zl ? (Vf(l, t, n), ve(l, t, n)) : (V && a && Rn(t), t.flags |= 1, _l(l, t, e, n), t.child);
  }
  function Io(l, t, e, a, u) {
    if (na(t), t.stateNode === null) {
      var n = Ra, c = e.contextType;
      typeof c == "object" && c !== null && (n = ql(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ei, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Hf(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? ql(c) : Ra, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (ti(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ei.enqueueReplaceState(n, n.state, null), Ru(t, a, n, u), Hu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, i = sa(e, f);
      n.props = i;
      var r = n.context, g = e.contextType;
      c = Ra, typeof g == "object" && g !== null && (c = ql(g));
      var b = e.getDerivedStateFromProps;
      g = typeof b == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || r !== c) && Qo(
        t,
        n,
        a,
        c
      ), Me = !1;
      var s = t.memoizedState;
      n.state = s, Ru(t, a, n, u), Hu(), r = t.memoizedState, f || s !== r || Me ? (typeof b == "function" && (ti(
        t,
        e,
        b,
        a
      ), r = t.memoizedState), (i = Me || Go(
        t,
        e,
        i,
        a,
        s,
        r,
        c
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = r), n.props = a, n.state = r, n.context = c, a = i) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Rf(l, t), c = t.memoizedProps, g = sa(e, c), n.props = g, b = t.pendingProps, s = n.context, r = e.contextType, i = Ra, typeof r == "object" && r !== null && (i = ql(r)), f = e.getDerivedStateFromProps, (r = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== b || s !== i) && Qo(
        t,
        n,
        a,
        i
      ), Me = !1, s = t.memoizedState, n.state = s, Ru(t, a, n, u), Hu();
      var h = t.memoizedState;
      c !== b || s !== h || Me || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof f == "function" && (ti(
        t,
        e,
        f,
        a
      ), h = t.memoizedState), (g = Me || Go(
        t,
        e,
        g,
        a,
        s,
        h,
        i
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (r || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, i), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        i
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = i, a = g) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = oa(
      t,
      l.child,
      null,
      u
    ), t.child = oa(
      t,
      null,
      e,
      u
    )) : _l(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ve(
      l,
      t,
      u
    ), l;
  }
  function Po(l, t, e, a) {
    return ea(), t.flags |= 256, _l(l, t, e, a), t.child;
  }
  var ci = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function fi(l) {
    return { baseLanes: l, cachePool: Z0() };
  }
  function ii(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= st), l;
  }
  function lv(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Gl.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (V) {
        if (u ? He(t) : Re(), (l = sl) ? (l = zs(
          l,
          Nt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ze !== null ? { id: Vt, overflow: xt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = R0(l), e.return = t, t.child = e, Ul = t, sl = null)) : l = null, l === null) throw Oe(t);
        return fm(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Re(), u = t.mode, n = tc(
        { mode: "hidden", children: n },
        u
      ), a = ta(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = fi(e), a.childLanes = ii(
        l,
        c,
        e
      ), t.memoizedState = ci, Gu(null, a)) : (He(t), mi(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var i = f.dehydrated;
      if (i !== null)
        return Rr(
          l,
          t,
          n,
          c,
          a,
          i,
          f,
          e
        );
    }
    return u ? (Re(), u = a.fallback, n = t.mode, f = l.child, i = f.sibling, a = ne(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, i !== null ? u = ne(i, u) : (u = ta(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Gu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = fi(e) : (n = u.cachePool, n !== null ? (f = Tl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Z0(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = ii(
      l,
      c,
      e
    ), t.memoizedState = ci, Gu(l.child, a)) : (He(t), e = l.child, l = e.sibling, e = ne(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function mi(l, t) {
    return t = tc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function tc(l, t) {
    return l = Wl(22, l, null, t), l.lanes = 0, l;
  }
  function ec(l, t, e) {
    return oa(t, l.child, null, e), l = mi(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Rr(l, t, e, a, u, n, c, f) {
    if (e)
      return t.flags & 256 ? (He(t), t.flags &= -257, ec(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (Re(), t.child = l.child, t.flags |= 128, null) : (Re(), n = u.fallback, c = t.mode, u = tc(
        { mode: "visible", children: u.children },
        c
      ), n = ta(
        n,
        c,
        f,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, oa(t, l.child, null, f), u = t.child, u.memoizedState = fi(f), u.childLanes = ii(
        l,
        a,
        f
      ), t.memoizedState = ci, Gu(null, u));
    if (He(t), fm(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var i = a.dgst;
      return a = i, a !== "" && (u = Error(E(419)), u.stack = "", u.digest = a, _u({ value: u, source: null, stack: null })), ec(
        l,
        t,
        f
      );
    }
    if (zl || ua(l, t, f, !1), a = (f & l.childLanes) !== 0, zl || a) {
      if (Ce.current !== null)
        return ec(
          l,
          t,
          f
        );
      if (a = ml, a !== null && (u = qm(
        a,
        f
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, la(l, u), Il(a, l, u), ui;
      return cm(n) || Tc(), ec(
        l,
        t,
        f
      );
    }
    return cm(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, sl = _t(n.nextSibling), Ul = t, V = !0, Ne = null, Nt = !1, l !== null && q0(t, l), t = mi(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function tv(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Yn(l.return, t, e);
  }
  function ev(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && xn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ac(l, t, e, a, u, n) {
    var c = l.memoizedState;
    c === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = u, c.treeForkCount = n);
  }
  function oi(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function vi(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Gl.current;
    if (t.flags & 128)
      return pu(t, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, pu(t, c), u === "backwards" && l !== null ? (oi(l), _l(l, t, a, e), oi(l)) : _l(l, t, a, e), a = V ? Ou : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && tv(l, e, t);
        else if (l.tag === 19)
          tv(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = ev(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, oi(t)), ac(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && xn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ac(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ac(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = ev(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ac(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function av(l, t, e) {
    var a = t.pendingProps;
    return _e(t, t.type, a.value), _l(l, t, a.children, e), t.child;
  }
  function ve(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Be |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (ua(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(E(153));
    if (t.child !== null) {
      for (l = t.child, e = ne(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = ne(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function si(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function pr(l, t, e) {
    switch (t.tag) {
      case 3:
        fn(t, t.stateNode.containerInfo), _e(t, Tl, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Qc(t);
        break;
      case 4:
        fn(t, t.stateNode.containerInfo);
        break;
      case 10:
        _e(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gf(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return He(t), t.flags |= 128, null;
          a = ua(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? lv(l, t, e) : (He(t), l = ve(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        He(t);
        break;
      case 19:
        if (t.flags & 128)
          return vi(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (ua(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return vi(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), pu(t, Gl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Wo(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        _e(t, Tl, l.memoizedState.cache);
    }
    return ve(l, t, e);
  }
  function uv(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        zl = !0;
      else {
        if (!si(l, e) && (t.flags & 128) === 0)
          return zl = !1, pr(
            l,
            t,
            e
          );
        zl = (l.flags & 131072) !== 0;
      }
    else
      zl = !1, V && (t.flags & 1048576) !== 0 && Y0(t, Ou, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ia(t.elementType), t.type = l, typeof l == "function")
            Sf(l) ? (a = sa(l, a), t.tag = 1, t = Io(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = ni(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === _) {
                t.tag = 11, t = Ko(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === il) {
                t.tag = 14, t = Jo(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Ml) {
                t.tag = 10, t.type = l, t = av(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = F(l) || l, Error(E(306, t, ""));
          }
        }
        return t;
      case 0:
        return ni(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = sa(
          a,
          t.pendingProps
        ), Io(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (fn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(E(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Rf(l, t), Ru(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, _e(t, Tl, a), a !== n.cache && Af(
            t,
            [Tl],
            e,
            !0
          ), Hu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Po(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Tt(
                Error(E(424)),
                t
              ), _u(u), t = Po(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, sl = _t(l.firstChild), Ul = t, V = !0, Ne = null, Nt = !0, e = w0(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ea(), a === u) {
              t = ve(
                l,
                t,
                e
              );
              break l;
            }
            _l(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (e = Us(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : V || (t.stateNode = is(
          t.type,
          t.pendingProps,
          ge.current,
          t
        )) : t.memoizedState = Us(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qc(t), l === null && V && (a = t.stateNode = _s(
          t.type,
          t.pendingProps,
          ge.current
        ), Ul = t, Nt = !0, u = sl, je(t.type) ? (im = u, sl = _t(a.firstChild)) : sl = u), _l(
          l,
          t,
          t.pendingProps.children,
          e
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && V && ((u = a = sl) && (a = Md(
          a,
          t.type,
          t.pendingProps,
          Nt
        ), a !== null ? (t.stateNode = a, Ul = t, sl = _t(a.firstChild), Nt = !1, u = !0) : u = !1), u || Oe(t)), Qc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, Pi(u, n) ? a = null : c !== null && Pi(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = jf(
          l,
          t,
          zr,
          null,
          null,
          e
        ), cu._currentValue = u), Va(l, t), _l(l, t, a, e), t.child;
      case 6:
        return l === null && V && ((l = e = sl) && (e = Dd(
          e,
          t.pendingProps,
          Nt
        ), e !== null ? (t.stateNode = e, Ul = t, sl = null, l = !0) : l = !1), l || Oe(t)), null;
      case 13:
        return lv(l, t, e);
      case 4:
        return fn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = oa(
          t,
          null,
          a,
          e
        ) : _l(l, t, a, e), t.child;
      case 11:
        return Ko(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Va(l, t), _l(l, t, a, e), t.child;
      case 8:
        return _l(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return _l(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return av(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, na(t), u = ql(u), a = a(u), t.flags |= 1, _l(l, t, a, e), t.child;
      case 14:
        return Jo(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return wo(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return vi(l, t, e);
      case 31:
        return Hr(l, t, e);
      case 22:
        return Wo(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return na(t), a = ql(Tl), l === null ? (u = Uf(), u === null && (u = ml, n = Mf(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Hf(t), _e(t, Tl, u)) : ((l.lanes & e) !== 0 && (Rf(l, t), Ru(t, null, null, e), Hu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), _e(t, Tl, a)) : (a = n.cache, _e(t, Tl, a), a !== u.cache && Af(
          t,
          [Tl],
          e,
          !0
        ))), _l(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : V && Rn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), _l(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(E(156, t.tag));
  }
  function se(l) {
    l.flags |= 4;
  }
  function yi(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? ps(t, a) : ps(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Xv()) l.flags |= 8192;
        else
          throw ma = Xn, Cf;
    } else l.flags &= -16777217;
  }
  function nv(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Ys(t))
      if (Xv()) l.flags |= 8192;
      else
        throw ma = Xn, Cf;
  }
  function uc(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Rm() : 536870912, l.lanes |= t, wa |= t);
  }
  function Qu(l, t) {
    if (!V)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function yl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Yr(l, t, e) {
    var a = t.pendingProps;
    switch (zf(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return yl(t), null;
      case 1:
        return yl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ie(Tl), Sa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (qa(t) ? se(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Of())), yl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (se(t), n !== null ? (yl(t), nv(t, n)) : (yl(t), yi(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (se(t), yl(t), nv(t, n)) : (yl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && se(t), yl(t), yi(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (mn(t), e = ge.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(E(166));
            return yl(t), t.subtreeFlags &= -33554433, null;
          }
          l = jt.current, qa(t) ? B0(t) : (l = _s(u, a, e), t.stateNode = l, se(t));
        }
        return yl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (mn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(E(166));
            return yl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = jt.current, qa(t))
            B0(t);
          else {
            var c = $u(
              ge.current
            );
            switch (n) {
              case 1:
                n = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = c.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? c.createElement(u, { is: a.is }) : c.createElement(u);
                }
            }
            n[Yl] = t, n[wl] = a;
            l: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break l;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break l;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = n;
            l: switch (Xl(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && se(t);
          }
        }
        return yl(t), t.subtreeFlags &= -33554433, yi(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && se(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(E(166));
          if (l = ge.current, qa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Ul, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Yl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || us(l.nodeValue, e)), l || Oe(t, !0);
          } else
            l = $u(l).createTextNode(
              a
            ), l[Yl] = t, t.stateNode = l;
        }
        return yl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = qa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(E(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(E(557));
              l[Yl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            yl(t), l = !1;
          } else
            e = Of(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (mt(t), t) : (mt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(E(558));
        }
        return yl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = qa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(E(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(E(317));
              u[Yl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            yl(t), u = !1;
          } else
            u = Of(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (mt(t), t) : (mt(t), null);
        }
        return mt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), uc(t, t.updateQueue), yl(t), null);
      case 4:
        return Sa(), l === null && Wi(t.stateNode.containerInfo), t.flags |= 67108864, yl(t), null;
      case 10:
        return ie(t.type), yl(t), null;
      case 19:
        if (Qf(t), a = t.memoizedState, a === null) return yl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Qu(a, !1);
          else {
            if (gl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = xn(l), n !== null) {
                  for (t.flags |= 128, Qu(a, !1), l = n.updateQueue, t.updateQueue = l, uc(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    H0(e, l), e = e.sibling;
                  return pu(
                    t,
                    Gl.current & 1 | 2
                  ), V && ce(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ut() > hc && (t.flags |= 128, u = !0, Qu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = xn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, uc(t, l), Qu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !V)
                return yl(t), null;
            } else
              2 * ut() - a.renderingStartTime > hc && e !== 536870912 && (t.flags |= 128, u = !0, Qu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ut(), l.sibling = null, n = Gl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || V ? pu(t, n) : (e = n, vl(Bl, t), vl(Gl, e), Zl === null && (Zl = t)), V && ce(t, a.treeForkCount), l;
        }
        return yl(t), null;
      case 22:
      case 23:
        return mt(t), Bf(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (yl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : yl(t), e = t.updateQueue, e !== null && uc(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && pl(fa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), ie(Tl), yl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, yl(t), null;
    }
    throw Error(E(156, t.tag));
  }
  function qr(l, t) {
    switch (zf(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return ie(Tl), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return mn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (mt(t), t.alternate === null)
            throw Error(E(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (mt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(E(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Qf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return ie(t.type), null;
      case 22:
      case 23:
        return mt(t), Bf(), l !== null && pl(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return ie(Tl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cv(l, t) {
    switch (zf(t), t.tag) {
      case 3:
        ie(Tl), Sa();
        break;
      case 26:
      case 27:
      case 5:
        mn(t);
        break;
      case 4:
        Sa();
        break;
      case 31:
        t.memoizedState !== null && mt(t);
        break;
      case 13:
        mt(t);
        break;
      case 19:
        Qf(t);
        break;
      case 10:
        ie(t.type);
        break;
      case 22:
      case 23:
        mt(t), Bf(), l !== null && pl(fa);
        break;
      case 24:
        ie(Tl);
    }
  }
  function Xu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, c = e.inst;
            a = n(), c.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (f) {
      ul(t, t.return, f);
    }
  }
  function pe(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var c = a.inst, f = c.destroy;
            if (f !== void 0) {
              c.destroy = void 0, u = t;
              var i = e, r = f;
              try {
                r();
              } catch (g) {
                ul(
                  u,
                  i,
                  g
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (g) {
      ul(t, t.return, g);
    }
  }
  function fv(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        $0(t, e);
      } catch (a) {
        ul(l, l.return, a);
      }
    }
  }
  function iv(l, t, e) {
    e.props = sa(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      ul(l, t, a);
    }
  }
  function Lt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = ae(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = ds(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new rt(l);
              T(
                l.child,
                !1,
                _d,
                c,
                void 0,
                void 0
              ), l.stateNode = c;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (f) {
      ul(l, t, f);
    }
  }
  function Ql(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ul(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          ul(l, t, u);
        }
      else e.current = null;
  }
  function nc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        bs(
          l.stateNode,
          t[e]
        );
  }
  function mv(l) {
    for (var t = l.return; t !== null && (di(t) && bs(l.stateNode, t.stateNode), !ri(t)); )
      t = t.return;
  }
  function ju(l) {
    for (var t = l.return; t !== null && (di(t) && Ad(l.stateNode, t.stateNode), !ri(t)); )
      t = t.return;
  }
  function ri(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function di(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function hi(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      ul(l, l.return, u);
    }
  }
  function gi(l, t, e) {
    try {
      var a = l.stateNode;
      fd(a, l.type, e, t), a[wl] = t;
    } catch (u) {
      ul(l, l.return, u);
    }
  }
  function ov(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && je(l.type) || l.tag === 4;
  }
  function Ei(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || ov(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && je(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Si(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Zt)), nc(l, a), k = !0;
    else if (u !== 4 && (u === 27 && (nc(l, a), a = null, je(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Si(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Si(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function cc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), nc(l, a), k = !0;
    else if (u !== 4 && (u === 27 && (nc(l, a), a = null, je(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (cc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        cc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function vv(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Xl(t, a, e), t[Yl] = l, t[wl] = e;
    } catch (n) {
      ul(l, l.return, n);
    }
  }
  var fc = !1, ot = null;
  function sv(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (fc = !0);
  }
  var Kt = null;
  function yv() {
    var l = Kt;
    return Kt = null, l;
  }
  var $l = 0;
  function xa(l, t, e, a, u) {
    return $l = 0, rv(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function rv(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var f = em(c);
          a.push(f), f.view && (n = !0);
        } else
          n || em(c).view && (n = !0);
        fc = !0, ys(
          c,
          $l === 0 ? t : t + "_" + $l,
          e
        ), $l++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || rv(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Jt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? rs(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Jt(
        l.child,
        t
      )), l = l.sibling;
  }
  function ic(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (ic(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(E(544));
          var e = t.name;
          t = ue(t.default, t.share), t !== "none" && (xa(
            l,
            e,
            t,
            null,
            !1
          ) || Jt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Ti(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ae(a, e), n = ue(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? xa(l, u, n, null, !1) ? (ic(l), e.paired || t || ka(l, a.onEnter)) : Jt(l.child, !1) : ic(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ti(l, t), l = l.sibling;
    else ic(l);
  }
  function bi(l) {
    if (ot !== null && ot.size !== 0) {
      var t = ot;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = ue(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (xa(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, ka(l, e.onShare)) : Jt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            bi(l);
          }
          l = l.sibling;
        }
    }
  }
  function zi(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ae(t, l.stateNode), a = ot !== null ? ot.get(e) : void 0, u = ue(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (xa(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, ot.delete(e), ka(l, t.onShare)) : ka(l, t.onExit) : Jt(l.child, !1)), ot !== null && bi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zi(l), l = l.sibling;
    else
      ot !== null && bi(l);
  }
  function dv(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ae(t, l.stateNode);
        t = ue(t.default, t.update), l.flags &= -5, t !== "none" && xa(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && dv(l);
      l = l.sibling;
    }
  }
  function Ni(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Jt(l.child, !1));
          }
          Ni(l);
        }
        l = l.sibling;
      }
  }
  function mc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Jt(l.child, !1), Ni(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        mc(l), l = l.sibling;
    else Ni(l);
  }
  function hv(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Jt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && hv(l), l = l.sibling;
  }
  function Oi(l, t, e, a, u, n, c) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (n !== null && $l < n.length) {
          var r = n[$l], g = em(i);
          (r.view || g.view) && (f = !0);
          var b;
          if (b = (l.flags & 4) === 0)
            if (g.clip) b = !0;
            else {
              b = r.rect;
              var s = g.rect;
              b = b.y !== s.y || b.x !== s.x || b.height !== s.height || b.width !== s.width;
            }
          b && (l.flags |= 4), g.abs ? g = !r.abs : (r = r.rect, g = g.rect, g = r.height !== g.height || r.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && ys(
          i,
          $l === 0 ? e : e + "_" + $l,
          u
        ), f && (l.flags & 4) !== 0 || (Kt === null && (Kt = []), Kt.push(
          i,
          $l === 0 ? a : a + "_" + $l,
          t.memoizedProps
        )), $l++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : Oi(
        l,
        t.child,
        e,
        a,
        u,
        n,
        c
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function gv(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ae(e, a), n = ue(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        $l = 0, u = Oi(
          a,
          f,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && ka(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && gv(l);
      l = l.sibling;
    }
  }
  var Cl = !1, el = !1, wt = !1, _i = !1, Ev = typeof WeakSet == "function" ? WeakSet : Set, Hl = null, Wt = !1, Zu = !1, oc = !1, Ai = !1;
  function Br(l, t, e) {
    if (l = l.containerInfo, ki = fu, l = b0(l), sf(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, c = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break l;
            }
            var f = 0, i = -1, r = -1, g = 0, b = 0, s = l, h = null;
            t: for (; ; ) {
              for (var O; s !== a || n !== 0 && s.nodeType !== 3 || (i = f + n), s !== c || u !== 0 && s.nodeType !== 3 || (r = f + u), s.nodeType === 3 && (f += s.nodeValue.length), (O = s.firstChild) !== null; )
                h = s, s = O;
              for (; ; ) {
                if (s === l) break t;
                if (h === a && ++g === n && (i = f), h === c && ++b === u && (r = f), (O = s.nextSibling) !== null) break;
                s = h, h = s.parentNode;
              }
              s = O;
            }
            a = i === -1 || r === -1 ? null : { start: i, end: r };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Ii = { focusedElem: l, selectionRange: a }, fu = !1, e = (e & 335544064) === e, Hl = t, t = e ? 9270 : 1024; Hl !== null; ) {
      if (l = Hl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && zi(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && sv(l), vc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && zi(a), vc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && sv(l), vc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Hl = a) : (e && dv(l), vc(e));
      }
    }
    ot = null;
  }
  function vc(l) {
    for (; Hl !== null; ) {
      var t = Hl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var c = sa(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              ul(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              nm(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  nm(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = ae(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = ue(u.default, u.update), u !== "none" && xa(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(E(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Hl = a;
        break;
      }
      Hl = t.return;
    }
  }
  function Sv(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        $t(l, e), a & 4 && Xu(5, e);
        break;
      case 1:
        if ($t(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              ul(e, e.return, c);
            }
          else {
            var u = sa(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              ul(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && fv(e), a & 512 && Lt(e, e.return);
        break;
      case 3:
        if ($t(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            $0(l, t);
          } catch (c) {
            ul(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && vv(e);
      case 26:
      case 5:
        $t(l, e), t === null && a & 4 && hi(e), a & 512 && Lt(e, e.return);
        break;
      case 12:
        $t(l, e);
        break;
      case 31:
        $t(l, e), a & 4 && Nv(l, e);
        break;
      case 13:
        $t(l, e), a & 4 && Ov(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Wr.bind(
          null,
          e
        ), Ud(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Cl, !a) {
          var n = t !== null && t.memoizedState !== null || el;
          t = Cl, u = el, Cl = a, (el = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Rt(
            l,
            e,
            a
          )) : $t(l, e), Cl = t, el = u;
        }
        break;
      case 30:
        $t(l, e), a & 512 && Lt(e, e.return);
        break;
      case 7:
        a & 512 && Lt(e, e.return);
      default:
        $t(l, e);
    }
  }
  function Mi(l, t) {
    for (l = l.child; l !== null; )
      Tv(l, t), l = l.sibling;
  }
  function Tv(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, c = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (i) {
          ul(l, l.return, i);
        }
        Di(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, k = !0;
        } catch (i) {
          ul(l, l.return, i);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? ss(f, !0) : ss(l.stateNode, !1);
        } catch (i) {
          ul(l, l.return, i);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Mi(l, t);
        break;
      default:
        Mi(l, t);
    }
  }
  function Di(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Tv(e, a);
              break l;
            case 22:
              e.memoizedState === null && Di(e, a);
              break l;
            default:
              Di(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function bv(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, bv(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var rl = null, Fl = !1;
  function Ct(l, t, e) {
    for (e = e.child; e !== null; )
      zv(l, t, e), e = e.sibling;
  }
  function zv(l, t, e) {
    if (nt && typeof nt.onCommitFiberUnmount == "function")
      try {
        nt.onCommitFiberUnmount(ou, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        el || Ql(e, t), Ct(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !el && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        el || Ql(e, t), ju(e);
        var a = rl, u = Fl;
        je(e.type) && (rl = e.stateNode, Fl = !1), Ct(
          l,
          t,
          e
        ), As(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), rl = a, Fl = u;
        break;
      case 5:
        el || Ql(e, t), ju(e);
      case 6:
        if (e.tag === 6 && ju(e), a = rl, u = Fl, rl = null, Ct(
          l,
          t,
          e
        ), rl = a, Fl = u, rl !== null)
          if (Fl)
            try {
              (rl.nodeType === 9 ? rl.body : rl.nodeName === "HTML" ? rl.ownerDocument.body : rl).removeChild(e.stateNode), k = !0;
            } catch (n) {
              ul(
                e,
                t,
                n
              );
            }
          else
            try {
              rl.removeChild(e.stateNode), k = !0;
            } catch (n) {
              ul(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        rl !== null && (Fl ? (l = rl, vs(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), iu(l)) : vs(rl, e.stateNode));
        break;
      case 4:
        a = rl, u = Fl, rl = e.stateNode.containerInfo, Fl = !0, Ct(
          l,
          t,
          e
        ), rl = a, Fl = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pe(2, e, t), el || pe(4, e, t), Ct(
          l,
          t,
          e
        );
        break;
      case 1:
        el || (Ql(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && iv(
          e,
          t,
          a
        )), Ct(
          l,
          t,
          e
        );
        break;
      case 21:
        Ct(
          l,
          t,
          e
        );
        break;
      case 22:
        el = (a = el) || e.memoizedState !== null, Ct(
          l,
          t,
          e
        ), el = a;
        break;
      case 30:
        Ql(e, t), Ct(
          l,
          t,
          e
        );
        break;
      case 7:
        el || Ql(e, t), Ct(
          l,
          t,
          e
        );
        break;
      default:
        Ct(
          l,
          t,
          e
        );
    }
  }
  function Nv(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        iu(l);
      } catch (e) {
        ul(t, t.return, e);
      }
    }
  }
  function Ov(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        iu(l);
      } catch (e) {
        ul(t, t.return, e);
      }
  }
  function Gr(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Ev()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Ev()), t;
      default:
        throw Error(E(435, l.tag));
    }
  }
  function sc(l, t) {
    var e = Gr(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = $r.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function Ll(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, f = t, i = f;
        l: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (je(i.type)) {
                rl = i.stateNode, Fl = !1;
                break l;
              }
              break;
            case 5:
              rl = i.stateNode, Fl = !1;
              break l;
            case 3:
            case 4:
              rl = i.stateNode.containerInfo, Fl = !0;
              break l;
          }
          i = i.return;
        }
        if (rl === null) throw Error(E(160));
        zv(c, f, n), rl = null, Fl = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        _v(t, l, e), t = t.sibling;
  }
  var Ht = null;
  function _v(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var c = a[n];
            c.ref.impl = c.nextImpl;
          }
        Ll(t, l, e), Kl(l), u & 4 && (pe(3, l, l.return), Xu(3, l), pe(5, l, l.return));
        break;
      case 1:
        Ll(t, l, e), Kl(l), u & 512 && (el || a === null || Ql(a, a.return)), u & 64 && Cl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Ht, Ll(t, l, e), Kl(l), u & 512 && (el || a === null || Ql(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Cl)
                  l.stateNode = is(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[yu] || a[Yl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Xl(a, t, e), a[Yl] = l, Dl(a), t = a;
                        break l;
                      case "link":
                        if (n = Rs(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Xl(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Rs(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Xl(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(E(468, t));
                    }
                    a[Yl] = l, Dl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Cl || sm(n, l.type, l.stateNode);
            else
              l.stateNode = Hs(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || el || t.parentNode.removeChild(t)) : u.count--, e === null ? Cl || sm(n, l.type, l.stateNode) : Hs(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && gi(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ll(t, l, e), Kl(l), u & 512 && (el || a === null || Ql(a, a.return)), a !== null && u & 4 && gi(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = wt, wt = !1, Ll(t, l, e), wt = n, Kl(l), u & 512 && (el || a === null || Ql(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            _a(t, ""), k = !0;
          } catch (g) {
            ul(l, l.return, g);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, gi(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (_i = !0);
        break;
      case 6:
        if (Ll(t, l, e), Kl(l), u & 4) {
          if (l.stateNode === null)
            throw Error(E(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, k = !0;
          } catch (g) {
            ul(l, l.return, g);
          }
        }
        break;
      case 3:
        if (k = !1, Mc = null, n = Ht, Ht = Fu(t.containerInfo), Ll(t, l, e), Ht = n, Kl(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            iu(t.containerInfo);
          } catch (g) {
            ul(l, l.return, g);
          }
        _i && (_i = !1, Av(l)), k = !1;
        break;
      case 4:
        u = wt, wt = Cl, a = Km(), n = Ht, Ht = Fu(
          l.stateNode.containerInfo
        ), Ll(t, l, e), Kl(l), Ht = n, k && Zu && (oc = !0), k = a, wt = u;
        break;
      case 12:
        Ll(t, l, e), Kl(l);
        break;
      case 31:
        Ll(t, l, e), Kl(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sc(l, t)));
        break;
      case 13:
        Ll(t, l, e), Kl(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (dc = ut()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Cl, i = el, r = wt;
        Cl = f || n, wt = r || n, el = i || c, Ll(t, l, e), el = i, wt = r, Cl = f, Kl(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || Cl || el || (t = c || el, e = Cl, a = el, Cl = n || Cl, el = t, Ye(l, 2), Cl = e, el = a), !n && wt || Mi(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, sc(l, e))));
        break;
      case 19:
        Ll(t, l, e), Kl(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sc(l, t)));
        break;
      case 30:
        u & 512 && (el || a === null || Ql(a, a.return)), u = Km(), n = Zu, c = (e & 335544064) === e, f = l.memoizedProps, Zu = c && ue(
          f.default,
          f.update
        ) !== "none", Ll(t, l, e), Kl(l), c && a !== null && k && (l.flags |= 4), Zu = n, k = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (el || a === null || Ql(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Ll(t, l, e), Kl(l);
    }
  }
  function Kl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (ov(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (di(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (ri(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(E(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, i = Ei(l);
            cc(
              l,
              i,
              f,
              c
            );
            break;
          case 5:
            var r = e.stateNode;
            e.flags & 32 && (_a(r, ""), e.flags &= -33);
            var g = Ei(l);
            cc(
              l,
              g,
              r,
              c
            );
            break;
          case 3:
          case 4:
            var b = e.stateNode.containerInfo, s = Ei(l);
            Si(
              l,
              s,
              b,
              c
            );
            break;
          default:
            throw Error(E(161));
        }
      } catch (h) {
        ul(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Av(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Av(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fu = !0, t.reset(), fu = !1), l = l.sibling;
      }
  }
  function La(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Mv(t, l), t = t.sibling;
    else gv(t);
  }
  function Mv(l, t) {
    var e = l.alternate;
    if (e === null) Ti(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Ai = Wt = !1, yv(), La(t, l), !Wt && !oc) {
            if (l = Kt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                rs(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Ai = !0;
          }
          Kt = null;
          break;
        case 5:
          La(t, l);
          break;
        case 4:
          a = Wt, Wt = !1, La(t, l), Wt && (oc = !0), Wt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Ti(l, !1) : La(t, l));
          break;
        case 30:
          a = Wt, u = yv(), Wt = !1, La(t, l), Wt && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = ae(n, c), c = ae(e.memoizedProps, c);
          var f = ue(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, $l = 0, t = Oi(
            l,
            e,
            t,
            c,
            f,
            n,
            !0
          ), $l !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ka(
            l,
            l.memoizedProps.onUpdate
          ), Kt = u) : u !== null && (u.push.apply(u, Kt), Kt = u), Wt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          La(t, l);
      }
  }
  function $t(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Sv(l, t.alternate, t), t = t.sibling;
  }
  function Ye(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          pe(4, e, e.return), Ye(
            e,
            a
          );
          break;
        case 1:
          Ql(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && iv(
            e,
            e.return,
            u
          ), Ye(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && As(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Ql(e, e.return), e.tag !== 5 && e.tag !== 27 || ju(e), Ye(
            e,
            a
          );
          break;
        case 6:
          ju(e);
          break;
        case 26:
          Ql(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || el || u.parentNode.removeChild(u), Ye(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ye(
            e,
            a
          );
          break;
        case 30:
          Ql(e, e.return), Ye(
            e,
            a
          );
          break;
        case 7:
          Ql(e, e.return);
        default:
          Ye(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Rt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Rt(
            u,
            n,
            e
          ), Xu(4, n);
          break;
        case 1:
          if (Rt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (g) {
              ul(a, a.return, g);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var i = a.stateNode;
            try {
              var r = u.shared.hiddenCallbacks;
              if (r !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < r.length; u++)
                  W0(r[u], i);
            } catch (g) {
              ul(a, a.return, g);
            }
          }
          f && c & 64 && fv(n), Lt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && vv(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || mv(n), Rt(
            u,
            n,
            e
          ), f && a === null && c & 4 && hi(n), Lt(n, n.return);
          break;
        case 6:
          mv(n);
          break;
        case 26:
          i = n.stateNode, n.memoizedState !== null || i === null || Cl || sm(
            Fu(i.ownerDocument),
            n.type,
            i
          ), Rt(
            u,
            n,
            e
          ), f && a === null && c & 4 && hi(n), Lt(n, n.return);
          break;
        case 12:
          Rt(
            u,
            n,
            e
          );
          break;
        case 31:
          Rt(
            u,
            n,
            e
          ), f && c & 4 && Nv(u, n);
          break;
        case 13:
          Rt(
            u,
            n,
            e
          ), f && c & 4 && Ov(u, n);
          break;
        case 22:
          n.memoizedState === null && Rt(
            u,
            n,
            e
          ), Lt(n, n.return);
          break;
        case 30:
          Rt(
            u,
            n,
            e
          ), Lt(n, n.return);
          break;
        case 7:
          Lt(n, n.return);
        default:
          Rt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Ui(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Au(e));
  }
  function Ci(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Au(l));
  }
  function Ot(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Dv(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && hv(t);
  }
  function Dv(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && mc(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ot(
          l,
          t,
          e,
          a
        ), n & 2048 && Xu(9, t);
        break;
      case 1:
        Ot(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Ot(
          l,
          t,
          e,
          a
        ), u && Ai && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Au(n)));
        break;
      case 12:
        if (n & 2048) {
          Ot(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var c = t.memoizedProps, f = c.id, i = c.onPostCommit;
            typeof i == "function" && i(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (r) {
            ul(t, t.return, r);
          }
        } else
          Ot(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Ot(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Ot(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && mc(f), c._visibility & 2 ? Ot(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && mc(t), c._visibility & 2 ? Ot(
          l,
          t,
          e,
          a
        ) : (c._visibility |= 2, Ka(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Ui(f, t);
        break;
      case 24:
        Ot(
          l,
          t,
          e,
          a
        ), n & 2048 && Ci(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (Jt(n.child, !0), Jt(t.child, !0))), Ot(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Ot(
          l,
          t,
          e,
          a
        );
    }
  }
  function Ka(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, f = e, i = a, r = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Ka(
            n,
            c,
            f,
            i,
            u
          ), Xu(8, c);
          break;
        case 23:
          break;
        case 22:
          var g = c.stateNode;
          c.memoizedState !== null ? g._visibility & 2 ? Ka(
            n,
            c,
            f,
            i,
            u
          ) : Vu(
            n,
            c
          ) : (g._visibility |= 2, Ka(
            n,
            c,
            f,
            i,
            u
          )), u && r & 2048 && Ui(
            c.alternate,
            c
          );
          break;
        case 24:
          Ka(
            n,
            c,
            f,
            i,
            u
          ), u && r & 2048 && Ci(c.alternate, c);
          break;
        default:
          Ka(
            n,
            c,
            f,
            i,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Vu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Vu(e, a), u & 2048 && Ui(
              a.alternate,
              a
            );
            break;
          case 24:
            Vu(e, a), u & 2048 && Ci(a.alternate, a);
            break;
          default:
            Vu(e, a);
        }
        t = t.sibling;
      }
  }
  var ya = 8192;
  function ra(l, t, e) {
    if (l.subtreeFlags & ya)
      for (l = l.child; l !== null; )
        Uv(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Uv(l, t, e) {
    switch (l.tag) {
      case 26:
        ra(
          l,
          t,
          e
        ), l.flags & ya && (l.memoizedState !== null ? xd(
          e,
          Ht,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Bs(e, l)));
        break;
      case 5:
        ra(
          l,
          t,
          e
        ), l.flags & ya && (l = l.stateNode, (t & 335544128) === t && Bs(e, l));
        break;
      case 3:
      case 4:
        var a = Ht;
        Ht = Fu(l.stateNode.containerInfo), ra(
          l,
          t,
          e
        ), Ht = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ya, ya = 16777216, ra(
          l,
          t,
          e
        ), ya = a) : ra(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ya) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, ot === null && (ot = /* @__PURE__ */ new Map()), ot.set(a, u);
        }
        ra(
          l,
          t,
          e
        );
        break;
      default:
        ra(
          l,
          t,
          e
        );
    }
  }
  function Cv(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function xu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Hl = a, Rv(
            a,
            l
          );
        }
      Cv(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Hv(l), l = l.sibling;
  }
  function Hv(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        xu(l), l.flags & 2048 && pe(9, l, l.return);
        break;
      case 3:
        xu(l);
        break;
      case 12:
        xu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yc(l)) : xu(l);
        break;
      default:
        xu(l);
    }
  }
  function yc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Hl = a, Rv(
            a,
            l
          );
        }
      Cv(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          pe(8, t, t.return), yc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, yc(t));
          break;
        default:
          yc(t);
      }
      l = l.sibling;
    }
  }
  function Rv(l, t) {
    for (; Hl !== null; ) {
      var e = Hl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          pe(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Au(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Hl = a;
      else
        l: for (e = l; Hl !== null; ) {
          a = Hl;
          var u = a.sibling, n = a.return;
          if (bv(a), a === e) {
            Hl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Hl = u;
            break l;
          }
          Hl = n;
        }
    }
  }
  var Qr = {
    getCacheForType: function(l) {
      var t = ql(Tl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return ql(Tl).controller.signal;
    }
  }, Xr = typeof WeakMap == "function" ? WeakMap : Map, ll = 0, ml = null, L = null, J = 0, al = 0, vt = null, qe = !1, Ja = !1, Hi = !1, ye = 0, gl = 0, Be = 0, da = 0, rc = 0, st = 0, wa = 0, Lu = null, kl = null, Ri = !1, dc = 0, pv = 0, hc = 1 / 0, gc = null, Ge = null, dl = 0, pt = null, ha = null, Ft = 0, pi = 0, Yi = null, Yv = null, Wa = null, $a = null, Fa = null, Ku = 0, Ec = null;
  function yt() {
    return (ll & 2) !== 0 && J !== 0 ? J & -J : D.T !== null ? Li() : Bm();
  }
  function qv() {
    if (st === 0)
      if ((J & 536870912) === 0 || V) {
        var l = sn;
        sn <<= 1, (sn & 3932160) === 0 && (sn = 262144), st = l;
      } else st = 536870912;
    return l = Bl.current, l !== null && (l.flags |= 32), st;
  }
  function ka(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = ds(
        ae(l.memoizedProps, e)
      )), $a === null && ($a = []), $a.push(t.bind(null, a));
    }
  }
  function Il(l, t, e) {
    (l === ml && (al === 2 || al === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Qe(
      l,
      J,
      st,
      !1
    )), su(l, e), ((ll & 2) === 0 || l !== ml) && (l === ml && ((ll & 2) === 0 && (da |= e), gl === 4 && Qe(
      l,
      J,
      st,
      !1
    )), kt(l));
  }
  function Bv(l, t, e) {
    if ((ll & 6) !== 0) throw Error(E(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || vu(l, t), u = a ? Vr(l, t) : Bi(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ja && !a && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !jr(e)) {
          u = Bi(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var c = 0;
          else
            c = l.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            l: {
              var f = l;
              u = Lu;
              var i = f.current.memoizedState.isDehydrated;
              if (i && (Ia(f, c).flags |= 256), c = Bi(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Hi && !i) {
                  f.errorRecoveryDisabledLanes |= n, da |= n, u = 4;
                  break l;
                }
                n = kl, kl = u, n !== null && (kl === null ? kl = n : kl.push.apply(
                  kl,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ia(l, 0), Qe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(E(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qe(
                a,
                t,
                st,
                !qe
              );
              break l;
            case 2:
              kl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(E(329));
          }
          if ((t & 62914560) === t && (u = dc + 300 - ut(), 10 < u)) {
            if (Qe(
              a,
              t,
              st,
              !qe
            ), rn(a, 0, !0) !== 0) break l;
            Ft = t, a.timeoutHandle = tm(
              Gv.bind(
                null,
                a,
                e,
                kl,
                gc,
                Ri,
                t,
                st,
                da,
                wa,
                qe,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Gv(
            a,
            e,
            kl,
            gc,
            Ri,
            t,
            st,
            da,
            wa,
            qe,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    kt(l);
  }
  function Gv(l, t, e, a, u, n, c, f, i, r, g, b, s, h) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, M = (n & 335544064) === n;
    if (b = null, (M || O & 8192 || (O & 16785408) === 16785408) && (b = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Zt
    }, ot = null, Uv(
      t,
      n,
      b
    ), M && (O = b, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (O.count++, O.waitingForViewTransition = !0, O = Pu.bind(O), M.finished.then(O, O))), O = (n & 62914560) === n ? dc - ut() : (n & 4194048) === n ? pv - ut() : 0, O = Ld(
      b,
      O
    ), O !== null)) {
      Ft = n, l.cancelPendingCommit = O(
        Kv.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          c,
          f,
          i,
          r,
          g,
          b,
          null,
          s,
          h
        )
      ), Qe(l, n, c, !r);
      return;
    }
    Kv(
      l,
      t,
      n,
      e,
      a,
      u,
      c,
      f,
      i,
      r,
      g,
      b
    );
  }
  function jr(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!it(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Qe(l, t, e, a) {
    t = Hm(l, t), t &= ~rc, t &= ~da, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - ct(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && pm(l, e, t);
  }
  function Sc() {
    return (ll & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function qi() {
    if (L !== null) {
      if (al === 0)
        var l = L.return;
      else
        l = L, fe = aa = null, xf(l), Qa = null, Uu = 0, l = L;
      for (; l !== null; )
        cv(l.alternate, l), l = l.return;
      L = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, od(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Ft = 0, qi(), ml = l, L = e = ne(l.current, null), J = t, al = 0, vt = null, qe = !1, Ja = vu(l, t), Hi = !1, wa = st = rc = da = Be = gl = 0, kl = Lu = null, Ri = !1, ye = Hm(l, t), Mn(), e;
  }
  function Qv(l, t) {
    j = null, D.H = In, t === Ga || t === Qn ? (t = L0(), al = 3) : t === Cf ? (t = L0(), al = 4) : al = t === ui ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, vt = t, L === null && (gl = 1, Pn(
      l,
      Tt(t, l.current)
    ));
  }
  function Xv() {
    var l = Bl.current;
    return l === null ? !0 : (J & 4194048) === J ? Zl === null : (J & 62914560) === J || (J & 536870912) !== 0 ? l === Zl : !1;
  }
  function jv() {
    var l = D.H;
    return D.H = In, l === null ? In : l;
  }
  function Zv() {
    var l = D.A;
    return D.A = Qr, l;
  }
  function Tc() {
    gl = 4, qe || (J & 4194048) !== J && Bl.current !== null || (Ja = !0), (Be & 134217727) === 0 && (da & 134217727) === 0 || ml === null || Qe(
      ml,
      J,
      st,
      !1
    );
  }
  function Bi(l, t, e) {
    var a = ll;
    ll |= 2;
    var u = jv(), n = Zv();
    (ml !== l || J !== t) && (gc = null, Ia(l, t)), t = !1;
    var c = gl;
    l: do
      try {
        if (al !== 0 && L !== null) {
          var f = L, i = vt;
          switch (al) {
            case 8:
              qi(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Bl.current === null && (t = !0);
              var r = al;
              if (al = 0, vt = null, Pa(l, f, i, r), e && Ja) {
                c = 0;
                break l;
              }
              break;
            default:
              r = al, al = 0, vt = null, Pa(l, f, i, r);
          }
        }
        Zr(), c = gl;
        break;
      } catch (g) {
        Qv(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, fe = aa = null, ll = a, D.H = u, D.A = n, L === null && (ml = null, J = 0, Mn()), c;
  }
  function Zr() {
    for (; L !== null; ) Vv(L);
  }
  function Vr(l, t) {
    var e = ll;
    ll |= 2;
    var a = jv(), u = Zv();
    ml !== l || J !== t ? (gc = null, hc = ut() + 500, Ia(l, t)) : Ja = vu(
      l,
      t
    );
    l: do
      try {
        if (al !== 0 && L !== null) {
          t = L;
          var n = vt;
          t: switch (al) {
            case 1:
              al = 0, vt = null, Pa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (V0(n)) {
                al = 0, vt = null, xv(t);
                break;
              }
              t = function() {
                al !== 2 && al !== 9 || ml !== l || (al = 7), kt(l);
              }, n.then(t, t);
              break l;
            case 3:
              al = 7;
              break l;
            case 4:
              al = 5;
              break l;
            case 7:
              V0(n) ? (al = 0, vt = null, xv(t)) : (al = 0, vt = null, Pa(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (L.tag) {
                case 26:
                  c = L.memoizedState;
                case 5:
                case 27:
                  var f = L;
                  if (c ? Ys(c) : f.stateNode.complete) {
                    al = 0, vt = null;
                    var i = f.sibling;
                    if (i !== null) L = i;
                    else {
                      var r = f.return;
                      r !== null ? (L = r, bc(r)) : L = null;
                    }
                    break t;
                  }
              }
              al = 0, vt = null, Pa(l, t, n, 5);
              break;
            case 6:
              al = 0, vt = null, Pa(l, t, n, 6);
              break;
            case 8:
              qi(), gl = 6;
              break l;
            default:
              throw Error(E(462));
          }
        }
        xr();
        break;
      } catch (g) {
        Qv(l, g);
      }
    while (!0);
    return fe = aa = null, D.H = a, D.A = u, ll = e, L !== null ? 0 : (ml = null, J = 0, Mn(), gl);
  }
  function xr() {
    for (; L !== null && !cy(); )
      Vv(L);
  }
  function Vv(l) {
    var t = uv(l.alternate, l, ye);
    l.memoizedProps = l.pendingProps, t === null ? bc(l) : L = t;
  }
  function xv(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ko(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          J
        );
        break;
      case 11:
        t = ko(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          J
        );
        break;
      case 5:
        xf(t);
        var a = t;
        a === Ul && (V ? (pn(a), a.tag === 5 && a.stateNode != null && (sl = a.stateNode)) : (pn(a), V = !0));
      default:
        cv(e, t), t = L = H0(t, ye), t = uv(e, t, ye);
    }
    l.memoizedProps = l.pendingProps, t === null ? bc(l) : L = t;
  }
  function Pa(l, t, e, a) {
    fe = aa = null, xf(t), Qa = null, Uu = 0;
    var u = t.return;
    try {
      if (Cr(
        l,
        u,
        t,
        e,
        J
      )) {
        gl = 1, Pn(
          l,
          Tt(e, l.current)
        ), L = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw L = u, n;
      gl = 1, Pn(
        l,
        Tt(e, l.current)
      ), L = null;
      return;
    }
    t.flags & 32768 ? (V || a === 1 ? l = !0 : Ja || (J & 536870912) !== 0 ? l = !1 : (qe = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Bl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Lv(t, l)) : bc(t);
  }
  function bc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Lv(
          t,
          qe
        );
        return;
      }
      l = t.return;
      var e = Yr(
        t.alternate,
        t,
        ye
      );
      if (e !== null) {
        L = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        L = t;
        return;
      }
      L = t = l;
    } while (t !== null);
    gl === 0 && (gl = 5);
  }
  function Lv(l, t) {
    do {
      var e = qr(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, L = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        L = l;
        return;
      }
      L = l = e;
    } while (l !== null);
    gl = 6, L = null;
  }
  function Kv(l, t, e, a, u, n, c, f, i, r, g, b) {
    l.cancelPendingCommit = null;
    do
      zc();
    while (dl !== 0);
    if ((ll & 6) !== 0) throw Error(E(327));
    if (t !== null) {
      if (t === l.current) throw Error(E(177));
      l === ml && (L = ml = null, J = 0), ha = t, pt = l, Ft = e, Yi = u, Yv = a, Lr(
        l,
        t,
        e,
        c,
        f,
        i,
        b
      );
    }
  }
  function Lr(l, t, e, a, u, n, c) {
    var f = t.lanes | t.childLanes;
    if (pi = f, f |= gf, hy(
      l,
      e,
      f,
      a,
      u,
      n
    ), $a = null, (e & 335544064) === e ? (Fa = Er(l), a = 10262) : (Fa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Fr(on, function() {
      return ji(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), fc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = D.T, D.T = null, u = Q.p, Q.p = 2, n = ll, ll |= 4;
      try {
        Br(l, t, e);
      } finally {
        ll = n, Q.p = u, D.T = a;
      }
    }
    dl = 1, fc ? Wa = hd(
      c,
      l.containerInfo,
      Fa,
      Gi,
      Qi,
      Jr,
      Xi,
      ji,
      Kr
    ) : (Gi(), Qi(), Xi());
  }
  function Kr(l) {
    if (dl !== 0) {
      var t = pt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Jr() {
    dl === 3 && (dl = 0, Mv(ha, pt), dl = 4);
  }
  function Gi() {
    if (dl === 1) {
      dl = 0;
      var l = pt, t = ha, e = Ft, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null;
        var u = Q.p;
        Q.p = 2;
        var n = ll;
        ll |= 4;
        try {
          Zu = oc = !1, _v(t, l, e), e = Ii;
          var c = b0(l.containerInfo), f = e.focusedElem, i = e.selectionRange;
          if (c !== f && f && f.ownerDocument && T0(
            f.ownerDocument.documentElement,
            f
          )) {
            if (i !== null && sf(f)) {
              var r = i.start, g = i.end;
              if (g === void 0 && (g = r), "selectionStart" in f)
                f.selectionStart = r, f.selectionEnd = Math.min(
                  g,
                  f.value.length
                );
              else {
                var b = f.ownerDocument || document, s = b && b.defaultView || window;
                if (s.getSelection) {
                  var h = s.getSelection(), O = f.textContent.length, M = Math.min(i.start, O), Z = i.end === void 0 ? M : Math.min(i.end, O);
                  !h.extend && M > Z && (c = Z, Z = M, M = c);
                  var y = S0(
                    f,
                    M
                  ), o = S0(
                    f,
                    Z
                  );
                  if (y && o && (h.rangeCount !== 1 || h.anchorNode !== y.node || h.anchorOffset !== y.offset || h.focusNode !== o.node || h.focusOffset !== o.offset)) {
                    var d = b.createRange();
                    d.setStart(y.node, y.offset), h.removeAllRanges(), M > Z ? (h.addRange(d), h.extend(o.node, o.offset)) : (d.setEnd(o.node, o.offset), h.addRange(d));
                  }
                }
              }
            }
            for (b = [], h = f; h = h.parentNode; )
              h.nodeType === 1 && b.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < b.length; f++) {
              var S = b[f];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          fu = !!ki, Ii = ki = null;
        } finally {
          ll = n, Q.p = u, D.T = a;
        }
      }
      l.current = t, dl = 2;
    }
  }
  function Qi() {
    if (dl === 2) {
      dl = 0;
      var l = pt, t = ha, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = D.T, D.T = null;
        var a = Q.p;
        Q.p = 2;
        var u = ll;
        ll |= 4;
        try {
          Sv(l, t.alternate, t);
        } finally {
          ll = u, Q.p = a, D.T = e;
        }
      }
      dl = 3;
    }
  }
  function Xi() {
    if (dl === 4 || dl === 3) {
      dl = 0;
      var l = Wa;
      Wa = null, fy();
      var t = pt, e = ha, a = Ft, u = Yv, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? dl = 5 : (dl = 0, ha = pt = null, Jv(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ge = null), wc(a), e = e.stateNode, nt && typeof nt.onCommitFiberRoot == "function")
        try {
          nt.onCommitFiberRoot(
            ou,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = D.T, n = Q.p, Q.p = 2, D.T = null;
        try {
          for (var c = t.onRecoverableError, f = 0; f < u.length; f++) {
            var i = u[f];
            c(i.value, {
              componentStack: i.stack
            });
          }
        } finally {
          D.T = e, Q.p = n;
        }
      }
      if (u = $a, c = Fa, Fa = null, u !== null && ($a = null, c === null && (c = []), l !== null))
        for (i = 0; i < u.length; i++)
          e = (0, u[i])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (Ft & 3) !== 0 && zc(), kt(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ec ? Ku++ : (Ku = 0, Ec = t) : (Ku = 0, Ec = null), Ju(0);
    }
  }
  function Jv(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Au(t)));
  }
  function zc() {
    return Wa !== null && (Wa.skipTransition(), Wa = null), Gi(), Qi(), Xi(), ji();
  }
  function ji() {
    if (dl !== 5) return !1;
    var l = pt, t = pi;
    pi = 0;
    var e = wc(Ft), a = D.T, u = Q.p;
    try {
      Q.p = 32 > e ? 32 : e, D.T = null, e = Yi, Yi = null;
      var n = pt, c = Ft;
      if (dl = 0, ha = pt = null, Ft = 0, (ll & 6) !== 0) throw Error(E(331));
      var f = ll;
      if (ll |= 4, Hv(n.current), Dv(
        n,
        n.current,
        c,
        e
      ), ll = f, Ju(0, !1), nt && typeof nt.onPostCommitFiberRoot == "function")
        try {
          nt.onPostCommitFiberRoot(ou, n);
        } catch {
        }
      return !0;
    } finally {
      Q.p = u, D.T = a, Jv(l, t);
    }
  }
  function wv(l, t, e) {
    t = Tt(e, t), t = ai(l.stateNode, t, 2), l = Ue(l, t, 2), l !== null && (su(l, 2), kt(l));
  }
  function ul(l, t, e) {
    if (l.tag === 3)
      wv(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          wv(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ge === null || !Ge.has(a))) {
            l = Tt(e, l), e = xo(2), a = Ue(t, e, 2), a !== null && (Lo(
              e,
              a,
              t,
              l
            ), su(a, 2), kt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zi(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Xr();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Hi = !0, u.add(e), l = wr.bind(null, l, t, e), t.then(l, l));
  }
  function wr(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, ml === l && (J & e) === e && ((gl === 4 || gl === 3 && (J & 62914560) === J && 300 > ut() - dc) && (ll & 2) === 0 ? Ia(l, 0) : rc |= e, wa === J && (wa = 0)), kt(l);
  }
  function Wv(l, t) {
    t === 0 && (t = Rm()), l = la(l, t), l !== null && (su(l, t), kt(l));
  }
  function Wr(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Wv(l, e);
  }
  function $r(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(E(314));
    }
    a !== null && a.delete(t), Wv(l, e);
  }
  function Fr(l, t) {
    return xc(l, t);
  }
  var lu = null, tu = null, Vi = !1, Nc = !1, xi = !1, Xe = 0;
  function kt(l) {
    l !== tu && l.next === null && (tu === null ? lu = tu = l : tu = tu.next = l), Nc = !0, Vi || (Vi = !0, Ir());
  }
  function Ju(l, t) {
    if (!xi && Nc) {
      xi = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - ct(42 | l) + 1) - 1, n &= u & ~(c & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, Iv(a, n));
          } else
            n = J, n = rn(
              a,
              a === ml ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || vu(a, n) || (e = !0, Iv(a, n));
          a = a.next;
        }
      while (e);
      xi = !1;
    }
  }
  function kr() {
    $v();
  }
  function $v() {
    Nc = Vi = !1;
    var l = 0;
    Xe !== 0 && md() && (l = Xe);
    for (var t = ut(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = Fv(a, t);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (tu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Nc = !0)), a = u;
    }
    dl !== 0 && dl !== 5 || Ju(l), Xe !== 0 && (Xe = 0);
  }
  function Fv(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - ct(n), f = 1 << c, i = u[c];
      i === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[c] = dy(f, t)) : i <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = ml, e = J, e = rn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (al === 2 || al === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Lc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || vu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Lc(a), wc(e)) {
        case 2:
        case 8:
          e = Um;
          break;
        case 32:
          e = on;
          break;
        case 268435456:
          e = Cm;
          break;
        default:
          e = on;
      }
      return a = kv.bind(null, l), e = xc(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Lc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function kv(l, t) {
    if (dl !== 0 && dl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (zc() && l.callbackNode !== e)
      return null;
    var a = J;
    return a = rn(
      l,
      l === ml ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Bv(l, a, t), Fv(l, ut()), l.callbackNode != null && l.callbackNode === e ? kv.bind(null, l) : null);
  }
  function Iv(l, t) {
    if (zc()) return null;
    Bv(l, t, !0);
  }
  function Ir() {
    vd(function() {
      (ll & 6) !== 0 ? xc(
        Dm,
        kr
      ) : $v();
    });
  }
  function Li() {
    if (Xe === 0) {
      var l = ca;
      l === 0 && (l = vn, vn <<= 1, (vn & 261888) === 0 && (vn = 256)), Xe = l;
    }
    return Xe;
  }
  function Pv(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Sn(l);
  }
  function Pr(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = Pv(
        (u[wl] || null).action
      ), c = a.submitter;
      c && (t = (t = c[wl] || null) ? Pv(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var f = new Nn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Xe !== 0) {
                  var i = new FormData(u, c);
                  If(
                    e,
                    {
                      pending: !0,
                      data: i,
                      method: u.method,
                      action: n
                    },
                    null,
                    i
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), i = new FormData(u, c), If(
                  e,
                  {
                    pending: !0,
                    data: i,
                    method: u.method,
                    action: n
                  },
                  n,
                  i
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Ki = 0; Ki < hf.length; Ki++) {
    var Ji = hf[Ki], ld = Ji.toLowerCase(), td = Ji[0].toUpperCase() + Ji.slice(1);
    Ut(
      ld,
      "on" + td
    );
  }
  Ut(O0, "onAnimationEnd"), Ut(_0, "onAnimationIteration"), Ut(A0, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(or, "onTransitionRun"), Ut(vr, "onTransitionStart"), Ut(sr, "onTransitionCancel"), Ut(M0, "onTransitionEnd"), Na("onMouseEnter", ["mouseout", "mouseover"]), Na("onMouseLeave", ["mouseout", "mouseover"]), Na("onPointerEnter", ["pointerout", "pointerover"]), Na("onPointerLeave", ["pointerout", "pointerover"]), ke(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ke(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ke("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ke(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ke(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ke(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var wu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ed = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wu)
  );
  function ls(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var f = a[c], i = f.instance, r = f.currentTarget;
            if (f = f.listener, i !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = r;
            try {
              n(u);
            } catch (g) {
              An(g);
            }
            u.currentTarget = null, n = i;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (f = a[c], i = f.instance, r = f.currentTarget, f = f.listener, i !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = r;
            try {
              n(u);
            } catch (g) {
              An(g);
            }
            u.currentTarget = null, n = i;
          }
      }
    }
  }
  function K(l, t) {
    var e = t[Qm];
    e === void 0 && (e = t[Qm] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (ts(t, l, 2, !1), e.add(a));
  }
  function wi(l, t, e) {
    var a = 0;
    t && (a |= 4), ts(
      e,
      l,
      a,
      t
    );
  }
  var Oc = "_reactListening" + Math.random().toString(36).slice(2);
  function Wi(l) {
    if (!l[Oc]) {
      l[Oc] = !0, Zm.forEach(function(e) {
        e !== "selectionchange" && (ed.has(e) || wi(e, !1, l), wi(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Oc] || (t[Oc] = !0, wi("selectionchange", !1, t));
    }
  }
  function ts(l, t, e, a) {
    switch (Ls(t)) {
      case 2:
        var u = Wd;
        break;
      case 8:
        u = $d;
        break;
      default:
        u = rm;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !tf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function $i(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var i = c.tag;
              if ((i === 3 || i === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = Fe(f), c === null) return;
            if (i = c.tag, i === 5 || i === 6 || i === 26 || i === 27) {
              a = n = c;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    l0(function() {
      var r = n, g = Pc(e), b = [];
      l: {
        var s = D0.get(l);
        if (s !== void 0) {
          var h = Nn, O = l;
          switch (l) {
            case "keypress":
              if (bn(e) === 0) break l;
            case "keydown":
            case "keyup":
              h = jy;
              break;
            case "focusin":
              O = "focus", h = nf;
              break;
            case "focusout":
              O = "blur", h = nf;
              break;
            case "beforeblur":
            case "afterblur":
              h = nf;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = a0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = Dy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = Ky;
              break;
            case O0:
            case _0:
            case A0:
              h = Hy;
              break;
            case M0:
              h = wy;
              break;
            case "scroll":
            case "scrollend":
              h = Ay;
              break;
            case "wheel":
              h = $y;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = py;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = n0;
              break;
            case "submit":
              h = xy;
              break;
            case "toggle":
            case "beforetoggle":
              h = ky;
          }
          var M = (t & 4) !== 0, Z = !M && (l === "scroll" || l === "scrollend"), y = M ? s !== null ? s + "Capture" : null : s;
          M = [];
          for (var o = r, d; o !== null; ) {
            var S = o;
            if (d = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || d === null || y === null || (S = du(o, y), S != null && M.push(
              Wu(o, S, d)
            )), Z) break;
            o = o.return;
          }
          0 < M.length && (s = new h(
            s,
            O,
            null,
            e,
            g
          ), b.push({ event: s, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", h && e !== Ic && (O = e.relatedTarget || e.fromElement) && (Fe(O) || O[Ta]))
            break l;
          (s || h) && (O = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, s ? (h = e.relatedTarget || e.toElement, s = r, h = h ? Fe(h) : null, h !== null && (Z = Mt(h), M = h.tag, h !== Z || M !== 5 && M !== 27 && M !== 6) && (h = null)) : (s = null, h = r), s !== h && (M = a0, S = "onMouseLeave", y = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (M = n0, S = "onPointerLeave", y = "onPointerEnter", o = "pointer"), Z = s == null ? O : ru(s), d = h == null ? O : ru(h), O = new M(
            S,
            o + "leave",
            s,
            e,
            g
          ), O.target = Z, O.relatedTarget = d, S = null, Fe(g) === r && (M = new M(
            y,
            o + "enter",
            h,
            e,
            g
          ), M.target = d, M.relatedTarget = Z, S = M), Z = S, M = s && h ? et(
            s,
            h,
            ad
          ) : null, s !== null && es(
            b,
            O,
            s,
            M,
            !1
          ), h !== null && Z !== null && es(
            b,
            Z,
            h,
            M,
            !0
          )));
        }
        l: {
          if (s = r ? ru(r) : window, h = s.nodeName && s.nodeName.toLowerCase(), h === "select" || h === "input" && s.type === "file")
            var A = y0;
          else if (v0(s))
            if (r0)
              A = fr;
            else {
              A = nr;
              var w = ur;
            }
          else
            h = s.nodeName, !h || h.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && kc(r.elementType) && (A = y0) : A = cr;
          if (A && (A = A(l, r))) {
            s0(
              b,
              A,
              e,
              g
            );
            break l;
          }
          w && w(l, s, r);
        }
        switch (w = r ? ru(r) : window, l) {
          case "focusin":
            (v0(w) || w.contentEditable === "true") && (Ua = w, yf = r, Nu = null);
            break;
          case "focusout":
            Nu = yf = Ua = null;
            break;
          case "mousedown":
            rf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            rf = !1, z0(b, e, g);
            break;
          case "selectionchange":
            if (mr) break;
          case "keydown":
          case "keyup":
            z0(b, e, g);
        }
        var U;
        if (ff)
          l: {
            switch (l) {
              case "compositionstart":
                var p = "onCompositionStart";
                break l;
              case "compositionend":
                p = "onCompositionEnd";
                break l;
              case "compositionupdate":
                p = "onCompositionUpdate";
                break l;
            }
            p = void 0;
          }
        else
          Da ? m0(l, e) && (p = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (p = "onCompositionStart");
        p && (c0 && e.locale !== "ko" && (Da || p !== "onCompositionStart" ? p === "onCompositionEnd" && Da && (U = t0()) : (Te = g, ef = "value" in Te ? Te.value : Te.textContent, Da = !0)), w = _c(r, p), 0 < w.length && (p = new u0(
          p,
          l,
          null,
          e,
          g
        ), b.push({ event: p, listeners: w }), U ? p.data = U : (U = o0(e), U !== null && (p.data = U)))), (U = Py ? lr(l, e) : tr(l, e)) && (p = _c(r, "onBeforeInput"), 0 < p.length && (w = new u0(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          g
        ), b.push({
          event: w,
          listeners: p
        }), w.data = U)), Pr(
          b,
          l,
          r,
          e,
          g
        );
      }
      ls(b, t);
    });
  }
  function Wu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function _c(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = du(l, e), u != null && a.unshift(
        Wu(l, u, n)
      ), u = du(l, t), u != null && a.push(
        Wu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function ad(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function es(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var f = e, i = f.alternate, r = f.stateNode;
      if (f = f.tag, i !== null && i === a) break;
      f !== 5 && f !== 26 && f !== 27 || r === null || (i = r, u ? (r = du(e, n), r != null && c.unshift(
        Wu(e, r, i)
      )) : u || (r = du(e, n), r != null && c.push(
        Wu(e, r, i)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var ud = /\r\n?/g, nd = /\u0000|\uFFFD/g;
  function as(l) {
    return (typeof l == "string" ? l : "" + l).replace(ud, `
`).replace(nd, "");
  }
  function us(l, t) {
    return t = as(t), as(l) === t;
  }
  function nl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || _a(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && _a(l, "" + a);
        else return;
        break;
      case "className":
        En(l, "class", a);
        break;
      case "tabIndex":
        En(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(l, e, a);
        break;
      case "style":
        Im(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Sn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && nl(l, t, "name", u.name, u, null), nl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), nl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), nl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (nl(l, t, "encType", u.encType, u, null), nl(l, t, "method", u.method, u, null), nl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Sn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "onScroll":
        a != null && K("scroll", l);
        return;
      case "onScrollEnd":
        a != null && K("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(E(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(E(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Sn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        K("beforetoggle", l), K("toggle", l), gn(l, "popover", a);
        break;
      case "xlinkActuate":
        te(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        te(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        te(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        te(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        te(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        te(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        te(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        te(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        te(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        gn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Oy.get(e) || e, gn(l, e, a);
        else return;
    }
    k = !0;
  }
  function Fi(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        Im(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(E(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(E(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") _a(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          _a(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && K("scroll", l);
        return;
      case "onScrollEnd":
        a != null && K("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Vm.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[wl] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            k = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : gn(l, e, a);
          }
        return;
    }
    k = !0;
  }
  function Xl(l, t, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        K("error", l), K("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var c = e[n];
            if (c != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(E(137, t));
                default:
                  nl(l, t, n, c, e, null);
              }
          }
        u && nl(l, t, "srcSet", e.srcSet, e, null), a && nl(l, t, "src", e.src, e, null);
        return;
      case "input":
        K("invalid", l);
        var f = n = c = u = null, i = null, r = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var g = e[a];
            if (g != null)
              switch (a) {
                case "name":
                  u = g;
                  break;
                case "type":
                  c = g;
                  break;
                case "checked":
                  i = g;
                  break;
                case "defaultChecked":
                  r = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  f = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(E(137, t));
                  break;
                default:
                  nl(l, t, a, g, e, null);
              }
          }
        Wm(
          l,
          n,
          f,
          i,
          r,
          c,
          u,
          !1
        );
        return;
      case "select":
        K("invalid", l), a = c = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                c = f;
                break;
              case "multiple":
                a = f;
              default:
                nl(l, t, u, f, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? Oa(l, !!a, t, !1) : e != null && Oa(l, !!a, e, !0);
        return;
      case "textarea":
        K("invalid", l), n = u = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (f = e[c], f != null))
            switch (c) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(E(91));
                break;
              default:
                nl(l, t, c, f, e, null);
            }
        Fm(l, a, u, n);
        return;
      case "option":
        for (i in e)
          e.hasOwnProperty(i) && (a = e[i], a != null) && (i === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : nl(l, t, i, a, e, null));
        return;
      case "dialog":
        K("beforetoggle", l), K("toggle", l), K("cancel", l), K("close", l);
        break;
      case "iframe":
      case "object":
        K("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < wu.length; a++)
          K(wu[a], l);
        break;
      case "image":
        K("error", l), K("load", l);
        break;
      case "details":
        K("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        K("error", l), K("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (r in e)
          if (e.hasOwnProperty(r) && (a = e[r], a != null))
            switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(E(137, t));
              default:
                nl(l, t, r, a, e, null);
            }
        return;
      default:
        if (kc(t)) {
          for (g in e)
            e.hasOwnProperty(g) && (a = e[g], a !== void 0 && Fi(
              l,
              t,
              g,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && nl(l, t, f, a, e, null));
  }
  var cd = {};
  function fd(l, t, e, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, c = null, f = null, i = null, r = null, g = null;
        for (h in e) {
          var b = e[h];
          if (e.hasOwnProperty(h) && b != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                i = b;
              default:
                a.hasOwnProperty(h) || nl(l, t, h, null, a, b);
            }
        }
        for (var s in a) {
          var h = a[s];
          if (b = e[s], a.hasOwnProperty(s) && (h != null || b != null))
            switch (s) {
              case "type":
                h !== b && (k = !0), n = h;
                break;
              case "name":
                h !== b && (k = !0), u = h;
                break;
              case "checked":
                h !== b && (k = !0), r = h;
                break;
              case "defaultChecked":
                h !== b && (k = !0), g = h;
                break;
              case "value":
                h !== b && (k = !0), c = h;
                break;
              case "defaultValue":
                h !== b && (k = !0), f = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(E(137, t));
                break;
              default:
                h !== b && nl(
                  l,
                  t,
                  s,
                  h,
                  a,
                  b
                );
            }
        }
        $c(
          l,
          c,
          f,
          i,
          r,
          g,
          n,
          u
        );
        return;
      case "select":
        h = c = f = s = null;
        for (n in e)
          if (i = e[n], e.hasOwnProperty(n) && i != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = i;
              default:
                a.hasOwnProperty(n) || nl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  i
                );
            }
        for (u in a)
          if (n = a[u], i = e[u], a.hasOwnProperty(u) && (n != null || i != null))
            switch (u) {
              case "value":
                n !== i && (k = !0), s = n;
                break;
              case "defaultValue":
                n !== i && (k = !0), f = n;
                break;
              case "multiple":
                n !== i && (k = !0), c = n;
              default:
                n !== i && nl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  i
                );
            }
        t = f, e = c, a = h, s != null ? Oa(l, !!e, s, !1) : !!a != !!e && (t != null ? Oa(l, !!e, t, !0) : Oa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        h = s = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                nl(l, t, f, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (k = !0), s = u;
                break;
              case "defaultValue":
                u !== n && (k = !0), h = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(E(91));
                break;
              default:
                u !== n && nl(l, t, c, u, a, n);
            }
        $m(l, s, h);
        return;
      case "option":
        for (var O in e)
          s = e[O], e.hasOwnProperty(O) && s != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : nl(
            l,
            t,
            O,
            null,
            a,
            s
          ));
        for (i in a)
          s = a[i], h = e[i], a.hasOwnProperty(i) && s !== h && (s != null || h != null) && (i === "selected" ? (s !== h && (k = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : nl(
            l,
            t,
            i,
            s,
            a,
            h
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var M in e)
          s = e[M], e.hasOwnProperty(M) && s != null && !a.hasOwnProperty(M) && nl(l, t, M, null, a, s);
        for (r in a)
          if (s = a[r], h = e[r], a.hasOwnProperty(r) && s !== h && (s != null || h != null))
            switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(E(137, t));
                break;
              default:
                nl(
                  l,
                  t,
                  r,
                  s,
                  a,
                  h
                );
            }
        return;
      default:
        if (kc(t)) {
          for (var Z in e)
            s = e[Z], e.hasOwnProperty(Z) && s !== void 0 && !a.hasOwnProperty(Z) && Fi(
              l,
              t,
              Z,
              void 0,
              a,
              s
            );
          for (g in a)
            s = a[g], h = e[g], !a.hasOwnProperty(g) || s === h || s === void 0 && h === void 0 || Fi(
              l,
              t,
              g,
              s,
              a,
              h
            );
          return;
        }
    }
    for (var y in e)
      s = e[y], e.hasOwnProperty(y) && s != null && !a.hasOwnProperty(y) && nl(l, t, y, null, a, s);
    for (b in a)
      s = a[b], h = e[b], !a.hasOwnProperty(b) || s === h || s == null && h == null || nl(l, t, b, s, a, h);
  }
  function ns(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function id() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, f = u.duration;
        if (n && f && ns(c)) {
          for (c = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var i = e[a], r = i.startTime;
            if (r > f) break;
            var g = i.transferSize, b = i.initiatorType;
            g && ns(b) && (i = i.responseEnd, c += g * (i < f ? 1 : (f - r) / (i - r)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ki = null, Ii = null;
  function $u(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function cs(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fs(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function is(l, t, e, a) {
    return e = $u(
      e
    ).createElement(l), e[Yl] = a, e[wl] = t, Xl(e, l, t), Dl(e), e;
  }
  function Pi(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var lm = null;
  function md() {
    var l = window.event;
    return l && l.type === "popstate" ? l === lm ? !1 : (lm = l, !0) : (lm = null, !1);
  }
  var tm = typeof setTimeout == "function" ? setTimeout : void 0, od = typeof clearTimeout == "function" ? clearTimeout : void 0, ms = typeof Promise == "function" ? Promise : void 0, os = typeof requestAnimationFrame == "function" ? requestAnimationFrame : tm, vd = typeof queueMicrotask == "function" ? queueMicrotask : typeof ms < "u" ? function(l) {
    return ms.resolve(null).then(l).catch(sd);
  } : tm;
  function sd(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function je(l) {
    return l === "head";
  }
  function vs(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), iu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          mm(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, mm(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, f = n.nodeName;
            n[yu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && mm(l.ownerDocument.body);
      e = u;
    } while (e);
    iu(t);
  }
  function ss(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function ys(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function rs(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function yd(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function em(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return yd(t, e, l);
  }
  function rd(l) {
    return l.documentElement.clientHeight;
  }
  function dd(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function hd(l, t, e, a, u, n, c, f, i) {
    var r = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = r.startViewTransition({
        update: function() {
          var s = r.defaultView, h = s.navigation && s.navigation.transition, O = r.fonts.status;
          a();
          var M = [];
          if (O === "loaded" && (rd(r), r.fonts.status === "loading" && M.push(r.fonts.ready)), O = M.length, l !== null)
            for (var Z = l.suspenseyImages, y = 0, o = 0; o < Z.length; o++) {
              var d = Z[o];
              if (!d.complete) {
                var S = d.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < s.innerHeight && S.left < s.innerWidth) {
                  if (y += qs(d), y > Dc) {
                    M.length = O;
                    break;
                  }
                  d = new Promise(
                    dd.bind(d)
                  ), M.push(d);
                }
              }
            }
          if (0 < M.length)
            return s = Promise.race([
              Promise.all(M),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(u, u), (h ? Promise.allSettled([h.finished, s]) : s).then(n, n);
          if (u(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      r.__reactViewTransition = g;
      var b = [];
      return g.ready.then(
        function() {
          for (var s = r.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < s.length; h++) {
            var O = s[h], M = O.effect, Z = M.pseudoElement;
            if (Z != null && Z.startsWith("::view-transition")) {
              b.push(O), O = M.getKeyframes();
              for (var y = Z = void 0, o = !0, d = 0; d < O.length; d++) {
                var S = O[d], A = S.width;
                if (Z === void 0) Z = A;
                else if (Z !== A) {
                  o = !1;
                  break;
                }
                if (A = S.height, y === void 0) y = A;
                else if (y !== A) {
                  o = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              o && Z !== void 0 && y !== void 0 && (M.setKeyframes(O), o = getComputedStyle(
                M.target,
                M.pseudoElement
              ), o.width !== Z || o.height !== y) && (o = O[0], o.width = Z, o.height = y, o = O[O.length - 1], o.width = Z, o.height = y, M.setKeyframes(O));
            }
          }
          c();
        },
        function(s) {
          r.__reactViewTransition === g && (r.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && i(s);
          } finally {
            a(), u(), c();
          }
        }
      ), g.finished.finally(function() {
        for (var s = 0; s < b.length; s++)
          b[s].cancel();
        r.__reactViewTransition === g && (r.__reactViewTransition = null), f();
      }), g;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : x({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ga.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ds(l) {
    return {
      name: l,
      group: new ga("group", l),
      imagePair: new ga("image-pair", l),
      old: new ga("old", l),
      new: new ga("new", l)
    };
  }
  function rt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  rt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (gs(n, l, t, e) === -1) {
        var c = this, f = t;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(i) {
          c.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, i) : t.handleEvent(i);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = eu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), T(
          this._fragmentFiber.child,
          !1,
          gd,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function gd(l, t, e, a) {
    return ol(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  rt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = gs(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = eu(u.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        Ed,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Ed(l, t, e, a) {
    return ol(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function hs(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function gs(l, t, e, a) {
    if (l.length === 0) return -1;
    a = hs(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && hs(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  rt.prototype.dispatchEvent = function(l) {
    var t = Y(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ol(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, rt.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      Es,
      l,
      void 0,
      void 0
    );
  };
  function Es(l, t) {
    return l.tag === 6 ? !1 : (l = ol(l), Cd(l, t));
  }
  rt.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      am,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Es(t[e], l); e--) ;
  };
  function am(l, t) {
    return t.push(l), !1;
  }
  rt.prototype.blur = function() {
    var l = Y(
      this._fragmentFiber
    );
    l !== null && (l = ol(l), l = $u(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      Sd,
      l,
      void 0,
      void 0
    ));
  };
  function Sd(l, t) {
    return l.tag === 6 ? !1 : (l = ol(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  rt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      Td,
      l,
      void 0,
      void 0
    );
  };
  function Td(l, t) {
    return l.tag === 6 || (l = ol(l), t.observe(l)), !1;
  }
  rt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        bd,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Yt.length; e++) {
        var a = Yt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Yt[t++] = a;
      }
      Yt.length = t;
    }
  };
  function bd(l, t) {
    return l.tag === 6 || (l = ol(l), t.unobserve(l)), !1;
  }
  var Yt = [], um = !1;
  function zd(l, t, e) {
    Yt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), um || (um = !0, Hd(function() {
      um = !1;
      var a = Yt;
      Yt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  rt.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Nd,
      l,
      void 0,
      void 0
    ), l;
  };
  function Nd(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = ol(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  rt.prototype.getRootNode = function(l) {
    var t = Y(
      this._fragmentFiber
    );
    return t === null ? this : ol(t).getRootNode(l);
  }, rt.prototype.compareDocumentPosition = function(l) {
    var t = Y(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      am,
      e,
      void 0,
      void 0
    );
    var a = ol(t);
    if (e.length === 0) {
      if (e = a, Al(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = lt(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = ol(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ol(e[0]), u = ol(e[e.length - 1]);
    var n = Al(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), i = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || i || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Od(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Od(l, t, e, a, u) {
    var n = Fe(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = Y(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = et(
      e,
      n,
      Gt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Je,
      n,
      e
    ), n = dt, dt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = et(
      a,
      n,
      Gt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Bt,
      n,
      a
    ), n = dt, tt = dt = null, t = n !== null)), t) : !1;
  }
  function Ss(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  rt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(E(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      am,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = lt(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || Y(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = ol(a), Ss(l, e);
        return;
      }
      if (a = ol(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = ol(u), Ss(u, e)) : ol(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function _d(l, t) {
    return l = ol(l), Ts(l, t), !1;
  }
  function Ts(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function bs(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, f = 0; f < Yt.length; f++) {
        var i = Yt[f];
        (i.fragmentInstance !== t || i.observer !== n || i.instance !== l) && (Yt[c++] = i);
      }
      Yt.length = c, n.observe(l);
    }), Ts(l, t));
  }
  function Ad(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? zd(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function nm(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          nm(e), hn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function Md(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[yu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = _t(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Dd(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = _t(l.nextSibling), l === null)) return null;
    return l;
  }
  function zs(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = _t(l.nextSibling), l === null)) return null;
    return l;
  }
  function cm(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function fm(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Ud(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function _t(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var im = null;
  function Ns(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return _t(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Os(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Cd(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Hd(l) {
    os(function() {
      os(function(t) {
        return l(t);
      });
    });
  }
  function _s(l, t, e) {
    switch (t = $u(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(E(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(E(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(E(454));
        return l;
      default:
        throw Error(E(451));
    }
  }
  function As(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && nl(l, t, a, null, cd, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Zt && (l.onclick = null), hn(l);
  }
  function mm(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hn(l);
  }
  var At = /* @__PURE__ */ new Map(), Ms = /* @__PURE__ */ new Set();
  function Fu(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var re = Q.d;
  Q.d = {
    f: Rd,
    r: pd,
    D: Yd,
    C: qd,
    L: Bd,
    m: Gd,
    X: Xd,
    S: Qd,
    M: jd
  };
  function Rd() {
    var l = re.f(), t = Sc();
    return l || t;
  }
  function pd(l) {
    var t = ba(l);
    t !== null && t.tag === 5 && t.type === "form" ? Uo(t) : re.r(l);
  }
  var au = typeof document > "u" ? null : document;
  function Ds(l, t, e) {
    var a = au;
    if (a && typeof t == "string" && t) {
      var u = Et(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Ms.has(u) || (Ms.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Xl(t, "link", l), Dl(t), a.head.appendChild(t)));
    }
  }
  function Yd(l) {
    re.D(l), Ds("dns-prefetch", l, null);
  }
  function qd(l, t) {
    re.C(l, t), Ds("preconnect", l, t);
  }
  function Bd(l, t, e) {
    re.L(l, t, e);
    var a = au;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Et(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Et(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Et(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Et(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = uu(l);
          break;
        case "script":
          n = nu(l);
      }
      if (!(At.has(n) || (l = x(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), At.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(ku(n)) || t === "script" && a.querySelector(Iu(n))))) {
        var c = a.createElement("link");
        Xl(c, "link", l), t === "style" && (c[dn] = !0, c.onload = c.onerror = function() {
          jm(c);
        }), Dl(c), a.head.appendChild(c);
      }
    }
  }
  function Gd(l, t) {
    re.m(l, t);
    var e = au;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Et(a) + '"][href="' + Et(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = nu(l);
      }
      if (!At.has(n) && (l = x({ rel: "modulepreload", href: l }, t), At.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Iu(n)))
              return;
        }
        a = e.createElement("link"), Xl(a, "link", l), Dl(a), e.head.appendChild(a);
      }
    }
  }
  function Qd(l, t, e) {
    re.S(l, t, e);
    var a = au;
    if (a && l) {
      var u = za(a).hoistableStyles, n = uu(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          ku(n)
        ))
          f.loading = 5;
        else {
          l = x(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = At.get(n)) && om(l, e);
          var i = c = a.createElement("link");
          Dl(i), Xl(i, "link", l), i._p = new Promise(function(r, g) {
            i.onload = r, i.onerror = g;
          }), i.addEventListener("load", function() {
            f.loading |= 1;
          }), i.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Ac(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: f
        }, u.set(n, c);
      }
    }
  }
  function Xd(l, t) {
    re.X(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Iu(u)), n || (l = x({ src: l, async: !0 }, t), (t = At.get(u)) && vm(l, t), n = e.createElement("script"), Dl(n), Xl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function jd(l, t) {
    re.M(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Iu(u)), n || (l = x({ src: l, async: !0, type: "module" }, t), (t = At.get(u)) && vm(l, t), n = e.createElement("script"), Dl(n), Xl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Us(l, t, e, a) {
    var u = (u = ge.current) ? Fu(u) : null;
    if (!u) throw Error(E(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = uu(e.href), t = za(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = uu(e.href);
          var n = za(
            u
          ).hoistableStyles, c = n.get(l);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, c), (n = u.querySelector(
            ku(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = At.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, At.set(l, n)), Zd(
            u,
            l,
            n,
            c.state
          ))), t && a === null)
            throw Error(E(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(E(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = nu(e), t = za(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(E(444, l));
    }
  }
  function uu(l) {
    return 'href="' + Et(l) + '"';
  }
  function ku(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Cs(l) {
    return x({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Zd(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[dn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[dn] = !0, t.onload = t.onerror = jm.bind(null, t), Xl(t, "link", e), Dl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function nu(l) {
    return '[src="' + Et(l) + '"]';
  }
  function Iu(l) {
    return "script[async]" + l;
  }
  function Hs(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Et(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Dl(a), a;
          var u = x({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Dl(a), Xl(a, "style", u), Ac(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = uu(e.href);
          var n = l.querySelector(
            ku(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Dl(n), n;
          a = Cs(e), (u = At.get(u)) && om(a, u), n = (l.ownerDocument || l).createElement("link"), Dl(n);
          var c = n;
          return c._p = new Promise(function(f, i) {
            c.onload = f, c.onerror = i;
          }), Xl(n, "link", a), t.state.loading |= 4, Ac(n, e.precedence, l), t.instance = n;
        case "script":
          return n = nu(e.src), (u = l.querySelector(
            Iu(n)
          )) ? (t.instance = u, Dl(u), u) : (a = e, (u = At.get(n)) && (a = x({}, e), vm(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Dl(u), Xl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(E(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ac(a, e.precedence, l));
    return t.instance;
  }
  function Ac(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var f = a[c];
      if (f.dataset.precedence === t) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function om(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function vm(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Mc = null;
  function Rs(l, t, e) {
    if (Mc === null) {
      var a = /* @__PURE__ */ new Map(), u = Mc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Mc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[yu] || n[Yl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var f = a.get(c);
        f ? f.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function sm(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Vd(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function ps(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ys(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function qs(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bs(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += qs(t), l.suspenseyImages.push(t)), l = Kd.bind(l), t.decode().then(l, l));
  }
  function xd(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = uu(a.href), n = t.querySelector(
          ku(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Pu.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Dl(n);
          return;
        }
        n = t.ownerDocument || t, a = Cs(a), (u = At.get(u)) && om(a, u), n = n.createElement("link"), Dl(n);
        var c = n;
        c._p = new Promise(function(f, i) {
          c.onload = f, c.onerror = i;
        }), Xl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Pu.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Dc = 0;
  function Ld(l, t) {
    return l.stylesheets && l.count === 0 && Cc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Cc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Dc === 0 && (Dc = 62500 * id());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Cc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Dc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Gs(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Cc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function Pu() {
    this.count--, Gs(this);
  }
  function Kd() {
    this.imgCount--, Gs(this);
  }
  var Uc = null;
  function Cc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Uc = /* @__PURE__ */ new Map(), t.forEach(Jd, l), Uc = null, Pu.call(l));
  }
  function Jd(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Uc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Uc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = Pu.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var cu = {
    $$typeof: Ml,
    Provider: null,
    Consumer: null,
    _currentValue: Pt,
    _currentValue2: Pt,
    _threadCount: 0
  };
  function wd(l, t, e, a, u, n, c, f, i) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Kc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kc(0), this.hiddenUpdates = Kc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Qs(l, t, e, a, u, n, c, f, i, r, g, b) {
    return l = new wd(
      l,
      t,
      e,
      c,
      i,
      r,
      g,
      b,
      f
    ), t = 1, n === !0 && (t |= 24), n = Wl(3, null, null, t), l.current = n, n.stateNode = l, t = Mf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Hf(n), l;
  }
  function Xs(l) {
    return l ? (l = Ra, l) : Ra;
  }
  function js(l, t, e, a, u, n) {
    u = Xs(u), a.context === null ? a.context = u : a.pendingContext = u, a = De(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Ue(l, a, t), e !== null && (Il(e, l, t), Cu(e, l, t));
  }
  function Zs(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function ym(l, t) {
    Zs(l, t), (l = l.alternate) && Zs(l, t);
  }
  function Vs(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && Il(t, l, 67108864), ym(l, 67108864);
    }
  }
  function xs(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = yt();
      t = Jc(t);
      var e = la(l, t);
      e !== null && Il(e, l, t), ym(l, t);
    }
  }
  var fu = !0;
  function Wd(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = Q.p;
    try {
      Q.p = 2, rm(l, t, e, a);
    } finally {
      Q.p = n, D.T = u;
    }
  }
  function $d(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = Q.p;
    try {
      Q.p = 8, rm(l, t, e, a);
    } finally {
      Q.p = n, D.T = u;
    }
  }
  function rm(l, t, e, a) {
    if (fu) {
      var u = dm(a);
      if (u === null)
        $i(
          l,
          t,
          a,
          Hc,
          e
        ), Ks(l, a);
      else if (kd(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Ks(l, a), t & 4 && -1 < Fd.indexOf(l)) {
        for (; u !== null; ) {
          var n = ba(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = $e(n.pendingLanes);
                  if (c !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var i = 1 << 31 - ct(c);
                      f.entanglements[1] |= i, c &= ~i;
                    }
                    kt(n), (ll & 6) === 0 && (hc = ut() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = la(n, 2), f !== null && Il(f, n, 2), Sc(), ym(n, 2);
            }
          if (n = dm(a), n === null && $i(
            l,
            t,
            a,
            Hc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        $i(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function dm(l) {
    return l = Pc(l), hm(l);
  }
  var Hc = null;
  function hm(l) {
    if (Hc = null, l = Fe(l), l !== null) {
      var t = Mt(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = qt(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = de(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Hc = l, null;
  }
  function Ls(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (iy()) {
          case Dm:
            return 2;
          case Um:
            return 8;
          case on:
          case my:
            return 32;
          case Cm:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var gm = !1, Ze = null, Ve = null, xe = null, ln = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), Le = [], Fd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ks(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ze = null;
        break;
      case "dragenter":
      case "dragleave":
        Ve = null;
        break;
      case "mouseover":
      case "mouseout":
        xe = null;
        break;
      case "pointerover":
      case "pointerout":
        ln.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        tn.delete(t.pointerId);
    }
  }
  function en(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = ba(t), t !== null && Vs(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function kd(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ze = en(
          Ze,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ve = en(
          Ve,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return xe = en(
          xe,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return ln.set(
          n,
          en(
            ln.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, tn.set(
          n,
          en(
            tn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Js(l) {
    var t = Fe(l.target);
    if (t !== null) {
      var e = Mt(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = qt(e), t !== null) {
            l.blockedOn = t, Gm(l.priority, function() {
              xs(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = de(e), t !== null) {
            l.blockedOn = t, Gm(l.priority, function() {
              xs(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Rc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = dm(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        Ic = a, e.target.dispatchEvent(a), Ic = null;
      } else
        return t = ba(e), t !== null && Vs(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function ws(l, t, e) {
    Rc(l) && e.delete(t);
  }
  function Id() {
    gm = !1, Ze !== null && Rc(Ze) && (Ze = null), Ve !== null && Rc(Ve) && (Ve = null), xe !== null && Rc(xe) && (xe = null), ln.forEach(ws), tn.forEach(ws);
  }
  function pc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, gm || (gm = !0, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      Id
    )));
  }
  var Yc = null;
  function Ws(l) {
    Yc !== l && (Yc = l, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      function() {
        Yc === l && (Yc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (hm(a || e) === null)
              continue;
            break;
          }
          var n = ba(e);
          n !== null && (l.splice(t, 3), t -= 3, If(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function iu(l) {
    function t(i) {
      return pc(i, l);
    }
    Ze !== null && pc(Ze, l), Ve !== null && pc(Ve, l), xe !== null && pc(xe, l), ln.forEach(t), tn.forEach(t);
    for (var e = 0; e < Le.length; e++) {
      var a = Le[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Le.length && (e = Le[0], e.blockedOn === null); )
      Js(e), e.blockedOn === null && Le.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[wl] || null;
        if (typeof n == "function")
          c || Ws(e);
        else if (c) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[wl] || null)
              f = c.formAction;
            else if (hm(u) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), Ws(e);
        }
      }
  }
  function $s() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(c) {
            return u = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Em(l) {
    this._internalRoot = l;
  }
  qc.prototype.render = Em.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(E(409));
    var e = t.current, a = yt();
    js(e, a, l, t, null, null);
  }, qc.prototype.unmount = Em.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      js(l.current, 2, null, l, null, null), Sc(), t[Ta] = null;
    }
  };
  function qc(l) {
    this._internalRoot = l;
  }
  qc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Bm();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Le.length && t !== 0 && t < Le[e].priority; e++) ;
      Le.splice(e, 0, l), e === 0 && Js(l);
    }
  };
  var Fs = fl.version;
  if (Fs !== "19.3.1")
    throw Error(
      E(
        527,
        Fs,
        "19.3.1"
      )
    );
  Q.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(E(188)) : (l = Object.keys(l).join(","), Error(E(268, l)));
    return l = Rl(t), l = l !== null ? q(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Pd = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bc.isDisabled && Bc.supportsFiber)
      try {
        ou = Bc.inject(
          Pd
        ), nt = Bc;
      } catch {
      }
  }
  return an.createRoot = function(l, t) {
    if (!Pl(l)) throw Error(E(299));
    var e = !1, a = "", u = Xo, n = jo, c = Zo;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = Qs(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      c,
      $s
    ), l[Ta] = t.current, Wi(l), new Em(t);
  }, an.hydrateRoot = function(l, t, e) {
    if (!Pl(l)) throw Error(E(299));
    var a = !1, u = "", n = Xo, c = jo, f = Zo, i = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (i = e.formState)), t = Qs(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      i,
      n,
      c,
      f,
      $s
    ), t.context = Xs(null), e = t.current, a = yt(), a = Jc(a), u = De(a), u.callback = null, Ue(e, u, a), e = a, t.current.lanes = e, su(t, e), kt(t), l[Ta] = t.current, Wi(l), new qc(t);
  }, an.version = "19.3.1", an;
}
var uy;
function i1() {
  if (uy) return Tm.exports;
  uy = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (fl) {
        console.error(fl);
      }
  }
  return N(), Tm.exports = f1(), Tm.exports;
}
var m1 = i1();
function Ol({ name: N = "arrow", className: fl = "" }) {
  const R = { home: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("path", { d: "m3 10 9-7 9 7v10H5V10" }), /* @__PURE__ */ m.createElement("path", { d: "M10 20v-7h4v7" })), book: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("path", { d: "M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z" }), /* @__PURE__ */ m.createElement("path", { d: "M12 5v15" })), wallet: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("path", { d: "M3 6h17v15H3V6Zm0 0V3h14v3" }), /* @__PURE__ */ m.createElement("path", { d: "M20 11h-6v5h6" })), case: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("rect", { x: "3", y: "7", width: "18", height: "14", rx: "2" }), /* @__PURE__ */ m.createElement("path", { d: "M8 7V3h8v4M3 12h18M10 12v3h4v-3" })), arrow: /* @__PURE__ */ m.createElement("path", { d: "M5 12h14m-6-6 6 6-6 6" }), spark: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("path", { d: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z" }), /* @__PURE__ */ m.createElement("path", { d: "M20 2v4m-2-2h4" })), shield: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("path", { d: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" }), /* @__PURE__ */ m.createElement("path", { d: "m8 12 3 3 5-6" })), search: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("circle", { cx: "10.5", cy: "10.5", r: "6.5" }), /* @__PURE__ */ m.createElement("path", { d: "m16 16 5 5" })), check: /* @__PURE__ */ m.createElement("path", { d: "m5 12 4 4L19 6" }), link: /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("path", { d: "m9 15 6-6m-5-2 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 0 1-7-7l3-3" })) };
  return /* @__PURE__ */ m.createElement("svg", { className: fl, width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, R[N]);
}
const Om = ({ href: N, children: fl, secondary: R = !1 }) => /* @__PURE__ */ m.createElement("a", { href: N, className: `landing-btn ${R ? "landing-btn-secondary" : "landing-btn-primary"}` }, fl, /* @__PURE__ */ m.createElement(Ol, null));
function un({ className: N = "", children: fl }) {
  return /* @__PURE__ */ m.createElement("article", { className: `bento-card bg-white/70 backdrop-blur-md border border-slate-200/80 ${N}` }, fl);
}
function o1() {
  return /* @__PURE__ */ m.createElement("div", { className: "chat-preview", "aria-label": "AI 상담 화면 예시" }, /* @__PURE__ */ m.createElement("div", { className: "mock-toolbar" }, /* @__PURE__ */ m.createElement("span", { className: "status-dot" }), " 지원ON AI ", /* @__PURE__ */ m.createElement("span", { className: "ml-auto text-slate-500" }, "화면 예시")), /* @__PURE__ */ m.createElement("div", { className: "mock-chat-user" }, "이사 준비 중인데, 주거 지원을 찾고 싶어요."), /* @__PURE__ */ m.createElement("div", { className: "mock-chat-answer" }, /* @__PURE__ */ m.createElement("span", { className: "ai-avatar" }, /* @__PURE__ */ m.createElement(Ol, { name: "spark" })), /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("strong", null, "함께 필요한 지원을 살펴볼게요."), /* @__PURE__ */ m.createElement("p", null, "저장된 정보를 참고하고, 필요한 내용만 하나씩 확인해 드릴게요."), /* @__PURE__ */ m.createElement("span", { className: "mock-tag" }, /* @__PURE__ */ m.createElement(Ol, { name: "check" }), "내 정보는 확인 후 저장"))), /* @__PURE__ */ m.createElement("div", { className: "mock-input" }, "어떤 도움이 필요하세요?", /* @__PURE__ */ m.createElement("span", null, "↑")));
}
function v1() {
  return /* @__PURE__ */ m.createElement("svg", { className: "orbit-art", viewBox: "0 0 440 260", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ m.createElement("defs", null, /* @__PURE__ */ m.createElement("radialGradient", { id: "orbitGlow" }, /* @__PURE__ */ m.createElement("stop", { stopColor: "#9bcbbd", stopOpacity: ".18" }), /* @__PURE__ */ m.createElement("stop", { offset: "1", stopColor: "#9bcbbd", stopOpacity: "0" })), /* @__PURE__ */ m.createElement("linearGradient", { id: "orbitLine" }, /* @__PURE__ */ m.createElement("stop", { stopColor: "#9bcbbd", stopOpacity: ".05" }), /* @__PURE__ */ m.createElement("stop", { offset: ".5", stopColor: "#9bcbbd", stopOpacity: ".7" }), /* @__PURE__ */ m.createElement("stop", { offset: "1", stopColor: "#9bcbbd", stopOpacity: ".05" }))), /* @__PURE__ */ m.createElement("ellipse", { cx: "220", cy: "145", rx: "180", ry: "108", fill: "url(#orbitGlow)" }), [45, 80, 115].map((N) => /* @__PURE__ */ m.createElement("ellipse", { key: N, cx: "220", cy: "145", rx: N * 1.5, ry: N * 0.65, stroke: "url(#orbitLine)", transform: "rotate(-18 220 145)" })), /* @__PURE__ */ m.createElement("circle", { cx: "220", cy: "145", r: "27", fill: "#eff5f2", stroke: "#9bcbbd", strokeOpacity: ".65" }), /* @__PURE__ */ m.createElement("path", { d: "m210 146 7 7 14-17", stroke: "#164d49", strokeWidth: "2" }), /* @__PURE__ */ m.createElement("circle", { cx: "99", cy: "160", r: "5", fill: "#e5b38e" }), /* @__PURE__ */ m.createElement("circle", { cx: "345", cy: "92", r: "4", fill: "#9bcbbd" }), /* @__PURE__ */ m.createElement("circle", { cx: "287", cy: "179", r: "3", fill: "#6b9d8a" }));
}
function s1() {
  const [N, fl] = nn.useState("주거");
  return /* @__PURE__ */ m.createElement("div", { className: "search-preview" }, /* @__PURE__ */ m.createElement("div", { className: "flex flex-wrap gap-2", "aria-label": "지원 분야 예시 선택" }, ["주거", "교육", "가족·돌봄", "창업"].map((R) => /* @__PURE__ */ m.createElement("button", { key: R, type: "button", "aria-pressed": R === N, onClick: () => fl(R), className: `category-tab ${R === N ? "is-selected" : ""}` }, R))), /* @__PURE__ */ m.createElement("div", { className: "mock-result" }, /* @__PURE__ */ m.createElement("span", { className: "mock-result-icon" }, /* @__PURE__ */ m.createElement(Ol, { name: "search" })), /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("strong", null, N, " 지원 정보"), /* @__PURE__ */ m.createElement("p", null, "관심 분야의 공고와 공식 근거를 한눈에")), /* @__PURE__ */ m.createElement(Ol, { className: "ml-auto text-slate-500" })), /* @__PURE__ */ m.createElement("a", { className: "feature-link", href: `/programs?keyword=${encodeURIComponent(N === "가족·돌봄" ? "가족" : N)}` }, N, " 지원 찾아보기 ", /* @__PURE__ */ m.createElement(Ol, null)));
}
function y1() {
  const [N, fl] = nn.useState("주거");
  return /* @__PURE__ */ m.createElement("aside", { className: "support-map", "aria-label": "관심 지원 분야 탐색" }, /* @__PURE__ */ m.createElement("div", { className: "map-heading" }, /* @__PURE__ */ m.createElement("span", null, /* @__PURE__ */ m.createElement("span", { className: "status-dot" }), " 나에게 필요한 지원 찾기"), /* @__PURE__ */ m.createElement("span", { className: "map-sample" }, "관심 분야 선택")), /* @__PURE__ */ m.createElement("div", { className: "map-canvas" }, /* @__PURE__ */ m.createElement("svg", { className: "connection-lines", viewBox: "0 0 420 280", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ m.createElement("defs", null, /* @__PURE__ */ m.createElement("linearGradient", { id: "connectionGradient" }, /* @__PURE__ */ m.createElement("stop", { stopColor: "#9ab9ad" }), /* @__PURE__ */ m.createElement("stop", { offset: "1", stopColor: "#2c6957" }))), /* @__PURE__ */ m.createElement("path", { d: "M75 74H180Q210 74 210 104V174Q210 210 250 210H350M210 138H350M210 104Q210 74 250 74H350", stroke: "url(#connectionGradient)", strokeWidth: "1.3" }), /* @__PURE__ */ m.createElement("circle", { cx: "210", cy: "138", r: "6", fill: "#e5efe9", stroke: "#2c6957" }), /* @__PURE__ */ m.createElement("circle", { cx: "75", cy: "74", r: "4", fill: "#2c6957" }), /* @__PURE__ */ m.createElement("circle", { cx: "350", cy: "74", r: "4", fill: "#2c6957" }), /* @__PURE__ */ m.createElement("circle", { cx: "350", cy: "138", r: "4", fill: "#2c6957" }), /* @__PURE__ */ m.createElement("circle", { cx: "350", cy: "210", r: "4", fill: "#2c6957" })), /* @__PURE__ */ m.createElement("div", { className: "map-me" }, /* @__PURE__ */ m.createElement(Ol, { name: "spark" }), /* @__PURE__ */ m.createElement("span", null, "나의 이야기")), /* @__PURE__ */ m.createElement("span", { className: "map-node node-a" }, "생활의 안정"), /* @__PURE__ */ m.createElement("span", { className: "map-node node-b" }, "배움의 기회"), /* @__PURE__ */ m.createElement("span", { className: "map-node node-c" }, "새로운 시작"), /* @__PURE__ */ m.createElement("span", { className: "map-footnote" }, "내 상황과 지원 정보를 잇다")), /* @__PURE__ */ m.createElement("div", { className: "map-discover" }, /* @__PURE__ */ m.createElement("p", null, "지금, 어떤 도움이 필요하세요?"), /* @__PURE__ */ m.createElement("div", { className: "map-topics", "aria-label": "먼저 살펴볼 분야" }, ["주거", "생계", "교육", "창업"].map((R) => /* @__PURE__ */ m.createElement("button", { key: R, type: "button", className: "map-topic", "aria-pressed": R === N, onClick: () => fl(R) }, /* @__PURE__ */ m.createElement(Ol, { name: R === N ? "check" : { 주거: "home", 생계: "wallet", 교육: "book", 창업: "case" }[R] }), /* @__PURE__ */ m.createElement("span", null, R)))), /* @__PURE__ */ m.createElement("a", { className: "map-search-link", href: `/programs?keyword=${encodeURIComponent(N)}` }, N, " 지원 살펴보기 ", /* @__PURE__ */ m.createElement(Ol, null))));
}
const r1 = [["어떤 지원을 찾을 수 있나요?", "생활·복지·주거·교육·가족·다문화부터 창업·기업 지원까지, 수집된 공개 자료 안에서 검색하고 추천합니다."], ["AI가 제 정보를 바로 저장하나요?", "아니요. 상담에서 나온 변경안을 확인하고, 저장할 항목을 선택해 승인했을 때만 프로필에 반영합니다."], ["추천을 받으면 지원이 확정되나요?", "추천은 관련 정보를 찾는 데 도움을 드리는 기능입니다. 최종 신청자격과 접수 기간은 반드시 해당 기관의 공식 공고에서 확인해 주세요."]];
function d1() {
  const [N, fl] = nn.useState(!1);
  return nn.useEffect(() => {
    const R = (E) => fl((E?.detail || window.SupportON?.getAuthState())?.status === "authenticated");
    return R(), document.addEventListener("supporton:auth", R), () => document.removeEventListener("supporton:auth", R);
  }, []), /* @__PURE__ */ m.createElement("div", { className: "landing-shell text-slate-700" }, /* @__PURE__ */ m.createElement("section", { className: "landing-hero relative", "aria-labelledby": "home-title" }, /* @__PURE__ */ m.createElement("div", { className: "hero-grid", "aria-hidden": "true" }), /* @__PURE__ */ m.createElement("div", { className: "hero-glow", "aria-hidden": "true" }), /* @__PURE__ */ m.createElement("div", { className: "hero-editorial-copy" }, /* @__PURE__ */ m.createElement("a", { href: "#features", className: "release-pill" }, /* @__PURE__ */ m.createElement("span", { className: "status-dot" }), " 당신의 내일에, 든든한 보탬 ", /* @__PURE__ */ m.createElement("span", { className: "pill-arrow" }, "↗")), /* @__PURE__ */ m.createElement("h1", { id: "home-title", className: "tracking-tight font-bold" }, "나에게 필요한 지원을,", /* @__PURE__ */ m.createElement("br", null), /* @__PURE__ */ m.createElement("span", null, "대화에서 찾아보세요.")), /* @__PURE__ */ m.createElement("p", { className: "hero-description" }, "생활비, 주거, 배움과 새로운 시작까지.", /* @__PURE__ */ m.createElement("br", null), "내 상황을 이야기하면 필요한 지원을 함께 찾아드려요."), /* @__PURE__ */ m.createElement("div", { className: "hero-actions flex flex-wrap gap-3" }, /* @__PURE__ */ m.createElement(Om, { href: N ? "/chat" : "/signup" }, N ? "AI와 상담 시작하기" : "내 지원 찾기 시작하기"), /* @__PURE__ */ m.createElement(Om, { href: "/programs", secondary: !0 }, "지원사업 둘러보기")), /* @__PURE__ */ m.createElement("div", { className: "hero-assurances" }, /* @__PURE__ */ m.createElement("span", null, /* @__PURE__ */ m.createElement(Ol, { name: "check" }), "공식 공고 근거 확인"), /* @__PURE__ */ m.createElement("span", null, /* @__PURE__ */ m.createElement(Ol, { name: "shield" }), "내가 승인한 정보만 저장"))), /* @__PURE__ */ m.createElement(y1, null)), /* @__PURE__ */ m.createElement("section", { className: "source-strip", "aria-label": "서비스 정보 출처" }, /* @__PURE__ */ m.createElement("span", null, "공개 자료를 바탕으로, 더 명확하게."), /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("span", null, /* @__PURE__ */ m.createElement("span", { className: "source-mark" }, "B"), "기업마당"), /* @__PURE__ */ m.createElement("span", null, /* @__PURE__ */ m.createElement("span", { className: "source-mark" }, "W"), "복지로"), /* @__PURE__ */ m.createElement("span", { className: "source-divider" }), /* @__PURE__ */ m.createElement("span", { className: "text-slate-600" }, "AI와 함께 탐색"))), /* @__PURE__ */ m.createElement("section", { id: "features", className: "features-section scroll-mt-10", "aria-labelledby": "features-title" }, /* @__PURE__ */ m.createElement("div", { className: "section-caption" }, /* @__PURE__ */ m.createElement("span", { className: "eyebrow-dark" }, "지원ON과 함께라면"), /* @__PURE__ */ m.createElement("h2", { id: "features-title", className: "tracking-tight" }, "복잡한 지원 정보,", /* @__PURE__ */ m.createElement("br", { className: "sm:hidden" }), " 단순한 경험으로."), /* @__PURE__ */ m.createElement("p", null, "찾고, 이해하고, 결정하는 과정까지. 지원ON이 함께합니다.")), /* @__PURE__ */ m.createElement("div", { className: "grid grid-cols-1 md:grid-cols-6 gap-4" }, /* @__PURE__ */ m.createElement(un, { className: "md:col-span-4 bento-chat" }, /* @__PURE__ */ m.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ m.createElement(Ol, { name: "spark" })), /* @__PURE__ */ m.createElement("span", { className: "feature-label" }, "편하게 이야기하세요"), /* @__PURE__ */ m.createElement("h3", null, "검색어 대신,", /* @__PURE__ */ m.createElement("br", null), "당신의 이야기를 들려주세요."), /* @__PURE__ */ m.createElement("p", { className: "feature-copy" }, "막막할 땐 편하게 대화하세요. 내 상황을 바탕으로", /* @__PURE__ */ m.createElement("br", { className: "hidden lg:block" }), " 필요한 정보를 정리하고 다음 단계를 함께 찾습니다."), /* @__PURE__ */ m.createElement("a", { href: "/chat", className: "feature-link" }, "AI와 상담하기 ", /* @__PURE__ */ m.createElement(Ol, null)), /* @__PURE__ */ m.createElement(o1, null)), /* @__PURE__ */ m.createElement(un, { className: "md:col-span-2 bento-match" }, /* @__PURE__ */ m.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ m.createElement(Ol, { name: "search" })), /* @__PURE__ */ m.createElement("span", { className: "feature-label" }, "내 정보에 맞는 탐색"), /* @__PURE__ */ m.createElement("h3", null, "내 상황에 맞는", /* @__PURE__ */ m.createElement("br", null), "기회를 더 가까이."), /* @__PURE__ */ m.createElement("p", { className: "feature-copy" }, "저장한 프로필과 관심 분야를 바탕으로 관련 지원을 살펴보세요."), /* @__PURE__ */ m.createElement(v1, null), /* @__PURE__ */ m.createElement("a", { href: "/recommendations", className: "feature-link relative" }, "맞춤 추천 확인하기 ", /* @__PURE__ */ m.createElement(Ol, null))), /* @__PURE__ */ m.createElement(un, { className: "md:col-span-2 bento-evidence" }, /* @__PURE__ */ m.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ m.createElement(Ol, { name: "link" })), /* @__PURE__ */ m.createElement("span", { className: "feature-label" }, "확인할 수 있는 근거"), /* @__PURE__ */ m.createElement("h3", null, "답변에는 근거를.", /* @__PURE__ */ m.createElement("br", null), "결정에는 확신을."), /* @__PURE__ */ m.createElement("p", { className: "feature-copy" }, "발췌문과 원문 링크를 함께 확인하세요. 검색된 공고 요약을 바탕으로 안내합니다."), /* @__PURE__ */ m.createElement("div", { className: "evidence-ui" }, /* @__PURE__ */ m.createElement("span", { className: "text-emerald-800 flex items-center gap-2" }, /* @__PURE__ */ m.createElement(Ol, { name: "check" }), " 공고 근거 확인"), /* @__PURE__ */ m.createElement("div", { className: "skeleton-line" }), /* @__PURE__ */ m.createElement("div", { className: "skeleton-line short" }), /* @__PURE__ */ m.createElement("span", { className: "text-xs text-slate-500" }, "첨부 원문 전체가 아닌 수집 요약 기준 · 예시"))), /* @__PURE__ */ m.createElement(un, { className: "md:col-span-4 bento-explore" }, /* @__PURE__ */ m.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ m.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ m.createElement(Ol, { name: "search" })), /* @__PURE__ */ m.createElement("span", { className: "feature-label" }, "분야별 지원 탐색")), /* @__PURE__ */ m.createElement("h3", null, "생활의 든든한 보탬부터,", /* @__PURE__ */ m.createElement("br", null), "새로운 시작의 기회까지."), /* @__PURE__ */ m.createElement("p", { className: "feature-copy" }, "생활·복지와 창업·기업 지원을 한곳에서 탐색하세요."), /* @__PURE__ */ m.createElement(s1, null)), /* @__PURE__ */ m.createElement(un, { className: "md:col-span-6 bento-privacy" }, /* @__PURE__ */ m.createElement("div", { className: "privacy-orb" }, /* @__PURE__ */ m.createElement(Ol, { name: "shield" })), /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("span", { className: "feature-label" }, "내 정보의 주인은 나"), /* @__PURE__ */ m.createElement("h3", null, "당신의 정보, 결정권도 당신에게."), /* @__PURE__ */ m.createElement("p", { className: "feature-copy" }, "AI가 제안하고, 내가 확인합니다. 프로필 변경은 선택한 항목을 승인한 후에만 저장됩니다.")), /* @__PURE__ */ m.createElement("a", { href: "/profile", className: "feature-link" }, "내 정보 관리 ", /* @__PURE__ */ m.createElement(Ol, null))))), /* @__PURE__ */ m.createElement("section", { className: "how-section", "aria-labelledby": "how-title" }, /* @__PURE__ */ m.createElement("div", { className: "section-caption" }, /* @__PURE__ */ m.createElement("span", { className: "eyebrow-dark" }, "이렇게 시작해요"), /* @__PURE__ */ m.createElement("h2", { id: "how-title" }, "시작은 가볍게, 한 단계씩.")), /* @__PURE__ */ m.createElement("ol", { className: "grid md:grid-cols-3 gap-8" }, [["01", "나의 상황 이야기하기", "가입하고 AI와 대화하며 필요한 정보를 정리해요."], ["02", "내 정보 확인하기", "변경안을 확인하고 저장할 정보만 직접 선택해요."], ["03", "관련 지원 살펴보기", "맞춤 추천을 받고 관심 공고와 공식 근거를 확인해요."]].map(([R, E, Pl]) => /* @__PURE__ */ m.createElement("li", { key: R }, /* @__PURE__ */ m.createElement("span", { className: "step-label" }, R), /* @__PURE__ */ m.createElement("h3", null, E), /* @__PURE__ */ m.createElement("p", null, Pl))))), /* @__PURE__ */ m.createElement("section", { className: "faq-section", "aria-labelledby": "faq-title" }, /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("h2", { id: "faq-title" }, "궁금한 점이", /* @__PURE__ */ m.createElement("br", null), "있으신가요?")), /* @__PURE__ */ m.createElement("div", null, r1.map(([R, E]) => /* @__PURE__ */ m.createElement("details", { key: R, className: "landing-faq" }, /* @__PURE__ */ m.createElement("summary", null, R, /* @__PURE__ */ m.createElement("span", { "aria-hidden": "true" }, "+")), /* @__PURE__ */ m.createElement("p", null, E))))), /* @__PURE__ */ m.createElement("section", { className: "final-cta text-center" }, /* @__PURE__ */ m.createElement("span", { className: "status-dot" }), /* @__PURE__ */ m.createElement("h2", { className: "tracking-tight" }, "몰랐던 기회가,", /* @__PURE__ */ m.createElement("br", null), "당신의 다음이 될 수 있도록."), /* @__PURE__ */ m.createElement("p", null, "지금, 나에게 필요한 지원을 함께 찾아보세요."), /* @__PURE__ */ m.createElement(Om, { href: N ? "/chat" : "/signup" }, "지원ON 시작하기"), /* @__PURE__ */ m.createElement("p", { className: "final-note" }, "추천은 선정이나 수급자격을 보장하지 않습니다. 최종 조건은 공식 공고를 확인해 주세요.")));
}
m1.hydrateRoot(document.getElementById("landing-root"), /* @__PURE__ */ m.createElement(d1, null));
