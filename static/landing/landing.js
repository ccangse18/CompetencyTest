function tr(N) {
  return N && N.__esModule && Object.prototype.hasOwnProperty.call(N, "default") ? N.default : N;
}
var S0 = { exports: {} }, X = {};
var ks;
function ar() {
  if (ks) return X;
  ks = 1;
  var N = /* @__PURE__ */ Symbol.for("react.transitional.element"), yl = /* @__PURE__ */ Symbol.for("react.portal"), Q = /* @__PURE__ */ Symbol.for("react.fragment"), E = /* @__PURE__ */ Symbol.for("react.strict_mode"), Pl = /* @__PURE__ */ Symbol.for("react.profiler"), Dt = /* @__PURE__ */ Symbol.for("react.consumer"), pt = /* @__PURE__ */ Symbol.for("react.context"), ra = /* @__PURE__ */ Symbol.for("react.forward_ref"), Sl = /* @__PURE__ */ Symbol.for("react.suspense"), Rl = /* @__PURE__ */ Symbol.for("react.memo"), q = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), Y = /* @__PURE__ */ Symbol.for("react.view_transition"), _l = Symbol.iterator;
  function lt(o) {
    return o === null || typeof o != "object" ? null : (o = _l && o[_l] || o["@@iterator"], typeof o == "function" ? o : null);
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
  }, ml = Object.assign, rt = {};
  function tt(o, z, C) {
    this.props = o, this.context = z, this.refs = rt, this.updater = C || Jl;
  }
  tt.prototype.isReactComponent = {}, tt.prototype.setState = function(o, z) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, z, "setState");
  }, tt.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function Ja() {
  }
  Ja.prototype = tt.prototype;
  function Bt(o, z, C) {
    this.props = o, this.context = z, this.refs = rt, this.updater = C || Jl;
  }
  var Gt = Bt.prototype = new Ja();
  Gt.constructor = Bt, ml(Gt, tt.prototype), Gt.isPureReactComponent = !0;
  var at = Array.isArray;
  function x() {
  }
  var I = { H: null, A: null, T: null, S: null }, Xt = Object.prototype.hasOwnProperty;
  function ht(o, z, C) {
    var R = C.ref;
    return {
      $$typeof: N,
      type: o,
      key: z,
      ref: R !== void 0 ? R : null,
      props: C
    };
  }
  function gt(o, z) {
    return ht(o.type, z, o.props);
  }
  function ut(o) {
    return typeof o == "object" && o !== null && o.$$typeof === N;
  }
  function ha(o) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(C) {
      return z[C];
    });
  }
  var wa = /\/+/g;
  function Al(o, z) {
    return typeof o == "object" && o !== null && o.key != null ? ha("" + o.key) : z.toString(36);
  }
  function _(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(x, x) : (o.status = "pending", o.then(
          function(z) {
            o.status === "pending" && (o.status = "fulfilled", o.value = z);
          },
          function(z) {
            o.status === "pending" && (o.status = "rejected", o.reason = z);
          }
        )), o.status) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function p(o, z, C, R, $) {
    var F = typeof o;
    (F === "undefined" || F === "boolean") && (o = null);
    var P = !1;
    if (o === null) P = !0;
    else
      switch (F) {
        case "bigint":
        case "string":
        case "number":
          P = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case N:
            case yl:
              P = !0;
              break;
            case q:
              return P = o._init, p(
                P(o._payload),
                z,
                C,
                R,
                $
              );
          }
      }
    if (P)
      return $ = $(o), P = R === "" ? "." + Al(o, 0) : R, at($) ? (C = "", P != null && (C = P.replace(wa, "$&/") + "/"), p($, z, C, "", function(Pt) {
        return Pt;
      })) : $ != null && (ut($) && ($ = gt(
        $,
        C + ($.key == null || o && o.key === $.key ? "" : ("" + $.key).replace(
          wa,
          "$&/"
        ) + "/") + P
      )), z.push($)), 1;
    P = 0;
    var M = R === "" ? "." : R + ":";
    if (at(o))
      for (var G = 0; G < o.length; G++)
        R = o[G], F = M + Al(R, G), P += p(
          R,
          z,
          C,
          F,
          $
        );
    else if (G = lt(o), typeof G == "function")
      for (o = G.call(o), G = 0; !(R = o.next()).done; )
        R = R.value, F = M + Al(R, G++), P += p(
          R,
          z,
          C,
          F,
          $
        );
    else if (F === "object") {
      if (typeof o.then == "function")
        return p(
          _(o),
          z,
          C,
          R,
          $
        );
      throw z = String(o), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return P;
  }
  function B(o, z, C) {
    if (o == null) return o;
    var R = [], $ = 0;
    return p(o, R, "", "", function(F) {
      return z.call(C, F, $++);
    }), R;
  }
  function cl(o) {
    if (o._status === -1) {
      var z = o._result, C = z();
      C.then(
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = R, C.status === void 0 && (C.status = "fulfilled", C.value = R));
        },
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = R, C.status === void 0 && (C.status = "rejected", C.reason = R));
        }
      ), o._status === -1 && (o._status = 0, o._result = C);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var tl = typeof reportError == "function" ? reportError : function(o) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof o == "object" && o !== null && typeof o.message == "string" ? String(o.message) : String(o),
        error: o
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", o);
      return;
    }
    console.error(o);
  };
  function Mt(o) {
    var z = I.T, C = {};
    C.types = z !== null ? z.types : null, I.T = C;
    try {
      var R = o(), $ = I.S;
      $ !== null && $(C, R), typeof R == "object" && R !== null && typeof R.then == "function" && R.then(x, tl);
    } catch (F) {
      tl(F);
    } finally {
      z !== null && C.types !== null && (z.types = C.types), I.T = z;
    }
  }
  function It(o) {
    var z = I.T;
    if (z !== null) {
      var C = z.types;
      C === null ? z.types = [o] : C.indexOf(o) === -1 && C.push(o);
    } else Mt(It.bind(null, o));
  }
  var Wa = {
    map: B,
    forEach: function(o, z, C) {
      B(
        o,
        function() {
          z.apply(this, arguments);
        },
        C
      );
    },
    count: function(o) {
      var z = 0;
      return B(o, function() {
        z++;
      }), z;
    },
    toArray: function(o) {
      return B(o, function(z) {
        return z;
      }) || [];
    },
    only: function(o) {
      if (!ut(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return X.Activity = T, X.Children = Wa, X.Component = tt, X.Fragment = Q, X.Profiler = Pl, X.PureComponent = Bt, X.StrictMode = E, X.Suspense = Sl, X.ViewTransition = Y, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return I.H.useMemoCache(o);
    }
  }, X.addTransitionType = It, X.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(o, z, C) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var R = ml({}, o.props), $ = o.key;
    if (z != null)
      for (F in z.key !== void 0 && ($ = "" + z.key), z)
        !Xt.call(z, F) || F === "key" || F === "__self" || F === "__source" || F === "ref" && z.ref === void 0 || (R[F] = z[F]);
    var F = arguments.length - 2;
    if (F === 1) R.children = C;
    else if (1 < F) {
      for (var P = Array(F), M = 0; M < F; M++)
        P[M] = arguments[M + 2];
      R.children = P;
    }
    return ht(o.type, $, R);
  }, X.createContext = function(o) {
    return o = {
      $$typeof: pt,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: Dt,
      _context: o
    }, o;
  }, X.createElement = function(o, z, C) {
    var R, $ = {}, F = null;
    if (z != null)
      for (R in z.key !== void 0 && (F = "" + z.key), z)
        Xt.call(z, R) && R !== "key" && R !== "__self" && R !== "__source" && ($[R] = z[R]);
    var P = arguments.length - 2;
    if (P === 1) $.children = C;
    else if (1 < P) {
      for (var M = Array(P), G = 0; G < P; G++)
        M[G] = arguments[G + 2];
      $.children = M;
    }
    if (o && o.defaultProps)
      for (R in P = o.defaultProps, P)
        $[R] === void 0 && ($[R] = P[R]);
    return ht(o, F, $);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(o) {
    return { $$typeof: ra, render: o };
  }, X.isValidElement = ut, X.lazy = function(o) {
    return {
      $$typeof: q,
      _payload: { _status: -1, _result: o },
      _init: cl
    };
  }, X.memo = function(o, z) {
    return {
      $$typeof: Rl,
      type: o,
      compare: z === void 0 ? null : z
    };
  }, X.startTransition = Mt, X.unstable_useCacheRefresh = function() {
    return I.H.useCacheRefresh();
  }, X.use = function(o) {
    return I.H.use(o);
  }, X.useActionState = function(o, z, C) {
    return I.H.useActionState(o, z, C);
  }, X.useCallback = function(o, z) {
    return I.H.useCallback(o, z);
  }, X.useContext = function(o) {
    return I.H.useContext(o);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(o, z) {
    return I.H.useDeferredValue(o, z);
  }, X.useEffect = function(o, z) {
    return I.H.useEffect(o, z);
  }, X.useEffectEvent = function(o) {
    return I.H.useEffectEvent(o);
  }, X.useId = function() {
    return I.H.useId();
  }, X.useImperativeHandle = function(o, z, C) {
    return I.H.useImperativeHandle(o, z, C);
  }, X.useInsertionEffect = function(o, z) {
    return I.H.useInsertionEffect(o, z);
  }, X.useLayoutEffect = function(o, z) {
    return I.H.useLayoutEffect(o, z);
  }, X.useMemo = function(o, z) {
    return I.H.useMemo(o, z);
  }, X.useOptimistic = function(o, z) {
    return I.H.useOptimistic(o, z);
  }, X.useReducer = function(o, z, C) {
    return I.H.useReducer(o, z, C);
  }, X.useRef = function(o) {
    return I.H.useRef(o);
  }, X.useState = function(o) {
    return I.H.useState(o);
  }, X.useSyncExternalStore = function(o, z, C) {
    return I.H.useSyncExternalStore(
      o,
      z,
      C
    );
  }, X.useTransition = function() {
    return I.H.useTransition();
  }, X.version = "19.3.1", X;
}
var Is;
function _0() {
  return Is || (Is = 1, S0.exports = ar()), S0.exports;
}
var Gf = _0();
const d = /* @__PURE__ */ tr(Gf);
var T0 = { exports: {} }, un = {}, b0 = { exports: {} }, z0 = {};
var Ps;
function ur() {
  return Ps || (Ps = 1, (function(N) {
    function yl(_, p) {
      var B = _.length;
      _.push(p);
      l: for (; 0 < B; ) {
        var cl = B - 1 >>> 1, tl = _[cl];
        if (0 < Pl(tl, p))
          _[cl] = p, _[B] = tl, B = cl;
        else break l;
      }
    }
    function Q(_) {
      return _.length === 0 ? null : _[0];
    }
    function E(_) {
      if (_.length === 0) return null;
      var p = _[0], B = _.pop();
      if (B !== p) {
        _[0] = B;
        l: for (var cl = 0, tl = _.length, Mt = tl >>> 1; cl < Mt; ) {
          var It = 2 * (cl + 1) - 1, Wa = _[It], o = It + 1, z = _[o];
          if (0 > Pl(Wa, B))
            o < tl && 0 > Pl(z, Wa) ? (_[cl] = z, _[o] = B, cl = o) : (_[cl] = Wa, _[It] = B, cl = It);
          else if (o < tl && 0 > Pl(z, B))
            _[cl] = z, _[o] = B, cl = o;
          else break l;
        }
      }
      return p;
    }
    function Pl(_, p) {
      var B = _.sortIndex - p.sortIndex;
      return B !== 0 ? B : _.id - p.id;
    }
    if (N.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Dt = performance;
      N.unstable_now = function() {
        return Dt.now();
      };
    } else {
      var pt = Date, ra = pt.now();
      N.unstable_now = function() {
        return pt.now() - ra;
      };
    }
    var Sl = [], Rl = [], q = 1, T = null, Y = 3, _l = !1, lt = !1, Jl = !1, ml = !1, rt = typeof setTimeout == "function" ? setTimeout : null, tt = typeof clearTimeout == "function" ? clearTimeout : null, Ja = typeof setImmediate < "u" ? setImmediate : null;
    function Bt(_) {
      for (var p = Q(Rl); p !== null; ) {
        if (p.callback === null) E(Rl);
        else if (p.startTime <= _)
          E(Rl), p.sortIndex = p.expirationTime, yl(Sl, p);
        else break;
        p = Q(Rl);
      }
    }
    function Gt(_) {
      if (Jl = !1, Bt(_), !lt)
        if (Q(Sl) !== null)
          lt = !0, at || (at = !0, ut());
        else {
          var p = Q(Rl);
          p !== null && Al(Gt, p.startTime - _);
        }
    }
    var at = !1, x = -1, I = 5, Xt = -1;
    function ht() {
      return ml ? !0 : !(N.unstable_now() - Xt < I);
    }
    function gt() {
      if (ml = !1, at) {
        var _ = N.unstable_now();
        Xt = _;
        var p = !0;
        try {
          l: {
            lt = !1, Jl && (Jl = !1, tt(x), x = -1), _l = !0;
            var B = Y;
            try {
              t: {
                for (Bt(_), T = Q(Sl); T !== null && !(T.expirationTime > _ && ht()); ) {
                  var cl = T.callback;
                  if (typeof cl == "function") {
                    T.callback = null, Y = T.priorityLevel;
                    var tl = cl(
                      T.expirationTime <= _
                    );
                    if (_ = N.unstable_now(), typeof tl == "function") {
                      T.callback = tl, Bt(_), p = !0;
                      break t;
                    }
                    T === Q(Sl) && E(Sl), Bt(_);
                  } else E(Sl);
                  T = Q(Sl);
                }
                if (T !== null) p = !0;
                else {
                  var Mt = Q(Rl);
                  Mt !== null && Al(
                    Gt,
                    Mt.startTime - _
                  ), p = !1;
                }
              }
              break l;
            } finally {
              T = null, Y = B, _l = !1;
            }
            p = void 0;
          }
        } finally {
          p ? ut() : at = !1;
        }
      }
    }
    var ut;
    if (typeof Ja == "function")
      ut = function() {
        Ja(gt);
      };
    else if (typeof MessageChannel < "u") {
      var ha = new MessageChannel(), wa = ha.port2;
      ha.port1.onmessage = gt, ut = function() {
        wa.postMessage(null);
      };
    } else
      ut = function() {
        rt(gt, 0);
      };
    function Al(_, p) {
      x = rt(function() {
        _(N.unstable_now());
      }, p);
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
          var p = 3;
          break;
        default:
          p = Y;
      }
      var B = Y;
      Y = p;
      try {
        return _();
      } finally {
        Y = B;
      }
    }, N.unstable_requestPaint = function() {
      ml = !0;
    }, N.unstable_runWithPriority = function(_, p) {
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
      var B = Y;
      Y = _;
      try {
        return p();
      } finally {
        Y = B;
      }
    }, N.unstable_scheduleCallback = function(_, p, B) {
      var cl = N.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? cl + B : cl) : B = cl, _) {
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
      return tl = B + tl, _ = {
        id: q++,
        callback: p,
        priorityLevel: _,
        startTime: B,
        expirationTime: tl,
        sortIndex: -1
      }, B > cl ? (_.sortIndex = B, yl(Rl, _), Q(Sl) === null && _ === Q(Rl) && (Jl ? (tt(x), x = -1) : Jl = !0, Al(Gt, B - cl))) : (_.sortIndex = tl, yl(Sl, _), lt || _l || (lt = !0, at || (at = !0, ut()))), _;
    }, N.unstable_shouldYield = ht, N.unstable_wrapCallback = function(_) {
      var p = Y;
      return function() {
        var B = Y;
        Y = p;
        try {
          return _.apply(this, arguments);
        } finally {
          Y = B;
        }
      };
    };
  })(z0)), z0;
}
var ly;
function er() {
  return ly || (ly = 1, b0.exports = ur()), b0.exports;
}
var N0 = { exports: {} }, Ql = {};
var ty;
function nr() {
  if (ty) return Ql;
  ty = 1;
  var N = _0();
  function yl(q) {
    var T = "https://react.dev/errors/" + q;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Y = 2; Y < arguments.length; Y++)
        T += "&args[]=" + encodeURIComponent(arguments[Y]);
    }
    return "Minified React error #" + q + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Q() {
  }
  var E = {
    d: {
      f: Q,
      r: function() {
        throw Error(yl(522));
      },
      D: Q,
      C: Q,
      L: Q,
      m: Q,
      X: Q,
      S: Q,
      M: Q
    },
    p: 0,
    findDOMNode: null
  }, Pl = /* @__PURE__ */ Symbol.for("react.portal"), Dt = /* @__PURE__ */ Symbol.for("react.recoverable"), pt = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function ra(q, T, Y) {
    var _l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Pl,
      key: _l == null ? null : _l === pt ? pt : "" + _l,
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
  return Ql.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = E, Ql.browser = function(q) {
    return { $$typeof: Dt, _reason: q };
  }, Ql.createPortal = function(q, T) {
    var Y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(yl(299));
    return ra(q, T, null, Y);
  }, Ql.flushSync = function(q) {
    var T = Sl.T, Y = E.p;
    try {
      if (Sl.T = null, E.p = 2, q) return q();
    } finally {
      Sl.T = T, E.p = Y, E.d.f();
    }
  }, Ql.preconnect = function(q, T) {
    typeof q == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, E.d.C(q, T));
  }, Ql.prefetchDNS = function(q) {
    typeof q == "string" && E.d.D(q);
  }, Ql.preinit = function(q, T) {
    if (typeof q == "string" && T && typeof T.as == "string") {
      var Y = T.as, _l = Rl(Y, T.crossOrigin), lt = typeof T.integrity == "string" ? T.integrity : void 0, Jl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      Y === "style" ? E.d.S(
        q,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: _l,
          integrity: lt,
          fetchPriority: Jl
        }
      ) : Y === "script" && E.d.X(q, {
        crossOrigin: _l,
        integrity: lt,
        fetchPriority: Jl,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, Ql.preinitModule = function(q, T) {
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
  }, Ql.preload = function(q, T) {
    if (typeof q == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var Y = T.as, _l = Rl(Y, T.crossOrigin);
      E.d.L(q, Y, {
        crossOrigin: _l,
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
  }, Ql.preloadModule = function(q, T) {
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
  }, Ql.requestFormReset = function(q) {
    E.d.r(q);
  }, Ql.unstable_batchedUpdates = function(q, T) {
    return q(T);
  }, Ql.useFormState = function(q, T, Y) {
    return Sl.H.useFormState(q, T, Y);
  }, Ql.useFormStatus = function() {
    return Sl.H.useHostTransitionStatus();
  }, Ql.version = "19.3.1", Ql;
}
var ay;
function fr() {
  if (ay) return N0.exports;
  ay = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (yl) {
        console.error(yl);
      }
  }
  return N(), N0.exports = nr(), N0.exports;
}
var uy;
function cr() {
  if (uy) return un;
  uy = 1;
  var N = er(), yl = _0(), Q = fr();
  function E(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Pl(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Dt(l) {
    for (var t = l, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (l = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function pt(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ra(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Sl(l) {
    if (Dt(l) !== l)
      throw Error(E(188));
  }
  function Rl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Dt(l), t === null) throw Error(E(188));
      return t !== l ? null : l;
    }
    for (var a = l, u = t; ; ) {
      var e = a.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (u = e.return, u !== null) {
          a = u;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === a) return Sl(e), l;
          if (n === u) return Sl(e), t;
          n = n.sibling;
        }
        throw Error(E(188));
      }
      if (a.return !== u.return) a = e, u = n;
      else {
        for (var f = !1, c = e.child; c; ) {
          if (c === a) {
            f = !0, a = e, u = n;
            break;
          }
          if (c === u) {
            f = !0, u = e, a = n;
            break;
          }
          c = c.sibling;
        }
        if (!f) {
          for (c = n.child; c; ) {
            if (c === a) {
              f = !0, a = n, u = e;
              break;
            }
            if (c === u) {
              f = !0, u = n, a = e;
              break;
            }
            c = c.sibling;
          }
          if (!f) throw Error(E(189));
        }
      }
      if (a.alternate !== u) throw Error(E(190));
    }
    if (a.tag !== 3) throw Error(E(188));
    return a.stateNode.current === a ? l : t;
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
  function T(l, t, a, u, e, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && a(l, u, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && T(
        l.child,
        t,
        a,
        u,
        e,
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
  function _l(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function lt(l) {
    var t = [null, null], a = Y(l);
    return a === null || Jl(
      t,
      l,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function Jl(l, t, a, u) {
    for (; a !== null; ) {
      if (a === t) u.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (u.foundSelf) return l[1] = a, !0;
        l[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && Jl(
        l,
        t,
        a.child,
        u
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function ml(l) {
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
  var rt = null, tt = null;
  function Ja(l, t, a) {
    return l === a ? !0 : l === t ? (rt = l, !0) : !1;
  }
  function Bt(l, t, a) {
    return l === a ? (tt = l, !1) : l === t ? (tt !== null && (rt = l), !0) : !1;
  }
  function Gt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function at(l, t, a) {
    for (var u = 0, e = l; e; e = a(e)) u++;
    e = 0;
    for (var n = t; n; n = a(n)) e++;
    for (; 0 < u - e; ) l = a(l), u--;
    for (; 0 < e - u; ) t = a(t), e--;
    for (; u--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = a(l), t = a(t);
    }
    return null;
  }
  var x = Object.assign, I = /* @__PURE__ */ Symbol.for("react.element"), Xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), ht = /* @__PURE__ */ Symbol.for("react.portal"), gt = /* @__PURE__ */ Symbol.for("react.fragment"), ut = /* @__PURE__ */ Symbol.for("react.strict_mode"), ha = /* @__PURE__ */ Symbol.for("react.profiler"), wa = /* @__PURE__ */ Symbol.for("react.consumer"), Al = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), B = /* @__PURE__ */ Symbol.for("react.suspense_list"), cl = /* @__PURE__ */ Symbol.for("react.memo"), tl = /* @__PURE__ */ Symbol.for("react.lazy"), Mt = /* @__PURE__ */ Symbol.for("react.activity"), It = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Wa = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function R(l) {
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
      case ha:
        return "Profiler";
      case ut:
        return "StrictMode";
      case p:
        return "Suspense";
      case B:
        return "SuspenseList";
      case Mt:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ht:
          return "Portal";
        case Al:
          return l.displayName || "Context";
        case wa:
          return (l._context.displayName || "Context") + ".Consumer";
        case _:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case cl:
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
  var P = Array.isArray, M = yl.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = Q.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Pt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xf = [], Eu = -1;
  function Qt(l) {
    return { current: l };
  }
  function Hl(l) {
    0 > Eu || (l.current = Xf[Eu], Xf[Eu] = null, Eu--);
  }
  function ol(l, t) {
    Eu++, Xf[Eu] = l.current, l.current = t;
  }
  var jt = Qt(null), me = Qt(null), ga = Qt(null), nn = Qt(null);
  function fn(l, t) {
    switch (ol(ga, t), ol(me, l), ol(jt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? fs(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = fs(t), l = cs(t, l);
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
    Hl(jt), ol(jt, l);
  }
  function Su() {
    Hl(jt), Hl(me), Hl(ga);
  }
  function Qf(l) {
    var t = l.memoizedState;
    t !== null && (fe._currentValue = t.memoizedState, ol(nn, l)), t = jt.current;
    var a = cs(t, l.type);
    t !== a && (ol(me, l), ol(jt, a));
  }
  function cn(l) {
    me.current === l && (Hl(jt), Hl(me)), nn.current === l && (Hl(nn), fe._currentValue = Pt);
  }
  var jf, A0;
  function Ea(l) {
    if (jf === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        jf = t && t[1] || "", A0 = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + jf + l + A0;
  }
  var Zf = !1;
  function Vf(l, t) {
    if (!l || Zf) return "";
    Zf = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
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
                  var v = O;
                }
                Reflect.construct(l, [], b);
              } else {
                try {
                  b.call();
                } catch (O) {
                  v = O;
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
                v = O;
              }
              (b = l()) && typeof b.catch == "function" && b.catch(function() {
              });
            }
          } catch (O) {
            if (O && v && typeof O.stack == "string")
              return [O.stack, v.stack];
          }
          return [null, null];
        }
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        u.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = u.DetermineComponentFrameRoot(), f = n[0], c = n[1];
      if (f && c) {
        var i = f.split(`
`), y = c.split(`
`);
        for (e = u = 0; u < i.length && !i[u].includes("DetermineComponentFrameRoot"); )
          u++;
        for (; e < y.length && !y[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (u === i.length || e === y.length)
          for (u = i.length - 1, e = y.length - 1; 1 <= u && 0 <= e && i[u] !== y[e]; )
            e--;
        for (; 1 <= u && 0 <= e; u--, e--)
          if (i[u] !== y[e]) {
            if (u !== 1 || e !== 1)
              do
                if (u--, e--, 0 > e || i[u] !== y[e]) {
                  var g = `
` + i[u].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= u && 0 <= e);
            break;
          }
      }
    } finally {
      Zf = !1, Error.prepareStackTrace = a;
    }
    return (a = l ? l.displayName || l.name : "") ? Ea(a) : "";
  }
  function ny(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ea(l.type);
      case 16:
        return Ea("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ea("Suspense Fallback") : Ea("Suspense");
      case 19:
        return Ea("SuspenseList");
      case 0:
      case 15:
        return Vf(l.type, !1);
      case 11:
        return Vf(l.type.render, !1);
      case 1:
        return Vf(l.type, !0);
      case 31:
        return Ea("Activity");
      case 30:
        return Ea("ViewTransition");
      default:
        return "";
    }
  }
  function D0(l) {
    try {
      var t = "", a = null;
      do
        t += ny(l, a), a = l, l = l.return;
      while (l);
      return t;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  var xf = Object.prototype.hasOwnProperty, Lf = N.unstable_scheduleCallback, Kf = N.unstable_cancelCallback, fy = N.unstable_shouldYield, cy = N.unstable_requestPaint, et = N.unstable_now, iy = N.unstable_getCurrentPriorityLevel, M0 = N.unstable_ImmediatePriority, U0 = N.unstable_UserBlockingPriority, mn = N.unstable_NormalPriority, my = N.unstable_LowPriority, C0 = N.unstable_IdlePriority, oy = N.log, vy = N.unstable_setDisableYieldValue, oe = null, nt = null;
  function Sa(l) {
    if (typeof oy == "function" && vy(l), nt && typeof nt.setStrictMode == "function")
      try {
        nt.setStrictMode(oe, l);
      } catch {
      }
  }
  var ft = Math.clz32 ? Math.clz32 : dy, sy = Math.log, yy = Math.LN2;
  function dy(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (sy(l) / yy | 0) | 0;
  }
  var on = 256, vn = 262144, sn = 4194304;
  function $a(l) {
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
  function yn(l, t, a) {
    var u = l.pendingLanes;
    if (u === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var c = u & 134217727;
    return c !== 0 ? (u = c & ~n, u !== 0 ? e = $a(u) : (f &= c, f !== 0 ? e = $a(f) : a || (a = c & ~l, a !== 0 && (e = $a(a))))) : (c = u & ~n, c !== 0 ? e = $a(c) : f !== 0 ? e = $a(f) : a || (a = u & ~l, a !== 0 && (e = $a(a)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : e;
  }
  function ve(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function R0(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = l.entangledLanes;
    if (a !== 0)
      for (l = l.entanglements, a &= t; 0 < a; ) {
        var u = 31 - ft(a), e = 1 << u;
        t |= l[u], a &= ~e;
      }
    return t;
  }
  function ry(l, t) {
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
  function H0() {
    var l = sn;
    return sn <<= 1, (sn & 62914560) === 0 && (sn = 4194304), l;
  }
  function Jf(l) {
    for (var t = [], a = 0; 31 > a; a++) t.push(l);
    return t;
  }
  function se(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function hy(l, t, a, u, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = a, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= a, l.entangledLanes &= a, l.errorRecoveryDisabledLanes &= a, l.shellSuspendCounter = 0;
    var c = l.entanglements, i = l.expirationTimes, y = l.hiddenUpdates;
    for (a = f & ~a; 0 < a; ) {
      var g = 31 - ft(a), b = 1 << g;
      c[g] = 0, i[g] = -1;
      var v = y[g];
      if (v !== null)
        for (y[g] = null, g = 0; g < v.length; g++) {
          var h = v[g];
          h !== null && (h.lane &= -536870913);
        }
      a &= ~b;
    }
    u !== 0 && Y0(l, u, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function Y0(l, t, a) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var u = 31 - ft(t);
    l.entangledLanes |= t, l.entanglements[u] = l.entanglements[u] | 1073741824 | a & 261930;
  }
  function q0(l, t) {
    var a = l.entangledLanes |= t;
    for (l = l.entanglements; a; ) {
      var u = 31 - ft(a), e = 1 << u;
      e & t | l[u] & t && (l[u] |= t), a &= ~e;
    }
  }
  function p0(l, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : wf(a), (a & (l.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function wf(l) {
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
  function Wf(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function B0() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ls(l.type));
  }
  function G0(l, t) {
    var a = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = a;
    }
  }
  var la = Math.random().toString(36).slice(2), Yl = "__reactFiber$" + la, wl = "__reactProps$" + la, Tu = "__reactContainer$" + la, X0 = "__reactEvents$" + la, gy = "__reactListeners$" + la, Ey = "__reactHandles$" + la, Q0 = "__reactResources$" + la, ye = "__reactMarker$" + la, dn = "__reactLoad$" + la;
  function rn(l) {
    delete l[Yl], delete l[wl], delete l[gy], delete l[Ey];
  }
  function Fa(l) {
    var t;
    if (t = l[Yl]) return t;
    for (var a = l.parentNode; a; ) {
      if (t = a[Tu] || a[Yl]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (l = Os(l); l !== null; ) {
            if (a = l[Yl]) return a;
            l = Os(l);
          }
        return t;
      }
      l = a, a = l.parentNode;
    }
    return null;
  }
  function bu(l) {
    if (l = l[Yl] || l[Tu]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function de(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(E(33));
  }
  function zu(l) {
    var t = l[Q0];
    return t || (t = l[Q0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Dl(l) {
    l[ye] = !0;
  }
  function j0(l) {
    l[dn] = void 0;
  }
  var Z0 = /* @__PURE__ */ new Set(), V0 = {};
  function ka(l, t) {
    Nu(l, t), Nu(l + "Capture", t);
  }
  function Nu(l, t) {
    for (V0[l] = t, l = 0; l < t.length; l++)
      Z0.add(t[l]);
  }
  var Sy = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), x0 = {}, L0 = {};
  function Ty(l) {
    return xf.call(L0, l) ? !0 : xf.call(x0, l) ? !1 : Sy.test(l) ? L0[l] = !0 : (x0[l] = !0, !1);
  }
  var k = !1;
  function K0() {
    var l = k;
    return k = !1, l;
  }
  function hn(l, t, a) {
    if (Ty(t))
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var u = t.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, a);
      }
  }
  function gn(l, t, a) {
    if (a === null) l.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, a);
    }
  }
  function ta(l, t, a, u) {
    if (u === null) l.removeAttribute(a);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(a);
          return;
      }
      l.setAttributeNS(t, a, u);
    }
  }
  function ct(l) {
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
  function J0(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function by(l, t, a) {
    var u = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var e = u.get, n = u.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          a = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: u.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(f) {
          a = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function $f(l) {
    if (!l._valueTracker) {
      var t = J0(l) ? "checked" : "value";
      l._valueTracker = by(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function w0(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), u = "";
    return l && (u = J0(l) ? l.checked ? "true" : "false" : l.value), l = u, l !== a ? (t.setValue(l), !0) : !1;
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
  function Ff(l, t, a, u, e, n, f, c) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ct(t)) : l.value !== "" + ct(t) && (l.value = "" + ct(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? kf(l, ct(l.value)) : kf(l, ct(t)) : a != null ? kf(l, ct(a)) : u != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + ct(c) : l.removeAttribute("name");
  }
  function W0(l, t, a, u, e, n, f, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        $f(l);
        return;
      }
      a = a != null ? "" + ct(a) : "", t = t != null ? "" + ct(t) : a, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    u = u ?? e, u = typeof u != "function" && typeof u != "symbol" && !!u, l.checked = c ? l.checked : !!u, l.defaultChecked = !!u, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), $f(l);
  }
  function kf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ou(l, t, a, u) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < a.length; e++)
        t["$" + a[e]] = !0;
      for (a = 0; a < l.length; a++)
        e = t.hasOwnProperty("$" + l[a].value), l[a].selected !== e && (l[a].selected = e), e && u && (l[a].defaultSelected = !0);
    } else {
      for (a = "" + ct(a), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === a) {
          l[e].selected = !0, u && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function $0(l, t, a) {
    if (t != null && (t = "" + ct(t), t !== l.value && (l.value = t), a == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = a != null ? "" + ct(a) : "";
  }
  function F0(l, t, a, u) {
    if (t == null) {
      if (u != null) {
        if (a != null) throw Error(E(92));
        if (P(u)) {
          if (1 < u.length) throw Error(E(93));
          u = u[0];
        }
        a = u;
      }
      a == null && (a = ""), t = a;
    }
    a = ct(t), l.defaultValue = a, u = l.textContent, u === a && u !== "" && u !== null && (l.value = u), $f(l);
  }
  function _u(l, t) {
    if (t) {
      var a = l.firstChild;
      if (a && a === l.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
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
  function k0(l, t, a) {
    var u = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? u ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : u ? l.setProperty(t, a) : typeof a != "number" || a === 0 || Ny.has(t) ? t === "float" ? l.cssFloat = a : l[t] = ("" + a).trim() : l[t] = a + "px";
  }
  function I0(l, t, a) {
    if (t != null && typeof t != "object")
      throw Error(E(62));
    if (l = l.style, a != null) {
      for (var u in a)
        !a.hasOwnProperty(u) || t != null && t.hasOwnProperty(u) || (u.indexOf("--") === 0 ? l.setProperty(u, "") : u === "float" ? l.cssFloat = "" : l[u] = "", k = !0);
      for (var e in t)
        u = t[e], t.hasOwnProperty(e) && a[e] !== u && (k0(l, e, u), k = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && k0(l, n, t[n]);
  }
  function If(l) {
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
  function En(l) {
    return _y.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Zt() {
  }
  var Pf = null;
  function lc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Au = null, Du = null;
  function P0(l) {
    var t = bu(l);
    if (t && (l = t.stateNode)) {
      var a = l[wl] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Ff(
            l,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = l; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Et(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var u = a[t];
              if (u !== l && u.form === l.form) {
                var e = u[wl] || null;
                if (!e) throw Error(E(90));
                Ff(
                  u,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              u = a[t], u.form === l.form && w0(u);
          }
          break l;
        case "textarea":
          $0(l, a.value, a.defaultValue);
          break l;
        case "select":
          t = a.value, t != null && Ou(l, !!a.multiple, t, !1);
      }
    }
  }
  var tc = !1;
  function lm(l, t, a) {
    if (tc) return l(t, a);
    tc = !0;
    try {
      var u = l(t);
      return u;
    } finally {
      if (tc = !1, (Au !== null || Du !== null) && (Sf(), Au && (t = Au, l = Du, Du = Au = null, P0(t), l)))
        for (t = 0; t < l.length; t++) P0(l[t]);
    }
  }
  function re(l, t) {
    var a = l.stateNode;
    if (a === null) return null;
    var u = a[wl] || null;
    if (u === null) return null;
    a = u[t];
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
        (u = !u.disabled) || (l = l.type, u = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !u;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (a && typeof a != "function")
      throw Error(
        E(231, t, typeof a)
      );
    return a;
  }
  var aa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ac = !1;
  if (aa)
    try {
      var he = {};
      Object.defineProperty(he, "passive", {
        get: function() {
          ac = !0;
        }
      }), window.addEventListener("test", he, he), window.removeEventListener("test", he, he);
    } catch {
      ac = !1;
    }
  var Ta = null, uc = null, Sn = null;
  function tm() {
    if (Sn) return Sn;
    var l, t = uc, a = t.length, u, e = "value" in Ta ? Ta.value : Ta.textContent, n = e.length;
    for (l = 0; l < a && t[l] === e[l]; l++) ;
    var f = a - l;
    for (u = 1; u <= f && t[a - u] === e[n - u]; u++) ;
    return Sn = e.slice(l, 1 < u ? 1 - u : void 0);
  }
  function Tn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function bn() {
    return !0;
  }
  function am() {
    return !1;
  }
  function Vl(l) {
    function t(a, u, e, n, f) {
      this._reactName = a, this._targetInst = e, this.type = u, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (a = l[c], this[c] = a ? a(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? bn : am, this.isPropagationStopped = am, this;
    }
    return x(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = bn);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = bn);
      },
      persist: function() {
      },
      isPersistent: bn
    }), t;
  }
  var ba = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, zn = Vl(ba), ge = x({}, ba, { view: 0, detail: 0 }), Ay = Vl(ge), ec, nc, Ee, Nn = x({}, ge, {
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
    getModifierState: cc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ee && (Ee && l.type === "mousemove" ? (ec = l.screenX - Ee.screenX, nc = l.screenY - Ee.screenY) : nc = ec = 0, Ee = l), ec);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : nc;
    }
  }), um = Vl(Nn), Dy = x({}, Nn, { dataTransfer: 0 }), My = Vl(Dy), Uy = x({}, ge, { relatedTarget: 0 }), fc = Vl(Uy), Cy = x({}, ba, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ry = Vl(Cy), Hy = x({}, ba, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Yy = Vl(Hy), qy = x({}, ba, { data: 0 }), em = Vl(qy), py = {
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
  function Xy(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Gy[l]) ? !!t[l] : !1;
  }
  function cc() {
    return Xy;
  }
  var Qy = x({}, ge, {
    key: function(l) {
      if (l.key) {
        var t = py[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? By[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: cc,
    charCode: function(l) {
      return l.type === "keypress" ? Tn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Tn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), jy = Vl(Qy), Zy = x({}, Nn, {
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
  }), nm = Vl(Zy), Vy = x({}, ba, { submitter: 0 }), xy = Vl(Vy), Ly = x({}, ge, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cc
  }), Ky = Vl(Ly), Jy = x({}, ba, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wy = Vl(Jy), Wy = x({}, Nn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $y = Vl(Wy), Fy = x({}, ba, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ky = Vl(Fy), Iy = [9, 13, 27, 32], ic = aa && "CompositionEvent" in window, Se = null;
  aa && "documentMode" in document && (Se = document.documentMode);
  var Py = aa && "TextEvent" in window && !Se, fm = aa && (!ic || Se && 8 < Se && 11 >= Se), cm = " ", im = !1;
  function mm(l, t) {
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
  function om(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Mu = !1;
  function ld(l, t) {
    switch (l) {
      case "compositionend":
        return om(t);
      case "keypress":
        return t.which !== 32 ? null : (im = !0, cm);
      case "textInput":
        return l = t.data, l === cm && im ? null : l;
      default:
        return null;
    }
  }
  function td(l, t) {
    if (Mu)
      return l === "compositionend" || !ic && mm(l, t) ? (l = tm(), Sn = uc = Ta = null, Mu = !1, l) : null;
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
        return fm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ad = {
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
  function vm(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!ad[l.type] : t === "textarea";
  }
  function sm(l, t, a, u) {
    Au ? Du ? Du.push(u) : Du = [u] : Au = u, t = _f(t, "onChange"), 0 < t.length && (a = new zn(
      "onChange",
      "change",
      null,
      a,
      u
    ), l.push({ event: a, listeners: t }));
  }
  var Te = null, be = null;
  function ud(l) {
    ls(l, 0);
  }
  function On(l) {
    var t = de(l);
    if (w0(t)) return l;
  }
  function ym(l, t) {
    if (l === "change") return t;
  }
  var dm = !1;
  if (aa) {
    var mc;
    if (aa) {
      var oc = "oninput" in document;
      if (!oc) {
        var rm = document.createElement("div");
        rm.setAttribute("oninput", "return;"), oc = typeof rm.oninput == "function";
      }
      mc = oc;
    } else mc = !1;
    dm = mc && (!document.documentMode || 9 < document.documentMode);
  }
  function hm() {
    Te && (Te.detachEvent("onpropertychange", gm), be = Te = null);
  }
  function gm(l) {
    if (l.propertyName === "value" && On(be)) {
      var t = [];
      sm(
        t,
        be,
        l,
        lc(l)
      ), lm(ud, t);
    }
  }
  function ed(l, t, a) {
    l === "focusin" ? (hm(), Te = t, be = a, Te.attachEvent("onpropertychange", gm)) : l === "focusout" && hm();
  }
  function nd(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(be);
  }
  function fd(l, t) {
    if (l === "click") return On(t);
  }
  function cd(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function id(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var it = typeof Object.is == "function" ? Object.is : id;
  function ze(l, t) {
    if (it(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(l), u = Object.keys(t);
    if (a.length !== u.length) return !1;
    for (u = 0; u < a.length; u++) {
      var e = a[u];
      if (!xf.call(t, e) || !it(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function vc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Em(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Sm(l, t) {
    var a = Em(l);
    l = 0;
    for (var u; a; ) {
      if (a.nodeType === 3) {
        if (u = l + a.textContent.length, l <= t && u >= t)
          return { node: a, offset: t - l };
        l = u;
      }
      l: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break l;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Em(a);
    }
  }
  function Tm(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tm(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bm(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = vc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) l = t.contentWindow;
      else break;
      t = vc(l.document);
    }
    return t;
  }
  function sc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var md = aa && "documentMode" in document && 11 >= document.documentMode, Uu = null, yc = null, Ne = null, dc = !1;
  function zm(l, t, a) {
    var u = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    dc || Uu == null || Uu !== vc(u) || (u = Uu, "selectionStart" in u && sc(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
      anchorNode: u.anchorNode,
      anchorOffset: u.anchorOffset,
      focusNode: u.focusNode,
      focusOffset: u.focusOffset
    }), Ne && ze(Ne, u) || (Ne = u, u = _f(yc, "onSelect"), 0 < u.length && (t = new zn(
      "onSelect",
      "select",
      null,
      t,
      a
    ), l.push({ event: t, listeners: u }), t.target = Uu)));
  }
  function Ia(l, t) {
    var a = {};
    return a[l.toLowerCase()] = t.toLowerCase(), a["Webkit" + l] = "webkit" + t, a["Moz" + l] = "moz" + t, a;
  }
  var Cu = {
    animationend: Ia("Animation", "AnimationEnd"),
    animationiteration: Ia("Animation", "AnimationIteration"),
    animationstart: Ia("Animation", "AnimationStart"),
    transitionrun: Ia("Transition", "TransitionRun"),
    transitionstart: Ia("Transition", "TransitionStart"),
    transitioncancel: Ia("Transition", "TransitionCancel"),
    transitionend: Ia("Transition", "TransitionEnd")
  }, rc = {}, Nm = {};
  aa && (Nm = document.createElement("div").style, "AnimationEvent" in window || (delete Cu.animationend.animation, delete Cu.animationiteration.animation, delete Cu.animationstart.animation), "TransitionEvent" in window || delete Cu.transitionend.transition);
  function Pa(l) {
    if (rc[l]) return rc[l];
    if (!Cu[l]) return l;
    var t = Cu[l], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Nm)
        return rc[l] = t[a];
    return l;
  }
  var Om = Pa("animationend"), _m = Pa("animationiteration"), Am = Pa("animationstart"), od = Pa("transitionrun"), vd = Pa("transitionstart"), sd = Pa("transitioncancel"), Dm = Pa("transitionend"), Mm = /* @__PURE__ */ new Map(), hc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hc.push("scrollEnd");
  function Ut(l, t) {
    Mm.set(l, t), ka(t, [l]);
  }
  var yd = 0;
  function ua(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var a = yd++;
    return l = "_" + l + "t_" + a.toString(32) + "_", t.autoName = l;
  }
  function Um(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, a = Fu;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var e = l[a[u]];
        if (e != null) {
          if (e === "none") return "none";
          t = t == null ? e : t + (" " + e);
        }
      }
    return t ?? l.default;
  }
  function ea(l, t) {
    return l = Um(l), t = Um(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var _n = typeof reportError == "function" ? reportError : function(l) {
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
  }, St = [], Ru = 0, gc = 0;
  function An() {
    for (var l = Ru, t = gc = Ru = 0; t < l; ) {
      var a = St[t];
      St[t++] = null;
      var u = St[t];
      St[t++] = null;
      var e = St[t];
      St[t++] = null;
      var n = St[t];
      if (St[t++] = null, u !== null && e !== null) {
        var f = u.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), u.pending = e;
      }
      n !== 0 && Cm(a, e, n);
    }
  }
  function Dn(l, t, a, u) {
    St[Ru++] = l, St[Ru++] = t, St[Ru++] = a, St[Ru++] = u, gc |= u, l.lanes |= u, l = l.alternate, l !== null && (l.lanes |= u);
  }
  function Ec(l, t, a, u) {
    return Dn(l, t, a, u), Mn(l);
  }
  function lu(l, t) {
    return Dn(l, null, null, t), Mn(l);
  }
  function Cm(l, t, a) {
    l.lanes |= a;
    var u = l.alternate;
    u !== null && (u.lanes |= a);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= a, u = n.alternate, u !== null && (u.childLanes |= a), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - ft(a), l = n.hiddenUpdates, u = l[e], u === null ? l[e] = [t] : u.push(t), t.lane = a | 536870912), n) : null;
  }
  function Mn(l) {
    if (50 < Ke)
      throw Ke = 0, Ef = null, Error(E(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Hu = {};
  function dd(l, t, a, u) {
    this.tag = l, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Wl(l, t, a, u) {
    return new dd(l, t, a, u);
  }
  function Sc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function na(l, t) {
    var a = l.alternate;
    return a === null ? (a = Wl(
      l.tag,
      t,
      l.key,
      l.mode
    ), a.elementType = l.elementType, a.type = l.type, a.stateNode = l.stateNode, a.alternate = l, l.alternate = a) : (a.pendingProps = t, a.type = l.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = l.flags & 1206910976, a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, t = l.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = l.sibling, a.index = l.index, a.ref = l.ref, a.refCleanup = l.refCleanup, a;
  }
  function Rm(l, t) {
    l.flags &= 1206910978;
    var a = l.alternate;
    return a === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, t = a.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Un(l, t, a, u, e, n) {
    var f = 0;
    if (u = l, typeof u == "function") Sc(u) && (f = 1);
    else if (typeof u == "string")
      f = V1(
        l,
        a,
        jt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (u) {
        case Mt:
          return l = Wl(31, a, t, e), l.elementType = Mt, l.lanes = n, l;
        case gt:
          return tu(a.children, e, n, t);
        case ut:
          f = 8, e |= 24;
          break;
        case ha:
          return l = Wl(12, a, t, e | 2), l.elementType = ha, l.lanes = n, l;
        case p:
          return l = Wl(13, a, t, e), l.elementType = p, l.lanes = n, l;
        case B:
          return l = Wl(19, a, t, e), l.elementType = B, l.lanes = n, l;
        case It:
        case o:
          return l = e | 32, l = Wl(30, a, t, l), l.elementType = o, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof u == "object" && u !== null)
            switch (u.$$typeof) {
              case Al:
                f = 10;
                break l;
              case wa:
                f = 9;
                break l;
              case _:
                f = 11;
                break l;
              case cl:
                f = 14;
                break l;
              case tl:
                f = 16, u = null;
                break l;
            }
          f = 29, a = Error(
            E(130, l === null ? "null" : typeof l, "")
          ), u = null;
      }
    return t = Wl(f, a, t, e), t.elementType = l, t.type = u, t.lanes = n, t;
  }
  function tu(l, t, a, u) {
    return l = Wl(7, l, u, t), l.lanes = a, l;
  }
  function Tc(l, t, a) {
    return l = Wl(6, l, null, t), l.lanes = a, l;
  }
  function Hm(l) {
    var t = Wl(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function bc(l, t, a) {
    return t = Wl(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Ym = /* @__PURE__ */ new WeakMap();
  function Tt(l, t) {
    if (typeof l == "object" && l !== null) {
      var a = Ym.get(l);
      return a !== void 0 ? a : (t = {
        value: l,
        source: t,
        stack: D0(t)
      }, Ym.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: D0(t)
    };
  }
  var Yu = [], qu = 0, Cn = null, Oe = 0, bt = [], zt = 0, za = null, Vt = 1, xt = "";
  function fa(l, t) {
    Yu[qu++] = Oe, Yu[qu++] = Cn, Cn = l, Oe = t;
  }
  function qm(l, t, a) {
    bt[zt++] = Vt, bt[zt++] = xt, bt[zt++] = za, za = l;
    var u = Vt;
    l = xt;
    var e = 32 - ft(u) - 1;
    u &= ~(1 << e), a += 1;
    var n = 32 - ft(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (u & (1 << f) - 1).toString(32), u >>= f, e -= f, Vt = 1 << 32 - ft(t) + e | a << e | u, xt = n + l;
    } else
      Vt = 1 << n | a << e | u, xt = l;
  }
  function Rn(l) {
    l.return !== null && (fa(l, 1), qm(l, 1, 0));
  }
  function zc(l) {
    for (; l === Cn; )
      Cn = Yu[--qu], Yu[qu] = null, Oe = Yu[--qu], Yu[qu] = null;
    for (; l === za; )
      za = bt[--zt], bt[zt] = null, xt = bt[--zt], bt[zt] = null, Vt = bt[--zt], bt[zt] = null;
  }
  function pm(l, t) {
    bt[zt++] = Vt, bt[zt++] = xt, bt[zt++] = za, Vt = t.id, xt = t.overflow, za = l;
  }
  var Ml = null, vl = null, V = !1, Na = null, Nt = !1, Nc = Error(E(519));
  function Oa(l) {
    var t = Error(
      E(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw _e(Tt(t, l)), Nc;
  }
  function Bm(l) {
    var t = l.stateNode, a = l.type, u = l.memoizedProps;
    switch (t[Yl] = l, t[wl] = u, a) {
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
        for (a = 0; a < we.length; a++)
          K(we[a], t);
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
        K("invalid", t), W0(
          t,
          u.value,
          u.defaultValue,
          u.checked,
          u.defaultChecked,
          u.type,
          u.name,
          !0
        );
        break;
      case "select":
        K("invalid", t);
        break;
      case "textarea":
        K("invalid", t), F0(t, u.value, u.defaultValue, u.children);
    }
    a = u.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || u.suppressHydrationWarning === !0 || es(t.textContent, a) ? (u.popover != null && (K("beforetoggle", t), K("toggle", t)), u.onScroll != null && K("scroll", t), u.onScrollEnd != null && K("scrollend", t), u.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || Oa(l, !0);
  }
  function Hn(l) {
    for (Ml = l.return; Ml; )
      switch (Ml.tag) {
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
          Ml = Ml.return;
      }
  }
  function pu(l) {
    if (l !== Ml) return !1;
    if (!V) return Hn(l), V = !0, !1;
    var t = l.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = l.type, a = !(a !== "form" && a !== "button") || Pi(l.type, l.memoizedProps)), a = !a), a && vl && Oa(l), Hn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(E(317));
      vl = Ns(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(E(317));
      vl = Ns(l);
    } else
      t === 27 ? (t = vl, ja(l.type) ? (l = i0, i0 = null, vl = l) : vl = t) : vl = Ml ? _t(l.stateNode.nextSibling) : null;
    return !0;
  }
  function au() {
    vl = Ml = null, V = !1;
  }
  function Oc() {
    var l = Na;
    return l !== null && (kl === null ? kl = l : kl.push.apply(
      kl,
      l
    ), Na = null), l;
  }
  function _e(l) {
    Na === null ? Na = [l] : Na.push(l);
  }
  var _c = Qt(null), uu = null, ca = null;
  function _a(l, t, a) {
    ol(_c, t._currentValue), t._currentValue = a;
  }
  function ia(l) {
    l._currentValue = _c.current, Hl(_c);
  }
  function Yn(l, t, a) {
    for (; l !== null; ) {
      var u = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, u !== null && (u.childLanes |= t)) : u !== null && (u.childLanes & t) !== t && (u.childLanes |= t), l === a) break;
      l = l.return;
    }
  }
  function Ac(l, t, a, u) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = e;
          for (var i = 0; i < t.length; i++)
            if (c.context === t[i]) {
              n.lanes |= a, c = n.alternate, c !== null && (c.lanes |= a), Yn(
                n.return,
                a,
                l
              ), u || (f = null);
              break l;
            }
          n = c.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(E(341));
        f.lanes |= a, n = f.alternate, n !== null && (n.lanes |= a), Yn(f, a, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= a, f = e.alternate, f !== null && (f.lanes |= a), Yn(
          e.return,
          a,
          l
        ), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function eu(l, t, a, u) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(E(387));
        if (f = f.memoizedProps, f !== null) {
          var c = e.type;
          it(e.pendingProps.value, f.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (e === nn.current) {
        if (f = e.alternate, f === null) throw Error(E(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(fe) : l = [fe]);
      }
      e = e.return;
    }
    return l !== null && Ac(
      t,
      l,
      a,
      u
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
  function nu(l) {
    uu = l, ca = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function ql(l) {
    return Gm(uu, l);
  }
  function pn(l, t) {
    return uu === null && nu(l), Gm(l, t);
  }
  function Gm(l, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ca === null) {
      if (l === null) throw Error(E(308));
      ca = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else ca = ca.next = t;
    return a;
  }
  var rd = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, u) {
        l.push(u);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(a) {
        return a();
      });
    };
  }, hd = N.unstable_scheduleCallback, gd = N.unstable_NormalPriority, Tl = {
    $$typeof: Al,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Dc() {
    return {
      controller: new rd(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ae(l) {
    l.refCount--, l.refCount === 0 && hd(gd, function() {
      l.controller.abort();
    });
  }
  function Xm(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var a = l.transitionTypes;
      for (a === null && (a = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var u = t[l];
        a.indexOf(u) === -1 && a.push(u);
      }
    }
  }
  var De = null;
  function Ed(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Me = null, Mc = 0, fu = 0, Bu = null;
  function Sd(l, t) {
    if (Me === null) {
      var a = Me = [];
      Mc = 0, fu = Li(), Bu = {
        status: "pending",
        value: void 0,
        then: function(u) {
          a.push(u);
        }
      };
    }
    return Mc++, t.then(Qm, Qm), t;
  }
  function Qm() {
    if (--Mc === 0 && (De = null, Me !== null)) {
      Bu !== null && (Bu.status = "fulfilled");
      var l = Me;
      Me = null, fu = 0, Bu = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Td(l, t) {
    var a = [], u = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        a.push(e);
      }
    };
    return l.then(
      function() {
        u.status = "fulfilled", u.value = t;
        for (var e = 0; e < a.length; e++) (0, a[e])(t);
      },
      function(e) {
        for (u.status = "rejected", u.reason = e, e = 0; e < a.length; e++)
          (0, a[e])(void 0);
      }
    ), u;
  }
  var jm = M.S;
  M.S = function(l, t) {
    if (Yv = et(), typeof t == "object" && t !== null && typeof t.then == "function" && Sd(l, t), De !== null)
      for (var a = le; a !== null; )
        Xm(a, De), a = a.next;
    if (a = l.types, a !== null) {
      for (var u = le; u !== null; )
        Xm(u, a), u = u.next;
      if (fu !== 0) {
        u = De, u === null && (u = De = []);
        for (var e = 0; e < a.length; e++) {
          var n = a[e];
          u.indexOf(n) === -1 && u.push(n);
        }
      }
    }
    jm !== null && jm(l, t);
  };
  var cu = Qt(null);
  function Uc() {
    var l = cu.current;
    return l !== null ? l : il.pooledCache;
  }
  function Bn(l, t) {
    t === null ? ol(cu, cu.current) : ol(cu, t.pool);
  }
  function Zm() {
    var l = Uc();
    return l === null ? null : { parent: Tl._currentValue, pool: l };
  }
  var Gu = Error(E(460)), Cc = Error(E(474)), Gn = Error(E(542)), Xn = { then: function() {
  } };
  function Vm(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function xm(l, t, a) {
    switch (a = l[a], a === void 0 ? l.push(t) : a !== t && (t.then(Zt, Zt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Km(l), l === void 0 && !("reason" in t) ? Error(E(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Zt, Zt);
        else {
          if (l = il, l !== null && 100 < l.shellSuspendCounter)
            throw Error(E(482));
          l = t, l.status = "pending", l.then(
            function(u) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = u;
              }
            },
            function(u) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = u;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Km(l), l;
        }
        throw mu = t, Gu;
    }
  }
  function iu(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (mu = a, Gu) : a;
    }
  }
  var mu = null;
  function Lm() {
    if (mu === null) throw Error(E(459));
    var l = mu;
    return mu = null, l;
  }
  function Km(l) {
    if (l === Gu || l === Gn)
      throw Error(E(483));
  }
  var Xu = null, Ue = 0;
  function Qn(l) {
    var t = Ue;
    return Ue += 1, Xu === null && (Xu = []), xm(Xu, l, t);
  }
  function Aa(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function jn(l, t) {
    throw t.$$typeof === I ? Error(E(525)) : (l = Object.prototype.toString.call(t), Error(
      E(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Jm(l) {
    function t(s, m) {
      if (l) {
        var r = s.deletions;
        r === null ? (s.deletions = [m], s.flags |= 16) : r.push(m);
      }
    }
    function a(s, m) {
      if (!l) return null;
      for (; m !== null; )
        t(s, m), m = m.sibling;
      return null;
    }
    function u(s) {
      for (var m = /* @__PURE__ */ new Map(); s !== null; )
        s.key === null ? m.set(s.index, s) : m.set(s.key, s), s = s.sibling;
      return m;
    }
    function e(s, m) {
      return s = na(s, m), s.index = 0, s.sibling = null, s;
    }
    function n(s, m, r) {
      return s.index = r, l ? (r = s.alternate, r !== null ? (r = r.index, r < m ? (s.flags |= 2, m) : r) : (s.flags |= 134217730, m)) : (s.flags |= 1048576, m);
    }
    function f(s) {
      return l && s.alternate === null && (s.flags |= 134217730), s;
    }
    function c(s, m, r, S) {
      return m === null || m.tag !== 6 ? (m = Tc(r, s.mode, S), m.return = s, m) : (m = e(m, r), m.return = s, m);
    }
    function i(s, m, r, S) {
      var A = r.type;
      return A === gt ? (s = g(
        s,
        m,
        r.props.children,
        S,
        r.key
      ), Aa(s, r), s) : m !== null && (m.elementType === A || typeof A == "object" && A !== null && A.$$typeof === tl && iu(A) === m.type) ? (m = e(m, r.props), Aa(m, r), m.return = s, m) : (m = Un(
        r.type,
        r.key,
        r.props,
        null,
        s.mode,
        S
      ), Aa(m, r), m.return = s, m);
    }
    function y(s, m, r, S) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== r.containerInfo || m.stateNode.implementation !== r.implementation ? (m = bc(r, s.mode, S), m.return = s, m) : (m = e(m, r.children || []), m.return = s, m);
    }
    function g(s, m, r, S, A) {
      return m === null || m.tag !== 7 ? (m = tu(
        r,
        s.mode,
        S,
        A
      ), m.return = s, m) : (m = e(m, r), m.return = s, m);
    }
    function b(s, m, r) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = Tc(
          "" + m,
          s.mode,
          r
        ), m.return = s, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Xt:
            return r = Un(
              m.type,
              m.key,
              m.props,
              null,
              s.mode,
              r
            ), Aa(r, m), r.return = s, r;
          case ht:
            return m = bc(
              m,
              s.mode,
              r
            ), m.return = s, m;
          case tl:
            return m = iu(m), b(s, m, r);
        }
        if (P(m) || R(m))
          return m = tu(
            m,
            s.mode,
            r,
            null
          ), m.return = s, m;
        if (typeof m.then == "function")
          return b(s, Qn(m), r);
        if (m.$$typeof === Al)
          return b(
            s,
            pn(s, m),
            r
          );
        jn(s, m);
      }
      return null;
    }
    function v(s, m, r, S) {
      var A = m !== null ? m.key : null;
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return A !== null ? null : c(s, m, "" + r, S);
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Xt:
            return r.key === A ? i(s, m, r, S) : null;
          case ht:
            return r.key === A ? y(s, m, r, S) : null;
          case tl:
            return r = iu(r), v(s, m, r, S);
        }
        if (P(r) || R(r))
          return A !== null ? null : g(s, m, r, S, null);
        if (typeof r.then == "function")
          return v(
            s,
            m,
            Qn(r),
            S
          );
        if (r.$$typeof === Al)
          return v(
            s,
            m,
            pn(s, r),
            S
          );
        jn(s, r);
      }
      return null;
    }
    function h(s, m, r, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return s = s.get(r) || null, c(m, s, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Xt:
            return s = s.get(
              S.key === null ? r : S.key
            ) || null, i(m, s, S, A);
          case ht:
            return s = s.get(
              S.key === null ? r : S.key
            ) || null, y(m, s, S, A);
          case tl:
            return S = iu(S), h(
              s,
              m,
              r,
              S,
              A
            );
        }
        if (P(S) || R(S))
          return s = s.get(r) || null, g(m, s, S, A, null);
        if (typeof S.then == "function")
          return h(
            s,
            m,
            r,
            Qn(S),
            A
          );
        if (S.$$typeof === Al)
          return h(
            s,
            m,
            r,
            pn(m, S),
            A
          );
        jn(m, S);
      }
      return null;
    }
    function O(s, m, r, S) {
      for (var A = null, w = null, U = m, H = m = 0, Nl = null; U !== null && H < r.length; H++) {
        U.index > H ? (Nl = U, U = null) : Nl = U.sibling;
        var W = v(
          s,
          U,
          r[H],
          S
        );
        if (W === null) {
          U === null && (U = Nl);
          break;
        }
        l && U && W.alternate === null && t(s, U), m = n(W, m, H), w === null ? A = W : w.sibling = W, w = W, U = Nl;
      }
      if (H === r.length)
        return a(s, U), V && fa(s, H), A;
      if (U === null) {
        for (; H < r.length; H++)
          U = b(s, r[H], S), U !== null && (m = n(
            U,
            m,
            H
          ), w === null ? A = U : w.sibling = U, w = U);
        return V && fa(s, H), A;
      }
      for (U = u(U); H < r.length; H++)
        Nl = h(
          U,
          s,
          H,
          r[H],
          S
        ), Nl !== null && (l && (W = Nl.alternate, W !== null && U.delete(W.key === null ? H : W.key)), m = n(
          Nl,
          m,
          H
        ), w === null ? A = Nl : w.sibling = Nl, w = Nl);
      return l && U.forEach(function(Ka) {
        return t(s, Ka);
      }), V && fa(s, H), A;
    }
    function D(s, m, r, S) {
      if (r == null) throw Error(E(151));
      for (var A = null, w = null, U = m, H = m = 0, Nl = null, W = r.next(); U !== null && !W.done; H++, W = r.next()) {
        U.index > H ? (Nl = U, U = null) : Nl = U.sibling;
        var Ka = v(s, U, W.value, S);
        if (Ka === null) {
          U === null && (U = Nl);
          break;
        }
        l && U && Ka.alternate === null && t(s, U), m = n(Ka, m, H), w === null ? A = Ka : w.sibling = Ka, w = Ka, U = Nl;
      }
      if (W.done)
        return a(s, U), V && fa(s, H), A;
      if (U === null) {
        for (; !W.done; H++, W = r.next())
          W = b(s, W.value, S), W !== null && (m = n(W, m, H), w === null ? A = W : w.sibling = W, w = W);
        return V && fa(s, H), A;
      }
      for (U = u(U); !W.done; H++, W = r.next())
        W = h(U, s, H, W.value, S), W !== null && (l && (Nl = W.alternate, Nl !== null && U.delete(
          Nl.key === null ? H : Nl.key
        )), m = n(W, m, H), w === null ? A = W : w.sibling = W, w = W);
      return l && U.forEach(function(lr) {
        return t(s, lr);
      }), V && fa(s, H), A;
    }
    function Z(s, m, r, S) {
      if (typeof r == "object" && r !== null && r.type === gt && r.key === null && r.props.ref === void 0 && (r = r.props.children), typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Xt:
            l: {
              for (var A = r.key; m !== null; ) {
                if (m.key === A) {
                  if (A = r.type, A === gt) {
                    if (m.tag === 7) {
                      a(
                        s,
                        m.sibling
                      ), S = e(
                        m,
                        r.props.children
                      ), Aa(S, r), S.return = s, s = S;
                      break l;
                    }
                  } else if (m.elementType === A || typeof A == "object" && A !== null && A.$$typeof === tl && iu(A) === m.type) {
                    a(
                      s,
                      m.sibling
                    ), S = e(m, r.props), Aa(S, r), S.return = s, s = S;
                    break l;
                  }
                  a(s, m);
                  break;
                } else t(s, m);
                m = m.sibling;
              }
              r.type === gt ? (S = tu(
                r.props.children,
                s.mode,
                S,
                r.key
              ), Aa(S, r), S.return = s, s = S) : (S = Un(
                r.type,
                r.key,
                r.props,
                null,
                s.mode,
                S
              ), Aa(S, r), S.return = s, s = S);
            }
            return f(s);
          case ht:
            l: {
              for (A = r.key; m !== null; ) {
                if (m.key === A)
                  if (m.tag === 4 && m.stateNode.containerInfo === r.containerInfo && m.stateNode.implementation === r.implementation) {
                    a(
                      s,
                      m.sibling
                    ), S = e(m, r.children || []), S.return = s, s = S;
                    break l;
                  } else {
                    a(s, m);
                    break;
                  }
                else t(s, m);
                m = m.sibling;
              }
              S = bc(r, s.mode, S), S.return = s, s = S;
            }
            return f(s);
          case tl:
            return r = iu(r), Z(
              s,
              m,
              r,
              S
            );
        }
        if (P(r))
          return O(
            s,
            m,
            r,
            S
          );
        if (R(r)) {
          if (A = R(r), typeof A != "function") throw Error(E(150));
          return r = A.call(r), D(
            s,
            m,
            r,
            S
          );
        }
        if (typeof r.then == "function")
          return Z(
            s,
            m,
            Qn(r),
            S
          );
        if (r.$$typeof === Al)
          return Z(
            s,
            m,
            pn(s, r),
            S
          );
        jn(s, r);
      }
      return typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint" ? (r = "" + r, m !== null && m.tag === 6 ? (a(s, m.sibling), S = e(m, r), S.return = s, s = S) : (a(s, m), S = Tc(r, s.mode, S), S.return = s, s = S), f(s)) : a(s, m);
    }
    return function(s, m, r, S) {
      try {
        Ue = 0;
        var A = Z(
          s,
          m,
          r,
          S
        );
        return Xu = null, A;
      } catch (U) {
        if (U === Gu || U === Gn) throw U;
        var w = Wl(29, U, null, s.mode);
        return w.lanes = S, w.return = s, w;
      }
    };
  }
  var ou = Jm(!0), wm = Jm(!1), Da = !1;
  function Rc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Hc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ma(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ua(l, t, a) {
    var u = l.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (ll & 2) !== 0) {
      var e = u.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), u.pending = t, t = Mn(l), Cm(l, null, a), t;
    }
    return Dn(l, u, t, a), Mn(l);
  }
  function Ce(l, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var u = t.lanes;
      u &= l.pendingLanes, a |= u, t.lanes = a, q0(l, a);
    }
  }
  function Yc(l, t) {
    var a = l.updateQueue, u = l.alternate;
    if (u !== null && (u = u.updateQueue, a === u)) {
      var e = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var f = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, a = a.next;
        } while (a !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      a = {
        baseState: u.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: u.shared,
        callbacks: u.callbacks
      }, l.updateQueue = a;
      return;
    }
    l = a.lastBaseUpdate, l === null ? a.firstBaseUpdate = t : l.next = t, a.lastBaseUpdate = t;
  }
  var qc = !1;
  function Re() {
    if (qc) {
      var l = Bu;
      if (l !== null) throw l;
    }
  }
  function He(l, t, a, u) {
    qc = !1;
    var e = l.updateQueue;
    Da = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, c = e.shared.pending;
    if (c !== null) {
      e.shared.pending = null;
      var i = c, y = i.next;
      i.next = null, f === null ? n = y : f.next = y, f = i;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, c = g.lastBaseUpdate, c !== f && (c === null ? g.firstBaseUpdate = y : c.next = y, g.lastBaseUpdate = i));
    }
    if (n !== null) {
      var b = e.baseState;
      f = 0, g = y = i = null, c = n;
      do {
        var v = c.lane & -536870913, h = v !== c.lane;
        if (h ? (J & v) === v : (u & v) === v) {
          v !== 0 && v === fu && (qc = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, D = c;
            v = t;
            var Z = a;
            switch (D.tag) {
              case 1:
                if (O = D.payload, typeof O == "function") {
                  b = O.call(Z, b, v);
                  break l;
                }
                b = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = D.payload, v = typeof O == "function" ? O.call(Z, b, v) : O, v == null) break l;
                b = x({}, b, v);
                break l;
              case 2:
                Da = !0;
            }
          }
          v = c.callback, v !== null && (l.flags |= 64, h && (l.flags |= 8192), h = e.callbacks, h === null ? e.callbacks = [v] : h.push(v));
        } else
          h = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, g === null ? (y = g = h, i = b) : g = g.next = h, f |= v;
        if (c = c.next, c === null) {
          if (c = e.shared.pending, c === null)
            break;
          h = c, c = h.next, h.next = null, e.lastBaseUpdate = h, e.shared.pending = null;
        }
      } while (!0);
      g === null && (i = b), e.baseState = i, e.firstBaseUpdate = y, e.lastBaseUpdate = g, n === null && (e.shared.lanes = 0), Ba |= f, l.lanes = f, l.memoizedState = b;
    }
  }
  function Wm(l, t) {
    if (typeof l != "function")
      throw Error(E(191, l));
    l.call(t);
  }
  function $m(l, t) {
    var a = l.callbacks;
    if (a !== null)
      for (l.callbacks = null, l = 0; l < a.length; l++)
        Wm(a[l], t);
  }
  var Ca = Qt(null), Zn = Qt(0);
  function Fm(l, t) {
    l = ya, ol(Zn, l), ol(Ca, t), ya = l | t.baseLanes;
  }
  function pc() {
    ol(Zn, ya), ol(Ca, Ca.current);
  }
  function Bc() {
    ya = Zn.current, Hl(Ca), Hl(Zn);
  }
  var pl = Qt(null), Zl = null;
  function Ra(l) {
    var t = l.alternate;
    ol(Bl, Bl.current & 1), ol(pl, l), Zl === null && (t === null || Ca.current !== null || t.memoizedState !== null) && (Zl = l);
  }
  function Gc(l) {
    ol(Bl, Bl.current), ol(pl, l), Zl === null && (Zl = l);
  }
  function km(l) {
    l.tag === 22 ? (ol(Bl, Bl.current), ol(pl, l), Zl === null && (Zl = l)) : Ha();
  }
  function Ha() {
    ol(Bl, Bl.current), ol(pl, pl.current);
  }
  function mt(l) {
    Hl(pl), Zl === l && (Zl = null), Hl(Bl);
  }
  var Bl = Qt(0);
  function Ye(l, t) {
    ol(pl, pl.current), ol(Bl, t);
  }
  function Xc(l) {
    Hl(Bl), Hl(pl), Zl === l && (Zl = null);
  }
  function Vn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || f0(a) || c0(a)))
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
  var ma = 0, j = null, fl = null, bl = null, xn = !1, Qu = !1, vu = !1, Ln = 0, qe = 0, ju = null, bd = 0;
  function hl() {
    throw Error(E(321));
  }
  function Qc(l, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < l.length; a++)
      if (!it(l[a], t[a])) return !1;
    return !0;
  }
  function jc(l, t, a, u, e, n) {
    return ma = n, j = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, M.H = l === null || l.memoizedState === null ? po : Bo, vu = !1, n = a(u, e), vu = !1, Qu && (n = Pm(
      t,
      a,
      u,
      e
    )), Im(l), n;
  }
  function Im(l) {
    M.H = kn;
    var t = fl !== null && fl.next !== null;
    if (ma = 0, bl = fl = j = null, xn = !1, qe = 0, ju = null, t) throw Error(E(300));
    l === null || zl || (l = l.dependencies, l !== null && qn(l) && (zl = !0));
  }
  function Pm(l, t, a, u) {
    j = l;
    var e = 0;
    do {
      if (Qu && (ju = null), qe = 0, Qu = !1, 25 <= e) throw Error(E(301));
      if (e += 1, bl = fl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      M.H = Ud, n = t(a, u);
    } while (Qu);
    return n;
  }
  function zd() {
    var l = M.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? pe(t) : t, l = l.useState()[0], (fl !== null ? fl.memoizedState : null) !== l && (j.flags |= 1024), t;
  }
  function Zc() {
    var l = Ln !== 0;
    return Ln = 0, l;
  }
  function Vc(l, t, a) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~a;
  }
  function xc(l) {
    if (xn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      xn = !1;
    }
    ma = 0, bl = fl = j = null, Qu = !1, qe = Ln = 0, ju = null;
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
    if (fl === null) {
      var l = j.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = fl.next;
    var t = bl === null ? j.memoizedState : bl.next;
    if (t !== null)
      bl = t, fl = l;
    else {
      if (l === null)
        throw j.alternate === null ? Error(E(467)) : Error(E(310));
      fl = l, l = {
        memoizedState: fl.memoizedState,
        baseState: fl.baseState,
        baseQueue: fl.baseQueue,
        queue: fl.queue,
        next: null
      }, bl === null ? j.memoizedState = bl = l : bl = bl.next = l;
    }
    return bl;
  }
  function Kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function pe(l) {
    var t = qe;
    return qe += 1, ju === null && (ju = []), l = xm(ju, l, t), t = j, (bl === null ? t.memoizedState : bl.next) === null && (t = t.alternate, M.H = t === null || t.memoizedState === null ? po : Bo), l;
  }
  function Jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return pe(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Al) return ql(l);
    }
    throw Error(E(438, String(l)));
  }
  function Lc(l) {
    var t = null, a = j.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var u = j.alternate;
      u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (t = {
        data: u.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Kn(), j.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(l), u = 0; u < l; u++)
        a[u] = Wa;
    return t.index++, a;
  }
  function oa(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function wn(l) {
    var t = El();
    return Kc(t, fl, l);
  }
  function Kc(l, t, a) {
    var u = l.queue;
    if (u === null) throw Error(E(311));
    u.lastRenderedReducer = a;
    var e = l.baseQueue, n = u.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, u.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var c = f = null, i = null, y = t, g = !1;
      do {
        var b = y.lane & -536870913;
        if (b !== y.lane ? (J & b) === b : (ma & b) === b) {
          var v = y.revertLane;
          if (v === 0)
            i !== null && (i = i.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), b === fu && (g = !0);
          else if ((ma & v) === v) {
            y = y.next, v === fu && (g = !0);
            continue;
          } else
            b = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, i === null ? (c = i = b, f = n) : i = i.next = b, j.lanes |= v, Ba |= v;
          b = y.action, vu && a(n, b), n = y.hasEagerState ? y.eagerState : a(n, b);
        } else
          v = {
            lane: b,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, i === null ? (c = i = v, f = n) : i = i.next = v, j.lanes |= b, Ba |= b;
        y = y.next;
      } while (y !== null && y !== t);
      if (i === null ? f = n : i.next = c, !it(n, l.memoizedState) && (zl = !0, g && (a = Bu, a !== null)))
        throw a;
      l.memoizedState = n, l.baseState = f, l.baseQueue = i, u.lastRenderedState = n;
    }
    return e === null && (u.lanes = 0), [l.memoizedState, u.dispatch];
  }
  function Jc(l) {
    var t = El(), a = t.queue;
    if (a === null) throw Error(E(311));
    a.lastRenderedReducer = l;
    var u = a.dispatch, e = a.pending, n = t.memoizedState;
    if (e !== null) {
      a.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      it(n, t.memoizedState) || (zl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, u];
  }
  function lo(l, t, a) {
    var u = j, e = El(), n = V;
    if (n) {
      if (a === void 0) throw Error(E(407));
      a = a();
    } else a = t();
    var f = !it(
      (fl || e).memoizedState,
      a
    );
    if (f && (e.memoizedState = a, zl = !0), e = e.queue, $c(uo.bind(null, u, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || bl !== null && (bl.memoizedState.tag & 1) !== 0, Zu(
      l ? 9 : 8,
      { destroy: void 0 },
      ao.bind(null, u, e, a, t),
      null
    ), l) {
      if (u.flags |= 2048, il === null) throw Error(E(349));
      n || (ma & 127) !== 0 || to(u, t, a);
    }
    return a;
  }
  function to(l, t, a) {
    l.flags |= 16384, l = { getSnapshot: t, value: a }, t = j.updateQueue, t === null ? (t = Kn(), j.updateQueue = t, t.stores = [l]) : (a = t.stores, a === null ? t.stores = [l] : a.push(l));
  }
  function ao(l, t, a, u) {
    t.value = a, t.getSnapshot = u, eo(t) && no(l);
  }
  function uo(l, t, a) {
    return a(function() {
      eo(t) && no(l);
    });
  }
  function eo(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var a = t();
      return !it(l, a);
    } catch {
      return !0;
    }
  }
  function no(l) {
    var t = lu(l, 2);
    t !== null && Il(t, l, 2);
  }
  function wc(l) {
    var t = xl();
    if (typeof l == "function") {
      var a = l;
      if (l = a(), vu) {
        Sa(!0);
        try {
          a();
        } finally {
          Sa(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: oa,
      lastRenderedState: l
    }, t;
  }
  function fo(l, t, a, u) {
    return l.baseState = a, Kc(
      l,
      fl,
      typeof u == "function" ? u : oa
    );
  }
  function Nd(l, t, a, u, e) {
    if (Fn(l)) throw Error(E(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      M.T !== null ? a(!0) : n.isTransition = !1, u(n), a = t.pending, a === null ? (n.next = t.pending = n, co(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function co(l, t) {
    var a = t.action, u = t.payload, e = l.state;
    if (t.isTransition) {
      var n = M.T, f = {};
      f.types = n !== null ? n.types : null, M.T = f;
      try {
        var c = a(e, u), i = M.S;
        i !== null && i(f, c), io(l, t, c);
      } catch (y) {
        Wc(l, t, y);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), M.T = n;
      }
    } else
      try {
        n = a(e, u), io(l, t, n);
      } catch (y) {
        Wc(l, t, y);
      }
  }
  function io(l, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(u) {
        mo(l, t, u);
      },
      function(u) {
        return Wc(l, t, u);
      }
    ) : mo(l, t, a);
  }
  function mo(l, t, a) {
    t.status = "fulfilled", t.value = a, oo(t), l.state = a, t = l.pending, t !== null && (a = t.next, a === t ? l.pending = null : (a = a.next, t.next = a, co(l, a)));
  }
  function Wc(l, t, a) {
    var u = l.pending;
    if (l.pending = null, u !== null) {
      u = u.next;
      do
        t.status = "rejected", t.reason = a, oo(t), t = t.next;
      while (t !== u);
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
      var a = il.formState;
      if (a !== null) {
        l: {
          var u = j;
          if (V) {
            if (vl) {
              t: {
                for (var e = vl, n = Nt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = _t(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                vl = _t(
                  e.nextSibling
                ), u = e.data === "F!";
                break l;
              }
            }
            Oa(u);
          }
          u = !1;
        }
        u && (t = a[0]);
      }
    }
    return a = xl(), a.memoizedState = a.baseState = t, u = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vo,
      lastRenderedState: t
    }, a.queue = u, a = Ho.bind(
      null,
      j,
      u
    ), u.dispatch = a, u = wc(!1), n = li.bind(
      null,
      j,
      !1,
      u.queue
    ), u = xl(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, u.queue = e, a = Nd.bind(
      null,
      j,
      e,
      n,
      a
    ), e.dispatch = a, u.memoizedState = l, [t, a, !1];
  }
  function yo(l) {
    var t = El();
    return ro(t, fl, l);
  }
  function ro(l, t, a) {
    if (t = Kc(
      l,
      t,
      vo
    )[0], l = wn(oa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var u = pe(t);
      } catch (f) {
        throw f === Gu ? Gn : f;
      }
    else u = t;
    t = El();
    var e = t.queue, n = e.dispatch;
    return a !== t.memoizedState && (j.flags |= 2048, Zu(
      9,
      { destroy: void 0 },
      Od.bind(null, e, a),
      null
    )), [u, n, l];
  }
  function Od(l, t) {
    l.action = t;
  }
  function ho(l) {
    var t = El(), a = fl;
    if (a !== null)
      return ro(t, a, l);
    El(), t = t.memoizedState, a = El();
    var u = a.queue.dispatch;
    return a.memoizedState = l, [t, u, !1];
  }
  function Zu(l, t, a, u) {
    return l = { tag: l, create: a, deps: u, inst: t, next: null }, t = j.updateQueue, t === null && (t = Kn(), j.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = l.next = l : (u = a.next, a.next = l, l.next = u, t.lastEffect = l), l;
  }
  function go() {
    return El().memoizedState;
  }
  function Wn(l, t, a, u) {
    var e = xl();
    j.flags |= l, e.memoizedState = Zu(
      1 | t,
      { destroy: void 0 },
      a,
      u === void 0 ? null : u
    );
  }
  function $n(l, t, a, u) {
    var e = El();
    u = u === void 0 ? null : u;
    var n = e.memoizedState.inst;
    fl !== null && u !== null && Qc(u, fl.memoizedState.deps) ? e.memoizedState = Zu(t, n, a, u) : (j.flags |= l, e.memoizedState = Zu(
      1 | t,
      n,
      a,
      u
    ));
  }
  function Eo(l, t) {
    Wn(8390656, 8, l, t);
  }
  function $c(l, t) {
    $n(2048, 8, l, t);
  }
  function _d(l) {
    j.flags |= 4;
    var t = j.updateQueue;
    if (t === null)
      t = Kn(), j.updateQueue = t, t.events = [l];
    else {
      var a = t.events;
      a === null ? t.events = [l] : a.push(l);
    }
  }
  function So(l) {
    var t = El().memoizedState;
    return _d({ ref: t, nextImpl: l }), function() {
      if ((ll & 2) !== 0) throw Error(E(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function To(l, t) {
    return $n(4, 2, l, t);
  }
  function bo(l, t) {
    return $n(4, 4, l, t);
  }
  function zo(l, t) {
    if (typeof t == "function") {
      l = l();
      var a = t(l);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function No(l, t, a) {
    a = a != null ? a.concat([l]) : null, $n(4, 4, zo.bind(null, t, l), a);
  }
  function Fc() {
  }
  function Oo(l, t) {
    var a = El();
    t = t === void 0 ? null : t;
    var u = a.memoizedState;
    return t !== null && Qc(t, u[1]) ? u[0] : (a.memoizedState = [l, t], l);
  }
  function _o(l, t) {
    var a = El();
    t = t === void 0 ? null : t;
    var u = a.memoizedState;
    if (t !== null && Qc(t, u[1]))
      return u[0];
    if (u = l(), vu) {
      Sa(!0);
      try {
        l();
      } finally {
        Sa(!1);
      }
    }
    return a.memoizedState = [u, t], u;
  }
  function kc(l, t, a) {
    return a === void 0 || (ma & 1073741824) !== 0 && (J & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = a, l = pv(), j.lanes |= l, Ba |= l, a);
  }
  function Ao(l, t, a, u) {
    return it(a, t) ? a : Ca.current !== null ? (l = kc(l, a, u), it(l, t) || (zl = !0), l) : (ma & 106) === 0 || (ma & 1073741824) !== 0 && (J & 261930) === 0 ? (zl = !0, l.memoizedState = a) : (l = pv(), j.lanes |= l, Ba |= l, t);
  }
  function Do(l, t, a, u, e) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var f = M.T, c = {};
    c.types = f !== null ? f.types : null, M.T = c, li(l, !1, t, a);
    try {
      var i = e(), y = M.S;
      if (y !== null && y(c, i), i !== null && typeof i == "object" && typeof i.then == "function") {
        var g = Td(
          i,
          u
        );
        Be(
          l,
          t,
          g,
          yt(l)
        );
      } else
        Be(
          l,
          t,
          u,
          yt(l)
        );
    } catch (b) {
      Be(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: b },
        yt()
      );
    } finally {
      G.p = n, f !== null && c.types !== null && (f.types = c.types), M.T = f;
    }
  }
  function Ad() {
  }
  function Ic(l, t, a, u) {
    if (l.tag !== 5) throw Error(E(476));
    var e = Mo(l).queue;
    Do(
      l,
      e,
      t,
      Pt,
      a === null ? Ad : function() {
        return Uo(l), a(u);
      }
    );
  }
  function Mo(l) {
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
        lastRenderedReducer: oa,
        lastRenderedState: Pt
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: oa,
        lastRenderedState: a
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Uo(l) {
    var t = Mo(l);
    t.next === null && (t = l.alternate.memoizedState), Be(
      l,
      t.next.queue,
      {},
      yt()
    );
  }
  function Pc() {
    return ql(fe);
  }
  function Co() {
    return El().memoizedState;
  }
  function Ro() {
    return El().memoizedState;
  }
  function Dd(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = yt();
          l = Ma(a);
          var u = Ua(t, l, a);
          u !== null && (Il(u, t, a), Ce(u, t, a)), t = { cache: Dc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Md(l, t, a) {
    var u = yt();
    a = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Fn(l) ? Yo(t, a) : (a = Ec(l, t, a, u), a !== null && (Il(a, l, u), qo(a, t, u)));
  }
  function Ho(l, t, a) {
    var u = yt();
    Be(l, t, a, u);
  }
  function Be(l, t, a, u) {
    var e = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Fn(l)) Yo(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, c = n(f, a);
          if (e.hasEagerState = !0, e.eagerState = c, it(c, f))
            return Dn(l, t, e, 0), il === null && An(), !1;
        } catch {
        }
      if (a = Ec(l, t, e, u), a !== null)
        return Il(a, l, u), qo(a, t, u), !0;
    }
    return !1;
  }
  function li(l, t, a, u) {
    if (u = {
      lane: 2,
      revertLane: Li(),
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Fn(l)) {
      if (t) throw Error(E(479));
    } else
      t = Ec(
        l,
        a,
        u,
        2
      ), t !== null && Il(t, l, 2);
  }
  function Fn(l) {
    var t = l.alternate;
    return l === j || t !== null && t === j;
  }
  function Yo(l, t) {
    Qu = xn = !0;
    var a = l.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t;
  }
  function qo(l, t, a) {
    if ((a & 4194048) !== 0) {
      var u = t.lanes;
      u &= l.pendingLanes, a |= u, t.lanes = a, q0(l, a);
    }
  }
  var kn = {
    readContext: ql,
    use: Jn,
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
  }, po = {
    readContext: ql,
    use: Jn,
    useCallback: function(l, t) {
      return xl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: ql,
    useEffect: Eo,
    useImperativeHandle: function(l, t, a) {
      a = a != null ? a.concat([l]) : null, Wn(
        4194308,
        4,
        zo.bind(null, t, l),
        a
      );
    },
    useLayoutEffect: function(l, t) {
      return Wn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Wn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var a = xl();
      t = t === void 0 ? null : t;
      var u = l();
      if (vu) {
        Sa(!0);
        try {
          l();
        } finally {
          Sa(!1);
        }
      }
      return a.memoizedState = [u, t], u;
    },
    useReducer: function(l, t, a) {
      var u = xl();
      if (a !== void 0) {
        var e = a(t);
        if (vu) {
          Sa(!0);
          try {
            a(t);
          } finally {
            Sa(!1);
          }
        }
      } else e = t;
      return u.memoizedState = u.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, u.queue = l, l = l.dispatch = Md.bind(
        null,
        j,
        l
      ), [u.memoizedState, l];
    },
    useRef: function(l) {
      var t = xl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = wc(l);
      var t = l.queue, a = Ho.bind(null, j, t);
      return t.dispatch = a, [l.memoizedState, a];
    },
    useDebugValue: Fc,
    useDeferredValue: function(l, t) {
      var a = xl();
      return kc(a, l, t);
    },
    useTransition: function() {
      var l = wc(!1);
      return l = Do.bind(
        null,
        j,
        l.queue,
        !0,
        !1
      ), xl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, a) {
      var u = j, e = xl();
      if (V) {
        if (a === void 0)
          throw Error(E(407));
        a = a();
      } else {
        if (a = t(), il === null)
          throw Error(E(349));
        (J & 127) !== 0 || to(u, t, a);
      }
      e.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return e.queue = n, Eo(uo.bind(null, u, n, l), [
        l
      ]), u.flags |= 2048, Zu(
        9,
        { destroy: void 0 },
        ao.bind(
          null,
          u,
          n,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var l = xl(), t = il.identifierPrefix;
      if (V) {
        var a = xt, u = Vt;
        a = (u & ~(1 << 32 - ft(u) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Ln++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = bd++, t = "_" + t + "r_" + a.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Pc,
    useFormState: so,
    useActionState: so,
    useOptimistic: function(l) {
      var t = xl();
      t.memoizedState = t.baseState = l;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = li.bind(
        null,
        j,
        !0,
        a
      ), a.dispatch = t, [l, t];
    },
    useMemoCache: Lc,
    useCacheRefresh: function() {
      return xl().memoizedState = Dd.bind(
        null,
        j
      );
    },
    useEffectEvent: function(l) {
      var t = xl(), a = { impl: l };
      return t.memoizedState = a, function() {
        if ((ll & 2) !== 0)
          throw Error(E(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Bo = {
    readContext: ql,
    use: Jn,
    useCallback: Oo,
    useContext: ql,
    useEffect: $c,
    useImperativeHandle: No,
    useInsertionEffect: To,
    useLayoutEffect: bo,
    useMemo: _o,
    useReducer: wn,
    useRef: go,
    useState: function() {
      return wn(oa);
    },
    useDebugValue: Fc,
    useDeferredValue: function(l, t) {
      var a = El();
      return Ao(
        a,
        fl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wn(oa)[0], t = El().memoizedState;
      return [
        typeof l == "boolean" ? l : pe(l),
        t
      ];
    },
    useSyncExternalStore: lo,
    useId: Co,
    useHostTransitionStatus: Pc,
    useFormState: yo,
    useActionState: yo,
    useOptimistic: function(l, t) {
      var a = El();
      return fo(a, fl, l, t);
    },
    useMemoCache: Lc,
    useCacheRefresh: Ro,
    useEffectEvent: So
  }, Ud = {
    readContext: ql,
    use: Jn,
    useCallback: Oo,
    useContext: ql,
    useEffect: $c,
    useImperativeHandle: No,
    useInsertionEffect: To,
    useLayoutEffect: bo,
    useMemo: _o,
    useReducer: Jc,
    useRef: go,
    useState: function() {
      return Jc(oa);
    },
    useDebugValue: Fc,
    useDeferredValue: function(l, t) {
      var a = El();
      return fl === null ? kc(a, l, t) : Ao(
        a,
        fl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jc(oa)[0], t = El().memoizedState;
      return [
        typeof l == "boolean" ? l : pe(l),
        t
      ];
    },
    useSyncExternalStore: lo,
    useId: Co,
    useHostTransitionStatus: Pc,
    useFormState: ho,
    useActionState: ho,
    useOptimistic: function(l, t) {
      var a = El();
      return fl !== null ? fo(a, fl, l, t) : (a.baseState = l, [l, a.queue.dispatch]);
    },
    useMemoCache: Lc,
    useCacheRefresh: Ro,
    useEffectEvent: So
  };
  function ti(l, t, a, u) {
    t = l.memoizedState, a = a(u, t), a = a == null ? t : x({}, t, a), l.memoizedState = a, l.lanes === 0 && (l.updateQueue.baseState = a);
  }
  var ai = {
    enqueueSetState: function(l, t, a) {
      l = l._reactInternals;
      var u = yt(), e = Ma(u);
      e.payload = t, a != null && (e.callback = a), t = Ua(l, e, u), t !== null && (Il(t, l, u), Ce(t, l, u));
    },
    enqueueReplaceState: function(l, t, a) {
      l = l._reactInternals;
      var u = yt(), e = Ma(u);
      e.tag = 1, e.payload = t, a != null && (e.callback = a), t = Ua(l, e, u), t !== null && (Il(t, l, u), Ce(t, l, u));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var a = yt(), u = Ma(a);
      u.tag = 2, t != null && (u.callback = t), t = Ua(l, u, a), t !== null && (Il(t, l, a), Ce(t, l, a));
    }
  };
  function Go(l, t, a, u, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(u, n, f) : t.prototype && t.prototype.isPureReactComponent ? !ze(a, u) || !ze(e, n) : !0;
  }
  function Xo(l, t, a, u) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, u), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, u), t.state !== l && ai.enqueueReplaceState(t, t.state, null);
  }
  function su(l, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var u in t)
        u !== "ref" && (a[u] = t[u]);
    }
    if (l = l.defaultProps) {
      a === t && (a = x({}, a));
      for (var e in l)
        a[e] === void 0 && (a[e] = l[e]);
    }
    return a;
  }
  function Qo(l) {
    _n(l);
  }
  function jo(l) {
    console.error(l);
  }
  function Zo(l) {
    _n(l);
  }
  function In(l, t) {
    try {
      var a = l.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Vo(l, t, a) {
    try {
      var u = l.onCaughtError;
      u(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function ui(l, t, a) {
    return a = Ma(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      In(l, t);
    }, a;
  }
  function xo(l) {
    return l = Ma(l), l.tag = 3, l;
  }
  function Lo(l, t, a, u) {
    var e = a.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = u.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Vo(t, a, u);
      };
    }
    var f = a.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Vo(t, a, u), typeof e != "function" && (Ga === null ? Ga = /* @__PURE__ */ new Set([this]) : Ga.add(this));
      var c = u.stack;
      this.componentDidCatch(u.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Cd(l, t, a, u, e) {
    if (a.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
      if (t = a.alternate, t !== null && eu(
        t,
        a,
        e,
        !0
      ), a = pl.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Zl === null ? Tf() : a.alternate === null && gl === 0 && (gl = 3), a.flags &= -257, a.flags |= 65536, a.lanes = e, u === Xn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([u]) : t.add(u), Zi(l, u, e)), !1;
          case 22:
            return a.flags |= 65536, u === Xn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([u])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([u]) : a.add(u)), Zi(l, u, e)), !1;
        }
        throw Error(E(435, a.tag));
      }
      return Zi(l, u, e), Tf(), !1;
    }
    if (V)
      return t = pl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, u !== Nc && (l = Error(E(422), { cause: u }), _e(Tt(l, a)))) : (u !== Nc && (t = Error(E(423), {
        cause: u
      }), _e(
        Tt(t, a)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, u = Tt(u, a), e = ui(
        l.stateNode,
        u,
        e
      ), Yc(l, e), gl !== 4 && (gl = 2)), !1;
    var n = Error(E(520), { cause: u });
    if (n = Tt(n, a), Le === null ? Le = [n] : Le.push(n), gl !== 4 && (gl = 2), t === null) return !0;
    u = Tt(u, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, l = e & -e, a.lanes |= l, l = ui(a.stateNode, u, l), Yc(a, l), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ga === null || !Ga.has(n))))
            return a.flags |= 65536, e &= -e, a.lanes |= e, e = xo(e), Lo(
              e,
              l,
              a,
              u
            ), Yc(a, e), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var ei = Error(E(461)), zl = !1;
  function Ol(l, t, a, u) {
    t.child = l === null ? wm(t, null, a, u) : ou(
      t,
      l.child,
      a,
      u
    );
  }
  function Ko(l, t, a, u, e) {
    a = a.render;
    var n = t.ref;
    if ("ref" in u) {
      var f = {};
      for (var c in u)
        c !== "ref" && (f[c] = u[c]);
    } else f = u;
    return nu(t), u = jc(
      l,
      t,
      a,
      f,
      n,
      e
    ), c = Zc(), l !== null && !zl ? (Vc(l, t, e), va(l, t, e)) : (V && c && Rn(t), t.flags |= 1, Ol(l, t, u, e), t.child);
  }
  function Jo(l, t, a, u, e) {
    if (l === null) {
      var n = a.type;
      return typeof n == "function" && !Sc(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, wo(
        l,
        t,
        n,
        u,
        e
      )) : (l = Un(
        a.type,
        null,
        u,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !si(l, e)) {
      var f = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : ze, a(f, u) && l.ref === t.ref)
        return va(l, t, e);
    }
    return t.flags |= 1, l = na(n, u), l.ref = t.ref, l.return = t, t.child = l;
  }
  function wo(l, t, a, u, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (ze(n, u) && l.ref === t.ref)
        if (zl = !1, t.pendingProps = u = n, si(l, e))
          (l.flags & 131072) !== 0 && (zl = !0);
        else
          return t.lanes = l.lanes, va(l, t, e);
    }
    return ni(
      l,
      t,
      a,
      u,
      e
    );
  }
  function Wo(l, t, a, u) {
    var e = u.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), u.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, l !== null) {
          for (u = t.child = l.child, e = 0; u !== null; )
            e = e | u.lanes | u.childLanes, u = u.sibling;
          u = e & ~n;
        } else u = 0, t.child = null;
        return $o(
          l,
          t,
          n,
          a,
          u
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Bn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Fm(t, n) : pc(), km(t);
      else
        return u = t.lanes = 536870912, $o(
          l,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          u
        );
    } else
      n !== null ? (Bn(t, n.cachePool), Fm(t, n), Ha(), t.memoizedState = null) : (l !== null && Bn(t, null), pc(), Ha());
    return Ol(l, t, e, a), t.child;
  }
  function Ge(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function $o(l, t, a, u, e) {
    var n = Uc();
    return n = n === null ? null : { parent: Tl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, l !== null && Bn(t, null), pc(), km(t), l !== null && eu(l, t, u, !0), t.childLanes = e, null;
  }
  function Pn(l, t) {
    return t = lf(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Fo(l, t, a) {
    return ou(t, l.child, null, a), l = Pn(t, t.pendingProps), l.flags |= 2, mt(t), t.memoizedState = null, l;
  }
  function Rd(l, t, a) {
    var u = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (V) {
        if (u.mode === "hidden")
          return l = Pn(t, u), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ge(null, l);
        if (Gc(t), (l = vl) ? (l = zs(
          l,
          Nt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: za !== null ? { id: Vt, overflow: xt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Hm(l), a.return = t, t.child = a, Ml = t, vl = null)) : l = null, l === null) throw Oa(t);
        return t.lanes = 536870912, null;
      }
      return Pn(t, u);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Gc(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = Fo(
            l,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(E(558));
      else if (zl || eu(l, t, a, !1), e = (a & l.childLanes) !== 0, zl || e) {
        if (Ca.current === null) {
          if (u = il, u !== null && (f = p0(u, a), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, lu(l, f), Il(u, l, f), ei;
          Tf();
        }
        t = Fo(
          l,
          t,
          a
        );
      } else
        l = n.treeContext, vl = _t(f.nextSibling), Ml = t, V = !0, Na = null, Nt = !1, l !== null && pm(t, l), t = Pn(t, u), t.flags |= 134221824;
      return t;
    }
    return l = na(l.child, {
      mode: u.mode,
      children: u.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Vu(l, t) {
    var a = t.ref;
    if (a === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(E(284));
      (l === null || l.ref !== a) && (t.flags |= 4194816);
    }
  }
  function ni(l, t, a, u, e) {
    return nu(t), a = jc(
      l,
      t,
      a,
      u,
      void 0,
      e
    ), u = Zc(), l !== null && !zl ? (Vc(l, t, e), va(l, t, e)) : (V && u && Rn(t), t.flags |= 1, Ol(l, t, a, e), t.child);
  }
  function ko(l, t, a, u, e, n) {
    return nu(t), t.updateQueue = null, a = Pm(
      t,
      u,
      a,
      e
    ), Im(l), u = Zc(), l !== null && !zl ? (Vc(l, t, n), va(l, t, n)) : (V && u && Rn(t), t.flags |= 1, Ol(l, t, a, n), t.child);
  }
  function Io(l, t, a, u, e) {
    if (nu(t), t.stateNode === null) {
      var n = Hu, f = a.contextType;
      typeof f == "object" && f !== null && (n = ql(f)), n = new a(u, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ai, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = u, n.state = t.memoizedState, n.refs = {}, Rc(t), f = a.contextType, n.context = typeof f == "object" && f !== null ? ql(f) : Hu, n.state = t.memoizedState, f = a.getDerivedStateFromProps, typeof f == "function" && (ti(
        t,
        a,
        f,
        u
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ai.enqueueReplaceState(n, n.state, null), He(t, u, n, e), Re(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, i = su(a, c);
      n.props = i;
      var y = n.context, g = a.contextType;
      f = Hu, typeof g == "object" && g !== null && (f = ql(g));
      var b = a.getDerivedStateFromProps;
      g = typeof b == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || y !== f) && Xo(
        t,
        n,
        u,
        f
      ), Da = !1;
      var v = t.memoizedState;
      n.state = v, He(t, u, n, e), Re(), y = t.memoizedState, c || v !== y || Da ? (typeof b == "function" && (ti(
        t,
        a,
        b,
        u
      ), y = t.memoizedState), (i = Da || Go(
        t,
        a,
        i,
        u,
        v,
        y,
        f
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = u, t.memoizedState = y), n.props = u, n.state = y, n.context = f, u = i) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !1);
    } else {
      n = t.stateNode, Hc(l, t), f = t.memoizedProps, g = su(a, f), n.props = g, b = t.pendingProps, v = n.context, y = a.contextType, i = Hu, typeof y == "object" && y !== null && (i = ql(y)), c = a.getDerivedStateFromProps, (y = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== b || v !== i) && Xo(
        t,
        n,
        u,
        i
      ), Da = !1, v = t.memoizedState, n.state = v, He(t, u, n, e), Re();
      var h = t.memoizedState;
      f !== b || v !== h || Da || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof c == "function" && (ti(
        t,
        a,
        c,
        u
      ), h = t.memoizedState), (g = Da || Go(
        t,
        a,
        g,
        u,
        v,
        h,
        i
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(u, h, i), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        u,
        h,
        i
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = u, t.memoizedState = h), n.props = u, n.state = h, n.context = i, u = g) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), u = !1);
    }
    return n = u, Vu(l, t), u = (t.flags & 128) !== 0, n || u ? (n = t.stateNode, a = u && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && u ? (t.child = ou(
      t,
      l.child,
      null,
      e
    ), t.child = ou(
      t,
      null,
      a,
      e
    )) : Ol(l, t, a, e), t.memoizedState = n.state, l = t.child) : l = va(
      l,
      t,
      e
    ), l;
  }
  function Po(l, t, a, u) {
    return au(), t.flags |= 256, Ol(l, t, a, u), t.child;
  }
  var fi = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ci(l) {
    return { baseLanes: l, cachePool: Zm() };
  }
  function ii(l, t, a) {
    return l = l !== null ? l.childLanes & ~a : 0, t && (l |= st), l;
  }
  function lv(l, t, a) {
    var u = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Bl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (V) {
        if (e ? Ra(t) : Ha(), (l = vl) ? (l = zs(
          l,
          Nt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: za !== null ? { id: Vt, overflow: xt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Hm(l), a.return = t, t.child = a, Ml = t, vl = null)) : l = null, l === null) throw Oa(t);
        return c0(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = u.children, u = u.fallback, e ? (Ha(), e = t.mode, n = lf(
        { mode: "hidden", children: n },
        e
      ), u = tu(
        u,
        e,
        a,
        null
      ), n.return = t, u.return = t, n.sibling = u, t.child = n, u = t.child, u.memoizedState = ci(a), u.childLanes = ii(
        l,
        f,
        a
      ), t.memoizedState = fi, Ge(null, u)) : (Ra(t), mi(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var i = c.dehydrated;
      if (i !== null)
        return Hd(
          l,
          t,
          n,
          f,
          u,
          i,
          c,
          a
        );
    }
    return e ? (Ha(), e = u.fallback, n = t.mode, c = l.child, i = c.sibling, u = na(c, {
      mode: "hidden",
      children: u.children
    }), u.subtreeFlags = c.subtreeFlags & 1206910976, i !== null ? e = na(i, e) : (e = tu(
      e,
      n,
      a,
      null
    ), e.flags |= 2), e.return = t, u.return = t, u.sibling = e, t.child = u, Ge(null, u), u = t.child, e = l.child.memoizedState, e === null ? e = ci(a) : (n = e.cachePool, n !== null ? (c = Tl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Zm(), e = {
      baseLanes: e.baseLanes | a,
      cachePool: n
    }), u.memoizedState = e, u.childLanes = ii(
      l,
      f,
      a
    ), t.memoizedState = fi, Ge(l.child, u)) : (Ra(t), a = l.child, l = a.sibling, a = na(a, {
      mode: "visible",
      children: u.children
    }), a.return = t, a.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = a, t.memoizedState = null, a);
  }
  function mi(l, t) {
    return t = lf(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function lf(l, t) {
    return l = Wl(22, l, null, t), l.lanes = 0, l;
  }
  function tf(l, t, a) {
    return ou(t, l.child, null, a), l = mi(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Hd(l, t, a, u, e, n, f, c) {
    if (a)
      return t.flags & 256 ? (Ra(t), t.flags &= -257, tf(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Ha(), t.child = l.child, t.flags |= 128, null) : (Ha(), n = e.fallback, f = t.mode, e = lf(
        { mode: "visible", children: e.children },
        f
      ), n = tu(
        n,
        f,
        c,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, ou(t, l.child, null, c), e = t.child, e.memoizedState = ci(c), e.childLanes = ii(
        l,
        u,
        c
      ), t.memoizedState = fi, Ge(null, e));
    if (Ra(t), c0(n)) {
      if (u = n.nextSibling && n.nextSibling.dataset, u) var i = u.dgst;
      return u = i, u !== "" && (e = Error(E(419)), e.stack = "", e.digest = u, _e({ value: e, source: null, stack: null })), tf(
        l,
        t,
        c
      );
    }
    if (zl || eu(l, t, c, !1), u = (c & l.childLanes) !== 0, zl || u) {
      if (Ca.current !== null)
        return tf(
          l,
          t,
          c
        );
      if (u = il, u !== null && (e = p0(
        u,
        c
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, lu(l, e), Il(u, l, e), ei;
      return f0(n) || Tf(), tf(
        l,
        t,
        c
      );
    }
    return f0(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, vl = _t(n.nextSibling), Ml = t, V = !0, Na = null, Nt = !1, l !== null && pm(t, l), t = mi(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function tv(l, t, a) {
    l.lanes |= t;
    var u = l.alternate;
    u !== null && (u.lanes |= t), Yn(l.return, t, a);
  }
  function av(l) {
    for (var t = null; l !== null; ) {
      var a = l.alternate;
      a !== null && Vn(a) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function af(l, t, a, u, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: u,
      tail: a,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = u, f.tail = a, f.tailMode = e, f.treeForkCount = n);
  }
  function oi(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = l.child, l.child = t, t = a;
    }
  }
  function vi(l, t, a) {
    var u = t.pendingProps, e = u.revealOrder, n = u.tail;
    u = u.children;
    var f = Bl.current;
    if (t.flags & 128)
      return Ye(t, f), null;
    var c = (f & 2) !== 0;
    if (c ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Ye(t, f), e === "backwards" && l !== null ? (oi(l), Ol(l, t, u, a), oi(l)) : Ol(l, t, u, a), u = V ? Oe : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && tv(l, a, t);
        else if (l.tag === 19)
          tv(l, a, t);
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
    switch (e) {
      case "backwards":
        a = av(t.child), a === null ? (e = t.child, t.child = null) : (e = a.sibling, a.sibling = null, oi(t)), af(
          t,
          !0,
          e,
          null,
          n,
          u
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && Vn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = a, a = e, e = l;
        }
        af(
          t,
          !0,
          a,
          null,
          n,
          u
        );
        break;
      case "together":
        af(
          t,
          !1,
          null,
          null,
          void 0,
          u
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = av(t.child), a === null ? (e = t.child, t.child = null) : (e = a.sibling, a.sibling = null), af(
          t,
          !1,
          e,
          a,
          n,
          u
        );
    }
    return t.child;
  }
  function uv(l, t, a) {
    var u = t.pendingProps;
    return _a(t, t.type, u.value), Ol(l, t, u.children, a), t.child;
  }
  function va(l, t, a) {
    if (l !== null && (t.dependencies = l.dependencies), Ba |= t.lanes, (a & t.childLanes) === 0)
      if (l !== null) {
        if (eu(
          l,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(E(153));
    if (t.child !== null) {
      for (l = t.child, a = na(l, l.pendingProps), t.child = a, a.return = t; l.sibling !== null; )
        l = l.sibling, a = a.sibling = na(l, l.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function si(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function Yd(l, t, a) {
    switch (t.tag) {
      case 3:
        fn(t, t.stateNode.containerInfo), _a(t, Tl, l.memoizedState.cache), au();
        break;
      case 27:
      case 5:
        Qf(t);
        break;
      case 4:
        fn(t, t.stateNode.containerInfo);
        break;
      case 10:
        _a(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gc(t), null;
        break;
      case 13:
        var u = t.memoizedState;
        if (u !== null) {
          if (u.dehydrated !== null)
            return Ra(t), t.flags |= 128, null;
          u = eu(
            l,
            t,
            a,
            !1
          );
          var e = t.child.childLanes;
          return u || (a & e) !== 0 ? lv(l, t, a) : (Ra(t), l = va(
            l,
            t,
            a
          ), l !== null ? l.sibling : null);
        }
        Ra(t);
        break;
      case 19:
        if (t.flags & 128)
          return vi(
            l,
            t,
            a
          );
        if (e = (l.flags & 128) !== 0, u = (a & t.childLanes) !== 0, u || (eu(
          l,
          t,
          a,
          !1
        ), u = (a & t.childLanes) !== 0), e) {
          if (u)
            return vi(
              l,
              t,
              a
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), Ye(t, Bl.current), u) break;
        return null;
      case 22:
        return t.lanes = 0, Wo(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        _a(t, Tl, l.memoizedState.cache);
    }
    return va(l, t, a);
  }
  function ev(l, t, a) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        zl = !0;
      else {
        if (!si(l, a) && (t.flags & 128) === 0)
          return zl = !1, Yd(
            l,
            t,
            a
          );
        zl = (l.flags & 131072) !== 0;
      }
    else
      zl = !1, V && (t.flags & 1048576) !== 0 && qm(t, Oe, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var u = t.pendingProps;
          if (l = iu(t.elementType), t.type = l, typeof l == "function")
            Sc(l) ? (u = su(l, u), t.tag = 1, t = Io(
              null,
              t,
              l,
              u,
              a
            )) : (t.tag = 0, t = ni(
              null,
              t,
              l,
              u,
              a
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === _) {
                t.tag = 11, t = Ko(
                  null,
                  t,
                  l,
                  u,
                  a
                );
                break l;
              } else if (e === cl) {
                t.tag = 14, t = Jo(
                  null,
                  t,
                  l,
                  u,
                  a
                );
                break l;
              } else if (e === Al) {
                t.tag = 10, t.type = l, t = uv(
                  null,
                  t,
                  a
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
          a
        );
      case 1:
        return u = t.type, e = su(
          u,
          t.pendingProps
        ), Io(
          l,
          t,
          u,
          e,
          a
        );
      case 3:
        l: {
          if (fn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(E(387));
          u = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, Hc(l, t), He(t, u, null, a);
          var f = t.memoizedState;
          if (u = f.cache, _a(t, Tl, u), u !== n.cache && Ac(
            t,
            [Tl],
            a,
            !0
          ), Re(), u = f.element, n.isDehydrated)
            if (n = {
              element: u,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Po(
                l,
                t,
                u,
                a
              );
              break l;
            } else if (u !== e) {
              e = Tt(
                Error(E(424)),
                t
              ), _e(e), t = Po(
                l,
                t,
                u,
                a
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, vl = _t(l.firstChild), Ml = t, V = !0, Na = null, Nt = !0, a = wm(
                t,
                null,
                u,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
          else {
            if (au(), u === e) {
              t = va(
                l,
                t,
                a
              );
              break l;
            }
            Ol(l, t, u, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Vu(l, t), l === null ? (a = Us(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : V || (t.stateNode = is(
          t.type,
          t.pendingProps,
          ga.current,
          t
        )) : t.memoizedState = Us(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qf(t), l === null && V && (u = t.stateNode = _s(
          t.type,
          t.pendingProps,
          ga.current
        ), Ml = t, Nt = !0, e = vl, ja(t.type) ? (i0 = e, vl = _t(u.firstChild)) : vl = e), Ol(
          l,
          t,
          t.pendingProps.children,
          a
        ), Vu(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && V && ((e = u = vl) && (u = D1(
          u,
          t.type,
          t.pendingProps,
          Nt
        ), u !== null ? (t.stateNode = u, Ml = t, vl = _t(u.firstChild), Nt = !1, e = !0) : e = !1), e || Oa(t)), Qf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, u = n.children, Pi(e, n) ? u = null : f !== null && Pi(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = jc(
          l,
          t,
          zd,
          null,
          null,
          a
        ), fe._currentValue = e), Vu(l, t), Ol(l, t, u, a), t.child;
      case 6:
        return l === null && V && ((l = a = vl) && (a = M1(
          a,
          t.pendingProps,
          Nt
        ), a !== null ? (t.stateNode = a, Ml = t, vl = null, l = !0) : l = !1), l || Oa(t)), null;
      case 13:
        return lv(l, t, a);
      case 4:
        return fn(
          t,
          t.stateNode.containerInfo
        ), u = t.pendingProps, l === null ? t.child = ou(
          t,
          null,
          u,
          a
        ) : Ol(l, t, u, a), t.child;
      case 11:
        return Ko(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return u = t.pendingProps, Vu(l, t), Ol(l, t, u, a), t.child;
      case 8:
        return Ol(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Ol(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return uv(l, t, a);
      case 9:
        return e = t.type._context, u = t.pendingProps.children, nu(t), e = ql(e), u = u(e), t.flags |= 1, Ol(l, t, u, a), t.child;
      case 14:
        return Jo(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return wo(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return vi(l, t, a);
      case 31:
        return Rd(l, t, a);
      case 22:
        return Wo(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return nu(t), u = ql(Tl), l === null ? (e = Uc(), e === null && (e = il, n = Dc(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= a), e = n), t.memoizedState = { parent: u, cache: e }, Rc(t), _a(t, Tl, e)) : ((l.lanes & a) !== 0 && (Hc(l, t), He(t, null, null, a), Re()), e = l.memoizedState, n = t.memoizedState, e.parent !== u ? (e = { parent: u, cache: u }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), _a(t, Tl, u)) : (u = n.cache, _a(t, Tl, u), u !== e.cache && Ac(
          t,
          [Tl],
          a,
          !0
        ))), Ol(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), u = t.pendingProps, u.name != null && u.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : V && Rn(t), l !== null && l.memoizedProps.name !== u.name ? t.flags |= 4194816 : Vu(l, t), Ol(l, t, u.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(E(156, t.tag));
  }
  function sa(l) {
    l.flags |= 4;
  }
  function yi(l, t, a, u, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = a === null ? Ys(t, u) : Ys(t, u) && (u.src !== a.src || u.srcSet !== a.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qv()) l.flags |= 8192;
        else
          throw mu = Xn, Cc;
    } else l.flags &= -16777217;
  }
  function nv(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !qs(t))
      if (Qv()) l.flags |= 8192;
      else
        throw mu = Xn, Cc;
  }
  function uf(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? H0() : 536870912, l.lanes |= t, wu |= t);
  }
  function Xe(l, t) {
    if (!V)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = l.tail, u = null; a !== null; )
            a.alternate !== null && (u = a), a = a.sibling;
          u === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : u.sibling = null;
          break;
        default:
          for (t = l.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? l.tail = null : a.sibling = null;
      }
  }
  function sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, a = 0, u = 0;
    if (t)
      for (var e = l.child; e !== null; )
        a |= e.lanes | e.childLanes, u |= e.subtreeFlags & 1206910976, u |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        a |= e.lanes | e.childLanes, u |= e.subtreeFlags, u |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= u, l.childLanes = a, t;
  }
  function qd(l, t, a) {
    var u = t.pendingProps;
    switch (zc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return sl(t), null;
      case 1:
        return sl(t), null;
      case 3:
        return a = t.stateNode, u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), ia(Tl), Su(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (l === null || l.child === null) && (pu(t) ? sa(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Oc())), sl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (sa(t), n !== null ? (sl(t), nv(t, n)) : (sl(t), yi(
          t,
          e,
          null,
          u,
          a
        ))) : n ? n !== l.memoizedState ? (sa(t), sl(t), nv(t, n)) : (sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== u && sa(t), sl(t), yi(
          t,
          e,
          l,
          u,
          a
        )), null;
      case 27:
        if (cn(t), a = ga.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && sa(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(E(166));
            return sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = jt.current, pu(t) ? Bm(t) : (l = _s(e, u, a), t.stateNode = l, sa(t));
        }
        return sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && sa(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(E(166));
            return sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = jt.current, pu(t))
            Bm(t);
          else {
            var f = $e(
              ga.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof u.is == "string" ? f.createElement("select", {
                      is: u.is
                    }) : f.createElement("select"), u.multiple ? n.multiple = !0 : u.size && (n.size = u.size);
                    break;
                  default:
                    n = typeof u.is == "string" ? f.createElement(e, { is: u.is }) : f.createElement(e);
                }
            }
            n[Yl] = t, n[wl] = u;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (Xl(n, e, u), e) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break l;
              case "img":
                u = !0;
                break l;
              default:
                u = !1;
            }
            u && sa(t);
          }
        }
        return sl(t), t.subtreeFlags &= -33554433, yi(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== u && sa(t);
        else {
          if (typeof u != "string" && t.stateNode === null)
            throw Error(E(166));
          if (l = ga.current, pu(t)) {
            if (l = t.stateNode, a = t.memoizedProps, u = null, e = Ml, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  u = e.memoizedProps;
              }
            l[Yl] = t, l = !!(l.nodeValue === a || u !== null && u.suppressHydrationWarning === !0 || es(l.nodeValue, a)), l || Oa(t, !0);
          } else
            l = $e(l).createTextNode(
              u
            ), l[Yl] = t, t.stateNode = l;
        }
        return sl(t), null;
      case 31:
        if (a = t.memoizedState, l === null || l.memoizedState !== null) {
          if (u = pu(t), a !== null) {
            if (l === null) {
              if (!u) throw Error(E(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(E(557));
              l[Yl] = t;
            } else
              au(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            sl(t), l = !1;
          } else
            a = Oc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), l = !0;
          if (!l)
            return t.flags & 256 ? (mt(t), t) : (mt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(E(558));
        }
        return sl(t), null;
      case 13:
        if (u = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = pu(t), u !== null && u.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(E(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(E(317));
              e[Yl] = t;
            } else
              au(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            sl(t), e = !1;
          } else
            e = Oc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (mt(t), t) : (mt(t), null);
        }
        return mt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = u !== null, l = l !== null && l.memoizedState !== null, a && (u = t.child, e = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (e = u.alternate.memoizedState.cachePool.pool), n = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (n = u.memoizedState.cachePool.pool), n !== e && (u.flags |= 2048)), a !== l && a && (t.child.flags |= 8192), uf(t, t.updateQueue), sl(t), null);
      case 4:
        return Su(), l === null && Wi(t.stateNode.containerInfo), t.flags |= 67108864, sl(t), null;
      case 10:
        return ia(t.type), sl(t), null;
      case 19:
        if (Xc(t), u = t.memoizedState, u === null) return sl(t), null;
        if (e = (t.flags & 128) !== 0, n = u.rendering, n === null)
          if (e) Xe(u, !1);
          else {
            if (gl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Vn(l), n !== null) {
                  for (t.flags |= 128, Xe(u, !1), l = n.updateQueue, t.updateQueue = l, uf(t, l), t.subtreeFlags = 0, l = a, a = t.child; a !== null; )
                    Rm(a, l), a = a.sibling;
                  return Ye(
                    t,
                    Bl.current & 1 | 2
                  ), V && fa(t, u.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            u.tail !== null && et() > hf && (t.flags |= 128, e = !0, Xe(u, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Vn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, uf(t, l), Xe(u, !0), u.tail === null && u.tailMode !== "collapsed" && u.tailMode !== "visible" && !n.alternate && !V)
                return sl(t), null;
            } else
              2 * et() - u.renderingStartTime > hf && a !== 536870912 && (t.flags |= 128, e = !0, Xe(u, !1), t.lanes = 4194304);
          u.isBackwards ? (n.sibling = t.child, t.child = n) : (l = u.last, l !== null ? l.sibling = n : t.child = n, u.last = n);
        }
        if (u.tail !== null) {
          l = u.tail;
          l: {
            for (a = l; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break l;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return u.rendering = l, u.tail = l.sibling, u.renderingStartTime = et(), l.sibling = null, n = Bl.current, n = e ? n & 1 | 2 : n & 1, u.tailMode === "visible" || u.tailMode === "collapsed" || !a || V ? Ye(t, n) : (a = n, ol(pl, t), ol(Bl, a), Zl === null && (Zl = t)), V && fa(t, u.treeForkCount), l;
        }
        return sl(t), null;
      case 22:
      case 23:
        return mt(t), Bc(), u = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== u && (t.flags |= 8192) : u && (t.flags |= 8192), u ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : sl(t), a = t.updateQueue, a !== null && uf(t, a.retryQueue), a = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), u = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (u = t.memoizedState.cachePool.pool), u !== a && (t.flags |= 2048), l !== null && Hl(cu), null;
      case 24:
        return a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ia(Tl), sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, sl(t), null;
    }
    throw Error(E(156, t.tag));
  }
  function pd(l, t) {
    switch (zc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return ia(Tl), Su(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return cn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (mt(t), t.alternate === null)
            throw Error(E(340));
          au();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (mt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(E(340));
          au();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Su(), null;
      case 10:
        return ia(t.type), null;
      case 22:
      case 23:
        return mt(t), Bc(), l !== null && Hl(cu), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return ia(Tl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function fv(l, t) {
    switch (zc(t), t.tag) {
      case 3:
        ia(Tl), Su();
        break;
      case 26:
      case 27:
      case 5:
        cn(t);
        break;
      case 4:
        Su();
        break;
      case 31:
        t.memoizedState !== null && mt(t);
        break;
      case 13:
        mt(t);
        break;
      case 19:
        Xc(t);
        break;
      case 10:
        ia(t.type);
        break;
      case 22:
      case 23:
        mt(t), Bc(), l !== null && Hl(cu);
        break;
      case 24:
        ia(Tl);
    }
  }
  function Qe(l, t) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var e = u.next;
        a = e;
        do {
          if ((a.tag & l) === l) {
            u = void 0;
            var n = a.create, f = a.inst;
            u = n(), f.destroy = u;
          }
          a = a.next;
        } while (a !== e);
      }
    } catch (c) {
      el(t, t.return, c);
    }
  }
  function Ya(l, t, a) {
    try {
      var u = t.updateQueue, e = u !== null ? u.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        u = n;
        do {
          if ((u.tag & l) === l) {
            var f = u.inst, c = f.destroy;
            if (c !== void 0) {
              f.destroy = void 0, e = t;
              var i = a, y = c;
              try {
                y();
              } catch (g) {
                el(
                  e,
                  i,
                  g
                );
              }
            }
          }
          u = u.next;
        } while (u !== n);
      }
    } catch (g) {
      el(t, t.return, g);
    }
  }
  function cv(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var a = l.stateNode;
      try {
        $m(t, a);
      } catch (u) {
        el(l, l.return, u);
      }
    }
  }
  function iv(l, t, a) {
    a.props = su(
      l.type,
      l.memoizedProps
    ), a.state = l.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (u) {
      el(l, t, u);
    }
  }
  function Lt(l, t) {
    try {
      var a = l.ref;
      if (a !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var u = l.stateNode;
            break;
          case 30:
            var e = l.stateNode, n = ua(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = rs(n)), u = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new dt(l);
              T(
                l.child,
                !1,
                _1,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            u = l.stateNode;
            break;
          default:
            u = l.stateNode;
        }
        typeof a == "function" ? l.refCleanup = a(u) : a.current = u;
      }
    } catch (c) {
      el(l, t, c);
    }
  }
  function Gl(l, t) {
    var a = l.ref, u = l.refCleanup;
    if (a !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (e) {
          el(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (e) {
          el(l, t, e);
        }
      else a.current = null;
  }
  function ef(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        bs(
          l.stateNode,
          t[a]
        );
  }
  function mv(l) {
    for (var t = l.return; t !== null && (ri(t) && bs(l.stateNode, t.stateNode), !di(t)); )
      t = t.return;
  }
  function je(l) {
    for (var t = l.return; t !== null && (ri(t) && A1(l.stateNode, t.stateNode), !di(t)); )
      t = t.return;
  }
  function di(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function ri(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function hi(l) {
    var t = l.type, a = l.memoizedProps, u = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && u.focus();
          break l;
        case "img":
          a.src ? u.src = a.src : a.srcSet && (u.srcset = a.srcSet);
      }
    } catch (e) {
      el(l, l.return, e);
    }
  }
  function gi(l, t, a) {
    try {
      var u = l.stateNode;
      c1(u, l.type, a, t), u[wl] = t;
    } catch (e) {
      el(l, l.return, e);
    }
  }
  function ov(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && ja(l.type) || l.tag === 4;
  }
  function Ei(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || ov(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && ja(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Si(l, t, a, u) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Zt)), ef(l, u), k = !0;
    else if (e !== 4 && (e === 27 && (ef(l, u), u = null, ja(l.type) && (a = l.stateNode, t = null)), l = l.child, l !== null))
      for (Si(
        l,
        t,
        a,
        u
      ), l = l.sibling; l !== null; )
        Si(
          l,
          t,
          a,
          u
        ), l = l.sibling;
  }
  function nf(l, t, a, u) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e), ef(l, u), k = !0;
    else if (e !== 4 && (e === 27 && (ef(l, u), u = null, ja(l.type) && (a = l.stateNode)), l = l.child, l !== null))
      for (nf(
        l,
        t,
        a,
        u
      ), l = l.sibling; l !== null; )
        nf(
          l,
          t,
          a,
          u
        ), l = l.sibling;
  }
  function vv(l) {
    var t = l.stateNode, a = l.memoizedProps;
    try {
      for (var u = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Xl(t, u, a), t[Yl] = l, t[wl] = a;
    } catch (n) {
      el(l, l.return, n);
    }
  }
  var ff = !1, ot = null;
  function sv(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ff = !0);
  }
  var Kt = null;
  function yv() {
    var l = Kt;
    return Kt = null, l;
  }
  var $l = 0;
  function xu(l, t, a, u, e) {
    return $l = 0, dv(
      l.child,
      t,
      a,
      u,
      e
    );
  }
  function dv(l, t, a, u, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (u !== null) {
          var c = a0(f);
          u.push(c), c.view && (n = !0);
        } else
          n || a0(f).view && (n = !0);
        ff = !0, ys(
          f,
          $l === 0 ? t : t + "_" + $l,
          a
        ), $l++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || dv(
        l.child,
        t,
        a,
        u,
        e
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Jt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? ds(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Jt(
        l.child,
        t
      )), l = l.sibling;
  }
  function cf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (cf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(E(544));
          var a = t.name;
          t = ea(t.default, t.share), t !== "none" && (xu(
            l,
            a,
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
      var a = l.stateNode, u = l.memoizedProps, e = ua(u, a), n = ea(
        u.default,
        a.paired ? u.share : u.enter
      );
      n !== "none" ? xu(l, e, n, null, !1) ? (cf(l), a.paired || t || ku(l, u.onEnter)) : Jt(l.child, !1) : cf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ti(l, t), l = l.sibling;
    else cf(l);
  }
  function bi(l) {
    if (ot !== null && ot.size !== 0) {
      var t = ot;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var a = l.memoizedProps, u = a.name;
              if (u != null && u !== "auto") {
                var e = t.get(u);
                if (e !== void 0) {
                  var n = ea(
                    a.default,
                    a.share
                  );
                  if (n !== "none" && (xu(
                    l,
                    u,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, ku(l, a.onShare)) : Jt(l.child, !1)), t.delete(u), t.size === 0) break;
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
      var t = l.memoizedProps, a = ua(t, l.stateNode), u = ot !== null ? ot.get(a) : void 0, e = ea(
        t.default,
        u !== void 0 ? t.share : t.exit
      );
      e !== "none" && (xu(l, a, e, null, !1) ? u !== void 0 ? (e = l.stateNode, u.paired = e, e.paired = u, ot.delete(a), ku(l, t.onShare)) : ku(l, t.onExit) : Jt(l.child, !1)), ot !== null && bi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zi(l), l = l.sibling;
    else
      ot !== null && bi(l);
  }
  function rv(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, a = ua(t, l.stateNode);
        t = ea(t.default, t.update), l.flags &= -5, t !== "none" && xu(
          l,
          a,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && rv(l);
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
  function mf(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Jt(l.child, !1), Ni(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        mf(l), l = l.sibling;
    else Ni(l);
  }
  function hv(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Jt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && hv(l), l = l.sibling;
  }
  function Oi(l, t, a, u, e, n, f) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (n !== null && $l < n.length) {
          var y = n[$l], g = a0(i);
          (y.view || g.view) && (c = !0);
          var b;
          if (b = (l.flags & 4) === 0)
            if (g.clip) b = !0;
            else {
              b = y.rect;
              var v = g.rect;
              b = b.y !== v.y || b.x !== v.x || b.height !== v.height || b.width !== v.width;
            }
          b && (l.flags |= 4), g.abs ? g = !y.abs : (y = y.rect, g = g.rect, g = y.height !== g.height || y.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && ys(
          i,
          $l === 0 ? a : a + "_" + $l,
          e
        ), c && (l.flags & 4) !== 0 || (Kt === null && (Kt = []), Kt.push(
          i,
          $l === 0 ? u : u + "_" + $l,
          t.memoizedProps
        )), $l++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Oi(
        l,
        t.child,
        a,
        u,
        e,
        n,
        f
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function gv(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var a = l.memoizedProps, u = l.stateNode, e = ua(a, u), n = ea(a.default, a.update), f;
        f = l.memoizedState, l.memoizedState = null, u = l;
        var c = l.child;
        $l = 0, e = Oi(
          u,
          c,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && ku(l, a.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && gv(l);
      l = l.sibling;
    }
  }
  var Ul = !1, al = !1, wt = !1, _i = !1, Ev = typeof WeakSet == "function" ? WeakSet : Set, Cl = null, Wt = !1, Ze = !1, of = !1, Ai = !1;
  function Bd(l, t, a) {
    if (l = l.containerInfo, ki = ce, l = bm(l), sc(l)) {
      if ("selectionStart" in l)
        var u = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          u = (u = l.ownerDocument) && u.defaultView || window;
          var e = u.getSelection && u.getSelection();
          if (e && e.rangeCount !== 0) {
            u = e.anchorNode;
            var n = e.anchorOffset, f = e.focusNode;
            e = e.focusOffset;
            try {
              u.nodeType, f.nodeType;
            } catch {
              u = null;
              break l;
            }
            var c = 0, i = -1, y = -1, g = 0, b = 0, v = l, h = null;
            t: for (; ; ) {
              for (var O; v !== u || n !== 0 && v.nodeType !== 3 || (i = c + n), v !== f || e !== 0 && v.nodeType !== 3 || (y = c + e), v.nodeType === 3 && (c += v.nodeValue.length), (O = v.firstChild) !== null; )
                h = v, v = O;
              for (; ; ) {
                if (v === l) break t;
                if (h === u && ++g === n && (i = c), h === f && ++b === e && (y = c), (O = v.nextSibling) !== null) break;
                v = h, h = v.parentNode;
              }
              v = O;
            }
            u = i === -1 || y === -1 ? null : { start: i, end: y };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (Ii = { focusedElem: l, selectionRange: u }, ce = !1, a = (a & 335544064) === a, Cl = t, t = a ? 9270 : 1024; Cl !== null; ) {
      if (l = Cl, a && (u = l.deletions, u !== null))
        for (n = 0; n < u.length; n++)
          a && zi(u[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        a && sv(l), vf(a);
      else {
        if (l.tag === 22) {
          if (u = l.alternate, l.memoizedState !== null) {
            u !== null && u.memoizedState === null && a && zi(u), vf(a);
            continue;
          } else if (u !== null && u.memoizedState !== null) {
            a && sv(l), vf(a);
            continue;
          }
        }
        u = l.child, (l.subtreeFlags & t) !== 0 && u !== null ? (u.return = l, Cl = u) : (a && rv(l), vf(a));
      }
    }
    ot = null;
  }
  function vf(l) {
    for (; Cl !== null; ) {
      var t = Cl, a = l, u = t.alternate, e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((e & 1024) !== 0 && u !== null) {
            a = void 0, e = u.memoizedProps, u = u.memoizedState;
            var n = t.stateNode;
            try {
              var f = su(
                t.type,
                e
              );
              a = n.getSnapshotBeforeUpdate(
                f,
                u
              ), n.__reactInternalSnapshotBeforeUpdate = a;
            } catch (c) {
              el(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (u = t.stateNode.containerInfo, a = u.nodeType, a === 9)
              n0(u);
            else if (a === 1)
              switch (u.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  n0(u);
                  break;
                default:
                  u.textContent = "";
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
          a && u !== null && (a = ua(
            u.memoizedProps,
            u.stateNode
          ), e = t.memoizedProps, e = ea(e.default, e.update), e !== "none" && xu(
            u,
            a,
            e,
            u.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(E(163));
      }
      if (u = t.sibling, u !== null) {
        u.return = t.return, Cl = u;
        break;
      }
      Cl = t.return;
    }
  }
  function Sv(l, t, a) {
    var u = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        $t(l, a), u & 4 && Qe(5, a);
        break;
      case 1:
        if ($t(l, a), u & 4)
          if (l = a.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              el(a, a.return, f);
            }
          else {
            var e = su(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              el(
                a,
                a.return,
                f
              );
            }
          }
        u & 64 && cv(a), u & 512 && Lt(a, a.return);
        break;
      case 3:
        if ($t(l, a), u & 64 && (l = a.updateQueue, l !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            $m(l, t);
          } catch (f) {
            el(a, a.return, f);
          }
        }
        break;
      case 27:
        t === null && u & 4 && vv(a);
      case 26:
      case 5:
        $t(l, a), t === null && u & 4 && hi(a), u & 512 && Lt(a, a.return);
        break;
      case 12:
        $t(l, a);
        break;
      case 31:
        $t(l, a), u & 4 && Nv(l, a);
        break;
      case 13:
        $t(l, a), u & 4 && Ov(l, a), u & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = Wd.bind(
          null,
          a
        ), U1(l, a))));
        break;
      case 22:
        if (u = a.memoizedState !== null || Ul, !u) {
          var n = t !== null && t.memoizedState !== null || al;
          t = Ul, e = al, Ul = u, (al = n) && !e ? (u = 2, (a.subtreeFlags & 8772) !== 0 && (u |= 1), Ht(
            l,
            a,
            u
          )) : $t(l, a), Ul = t, al = e;
        }
        break;
      case 30:
        $t(l, a), u & 512 && Lt(a, a.return);
        break;
      case 7:
        u & 512 && Lt(a, a.return);
      default:
        $t(l, a);
    }
  }
  function Di(l, t) {
    for (l = l.child; l !== null; )
      Tv(l, t), l = l.sibling;
  }
  function Tv(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var a = l.stateNode;
          if (t) {
            var u = a.style;
            typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (i) {
          el(l, l.return, i);
        }
        Mi(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, k = !0;
        } catch (i) {
          el(l, l.return, i);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? ss(c, !0) : ss(l.stateNode, !1);
        } catch (i) {
          el(l, l.return, i);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Di(l, t);
        break;
      default:
        Di(l, t);
    }
  }
  function Mi(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var a = l, u = t;
          switch (a.tag) {
            case 4:
              Tv(a, u);
              break l;
            case 22:
              a.memoizedState === null && Mi(a, u);
              break l;
            default:
              Mi(a, u);
          }
        }
        l = l.sibling;
      }
  }
  function bv(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, bv(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && rn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var dl = null, Fl = !1;
  function Ct(l, t, a) {
    for (a = a.child; a !== null; )
      zv(l, t, a), a = a.sibling;
  }
  function zv(l, t, a) {
    if (nt && typeof nt.onCommitFiberUnmount == "function")
      try {
        nt.onCommitFiberUnmount(oe, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        al || Gl(a, t), Ct(
          l,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !al && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        al || Gl(a, t), je(a);
        var u = dl, e = Fl;
        ja(a.type) && (dl = a.stateNode, Fl = !1), Ct(
          l,
          t,
          a
        ), As(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), dl = u, Fl = e;
        break;
      case 5:
        al || Gl(a, t), je(a);
      case 6:
        if (a.tag === 6 && je(a), u = dl, e = Fl, dl = null, Ct(
          l,
          t,
          a
        ), dl = u, Fl = e, dl !== null)
          if (Fl)
            try {
              (dl.nodeType === 9 ? dl.body : dl.nodeName === "HTML" ? dl.ownerDocument.body : dl).removeChild(a.stateNode), k = !0;
            } catch (n) {
              el(
                a,
                t,
                n
              );
            }
          else
            try {
              dl.removeChild(a.stateNode), k = !0;
            } catch (n) {
              el(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        dl !== null && (Fl ? (l = dl, vs(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          a.stateNode
        ), ie(l)) : vs(dl, a.stateNode));
        break;
      case 4:
        u = dl, e = Fl, dl = a.stateNode.containerInfo, Fl = !0, Ct(
          l,
          t,
          a
        ), dl = u, Fl = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ya(2, a, t), al || Ya(4, a, t), Ct(
          l,
          t,
          a
        );
        break;
      case 1:
        al || (Gl(a, t), u = a.stateNode, typeof u.componentWillUnmount == "function" && iv(
          a,
          t,
          u
        )), Ct(
          l,
          t,
          a
        );
        break;
      case 21:
        Ct(
          l,
          t,
          a
        );
        break;
      case 22:
        al = (u = al) || a.memoizedState !== null, Ct(
          l,
          t,
          a
        ), al = u;
        break;
      case 30:
        Gl(a, t), Ct(
          l,
          t,
          a
        );
        break;
      case 7:
        al || Gl(a, t), Ct(
          l,
          t,
          a
        );
        break;
      default:
        Ct(
          l,
          t,
          a
        );
    }
  }
  function Nv(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ie(l);
      } catch (a) {
        el(t, t.return, a);
      }
    }
  }
  function Ov(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ie(l);
      } catch (a) {
        el(t, t.return, a);
      }
  }
  function Gd(l) {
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
  function sf(l, t) {
    var a = Gd(l);
    t.forEach(function(u) {
      if (!a.has(u)) {
        a.add(u);
        var e = $d.bind(null, l, u);
        u.then(e, e);
      }
    });
  }
  function Ll(l, t, a) {
    var u = t.deletions;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var n = u[e], f = l, c = t, i = c;
        l: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (ja(i.type)) {
                dl = i.stateNode, Fl = !1;
                break l;
              }
              break;
            case 5:
              dl = i.stateNode, Fl = !1;
              break l;
            case 3:
            case 4:
              dl = i.stateNode.containerInfo, Fl = !0;
              break l;
          }
          i = i.return;
        }
        if (dl === null) throw Error(E(160));
        zv(f, c, n), dl = null, Fl = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        _v(t, l, a), t = t.sibling;
  }
  var Rt = null;
  function _v(l, t, a) {
    var u = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (u = l.updateQueue, u = u !== null ? u.events : null, u !== null))
          for (var n = 0; n < u.length; n++) {
            var f = u[n];
            f.ref.impl = f.nextImpl;
          }
        Ll(t, l, a), Kl(l), e & 4 && (Ya(3, l, l.return), Qe(3, l), Ya(5, l, l.return));
        break;
      case 1:
        Ll(t, l, a), Kl(l), e & 512 && (al || u === null || Gl(u, u.return)), e & 64 && Ul && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (a = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (n = Rt, Ll(t, l, a), Kl(l), e & 512 && (al || u === null || Gl(u, u.return)), e & 4)
          if (e = u !== null ? u.memoizedState : null, a = l.memoizedState, u === null)
            if (a === null)
              if (l.stateNode === null)
                if (Ul)
                  l.stateNode = is(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, a = l.memoizedProps, e = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        u = e.getElementsByTagName("title")[0], (!u || u[ye] || u[Yl] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = e.createElement(t), e.head.insertBefore(
                          u,
                          e.querySelector("head > title")
                        )), Xl(u, t, a), u[Yl] = l, Dl(u), t = u;
                        break l;
                      case "link":
                        if (n = Hs(
                          "link",
                          "href",
                          e
                        ).get(t + (a.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (u = n[f], u.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && u.getAttribute("rel") === (a.rel == null ? null : a.rel) && u.getAttribute("title") === (a.title == null ? null : a.title) && u.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        u = e.createElement(t), Xl(u, t, a), e.head.appendChild(u);
                        break;
                      case "meta":
                        if (n = Hs(
                          "meta",
                          "content",
                          e
                        ).get(t + (a.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (u = n[f], u.getAttribute("content") === (a.content == null ? null : "" + a.content) && u.getAttribute("name") === (a.name == null ? null : a.name) && u.getAttribute("property") === (a.property == null ? null : a.property) && u.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && u.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        u = e.createElement(t), Xl(u, t, a), e.head.appendChild(u);
                        break;
                      default:
                        throw Error(E(468, t));
                    }
                    u[Yl] = l, Dl(u), t = u;
                  }
                  l.stateNode = t;
                }
              else
                Ul || s0(n, l.type, l.stateNode);
            else
              l.stateNode = Rs(
                n,
                a,
                l.memoizedProps
              );
          else
            e !== a ? (e === null ? (t = u.stateNode, t === null || al || t.parentNode.removeChild(t)) : e.count--, a === null ? Ul || s0(n, l.type, l.stateNode) : Rs(n, a, l.memoizedProps)) : a === null && l.stateNode !== null && gi(
              l,
              l.memoizedProps,
              u.memoizedProps
            );
        break;
      case 27:
        Ll(t, l, a), Kl(l), e & 512 && (al || u === null || Gl(u, u.return)), u !== null && e & 4 && gi(
          l,
          l.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (n = wt, wt = !1, Ll(t, l, a), wt = n, Kl(l), e & 512 && (al || u === null || Gl(u, u.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            _u(t, ""), k = !0;
          } catch (g) {
            el(l, l.return, g);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, gi(
          l,
          t,
          u !== null ? u.memoizedProps : t
        )), e & 1024 && (_i = !0);
        break;
      case 6:
        if (Ll(t, l, a), Kl(l), e & 4) {
          if (l.stateNode === null)
            throw Error(E(162));
          t = l.memoizedProps, a = l.stateNode;
          try {
            a.nodeValue = t, k = !0;
          } catch (g) {
            el(l, l.return, g);
          }
        }
        break;
      case 3:
        if (k = !1, Df = null, n = Rt, Rt = Fe(t.containerInfo), Ll(t, l, a), Rt = n, Kl(l), e & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            ie(t.containerInfo);
          } catch (g) {
            el(l, l.return, g);
          }
        _i && (_i = !1, Av(l)), k = !1;
        break;
      case 4:
        e = wt, wt = Ul, u = K0(), n = Rt, Rt = Fe(
          l.stateNode.containerInfo
        ), Ll(t, l, a), Kl(l), Rt = n, k && Ze && (of = !0), k = u, wt = e;
        break;
      case 12:
        Ll(t, l, a), Kl(l);
        break;
      case 31:
        Ll(t, l, a), Kl(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sf(l, t)));
        break;
      case 13:
        Ll(t, l, a), Kl(l), l.child.flags & 8192 && l.memoizedState !== null != (u !== null && u.memoizedState !== null) && (rf = et()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = u !== null && u.memoizedState !== null;
        var c = Ul, i = al, y = wt;
        Ul = c || n, wt = y || n, al = i || f, Ll(t, l, a), al = i, wt = y, Ul = c, Kl(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || u === null || f || Ul || al || (t = f || al, a = Ul, u = al, Ul = n || Ul, al = t, qa(l, 2), Ul = a, al = u), !n && wt || Di(l, n)), e & 4 && (t = l.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, sf(l, a))));
        break;
      case 19:
        Ll(t, l, a), Kl(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sf(l, t)));
        break;
      case 30:
        e & 512 && (al || u === null || Gl(u, u.return)), e = K0(), n = Ze, f = (a & 335544064) === a, c = l.memoizedProps, Ze = f && ea(
          c.default,
          c.update
        ) !== "none", Ll(t, l, a), Kl(l), f && u !== null && k && (l.flags |= 4), Ze = n, k = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (al || u === null || Gl(u, u.return)), u && u.stateNode !== null && (u.stateNode._fragmentFiber = l);
      default:
        Ll(t, l, a), Kl(l);
    }
  }
  function Kl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var a, u = l.return; u !== null; ) {
          if (ov(u)) {
            a = u;
            break;
          }
          u = u.return;
        }
        u = null;
        for (var e = l.return; e !== null; ) {
          if (ri(e)) {
            var n = e.stateNode;
            u === null ? u = [n] : u.push(n);
          }
          if (di(e)) break;
          e = e.return;
        }
        var f = u;
        if (a == null) throw Error(E(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, i = Ei(l);
            nf(
              l,
              i,
              c,
              f
            );
            break;
          case 5:
            var y = a.stateNode;
            a.flags & 32 && (_u(y, ""), a.flags &= -33);
            var g = Ei(l);
            nf(
              l,
              g,
              y,
              f
            );
            break;
          case 3:
          case 4:
            var b = a.stateNode.containerInfo, v = Ei(l);
            Si(
              l,
              v,
              b,
              f
            );
            break;
          default:
            throw Error(E(161));
        }
      } catch (h) {
        el(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Av(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Av(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ce = !0, t.reset(), ce = !1), l = l.sibling;
      }
  }
  function Lu(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dv(t, l), t = t.sibling;
    else gv(t);
  }
  function Dv(l, t) {
    var a = l.alternate;
    if (a === null) Ti(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Ai = Wt = !1, yv(), Lu(t, l), !Wt && !of) {
            if (l = Kt, l !== null)
              for (var u = 0; u < l.length; u += 3) {
                a = l[u];
                var e = l[u + 1];
                ds(a, l[u + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + e + ")"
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
          Lu(t, l);
          break;
        case 4:
          u = Wt, Wt = !1, Lu(t, l), Wt && (of = !0), Wt = u;
          break;
        case 22:
          l.memoizedState === null && (a.memoizedState !== null ? Ti(l, !1) : Lu(t, l));
          break;
        case 30:
          u = Wt, e = yv(), Wt = !1, Lu(t, l), Wt && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = ua(n, f), f = ua(a.memoizedProps, f);
          var c = ea(n.default, n.update);
          c === "none" ? t = !1 : (n = a.memoizedState, a.memoizedState = null, a = l.child, $l = 0, t = Oi(
            l,
            a,
            t,
            f,
            c,
            n,
            !0
          ), $l !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ku(
            l,
            l.memoizedProps.onUpdate
          ), Kt = e) : e !== null && (e.push.apply(e, Kt), Kt = e), Wt = (l.flags & 32) !== 0 ? !0 : u;
          break;
        default:
          Lu(t, l);
      }
  }
  function $t(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Sv(l, t.alternate, t), t = t.sibling;
  }
  function qa(l, t) {
    for (l = l.child; l !== null; ) {
      var a = l, u = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ya(4, a, a.return), qa(
            a,
            u
          );
          break;
        case 1:
          Gl(a, a.return);
          var e = a.stateNode;
          typeof e.componentWillUnmount == "function" && iv(
            a,
            a.return,
            e
          ), qa(
            a,
            u
          );
          break;
        case 27:
          (u & 2) !== 0 && As(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          Gl(a, a.return), a.tag !== 5 && a.tag !== 27 || je(a), qa(
            a,
            u
          );
          break;
        case 6:
          je(a);
          break;
        case 26:
          Gl(a, a.return), e = a.stateNode, a.memoizedState !== null || e === null || al || e.parentNode.removeChild(e), qa(
            a,
            u
          );
          break;
        case 22:
          a.memoizedState === null && qa(
            a,
            u
          );
          break;
        case 30:
          Gl(a, a.return), qa(
            a,
            u
          );
          break;
        case 7:
          Gl(a, a.return);
        default:
          qa(
            a,
            u
          );
      }
      l = l.sibling;
    }
  }
  function Ht(l, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var u = t.alternate, e = l, n = t, f = n.flags, c = (a & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ht(
            e,
            n,
            a
          ), Qe(4, n);
          break;
        case 1:
          if (Ht(
            e,
            n,
            a
          ), u = n, e = u.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (g) {
              el(u, u.return, g);
            }
          if (u = n, e = u.updateQueue, e !== null) {
            var i = u.stateNode;
            try {
              var y = e.shared.hiddenCallbacks;
              if (y !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < y.length; e++)
                  Wm(y[e], i);
            } catch (g) {
              el(u, u.return, g);
            }
          }
          c && f & 64 && cv(n), Lt(n, n.return);
          break;
        case 27:
          (a & 2) !== 0 && vv(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || mv(n), Ht(
            e,
            n,
            a
          ), c && u === null && f & 4 && hi(n), Lt(n, n.return);
          break;
        case 6:
          mv(n);
          break;
        case 26:
          i = n.stateNode, n.memoizedState !== null || i === null || Ul || s0(
            Fe(i.ownerDocument),
            n.type,
            i
          ), Ht(
            e,
            n,
            a
          ), c && u === null && f & 4 && hi(n), Lt(n, n.return);
          break;
        case 12:
          Ht(
            e,
            n,
            a
          );
          break;
        case 31:
          Ht(
            e,
            n,
            a
          ), c && f & 4 && Nv(e, n);
          break;
        case 13:
          Ht(
            e,
            n,
            a
          ), c && f & 4 && Ov(e, n);
          break;
        case 22:
          n.memoizedState === null && Ht(
            e,
            n,
            a
          ), Lt(n, n.return);
          break;
        case 30:
          Ht(
            e,
            n,
            a
          ), Lt(n, n.return);
          break;
        case 7:
          Lt(n, n.return);
        default:
          Ht(
            e,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ui(l, t) {
    var a = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (l != null && l.refCount++, a != null && Ae(a));
  }
  function Ci(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ae(l));
  }
  function Ot(l, t, a, u) {
    var e = (a & 335544064) === a;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Mv(
          l,
          t,
          a,
          u
        ), t = t.sibling;
    else e && hv(t);
  }
  function Mv(l, t, a, u) {
    var e = (a & 335544064) === a;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && mf(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ot(
          l,
          t,
          a,
          u
        ), n & 2048 && Qe(9, t);
        break;
      case 1:
        Ot(
          l,
          t,
          a,
          u
        );
        break;
      case 3:
        Ot(
          l,
          t,
          a,
          u
        ), e && Ai && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ae(n)));
        break;
      case 12:
        if (n & 2048) {
          Ot(
            l,
            t,
            a,
            u
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, c = f.id, i = f.onPostCommit;
            typeof i == "function" && i(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            el(t, t.return, y);
          }
        } else
          Ot(
            l,
            t,
            a,
            u
          );
        break;
      case 31:
        Ot(
          l,
          t,
          a,
          u
        );
        break;
      case 13:
        Ot(
          l,
          t,
          a,
          u
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, c = t.alternate, t.memoizedState !== null ? (e && c !== null && c.memoizedState === null && mf(c), f._visibility & 2 ? Ot(
          l,
          t,
          a,
          u
        ) : Ve(
          l,
          t
        )) : (e && c !== null && c.memoizedState !== null && mf(t), f._visibility & 2 ? Ot(
          l,
          t,
          a,
          u
        ) : (f._visibility |= 2, Ku(
          l,
          t,
          a,
          u,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Ui(c, t);
        break;
      case 24:
        Ot(
          l,
          t,
          a,
          u
        ), n & 2048 && Ci(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (Jt(n.child, !0), Jt(t.child, !0))), Ot(
          l,
          t,
          a,
          u
        );
        break;
      default:
        Ot(
          l,
          t,
          a,
          u
        );
    }
  }
  function Ku(l, t, a, u, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, c = a, i = u, y = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ku(
            n,
            f,
            c,
            i,
            e
          ), Qe(8, f);
          break;
        case 23:
          break;
        case 22:
          var g = f.stateNode;
          f.memoizedState !== null ? g._visibility & 2 ? Ku(
            n,
            f,
            c,
            i,
            e
          ) : Ve(
            n,
            f
          ) : (g._visibility |= 2, Ku(
            n,
            f,
            c,
            i,
            e
          )), e && y & 2048 && Ui(
            f.alternate,
            f
          );
          break;
        case 24:
          Ku(
            n,
            f,
            c,
            i,
            e
          ), e && y & 2048 && Ci(f.alternate, f);
          break;
        default:
          Ku(
            n,
            f,
            c,
            i,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Ve(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = l, u = t, e = u.flags;
        switch (u.tag) {
          case 22:
            Ve(a, u), e & 2048 && Ui(
              u.alternate,
              u
            );
            break;
          case 24:
            Ve(a, u), e & 2048 && Ci(u.alternate, u);
            break;
          default:
            Ve(a, u);
        }
        t = t.sibling;
      }
  }
  var yu = 8192;
  function du(l, t, a) {
    if (l.subtreeFlags & yu)
      for (l = l.child; l !== null; )
        Uv(
          l,
          t,
          a
        ), l = l.sibling;
  }
  function Uv(l, t, a) {
    switch (l.tag) {
      case 26:
        du(
          l,
          t,
          a
        ), l.flags & yu && (l.memoizedState !== null ? x1(
          a,
          Rt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Bs(a, l)));
        break;
      case 5:
        du(
          l,
          t,
          a
        ), l.flags & yu && (l = l.stateNode, (t & 335544128) === t && Bs(a, l));
        break;
      case 3:
      case 4:
        var u = Rt;
        Rt = Fe(l.stateNode.containerInfo), du(
          l,
          t,
          a
        ), Rt = u;
        break;
      case 22:
        l.memoizedState === null && (u = l.alternate, u !== null && u.memoizedState !== null ? (u = yu, yu = 16777216, du(
          l,
          t,
          a
        ), yu = u) : du(
          l,
          t,
          a
        ));
        break;
      case 30:
        if ((l.flags & yu) !== 0 && (u = l.memoizedProps.name, u != null && u !== "auto")) {
          var e = l.stateNode;
          e.paired = null, ot === null && (ot = /* @__PURE__ */ new Map()), ot.set(u, e);
        }
        du(
          l,
          t,
          a
        );
        break;
      default:
        du(
          l,
          t,
          a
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
  function xe(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var u = t[a];
          Cl = u, Hv(
            u,
            l
          );
        }
      Cv(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Rv(l), l = l.sibling;
  }
  function Rv(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        xe(l), l.flags & 2048 && Ya(9, l, l.return);
        break;
      case 3:
        xe(l);
        break;
      case 12:
        xe(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yf(l)) : xe(l);
        break;
      default:
        xe(l);
    }
  }
  function yf(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var u = t[a];
          Cl = u, Hv(
            u,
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
          Ya(8, t, t.return), yf(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, yf(t));
          break;
        default:
          yf(t);
      }
      l = l.sibling;
    }
  }
  function Hv(l, t) {
    for (; Cl !== null; ) {
      var a = Cl;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ya(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var u = a.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          Ae(a.memoizedState.cache);
      }
      if (u = a.child, u !== null) u.return = a, Cl = u;
      else
        l: for (a = l; Cl !== null; ) {
          u = Cl;
          var e = u.sibling, n = u.return;
          if (bv(u), u === a) {
            Cl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Cl = e;
            break l;
          }
          Cl = n;
        }
    }
  }
  var Xd = {
    getCacheForType: function(l) {
      var t = ql(Tl), a = t.data.get(l);
      return a === void 0 && (a = l(), t.data.set(l, a)), a;
    },
    cacheSignal: function() {
      return ql(Tl).controller.signal;
    }
  }, Qd = typeof WeakMap == "function" ? WeakMap : Map, ll = 0, il = null, L = null, J = 0, ul = 0, vt = null, pa = !1, Ju = !1, Ri = !1, ya = 0, gl = 0, Ba = 0, ru = 0, df = 0, st = 0, wu = 0, Le = null, kl = null, Hi = !1, rf = 0, Yv = 0, hf = 1 / 0, gf = null, Ga = null, rl = 0, Yt = null, hu = null, Ft = 0, Yi = 0, qi = null, qv = null, Wu = null, $u = null, Fu = null, Ke = 0, Ef = null;
  function yt() {
    return (ll & 2) !== 0 && J !== 0 ? J & -J : M.T !== null ? Li() : B0();
  }
  function pv() {
    if (st === 0)
      if ((J & 536870912) === 0 || V) {
        var l = vn;
        vn <<= 1, (vn & 3932160) === 0 && (vn = 262144), st = l;
      } else st = 536870912;
    return l = pl.current, l !== null && (l.flags |= 32), st;
  }
  function ku(l, t) {
    if (t != null) {
      var a = l.stateNode, u = a.ref;
      u === null && (u = a.ref = rs(
        ua(l.memoizedProps, a)
      )), $u === null && ($u = []), $u.push(t.bind(null, u));
    }
  }
  function Il(l, t, a) {
    (l === il && (ul === 2 || ul === 9) || l.cancelPendingCommit !== null) && (Iu(l, 0), Xa(
      l,
      J,
      st,
      !1
    )), se(l, a), ((ll & 2) === 0 || l !== il) && (l === il && ((ll & 2) === 0 && (ru |= a), gl === 4 && Xa(
      l,
      J,
      st,
      !1
    )), kt(l));
  }
  function Bv(l, t, a) {
    if ((ll & 6) !== 0) throw Error(E(327));
    var u = !a && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ve(l, t), e = u ? Vd(l, t) : Bi(l, t, !0), n = u;
    do {
      if (e === 0) {
        Ju && !u && Xa(l, t, 0, !1);
        break;
      } else {
        if (a = l.current.alternate, n && !jd(a)) {
          e = Bi(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var c = l;
              e = Le;
              var i = c.current.memoizedState.isDehydrated;
              if (i && (Iu(c, f).flags |= 256), f = Bi(
                c,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Ri && !i) {
                  c.errorRecoveryDisabledLanes |= n, ru |= n, e = 4;
                  break l;
                }
                n = kl, kl = e, n !== null && (kl === null ? kl = n : kl.push.apply(
                  kl,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          Iu(l, 0), Xa(l, t, 0, !0);
          break;
        }
        l: {
          switch (u = l, n = e, n) {
            case 0:
            case 1:
              throw Error(E(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xa(
                u,
                t,
                st,
                !pa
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
          if ((t & 62914560) === t && (e = rf + 300 - et(), 10 < e)) {
            if (Xa(
              u,
              t,
              st,
              !pa
            ), yn(u, 0, !0) !== 0) break l;
            Ft = t, u.timeoutHandle = t0(
              Gv.bind(
                null,
                u,
                a,
                kl,
                gf,
                Hi,
                t,
                st,
                ru,
                wu,
                pa,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Gv(
            u,
            a,
            kl,
            gf,
            Hi,
            t,
            st,
            ru,
            wu,
            pa,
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
  function Gv(l, t, a, u, e, n, f, c, i, y, g, b, v, h) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, D = (n & 335544064) === n;
    if (b = null, (D || O & 8192 || (O & 16785408) === 16785408) && (b = {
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
    ), D && (O = b, D = l.containerInfo, D = (D.nodeType === 9 ? D : D.ownerDocument).__reactViewTransition, D != null && (O.count++, O.waitingForViewTransition = !0, O = Pe.bind(O), D.finished.then(O, O))), O = (n & 62914560) === n ? rf - et() : (n & 4194048) === n ? Yv - et() : 0, O = L1(
      b,
      O
    ), O !== null)) {
      Ft = n, l.cancelPendingCommit = O(
        Kv.bind(
          null,
          l,
          t,
          n,
          a,
          u,
          e,
          f,
          c,
          i,
          y,
          g,
          b,
          null,
          v,
          h
        )
      ), Xa(l, n, f, !y);
      return;
    }
    Kv(
      l,
      t,
      n,
      a,
      u,
      e,
      f,
      c,
      i,
      y,
      g,
      b
    );
  }
  function jd(l) {
    for (var t = l; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var u = 0; u < a.length; u++) {
          var e = a[u], n = e.getSnapshot;
          e = e.value;
          try {
            if (!it(n(), e)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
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
  function Xa(l, t, a, u) {
    t = R0(l, t), t &= ~df, t &= ~ru, l.suspendedLanes |= t, l.pingedLanes &= ~t, u && (l.warmLanes |= t), u = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - ft(e), f = 1 << n;
      u[n] = -1, e &= ~f;
    }
    a !== 0 && Y0(l, a, t);
  }
  function Sf() {
    return (ll & 6) === 0 ? (Je(0), !1) : !0;
  }
  function pi() {
    if (L !== null) {
      if (ul === 0)
        var l = L.return;
      else
        l = L, ca = uu = null, xc(l), Xu = null, Ue = 0, l = L;
      for (; l !== null; )
        fv(l.alternate, l), l = l.return;
      L = null;
    }
  }
  function Iu(l, t) {
    var a = l.timeoutHandle;
    return a !== -1 && (l.timeoutHandle = -1, o1(a)), a = l.cancelPendingCommit, a !== null && (l.cancelPendingCommit = null, a()), Ft = 0, pi(), il = l, L = a = na(l.current, null), J = t, ul = 0, vt = null, pa = !1, Ju = ve(l, t), Ri = !1, wu = st = df = ru = Ba = gl = 0, kl = Le = null, Hi = !1, ya = R0(l, t), An(), a;
  }
  function Xv(l, t) {
    j = null, M.H = kn, t === Gu || t === Gn ? (t = Lm(), ul = 3) : t === Cc ? (t = Lm(), ul = 4) : ul = t === ei ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, vt = t, L === null && (gl = 1, In(
      l,
      Tt(t, l.current)
    ));
  }
  function Qv() {
    var l = pl.current;
    return l === null ? !0 : (J & 4194048) === J ? Zl === null : (J & 62914560) === J || (J & 536870912) !== 0 ? l === Zl : !1;
  }
  function jv() {
    var l = M.H;
    return M.H = kn, l === null ? kn : l;
  }
  function Zv() {
    var l = M.A;
    return M.A = Xd, l;
  }
  function Tf() {
    gl = 4, pa || (J & 4194048) !== J && pl.current !== null || (Ju = !0), (Ba & 134217727) === 0 && (ru & 134217727) === 0 || il === null || Xa(
      il,
      J,
      st,
      !1
    );
  }
  function Bi(l, t, a) {
    var u = ll;
    ll |= 2;
    var e = jv(), n = Zv();
    (il !== l || J !== t) && (gf = null, Iu(l, t)), t = !1;
    var f = gl;
    l: do
      try {
        if (ul !== 0 && L !== null) {
          var c = L, i = vt;
          switch (ul) {
            case 8:
              pi(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              pl.current === null && (t = !0);
              var y = ul;
              if (ul = 0, vt = null, Pu(l, c, i, y), a && Ju) {
                f = 0;
                break l;
              }
              break;
            default:
              y = ul, ul = 0, vt = null, Pu(l, c, i, y);
          }
        }
        Zd(), f = gl;
        break;
      } catch (g) {
        Xv(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, ca = uu = null, ll = u, M.H = e, M.A = n, L === null && (il = null, J = 0, An()), f;
  }
  function Zd() {
    for (; L !== null; ) Vv(L);
  }
  function Vd(l, t) {
    var a = ll;
    ll |= 2;
    var u = jv(), e = Zv();
    il !== l || J !== t ? (gf = null, hf = et() + 500, Iu(l, t)) : Ju = ve(
      l,
      t
    );
    l: do
      try {
        if (ul !== 0 && L !== null) {
          t = L;
          var n = vt;
          t: switch (ul) {
            case 1:
              ul = 0, vt = null, Pu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Vm(n)) {
                ul = 0, vt = null, xv(t);
                break;
              }
              t = function() {
                ul !== 2 && ul !== 9 || il !== l || (ul = 7), kt(l);
              }, n.then(t, t);
              break l;
            case 3:
              ul = 7;
              break l;
            case 4:
              ul = 5;
              break l;
            case 7:
              Vm(n) ? (ul = 0, vt = null, xv(t)) : (ul = 0, vt = null, Pu(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (L.tag) {
                case 26:
                  f = L.memoizedState;
                case 5:
                case 27:
                  var c = L;
                  if (f ? qs(f) : c.stateNode.complete) {
                    ul = 0, vt = null;
                    var i = c.sibling;
                    if (i !== null) L = i;
                    else {
                      var y = c.return;
                      y !== null ? (L = y, bf(y)) : L = null;
                    }
                    break t;
                  }
              }
              ul = 0, vt = null, Pu(l, t, n, 5);
              break;
            case 6:
              ul = 0, vt = null, Pu(l, t, n, 6);
              break;
            case 8:
              pi(), gl = 6;
              break l;
            default:
              throw Error(E(462));
          }
        }
        xd();
        break;
      } catch (g) {
        Xv(l, g);
      }
    while (!0);
    return ca = uu = null, M.H = u, M.A = e, ll = a, L !== null ? 0 : (il = null, J = 0, An(), gl);
  }
  function xd() {
    for (; L !== null && !fy(); )
      Vv(L);
  }
  function Vv(l) {
    var t = ev(l.alternate, l, ya);
    l.memoizedProps = l.pendingProps, t === null ? bf(l) : L = t;
  }
  function xv(l) {
    var t = l, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ko(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          J
        );
        break;
      case 11:
        t = ko(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          J
        );
        break;
      case 5:
        xc(t);
        var u = t;
        u === Ml && (V ? (Hn(u), u.tag === 5 && u.stateNode != null && (vl = u.stateNode)) : (Hn(u), V = !0));
      default:
        fv(a, t), t = L = Rm(t, ya), t = ev(a, t, ya);
    }
    l.memoizedProps = l.pendingProps, t === null ? bf(l) : L = t;
  }
  function Pu(l, t, a, u) {
    ca = uu = null, xc(t), Xu = null, Ue = 0;
    var e = t.return;
    try {
      if (Cd(
        l,
        e,
        t,
        a,
        J
      )) {
        gl = 1, In(
          l,
          Tt(a, l.current)
        ), L = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw L = e, n;
      gl = 1, In(
        l,
        Tt(a, l.current)
      ), L = null;
      return;
    }
    t.flags & 32768 ? (V || u === 1 ? l = !0 : Ju || (J & 536870912) !== 0 ? l = !1 : (pa = l = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = pl.current, u !== null && u.tag === 13 && (u.flags |= 16384))), Lv(t, l)) : bf(t);
  }
  function bf(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Lv(
          t,
          pa
        );
        return;
      }
      l = t.return;
      var a = qd(
        t.alternate,
        t,
        ya
      );
      if (a !== null) {
        L = a;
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
      var a = pd(l.alternate, l);
      if (a !== null) {
        a.flags &= 32767, L = a;
        return;
      }
      if (a = l.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (l = l.sibling, l !== null)) {
        L = l;
        return;
      }
      L = l = a;
    } while (l !== null);
    gl = 6, L = null;
  }
  function Kv(l, t, a, u, e, n, f, c, i, y, g, b) {
    l.cancelPendingCommit = null;
    do
      zf();
    while (rl !== 0);
    if ((ll & 6) !== 0) throw Error(E(327));
    if (t !== null) {
      if (t === l.current) throw Error(E(177));
      l === il && (L = il = null, J = 0), hu = t, Yt = l, Ft = a, qi = e, qv = u, Ld(
        l,
        t,
        a,
        f,
        c,
        i,
        b
      );
    }
  }
  function Ld(l, t, a, u, e, n, f) {
    var c = t.lanes | t.childLanes;
    if (Yi = c, c |= gc, hy(
      l,
      a,
      c,
      u,
      e,
      n
    ), $u = null, (a & 335544064) === a ? (Fu = Ed(l), u = 10262) : (Fu = null, u = 10256), (t.subtreeFlags & u) !== 0 || (t.flags & u) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Fd(mn, function() {
      return ji(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ff = !1, u = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || u) {
      u = M.T, M.T = null, e = G.p, G.p = 2, n = ll, ll |= 4;
      try {
        Bd(l, t, a);
      } finally {
        ll = n, G.p = e, M.T = u;
      }
    }
    rl = 1, ff ? Wu = h1(
      f,
      l.containerInfo,
      Fu,
      Gi,
      Xi,
      Jd,
      Qi,
      ji,
      Kd
    ) : (Gi(), Xi(), Qi());
  }
  function Kd(l) {
    if (rl !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Jd() {
    rl === 3 && (rl = 0, Dv(hu, Yt), rl = 4);
  }
  function Gi() {
    if (rl === 1) {
      rl = 0;
      var l = Yt, t = hu, a = Ft, u = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || u) {
        u = M.T, M.T = null;
        var e = G.p;
        G.p = 2;
        var n = ll;
        ll |= 4;
        try {
          Ze = of = !1, _v(t, l, a), a = Ii;
          var f = bm(l.containerInfo), c = a.focusedElem, i = a.selectionRange;
          if (f !== c && c && c.ownerDocument && Tm(
            c.ownerDocument.documentElement,
            c
          )) {
            if (i !== null && sc(c)) {
              var y = i.start, g = i.end;
              if (g === void 0 && (g = y), "selectionStart" in c)
                c.selectionStart = y, c.selectionEnd = Math.min(
                  g,
                  c.value.length
                );
              else {
                var b = c.ownerDocument || document, v = b && b.defaultView || window;
                if (v.getSelection) {
                  var h = v.getSelection(), O = c.textContent.length, D = Math.min(i.start, O), Z = i.end === void 0 ? D : Math.min(i.end, O);
                  !h.extend && D > Z && (f = Z, Z = D, D = f);
                  var s = Sm(
                    c,
                    D
                  ), m = Sm(
                    c,
                    Z
                  );
                  if (s && m && (h.rangeCount !== 1 || h.anchorNode !== s.node || h.anchorOffset !== s.offset || h.focusNode !== m.node || h.focusOffset !== m.offset)) {
                    var r = b.createRange();
                    r.setStart(s.node, s.offset), h.removeAllRanges(), D > Z ? (h.addRange(r), h.extend(m.node, m.offset)) : (r.setEnd(m.node, m.offset), h.addRange(r));
                  }
                }
              }
            }
            for (b = [], h = c; h = h.parentNode; )
              h.nodeType === 1 && b.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < b.length; c++) {
              var S = b[c];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          ce = !!ki, Ii = ki = null;
        } finally {
          ll = n, G.p = e, M.T = u;
        }
      }
      l.current = t, rl = 2;
    }
  }
  function Xi() {
    if (rl === 2) {
      rl = 0;
      var l = Yt, t = hu, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = M.T, M.T = null;
        var u = G.p;
        G.p = 2;
        var e = ll;
        ll |= 4;
        try {
          Sv(l, t.alternate, t);
        } finally {
          ll = e, G.p = u, M.T = a;
        }
      }
      rl = 3;
    }
  }
  function Qi() {
    if (rl === 4 || rl === 3) {
      rl = 0;
      var l = Wu;
      Wu = null, cy();
      var t = Yt, a = hu, u = Ft, e = qv, n = (u & 335544064) === u ? 10262 : 10256;
      if ((a.subtreeFlags & n) !== 0 || (a.flags & n) !== 0 ? rl = 5 : (rl = 0, hu = Yt = null, Jv(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ga = null), Wf(u), a = a.stateNode, nt && typeof nt.onCommitFiberRoot == "function")
        try {
          nt.onCommitFiberRoot(
            oe,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        a = M.T, n = G.p, G.p = 2, M.T = null;
        try {
          for (var f = t.onRecoverableError, c = 0; c < e.length; c++) {
            var i = e[c];
            f(i.value, {
              componentStack: i.stack
            });
          }
        } finally {
          M.T = a, G.p = n;
        }
      }
      if (e = $u, f = Fu, Fu = null, e !== null && ($u = null, f === null && (f = []), l !== null))
        for (i = 0; i < e.length; i++)
          a = (0, e[i])(
            f
          ), a !== void 0 && l.finished.finally(a);
      (Ft & 3) !== 0 && zf(), kt(t), n = t.pendingLanes, (u & 261930) !== 0 && (n & 42) !== 0 ? t === Ef ? Ke++ : (Ke = 0, Ef = t) : (Ke = 0, Ef = null), Je(0);
    }
  }
  function Jv(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ae(t)));
  }
  function zf() {
    return Wu !== null && (Wu.skipTransition(), Wu = null), Gi(), Xi(), Qi(), ji();
  }
  function ji() {
    if (rl !== 5) return !1;
    var l = Yt, t = Yi;
    Yi = 0;
    var a = Wf(Ft), u = M.T, e = G.p;
    try {
      G.p = 32 > a ? 32 : a, M.T = null, a = qi, qi = null;
      var n = Yt, f = Ft;
      if (rl = 0, hu = Yt = null, Ft = 0, (ll & 6) !== 0) throw Error(E(331));
      var c = ll;
      if (ll |= 4, Rv(n.current), Mv(
        n,
        n.current,
        f,
        a
      ), ll = c, Je(0, !1), nt && typeof nt.onPostCommitFiberRoot == "function")
        try {
          nt.onPostCommitFiberRoot(oe, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = e, M.T = u, Jv(l, t);
    }
  }
  function wv(l, t, a) {
    t = Tt(a, t), t = ui(l.stateNode, t, 2), l = Ua(l, t, 2), l !== null && (se(l, 2), kt(l));
  }
  function el(l, t, a) {
    if (l.tag === 3)
      wv(l, l, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          wv(
            t,
            l,
            a
          );
          break;
        } else if (t.tag === 1) {
          var u = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (Ga === null || !Ga.has(u))) {
            l = Tt(a, l), a = xo(2), u = Ua(t, a, 2), u !== null && (Lo(
              a,
              u,
              t,
              l
            ), se(u, 2), kt(u));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zi(l, t, a) {
    var u = l.pingCache;
    if (u === null) {
      u = l.pingCache = new Qd();
      var e = /* @__PURE__ */ new Set();
      u.set(t, e);
    } else
      e = u.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), u.set(t, e));
    e.has(a) || (Ri = !0, e.add(a), l = wd.bind(null, l, t, a), t.then(l, l));
  }
  function wd(l, t, a) {
    var u = l.pingCache;
    u !== null && u.delete(t), l.pingedLanes |= l.suspendedLanes & a, l.warmLanes &= ~a, il === l && (J & a) === a && ((gl === 4 || gl === 3 && (J & 62914560) === J && 300 > et() - rf) && (ll & 2) === 0 ? Iu(l, 0) : df |= a, wu === J && (wu = 0)), kt(l);
  }
  function Wv(l, t) {
    t === 0 && (t = H0()), l = lu(l, t), l !== null && (se(l, t), kt(l));
  }
  function Wd(l) {
    var t = l.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Wv(l, a);
  }
  function $d(l, t) {
    var a = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var u = l.stateNode, e = l.memoizedState;
        e !== null && (a = e.retryLane);
        break;
      case 19:
        u = l.stateNode;
        break;
      case 22:
        u = l.stateNode._retryCache;
        break;
      default:
        throw Error(E(314));
    }
    u !== null && u.delete(t), Wv(l, a);
  }
  function Fd(l, t) {
    return Lf(l, t);
  }
  var le = null, te = null, Vi = !1, Nf = !1, xi = !1, Qa = 0;
  function kt(l) {
    l !== te && l.next === null && (te === null ? le = te = l : te = te.next = l), Nf = !0, Vi || (Vi = !0, Id());
  }
  function Je(l, t) {
    if (!xi && Nf) {
      xi = !0;
      do
        for (var a = !1, u = le; u !== null; ) {
          if (l !== 0) {
            var e = u.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = u.suspendedLanes, c = u.pingedLanes;
              n = (1 << 31 - ft(42 | l) + 1) - 1, n &= e & ~(f & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, Iv(u, n));
          } else
            n = J, n = yn(
              u,
              u === il ? n : 0,
              u.cancelPendingCommit !== null || u.timeoutHandle !== -1
            ), (n & 3) === 0 || ve(u, n) || (a = !0, Iv(u, n));
          u = u.next;
        }
      while (a);
      xi = !1;
    }
  }
  function kd() {
    $v();
  }
  function $v() {
    Nf = Vi = !1;
    var l = 0;
    Qa !== 0 && m1() && (l = Qa);
    for (var t = et(), a = null, u = le; u !== null; ) {
      var e = u.next, n = Fv(u, t);
      n === 0 ? (u.next = null, a === null ? le = e : a.next = e, e === null && (te = a)) : (a = u, (l !== 0 || (n & 3) !== 0) && (Nf = !0)), u = e;
    }
    rl !== 0 && rl !== 5 || Je(l), Qa !== 0 && (Qa = 0);
  }
  function Fv(l, t) {
    for (var a = l.suspendedLanes, u = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - ft(n), c = 1 << f, i = e[f];
      i === -1 ? ((c & a) === 0 || (c & u) !== 0) && (e[f] = ry(c, t)) : i <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = il, a = J, a = yn(
      l,
      l === t ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u = l.callbackNode, a === 0 || l === t && (ul === 2 || ul === 9) || l.cancelPendingCommit !== null)
      return u !== null && u !== null && Kf(u), l.callbackNode = null, l.callbackPriority = 0;
    if ((a & 3) === 0 || ve(l, a)) {
      if (t = a & -a, t === l.callbackPriority) return t;
      switch (u !== null && Kf(u), Wf(a)) {
        case 2:
        case 8:
          a = U0;
          break;
        case 32:
          a = mn;
          break;
        case 268435456:
          a = C0;
          break;
        default:
          a = mn;
      }
      return u = kv.bind(null, l), a = Lf(a, u), l.callbackPriority = t, l.callbackNode = a, t;
    }
    return u !== null && u !== null && Kf(u), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function kv(l, t) {
    if (rl !== 0 && rl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var a = l.callbackNode;
    if (zf() && l.callbackNode !== a)
      return null;
    var u = J;
    return u = yn(
      l,
      l === il ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u === 0 ? null : (Bv(l, u, t), Fv(l, et()), l.callbackNode != null && l.callbackNode === a ? kv.bind(null, l) : null);
  }
  function Iv(l, t) {
    if (zf()) return null;
    Bv(l, t, !0);
  }
  function Id() {
    v1(function() {
      (ll & 6) !== 0 ? Lf(
        M0,
        kd
      ) : $v();
    });
  }
  function Li() {
    if (Qa === 0) {
      var l = fu;
      l === 0 && (l = on, on <<= 1, (on & 261888) === 0 && (on = 256)), Qa = l;
    }
    return Qa;
  }
  function Pv(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : En(l);
  }
  function Pd(l, t, a, u, e) {
    if (t === "submit" && a && a.stateNode === e) {
      var n = Pv(
        (e[wl] || null).action
      ), f = u.submitter;
      f && (t = (t = f[wl] || null) ? Pv(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var c = new zn(
        "action",
        "action",
        null,
        u,
        e
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (u.defaultPrevented) {
                if (Qa !== 0) {
                  var i = new FormData(e, f);
                  Ic(
                    a,
                    {
                      pending: !0,
                      data: i,
                      method: e.method,
                      action: n
                    },
                    null,
                    i
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), i = new FormData(e, f), Ic(
                  a,
                  {
                    pending: !0,
                    data: i,
                    method: e.method,
                    action: n
                  },
                  n,
                  i
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var Ki = 0; Ki < hc.length; Ki++) {
    var Ji = hc[Ki], l1 = Ji.toLowerCase(), t1 = Ji[0].toUpperCase() + Ji.slice(1);
    Ut(
      l1,
      "on" + t1
    );
  }
  Ut(Om, "onAnimationEnd"), Ut(_m, "onAnimationIteration"), Ut(Am, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(od, "onTransitionRun"), Ut(vd, "onTransitionStart"), Ut(sd, "onTransitionCancel"), Ut(Dm, "onTransitionEnd"), Nu("onMouseEnter", ["mouseout", "mouseover"]), Nu("onMouseLeave", ["mouseout", "mouseover"]), Nu("onPointerEnter", ["pointerout", "pointerover"]), Nu("onPointerLeave", ["pointerout", "pointerover"]), ka(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ka(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ka("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ka(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ka(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ka(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var we = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), a1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(we)
  );
  function ls(l, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < l.length; a++) {
      var u = l[a], e = u.event;
      u = u.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = u.length - 1; 0 <= f; f--) {
            var c = u[f], i = c.instance, y = c.currentTarget;
            if (c = c.listener, i !== n && e.isPropagationStopped())
              break l;
            n = c, e.currentTarget = y;
            try {
              n(e);
            } catch (g) {
              _n(g);
            }
            e.currentTarget = null, n = i;
          }
        else
          for (f = 0; f < u.length; f++) {
            if (c = u[f], i = c.instance, y = c.currentTarget, c = c.listener, i !== n && e.isPropagationStopped())
              break l;
            n = c, e.currentTarget = y;
            try {
              n(e);
            } catch (g) {
              _n(g);
            }
            e.currentTarget = null, n = i;
          }
      }
    }
  }
  function K(l, t) {
    var a = t[X0];
    a === void 0 && (a = t[X0] = /* @__PURE__ */ new Set());
    var u = l + "__bubble";
    a.has(u) || (ts(t, l, 2, !1), a.add(u));
  }
  function wi(l, t, a) {
    var u = 0;
    t && (u |= 4), ts(
      a,
      l,
      u,
      t
    );
  }
  var Of = "_reactListening" + Math.random().toString(36).slice(2);
  function Wi(l) {
    if (!l[Of]) {
      l[Of] = !0, Z0.forEach(function(a) {
        a !== "selectionchange" && (a1.has(a) || wi(a, !1, l), wi(a, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Of] || (t[Of] = !0, wi("selectionchange", !1, t));
    }
  }
  function ts(l, t, a, u) {
    switch (Ls(t)) {
      case 2:
        var e = W1;
        break;
      case 8:
        e = $1;
        break;
      default:
        e = d0;
    }
    a = e.bind(
      null,
      t,
      a,
      l
    ), e = void 0, !ac || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), u ? e !== void 0 ? l.addEventListener(t, a, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, a, !0) : e !== void 0 ? l.addEventListener(t, a, {
      passive: e
    }) : l.addEventListener(t, a, !1);
  }
  function $i(l, t, a, u, e) {
    var n = u;
    if ((t & 1) === 0 && (t & 2) === 0 && u !== null)
      l: for (; ; ) {
        if (u === null) return;
        var f = u.tag;
        if (f === 3 || f === 4) {
          var c = u.stateNode.containerInfo;
          if (c === e) break;
          if (f === 4)
            for (f = u.return; f !== null; ) {
              var i = f.tag;
              if ((i === 3 || i === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; c !== null; ) {
            if (f = Fa(c), f === null) return;
            if (i = f.tag, i === 5 || i === 6 || i === 26 || i === 27) {
              u = n = f;
              continue l;
            }
            c = c.parentNode;
          }
        }
        u = u.return;
      }
    lm(function() {
      var y = n, g = lc(a), b = [];
      l: {
        var v = Mm.get(l);
        if (v !== void 0) {
          var h = zn, O = l;
          switch (l) {
            case "keypress":
              if (Tn(a) === 0) break l;
            case "keydown":
            case "keyup":
              h = jy;
              break;
            case "focusin":
              O = "focus", h = fc;
              break;
            case "focusout":
              O = "blur", h = fc;
              break;
            case "beforeblur":
            case "afterblur":
              h = fc;
              break;
            case "click":
              if (a.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = um;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = My;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = Ky;
              break;
            case Om:
            case _m:
            case Am:
              h = Ry;
              break;
            case Dm:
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
              h = Yy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = nm;
              break;
            case "submit":
              h = xy;
              break;
            case "toggle":
            case "beforetoggle":
              h = ky;
          }
          var D = (t & 4) !== 0, Z = !D && (l === "scroll" || l === "scrollend"), s = D ? v !== null ? v + "Capture" : null : v;
          D = [];
          for (var m = y, r; m !== null; ) {
            var S = m;
            if (r = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || r === null || s === null || (S = re(m, s), S != null && D.push(
              We(m, S, r)
            )), Z) break;
            m = m.return;
          }
          0 < D.length && (v = new h(
            v,
            O,
            null,
            a,
            g
          ), b.push({ event: v, listeners: D }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", h && a !== Pf && (O = a.relatedTarget || a.fromElement) && (Fa(O) || O[Tu]))
            break l;
          (v || h) && (O = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, v ? (h = a.relatedTarget || a.toElement, v = y, h = h ? Fa(h) : null, h !== null && (Z = Dt(h), D = h.tag, h !== Z || D !== 5 && D !== 27 && D !== 6) && (h = null)) : (v = null, h = y), v !== h && (D = um, S = "onMouseLeave", s = "onMouseEnter", m = "mouse", (l === "pointerout" || l === "pointerover") && (D = nm, S = "onPointerLeave", s = "onPointerEnter", m = "pointer"), Z = v == null ? O : de(v), r = h == null ? O : de(h), O = new D(
            S,
            m + "leave",
            v,
            a,
            g
          ), O.target = Z, O.relatedTarget = r, S = null, Fa(g) === y && (D = new D(
            s,
            m + "enter",
            h,
            a,
            g
          ), D.target = r, D.relatedTarget = Z, S = D), Z = S, D = v && h ? at(
            v,
            h,
            u1
          ) : null, v !== null && as(
            b,
            O,
            v,
            D,
            !1
          ), h !== null && Z !== null && as(
            b,
            Z,
            h,
            D,
            !0
          )));
        }
        l: {
          if (v = y ? de(y) : window, h = v.nodeName && v.nodeName.toLowerCase(), h === "select" || h === "input" && v.type === "file")
            var A = ym;
          else if (vm(v))
            if (dm)
              A = cd;
            else {
              A = nd;
              var w = ed;
            }
          else
            h = v.nodeName, !h || h.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? y && If(y.elementType) && (A = ym) : A = fd;
          if (A && (A = A(l, y))) {
            sm(
              b,
              A,
              a,
              g
            );
            break l;
          }
          w && w(l, v, y);
        }
        switch (w = y ? de(y) : window, l) {
          case "focusin":
            (vm(w) || w.contentEditable === "true") && (Uu = w, yc = y, Ne = null);
            break;
          case "focusout":
            Ne = yc = Uu = null;
            break;
          case "mousedown":
            dc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            dc = !1, zm(b, a, g);
            break;
          case "selectionchange":
            if (md) break;
          case "keydown":
          case "keyup":
            zm(b, a, g);
        }
        var U;
        if (ic)
          l: {
            switch (l) {
              case "compositionstart":
                var H = "onCompositionStart";
                break l;
              case "compositionend":
                H = "onCompositionEnd";
                break l;
              case "compositionupdate":
                H = "onCompositionUpdate";
                break l;
            }
            H = void 0;
          }
        else
          Mu ? mm(l, a) && (H = "onCompositionEnd") : l === "keydown" && a.keyCode === 229 && (H = "onCompositionStart");
        H && (fm && a.locale !== "ko" && (Mu || H !== "onCompositionStart" ? H === "onCompositionEnd" && Mu && (U = tm()) : (Ta = g, uc = "value" in Ta ? Ta.value : Ta.textContent, Mu = !0)), w = _f(y, H), 0 < w.length && (H = new em(
          H,
          l,
          null,
          a,
          g
        ), b.push({ event: H, listeners: w }), U ? H.data = U : (U = om(a), U !== null && (H.data = U)))), (U = Py ? ld(l, a) : td(l, a)) && (H = _f(y, "onBeforeInput"), 0 < H.length && (w = new em(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          g
        ), b.push({
          event: w,
          listeners: H
        }), w.data = U)), Pd(
          b,
          l,
          y,
          a,
          g
        );
      }
      ls(b, t);
    });
  }
  function We(l, t, a) {
    return {
      instance: l,
      listener: t,
      currentTarget: a
    };
  }
  function _f(l, t) {
    for (var a = t + "Capture", u = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = re(l, a), e != null && u.unshift(
        We(l, e, n)
      ), e = re(l, t), e != null && u.push(
        We(l, e, n)
      )), l.tag === 3) return u;
      l = l.return;
    }
    return [];
  }
  function u1(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function as(l, t, a, u, e) {
    for (var n = t._reactName, f = []; a !== null && a !== u; ) {
      var c = a, i = c.alternate, y = c.stateNode;
      if (c = c.tag, i !== null && i === u) break;
      c !== 5 && c !== 26 && c !== 27 || y === null || (i = y, e ? (y = re(a, n), y != null && f.unshift(
        We(a, y, i)
      )) : e || (y = re(a, n), y != null && f.push(
        We(a, y, i)
      ))), a = a.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var e1 = /\r\n?/g, n1 = /\u0000|\uFFFD/g;
  function us(l) {
    return (typeof l == "string" ? l : "" + l).replace(e1, `
`).replace(n1, "");
  }
  function es(l, t) {
    return t = us(t), us(l) === t;
  }
  function nl(l, t, a, u, e, n) {
    switch (a) {
      case "children":
        if (typeof u == "string")
          t === "body" || t === "textarea" && u === "" || _u(l, u);
        else if (typeof u == "number" || typeof u == "bigint")
          t !== "body" && _u(l, "" + u);
        else return;
        break;
      case "className":
        gn(l, "class", u);
        break;
      case "tabIndex":
        gn(l, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gn(l, a, u);
        break;
      case "style":
        I0(l, u, n);
        return;
      case "data":
        if (t !== "object") {
          gn(l, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (t !== "a" || a !== "href")) {
          l.removeAttribute(a);
          break;
        }
        if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(a);
          break;
        }
        u = En(u), l.setAttribute(a, u);
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          l.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (t !== "input" && nl(l, t, "name", e.name, e, null), nl(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), nl(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), nl(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (nl(l, t, "encType", e.encType, e, null), nl(l, t, "method", e.method, e, null), nl(l, t, "target", e.target, e, null)));
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(a);
          break;
        }
        u = En(u), l.setAttribute(a, u);
        break;
      case "onClick":
        u != null && (l.onclick = Zt);
        return;
      case "onScroll":
        u != null && K("scroll", l);
        return;
      case "onScrollEnd":
        u != null && K("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(E(61));
          if (a = u.__html, a != null) {
            if (e.children != null) throw Error(E(60));
            n?.__html !== a && (l.innerHTML = a);
          }
        }
        break;
      case "multiple":
        l.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        l.muted = u && typeof u != "function" && typeof u != "symbol";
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
        if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        a = En(u), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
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
        u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(a, u) : l.removeAttribute(a);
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
        u && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(a, "") : l.removeAttribute(a);
        break;
      case "capture":
      case "download":
        u === !0 ? l.setAttribute(a, "") : u !== !1 && u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(a, u) : l.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? l.setAttribute(a, u) : l.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? l.removeAttribute(a) : l.setAttribute(a, u);
        break;
      case "popover":
        K("beforetoggle", l), K("toggle", l), hn(l, "popover", u);
        break;
      case "xlinkActuate":
        ta(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          u
        );
        break;
      case "xlinkArcrole":
        ta(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          u
        );
        break;
      case "xlinkRole":
        ta(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          u
        );
        break;
      case "xlinkShow":
        ta(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          u
        );
        break;
      case "xlinkTitle":
        ta(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          u
        );
        break;
      case "xlinkType":
        ta(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          u
        );
        break;
      case "xmlBase":
        ta(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          u
        );
        break;
      case "xmlLang":
        ta(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          u
        );
        break;
      case "xmlSpace":
        ta(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          u
        );
        break;
      case "is":
        hn(l, "is", u);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Oy.get(a) || a, hn(l, a, u);
        else return;
    }
    k = !0;
  }
  function Fi(l, t, a, u, e, n) {
    switch (a) {
      case "style":
        I0(l, u, n);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(E(61));
          if (a = u.__html, a != null) {
            if (e.children != null) throw Error(E(60));
            n?.__html !== a && (l.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof u == "string") _u(l, u);
        else if (typeof u == "number" || typeof u == "bigint")
          _u(l, "" + u);
        else return;
        break;
      case "onScroll":
        u != null && K("scroll", l);
        return;
      case "onScrollEnd":
        u != null && K("scrollend", l);
        return;
      case "onClick":
        u != null && (l.onclick = Zt);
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
        if (!V0.hasOwnProperty(a))
          l: {
            if (a[0] === "o" && a[1] === "n" && (e = a.endsWith("Capture"), n = a.slice(2, e ? a.length - 7 : void 0), t = l[wl] || null, t = t != null ? t[a] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof u == "function")) {
              typeof t != "function" && t !== null && (a in l ? l[a] = null : l.hasAttribute(a) && l.removeAttribute(a)), l.addEventListener(n, u, e);
              break l;
            }
            k = !0, a in l ? l[a] = u : u === !0 ? l.setAttribute(a, "") : hn(l, a, u);
          }
        return;
    }
    k = !0;
  }
  function Xl(l, t, a) {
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
        var u = !1, e = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var f = a[n];
            if (f != null)
              switch (n) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(E(137, t));
                default:
                  nl(l, t, n, f, a, null);
              }
          }
        e && nl(l, t, "srcSet", a.srcSet, a, null), u && nl(l, t, "src", a.src, a, null);
        return;
      case "input":
        K("invalid", l);
        var c = n = f = e = null, i = null, y = null;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var g = a[u];
            if (g != null)
              switch (u) {
                case "name":
                  e = g;
                  break;
                case "type":
                  f = g;
                  break;
                case "checked":
                  i = g;
                  break;
                case "defaultChecked":
                  y = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(E(137, t));
                  break;
                default:
                  nl(l, t, u, g, a, null);
              }
          }
        W0(
          l,
          n,
          c,
          i,
          y,
          f,
          e,
          !1
        );
        return;
      case "select":
        K("invalid", l), u = f = n = null;
        for (e in a)
          if (a.hasOwnProperty(e) && (c = a[e], c != null))
            switch (e) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                f = c;
                break;
              case "multiple":
                u = c;
              default:
                nl(l, t, e, c, a, null);
            }
        t = n, a = f, l.multiple = !!u, t != null ? Ou(l, !!u, t, !1) : a != null && Ou(l, !!u, a, !0);
        return;
      case "textarea":
        K("invalid", l), n = e = u = null;
        for (f in a)
          if (a.hasOwnProperty(f) && (c = a[f], c != null))
            switch (f) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                e = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(E(91));
                break;
              default:
                nl(l, t, f, c, a, null);
            }
        F0(l, u, e, n);
        return;
      case "option":
        for (i in a)
          a.hasOwnProperty(i) && (u = a[i], u != null) && (i === "selected" ? l.selected = u && typeof u != "function" && typeof u != "symbol" : nl(l, t, i, u, a, null));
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
        for (u = 0; u < we.length; u++)
          K(we[u], l);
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
        for (y in a)
          if (a.hasOwnProperty(y) && (u = a[y], u != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(E(137, t));
              default:
                nl(l, t, y, u, a, null);
            }
        return;
      default:
        if (If(t)) {
          for (g in a)
            a.hasOwnProperty(g) && (u = a[g], u !== void 0 && Fi(
              l,
              t,
              g,
              u,
              a,
              void 0
            ));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && (u = a[c], u != null && nl(l, t, c, u, a, null));
  }
  var f1 = {};
  function c1(l, t, a, u) {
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
        var e = null, n = null, f = null, c = null, i = null, y = null, g = null;
        for (h in a) {
          var b = a[h];
          if (a.hasOwnProperty(h) && b != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                i = b;
              default:
                u.hasOwnProperty(h) || nl(l, t, h, null, u, b);
            }
        }
        for (var v in u) {
          var h = u[v];
          if (b = a[v], u.hasOwnProperty(v) && (h != null || b != null))
            switch (v) {
              case "type":
                h !== b && (k = !0), n = h;
                break;
              case "name":
                h !== b && (k = !0), e = h;
                break;
              case "checked":
                h !== b && (k = !0), y = h;
                break;
              case "defaultChecked":
                h !== b && (k = !0), g = h;
                break;
              case "value":
                h !== b && (k = !0), f = h;
                break;
              case "defaultValue":
                h !== b && (k = !0), c = h;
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
                  v,
                  h,
                  u,
                  b
                );
            }
        }
        Ff(
          l,
          f,
          c,
          i,
          y,
          g,
          n,
          e
        );
        return;
      case "select":
        h = f = c = v = null;
        for (n in a)
          if (i = a[n], a.hasOwnProperty(n) && i != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = i;
              default:
                u.hasOwnProperty(n) || nl(
                  l,
                  t,
                  n,
                  null,
                  u,
                  i
                );
            }
        for (e in u)
          if (n = u[e], i = a[e], u.hasOwnProperty(e) && (n != null || i != null))
            switch (e) {
              case "value":
                n !== i && (k = !0), v = n;
                break;
              case "defaultValue":
                n !== i && (k = !0), c = n;
                break;
              case "multiple":
                n !== i && (k = !0), f = n;
              default:
                n !== i && nl(
                  l,
                  t,
                  e,
                  n,
                  u,
                  i
                );
            }
        t = c, a = f, u = h, v != null ? Ou(l, !!a, v, !1) : !!u != !!a && (t != null ? Ou(l, !!a, t, !0) : Ou(l, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        h = v = null;
        for (c in a)
          if (e = a[c], a.hasOwnProperty(c) && e != null && !u.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                nl(l, t, c, null, u, e);
            }
        for (f in u)
          if (e = u[f], n = a[f], u.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (k = !0), v = e;
                break;
              case "defaultValue":
                e !== n && (k = !0), h = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(E(91));
                break;
              default:
                e !== n && nl(l, t, f, e, u, n);
            }
        $0(l, v, h);
        return;
      case "option":
        for (var O in a)
          v = a[O], a.hasOwnProperty(O) && v != null && !u.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : nl(
            l,
            t,
            O,
            null,
            u,
            v
          ));
        for (i in u)
          v = u[i], h = a[i], u.hasOwnProperty(i) && v !== h && (v != null || h != null) && (i === "selected" ? (v !== h && (k = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : nl(
            l,
            t,
            i,
            v,
            u,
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
        for (var D in a)
          v = a[D], a.hasOwnProperty(D) && v != null && !u.hasOwnProperty(D) && nl(l, t, D, null, u, v);
        for (y in u)
          if (v = u[y], h = a[y], u.hasOwnProperty(y) && v !== h && (v != null || h != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(E(137, t));
                break;
              default:
                nl(
                  l,
                  t,
                  y,
                  v,
                  u,
                  h
                );
            }
        return;
      default:
        if (If(t)) {
          for (var Z in a)
            v = a[Z], a.hasOwnProperty(Z) && v !== void 0 && !u.hasOwnProperty(Z) && Fi(
              l,
              t,
              Z,
              void 0,
              u,
              v
            );
          for (g in u)
            v = u[g], h = a[g], !u.hasOwnProperty(g) || v === h || v === void 0 && h === void 0 || Fi(
              l,
              t,
              g,
              v,
              u,
              h
            );
          return;
        }
    }
    for (var s in a)
      v = a[s], a.hasOwnProperty(s) && v != null && !u.hasOwnProperty(s) && nl(l, t, s, null, u, v);
    for (b in u)
      v = u[b], h = a[b], !u.hasOwnProperty(b) || v === h || v == null && h == null || nl(l, t, b, v, u, h);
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
  function i1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, a = performance.getEntriesByType("resource"), u = 0; u < a.length; u++) {
        var e = a[u], n = e.transferSize, f = e.initiatorType, c = e.duration;
        if (n && c && ns(f)) {
          for (f = 0, c = e.responseEnd, u += 1; u < a.length; u++) {
            var i = a[u], y = i.startTime;
            if (y > c) break;
            var g = i.transferSize, b = i.initiatorType;
            g && ns(b) && (i = i.responseEnd, f += g * (i < c ? 1 : (c - y) / (i - y)));
          }
          if (--u, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ki = null, Ii = null;
  function $e(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function fs(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function cs(l, t) {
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
  function is(l, t, a, u) {
    return a = $e(
      a
    ).createElement(l), a[Yl] = u, a[wl] = t, Xl(a, l, t), Dl(a), a;
  }
  function Pi(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var l0 = null;
  function m1() {
    var l = window.event;
    return l && l.type === "popstate" ? l === l0 ? !1 : (l0 = l, !0) : (l0 = null, !1);
  }
  var t0 = typeof setTimeout == "function" ? setTimeout : void 0, o1 = typeof clearTimeout == "function" ? clearTimeout : void 0, ms = typeof Promise == "function" ? Promise : void 0, os = typeof requestAnimationFrame == "function" ? requestAnimationFrame : t0, v1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ms < "u" ? function(l) {
    return ms.resolve(null).then(l).catch(s1);
  } : t0;
  function s1(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function ja(l) {
    return l === "head";
  }
  function vs(l, t) {
    var a = t, u = 0;
    do {
      var e = a.nextSibling;
      if (l.removeChild(a), e && e.nodeType === 8)
        if (a = e.data, a === "/$" || a === "/&") {
          if (u === 0) {
            l.removeChild(e), ie(t);
            return;
          }
          u--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          u++;
        else if (a === "html")
          m0(
            l.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = l.ownerDocument.head, m0(a);
          for (var n = a.firstChild; n; ) {
            var f = n.nextSibling, c = n.nodeName;
            n[ye] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = f;
          }
        } else
          a === "body" && m0(l.ownerDocument.body);
      a = e;
    } while (a);
    ie(t);
  }
  function ss(l, t) {
    var a = l;
    l = 0;
    do {
      var u = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), u && u.nodeType === 8)
        if (a = u.data, a === "/$") {
          if (l === 0) break;
          l--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || l++;
      a = u;
    } while (a);
  }
  function ys(l, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, a != null && (l.style.viewTransitionClass = a), a = getComputedStyle(l), a.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var u = 1;
      else
        for (var e = u = 0; e < t.length; e++) {
          var n = t[e];
          0 < n.width && 0 < n.height && u++;
        }
      u === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + a.paddingTop, l.marginBottom = "-" + a.paddingBottom);
    }
  }
  function ds(l, t) {
    l = l.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (a = t.display, l.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? l.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function y1(l, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= a.innerHeight && l.left <= a.innerWidth
    };
  }
  function a0(l) {
    var t = l.getBoundingClientRect(), a = getComputedStyle(l);
    return y1(t, a, l);
  }
  function d1(l) {
    return l.documentElement.clientHeight;
  }
  function r1(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function h1(l, t, a, u, e, n, f, c, i) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = y.startViewTransition({
        update: function() {
          var v = y.defaultView, h = v.navigation && v.navigation.transition, O = y.fonts.status;
          u();
          var D = [];
          if (O === "loaded" && (d1(y), y.fonts.status === "loading" && D.push(y.fonts.ready)), O = D.length, l !== null)
            for (var Z = l.suspenseyImages, s = 0, m = 0; m < Z.length; m++) {
              var r = Z[m];
              if (!r.complete) {
                var S = r.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < v.innerHeight && S.left < v.innerWidth) {
                  if (s += ps(r), s > Mf) {
                    D.length = O;
                    break;
                  }
                  r = new Promise(
                    r1.bind(r)
                  ), D.push(r);
                }
              }
            }
          if (0 < D.length)
            return v = Promise.race([
              Promise.all(D),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(e, e), (h ? Promise.allSettled([h.finished, v]) : v).then(n, n);
          if (e(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: a
      });
      y.__reactViewTransition = g;
      var b = [];
      return g.ready.then(
        function() {
          for (var v = y.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < v.length; h++) {
            var O = v[h], D = O.effect, Z = D.pseudoElement;
            if (Z != null && Z.startsWith("::view-transition")) {
              b.push(O), O = D.getKeyframes();
              for (var s = Z = void 0, m = !0, r = 0; r < O.length; r++) {
                var S = O[r], A = S.width;
                if (Z === void 0) Z = A;
                else if (Z !== A) {
                  m = !1;
                  break;
                }
                if (A = S.height, s === void 0) s = A;
                else if (s !== A) {
                  m = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              m && Z !== void 0 && s !== void 0 && (D.setKeyframes(O), m = getComputedStyle(
                D.target,
                D.pseudoElement
              ), m.width !== Z || m.height !== s) && (m = O[0], m.width = Z, m.height = s, m = O[O.length - 1], m.width = Z, m.height = s, D.setKeyframes(O));
            }
          }
          f();
        },
        function(v) {
          y.__reactViewTransition === g && (y.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && i(v);
          } finally {
            u(), e(), f();
          }
        }
      ), g.finished.finally(function() {
        for (var v = 0; v < b.length; v++)
          b[v].cancel();
        y.__reactViewTransition === g && (y.__reactViewTransition = null), c();
      }), g;
    } catch {
      return u(), e(), f(), null;
    }
  }
  function gu(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  gu.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : x({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, gu.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, a = l.getAnimations({ subtree: !0 }), u = [], e = 0; e < a.length; e++) {
      var n = a[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && u.push(a[e]);
    }
    return u;
  }, gu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function rs(l) {
    return {
      name: l,
      group: new gu("group", l),
      imagePair: new gu("image-pair", l),
      old: new gu("old", l),
      new: new gu("new", l)
    };
  }
  function dt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  dt.prototype.addEventListener = function(l, t, a) {
    var u = null, e = null;
    if (!(a != null && typeof a != "boolean" && (u = a.signal || null, u !== null && u.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (gs(n, l, t, a) === -1) {
        var f = this, c = t;
        a != null && typeof a != "boolean" && a.once === !0 && (c = function(i) {
          f.removeEventListener(
            l,
            t,
            a
          ), typeof t == "function" ? t.call(this, i) : t.handleEvent(i);
        }), u !== null && (e = f.removeEventListener.bind(
          f,
          l,
          t,
          a
        ), u.addEventListener("abort", e, { once: !0 }), e = u.removeEventListener.bind(u, "abort", e)), u = ae(a), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: c,
          cleanup: e
        }), T(
          this._fragmentFiber.child,
          !1,
          g1,
          l,
          c,
          u
        );
      }
      this._eventListeners = n;
    }
  };
  function g1(l, t, a, u) {
    return ml(l).addEventListener(
      t,
      a,
      u
    ), !1;
  }
  dt.prototype.removeEventListener = function(l, t, a) {
    var u = this._eventListeners;
    if (u !== null && (t = gs(
      u,
      l,
      t,
      a
    ), t !== -1)) {
      var e = u[t];
      a = e.attachedListener;
      var n = e.cleanup;
      e = ae(e.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        E1,
        l,
        a,
        e
      ), u.splice(t, 1), n !== null && n();
    }
  };
  function E1(l, t, a, u) {
    return ml(l).removeEventListener(
      t,
      a,
      u
    ), !1;
  }
  function ae(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function hs(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function gs(l, t, a, u) {
    if (l.length === 0) return -1;
    u = hs(u);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === a && hs(n.optionsOrUseCapture) === u)
        return e;
    }
    return -1;
  }
  dt.prototype.dispatchEvent = function(l) {
    var t = Y(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ml(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !l.bubbles) {
      var u = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var e = 0; e < a.length; e++) {
          var n = a[e];
          u.addEventListener(
            n.type,
            n.attachedListener,
            ae(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(u), l = u.dispatchEvent(l), a)
        for (e = 0; e < a.length; e++)
          n = a[e], u.removeEventListener(
            n.type,
            n.attachedListener,
            ae(n.optionsOrUseCapture)
          );
      return t.removeChild(u), l;
    }
    return t.dispatchEvent(l);
  }, dt.prototype.focus = function(l) {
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
    return l.tag === 6 ? !1 : (l = ml(l), C1(l, t));
  }
  dt.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      u0,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Es(t[a], l); a--) ;
  };
  function u0(l, t) {
    return t.push(l), !1;
  }
  dt.prototype.blur = function() {
    var l = Y(
      this._fragmentFiber
    );
    l !== null && (l = ml(l), l = $e(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      S1,
      l,
      void 0,
      void 0
    ));
  };
  function S1(l, t) {
    return l.tag === 6 ? !1 : (l = ml(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  dt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      T1,
      l,
      void 0,
      void 0
    );
  };
  function T1(l, t) {
    return l.tag === 6 || (l = ml(l), t.observe(l)), !1;
  }
  dt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        b1,
        l,
        void 0,
        void 0
      );
      for (var a = t = 0; a < qt.length; a++) {
        var u = qt[a];
        u.fragmentInstance === this && u.observer === l ? l.unobserve(u.instance) : qt[t++] = u;
      }
      qt.length = t;
    }
  };
  function b1(l, t) {
    return l.tag === 6 || (l = ml(l), t.unobserve(l)), !1;
  }
  var qt = [], e0 = !1;
  function z1(l, t, a) {
    qt.push({
      fragmentInstance: l,
      observer: t,
      instance: a
    }), e0 || (e0 = !0, R1(function() {
      e0 = !1;
      var u = qt;
      qt = [];
      for (var e = 0; e < u.length; e++) {
        var n = u[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  dt.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      N1,
      l,
      void 0,
      void 0
    ), l;
  };
  function N1(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var a = l.ownerDocument.createRange();
      a.selectNodeContents(l), t.push.apply(t, a.getClientRects());
    } else
      l = ml(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  dt.prototype.getRootNode = function(l) {
    var t = Y(
      this._fragmentFiber
    );
    return t === null ? this : ml(t).getRootNode(l);
  }, dt.prototype.compareDocumentPosition = function(l) {
    var t = Y(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    T(
      this._fragmentFiber.child,
      !1,
      u0,
      a,
      void 0,
      void 0
    );
    var u = ml(t);
    if (a.length === 0) {
      if (a = u, _l(this._fragmentFiber)) {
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
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var e = u = a.compareDocumentPosition(l);
      return a === l ? e = Node.DOCUMENT_POSITION_CONTAINS : u & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = lt(t)[1], a === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = ml(a).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ml(a[0]), e = ml(a[a.length - 1]);
    var n = _l(this._fragmentFiber) ? t.parentElement : u;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    u = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), c = e.compareDocumentPosition(l), i = f & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = u && n && f & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = u && t === l || n && e === l || i || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !u && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || O1(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function O1(l, t, a, u, e) {
    var n = Fa(e);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              a = !0;
              break l;
            }
            n = n.return;
          }
          a = !1;
        }
      return a;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === a) && (t = at(
      a,
      n,
      Gt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Ja,
      n,
      a
    ), n = rt, rt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === u) && (t = at(
      u,
      n,
      Gt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Bt,
      n,
      u
    ), n = rt, tt = rt = null, t = n !== null)), t) : !1;
  }
  function Ss(l, t) {
    var a = l.ownerDocument.createRange();
    a.selectNodeContents(l), l = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  dt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(E(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      u0,
      t,
      void 0,
      void 0
    );
    var a = l !== !1;
    if (t.length === 0) {
      var u = lt(
        this._fragmentFiber
      );
      if (u = a ? u[1] || u[0] || Y(this._fragmentFiber) : u[0] || u[1], u === null) return;
      if (u.tag === 6) {
        l = ml(u), Ss(l, a);
        return;
      }
      if (u = ml(u), u.nodeType !== 9) {
        if (u.nodeType === 11) {
          a = "host" in u ? u.host : null, a !== null && a.scrollIntoView(l);
          return;
        }
        u.scrollIntoView(l);
      }
    }
    for (u = a ? t.length - 1 : 0; u !== (a ? -1 : t.length); ) {
      var e = t[u];
      e.tag === 6 ? (e = ml(e), Ss(e, a)) : ml(e).scrollIntoView(l), u += a ? -1 : 1;
    }
  };
  function _1(l, t) {
    return l = ml(l), Ts(l, t), !1;
  }
  function Ts(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function bs(l, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var e = a[u];
        l.addEventListener(
          e.type,
          e.attachedListener,
          ae(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(n) {
      for (var f = 0, c = 0; c < qt.length; c++) {
        var i = qt[c];
        (i.fragmentInstance !== t || i.observer !== n || i.instance !== l) && (qt[f++] = i);
      }
      qt.length = f, n.observe(l);
    }), Ts(l, t));
  }
  function A1(l, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var e = a[u];
        l.removeEventListener(
          e.type,
          e.attachedListener,
          ae(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(n) {
      typeof n.rootMargin == "string" ? z1(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function n0(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          n0(a), rn(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(a);
    }
  }
  function D1(l, t, a, u) {
    for (; l.nodeType === 1; ) {
      var e = a;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!u && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (u) {
        if (!l[ye])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = _t(l.nextSibling), l === null) break;
    }
    return null;
  }
  function M1(l, t, a) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !a || (l = _t(l.nextSibling), l === null)) return null;
    return l;
  }
  function zs(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = _t(l.nextSibling), l === null)) return null;
    return l;
  }
  function f0(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function c0(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function U1(l, t) {
    var a = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var u = function() {
        t(), a.removeEventListener("DOMContentLoaded", u);
      };
      a.addEventListener("DOMContentLoaded", u), l._reactRetry = u;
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
  var i0 = null;
  function Ns(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return _t(l.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Os(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return l;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function C1(l, t) {
    function a() {
      u = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var u = !1;
    try {
      l.ownerDocument.addEventListener("focus", a, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", a, !0);
    }
    return u;
  }
  function R1(l) {
    os(function() {
      os(function(t) {
        return l(t);
      });
    });
  }
  function _s(l, t, a) {
    switch (t = $e(a), l) {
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
  function As(l, t, a) {
    for (var u in a) {
      var e = a[u];
      a.hasOwnProperty(u) && e != null && nl(l, t, u, null, f1, e);
    }
    a.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Zt && (l.onclick = null), rn(l);
  }
  function m0(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    rn(l);
  }
  var At = /* @__PURE__ */ new Map(), Ds = /* @__PURE__ */ new Set();
  function Fe(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var da = G.d;
  G.d = {
    f: H1,
    r: Y1,
    D: q1,
    C: p1,
    L: B1,
    m: G1,
    X: Q1,
    S: X1,
    M: j1
  };
  function H1() {
    var l = da.f(), t = Sf();
    return l || t;
  }
  function Y1(l) {
    var t = bu(l);
    t !== null && t.tag === 5 && t.type === "form" ? Uo(t) : da.r(l);
  }
  var ue = typeof document > "u" ? null : document;
  function Ms(l, t, a) {
    var u = ue;
    if (u && typeof t == "string" && t) {
      var e = Et(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof a == "string" && (e += '[crossorigin="' + a + '"]'), Ds.has(e) || (Ds.add(e), l = { rel: l, crossOrigin: a, href: t }, u.querySelector(e) === null && (t = u.createElement("link"), Xl(t, "link", l), Dl(t), u.head.appendChild(t)));
    }
  }
  function q1(l) {
    da.D(l), Ms("dns-prefetch", l, null);
  }
  function p1(l, t) {
    da.C(l, t), Ms("preconnect", l, t);
  }
  function B1(l, t, a) {
    da.L(l, t, a);
    var u = ue;
    if (u && l && t) {
      var e = 'link[rel="preload"][as="' + Et(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (e += '[imagesrcset="' + Et(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (e += '[imagesizes="' + Et(
        a.imageSizes
      ) + '"]')) : e += '[href="' + Et(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ee(l);
          break;
        case "script":
          n = ne(l);
      }
      if (!(At.has(n) || (l = x(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : l,
          as: t
        },
        a
      ), At.set(n, l), u.querySelector(e) !== null || t === "style" && u.querySelector(ke(n)) || t === "script" && u.querySelector(Ie(n))))) {
        var f = u.createElement("link");
        Xl(f, "link", l), t === "style" && (f[dn] = !0, f.onload = f.onerror = function() {
          j0(f);
        }), Dl(f), u.head.appendChild(f);
      }
    }
  }
  function G1(l, t) {
    da.m(l, t);
    var a = ue;
    if (a && l) {
      var u = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + Et(u) + '"][href="' + Et(l) + '"]', n = e;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ne(l);
      }
      if (!At.has(n) && (l = x({ rel: "modulepreload", href: l }, t), At.set(n, l), a.querySelector(e) === null)) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ie(n)))
              return;
        }
        u = a.createElement("link"), Xl(u, "link", l), Dl(u), a.head.appendChild(u);
      }
    }
  }
  function X1(l, t, a) {
    da.S(l, t, a);
    var u = ue;
    if (u && l) {
      var e = zu(u).hoistableStyles, n = ee(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var c = { loading: 0, preload: null };
        if (f = u.querySelector(
          ke(n)
        ))
          c.loading = 5;
        else {
          l = x(
            { rel: "stylesheet", href: l, "data-precedence": t },
            a
          ), (a = At.get(n)) && o0(l, a);
          var i = f = u.createElement("link");
          Dl(i), Xl(i, "link", l), i._p = new Promise(function(y, g) {
            i.onload = y, i.onerror = g;
          }), i.addEventListener("load", function() {
            c.loading |= 1;
          }), i.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Af(f, t, u);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: c
        }, e.set(n, f);
      }
    }
  }
  function Q1(l, t) {
    da.X(l, t);
    var a = ue;
    if (a && l) {
      var u = zu(a).hoistableScripts, e = ne(l), n = u.get(e);
      n || (n = a.querySelector(Ie(e)), n || (l = x({ src: l, async: !0 }, t), (t = At.get(e)) && v0(l, t), n = a.createElement("script"), Dl(n), Xl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(e, n));
    }
  }
  function j1(l, t) {
    da.M(l, t);
    var a = ue;
    if (a && l) {
      var u = zu(a).hoistableScripts, e = ne(l), n = u.get(e);
      n || (n = a.querySelector(Ie(e)), n || (l = x({ src: l, async: !0, type: "module" }, t), (t = At.get(e)) && v0(l, t), n = a.createElement("script"), Dl(n), Xl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(e, n));
    }
  }
  function Us(l, t, a, u) {
    var e = (e = ga.current) ? Fe(e) : null;
    if (!e) throw Error(E(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = ee(a.href), t = zu(
          e
        ).hoistableStyles, u = t.get(a), u || (u = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, u)), u) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          l = ee(a.href);
          var n = zu(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            ke(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = At.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, At.set(l, n)), Z1(
            e,
            l,
            n,
            f.state
          ))), t && u === null)
            throw Error(E(528, ""));
          return f;
        }
        if (t && u !== null)
          throw Error(E(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = ne(a), t = zu(
          e
        ).hoistableScripts, u = t.get(a), u || (u = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, u)), u) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(E(444, l));
    }
  }
  function ee(l) {
    return 'href="' + Et(l) + '"';
  }
  function ke(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Cs(l) {
    return x({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Z1(l, t, a, u) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[dn] !== !0) {
        u.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[dn] = !0, t.onload = t.onerror = j0.bind(null, t), Xl(t, "link", a), Dl(t), l.head.appendChild(t);
    u.preload = t, t.addEventListener("load", function() {
      return u.loading |= 1;
    }), t.addEventListener("error", function() {
      return u.loading |= 2;
    });
  }
  function ne(l) {
    return '[src="' + Et(l) + '"]';
  }
  function Ie(l) {
    return "script[async]" + l;
  }
  function Rs(l, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var u = l.querySelector(
            'style[data-href~="' + Et(a.href) + '"]'
          );
          if (u)
            return t.instance = u, Dl(u), u;
          var e = x({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return u = (l.ownerDocument || l).createElement(
            "style"
          ), Dl(u), Xl(u, "style", e), Af(u, a.precedence, l), t.instance = u;
        case "stylesheet":
          e = ee(a.href);
          var n = l.querySelector(
            ke(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Dl(n), n;
          u = Cs(a), (e = At.get(e)) && o0(u, e), n = (l.ownerDocument || l).createElement("link"), Dl(n);
          var f = n;
          return f._p = new Promise(function(c, i) {
            f.onload = c, f.onerror = i;
          }), Xl(n, "link", u), t.state.loading |= 4, Af(n, a.precedence, l), t.instance = n;
        case "script":
          return n = ne(a.src), (e = l.querySelector(
            Ie(n)
          )) ? (t.instance = e, Dl(e), e) : (u = a, (e = At.get(n)) && (u = x({}, a), v0(u, e)), l = l.ownerDocument || l, e = l.createElement("script"), Dl(e), Xl(e, "link", u), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(E(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (u = t.instance, t.state.loading |= 4, Af(u, a.precedence, l));
    return t.instance;
  }
  function Af(l, t, a) {
    for (var u = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = u.length ? u[u.length - 1] : null, n = e, f = 0; f < u.length; f++) {
      var c = u[f];
      if (c.dataset.precedence === t) n = c;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(l, t.firstChild));
  }
  function o0(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function v0(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Df = null;
  function Hs(l, t, a) {
    if (Df === null) {
      var u = /* @__PURE__ */ new Map(), e = Df = /* @__PURE__ */ new Map();
      e.set(a, u);
    } else
      e = Df, u = e.get(a), u || (u = /* @__PURE__ */ new Map(), e.set(a, u));
    if (u.has(l)) return u;
    for (u.set(l, null), a = a.getElementsByTagName(l), e = 0; e < a.length; e++) {
      var n = a[e];
      if (!(n[ye] || n[Yl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var c = u.get(f);
        c ? c.push(n) : u.set(f, [n]);
      }
    }
    return u;
  }
  function s0(l, t, a) {
    l = l.ownerDocument || l, l.head.insertBefore(
      a,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function V1(l, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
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
  function Ys(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function qs(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function ps(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bs(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += ps(t), l.suspenseyImages.push(t)), l = K1.bind(l), t.decode().then(l, l));
  }
  function x1(l, t, a, u) {
    if (a.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var e = ee(u.href), n = t.querySelector(
          ke(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Pe.bind(l), t.then(l, l)), a.state.loading |= 4, a.instance = n, Dl(n);
          return;
        }
        n = t.ownerDocument || t, u = Cs(u), (e = At.get(e)) && o0(u, e), n = n.createElement("link"), Dl(n);
        var f = n;
        f._p = new Promise(function(c, i) {
          f.onload = c, f.onerror = i;
        }), Xl(n, "link", u), a.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (l.count++, a = Pe.bind(l), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Mf = 0;
  function L1(l, t) {
    return l.stylesheets && l.count === 0 && Cf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(a) {
      var u = setTimeout(function() {
        if (l.stylesheets && Cf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Mf === 0 && (Mf = 62500 * i1());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Cf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Mf ? 50 : 800) + t
      );
      return l.unsuspend = a, function() {
        l.unsuspend = null, clearTimeout(u), clearTimeout(e);
      };
    } : null;
  }
  function Gs(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Cf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function Pe() {
    this.count--, Gs(this);
  }
  function K1() {
    this.imgCount--, Gs(this);
  }
  var Uf = null;
  function Cf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Uf = /* @__PURE__ */ new Map(), t.forEach(J1, l), Uf = null, Pe.call(l));
  }
  function J1(l, t) {
    if (!(t.state.loading & 4)) {
      var a = Uf.get(l);
      if (a) var u = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Uf.set(l, a);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (a.set(f.dataset.precedence, f), u = f);
        }
        u && a.set(null, u);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = a.get(f) || u, n === u && a.set(null, e), a.set(f, e), this.count++, u = Pe.bind(this), e.addEventListener("load", u), e.addEventListener("error", u), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var fe = {
    $$typeof: Al,
    Provider: null,
    Consumer: null,
    _currentValue: Pt,
    _currentValue2: Pt,
    _threadCount: 0
  };
  function w1(l, t, a, u, e, n, f, c, i) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Jf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Jf(0), this.hiddenUpdates = Jf(null), this.identifierPrefix = u, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xs(l, t, a, u, e, n, f, c, i, y, g, b) {
    return l = new w1(
      l,
      t,
      a,
      f,
      i,
      y,
      g,
      b,
      c
    ), t = 1, n === !0 && (t |= 24), n = Wl(3, null, null, t), l.current = n, n.stateNode = l, t = Dc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: u,
      isDehydrated: a,
      cache: t
    }, Rc(n), l;
  }
  function Qs(l) {
    return l ? (l = Hu, l) : Hu;
  }
  function js(l, t, a, u, e, n) {
    e = Qs(e), u.context === null ? u.context = e : u.pendingContext = e, u = Ma(t), u.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (u.callback = n), a = Ua(l, u, t), a !== null && (Il(a, l, t), Ce(a, l, t));
  }
  function Zs(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var a = l.retryLane;
      l.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function y0(l, t) {
    Zs(l, t), (l = l.alternate) && Zs(l, t);
  }
  function Vs(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = lu(l, 67108864);
      t !== null && Il(t, l, 67108864), y0(l, 67108864);
    }
  }
  function xs(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = yt();
      t = wf(t);
      var a = lu(l, t);
      a !== null && Il(a, l, t), y0(l, t);
    }
  }
  var ce = !0;
  function W1(l, t, a, u) {
    var e = M.T;
    M.T = null;
    var n = G.p;
    try {
      G.p = 2, d0(l, t, a, u);
    } finally {
      G.p = n, M.T = e;
    }
  }
  function $1(l, t, a, u) {
    var e = M.T;
    M.T = null;
    var n = G.p;
    try {
      G.p = 8, d0(l, t, a, u);
    } finally {
      G.p = n, M.T = e;
    }
  }
  function d0(l, t, a, u) {
    if (ce) {
      var e = r0(u);
      if (e === null)
        $i(
          l,
          t,
          u,
          Rf,
          a
        ), Ks(l, u);
      else if (k1(
        e,
        l,
        t,
        a,
        u
      ))
        u.stopPropagation();
      else if (Ks(l, u), t & 4 && -1 < F1.indexOf(l)) {
        for (; e !== null; ) {
          var n = bu(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = $a(n.pendingLanes);
                  if (f !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; f; ) {
                      var i = 1 << 31 - ft(f);
                      c.entanglements[1] |= i, f &= ~i;
                    }
                    kt(n), (ll & 6) === 0 && (hf = et() + 500, Je(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = lu(n, 2), c !== null && Il(c, n, 2), Sf(), y0(n, 2);
            }
          if (n = r0(u), n === null && $i(
            l,
            t,
            u,
            Rf,
            a
          ), n === e) break;
          e = n;
        }
        e !== null && u.stopPropagation();
      } else
        $i(
          l,
          t,
          u,
          null,
          a
        );
    }
  }
  function r0(l) {
    return l = lc(l), h0(l);
  }
  var Rf = null;
  function h0(l) {
    if (Rf = null, l = Fa(l), l !== null) {
      var t = Dt(l);
      if (t === null) l = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (l = pt(t), l !== null) return l;
          l = null;
        } else if (a === 31) {
          if (l = ra(t), l !== null) return l;
          l = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Rf = l, null;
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
          case M0:
            return 2;
          case U0:
            return 8;
          case mn:
          case my:
            return 32;
          case C0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var g0 = !1, Za = null, Va = null, xa = null, ln = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), La = [], F1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ks(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Za = null;
        break;
      case "dragenter":
      case "dragleave":
        Va = null;
        break;
      case "mouseover":
      case "mouseout":
        xa = null;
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
  function an(l, t, a, u, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: u,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = bu(t), t !== null && Vs(t)), l) : (l.eventSystemFlags |= u, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function k1(l, t, a, u, e) {
    switch (t) {
      case "focusin":
        return Za = an(
          Za,
          l,
          t,
          a,
          u,
          e
        ), !0;
      case "dragenter":
        return Va = an(
          Va,
          l,
          t,
          a,
          u,
          e
        ), !0;
      case "mouseover":
        return xa = an(
          xa,
          l,
          t,
          a,
          u,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return ln.set(
          n,
          an(
            ln.get(n) || null,
            l,
            t,
            a,
            u,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            a,
            u,
            e
          )
        ), !0;
    }
    return !1;
  }
  function Js(l) {
    var t = Fa(l.target);
    if (t !== null) {
      var a = Dt(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = pt(a), t !== null) {
            l.blockedOn = t, G0(l.priority, function() {
              xs(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = ra(a), t !== null) {
            l.blockedOn = t, G0(l.priority, function() {
              xs(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Hf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var a = r0(l.nativeEvent);
      if (a === null) {
        a = l.nativeEvent;
        var u = new a.constructor(
          a.type,
          a
        );
        Pf = u, a.target.dispatchEvent(u), Pf = null;
      } else
        return t = bu(a), t !== null && Vs(t), l.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function ws(l, t, a) {
    Hf(l) && a.delete(t);
  }
  function I1() {
    g0 = !1, Za !== null && Hf(Za) && (Za = null), Va !== null && Hf(Va) && (Va = null), xa !== null && Hf(xa) && (xa = null), ln.forEach(ws), tn.forEach(ws);
  }
  function Yf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, g0 || (g0 = !0, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      I1
    )));
  }
  var qf = null;
  function Ws(l) {
    qf !== l && (qf = l, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      function() {
        qf === l && (qf = null);
        for (var t = 0; t < l.length; t += 3) {
          var a = l[t], u = l[t + 1], e = l[t + 2];
          if (typeof u != "function") {
            if (h0(u || a) === null)
              continue;
            break;
          }
          var n = bu(a);
          n !== null && (l.splice(t, 3), t -= 3, Ic(
            n,
            {
              pending: !0,
              data: e,
              method: a.method,
              action: u
            },
            u,
            e
          ));
        }
      }
    ));
  }
  function ie(l) {
    function t(i) {
      return Yf(i, l);
    }
    Za !== null && Yf(Za, l), Va !== null && Yf(Va, l), xa !== null && Yf(xa, l), ln.forEach(t), tn.forEach(t);
    for (var a = 0; a < La.length; a++) {
      var u = La[a];
      u.blockedOn === l && (u.blockedOn = null);
    }
    for (; 0 < La.length && (a = La[0], a.blockedOn === null); )
      Js(a), a.blockedOn === null && La.shift();
    if (a = (l.ownerDocument || l).$$reactFormReplay, a != null)
      for (u = 0; u < a.length; u += 3) {
        var e = a[u], n = a[u + 1], f = e[wl] || null;
        if (typeof n == "function")
          f || Ws(a);
        else if (f) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[wl] || null)
              c = f.formAction;
            else if (h0(e) !== null) continue;
          } else c = f.action;
          typeof c == "function" ? a[u + 1] = c : (a.splice(u, 3), u -= 3), Ws(a);
        }
      }
  }
  function $s() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), u || setTimeout(a, 20);
    }
    function a() {
      if (!u && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var u = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        u = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function E0(l) {
    this._internalRoot = l;
  }
  pf.prototype.render = E0.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(E(409));
    var a = t.current, u = yt();
    js(a, u, l, t, null, null);
  }, pf.prototype.unmount = E0.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      js(l.current, 2, null, l, null, null), Sf(), t[Tu] = null;
    }
  };
  function pf(l) {
    this._internalRoot = l;
  }
  pf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = B0();
      l = { blockedOn: null, target: l, priority: t };
      for (var a = 0; a < La.length && t !== 0 && t < La[a].priority; a++) ;
      La.splice(a, 0, l), a === 0 && Js(l);
    }
  };
  var Fs = yl.version;
  if (Fs !== "19.3.1")
    throw Error(
      E(
        527,
        Fs,
        "19.3.1"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(E(188)) : (l = Object.keys(l).join(","), Error(E(268, l)));
    return l = Rl(t), l = l !== null ? q(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var P1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: M,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bf.isDisabled && Bf.supportsFiber)
      try {
        oe = Bf.inject(
          P1
        ), nt = Bf;
      } catch {
      }
  }
  return un.createRoot = function(l, t) {
    if (!Pl(l)) throw Error(E(299));
    var a = !1, u = "", e = Qo, n = jo, f = Zo;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Xs(
      l,
      1,
      !1,
      null,
      null,
      a,
      u,
      null,
      e,
      n,
      f,
      $s
    ), l[Tu] = t.current, Wi(l), new E0(t);
  }, un.hydrateRoot = function(l, t, a) {
    if (!Pl(l)) throw Error(E(299));
    var u = !1, e = "", n = Qo, f = jo, c = Zo, i = null;
    return a != null && (a.unstable_strictMode === !0 && (u = !0), a.identifierPrefix !== void 0 && (e = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (f = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError), a.formState !== void 0 && (i = a.formState)), t = Xs(
      l,
      1,
      !0,
      t,
      a ?? null,
      u,
      e,
      i,
      n,
      f,
      c,
      $s
    ), t.context = Qs(null), a = t.current, u = yt(), u = wf(u), e = Ma(u), e.callback = null, Ua(a, e, u), a = u, t.current.lanes = a, se(t, a), kt(t), l[Tu] = t.current, Wi(l), new pf(t);
  }, un.version = "19.3.1", un;
}
var ey;
function ir() {
  if (ey) return T0.exports;
  ey = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (yl) {
        console.error(yl);
      }
  }
  return N(), T0.exports = cr(), T0.exports;
}
var mr = ir();
function jl({ name: N = "arrow", className: yl = "" }) {
  const Q = { arrow: /* @__PURE__ */ d.createElement("path", { d: "M5 12h14m-6-6 6 6-6 6" }), spark: /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement("path", { d: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z" }), /* @__PURE__ */ d.createElement("path", { d: "M20 2v4m-2-2h4" })), shield: /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement("path", { d: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" }), /* @__PURE__ */ d.createElement("path", { d: "m8 12 3 3 5-6" })), search: /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement("circle", { cx: "10.5", cy: "10.5", r: "6.5" }), /* @__PURE__ */ d.createElement("path", { d: "m16 16 5 5" })), check: /* @__PURE__ */ d.createElement("path", { d: "m5 12 4 4L19 6" }), link: /* @__PURE__ */ d.createElement(d.Fragment, null, /* @__PURE__ */ d.createElement("path", { d: "m9 15 6-6m-5-2 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 0 1-7-7l3-3" })) };
  return /* @__PURE__ */ d.createElement("svg", { className: yl, width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, Q[N]);
}
const O0 = ({ href: N, children: yl, secondary: Q = !1 }) => /* @__PURE__ */ d.createElement("a", { href: N, className: `landing-btn ${Q ? "landing-btn-secondary" : "landing-btn-primary"}` }, yl, /* @__PURE__ */ d.createElement(jl, null));
function en({ className: N = "", children: yl }) {
  return /* @__PURE__ */ d.createElement("article", { className: `bento-card bg-white/70 backdrop-blur-md border border-slate-200/80 ${N}` }, yl);
}
function or() {
  return /* @__PURE__ */ d.createElement("div", { className: "chat-preview", "aria-label": "AI 상담 화면 예시" }, /* @__PURE__ */ d.createElement("div", { className: "mock-toolbar" }, /* @__PURE__ */ d.createElement("span", { className: "status-dot" }), " 지원ON AI ", /* @__PURE__ */ d.createElement("span", { className: "ml-auto text-slate-500" }, "화면 예시")), /* @__PURE__ */ d.createElement("div", { className: "mock-chat-user" }, "이사 준비 중인데, 주거 지원을 찾고 싶어요."), /* @__PURE__ */ d.createElement("div", { className: "mock-chat-answer" }, /* @__PURE__ */ d.createElement("span", { className: "ai-avatar" }, /* @__PURE__ */ d.createElement(jl, { name: "spark" })), /* @__PURE__ */ d.createElement("div", null, /* @__PURE__ */ d.createElement("strong", null, "함께 필요한 지원을 살펴볼게요."), /* @__PURE__ */ d.createElement("p", null, "저장된 정보를 참고하고, 필요한 내용만 하나씩 확인해 드릴게요."), /* @__PURE__ */ d.createElement("span", { className: "mock-tag" }, /* @__PURE__ */ d.createElement(jl, { name: "check" }), "내 정보는 확인 후 저장"))), /* @__PURE__ */ d.createElement("div", { className: "mock-input" }, "어떤 도움이 필요하세요?", /* @__PURE__ */ d.createElement("span", null, "↑")));
}
function vr() {
  return /* @__PURE__ */ d.createElement("svg", { className: "orbit-art", viewBox: "0 0 440 260", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ d.createElement("defs", null, /* @__PURE__ */ d.createElement("radialGradient", { id: "orbitGlow" }, /* @__PURE__ */ d.createElement("stop", { stopColor: "#267c66", stopOpacity: ".18" }), /* @__PURE__ */ d.createElement("stop", { offset: "1", stopColor: "#267c66", stopOpacity: "0" })), /* @__PURE__ */ d.createElement("linearGradient", { id: "orbitLine" }, /* @__PURE__ */ d.createElement("stop", { stopColor: "#267c66", stopOpacity: ".05" }), /* @__PURE__ */ d.createElement("stop", { offset: ".5", stopColor: "#267c66", stopOpacity: ".7" }), /* @__PURE__ */ d.createElement("stop", { offset: "1", stopColor: "#267c66", stopOpacity: ".05" }))), /* @__PURE__ */ d.createElement("ellipse", { cx: "220", cy: "145", rx: "180", ry: "108", fill: "url(#orbitGlow)" }), [45, 80, 115].map((N) => /* @__PURE__ */ d.createElement("ellipse", { key: N, cx: "220", cy: "145", rx: N * 1.5, ry: N * 0.65, stroke: "url(#orbitLine)", transform: "rotate(-18 220 145)" })), /* @__PURE__ */ d.createElement("circle", { cx: "220", cy: "145", r: "27", fill: "#eff5f2", stroke: "#267c66", strokeOpacity: ".65" }), /* @__PURE__ */ d.createElement("path", { d: "m210 146 7 7 14-17", stroke: "#276d5c", strokeWidth: "2" }), /* @__PURE__ */ d.createElement("circle", { cx: "99", cy: "160", r: "5", fill: "#276d5c" }), /* @__PURE__ */ d.createElement("circle", { cx: "345", cy: "92", r: "4", fill: "#267c66" }), /* @__PURE__ */ d.createElement("circle", { cx: "287", cy: "179", r: "3", fill: "#6b9d8a" }));
}
function sr() {
  const [N, yl] = Gf.useState("주거");
  return /* @__PURE__ */ d.createElement("div", { className: "search-preview" }, /* @__PURE__ */ d.createElement("div", { className: "flex flex-wrap gap-2", "aria-label": "지원 분야 예시 선택" }, ["주거", "교육", "가족·돌봄", "창업"].map((Q) => /* @__PURE__ */ d.createElement("button", { key: Q, type: "button", "aria-pressed": Q === N, onClick: () => yl(Q), className: `category-tab ${Q === N ? "is-selected" : ""}` }, Q))), /* @__PURE__ */ d.createElement("div", { className: "mock-result" }, /* @__PURE__ */ d.createElement("span", { className: "mock-result-icon" }, /* @__PURE__ */ d.createElement(jl, { name: "search" })), /* @__PURE__ */ d.createElement("div", null, /* @__PURE__ */ d.createElement("strong", null, N, " 지원 정보"), /* @__PURE__ */ d.createElement("p", null, "관심 분야의 공고와 공식 근거를 한눈에")), /* @__PURE__ */ d.createElement(jl, { className: "ml-auto text-slate-500" })), /* @__PURE__ */ d.createElement("a", { className: "feature-link", href: `/programs?keyword=${encodeURIComponent(N === "가족·돌봄" ? "가족" : N)}` }, N, " 지원 찾아보기 ", /* @__PURE__ */ d.createElement(jl, null)));
}
const yr = [["어떤 지원을 찾을 수 있나요?", "생활·복지·주거·교육·가족·다문화부터 창업·기업 지원까지, 수집된 공개 자료 안에서 검색하고 추천합니다."], ["AI가 제 정보를 바로 저장하나요?", "아니요. 상담에서 나온 변경안을 확인하고, 저장할 항목을 선택해 승인했을 때만 프로필에 반영합니다."], ["추천을 받으면 지원이 확정되나요?", "추천은 관련 정보를 찾는 데 도움을 드리는 기능입니다. 최종 신청자격과 접수 기간은 반드시 해당 기관의 공식 공고에서 확인해 주세요."]];
function dr() {
  const [N, yl] = Gf.useState(!1);
  return Gf.useEffect(() => {
    const Q = (E) => yl((E?.detail || window.SupportON?.getAuthState())?.status === "authenticated");
    return Q(), document.addEventListener("supporton:auth", Q), () => document.removeEventListener("supporton:auth", Q);
  }, []), /* @__PURE__ */ d.createElement("div", { className: "landing-shell text-slate-700" }, /* @__PURE__ */ d.createElement("section", { className: "landing-hero relative text-center", "aria-labelledby": "home-title" }, /* @__PURE__ */ d.createElement("div", { className: "hero-grid", "aria-hidden": "true" }), /* @__PURE__ */ d.createElement("div", { className: "hero-glow", "aria-hidden": "true" }), /* @__PURE__ */ d.createElement("a", { href: "#features", className: "release-pill" }, /* @__PURE__ */ d.createElement("span", { className: "status-dot" }), " 생활의 다음 단계, 지원ON ", /* @__PURE__ */ d.createElement("span", { className: "pill-arrow" }, "↗")), /* @__PURE__ */ d.createElement("h1", { id: "home-title", className: "tracking-tight font-bold bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-transparent" }, "나에게 필요한 지원을,", /* @__PURE__ */ d.createElement("br", null), "대화에서 찾아보세요."), /* @__PURE__ */ d.createElement("p", { className: "hero-description" }, "흩어져 있던 정부지원 정보를 한곳에.", /* @__PURE__ */ d.createElement("br", { className: "hidden sm:block" }), " 내 상황을 이해하는 AI와 함께, 필요한 기회를 찾아보세요."), /* @__PURE__ */ d.createElement("div", { className: "flex justify-center flex-wrap gap-3" }, /* @__PURE__ */ d.createElement(O0, { href: N ? "/chat" : "/signup" }, N ? "AI와 상담 시작하기" : "나에게 맞는 지원 찾기"), /* @__PURE__ */ d.createElement(O0, { href: "/programs", secondary: !0 }, "지원사업 둘러보기")), /* @__PURE__ */ d.createElement("div", { className: "hero-assurances" }, /* @__PURE__ */ d.createElement("span", null, /* @__PURE__ */ d.createElement(jl, { name: "check" }), "공식 공고 근거 확인"), /* @__PURE__ */ d.createElement("span", null, /* @__PURE__ */ d.createElement(jl, { name: "shield" }), "내가 승인한 정보만 저장"))), /* @__PURE__ */ d.createElement("section", { className: "source-strip", "aria-label": "서비스 정보 출처" }, /* @__PURE__ */ d.createElement("span", null, "공개 자료를 바탕으로, 더 명확하게."), /* @__PURE__ */ d.createElement("div", null, /* @__PURE__ */ d.createElement("span", null, /* @__PURE__ */ d.createElement("span", { className: "source-mark" }, "B"), "기업마당"), /* @__PURE__ */ d.createElement("span", null, /* @__PURE__ */ d.createElement("span", { className: "source-mark" }, "W"), "복지로"), /* @__PURE__ */ d.createElement("span", { className: "source-divider" }), /* @__PURE__ */ d.createElement("span", { className: "text-slate-600" }, "Powered by Gemini"))), /* @__PURE__ */ d.createElement("section", { id: "features", className: "features-section scroll-mt-10", "aria-labelledby": "features-title" }, /* @__PURE__ */ d.createElement("div", { className: "section-caption" }, /* @__PURE__ */ d.createElement("span", { className: "eyebrow-dark" }, "DESIGNED AROUND YOU"), /* @__PURE__ */ d.createElement("h2", { id: "features-title", className: "tracking-tight" }, "복잡한 지원 정보,", /* @__PURE__ */ d.createElement("br", { className: "sm:hidden" }), " 단순한 경험으로."), /* @__PURE__ */ d.createElement("p", null, "찾고, 이해하고, 결정하는 과정까지. 지원ON이 함께합니다.")), /* @__PURE__ */ d.createElement("div", { className: "grid grid-cols-1 md:grid-cols-6 gap-4" }, /* @__PURE__ */ d.createElement(en, { className: "md:col-span-4 bento-chat" }, /* @__PURE__ */ d.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ d.createElement(jl, { name: "spark" })), /* @__PURE__ */ d.createElement("span", { className: "feature-label" }, "AI COUNSELING"), /* @__PURE__ */ d.createElement("h3", null, "검색어 대신,", /* @__PURE__ */ d.createElement("br", null), "당신의 이야기를 들려주세요."), /* @__PURE__ */ d.createElement("p", { className: "feature-copy" }, "막막할 땐 편하게 대화하세요. 내 상황을 바탕으로", /* @__PURE__ */ d.createElement("br", { className: "hidden lg:block" }), " 필요한 정보를 정리하고 다음 단계를 함께 찾습니다."), /* @__PURE__ */ d.createElement("a", { href: "/chat", className: "feature-link" }, "AI와 상담하기 ", /* @__PURE__ */ d.createElement(jl, null)), /* @__PURE__ */ d.createElement(or, null)), /* @__PURE__ */ d.createElement(en, { className: "md:col-span-2 bento-match" }, /* @__PURE__ */ d.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ d.createElement(jl, { name: "search" })), /* @__PURE__ */ d.createElement("span", { className: "feature-label" }, "PERSONALIZED DISCOVERY"), /* @__PURE__ */ d.createElement("h3", null, "내 상황에 맞는", /* @__PURE__ */ d.createElement("br", null), "기회를 더 가까이."), /* @__PURE__ */ d.createElement("p", { className: "feature-copy" }, "저장한 프로필과 관심 분야를 바탕으로 관련 지원을 살펴보세요."), /* @__PURE__ */ d.createElement(vr, null), /* @__PURE__ */ d.createElement("a", { href: "/recommendations", className: "feature-link relative" }, "맞춤 추천 확인하기 ", /* @__PURE__ */ d.createElement(jl, null))), /* @__PURE__ */ d.createElement(en, { className: "md:col-span-2 bento-evidence" }, /* @__PURE__ */ d.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ d.createElement(jl, { name: "link" })), /* @__PURE__ */ d.createElement("span", { className: "feature-label" }, "GROUNDED ANSWERS"), /* @__PURE__ */ d.createElement("h3", null, "답변에는 근거를.", /* @__PURE__ */ d.createElement("br", null), "결정에는 확신을."), /* @__PURE__ */ d.createElement("p", { className: "feature-copy" }, "발췌문과 원문 링크를 함께 확인하세요. 검색된 공고 요약을 바탕으로 안내합니다."), /* @__PURE__ */ d.createElement("div", { className: "evidence-ui" }, /* @__PURE__ */ d.createElement("span", { className: "text-emerald-800 flex items-center gap-2" }, /* @__PURE__ */ d.createElement(jl, { name: "check" }), " 공고 근거 확인"), /* @__PURE__ */ d.createElement("div", { className: "skeleton-line" }), /* @__PURE__ */ d.createElement("div", { className: "skeleton-line short" }), /* @__PURE__ */ d.createElement("span", { className: "text-xs text-slate-500" }, "첨부 원문 전체가 아닌 수집 요약 기준 · 예시"))), /* @__PURE__ */ d.createElement(en, { className: "md:col-span-4 bento-explore" }, /* @__PURE__ */ d.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ d.createElement("div", { className: "feature-icon" }, /* @__PURE__ */ d.createElement(jl, { name: "search" })), /* @__PURE__ */ d.createElement("span", { className: "feature-label" }, "ONE PLACE, MORE POSSIBILITIES")), /* @__PURE__ */ d.createElement("h3", null, "생활의 든든한 보탬부터,", /* @__PURE__ */ d.createElement("br", null), "새로운 시작의 기회까지."), /* @__PURE__ */ d.createElement("p", { className: "feature-copy" }, "생활·복지와 창업·기업 지원을 한곳에서 탐색하세요."), /* @__PURE__ */ d.createElement(sr, null)), /* @__PURE__ */ d.createElement(en, { className: "md:col-span-6 bento-privacy" }, /* @__PURE__ */ d.createElement("div", { className: "privacy-orb" }, /* @__PURE__ */ d.createElement(jl, { name: "shield" })), /* @__PURE__ */ d.createElement("div", null, /* @__PURE__ */ d.createElement("span", { className: "feature-label" }, "YOU'RE IN CONTROL"), /* @__PURE__ */ d.createElement("h3", null, "당신의 정보, 결정권도 당신에게."), /* @__PURE__ */ d.createElement("p", { className: "feature-copy" }, "AI가 제안하고, 내가 확인합니다. 프로필 변경은 선택한 항목을 승인한 후에만 저장됩니다.")), /* @__PURE__ */ d.createElement("a", { href: "/profile", className: "feature-link" }, "내 정보 관리 ", /* @__PURE__ */ d.createElement(jl, null))))), /* @__PURE__ */ d.createElement("section", { className: "how-section", "aria-labelledby": "how-title" }, /* @__PURE__ */ d.createElement("div", { className: "section-caption" }, /* @__PURE__ */ d.createElement("span", { className: "eyebrow-dark" }, "A SMALL STEP FORWARD"), /* @__PURE__ */ d.createElement("h2", { id: "how-title" }, "시작은 가볍게, 한 단계씩.")), /* @__PURE__ */ d.createElement("ol", { className: "grid md:grid-cols-3 gap-8" }, [["01", "나의 상황 이야기하기", "가입하고 AI와 대화하며 필요한 정보를 정리해요."], ["02", "내 정보 확인하기", "변경안을 확인하고 저장할 정보만 직접 선택해요."], ["03", "관련 지원 살펴보기", "맞춤 추천을 받고 관심 공고와 공식 근거를 확인해요."]].map(([Q, E, Pl]) => /* @__PURE__ */ d.createElement("li", { key: Q }, /* @__PURE__ */ d.createElement("span", { className: "step-label" }, Q), /* @__PURE__ */ d.createElement("h3", null, E), /* @__PURE__ */ d.createElement("p", null, Pl))))), /* @__PURE__ */ d.createElement("section", { className: "faq-section", "aria-labelledby": "faq-title" }, /* @__PURE__ */ d.createElement("div", null, /* @__PURE__ */ d.createElement("span", { className: "eyebrow-dark" }, "GOOD TO KNOW"), /* @__PURE__ */ d.createElement("h2", { id: "faq-title" }, "궁금한 점이", /* @__PURE__ */ d.createElement("br", null), "있으신가요?")), /* @__PURE__ */ d.createElement("div", null, yr.map(([Q, E]) => /* @__PURE__ */ d.createElement("details", { key: Q, className: "landing-faq" }, /* @__PURE__ */ d.createElement("summary", null, Q, /* @__PURE__ */ d.createElement("span", { "aria-hidden": "true" }, "+")), /* @__PURE__ */ d.createElement("p", null, E))))), /* @__PURE__ */ d.createElement("section", { className: "final-cta text-center" }, /* @__PURE__ */ d.createElement("span", { className: "status-dot" }), /* @__PURE__ */ d.createElement("h2", { className: "tracking-tight bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-transparent" }, "몰랐던 기회가,", /* @__PURE__ */ d.createElement("br", null), "당신의 다음이 될 수 있도록."), /* @__PURE__ */ d.createElement("p", null, "지금, 나에게 필요한 지원을 함께 찾아보세요."), /* @__PURE__ */ d.createElement(O0, { href: N ? "/chat" : "/signup" }, "지원ON 시작하기"), /* @__PURE__ */ d.createElement("p", { className: "final-note" }, "추천은 선정이나 수급자격을 보장하지 않습니다. 최종 조건은 공식 공고를 확인해 주세요.")));
}
mr.hydrateRoot(document.getElementById("landing-root"), /* @__PURE__ */ d.createElement(dr, null));
