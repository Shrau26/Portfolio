(() => {
  var y0 = Object.create;
  var eo = Object.defineProperty;
  var p0 = Object.getOwnPropertyDescriptor;
  var b0 = Object.getOwnPropertyNames;
  var S0 = Object.getPrototypeOf,
    _0 = Object.prototype.hasOwnProperty;
  var ct = (l, t) => () => (
    t || l((t = { exports: {} }).exports, t),
    t.exports
  );
  var z0 = (l, t, a, e) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let n of b0(t))
        !_0.call(l, n) &&
          n !== a &&
          eo(l, n, {
            get: () => t[n],
            enumerable: !(e = p0(t, n)) || e.enumerable,
          });
    return l;
  };
  var G = (l, t, a) => (
    (a = l != null ? y0(S0(l)) : {}),
    z0(
      t || !l || !l.__esModule
        ? eo(a, "default", { value: l, enumerable: !0 })
        : a,
      l,
    )
  );
  var go = ct((T) => {
    "use strict";
    var oi = Symbol.for("react.transitional.element"),
      x0 = Symbol.for("react.portal"),
      E0 = Symbol.for("react.fragment"),
      T0 = Symbol.for("react.strict_mode"),
      A0 = Symbol.for("react.profiler"),
      N0 = Symbol.for("react.consumer"),
      M0 = Symbol.for("react.context"),
      O0 = Symbol.for("react.forward_ref"),
      D0 = Symbol.for("react.suspense"),
      U0 = Symbol.for("react.memo"),
      fo = Symbol.for("react.lazy"),
      C0 = Symbol.for("react.activity"),
      no = Symbol.iterator;
    function H0(l) {
      return l === null || typeof l != "object"
        ? null
        : ((l = (no && l[no]) || l["@@iterator"]),
          typeof l == "function" ? l : null);
    }
    var oo = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      ro = Object.assign,
      so = {};
    function Ha(l, t, a) {
      ((this.props = l),
        (this.context = t),
        (this.refs = so),
        (this.updater = a || oo));
    }
    Ha.prototype.isReactComponent = {};
    Ha.prototype.setState = function (l, t) {
      if (typeof l != "object" && typeof l != "function" && l != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, l, t, "setState");
    };
    Ha.prototype.forceUpdate = function (l) {
      this.updater.enqueueForceUpdate(this, l, "forceUpdate");
    };
    function mo() {}
    mo.prototype = Ha.prototype;
    function ri(l, t, a) {
      ((this.props = l),
        (this.context = t),
        (this.refs = so),
        (this.updater = a || oo));
    }
    var si = (ri.prototype = new mo());
    si.constructor = ri;
    ro(si, Ha.prototype);
    si.isPureReactComponent = !0;
    var uo = Array.isArray;
    function fi() {}
    var W = { H: null, A: null, T: null, S: null },
      vo = Object.prototype.hasOwnProperty;
    function mi(l, t, a) {
      var e = a.ref;
      return {
        $$typeof: oi,
        type: l,
        key: t,
        ref: e !== void 0 ? e : null,
        props: a,
      };
    }
    function R0(l, t) {
      return mi(l.type, t, l.props);
    }
    function di(l) {
      return typeof l == "object" && l !== null && l.$$typeof === oi;
    }
    function B0(l) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        l.replace(/[=:]/g, function (a) {
          return t[a];
        })
      );
    }
    var io = /\/+/g;
    function ci(l, t) {
      return typeof l == "object" && l !== null && l.key != null
        ? B0("" + l.key)
        : t.toString(36);
    }
    function Y0(l) {
      switch (l.status) {
        case "fulfilled":
          return l.value;
        case "rejected":
          throw l.reason;
        default:
          switch (
            (typeof l.status == "string"
              ? l.then(fi, fi)
              : ((l.status = "pending"),
                l.then(
                  function (t) {
                    l.status === "pending" &&
                      ((l.status = "fulfilled"), (l.value = t));
                  },
                  function (t) {
                    l.status === "pending" &&
                      ((l.status = "rejected"), (l.reason = t));
                  },
                )),
            l.status)
          ) {
            case "fulfilled":
              return l.value;
            case "rejected":
              throw l.reason;
          }
      }
      throw l;
    }
    function Ca(l, t, a, e, n) {
      var u = typeof l;
      (u === "undefined" || u === "boolean") && (l = null);
      var i = !1;
      if (l === null) i = !0;
      else
        switch (u) {
          case "bigint":
          case "string":
          case "number":
            i = !0;
            break;
          case "object":
            switch (l.$$typeof) {
              case oi:
              case x0:
                i = !0;
                break;
              case fo:
                return ((i = l._init), Ca(i(l._payload), t, a, e, n));
            }
        }
      if (i)
        return (
          (n = n(l)),
          (i = e === "" ? "." + ci(l, 0) : e),
          uo(n)
            ? ((a = ""),
              i != null && (a = i.replace(io, "$&/") + "/"),
              Ca(n, t, a, "", function (s) {
                return s;
              }))
            : n != null &&
              (di(n) &&
                (n = R0(
                  n,
                  a +
                    (n.key == null || (l && l.key === n.key)
                      ? ""
                      : ("" + n.key).replace(io, "$&/") + "/") +
                    i,
                )),
              t.push(n)),
          1
        );
      i = 0;
      var c = e === "" ? "." : e + ":";
      if (uo(l))
        for (var f = 0; f < l.length; f++)
          ((e = l[f]), (u = c + ci(e, f)), (i += Ca(e, t, a, u, n)));
      else if (((f = H0(l)), typeof f == "function"))
        for (l = f.call(l), f = 0; !(e = l.next()).done; )
          ((e = e.value), (u = c + ci(e, f++)), (i += Ca(e, t, a, u, n)));
      else if (u === "object") {
        if (typeof l.then == "function") return Ca(Y0(l), t, a, e, n);
        throw (
          (t = String(l)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(l).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return i;
    }
    function On(l, t, a) {
      if (l == null) return l;
      var e = [],
        n = 0;
      return (
        Ca(l, e, "", "", function (u) {
          return t.call(a, u, n++);
        }),
        e
      );
    }
    function q0(l) {
      if (l._status === -1) {
        var t = l._result;
        ((t = t()),
          t.then(
            function (a) {
              (l._status === 0 || l._status === -1) &&
                ((l._status = 1), (l._result = a));
            },
            function (a) {
              (l._status === 0 || l._status === -1) &&
                ((l._status = 2), (l._result = a));
            },
          ),
          l._status === -1 && ((l._status = 0), (l._result = t)));
      }
      if (l._status === 1) return l._result.default;
      throw l._result;
    }
    var co =
        typeof reportError == "function"
          ? reportError
          : function (l) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof l == "object" &&
                    l !== null &&
                    typeof l.message == "string"
                      ? String(l.message)
                      : String(l),
                  error: l,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", l);
                return;
              }
              console.error(l);
            },
      j0 = {
        map: On,
        forEach: function (l, t, a) {
          On(
            l,
            function () {
              t.apply(this, arguments);
            },
            a,
          );
        },
        count: function (l) {
          var t = 0;
          return (
            On(l, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (l) {
          return (
            On(l, function (t) {
              return t;
            }) || []
          );
        },
        only: function (l) {
          if (!di(l))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return l;
        },
      };
    T.Activity = C0;
    T.Children = j0;
    T.Component = Ha;
    T.Fragment = E0;
    T.Profiler = A0;
    T.PureComponent = ri;
    T.StrictMode = T0;
    T.Suspense = D0;
    T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W;
    T.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (l) {
        return W.H.useMemoCache(l);
      },
    };
    T.cache = function (l) {
      return function () {
        return l.apply(null, arguments);
      };
    };
    T.cacheSignal = function () {
      return null;
    };
    T.cloneElement = function (l, t, a) {
      if (l == null)
        throw Error(
          "The argument must be a React element, but you passed " + l + ".",
        );
      var e = ro({}, l.props),
        n = l.key;
      if (t != null)
        for (u in (t.key !== void 0 && (n = "" + t.key), t))
          !vo.call(t, u) ||
            u === "key" ||
            u === "__self" ||
            u === "__source" ||
            (u === "ref" && t.ref === void 0) ||
            (e[u] = t[u]);
      var u = arguments.length - 2;
      if (u === 1) e.children = a;
      else if (1 < u) {
        for (var i = Array(u), c = 0; c < u; c++) i[c] = arguments[c + 2];
        e.children = i;
      }
      return mi(l.type, n, e);
    };
    T.createContext = function (l) {
      return (
        (l = {
          $$typeof: M0,
          _currentValue: l,
          _currentValue2: l,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (l.Provider = l),
        (l.Consumer = { $$typeof: N0, _context: l }),
        l
      );
    };
    T.createElement = function (l, t, a) {
      var e,
        n = {},
        u = null;
      if (t != null)
        for (e in (t.key !== void 0 && (u = "" + t.key), t))
          vo.call(t, e) &&
            e !== "key" &&
            e !== "__self" &&
            e !== "__source" &&
            (n[e] = t[e]);
      var i = arguments.length - 2;
      if (i === 1) n.children = a;
      else if (1 < i) {
        for (var c = Array(i), f = 0; f < i; f++) c[f] = arguments[f + 2];
        n.children = c;
      }
      if (l && l.defaultProps)
        for (e in ((i = l.defaultProps), i)) n[e] === void 0 && (n[e] = i[e]);
      return mi(l, u, n);
    };
    T.createRef = function () {
      return { current: null };
    };
    T.forwardRef = function (l) {
      return { $$typeof: O0, render: l };
    };
    T.isValidElement = di;
    T.lazy = function (l) {
      return { $$typeof: fo, _payload: { _status: -1, _result: l }, _init: q0 };
    };
    T.memo = function (l, t) {
      return { $$typeof: U0, type: l, compare: t === void 0 ? null : t };
    };
    T.startTransition = function (l) {
      var t = W.T,
        a = {};
      W.T = a;
      try {
        var e = l(),
          n = W.S;
        (n !== null && n(a, e),
          typeof e == "object" &&
            e !== null &&
            typeof e.then == "function" &&
            e.then(fi, co));
      } catch (u) {
        co(u);
      } finally {
        (t !== null && a.types !== null && (t.types = a.types), (W.T = t));
      }
    };
    T.unstable_useCacheRefresh = function () {
      return W.H.useCacheRefresh();
    };
    T.use = function (l) {
      return W.H.use(l);
    };
    T.useActionState = function (l, t, a) {
      return W.H.useActionState(l, t, a);
    };
    T.useCallback = function (l, t) {
      return W.H.useCallback(l, t);
    };
    T.useContext = function (l) {
      return W.H.useContext(l);
    };
    T.useDebugValue = function () {};
    T.useDeferredValue = function (l, t) {
      return W.H.useDeferredValue(l, t);
    };
    T.useEffect = function (l, t) {
      return W.H.useEffect(l, t);
    };
    T.useEffectEvent = function (l) {
      return W.H.useEffectEvent(l);
    };
    T.useId = function () {
      return W.H.useId();
    };
    T.useImperativeHandle = function (l, t, a) {
      return W.H.useImperativeHandle(l, t, a);
    };
    T.useInsertionEffect = function (l, t) {
      return W.H.useInsertionEffect(l, t);
    };
    T.useLayoutEffect = function (l, t) {
      return W.H.useLayoutEffect(l, t);
    };
    T.useMemo = function (l, t) {
      return W.H.useMemo(l, t);
    };
    T.useOptimistic = function (l, t) {
      return W.H.useOptimistic(l, t);
    };
    T.useReducer = function (l, t, a) {
      return W.H.useReducer(l, t, a);
    };
    T.useRef = function (l) {
      return W.H.useRef(l);
    };
    T.useState = function (l) {
      return W.H.useState(l);
    };
    T.useSyncExternalStore = function (l, t, a) {
      return W.H.useSyncExternalStore(l, t, a);
    };
    T.useTransition = function () {
      return W.H.useTransition();
    };
    T.version = "19.2.4";
  });
  var ht = ct((Tg, ho) => {
    "use strict";
    ho.exports = go();
  });
  var Ao = ct((P) => {
    "use strict";
    function yi(l, t) {
      var a = l.length;
      l.push(t);
      l: for (; 0 < a; ) {
        var e = (a - 1) >>> 1,
          n = l[e];
        if (0 < Dn(n, t)) ((l[e] = t), (l[a] = n), (a = e));
        else break l;
      }
    }
    function ft(l) {
      return l.length === 0 ? null : l[0];
    }
    function Cn(l) {
      if (l.length === 0) return null;
      var t = l[0],
        a = l.pop();
      if (a !== t) {
        l[0] = a;
        l: for (var e = 0, n = l.length, u = n >>> 1; e < u; ) {
          var i = 2 * (e + 1) - 1,
            c = l[i],
            f = i + 1,
            s = l[f];
          if (0 > Dn(c, a))
            f < n && 0 > Dn(s, c)
              ? ((l[e] = s), (l[f] = a), (e = f))
              : ((l[e] = c), (l[i] = a), (e = i));
          else if (f < n && 0 > Dn(s, a)) ((l[e] = s), (l[f] = a), (e = f));
          else break l;
        }
      }
      return t;
    }
    function Dn(l, t) {
      var a = l.sortIndex - t.sortIndex;
      return a !== 0 ? a : l.id - t.id;
    }
    P.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((yo = performance),
        (P.unstable_now = function () {
          return yo.now();
        }))
      : ((vi = Date),
        (po = vi.now()),
        (P.unstable_now = function () {
          return vi.now() - po;
        }));
    var yo,
      vi,
      po,
      yt = [],
      jt = [],
      G0 = 1,
      Jl = null,
      xl = 3,
      pi = !1,
      Te = !1,
      Ae = !1,
      bi = !1,
      _o = typeof setTimeout == "function" ? setTimeout : null,
      zo = typeof clearTimeout == "function" ? clearTimeout : null,
      bo = typeof setImmediate < "u" ? setImmediate : null;
    function Un(l) {
      for (var t = ft(jt); t !== null; ) {
        if (t.callback === null) Cn(jt);
        else if (t.startTime <= l)
          (Cn(jt), (t.sortIndex = t.expirationTime), yi(yt, t));
        else break;
        t = ft(jt);
      }
    }
    function Si(l) {
      if (((Ae = !1), Un(l), !Te))
        if (ft(yt) !== null) ((Te = !0), Ba || ((Ba = !0), Ra()));
        else {
          var t = ft(jt);
          t !== null && _i(Si, t.startTime - l);
        }
    }
    var Ba = !1,
      Ne = -1,
      xo = 5,
      Eo = -1;
    function To() {
      return bi ? !0 : !(P.unstable_now() - Eo < xo);
    }
    function gi() {
      if (((bi = !1), Ba)) {
        var l = P.unstable_now();
        Eo = l;
        var t = !0;
        try {
          l: {
            ((Te = !1), Ae && ((Ae = !1), zo(Ne), (Ne = -1)), (pi = !0));
            var a = xl;
            try {
              t: {
                for (
                  Un(l), Jl = ft(yt);
                  Jl !== null && !(Jl.expirationTime > l && To());
                ) {
                  var e = Jl.callback;
                  if (typeof e == "function") {
                    ((Jl.callback = null), (xl = Jl.priorityLevel));
                    var n = e(Jl.expirationTime <= l);
                    if (((l = P.unstable_now()), typeof n == "function")) {
                      ((Jl.callback = n), Un(l), (t = !0));
                      break t;
                    }
                    (Jl === ft(yt) && Cn(yt), Un(l));
                  } else Cn(yt);
                  Jl = ft(yt);
                }
                if (Jl !== null) t = !0;
                else {
                  var u = ft(jt);
                  (u !== null && _i(Si, u.startTime - l), (t = !1));
                }
              }
              break l;
            } finally {
              ((Jl = null), (xl = a), (pi = !1));
            }
            t = void 0;
          }
        } finally {
          t ? Ra() : (Ba = !1);
        }
      }
    }
    var Ra;
    typeof bo == "function"
      ? (Ra = function () {
          bo(gi);
        })
      : typeof MessageChannel < "u"
        ? ((hi = new MessageChannel()),
          (So = hi.port2),
          (hi.port1.onmessage = gi),
          (Ra = function () {
            So.postMessage(null);
          }))
        : (Ra = function () {
            _o(gi, 0);
          });
    var hi, So;
    function _i(l, t) {
      Ne = _o(function () {
        l(P.unstable_now());
      }, t);
    }
    P.unstable_IdlePriority = 5;
    P.unstable_ImmediatePriority = 1;
    P.unstable_LowPriority = 4;
    P.unstable_NormalPriority = 3;
    P.unstable_Profiling = null;
    P.unstable_UserBlockingPriority = 2;
    P.unstable_cancelCallback = function (l) {
      l.callback = null;
    };
    P.unstable_forceFrameRate = function (l) {
      0 > l || 125 < l
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (xo = 0 < l ? Math.floor(1e3 / l) : 5);
    };
    P.unstable_getCurrentPriorityLevel = function () {
      return xl;
    };
    P.unstable_next = function (l) {
      switch (xl) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = xl;
      }
      var a = xl;
      xl = t;
      try {
        return l();
      } finally {
        xl = a;
      }
    };
    P.unstable_requestPaint = function () {
      bi = !0;
    };
    P.unstable_runWithPriority = function (l, t) {
      switch (l) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          l = 3;
      }
      var a = xl;
      xl = l;
      try {
        return t();
      } finally {
        xl = a;
      }
    };
    P.unstable_scheduleCallback = function (l, t, a) {
      var e = P.unstable_now();
      switch (
        (typeof a == "object" && a !== null
          ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? e + a : e))
          : (a = e),
        l)
      ) {
        case 1:
          var n = -1;
          break;
        case 2:
          n = 250;
          break;
        case 5:
          n = 1073741823;
          break;
        case 4:
          n = 1e4;
          break;
        default:
          n = 5e3;
      }
      return (
        (n = a + n),
        (l = {
          id: G0++,
          callback: t,
          priorityLevel: l,
          startTime: a,
          expirationTime: n,
          sortIndex: -1,
        }),
        a > e
          ? ((l.sortIndex = a),
            yi(jt, l),
            ft(yt) === null &&
              l === ft(jt) &&
              (Ae ? (zo(Ne), (Ne = -1)) : (Ae = !0), _i(Si, a - e)))
          : ((l.sortIndex = n),
            yi(yt, l),
            Te || pi || ((Te = !0), Ba || ((Ba = !0), Ra()))),
        l
      );
    };
    P.unstable_shouldYield = To;
    P.unstable_wrapCallback = function (l) {
      var t = xl;
      return function () {
        var a = xl;
        xl = t;
        try {
          return l.apply(this, arguments);
        } finally {
          xl = a;
        }
      };
    };
  });
  var Mo = ct((Ng, No) => {
    "use strict";
    No.exports = Ao();
  });
  var Do = ct((Tl) => {
    "use strict";
    var X0 = ht();
    function Oo(l) {
      var t = "https://react.dev/errors/" + l;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        l +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Gt() {}
    var El = {
        d: {
          f: Gt,
          r: function () {
            throw Error(Oo(522));
          },
          D: Gt,
          C: Gt,
          L: Gt,
          m: Gt,
          X: Gt,
          S: Gt,
          M: Gt,
        },
        p: 0,
        findDOMNode: null,
      },
      w0 = Symbol.for("react.portal");
    function Q0(l, t, a) {
      var e =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: w0,
        key: e == null ? null : "" + e,
        children: l,
        containerInfo: t,
        implementation: a,
      };
    }
    var Me = X0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Hn(l, t) {
      if (l === "font") return "";
      if (typeof t == "string") return t === "use-credentials" ? t : "";
    }
    Tl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = El;
    Tl.createPortal = function (l, t) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
        throw Error(Oo(299));
      return Q0(l, t, null, a);
    };
    Tl.flushSync = function (l) {
      var t = Me.T,
        a = El.p;
      try {
        if (((Me.T = null), (El.p = 2), l)) return l();
      } finally {
        ((Me.T = t), (El.p = a), El.d.f());
      }
    };
    Tl.preconnect = function (l, t) {
      typeof l == "string" &&
        (t
          ? ((t = t.crossOrigin),
            (t =
              typeof t == "string"
                ? t === "use-credentials"
                  ? t
                  : ""
                : void 0))
          : (t = null),
        El.d.C(l, t));
    };
    Tl.prefetchDNS = function (l) {
      typeof l == "string" && El.d.D(l);
    };
    Tl.preinit = function (l, t) {
      if (typeof l == "string" && t && typeof t.as == "string") {
        var a = t.as,
          e = Hn(a, t.crossOrigin),
          n = typeof t.integrity == "string" ? t.integrity : void 0,
          u = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
        a === "style"
          ? El.d.S(l, typeof t.precedence == "string" ? t.precedence : void 0, {
              crossOrigin: e,
              integrity: n,
              fetchPriority: u,
            })
          : a === "script" &&
            El.d.X(l, {
              crossOrigin: e,
              integrity: n,
              fetchPriority: u,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
      }
    };
    Tl.preinitModule = function (l, t) {
      if (typeof l == "string")
        if (typeof t == "object" && t !== null) {
          if (t.as == null || t.as === "script") {
            var a = Hn(t.as, t.crossOrigin);
            El.d.M(l, {
              crossOrigin: a,
              integrity: typeof t.integrity == "string" ? t.integrity : void 0,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
          }
        } else t == null && El.d.M(l);
    };
    Tl.preload = function (l, t) {
      if (
        typeof l == "string" &&
        typeof t == "object" &&
        t !== null &&
        typeof t.as == "string"
      ) {
        var a = t.as,
          e = Hn(a, t.crossOrigin);
        El.d.L(l, a, {
          crossOrigin: e,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
          type: typeof t.type == "string" ? t.type : void 0,
          fetchPriority:
            typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          referrerPolicy:
            typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
          imageSrcSet:
            typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
          media: typeof t.media == "string" ? t.media : void 0,
        });
      }
    };
    Tl.preloadModule = function (l, t) {
      if (typeof l == "string")
        if (t) {
          var a = Hn(t.as, t.crossOrigin);
          El.d.m(l, {
            as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
            crossOrigin: a,
            integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          });
        } else El.d.m(l);
    };
    Tl.requestFormReset = function (l) {
      El.d.r(l);
    };
    Tl.unstable_batchedUpdates = function (l, t) {
      return l(t);
    };
    Tl.useFormState = function (l, t, a) {
      return Me.H.useFormState(l, t, a);
    };
    Tl.useFormStatus = function () {
      return Me.H.useHostTransitionStatus();
    };
    Tl.version = "19.2.4";
  });
  var Ho = ct((Og, Co) => {
    "use strict";
    function Uo() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Uo);
        } catch (l) {
          console.error(l);
        }
    }
    (Uo(), (Co.exports = Do()));
  });
  var Vd = ct((ni) => {
    "use strict";
    var dl = Mo(),
      us = ht(),
      Z0 = Ho();
    function p(l) {
      var t = "https://react.dev/errors/" + l;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        l +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function is(l) {
      return !(
        !l ||
        (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)
      );
    }
    function gn(l) {
      var t = l,
        a = l;
      if (l.alternate) for (; t.return; ) t = t.return;
      else {
        l = t;
        do ((t = l), (t.flags & 4098) !== 0 && (a = t.return), (l = t.return));
        while (l);
      }
      return t.tag === 3 ? a : null;
    }
    function cs(l) {
      if (l.tag === 13) {
        var t = l.memoizedState;
        if (
          (t === null &&
            ((l = l.alternate), l !== null && (t = l.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function fs(l) {
      if (l.tag === 31) {
        var t = l.memoizedState;
        if (
          (t === null &&
            ((l = l.alternate), l !== null && (t = l.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function Ro(l) {
      if (gn(l) !== l) throw Error(p(188));
    }
    function L0(l) {
      var t = l.alternate;
      if (!t) {
        if (((t = gn(l)), t === null)) throw Error(p(188));
        return t !== l ? null : l;
      }
      for (var a = l, e = t; ; ) {
        var n = a.return;
        if (n === null) break;
        var u = n.alternate;
        if (u === null) {
          if (((e = n.return), e !== null)) {
            a = e;
            continue;
          }
          break;
        }
        if (n.child === u.child) {
          for (u = n.child; u; ) {
            if (u === a) return (Ro(n), l);
            if (u === e) return (Ro(n), t);
            u = u.sibling;
          }
          throw Error(p(188));
        }
        if (a.return !== e.return) ((a = n), (e = u));
        else {
          for (var i = !1, c = n.child; c; ) {
            if (c === a) {
              ((i = !0), (a = n), (e = u));
              break;
            }
            if (c === e) {
              ((i = !0), (e = n), (a = u));
              break;
            }
            c = c.sibling;
          }
          if (!i) {
            for (c = u.child; c; ) {
              if (c === a) {
                ((i = !0), (a = u), (e = n));
                break;
              }
              if (c === e) {
                ((i = !0), (e = u), (a = n));
                break;
              }
              c = c.sibling;
            }
            if (!i) throw Error(p(189));
          }
        }
        if (a.alternate !== e) throw Error(p(190));
      }
      if (a.tag !== 3) throw Error(p(188));
      return a.stateNode.current === a ? l : t;
    }
    function os(l) {
      var t = l.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return l;
      for (l = l.child; l !== null; ) {
        if (((t = os(l)), t !== null)) return t;
        l = l.sibling;
      }
      return null;
    }
    var I = Object.assign,
      V0 = Symbol.for("react.element"),
      Rn = Symbol.for("react.transitional.element"),
      Ye = Symbol.for("react.portal"),
      wa = Symbol.for("react.fragment"),
      rs = Symbol.for("react.strict_mode"),
      tc = Symbol.for("react.profiler"),
      ss = Symbol.for("react.consumer"),
      Tt = Symbol.for("react.context"),
      Fc = Symbol.for("react.forward_ref"),
      ac = Symbol.for("react.suspense"),
      ec = Symbol.for("react.suspense_list"),
      $c = Symbol.for("react.memo"),
      Xt = Symbol.for("react.lazy"),
      nc = Symbol.for("react.activity"),
      K0 = Symbol.for("react.memo_cache_sentinel"),
      Bo = Symbol.iterator;
    function Oe(l) {
      return l === null || typeof l != "object"
        ? null
        : ((l = (Bo && l[Bo]) || l["@@iterator"]),
          typeof l == "function" ? l : null);
    }
    var J0 = Symbol.for("react.client.reference");
    function uc(l) {
      if (l == null) return null;
      if (typeof l == "function")
        return l.$$typeof === J0 ? null : l.displayName || l.name || null;
      if (typeof l == "string") return l;
      switch (l) {
        case wa:
          return "Fragment";
        case tc:
          return "Profiler";
        case rs:
          return "StrictMode";
        case ac:
          return "Suspense";
        case ec:
          return "SuspenseList";
        case nc:
          return "Activity";
      }
      if (typeof l == "object")
        switch (l.$$typeof) {
          case Ye:
            return "Portal";
          case Tt:
            return l.displayName || "Context";
          case ss:
            return (l._context.displayName || "Context") + ".Consumer";
          case Fc:
            var t = l.render;
            return (
              (l = l.displayName),
              l ||
                ((l = t.displayName || t.name || ""),
                (l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef")),
              l
            );
          case $c:
            return (
              (t = l.displayName || null),
              t !== null ? t : uc(l.type) || "Memo"
            );
          case Xt:
            ((t = l._payload), (l = l._init));
            try {
              return uc(l(t));
            } catch {}
        }
      return null;
    }
    var qe = Array.isArray,
      x = us.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      j = Z0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ya = { pending: !1, data: null, method: null, action: null },
      ic = [],
      Qa = -1;
    function dt(l) {
      return { current: l };
    }
    function hl(l) {
      0 > Qa || ((l.current = ic[Qa]), (ic[Qa] = null), Qa--);
    }
    function k(l, t) {
      (Qa++, (ic[Qa] = l.current), (l.current = t));
    }
    var mt = dt(null),
      ln = dt(null),
      $t = dt(null),
      du = dt(null);
    function vu(l, t) {
      switch ((k($t, t), k(ln, l), k(mt, null), t.nodeType)) {
        case 9:
        case 11:
          l = (l = t.documentElement) && (l = l.namespaceURI) ? Qr(l) : 0;
          break;
        default:
          if (((l = t.tagName), (t = t.namespaceURI)))
            ((t = Qr(t)), (l = Ud(t, l)));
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
      (hl(mt), k(mt, l));
    }
    function ie() {
      (hl(mt), hl(ln), hl($t));
    }
    function cc(l) {
      l.memoizedState !== null && k(du, l);
      var t = mt.current,
        a = Ud(t, l.type);
      t !== a && (k(ln, l), k(mt, a));
    }
    function gu(l) {
      (ln.current === l && (hl(mt), hl(ln)),
        du.current === l && (hl(du), (mn._currentValue = ya)));
    }
    var zi, Yo;
    function da(l) {
      if (zi === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          ((zi = (t && t[1]) || ""),
            (Yo =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        zi +
        l +
        Yo
      );
    }
    var xi = !1;
    function Ei(l, t) {
      if (!l || xi) return "";
      xi = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var e = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var v = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(v.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(v, []);
                  } catch (g) {
                    var m = g;
                  }
                  Reflect.construct(l, [], v);
                } else {
                  try {
                    v.call();
                  } catch (g) {
                    m = g;
                  }
                  l.call(v.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (g) {
                  m = g;
                }
                (v = l()) &&
                  typeof v.catch == "function" &&
                  v.catch(function () {});
              }
            } catch (g) {
              if (g && m && typeof g.stack == "string")
                return [g.stack, m.stack];
            }
            return [null, null];
          },
        };
        e.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(
          e.DetermineComponentFrameRoot,
          "name",
        );
        n &&
          n.configurable &&
          Object.defineProperty(e.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var u = e.DetermineComponentFrameRoot(),
          i = u[0],
          c = u[1];
        if (i && c) {
          var f = i.split(`
`),
            s = c.split(`
`);
          for (
            n = e = 0;
            e < f.length && !f[e].includes("DetermineComponentFrameRoot");
          )
            e++;
          for (
            ;
            n < s.length && !s[n].includes("DetermineComponentFrameRoot");
          )
            n++;
          if (e === f.length || n === s.length)
            for (
              e = f.length - 1, n = s.length - 1;
              1 <= e && 0 <= n && f[e] !== s[n];
            )
              n--;
          for (; 1 <= e && 0 <= n; e--, n--)
            if (f[e] !== s[n]) {
              if (e !== 1 || n !== 1)
                do
                  if ((e--, n--, 0 > n || f[e] !== s[n])) {
                    var h =
                      `
` + f[e].replace(" at new ", " at ");
                    return (
                      l.displayName &&
                        h.includes("<anonymous>") &&
                        (h = h.replace("<anonymous>", l.displayName)),
                      h
                    );
                  }
                while (1 <= e && 0 <= n);
              break;
            }
        }
      } finally {
        ((xi = !1), (Error.prepareStackTrace = a));
      }
      return (a = l ? l.displayName || l.name : "") ? da(a) : "";
    }
    function k0(l, t) {
      switch (l.tag) {
        case 26:
        case 27:
        case 5:
          return da(l.type);
        case 16:
          return da("Lazy");
        case 13:
          return l.child !== t && t !== null
            ? da("Suspense Fallback")
            : da("Suspense");
        case 19:
          return da("SuspenseList");
        case 0:
        case 15:
          return Ei(l.type, !1);
        case 11:
          return Ei(l.type.render, !1);
        case 1:
          return Ei(l.type, !0);
        case 31:
          return da("Activity");
        default:
          return "";
      }
    }
    function qo(l) {
      try {
        var t = "",
          a = null;
        do ((t += k0(l, a)), (a = l), (l = l.return));
        while (l);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var fc = Object.prototype.hasOwnProperty,
      Ic = dl.unstable_scheduleCallback,
      Ti = dl.unstable_cancelCallback,
      W0 = dl.unstable_shouldYield,
      F0 = dl.unstable_requestPaint,
      wl = dl.unstable_now,
      $0 = dl.unstable_getCurrentPriorityLevel,
      ms = dl.unstable_ImmediatePriority,
      ds = dl.unstable_UserBlockingPriority,
      hu = dl.unstable_NormalPriority,
      I0 = dl.unstable_LowPriority,
      vs = dl.unstable_IdlePriority,
      P0 = dl.log,
      lv = dl.unstable_setDisableYieldValue,
      hn = null,
      Ql = null;
    function Kt(l) {
      if (
        (typeof P0 == "function" && lv(l),
        Ql && typeof Ql.setStrictMode == "function")
      )
        try {
          Ql.setStrictMode(hn, l);
        } catch {}
    }
    var Zl = Math.clz32 ? Math.clz32 : ev,
      tv = Math.log,
      av = Math.LN2;
    function ev(l) {
      return ((l >>>= 0), l === 0 ? 32 : (31 - ((tv(l) / av) | 0)) | 0);
    }
    var Bn = 256,
      Yn = 262144,
      qn = 4194304;
    function va(l) {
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
          return l & 261888;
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
    function Qu(l, t, a) {
      var e = l.pendingLanes;
      if (e === 0) return 0;
      var n = 0,
        u = l.suspendedLanes,
        i = l.pingedLanes;
      l = l.warmLanes;
      var c = e & 134217727;
      return (
        c !== 0
          ? ((e = c & ~u),
            e !== 0
              ? (n = va(e))
              : ((i &= c),
                i !== 0
                  ? (n = va(i))
                  : a || ((a = c & ~l), a !== 0 && (n = va(a)))))
          : ((c = e & ~u),
            c !== 0
              ? (n = va(c))
              : i !== 0
                ? (n = va(i))
                : a || ((a = e & ~l), a !== 0 && (n = va(a)))),
        n === 0
          ? 0
          : t !== 0 &&
              t !== n &&
              (t & u) === 0 &&
              ((u = n & -n),
              (a = t & -t),
              u >= a || (u === 32 && (a & 4194048) !== 0))
            ? t
            : n
      );
    }
    function yn(l, t) {
      return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
    }
    function nv(l, t) {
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
    function gs() {
      var l = qn;
      return ((qn <<= 1), (qn & 62914560) === 0 && (qn = 4194304), l);
    }
    function Ai(l) {
      for (var t = [], a = 0; 31 > a; a++) t.push(l);
      return t;
    }
    function pn(l, t) {
      ((l.pendingLanes |= t),
        t !== 268435456 &&
          ((l.suspendedLanes = 0), (l.pingedLanes = 0), (l.warmLanes = 0)));
    }
    function uv(l, t, a, e, n, u) {
      var i = l.pendingLanes;
      ((l.pendingLanes = a),
        (l.suspendedLanes = 0),
        (l.pingedLanes = 0),
        (l.warmLanes = 0),
        (l.expiredLanes &= a),
        (l.entangledLanes &= a),
        (l.errorRecoveryDisabledLanes &= a),
        (l.shellSuspendCounter = 0));
      var c = l.entanglements,
        f = l.expirationTimes,
        s = l.hiddenUpdates;
      for (a = i & ~a; 0 < a; ) {
        var h = 31 - Zl(a),
          v = 1 << h;
        ((c[h] = 0), (f[h] = -1));
        var m = s[h];
        if (m !== null)
          for (s[h] = null, h = 0; h < m.length; h++) {
            var g = m[h];
            g !== null && (g.lane &= -536870913);
          }
        a &= ~v;
      }
      (e !== 0 && hs(l, e, 0),
        u !== 0 &&
          n === 0 &&
          l.tag !== 0 &&
          (l.suspendedLanes |= u & ~(i & ~t)));
    }
    function hs(l, t, a) {
      ((l.pendingLanes |= t), (l.suspendedLanes &= ~t));
      var e = 31 - Zl(t);
      ((l.entangledLanes |= t),
        (l.entanglements[e] = l.entanglements[e] | 1073741824 | (a & 261930)));
    }
    function ys(l, t) {
      var a = (l.entangledLanes |= t);
      for (l = l.entanglements; a; ) {
        var e = 31 - Zl(a),
          n = 1 << e;
        ((n & t) | (l[e] & t) && (l[e] |= t), (a &= ~n));
      }
    }
    function ps(l, t) {
      var a = t & -t;
      return (
        (a = (a & 42) !== 0 ? 1 : Pc(a)),
        (a & (l.suspendedLanes | t)) !== 0 ? 0 : a
      );
    }
    function Pc(l) {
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
    function lf(l) {
      return (
        (l &= -l),
        2 < l ? (8 < l ? ((l & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function bs() {
      var l = j.p;
      return l !== 0 ? l : ((l = window.event), l === void 0 ? 32 : Qd(l.type));
    }
    function jo(l, t) {
      var a = j.p;
      try {
        return ((j.p = l), t());
      } finally {
        j.p = a;
      }
    }
    var ra = Math.random().toString(36).slice(2),
      pl = "__reactFiber$" + ra,
      Rl = "__reactProps$" + ra,
      ye = "__reactContainer$" + ra,
      oc = "__reactEvents$" + ra,
      iv = "__reactListeners$" + ra,
      cv = "__reactHandles$" + ra,
      Go = "__reactResources$" + ra,
      bn = "__reactMarker$" + ra;
    function tf(l) {
      (delete l[pl], delete l[Rl], delete l[oc], delete l[iv], delete l[cv]);
    }
    function Za(l) {
      var t = l[pl];
      if (t) return t;
      for (var a = l.parentNode; a; ) {
        if ((t = a[ye] || a[pl])) {
          if (
            ((a = t.alternate),
            t.child !== null || (a !== null && a.child !== null))
          )
            for (l = Jr(l); l !== null; ) {
              if ((a = l[pl])) return a;
              l = Jr(l);
            }
          return t;
        }
        ((l = a), (a = l.parentNode));
      }
      return null;
    }
    function pe(l) {
      if ((l = l[pl] || l[ye])) {
        var t = l.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return l;
      }
      return null;
    }
    function je(l) {
      var t = l.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
      throw Error(p(33));
    }
    function Pa(l) {
      var t = l[Go];
      return (
        t ||
          (t = l[Go] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function gl(l) {
      l[bn] = !0;
    }
    var Ss = new Set(),
      _s = {};
    function Na(l, t) {
      (ce(l, t), ce(l + "Capture", t));
    }
    function ce(l, t) {
      for (_s[l] = t, l = 0; l < t.length; l++) Ss.add(t[l]);
    }
    var fv = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      Xo = {},
      wo = {};
    function ov(l) {
      return fc.call(wo, l)
        ? !0
        : fc.call(Xo, l)
          ? !1
          : fv.test(l)
            ? (wo[l] = !0)
            : ((Xo[l] = !0), !1);
    }
    function In(l, t, a) {
      if (ov(t))
        if (a === null) l.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              l.removeAttribute(t);
              return;
            case "boolean":
              var e = t.toLowerCase().slice(0, 5);
              if (e !== "data-" && e !== "aria-") {
                l.removeAttribute(t);
                return;
              }
          }
          l.setAttribute(t, "" + a);
        }
    }
    function jn(l, t, a) {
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
        l.setAttribute(t, "" + a);
      }
    }
    function pt(l, t, a, e) {
      if (e === null) l.removeAttribute(a);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            l.removeAttribute(a);
            return;
        }
        l.setAttributeNS(t, a, "" + e);
      }
    }
    function Wl(l) {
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
    function zs(l) {
      var t = l.type;
      return (
        (l = l.nodeName) &&
        l.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function rv(l, t, a) {
      var e = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
      if (
        !l.hasOwnProperty(t) &&
        typeof e < "u" &&
        typeof e.get == "function" &&
        typeof e.set == "function"
      ) {
        var n = e.get,
          u = e.set;
        return (
          Object.defineProperty(l, t, {
            configurable: !0,
            get: function () {
              return n.call(this);
            },
            set: function (i) {
              ((a = "" + i), u.call(this, i));
            },
          }),
          Object.defineProperty(l, t, { enumerable: e.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (i) {
              a = "" + i;
            },
            stopTracking: function () {
              ((l._valueTracker = null), delete l[t]);
            },
          }
        );
      }
    }
    function rc(l) {
      if (!l._valueTracker) {
        var t = zs(l) ? "checked" : "value";
        l._valueTracker = rv(l, t, "" + l[t]);
      }
    }
    function xs(l) {
      if (!l) return !1;
      var t = l._valueTracker;
      if (!t) return !0;
      var a = t.getValue(),
        e = "";
      return (
        l && (e = zs(l) ? (l.checked ? "true" : "false") : l.value),
        (l = e),
        l !== a ? (t.setValue(l), !0) : !1
      );
    }
    function yu(l) {
      if (
        ((l = l || (typeof document < "u" ? document : void 0)), typeof l > "u")
      )
        return null;
      try {
        return l.activeElement || l.body;
      } catch {
        return l.body;
      }
    }
    var sv = /[\n"\\]/g;
    function Il(l) {
      return l.replace(sv, function (t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function sc(l, t, a, e, n, u, i, c) {
      ((l.name = ""),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (l.type = i)
          : l.removeAttribute("type"),
        t != null
          ? i === "number"
            ? ((t === 0 && l.value === "") || l.value != t) &&
              (l.value = "" + Wl(t))
            : l.value !== "" + Wl(t) && (l.value = "" + Wl(t))
          : (i !== "submit" && i !== "reset") || l.removeAttribute("value"),
        t != null
          ? mc(l, i, Wl(t))
          : a != null
            ? mc(l, i, Wl(a))
            : e != null && l.removeAttribute("value"),
        n == null && u != null && (l.defaultChecked = !!u),
        n != null &&
          (l.checked = n && typeof n != "function" && typeof n != "symbol"),
        c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean"
          ? (l.name = "" + Wl(c))
          : l.removeAttribute("name"));
    }
    function Es(l, t, a, e, n, u, i, c) {
      if (
        (u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (l.type = u),
        t != null || a != null)
      ) {
        if (!((u !== "submit" && u !== "reset") || t != null)) {
          rc(l);
          return;
        }
        ((a = a != null ? "" + Wl(a) : ""),
          (t = t != null ? "" + Wl(t) : a),
          c || t === l.value || (l.value = t),
          (l.defaultValue = t));
      }
      ((e = e ?? n),
        (e = typeof e != "function" && typeof e != "symbol" && !!e),
        (l.checked = c ? l.checked : !!e),
        (l.defaultChecked = !!e),
        i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (l.name = i),
        rc(l));
    }
    function mc(l, t, a) {
      (t === "number" && yu(l.ownerDocument) === l) ||
        l.defaultValue === "" + a ||
        (l.defaultValue = "" + a);
    }
    function le(l, t, a, e) {
      if (((l = l.options), t)) {
        t = {};
        for (var n = 0; n < a.length; n++) t["$" + a[n]] = !0;
        for (a = 0; a < l.length; a++)
          ((n = t.hasOwnProperty("$" + l[a].value)),
            l[a].selected !== n && (l[a].selected = n),
            n && e && (l[a].defaultSelected = !0));
      } else {
        for (a = "" + Wl(a), t = null, n = 0; n < l.length; n++) {
          if (l[n].value === a) {
            ((l[n].selected = !0), e && (l[n].defaultSelected = !0));
            return;
          }
          t !== null || l[n].disabled || (t = l[n]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Ts(l, t, a) {
      if (
        t != null &&
        ((t = "" + Wl(t)), t !== l.value && (l.value = t), a == null)
      ) {
        l.defaultValue !== t && (l.defaultValue = t);
        return;
      }
      l.defaultValue = a != null ? "" + Wl(a) : "";
    }
    function As(l, t, a, e) {
      if (t == null) {
        if (e != null) {
          if (a != null) throw Error(p(92));
          if (qe(e)) {
            if (1 < e.length) throw Error(p(93));
            e = e[0];
          }
          a = e;
        }
        (a == null && (a = ""), (t = a));
      }
      ((a = Wl(t)),
        (l.defaultValue = a),
        (e = l.textContent),
        e === a && e !== "" && e !== null && (l.value = e),
        rc(l));
    }
    function fe(l, t) {
      if (t) {
        var a = l.firstChild;
        if (a && a === l.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      l.textContent = t;
    }
    var mv = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function Qo(l, t, a) {
      var e = t.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === ""
        ? e
          ? l.setProperty(t, "")
          : t === "float"
            ? (l.cssFloat = "")
            : (l[t] = "")
        : e
          ? l.setProperty(t, a)
          : typeof a != "number" || a === 0 || mv.has(t)
            ? t === "float"
              ? (l.cssFloat = a)
              : (l[t] = ("" + a).trim())
            : (l[t] = a + "px");
    }
    function Ns(l, t, a) {
      if (t != null && typeof t != "object") throw Error(p(62));
      if (((l = l.style), a != null)) {
        for (var e in a)
          !a.hasOwnProperty(e) ||
            (t != null && t.hasOwnProperty(e)) ||
            (e.indexOf("--") === 0
              ? l.setProperty(e, "")
              : e === "float"
                ? (l.cssFloat = "")
                : (l[e] = ""));
        for (var n in t)
          ((e = t[n]), t.hasOwnProperty(n) && a[n] !== e && Qo(l, n, e));
      } else for (var u in t) t.hasOwnProperty(u) && Qo(l, u, t[u]);
    }
    function af(l) {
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
    var dv = new Map([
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
        ["xHeight", "x-height"],
      ]),
      vv =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Pn(l) {
      return vv.test("" + l)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : l;
    }
    function At() {}
    var dc = null;
    function ef(l) {
      return (
        (l = l.target || l.srcElement || window),
        l.correspondingUseElement && (l = l.correspondingUseElement),
        l.nodeType === 3 ? l.parentNode : l
      );
    }
    var La = null,
      te = null;
    function Zo(l) {
      var t = pe(l);
      if (t && (l = t.stateNode)) {
        var a = l[Rl] || null;
        l: switch (((l = t.stateNode), t.type)) {
          case "input":
            if (
              (sc(
                l,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name,
              ),
              (t = a.name),
              a.type === "radio" && t != null)
            ) {
              for (a = l; a.parentNode; ) a = a.parentNode;
              for (
                a = a.querySelectorAll(
                  'input[name="' + Il("" + t) + '"][type="radio"]',
                ),
                  t = 0;
                t < a.length;
                t++
              ) {
                var e = a[t];
                if (e !== l && e.form === l.form) {
                  var n = e[Rl] || null;
                  if (!n) throw Error(p(90));
                  sc(
                    e,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name,
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                ((e = a[t]), e.form === l.form && xs(e));
            }
            break l;
          case "textarea":
            Ts(l, a.value, a.defaultValue);
            break l;
          case "select":
            ((t = a.value), t != null && le(l, !!a.multiple, t, !1));
        }
      }
    }
    var Ni = !1;
    function Ms(l, t, a) {
      if (Ni) return l(t, a);
      Ni = !0;
      try {
        var e = l(t);
        return e;
      } finally {
        if (
          ((Ni = !1),
          (La !== null || te !== null) &&
            (li(), La && ((t = La), (l = te), (te = La = null), Zo(t), l)))
        )
          for (t = 0; t < l.length; t++) Zo(l[t]);
      }
    }
    function tn(l, t) {
      var a = l.stateNode;
      if (a === null) return null;
      var e = a[Rl] || null;
      if (e === null) return null;
      a = e[t];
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
          ((e = !e.disabled) ||
            ((l = l.type),
            (e = !(
              l === "button" ||
              l === "input" ||
              l === "select" ||
              l === "textarea"
            ))),
            (l = !e));
          break l;
        default:
          l = !1;
      }
      if (l) return null;
      if (a && typeof a != "function") throw Error(p(231, t, typeof a));
      return a;
    }
    var Ut = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      vc = !1;
    if (Ut)
      try {
        ((Ya = {}),
          Object.defineProperty(Ya, "passive", {
            get: function () {
              vc = !0;
            },
          }),
          window.addEventListener("test", Ya, Ya),
          window.removeEventListener("test", Ya, Ya));
      } catch {
        vc = !1;
      }
    var Ya,
      Jt = null,
      nf = null,
      lu = null;
    function Os() {
      if (lu) return lu;
      var l,
        t = nf,
        a = t.length,
        e,
        n = "value" in Jt ? Jt.value : Jt.textContent,
        u = n.length;
      for (l = 0; l < a && t[l] === n[l]; l++);
      var i = a - l;
      for (e = 1; e <= i && t[a - e] === n[u - e]; e++);
      return (lu = n.slice(l, 1 < e ? 1 - e : void 0));
    }
    function tu(l) {
      var t = l.keyCode;
      return (
        "charCode" in l
          ? ((l = l.charCode), l === 0 && t === 13 && (l = 13))
          : (l = t),
        l === 10 && (l = 13),
        32 <= l || l === 13 ? l : 0
      );
    }
    function Gn() {
      return !0;
    }
    function Lo() {
      return !1;
    }
    function Bl(l) {
      function t(a, e, n, u, i) {
        ((this._reactName = a),
          (this._targetInst = n),
          (this.type = e),
          (this.nativeEvent = u),
          (this.target = i),
          (this.currentTarget = null));
        for (var c in l)
          l.hasOwnProperty(c) && ((a = l[c]), (this[c] = a ? a(u) : u[c]));
        return (
          (this.isDefaultPrevented = (
            u.defaultPrevented != null
              ? u.defaultPrevented
              : u.returnValue === !1
          )
            ? Gn
            : Lo),
          (this.isPropagationStopped = Lo),
          this
        );
      }
      return (
        I(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = Gn));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = Gn));
          },
          persist: function () {},
          isPersistent: Gn,
        }),
        t
      );
    }
    var Ma = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (l) {
          return l.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Zu = Bl(Ma),
      Sn = I({}, Ma, { view: 0, detail: 0 }),
      gv = Bl(Sn),
      Mi,
      Oi,
      De,
      Lu = I({}, Sn, {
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
        getModifierState: uf,
        button: 0,
        buttons: 0,
        relatedTarget: function (l) {
          return l.relatedTarget === void 0
            ? l.fromElement === l.srcElement
              ? l.toElement
              : l.fromElement
            : l.relatedTarget;
        },
        movementX: function (l) {
          return "movementX" in l
            ? l.movementX
            : (l !== De &&
                (De && l.type === "mousemove"
                  ? ((Mi = l.screenX - De.screenX),
                    (Oi = l.screenY - De.screenY))
                  : (Oi = Mi = 0),
                (De = l)),
              Mi);
        },
        movementY: function (l) {
          return "movementY" in l ? l.movementY : Oi;
        },
      }),
      Vo = Bl(Lu),
      hv = I({}, Lu, { dataTransfer: 0 }),
      yv = Bl(hv),
      pv = I({}, Sn, { relatedTarget: 0 }),
      Di = Bl(pv),
      bv = I({}, Ma, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Sv = Bl(bv),
      _v = I({}, Ma, {
        clipboardData: function (l) {
          return "clipboardData" in l ? l.clipboardData : window.clipboardData;
        },
      }),
      zv = Bl(_v),
      xv = I({}, Ma, { data: 0 }),
      Ko = Bl(xv),
      Ev = {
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
        MozPrintableKey: "Unidentified",
      },
      Tv = {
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
        224: "Meta",
      },
      Av = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Nv(l) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(l)
        : (l = Av[l])
          ? !!t[l]
          : !1;
    }
    function uf() {
      return Nv;
    }
    var Mv = I({}, Sn, {
        key: function (l) {
          if (l.key) {
            var t = Ev[l.key] || l.key;
            if (t !== "Unidentified") return t;
          }
          return l.type === "keypress"
            ? ((l = tu(l)), l === 13 ? "Enter" : String.fromCharCode(l))
            : l.type === "keydown" || l.type === "keyup"
              ? Tv[l.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: uf,
        charCode: function (l) {
          return l.type === "keypress" ? tu(l) : 0;
        },
        keyCode: function (l) {
          return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
        },
        which: function (l) {
          return l.type === "keypress"
            ? tu(l)
            : l.type === "keydown" || l.type === "keyup"
              ? l.keyCode
              : 0;
        },
      }),
      Ov = Bl(Mv),
      Dv = I({}, Lu, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      Jo = Bl(Dv),
      Uv = I({}, Sn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: uf,
      }),
      Cv = Bl(Uv),
      Hv = I({}, Ma, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Rv = Bl(Hv),
      Bv = I({}, Lu, {
        deltaX: function (l) {
          return "deltaX" in l
            ? l.deltaX
            : "wheelDeltaX" in l
              ? -l.wheelDeltaX
              : 0;
        },
        deltaY: function (l) {
          return "deltaY" in l
            ? l.deltaY
            : "wheelDeltaY" in l
              ? -l.wheelDeltaY
              : "wheelDelta" in l
                ? -l.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      Yv = Bl(Bv),
      qv = I({}, Ma, { newState: 0, oldState: 0 }),
      jv = Bl(qv),
      Gv = [9, 13, 27, 32],
      cf = Ut && "CompositionEvent" in window,
      we = null;
    Ut && "documentMode" in document && (we = document.documentMode);
    var Xv = Ut && "TextEvent" in window && !we,
      Ds = Ut && (!cf || (we && 8 < we && 11 >= we)),
      ko = " ",
      Wo = !1;
    function Us(l, t) {
      switch (l) {
        case "keyup":
          return Gv.indexOf(t.keyCode) !== -1;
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
    function Cs(l) {
      return (
        (l = l.detail),
        typeof l == "object" && "data" in l ? l.data : null
      );
    }
    var Va = !1;
    function wv(l, t) {
      switch (l) {
        case "compositionend":
          return Cs(t);
        case "keypress":
          return t.which !== 32 ? null : ((Wo = !0), ko);
        case "textInput":
          return ((l = t.data), l === ko && Wo ? null : l);
        default:
          return null;
      }
    }
    function Qv(l, t) {
      if (Va)
        return l === "compositionend" || (!cf && Us(l, t))
          ? ((l = Os()), (lu = nf = Jt = null), (Va = !1), l)
          : null;
      switch (l) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return Ds && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var Zv = {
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
      week: !0,
    };
    function Fo(l) {
      var t = l && l.nodeName && l.nodeName.toLowerCase();
      return t === "input" ? !!Zv[l.type] : t === "textarea";
    }
    function Hs(l, t, a, e) {
      (La ? (te ? te.push(e) : (te = [e])) : (La = e),
        (t = Bu(t, "onChange")),
        0 < t.length &&
          ((a = new Zu("onChange", "change", null, a, e)),
          l.push({ event: a, listeners: t })));
    }
    var Qe = null,
      an = null;
    function Lv(l) {
      Md(l, 0);
    }
    function Vu(l) {
      var t = je(l);
      if (xs(t)) return l;
    }
    function $o(l, t) {
      if (l === "change") return t;
    }
    var Rs = !1;
    Ut &&
      (Ut
        ? ((wn = "oninput" in document),
          wn ||
            ((Ui = document.createElement("div")),
            Ui.setAttribute("oninput", "return;"),
            (wn = typeof Ui.oninput == "function")),
          (Xn = wn))
        : (Xn = !1),
      (Rs = Xn && (!document.documentMode || 9 < document.documentMode)));
    var Xn, wn, Ui;
    function Io() {
      Qe && (Qe.detachEvent("onpropertychange", Bs), (an = Qe = null));
    }
    function Bs(l) {
      if (l.propertyName === "value" && Vu(an)) {
        var t = [];
        (Hs(t, an, l, ef(l)), Ms(Lv, t));
      }
    }
    function Vv(l, t, a) {
      l === "focusin"
        ? (Io(), (Qe = t), (an = a), Qe.attachEvent("onpropertychange", Bs))
        : l === "focusout" && Io();
    }
    function Kv(l) {
      if (l === "selectionchange" || l === "keyup" || l === "keydown")
        return Vu(an);
    }
    function Jv(l, t) {
      if (l === "click") return Vu(t);
    }
    function kv(l, t) {
      if (l === "input" || l === "change") return Vu(t);
    }
    function Wv(l, t) {
      return (l === t && (l !== 0 || 1 / l === 1 / t)) || (l !== l && t !== t);
    }
    var Vl = typeof Object.is == "function" ? Object.is : Wv;
    function en(l, t) {
      if (Vl(l, t)) return !0;
      if (
        typeof l != "object" ||
        l === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var a = Object.keys(l),
        e = Object.keys(t);
      if (a.length !== e.length) return !1;
      for (e = 0; e < a.length; e++) {
        var n = a[e];
        if (!fc.call(t, n) || !Vl(l[n], t[n])) return !1;
      }
      return !0;
    }
    function Po(l) {
      for (; l && l.firstChild; ) l = l.firstChild;
      return l;
    }
    function lr(l, t) {
      var a = Po(l);
      l = 0;
      for (var e; a; ) {
        if (a.nodeType === 3) {
          if (((e = l + a.textContent.length), l <= t && e >= t))
            return { node: a, offset: t - l };
          l = e;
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
        a = Po(a);
      }
    }
    function Ys(l, t) {
      return l && t
        ? l === t
          ? !0
          : l && l.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Ys(l, t.parentNode)
              : "contains" in l
                ? l.contains(t)
                : l.compareDocumentPosition
                  ? !!(l.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function qs(l) {
      l =
        l != null &&
        l.ownerDocument != null &&
        l.ownerDocument.defaultView != null
          ? l.ownerDocument.defaultView
          : window;
      for (var t = yu(l.document); t instanceof l.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) l = t.contentWindow;
        else break;
        t = yu(l.document);
      }
      return t;
    }
    function ff(l) {
      var t = l && l.nodeName && l.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (l.type === "text" ||
            l.type === "search" ||
            l.type === "tel" ||
            l.type === "url" ||
            l.type === "password")) ||
          t === "textarea" ||
          l.contentEditable === "true")
      );
    }
    var Fv = Ut && "documentMode" in document && 11 >= document.documentMode,
      Ka = null,
      gc = null,
      Ze = null,
      hc = !1;
    function tr(l, t, a) {
      var e =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      hc ||
        Ka == null ||
        Ka !== yu(e) ||
        ((e = Ka),
        "selectionStart" in e && ff(e)
          ? (e = { start: e.selectionStart, end: e.selectionEnd })
          : ((e = (
              (e.ownerDocument && e.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (e = {
              anchorNode: e.anchorNode,
              anchorOffset: e.anchorOffset,
              focusNode: e.focusNode,
              focusOffset: e.focusOffset,
            })),
        (Ze && en(Ze, e)) ||
          ((Ze = e),
          (e = Bu(gc, "onSelect")),
          0 < e.length &&
            ((t = new Zu("onSelect", "select", null, t, a)),
            l.push({ event: t, listeners: e }),
            (t.target = Ka))));
    }
    function ma(l, t) {
      var a = {};
      return (
        (a[l.toLowerCase()] = t.toLowerCase()),
        (a["Webkit" + l] = "webkit" + t),
        (a["Moz" + l] = "moz" + t),
        a
      );
    }
    var Ja = {
        animationend: ma("Animation", "AnimationEnd"),
        animationiteration: ma("Animation", "AnimationIteration"),
        animationstart: ma("Animation", "AnimationStart"),
        transitionrun: ma("Transition", "TransitionRun"),
        transitionstart: ma("Transition", "TransitionStart"),
        transitioncancel: ma("Transition", "TransitionCancel"),
        transitionend: ma("Transition", "TransitionEnd"),
      },
      Ci = {},
      js = {};
    Ut &&
      ((js = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Ja.animationend.animation,
        delete Ja.animationiteration.animation,
        delete Ja.animationstart.animation),
      "TransitionEvent" in window || delete Ja.transitionend.transition);
    function Oa(l) {
      if (Ci[l]) return Ci[l];
      if (!Ja[l]) return l;
      var t = Ja[l],
        a;
      for (a in t) if (t.hasOwnProperty(a) && a in js) return (Ci[l] = t[a]);
      return l;
    }
    var Gs = Oa("animationend"),
      Xs = Oa("animationiteration"),
      ws = Oa("animationstart"),
      $v = Oa("transitionrun"),
      Iv = Oa("transitionstart"),
      Pv = Oa("transitioncancel"),
      Qs = Oa("transitionend"),
      Zs = new Map(),
      yc =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    yc.push("scrollEnd");
    function it(l, t) {
      (Zs.set(l, t), Na(t, [l]));
    }
    var pu =
        typeof reportError == "function"
          ? reportError
          : function (l) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof l == "object" &&
                    l !== null &&
                    typeof l.message == "string"
                      ? String(l.message)
                      : String(l),
                  error: l,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", l);
                return;
              }
              console.error(l);
            },
      kl = [],
      ka = 0,
      of = 0;
    function Ku() {
      for (var l = ka, t = (of = ka = 0); t < l; ) {
        var a = kl[t];
        kl[t++] = null;
        var e = kl[t];
        kl[t++] = null;
        var n = kl[t];
        kl[t++] = null;
        var u = kl[t];
        if (((kl[t++] = null), e !== null && n !== null)) {
          var i = e.pending;
          (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
            (e.pending = n));
        }
        u !== 0 && Ls(a, n, u);
      }
    }
    function Ju(l, t, a, e) {
      ((kl[ka++] = l),
        (kl[ka++] = t),
        (kl[ka++] = a),
        (kl[ka++] = e),
        (of |= e),
        (l.lanes |= e),
        (l = l.alternate),
        l !== null && (l.lanes |= e));
    }
    function rf(l, t, a, e) {
      return (Ju(l, t, a, e), bu(l));
    }
    function Da(l, t) {
      return (Ju(l, null, null, t), bu(l));
    }
    function Ls(l, t, a) {
      l.lanes |= a;
      var e = l.alternate;
      e !== null && (e.lanes |= a);
      for (var n = !1, u = l.return; u !== null; )
        ((u.childLanes |= a),
          (e = u.alternate),
          e !== null && (e.childLanes |= a),
          u.tag === 22 &&
            ((l = u.stateNode), l === null || l._visibility & 1 || (n = !0)),
          (l = u),
          (u = u.return));
      return l.tag === 3
        ? ((u = l.stateNode),
          n &&
            t !== null &&
            ((n = 31 - Zl(a)),
            (l = u.hiddenUpdates),
            (e = l[n]),
            e === null ? (l[n] = [t]) : e.push(t),
            (t.lane = a | 536870912)),
          u)
        : null;
    }
    function bu(l) {
      if (50 < Ie) throw ((Ie = 0), (jc = null), Error(p(185)));
      for (var t = l.return; t !== null; ) ((l = t), (t = l.return));
      return l.tag === 3 ? l.stateNode : null;
    }
    var Wa = {};
    function l1(l, t, a, e) {
      ((this.tag = l),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = e),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Gl(l, t, a, e) {
      return new l1(l, t, a, e);
    }
    function sf(l) {
      return ((l = l.prototype), !(!l || !l.isReactComponent));
    }
    function Mt(l, t) {
      var a = l.alternate;
      return (
        a === null
          ? ((a = Gl(l.tag, t, l.key, l.mode)),
            (a.elementType = l.elementType),
            (a.type = l.type),
            (a.stateNode = l.stateNode),
            (a.alternate = l),
            (l.alternate = a))
          : ((a.pendingProps = t),
            (a.type = l.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = l.flags & 65011712),
        (a.childLanes = l.childLanes),
        (a.lanes = l.lanes),
        (a.child = l.child),
        (a.memoizedProps = l.memoizedProps),
        (a.memoizedState = l.memoizedState),
        (a.updateQueue = l.updateQueue),
        (t = l.dependencies),
        (a.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (a.sibling = l.sibling),
        (a.index = l.index),
        (a.ref = l.ref),
        (a.refCleanup = l.refCleanup),
        a
      );
    }
    function Vs(l, t) {
      l.flags &= 65011714;
      var a = l.alternate;
      return (
        a === null
          ? ((l.childLanes = 0),
            (l.lanes = t),
            (l.child = null),
            (l.subtreeFlags = 0),
            (l.memoizedProps = null),
            (l.memoizedState = null),
            (l.updateQueue = null),
            (l.dependencies = null),
            (l.stateNode = null))
          : ((l.childLanes = a.childLanes),
            (l.lanes = a.lanes),
            (l.child = a.child),
            (l.subtreeFlags = 0),
            (l.deletions = null),
            (l.memoizedProps = a.memoizedProps),
            (l.memoizedState = a.memoizedState),
            (l.updateQueue = a.updateQueue),
            (l.type = a.type),
            (t = a.dependencies),
            (l.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        l
      );
    }
    function au(l, t, a, e, n, u) {
      var i = 0;
      if (((e = l), typeof l == "function")) sf(l) && (i = 1);
      else if (typeof l == "string")
        i = eg(l, a, mt.current)
          ? 26
          : l === "html" || l === "head" || l === "body"
            ? 27
            : 5;
      else
        l: switch (l) {
          case nc:
            return (
              (l = Gl(31, a, t, n)),
              (l.elementType = nc),
              (l.lanes = u),
              l
            );
          case wa:
            return pa(a.children, n, u, t);
          case rs:
            ((i = 8), (n |= 24));
            break;
          case tc:
            return (
              (l = Gl(12, a, t, n | 2)),
              (l.elementType = tc),
              (l.lanes = u),
              l
            );
          case ac:
            return (
              (l = Gl(13, a, t, n)),
              (l.elementType = ac),
              (l.lanes = u),
              l
            );
          case ec:
            return (
              (l = Gl(19, a, t, n)),
              (l.elementType = ec),
              (l.lanes = u),
              l
            );
          default:
            if (typeof l == "object" && l !== null)
              switch (l.$$typeof) {
                case Tt:
                  i = 10;
                  break l;
                case ss:
                  i = 9;
                  break l;
                case Fc:
                  i = 11;
                  break l;
                case $c:
                  i = 14;
                  break l;
                case Xt:
                  ((i = 16), (e = null));
                  break l;
              }
            ((i = 29),
              (a = Error(p(130, l === null ? "null" : typeof l, ""))),
              (e = null));
        }
      return (
        (t = Gl(i, a, t, n)),
        (t.elementType = l),
        (t.type = e),
        (t.lanes = u),
        t
      );
    }
    function pa(l, t, a, e) {
      return ((l = Gl(7, l, e, t)), (l.lanes = a), l);
    }
    function Hi(l, t, a) {
      return ((l = Gl(6, l, null, t)), (l.lanes = a), l);
    }
    function Ks(l) {
      var t = Gl(18, null, null, 0);
      return ((t.stateNode = l), t);
    }
    function Ri(l, t, a) {
      return (
        (t = Gl(4, l.children !== null ? l.children : [], l.key, t)),
        (t.lanes = a),
        (t.stateNode = {
          containerInfo: l.containerInfo,
          pendingChildren: null,
          implementation: l.implementation,
        }),
        t
      );
    }
    var ar = new WeakMap();
    function Pl(l, t) {
      if (typeof l == "object" && l !== null) {
        var a = ar.get(l);
        return a !== void 0
          ? a
          : ((t = { value: l, source: t, stack: qo(t) }), ar.set(l, t), t);
      }
      return { value: l, source: t, stack: qo(t) };
    }
    var Fa = [],
      $a = 0,
      Su = null,
      nn = 0,
      Fl = [],
      $l = 0,
      ia = null,
      ot = 1,
      rt = "";
    function xt(l, t) {
      ((Fa[$a++] = nn), (Fa[$a++] = Su), (Su = l), (nn = t));
    }
    function Js(l, t, a) {
      ((Fl[$l++] = ot), (Fl[$l++] = rt), (Fl[$l++] = ia), (ia = l));
      var e = ot;
      l = rt;
      var n = 32 - Zl(e) - 1;
      ((e &= ~(1 << n)), (a += 1));
      var u = 32 - Zl(t) + n;
      if (30 < u) {
        var i = n - (n % 5);
        ((u = (e & ((1 << i) - 1)).toString(32)),
          (e >>= i),
          (n -= i),
          (ot = (1 << (32 - Zl(t) + n)) | (a << n) | e),
          (rt = u + l));
      } else ((ot = (1 << u) | (a << n) | e), (rt = l));
    }
    function mf(l) {
      l.return !== null && (xt(l, 1), Js(l, 1, 0));
    }
    function df(l) {
      for (; l === Su; )
        ((Su = Fa[--$a]), (Fa[$a] = null), (nn = Fa[--$a]), (Fa[$a] = null));
      for (; l === ia; )
        ((ia = Fl[--$l]),
          (Fl[$l] = null),
          (rt = Fl[--$l]),
          (Fl[$l] = null),
          (ot = Fl[--$l]),
          (Fl[$l] = null));
    }
    function ks(l, t) {
      ((Fl[$l++] = ot),
        (Fl[$l++] = rt),
        (Fl[$l++] = ia),
        (ot = t.id),
        (rt = t.overflow),
        (ia = l));
    }
    var bl = null,
      $ = null,
      R = !1,
      It = null,
      lt = !1,
      pc = Error(p(519));
    function ca(l) {
      var t = Error(
        p(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (un(Pl(t, l)), pc);
    }
    function er(l) {
      var t = l.stateNode,
        a = l.type,
        e = l.memoizedProps;
      switch (((t[pl] = l), (t[Rl] = e), a)) {
        case "dialog":
          (M("cancel", t), M("close", t));
          break;
        case "iframe":
        case "object":
        case "embed":
          M("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < rn.length; a++) M(rn[a], t);
          break;
        case "source":
          M("error", t);
          break;
        case "img":
        case "image":
        case "link":
          (M("error", t), M("load", t));
          break;
        case "details":
          M("toggle", t);
          break;
        case "input":
          (M("invalid", t),
            Es(
              t,
              e.value,
              e.defaultValue,
              e.checked,
              e.defaultChecked,
              e.type,
              e.name,
              !0,
            ));
          break;
        case "select":
          M("invalid", t);
          break;
        case "textarea":
          (M("invalid", t), As(t, e.value, e.defaultValue, e.children));
      }
      ((a = e.children),
        (typeof a != "string" &&
          typeof a != "number" &&
          typeof a != "bigint") ||
        t.textContent === "" + a ||
        e.suppressHydrationWarning === !0 ||
        Dd(t.textContent, a)
          ? (e.popover != null && (M("beforetoggle", t), M("toggle", t)),
            e.onScroll != null && M("scroll", t),
            e.onScrollEnd != null && M("scrollend", t),
            e.onClick != null && (t.onclick = At),
            (t = !0))
          : (t = !1),
        t || ca(l, !0));
    }
    function nr(l) {
      for (bl = l.return; bl; )
        switch (bl.tag) {
          case 5:
          case 31:
          case 13:
            lt = !1;
            return;
          case 27:
          case 3:
            lt = !0;
            return;
          default:
            bl = bl.return;
        }
    }
    function qa(l) {
      if (l !== bl) return !1;
      if (!R) return (nr(l), (R = !0), !1);
      var t = l.tag,
        a;
      if (
        ((a = t !== 3 && t !== 27) &&
          ((a = t === 5) &&
            ((a = l.type),
            (a =
              !(a !== "form" && a !== "button") ||
              Zc(l.type, l.memoizedProps))),
          (a = !a)),
        a && $ && ca(l),
        nr(l),
        t === 13)
      ) {
        if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
          throw Error(p(317));
        $ = Kr(l);
      } else if (t === 31) {
        if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
          throw Error(p(317));
        $ = Kr(l);
      } else
        t === 27
          ? ((t = $), sa(l.type) ? ((l = Jc), (Jc = null), ($ = l)) : ($ = t))
          : ($ = bl ? at(l.stateNode.nextSibling) : null);
      return !0;
    }
    function za() {
      (($ = bl = null), (R = !1));
    }
    function Bi() {
      var l = It;
      return (
        l !== null &&
          (Cl === null ? (Cl = l) : Cl.push.apply(Cl, l), (It = null)),
        l
      );
    }
    function un(l) {
      It === null ? (It = [l]) : It.push(l);
    }
    var bc = dt(null),
      Ua = null,
      Nt = null;
    function Qt(l, t, a) {
      (k(bc, t._currentValue), (t._currentValue = a));
    }
    function Ot(l) {
      ((l._currentValue = bc.current), hl(bc));
    }
    function Sc(l, t, a) {
      for (; l !== null; ) {
        var e = l.alternate;
        if (
          ((l.childLanes & t) !== t
            ? ((l.childLanes |= t), e !== null && (e.childLanes |= t))
            : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t),
          l === a)
        )
          break;
        l = l.return;
      }
    }
    function _c(l, t, a, e) {
      var n = l.child;
      for (n !== null && (n.return = l); n !== null; ) {
        var u = n.dependencies;
        if (u !== null) {
          var i = n.child;
          u = u.firstContext;
          l: for (; u !== null; ) {
            var c = u;
            u = n;
            for (var f = 0; f < t.length; f++)
              if (c.context === t[f]) {
                ((u.lanes |= a),
                  (c = u.alternate),
                  c !== null && (c.lanes |= a),
                  Sc(u.return, a, l),
                  e || (i = null));
                break l;
              }
            u = c.next;
          }
        } else if (n.tag === 18) {
          if (((i = n.return), i === null)) throw Error(p(341));
          ((i.lanes |= a),
            (u = i.alternate),
            u !== null && (u.lanes |= a),
            Sc(i, a, l),
            (i = null));
        } else i = n.child;
        if (i !== null) i.return = n;
        else
          for (i = n; i !== null; ) {
            if (i === l) {
              i = null;
              break;
            }
            if (((n = i.sibling), n !== null)) {
              ((n.return = i.return), (i = n));
              break;
            }
            i = i.return;
          }
        n = i;
      }
    }
    function be(l, t, a, e) {
      l = null;
      for (var n = t, u = !1; n !== null; ) {
        if (!u) {
          if ((n.flags & 524288) !== 0) u = !0;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var i = n.alternate;
          if (i === null) throw Error(p(387));
          if (((i = i.memoizedProps), i !== null)) {
            var c = n.type;
            Vl(n.pendingProps.value, i.value) ||
              (l !== null ? l.push(c) : (l = [c]));
          }
        } else if (n === du.current) {
          if (((i = n.alternate), i === null)) throw Error(p(387));
          i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
            (l !== null ? l.push(mn) : (l = [mn]));
        }
        n = n.return;
      }
      (l !== null && _c(t, l, a, e), (t.flags |= 262144));
    }
    function _u(l) {
      for (l = l.firstContext; l !== null; ) {
        if (!Vl(l.context._currentValue, l.memoizedValue)) return !0;
        l = l.next;
      }
      return !1;
    }
    function xa(l) {
      ((Ua = l),
        (Nt = null),
        (l = l.dependencies),
        l !== null && (l.firstContext = null));
    }
    function Sl(l) {
      return Ws(Ua, l);
    }
    function Qn(l, t) {
      return (Ua === null && xa(l), Ws(l, t));
    }
    function Ws(l, t) {
      var a = t._currentValue;
      if (((t = { context: t, memoizedValue: a, next: null }), Nt === null)) {
        if (l === null) throw Error(p(308));
        ((Nt = t),
          (l.dependencies = { lanes: 0, firstContext: t }),
          (l.flags |= 524288));
      } else Nt = Nt.next = t;
      return a;
    }
    var t1 =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var l = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, e) {
                    l.push(e);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  l.forEach(function (a) {
                    return a();
                  }));
              };
            },
      a1 = dl.unstable_scheduleCallback,
      e1 = dl.unstable_NormalPriority,
      fl = {
        $$typeof: Tt,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function vf() {
      return { controller: new t1(), data: new Map(), refCount: 0 };
    }
    function _n(l) {
      (l.refCount--,
        l.refCount === 0 &&
          a1(e1, function () {
            l.controller.abort();
          }));
    }
    var Le = null,
      zc = 0,
      oe = 0,
      ae = null;
    function n1(l, t) {
      if (Le === null) {
        var a = (Le = []);
        ((zc = 0),
          (oe = Gf()),
          (ae = {
            status: "pending",
            value: void 0,
            then: function (e) {
              a.push(e);
            },
          }));
      }
      return (zc++, t.then(ur, ur), t);
    }
    function ur() {
      if (--zc === 0 && Le !== null) {
        ae !== null && (ae.status = "fulfilled");
        var l = Le;
        ((Le = null), (oe = 0), (ae = null));
        for (var t = 0; t < l.length; t++) (0, l[t])();
      }
    }
    function u1(l, t) {
      var a = [],
        e = {
          status: "pending",
          value: null,
          reason: null,
          then: function (n) {
            a.push(n);
          },
        };
      return (
        l.then(
          function () {
            ((e.status = "fulfilled"), (e.value = t));
            for (var n = 0; n < a.length; n++) (0, a[n])(t);
          },
          function (n) {
            for (e.status = "rejected", e.reason = n, n = 0; n < a.length; n++)
              (0, a[n])(void 0);
          },
        ),
        e
      );
    }
    var ir = x.S;
    x.S = function (l, t) {
      ((od = wl()),
        typeof t == "object" &&
          t !== null &&
          typeof t.then == "function" &&
          n1(l, t),
        ir !== null && ir(l, t));
    };
    var ba = dt(null);
    function gf() {
      var l = ba.current;
      return l !== null ? l : K.pooledCache;
    }
    function eu(l, t) {
      t === null ? k(ba, ba.current) : k(ba, t.pool);
    }
    function Fs() {
      var l = gf();
      return l === null ? null : { parent: fl._currentValue, pool: l };
    }
    var Se = Error(p(460)),
      hf = Error(p(474)),
      ku = Error(p(542)),
      zu = { then: function () {} };
    function cr(l) {
      return ((l = l.status), l === "fulfilled" || l === "rejected");
    }
    function $s(l, t, a) {
      switch (
        ((a = l[a]),
        a === void 0 ? l.push(t) : a !== t && (t.then(At, At), (t = a)),
        t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw ((l = t.reason), or(l), l);
        default:
          if (typeof t.status == "string") t.then(At, At);
          else {
            if (((l = K), l !== null && 100 < l.shellSuspendCounter))
              throw Error(p(482));
            ((l = t),
              (l.status = "pending"),
              l.then(
                function (e) {
                  if (t.status === "pending") {
                    var n = t;
                    ((n.status = "fulfilled"), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === "pending") {
                    var n = t;
                    ((n.status = "rejected"), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw ((l = t.reason), or(l), l);
          }
          throw ((Sa = t), Se);
      }
    }
    function ga(l) {
      try {
        var t = l._init;
        return t(l._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function"
          ? ((Sa = a), Se)
          : a;
      }
    }
    var Sa = null;
    function fr() {
      if (Sa === null) throw Error(p(459));
      var l = Sa;
      return ((Sa = null), l);
    }
    function or(l) {
      if (l === Se || l === ku) throw Error(p(483));
    }
    var ee = null,
      cn = 0;
    function Zn(l) {
      var t = cn;
      return ((cn += 1), ee === null && (ee = []), $s(ee, l, t));
    }
    function Ue(l, t) {
      ((t = t.props.ref), (l.ref = t !== void 0 ? t : null));
    }
    function Ln(l, t) {
      throw t.$$typeof === V0
        ? Error(p(525))
        : ((l = Object.prototype.toString.call(t)),
          Error(
            p(
              31,
              l === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : l,
            ),
          ));
    }
    function Is(l) {
      function t(r, o) {
        if (l) {
          var d = r.deletions;
          d === null ? ((r.deletions = [o]), (r.flags |= 16)) : d.push(o);
        }
      }
      function a(r, o) {
        if (!l) return null;
        for (; o !== null; ) (t(r, o), (o = o.sibling));
        return null;
      }
      function e(r) {
        for (var o = new Map(); r !== null; )
          (r.key !== null ? o.set(r.key, r) : o.set(r.index, r),
            (r = r.sibling));
        return o;
      }
      function n(r, o) {
        return ((r = Mt(r, o)), (r.index = 0), (r.sibling = null), r);
      }
      function u(r, o, d) {
        return (
          (r.index = d),
          l
            ? ((d = r.alternate),
              d !== null
                ? ((d = d.index), d < o ? ((r.flags |= 67108866), o) : d)
                : ((r.flags |= 67108866), o))
            : ((r.flags |= 1048576), o)
        );
      }
      function i(r) {
        return (l && r.alternate === null && (r.flags |= 67108866), r);
      }
      function c(r, o, d, y) {
        return o === null || o.tag !== 6
          ? ((o = Hi(d, r.mode, y)), (o.return = r), o)
          : ((o = n(o, d)), (o.return = r), o);
      }
      function f(r, o, d, y) {
        var _ = d.type;
        return _ === wa
          ? h(r, o, d.props.children, y, d.key)
          : o !== null &&
              (o.elementType === _ ||
                (typeof _ == "object" &&
                  _ !== null &&
                  _.$$typeof === Xt &&
                  ga(_) === o.type))
            ? ((o = n(o, d.props)), Ue(o, d), (o.return = r), o)
            : ((o = au(d.type, d.key, d.props, null, r.mode, y)),
              Ue(o, d),
              (o.return = r),
              o);
      }
      function s(r, o, d, y) {
        return o === null ||
          o.tag !== 4 ||
          o.stateNode.containerInfo !== d.containerInfo ||
          o.stateNode.implementation !== d.implementation
          ? ((o = Ri(d, r.mode, y)), (o.return = r), o)
          : ((o = n(o, d.children || [])), (o.return = r), o);
      }
      function h(r, o, d, y, _) {
        return o === null || o.tag !== 7
          ? ((o = pa(d, r.mode, y, _)), (o.return = r), o)
          : ((o = n(o, d)), (o.return = r), o);
      }
      function v(r, o, d) {
        if (
          (typeof o == "string" && o !== "") ||
          typeof o == "number" ||
          typeof o == "bigint"
        )
          return ((o = Hi("" + o, r.mode, d)), (o.return = r), o);
        if (typeof o == "object" && o !== null) {
          switch (o.$$typeof) {
            case Rn:
              return (
                (d = au(o.type, o.key, o.props, null, r.mode, d)),
                Ue(d, o),
                (d.return = r),
                d
              );
            case Ye:
              return ((o = Ri(o, r.mode, d)), (o.return = r), o);
            case Xt:
              return ((o = ga(o)), v(r, o, d));
          }
          if (qe(o) || Oe(o))
            return ((o = pa(o, r.mode, d, null)), (o.return = r), o);
          if (typeof o.then == "function") return v(r, Zn(o), d);
          if (o.$$typeof === Tt) return v(r, Qn(r, o), d);
          Ln(r, o);
        }
        return null;
      }
      function m(r, o, d, y) {
        var _ = o !== null ? o.key : null;
        if (
          (typeof d == "string" && d !== "") ||
          typeof d == "number" ||
          typeof d == "bigint"
        )
          return _ !== null ? null : c(r, o, "" + d, y);
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case Rn:
              return d.key === _ ? f(r, o, d, y) : null;
            case Ye:
              return d.key === _ ? s(r, o, d, y) : null;
            case Xt:
              return ((d = ga(d)), m(r, o, d, y));
          }
          if (qe(d) || Oe(d)) return _ !== null ? null : h(r, o, d, y, null);
          if (typeof d.then == "function") return m(r, o, Zn(d), y);
          if (d.$$typeof === Tt) return m(r, o, Qn(r, d), y);
          Ln(r, d);
        }
        return null;
      }
      function g(r, o, d, y, _) {
        if (
          (typeof y == "string" && y !== "") ||
          typeof y == "number" ||
          typeof y == "bigint"
        )
          return ((r = r.get(d) || null), c(o, r, "" + y, _));
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Rn:
              return (
                (r = r.get(y.key === null ? d : y.key) || null),
                f(o, r, y, _)
              );
            case Ye:
              return (
                (r = r.get(y.key === null ? d : y.key) || null),
                s(o, r, y, _)
              );
            case Xt:
              return ((y = ga(y)), g(r, o, d, y, _));
          }
          if (qe(y) || Oe(y))
            return ((r = r.get(d) || null), h(o, r, y, _, null));
          if (typeof y.then == "function") return g(r, o, d, Zn(y), _);
          if (y.$$typeof === Tt) return g(r, o, d, Qn(o, y), _);
          Ln(o, y);
        }
        return null;
      }
      function b(r, o, d, y) {
        for (
          var _ = null, B = null, S = o, N = (o = 0), C = null;
          S !== null && N < d.length;
          N++
        ) {
          S.index > N ? ((C = S), (S = null)) : (C = S.sibling);
          var Y = m(r, S, d[N], y);
          if (Y === null) {
            S === null && (S = C);
            break;
          }
          (l && S && Y.alternate === null && t(r, S),
            (o = u(Y, o, N)),
            B === null ? (_ = Y) : (B.sibling = Y),
            (B = Y),
            (S = C));
        }
        if (N === d.length) return (a(r, S), R && xt(r, N), _);
        if (S === null) {
          for (; N < d.length; N++)
            ((S = v(r, d[N], y)),
              S !== null &&
                ((o = u(S, o, N)),
                B === null ? (_ = S) : (B.sibling = S),
                (B = S)));
          return (R && xt(r, N), _);
        }
        for (S = e(S); N < d.length; N++)
          ((C = g(S, r, N, d[N], y)),
            C !== null &&
              (l &&
                C.alternate !== null &&
                S.delete(C.key === null ? N : C.key),
              (o = u(C, o, N)),
              B === null ? (_ = C) : (B.sibling = C),
              (B = C)));
        return (
          l &&
            S.forEach(function (qt) {
              return t(r, qt);
            }),
          R && xt(r, N),
          _
        );
      }
      function z(r, o, d, y) {
        if (d == null) throw Error(p(151));
        for (
          var _ = null, B = null, S = o, N = (o = 0), C = null, Y = d.next();
          S !== null && !Y.done;
          N++, Y = d.next()
        ) {
          S.index > N ? ((C = S), (S = null)) : (C = S.sibling);
          var qt = m(r, S, Y.value, y);
          if (qt === null) {
            S === null && (S = C);
            break;
          }
          (l && S && qt.alternate === null && t(r, S),
            (o = u(qt, o, N)),
            B === null ? (_ = qt) : (B.sibling = qt),
            (B = qt),
            (S = C));
        }
        if (Y.done) return (a(r, S), R && xt(r, N), _);
        if (S === null) {
          for (; !Y.done; N++, Y = d.next())
            ((Y = v(r, Y.value, y)),
              Y !== null &&
                ((o = u(Y, o, N)),
                B === null ? (_ = Y) : (B.sibling = Y),
                (B = Y)));
          return (R && xt(r, N), _);
        }
        for (S = e(S); !Y.done; N++, Y = d.next())
          ((Y = g(S, r, N, Y.value, y)),
            Y !== null &&
              (l &&
                Y.alternate !== null &&
                S.delete(Y.key === null ? N : Y.key),
              (o = u(Y, o, N)),
              B === null ? (_ = Y) : (B.sibling = Y),
              (B = Y)));
        return (
          l &&
            S.forEach(function (h0) {
              return t(r, h0);
            }),
          R && xt(r, N),
          _
        );
      }
      function Z(r, o, d, y) {
        if (
          (typeof d == "object" &&
            d !== null &&
            d.type === wa &&
            d.key === null &&
            (d = d.props.children),
          typeof d == "object" && d !== null)
        ) {
          switch (d.$$typeof) {
            case Rn:
              l: {
                for (var _ = d.key; o !== null; ) {
                  if (o.key === _) {
                    if (((_ = d.type), _ === wa)) {
                      if (o.tag === 7) {
                        (a(r, o.sibling),
                          (y = n(o, d.props.children)),
                          (y.return = r),
                          (r = y));
                        break l;
                      }
                    } else if (
                      o.elementType === _ ||
                      (typeof _ == "object" &&
                        _ !== null &&
                        _.$$typeof === Xt &&
                        ga(_) === o.type)
                    ) {
                      (a(r, o.sibling),
                        (y = n(o, d.props)),
                        Ue(y, d),
                        (y.return = r),
                        (r = y));
                      break l;
                    }
                    a(r, o);
                    break;
                  } else t(r, o);
                  o = o.sibling;
                }
                d.type === wa
                  ? ((y = pa(d.props.children, r.mode, y, d.key)),
                    (y.return = r),
                    (r = y))
                  : ((y = au(d.type, d.key, d.props, null, r.mode, y)),
                    Ue(y, d),
                    (y.return = r),
                    (r = y));
              }
              return i(r);
            case Ye:
              l: {
                for (_ = d.key; o !== null; ) {
                  if (o.key === _)
                    if (
                      o.tag === 4 &&
                      o.stateNode.containerInfo === d.containerInfo &&
                      o.stateNode.implementation === d.implementation
                    ) {
                      (a(r, o.sibling),
                        (y = n(o, d.children || [])),
                        (y.return = r),
                        (r = y));
                      break l;
                    } else {
                      a(r, o);
                      break;
                    }
                  else t(r, o);
                  o = o.sibling;
                }
                ((y = Ri(d, r.mode, y)), (y.return = r), (r = y));
              }
              return i(r);
            case Xt:
              return ((d = ga(d)), Z(r, o, d, y));
          }
          if (qe(d)) return b(r, o, d, y);
          if (Oe(d)) {
            if (((_ = Oe(d)), typeof _ != "function")) throw Error(p(150));
            return ((d = _.call(d)), z(r, o, d, y));
          }
          if (typeof d.then == "function") return Z(r, o, Zn(d), y);
          if (d.$$typeof === Tt) return Z(r, o, Qn(r, d), y);
          Ln(r, d);
        }
        return (typeof d == "string" && d !== "") ||
          typeof d == "number" ||
          typeof d == "bigint"
          ? ((d = "" + d),
            o !== null && o.tag === 6
              ? (a(r, o.sibling), (y = n(o, d)), (y.return = r), (r = y))
              : (a(r, o), (y = Hi(d, r.mode, y)), (y.return = r), (r = y)),
            i(r))
          : a(r, o);
      }
      return function (r, o, d, y) {
        try {
          cn = 0;
          var _ = Z(r, o, d, y);
          return ((ee = null), _);
        } catch (S) {
          if (S === Se || S === ku) throw S;
          var B = Gl(29, S, null, r.mode);
          return ((B.lanes = y), (B.return = r), B);
        }
      };
    }
    var Ea = Is(!0),
      Ps = Is(!1),
      wt = !1;
    function yf(l) {
      l.updateQueue = {
        baseState: l.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function xc(l, t) {
      ((l = l.updateQueue),
        t.updateQueue === l &&
          (t.updateQueue = {
            baseState: l.baseState,
            firstBaseUpdate: l.firstBaseUpdate,
            lastBaseUpdate: l.lastBaseUpdate,
            shared: l.shared,
            callbacks: null,
          }));
    }
    function Pt(l) {
      return { lane: l, tag: 0, payload: null, callback: null, next: null };
    }
    function la(l, t, a) {
      var e = l.updateQueue;
      if (e === null) return null;
      if (((e = e.shared), (q & 2) !== 0)) {
        var n = e.pending;
        return (
          n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
          (e.pending = t),
          (t = bu(l)),
          Ls(l, null, a),
          t
        );
      }
      return (Ju(l, e, t, a), bu(l));
    }
    function Ve(l, t, a) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (a & 4194048) !== 0))
      ) {
        var e = t.lanes;
        ((e &= l.pendingLanes), (a |= e), (t.lanes = a), ys(l, a));
      }
    }
    function Yi(l, t) {
      var a = l.updateQueue,
        e = l.alternate;
      if (e !== null && ((e = e.updateQueue), a === e)) {
        var n = null,
          u = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var i = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            (u === null ? (n = u = i) : (u = u.next = i), (a = a.next));
          } while (a !== null);
          u === null ? (n = u = t) : (u = u.next = t);
        } else n = u = t;
        ((a = {
          baseState: e.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: u,
          shared: e.shared,
          callbacks: e.callbacks,
        }),
          (l.updateQueue = a));
        return;
      }
      ((l = a.lastBaseUpdate),
        l === null ? (a.firstBaseUpdate = t) : (l.next = t),
        (a.lastBaseUpdate = t));
    }
    var Ec = !1;
    function Ke() {
      if (Ec) {
        var l = ae;
        if (l !== null) throw l;
      }
    }
    function Je(l, t, a, e) {
      Ec = !1;
      var n = l.updateQueue;
      wt = !1;
      var u = n.firstBaseUpdate,
        i = n.lastBaseUpdate,
        c = n.shared.pending;
      if (c !== null) {
        n.shared.pending = null;
        var f = c,
          s = f.next;
        ((f.next = null), i === null ? (u = s) : (i.next = s), (i = f));
        var h = l.alternate;
        h !== null &&
          ((h = h.updateQueue),
          (c = h.lastBaseUpdate),
          c !== i &&
            (c === null ? (h.firstBaseUpdate = s) : (c.next = s),
            (h.lastBaseUpdate = f)));
      }
      if (u !== null) {
        var v = n.baseState;
        ((i = 0), (h = s = f = null), (c = u));
        do {
          var m = c.lane & -536870913,
            g = m !== c.lane;
          if (g ? (H & m) === m : (e & m) === m) {
            (m !== 0 && m === oe && (Ec = !0),
              h !== null &&
                (h = h.next =
                  {
                    lane: 0,
                    tag: c.tag,
                    payload: c.payload,
                    callback: null,
                    next: null,
                  }));
            l: {
              var b = l,
                z = c;
              m = t;
              var Z = a;
              switch (z.tag) {
                case 1:
                  if (((b = z.payload), typeof b == "function")) {
                    v = b.call(Z, v, m);
                    break l;
                  }
                  v = b;
                  break l;
                case 3:
                  b.flags = (b.flags & -65537) | 128;
                case 0:
                  if (
                    ((b = z.payload),
                    (m = typeof b == "function" ? b.call(Z, v, m) : b),
                    m == null)
                  )
                    break l;
                  v = I({}, v, m);
                  break l;
                case 2:
                  wt = !0;
              }
            }
            ((m = c.callback),
              m !== null &&
                ((l.flags |= 64),
                g && (l.flags |= 8192),
                (g = n.callbacks),
                g === null ? (n.callbacks = [m]) : g.push(m)));
          } else
            ((g = {
              lane: m,
              tag: c.tag,
              payload: c.payload,
              callback: c.callback,
              next: null,
            }),
              h === null ? ((s = h = g), (f = v)) : (h = h.next = g),
              (i |= m));
          if (((c = c.next), c === null)) {
            if (((c = n.shared.pending), c === null)) break;
            ((g = c),
              (c = g.next),
              (g.next = null),
              (n.lastBaseUpdate = g),
              (n.shared.pending = null));
          }
        } while (!0);
        (h === null && (f = v),
          (n.baseState = f),
          (n.firstBaseUpdate = s),
          (n.lastBaseUpdate = h),
          u === null && (n.shared.lanes = 0),
          (oa |= i),
          (l.lanes = i),
          (l.memoizedState = v));
      }
    }
    function lm(l, t) {
      if (typeof l != "function") throw Error(p(191, l));
      l.call(t);
    }
    function tm(l, t) {
      var a = l.callbacks;
      if (a !== null)
        for (l.callbacks = null, l = 0; l < a.length; l++) lm(a[l], t);
    }
    var re = dt(null),
      xu = dt(0);
    function rr(l, t) {
      ((l = Bt), k(xu, l), k(re, t), (Bt = l | t.baseLanes));
    }
    function Tc() {
      (k(xu, Bt), k(re, re.current));
    }
    function pf() {
      ((Bt = xu.current), hl(re), hl(xu));
    }
    var Kl = dt(null),
      tt = null;
    function Zt(l) {
      var t = l.alternate;
      (k(nl, nl.current & 1),
        k(Kl, l),
        tt === null &&
          (t === null || re.current !== null || t.memoizedState !== null) &&
          (tt = l));
    }
    function Ac(l) {
      (k(nl, nl.current), k(Kl, l), tt === null && (tt = l));
    }
    function am(l) {
      l.tag === 22
        ? (k(nl, nl.current), k(Kl, l), tt === null && (tt = l))
        : Lt(l);
    }
    function Lt() {
      (k(nl, nl.current), k(Kl, Kl.current));
    }
    function jl(l) {
      (hl(Kl), tt === l && (tt = null), hl(nl));
    }
    var nl = dt(0);
    function Eu(l) {
      for (var t = l; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || Vc(a) || Kc(a)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === "forwards" ||
            t.memoizedProps.revealOrder === "backwards" ||
            t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            t.memoizedProps.revealOrder === "together")
        ) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Ct = 0,
      A = null,
      V = null,
      il = null,
      Tu = !1,
      ne = !1,
      Ta = !1,
      Au = 0,
      fn = 0,
      ue = null,
      i1 = 0;
    function al() {
      throw Error(p(321));
    }
    function bf(l, t) {
      if (t === null) return !1;
      for (var a = 0; a < t.length && a < l.length; a++)
        if (!Vl(l[a], t[a])) return !1;
      return !0;
    }
    function Sf(l, t, a, e, n, u) {
      return (
        (Ct = u),
        (A = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (x.H = l === null || l.memoizedState === null ? Hm : Uf),
        (Ta = !1),
        (u = a(e, n)),
        (Ta = !1),
        ne && (u = nm(t, a, e, n)),
        em(l),
        u
      );
    }
    function em(l) {
      x.H = on;
      var t = V !== null && V.next !== null;
      if (((Ct = 0), (il = V = A = null), (Tu = !1), (fn = 0), (ue = null), t))
        throw Error(p(300));
      l === null ||
        ol ||
        ((l = l.dependencies), l !== null && _u(l) && (ol = !0));
    }
    function nm(l, t, a, e) {
      A = l;
      var n = 0;
      do {
        if ((ne && (ue = null), (fn = 0), (ne = !1), 25 <= n))
          throw Error(p(301));
        if (((n += 1), (il = V = null), l.updateQueue != null)) {
          var u = l.updateQueue;
          ((u.lastEffect = null),
            (u.events = null),
            (u.stores = null),
            u.memoCache != null && (u.memoCache.index = 0));
        }
        ((x.H = Rm), (u = t(a, e)));
      } while (ne);
      return u;
    }
    function c1() {
      var l = x.H,
        t = l.useState()[0];
      return (
        (t = typeof t.then == "function" ? zn(t) : t),
        (l = l.useState()[0]),
        (V !== null ? V.memoizedState : null) !== l && (A.flags |= 1024),
        t
      );
    }
    function _f() {
      var l = Au !== 0;
      return ((Au = 0), l);
    }
    function zf(l, t, a) {
      ((t.updateQueue = l.updateQueue), (t.flags &= -2053), (l.lanes &= ~a));
    }
    function xf(l) {
      if (Tu) {
        for (l = l.memoizedState; l !== null; ) {
          var t = l.queue;
          (t !== null && (t.pending = null), (l = l.next));
        }
        Tu = !1;
      }
      ((Ct = 0), (il = V = A = null), (ne = !1), (fn = Au = 0), (ue = null));
    }
    function Al() {
      var l = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        il === null ? (A.memoizedState = il = l) : (il = il.next = l),
        il
      );
    }
    function ul() {
      if (V === null) {
        var l = A.alternate;
        l = l !== null ? l.memoizedState : null;
      } else l = V.next;
      var t = il === null ? A.memoizedState : il.next;
      if (t !== null) ((il = t), (V = l));
      else {
        if (l === null)
          throw A.alternate === null ? Error(p(467)) : Error(p(310));
        ((V = l),
          (l = {
            memoizedState: V.memoizedState,
            baseState: V.baseState,
            baseQueue: V.baseQueue,
            queue: V.queue,
            next: null,
          }),
          il === null ? (A.memoizedState = il = l) : (il = il.next = l));
      }
      return il;
    }
    function Wu() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function zn(l) {
      var t = fn;
      return (
        (fn += 1),
        ue === null && (ue = []),
        (l = $s(ue, l, t)),
        (t = A),
        (il === null ? t.memoizedState : il.next) === null &&
          ((t = t.alternate),
          (x.H = t === null || t.memoizedState === null ? Hm : Uf)),
        l
      );
    }
    function Fu(l) {
      if (l !== null && typeof l == "object") {
        if (typeof l.then == "function") return zn(l);
        if (l.$$typeof === Tt) return Sl(l);
      }
      throw Error(p(438, String(l)));
    }
    function Ef(l) {
      var t = null,
        a = A.updateQueue;
      if ((a !== null && (t = a.memoCache), t == null)) {
        var e = A.alternate;
        e !== null &&
          ((e = e.updateQueue),
          e !== null &&
            ((e = e.memoCache),
            e != null &&
              (t = {
                data: e.data.map(function (n) {
                  return n.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t == null && (t = { data: [], index: 0 }),
        a === null && ((a = Wu()), (A.updateQueue = a)),
        (a.memoCache = t),
        (a = t.data[t.index]),
        a === void 0)
      )
        for (a = t.data[t.index] = Array(l), e = 0; e < l; e++) a[e] = K0;
      return (t.index++, a);
    }
    function Ht(l, t) {
      return typeof t == "function" ? t(l) : t;
    }
    function nu(l) {
      var t = ul();
      return Tf(t, V, l);
    }
    function Tf(l, t, a) {
      var e = l.queue;
      if (e === null) throw Error(p(311));
      e.lastRenderedReducer = a;
      var n = l.baseQueue,
        u = e.pending;
      if (u !== null) {
        if (n !== null) {
          var i = n.next;
          ((n.next = u.next), (u.next = i));
        }
        ((t.baseQueue = n = u), (e.pending = null));
      }
      if (((u = l.baseState), n === null)) l.memoizedState = u;
      else {
        t = n.next;
        var c = (i = null),
          f = null,
          s = t,
          h = !1;
        do {
          var v = s.lane & -536870913;
          if (v !== s.lane ? (H & v) === v : (Ct & v) === v) {
            var m = s.revertLane;
            if (m === 0)
              (f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: s.action,
                    hasEagerState: s.hasEagerState,
                    eagerState: s.eagerState,
                    next: null,
                  }),
                v === oe && (h = !0));
            else if ((Ct & m) === m) {
              ((s = s.next), m === oe && (h = !0));
              continue;
            } else
              ((v = {
                lane: 0,
                revertLane: s.revertLane,
                gesture: null,
                action: s.action,
                hasEagerState: s.hasEagerState,
                eagerState: s.eagerState,
                next: null,
              }),
                f === null ? ((c = f = v), (i = u)) : (f = f.next = v),
                (A.lanes |= m),
                (oa |= m));
            ((v = s.action),
              Ta && a(u, v),
              (u = s.hasEagerState ? s.eagerState : a(u, v)));
          } else
            ((m = {
              lane: v,
              revertLane: s.revertLane,
              gesture: s.gesture,
              action: s.action,
              hasEagerState: s.hasEagerState,
              eagerState: s.eagerState,
              next: null,
            }),
              f === null ? ((c = f = m), (i = u)) : (f = f.next = m),
              (A.lanes |= v),
              (oa |= v));
          s = s.next;
        } while (s !== null && s !== t);
        if (
          (f === null ? (i = u) : (f.next = c),
          !Vl(u, l.memoizedState) && ((ol = !0), h && ((a = ae), a !== null)))
        )
          throw a;
        ((l.memoizedState = u),
          (l.baseState = i),
          (l.baseQueue = f),
          (e.lastRenderedState = u));
      }
      return (n === null && (e.lanes = 0), [l.memoizedState, e.dispatch]);
    }
    function qi(l) {
      var t = ul(),
        a = t.queue;
      if (a === null) throw Error(p(311));
      a.lastRenderedReducer = l;
      var e = a.dispatch,
        n = a.pending,
        u = t.memoizedState;
      if (n !== null) {
        a.pending = null;
        var i = (n = n.next);
        do ((u = l(u, i.action)), (i = i.next));
        while (i !== n);
        (Vl(u, t.memoizedState) || (ol = !0),
          (t.memoizedState = u),
          t.baseQueue === null && (t.baseState = u),
          (a.lastRenderedState = u));
      }
      return [u, e];
    }
    function um(l, t, a) {
      var e = A,
        n = ul(),
        u = R;
      if (u) {
        if (a === void 0) throw Error(p(407));
        a = a();
      } else a = t();
      var i = !Vl((V || n).memoizedState, a);
      if (
        (i && ((n.memoizedState = a), (ol = !0)),
        (n = n.queue),
        Af(fm.bind(null, e, n, l), [l]),
        n.getSnapshot !== t || i || (il !== null && il.memoizedState.tag & 1))
      ) {
        if (
          ((e.flags |= 2048),
          se(9, { destroy: void 0 }, cm.bind(null, e, n, a, t), null),
          K === null)
        )
          throw Error(p(349));
        u || (Ct & 127) !== 0 || im(e, t, a);
      }
      return a;
    }
    function im(l, t, a) {
      ((l.flags |= 16384),
        (l = { getSnapshot: t, value: a }),
        (t = A.updateQueue),
        t === null
          ? ((t = Wu()), (A.updateQueue = t), (t.stores = [l]))
          : ((a = t.stores), a === null ? (t.stores = [l]) : a.push(l)));
    }
    function cm(l, t, a, e) {
      ((t.value = a), (t.getSnapshot = e), om(t) && rm(l));
    }
    function fm(l, t, a) {
      return a(function () {
        om(t) && rm(l);
      });
    }
    function om(l) {
      var t = l.getSnapshot;
      l = l.value;
      try {
        var a = t();
        return !Vl(l, a);
      } catch {
        return !0;
      }
    }
    function rm(l) {
      var t = Da(l, 2);
      t !== null && Hl(t, l, 2);
    }
    function Nc(l) {
      var t = Al();
      if (typeof l == "function") {
        var a = l;
        if (((l = a()), Ta)) {
          Kt(!0);
          try {
            a();
          } finally {
            Kt(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = l),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ht,
          lastRenderedState: l,
        }),
        t
      );
    }
    function sm(l, t, a, e) {
      return ((l.baseState = a), Tf(l, V, typeof e == "function" ? e : Ht));
    }
    function f1(l, t, a, e, n) {
      if (Iu(l)) throw Error(p(485));
      if (((l = t.action), l !== null)) {
        var u = {
          payload: n,
          action: l,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (i) {
            u.listeners.push(i);
          },
        };
        (x.T !== null ? a(!0) : (u.isTransition = !1),
          e(u),
          (a = t.pending),
          a === null
            ? ((u.next = t.pending = u), mm(t, u))
            : ((u.next = a.next), (t.pending = a.next = u)));
      }
    }
    function mm(l, t) {
      var a = t.action,
        e = t.payload,
        n = l.state;
      if (t.isTransition) {
        var u = x.T,
          i = {};
        x.T = i;
        try {
          var c = a(n, e),
            f = x.S;
          (f !== null && f(i, c), sr(l, t, c));
        } catch (s) {
          Mc(l, t, s);
        } finally {
          (u !== null && i.types !== null && (u.types = i.types), (x.T = u));
        }
      } else
        try {
          ((u = a(n, e)), sr(l, t, u));
        } catch (s) {
          Mc(l, t, s);
        }
    }
    function sr(l, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function"
        ? a.then(
            function (e) {
              mr(l, t, e);
            },
            function (e) {
              return Mc(l, t, e);
            },
          )
        : mr(l, t, a);
    }
    function mr(l, t, a) {
      ((t.status = "fulfilled"),
        (t.value = a),
        dm(t),
        (l.state = a),
        (t = l.pending),
        t !== null &&
          ((a = t.next),
          a === t
            ? (l.pending = null)
            : ((a = a.next), (t.next = a), mm(l, a))));
    }
    function Mc(l, t, a) {
      var e = l.pending;
      if (((l.pending = null), e !== null)) {
        e = e.next;
        do ((t.status = "rejected"), (t.reason = a), dm(t), (t = t.next));
        while (t !== e);
      }
      l.action = null;
    }
    function dm(l) {
      l = l.listeners;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
    function vm(l, t) {
      return t;
    }
    function dr(l, t) {
      if (R) {
        var a = K.formState;
        if (a !== null) {
          l: {
            var e = A;
            if (R) {
              if ($) {
                t: {
                  for (var n = $, u = lt; n.nodeType !== 8; ) {
                    if (!u) {
                      n = null;
                      break t;
                    }
                    if (((n = at(n.nextSibling)), n === null)) {
                      n = null;
                      break t;
                    }
                  }
                  ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
                }
                if (n) {
                  (($ = at(n.nextSibling)), (e = n.data === "F!"));
                  break l;
                }
              }
              ca(e);
            }
            e = !1;
          }
          e && (t = a[0]);
        }
      }
      return (
        (a = Al()),
        (a.memoizedState = a.baseState = t),
        (e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: vm,
          lastRenderedState: t,
        }),
        (a.queue = e),
        (a = Dm.bind(null, A, e)),
        (e.dispatch = a),
        (e = Nc(!1)),
        (u = Df.bind(null, A, !1, e.queue)),
        (e = Al()),
        (n = { state: t, dispatch: null, action: l, pending: null }),
        (e.queue = n),
        (a = f1.bind(null, A, n, u, a)),
        (n.dispatch = a),
        (e.memoizedState = l),
        [t, a, !1]
      );
    }
    function vr(l) {
      var t = ul();
      return gm(t, V, l);
    }
    function gm(l, t, a) {
      if (
        ((t = Tf(l, t, vm)[0]),
        (l = nu(Ht)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
      )
        try {
          var e = zn(t);
        } catch (i) {
          throw i === Se ? ku : i;
        }
      else e = t;
      t = ul();
      var n = t.queue,
        u = n.dispatch;
      return (
        a !== t.memoizedState &&
          ((A.flags |= 2048),
          se(9, { destroy: void 0 }, o1.bind(null, n, a), null)),
        [e, u, l]
      );
    }
    function o1(l, t) {
      l.action = t;
    }
    function gr(l) {
      var t = ul(),
        a = V;
      if (a !== null) return gm(t, a, l);
      (ul(), (t = t.memoizedState), (a = ul()));
      var e = a.queue.dispatch;
      return ((a.memoizedState = l), [t, e, !1]);
    }
    function se(l, t, a, e) {
      return (
        (l = { tag: l, create: a, deps: e, inst: t, next: null }),
        (t = A.updateQueue),
        t === null && ((t = Wu()), (A.updateQueue = t)),
        (a = t.lastEffect),
        a === null
          ? (t.lastEffect = l.next = l)
          : ((e = a.next), (a.next = l), (l.next = e), (t.lastEffect = l)),
        l
      );
    }
    function hm() {
      return ul().memoizedState;
    }
    function uu(l, t, a, e) {
      var n = Al();
      ((A.flags |= l),
        (n.memoizedState = se(
          1 | t,
          { destroy: void 0 },
          a,
          e === void 0 ? null : e,
        )));
    }
    function $u(l, t, a, e) {
      var n = ul();
      e = e === void 0 ? null : e;
      var u = n.memoizedState.inst;
      V !== null && e !== null && bf(e, V.memoizedState.deps)
        ? (n.memoizedState = se(t, u, a, e))
        : ((A.flags |= l), (n.memoizedState = se(1 | t, u, a, e)));
    }
    function hr(l, t) {
      uu(8390656, 8, l, t);
    }
    function Af(l, t) {
      $u(2048, 8, l, t);
    }
    function r1(l) {
      A.flags |= 4;
      var t = A.updateQueue;
      if (t === null) ((t = Wu()), (A.updateQueue = t), (t.events = [l]));
      else {
        var a = t.events;
        a === null ? (t.events = [l]) : a.push(l);
      }
    }
    function ym(l) {
      var t = ul().memoizedState;
      return (
        r1({ ref: t, nextImpl: l }),
        function () {
          if ((q & 2) !== 0) throw Error(p(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function pm(l, t) {
      return $u(4, 2, l, t);
    }
    function bm(l, t) {
      return $u(4, 4, l, t);
    }
    function Sm(l, t) {
      if (typeof t == "function") {
        l = l();
        var a = t(l);
        return function () {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return (
          (l = l()),
          (t.current = l),
          function () {
            t.current = null;
          }
        );
    }
    function _m(l, t, a) {
      ((a = a != null ? a.concat([l]) : null),
        $u(4, 4, Sm.bind(null, t, l), a));
    }
    function Nf() {}
    function zm(l, t) {
      var a = ul();
      t = t === void 0 ? null : t;
      var e = a.memoizedState;
      return t !== null && bf(t, e[1]) ? e[0] : ((a.memoizedState = [l, t]), l);
    }
    function xm(l, t) {
      var a = ul();
      t = t === void 0 ? null : t;
      var e = a.memoizedState;
      if (t !== null && bf(t, e[1])) return e[0];
      if (((e = l()), Ta)) {
        Kt(!0);
        try {
          l();
        } finally {
          Kt(!1);
        }
      }
      return ((a.memoizedState = [e, t]), e);
    }
    function Mf(l, t, a) {
      return a === void 0 || ((Ct & 1073741824) !== 0 && (H & 261930) === 0)
        ? (l.memoizedState = t)
        : ((l.memoizedState = a), (l = sd()), (A.lanes |= l), (oa |= l), a);
    }
    function Em(l, t, a, e) {
      return Vl(a, t)
        ? a
        : re.current !== null
          ? ((l = Mf(l, a, e)), Vl(l, t) || (ol = !0), l)
          : (Ct & 42) === 0 || ((Ct & 1073741824) !== 0 && (H & 261930) === 0)
            ? ((ol = !0), (l.memoizedState = a))
            : ((l = sd()), (A.lanes |= l), (oa |= l), t);
    }
    function Tm(l, t, a, e, n) {
      var u = j.p;
      j.p = u !== 0 && 8 > u ? u : 8;
      var i = x.T,
        c = {};
      ((x.T = c), Df(l, !1, t, a));
      try {
        var f = n(),
          s = x.S;
        if (
          (s !== null && s(c, f),
          f !== null && typeof f == "object" && typeof f.then == "function")
        ) {
          var h = u1(f, e);
          ke(l, t, h, Ll(l));
        } else ke(l, t, e, Ll(l));
      } catch (v) {
        ke(l, t, { then: function () {}, status: "rejected", reason: v }, Ll());
      } finally {
        ((j.p = u),
          i !== null && c.types !== null && (i.types = c.types),
          (x.T = i));
      }
    }
    function s1() {}
    function Oc(l, t, a, e) {
      if (l.tag !== 5) throw Error(p(476));
      var n = Am(l).queue;
      Tm(
        l,
        n,
        t,
        ya,
        a === null
          ? s1
          : function () {
              return (Nm(l), a(e));
            },
      );
    }
    function Am(l) {
      var t = l.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ya,
        baseState: ya,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ht,
          lastRenderedState: ya,
        },
        next: null,
      };
      var a = {};
      return (
        (t.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ht,
            lastRenderedState: a,
          },
          next: null,
        }),
        (l.memoizedState = t),
        (l = l.alternate),
        l !== null && (l.memoizedState = t),
        t
      );
    }
    function Nm(l) {
      var t = Am(l);
      (t.next === null && (t = l.alternate.memoizedState),
        ke(l, t.next.queue, {}, Ll()));
    }
    function Of() {
      return Sl(mn);
    }
    function Mm() {
      return ul().memoizedState;
    }
    function Om() {
      return ul().memoizedState;
    }
    function m1(l) {
      for (var t = l.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var a = Ll();
            l = Pt(a);
            var e = la(t, l, a);
            (e !== null && (Hl(e, t, a), Ve(e, t, a)),
              (t = { cache: vf() }),
              (l.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function d1(l, t, a) {
      var e = Ll();
      ((a = {
        lane: e,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Iu(l)
          ? Um(t, a)
          : ((a = rf(l, t, a, e)), a !== null && (Hl(a, l, e), Cm(a, t, e))));
    }
    function Dm(l, t, a) {
      var e = Ll();
      ke(l, t, a, e);
    }
    function ke(l, t, a, e) {
      var n = {
        lane: e,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Iu(l)) Um(t, n);
      else {
        var u = l.alternate;
        if (
          l.lanes === 0 &&
          (u === null || u.lanes === 0) &&
          ((u = t.lastRenderedReducer), u !== null)
        )
          try {
            var i = t.lastRenderedState,
              c = u(i, a);
            if (((n.hasEagerState = !0), (n.eagerState = c), Vl(c, i)))
              return (Ju(l, t, n, 0), K === null && Ku(), !1);
          } catch {}
        if (((a = rf(l, t, n, e)), a !== null))
          return (Hl(a, l, e), Cm(a, t, e), !0);
      }
      return !1;
    }
    function Df(l, t, a, e) {
      if (
        ((e = {
          lane: 2,
          revertLane: Gf(),
          gesture: null,
          action: e,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Iu(l))
      ) {
        if (t) throw Error(p(479));
      } else ((t = rf(l, a, e, 2)), t !== null && Hl(t, l, 2));
    }
    function Iu(l) {
      var t = l.alternate;
      return l === A || (t !== null && t === A);
    }
    function Um(l, t) {
      ne = Tu = !0;
      var a = l.pending;
      (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (l.pending = t));
    }
    function Cm(l, t, a) {
      if ((a & 4194048) !== 0) {
        var e = t.lanes;
        ((e &= l.pendingLanes), (a |= e), (t.lanes = a), ys(l, a));
      }
    }
    var on = {
      readContext: Sl,
      use: Fu,
      useCallback: al,
      useContext: al,
      useEffect: al,
      useImperativeHandle: al,
      useLayoutEffect: al,
      useInsertionEffect: al,
      useMemo: al,
      useReducer: al,
      useRef: al,
      useState: al,
      useDebugValue: al,
      useDeferredValue: al,
      useTransition: al,
      useSyncExternalStore: al,
      useId: al,
      useHostTransitionStatus: al,
      useFormState: al,
      useActionState: al,
      useOptimistic: al,
      useMemoCache: al,
      useCacheRefresh: al,
    };
    on.useEffectEvent = al;
    var Hm = {
        readContext: Sl,
        use: Fu,
        useCallback: function (l, t) {
          return ((Al().memoizedState = [l, t === void 0 ? null : t]), l);
        },
        useContext: Sl,
        useEffect: hr,
        useImperativeHandle: function (l, t, a) {
          ((a = a != null ? a.concat([l]) : null),
            uu(4194308, 4, Sm.bind(null, t, l), a));
        },
        useLayoutEffect: function (l, t) {
          return uu(4194308, 4, l, t);
        },
        useInsertionEffect: function (l, t) {
          uu(4, 2, l, t);
        },
        useMemo: function (l, t) {
          var a = Al();
          t = t === void 0 ? null : t;
          var e = l();
          if (Ta) {
            Kt(!0);
            try {
              l();
            } finally {
              Kt(!1);
            }
          }
          return ((a.memoizedState = [e, t]), e);
        },
        useReducer: function (l, t, a) {
          var e = Al();
          if (a !== void 0) {
            var n = a(t);
            if (Ta) {
              Kt(!0);
              try {
                a(t);
              } finally {
                Kt(!1);
              }
            }
          } else n = t;
          return (
            (e.memoizedState = e.baseState = n),
            (l = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: l,
              lastRenderedState: n,
            }),
            (e.queue = l),
            (l = l.dispatch = d1.bind(null, A, l)),
            [e.memoizedState, l]
          );
        },
        useRef: function (l) {
          var t = Al();
          return ((l = { current: l }), (t.memoizedState = l));
        },
        useState: function (l) {
          l = Nc(l);
          var t = l.queue,
            a = Dm.bind(null, A, t);
          return ((t.dispatch = a), [l.memoizedState, a]);
        },
        useDebugValue: Nf,
        useDeferredValue: function (l, t) {
          var a = Al();
          return Mf(a, l, t);
        },
        useTransition: function () {
          var l = Nc(!1);
          return (
            (l = Tm.bind(null, A, l.queue, !0, !1)),
            (Al().memoizedState = l),
            [!1, l]
          );
        },
        useSyncExternalStore: function (l, t, a) {
          var e = A,
            n = Al();
          if (R) {
            if (a === void 0) throw Error(p(407));
            a = a();
          } else {
            if (((a = t()), K === null)) throw Error(p(349));
            (H & 127) !== 0 || im(e, t, a);
          }
          n.memoizedState = a;
          var u = { value: a, getSnapshot: t };
          return (
            (n.queue = u),
            hr(fm.bind(null, e, u, l), [l]),
            (e.flags |= 2048),
            se(9, { destroy: void 0 }, cm.bind(null, e, u, a, t), null),
            a
          );
        },
        useId: function () {
          var l = Al(),
            t = K.identifierPrefix;
          if (R) {
            var a = rt,
              e = ot;
            ((a = (e & ~(1 << (32 - Zl(e) - 1))).toString(32) + a),
              (t = "_" + t + "R_" + a),
              (a = Au++),
              0 < a && (t += "H" + a.toString(32)),
              (t += "_"));
          } else ((a = i1++), (t = "_" + t + "r_" + a.toString(32) + "_"));
          return (l.memoizedState = t);
        },
        useHostTransitionStatus: Of,
        useFormState: dr,
        useActionState: dr,
        useOptimistic: function (l) {
          var t = Al();
          t.memoizedState = t.baseState = l;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = a),
            (t = Df.bind(null, A, !0, a)),
            (a.dispatch = t),
            [l, t]
          );
        },
        useMemoCache: Ef,
        useCacheRefresh: function () {
          return (Al().memoizedState = m1.bind(null, A));
        },
        useEffectEvent: function (l) {
          var t = Al(),
            a = { impl: l };
          return (
            (t.memoizedState = a),
            function () {
              if ((q & 2) !== 0) throw Error(p(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Uf = {
        readContext: Sl,
        use: Fu,
        useCallback: zm,
        useContext: Sl,
        useEffect: Af,
        useImperativeHandle: _m,
        useInsertionEffect: pm,
        useLayoutEffect: bm,
        useMemo: xm,
        useReducer: nu,
        useRef: hm,
        useState: function () {
          return nu(Ht);
        },
        useDebugValue: Nf,
        useDeferredValue: function (l, t) {
          var a = ul();
          return Em(a, V.memoizedState, l, t);
        },
        useTransition: function () {
          var l = nu(Ht)[0],
            t = ul().memoizedState;
          return [typeof l == "boolean" ? l : zn(l), t];
        },
        useSyncExternalStore: um,
        useId: Mm,
        useHostTransitionStatus: Of,
        useFormState: vr,
        useActionState: vr,
        useOptimistic: function (l, t) {
          var a = ul();
          return sm(a, V, l, t);
        },
        useMemoCache: Ef,
        useCacheRefresh: Om,
      };
    Uf.useEffectEvent = ym;
    var Rm = {
      readContext: Sl,
      use: Fu,
      useCallback: zm,
      useContext: Sl,
      useEffect: Af,
      useImperativeHandle: _m,
      useInsertionEffect: pm,
      useLayoutEffect: bm,
      useMemo: xm,
      useReducer: qi,
      useRef: hm,
      useState: function () {
        return qi(Ht);
      },
      useDebugValue: Nf,
      useDeferredValue: function (l, t) {
        var a = ul();
        return V === null ? Mf(a, l, t) : Em(a, V.memoizedState, l, t);
      },
      useTransition: function () {
        var l = qi(Ht)[0],
          t = ul().memoizedState;
        return [typeof l == "boolean" ? l : zn(l), t];
      },
      useSyncExternalStore: um,
      useId: Mm,
      useHostTransitionStatus: Of,
      useFormState: gr,
      useActionState: gr,
      useOptimistic: function (l, t) {
        var a = ul();
        return V !== null
          ? sm(a, V, l, t)
          : ((a.baseState = l), [l, a.queue.dispatch]);
      },
      useMemoCache: Ef,
      useCacheRefresh: Om,
    };
    Rm.useEffectEvent = ym;
    function ji(l, t, a, e) {
      ((t = l.memoizedState),
        (a = a(e, t)),
        (a = a == null ? t : I({}, t, a)),
        (l.memoizedState = a),
        l.lanes === 0 && (l.updateQueue.baseState = a));
    }
    var Dc = {
      enqueueSetState: function (l, t, a) {
        l = l._reactInternals;
        var e = Ll(),
          n = Pt(e);
        ((n.payload = t),
          a != null && (n.callback = a),
          (t = la(l, n, e)),
          t !== null && (Hl(t, l, e), Ve(t, l, e)));
      },
      enqueueReplaceState: function (l, t, a) {
        l = l._reactInternals;
        var e = Ll(),
          n = Pt(e);
        ((n.tag = 1),
          (n.payload = t),
          a != null && (n.callback = a),
          (t = la(l, n, e)),
          t !== null && (Hl(t, l, e), Ve(t, l, e)));
      },
      enqueueForceUpdate: function (l, t) {
        l = l._reactInternals;
        var a = Ll(),
          e = Pt(a);
        ((e.tag = 2),
          t != null && (e.callback = t),
          (t = la(l, e, a)),
          t !== null && (Hl(t, l, a), Ve(t, l, a)));
      },
    };
    function yr(l, t, a, e, n, u, i) {
      return (
        (l = l.stateNode),
        typeof l.shouldComponentUpdate == "function"
          ? l.shouldComponentUpdate(e, u, i)
          : t.prototype && t.prototype.isPureReactComponent
            ? !en(a, e) || !en(n, u)
            : !0
      );
    }
    function pr(l, t, a, e) {
      ((l = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(a, e),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(a, e),
        t.state !== l && Dc.enqueueReplaceState(t, t.state, null));
    }
    function Aa(l, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var e in t) e !== "ref" && (a[e] = t[e]);
      }
      if ((l = l.defaultProps)) {
        a === t && (a = I({}, a));
        for (var n in l) a[n] === void 0 && (a[n] = l[n]);
      }
      return a;
    }
    function Bm(l) {
      pu(l);
    }
    function Ym(l) {
      console.error(l);
    }
    function qm(l) {
      pu(l);
    }
    function Nu(l, t) {
      try {
        var a = l.onUncaughtError;
        a(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function br(l, t, a) {
      try {
        var e = l.onCaughtError;
        e(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function Uc(l, t, a) {
      return (
        (a = Pt(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          Nu(l, t);
        }),
        a
      );
    }
    function jm(l) {
      return ((l = Pt(l)), (l.tag = 3), l);
    }
    function Gm(l, t, a, e) {
      var n = a.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var u = e.value;
        ((l.payload = function () {
          return n(u);
        }),
          (l.callback = function () {
            br(t, a, e);
          }));
      }
      var i = a.stateNode;
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (l.callback = function () {
          (br(t, a, e),
            typeof n != "function" &&
              (ta === null ? (ta = new Set([this])) : ta.add(this)));
          var c = e.stack;
          this.componentDidCatch(e.value, {
            componentStack: c !== null ? c : "",
          });
        });
    }
    function v1(l, t, a, e, n) {
      if (
        ((a.flags |= 32768),
        e !== null && typeof e == "object" && typeof e.then == "function")
      ) {
        if (
          ((t = a.alternate),
          t !== null && be(t, a, n, !0),
          (a = Kl.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
              return (
                tt === null
                  ? Cu()
                  : a.alternate === null && el === 0 && (el = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = n),
                e === zu
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null ? (a.updateQueue = new Set([e])) : t.add(e),
                    Wi(l, e, n)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                e === zu
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([e]),
                        }),
                        (a.updateQueue = t))
                      : ((a = t.retryQueue),
                        a === null ? (t.retryQueue = new Set([e])) : a.add(e)),
                    Wi(l, e, n)),
                !1
              );
          }
          throw Error(p(435, a.tag));
        }
        return (Wi(l, e, n), Cu(), !1);
      }
      if (R)
        return (
          (t = Kl.current),
          t !== null
            ? ((t.flags & 65536) === 0 && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = n),
              e !== pc && ((l = Error(p(422), { cause: e })), un(Pl(l, a))))
            : (e !== pc && ((t = Error(p(423), { cause: e })), un(Pl(t, a))),
              (l = l.current.alternate),
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (e = Pl(e, a)),
              (n = Uc(l.stateNode, e, n)),
              Yi(l, n),
              el !== 4 && (el = 2)),
          !1
        );
      var u = Error(p(520), { cause: e });
      if (
        ((u = Pl(u, a)),
        $e === null ? ($e = [u]) : $e.push(u),
        el !== 4 && (el = 2),
        t === null)
      )
        return !0;
      ((e = Pl(e, a)), (a = t));
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (l = n & -n),
              (a.lanes |= l),
              (l = Uc(a.stateNode, e, l)),
              Yi(a, l),
              !1
            );
          case 1:
            if (
              ((t = a.type),
              (u = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof t.getDerivedStateFromError == "function" ||
                  (u !== null &&
                    typeof u.componentDidCatch == "function" &&
                    (ta === null || !ta.has(u)))))
            )
              return (
                (a.flags |= 65536),
                (n &= -n),
                (a.lanes |= n),
                (n = jm(n)),
                Gm(n, l, a, e),
                Yi(a, n),
                !1
              );
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var Cf = Error(p(461)),
      ol = !1;
    function yl(l, t, a, e) {
      t.child = l === null ? Ps(t, null, a, e) : Ea(t, l.child, a, e);
    }
    function Sr(l, t, a, e, n) {
      a = a.render;
      var u = t.ref;
      if ("ref" in e) {
        var i = {};
        for (var c in e) c !== "ref" && (i[c] = e[c]);
      } else i = e;
      return (
        xa(t),
        (e = Sf(l, t, a, i, u, n)),
        (c = _f()),
        l !== null && !ol
          ? (zf(l, t, n), Rt(l, t, n))
          : (R && c && mf(t), (t.flags |= 1), yl(l, t, e, n), t.child)
      );
    }
    function _r(l, t, a, e, n) {
      if (l === null) {
        var u = a.type;
        return typeof u == "function" &&
          !sf(u) &&
          u.defaultProps === void 0 &&
          a.compare === null
          ? ((t.tag = 15), (t.type = u), Xm(l, t, u, e, n))
          : ((l = au(a.type, null, e, t, t.mode, n)),
            (l.ref = t.ref),
            (l.return = t),
            (t.child = l));
      }
      if (((u = l.child), !Hf(l, n))) {
        var i = u.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : en),
          a(i, e) && l.ref === t.ref)
        )
          return Rt(l, t, n);
      }
      return (
        (t.flags |= 1),
        (l = Mt(u, e)),
        (l.ref = t.ref),
        (l.return = t),
        (t.child = l)
      );
    }
    function Xm(l, t, a, e, n) {
      if (l !== null) {
        var u = l.memoizedProps;
        if (en(u, e) && l.ref === t.ref)
          if (((ol = !1), (t.pendingProps = e = u), Hf(l, n)))
            (l.flags & 131072) !== 0 && (ol = !0);
          else return ((t.lanes = l.lanes), Rt(l, t, n));
      }
      return Cc(l, t, a, e, n);
    }
    function wm(l, t, a, e) {
      var n = e.children,
        u = l !== null ? l.memoizedState : null;
      if (
        (l === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.mode === "hidden")
      ) {
        if ((t.flags & 128) !== 0) {
          if (((u = u !== null ? u.baseLanes | a : a), l !== null)) {
            for (e = t.child = l.child, n = 0; e !== null; )
              ((n = n | e.lanes | e.childLanes), (e = e.sibling));
            e = n & ~u;
          } else ((e = 0), (t.child = null));
          return zr(l, t, u, a, e);
        }
        if ((a & 536870912) !== 0)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            l !== null && eu(t, u !== null ? u.cachePool : null),
            u !== null ? rr(t, u) : Tc(),
            am(t));
        else
          return (
            (e = t.lanes = 536870912),
            zr(l, t, u !== null ? u.baseLanes | a : a, a, e)
          );
      } else
        u !== null
          ? (eu(t, u.cachePool), rr(t, u), Lt(t), (t.memoizedState = null))
          : (l !== null && eu(t, null), Tc(), Lt(t));
      return (yl(l, t, n, a), t.child);
    }
    function Ge(l, t) {
      return (
        (l !== null && l.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function zr(l, t, a, e, n) {
      var u = gf();
      return (
        (u = u === null ? null : { parent: fl._currentValue, pool: u }),
        (t.memoizedState = { baseLanes: a, cachePool: u }),
        l !== null && eu(t, null),
        Tc(),
        am(t),
        l !== null && be(l, t, e, !0),
        (t.childLanes = n),
        null
      );
    }
    function iu(l, t) {
      return (
        (t = Mu({ mode: t.mode, children: t.children }, l.mode)),
        (t.ref = l.ref),
        (l.child = t),
        (t.return = l),
        t
      );
    }
    function xr(l, t, a) {
      return (
        Ea(t, l.child, null, a),
        (l = iu(t, t.pendingProps)),
        (l.flags |= 2),
        jl(t),
        (t.memoizedState = null),
        l
      );
    }
    function g1(l, t, a) {
      var e = t.pendingProps,
        n = (t.flags & 128) !== 0;
      if (((t.flags &= -129), l === null)) {
        if (R) {
          if (e.mode === "hidden")
            return ((l = iu(t, e)), (t.lanes = 536870912), Ge(null, l));
          if (
            (Ac(t),
            (l = $)
              ? ((l = Hd(l, lt)),
                (l = l !== null && l.data === "&" ? l : null),
                l !== null &&
                  ((t.memoizedState = {
                    dehydrated: l,
                    treeContext: ia !== null ? { id: ot, overflow: rt } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = Ks(l)),
                  (a.return = t),
                  (t.child = a),
                  (bl = t),
                  ($ = null)))
              : (l = null),
            l === null)
          )
            throw ca(t);
          return ((t.lanes = 536870912), null);
        }
        return iu(t, e);
      }
      var u = l.memoizedState;
      if (u !== null) {
        var i = u.dehydrated;
        if ((Ac(t), n))
          if (t.flags & 256) ((t.flags &= -257), (t = xr(l, t, a)));
          else if (t.memoizedState !== null)
            ((t.child = l.child), (t.flags |= 128), (t = null));
          else throw Error(p(558));
        else if (
          (ol || be(l, t, a, !1), (n = (a & l.childLanes) !== 0), ol || n)
        ) {
          if (
            ((e = K),
            e !== null && ((i = ps(e, a)), i !== 0 && i !== u.retryLane))
          )
            throw ((u.retryLane = i), Da(l, i), Hl(e, l, i), Cf);
          (Cu(), (t = xr(l, t, a)));
        } else
          ((l = u.treeContext),
            ($ = at(i.nextSibling)),
            (bl = t),
            (R = !0),
            (It = null),
            (lt = !1),
            l !== null && ks(t, l),
            (t = iu(t, e)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (l = Mt(l.child, { mode: e.mode, children: e.children })),
        (l.ref = t.ref),
        (t.child = l),
        (l.return = t),
        l
      );
    }
    function cu(l, t) {
      var a = t.ref;
      if (a === null) l !== null && l.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(p(284));
        (l === null || l.ref !== a) && (t.flags |= 4194816);
      }
    }
    function Cc(l, t, a, e, n) {
      return (
        xa(t),
        (a = Sf(l, t, a, e, void 0, n)),
        (e = _f()),
        l !== null && !ol
          ? (zf(l, t, n), Rt(l, t, n))
          : (R && e && mf(t), (t.flags |= 1), yl(l, t, a, n), t.child)
      );
    }
    function Er(l, t, a, e, n, u) {
      return (
        xa(t),
        (t.updateQueue = null),
        (a = nm(t, e, a, n)),
        em(l),
        (e = _f()),
        l !== null && !ol
          ? (zf(l, t, u), Rt(l, t, u))
          : (R && e && mf(t), (t.flags |= 1), yl(l, t, a, u), t.child)
      );
    }
    function Tr(l, t, a, e, n) {
      if ((xa(t), t.stateNode === null)) {
        var u = Wa,
          i = a.contextType;
        (typeof i == "object" && i !== null && (u = Sl(i)),
          (u = new a(e, u)),
          (t.memoizedState =
            u.state !== null && u.state !== void 0 ? u.state : null),
          (u.updater = Dc),
          (t.stateNode = u),
          (u._reactInternals = t),
          (u = t.stateNode),
          (u.props = e),
          (u.state = t.memoizedState),
          (u.refs = {}),
          yf(t),
          (i = a.contextType),
          (u.context = typeof i == "object" && i !== null ? Sl(i) : Wa),
          (u.state = t.memoizedState),
          (i = a.getDerivedStateFromProps),
          typeof i == "function" &&
            (ji(t, a, i, e), (u.state = t.memoizedState)),
          typeof a.getDerivedStateFromProps == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function" ||
            (typeof u.UNSAFE_componentWillMount != "function" &&
              typeof u.componentWillMount != "function") ||
            ((i = u.state),
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" &&
              u.UNSAFE_componentWillMount(),
            i !== u.state && Dc.enqueueReplaceState(u, u.state, null),
            Je(t, e, u, n),
            Ke(),
            (u.state = t.memoizedState)),
          typeof u.componentDidMount == "function" && (t.flags |= 4194308),
          (e = !0));
      } else if (l === null) {
        u = t.stateNode;
        var c = t.memoizedProps,
          f = Aa(a, c);
        u.props = f;
        var s = u.context,
          h = a.contextType;
        ((i = Wa), typeof h == "object" && h !== null && (i = Sl(h)));
        var v = a.getDerivedStateFromProps;
        ((h =
          typeof v == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function"),
          (c = t.pendingProps !== c),
          h ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((c || s !== i) && pr(t, u, e, i)),
          (wt = !1));
        var m = t.memoizedState;
        ((u.state = m),
          Je(t, e, u, n),
          Ke(),
          (s = t.memoizedState),
          c || m !== s || wt
            ? (typeof v == "function" &&
                (ji(t, a, v, e), (s = t.memoizedState)),
              (f = wt || yr(t, a, f, e, m, s, i))
                ? (h ||
                    (typeof u.UNSAFE_componentWillMount != "function" &&
                      typeof u.componentWillMount != "function") ||
                    (typeof u.componentWillMount == "function" &&
                      u.componentWillMount(),
                    typeof u.UNSAFE_componentWillMount == "function" &&
                      u.UNSAFE_componentWillMount()),
                  typeof u.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof u.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = e),
                  (t.memoizedState = s)),
              (u.props = e),
              (u.state = s),
              (u.context = i),
              (e = f))
            : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
              (e = !1)));
      } else {
        ((u = t.stateNode),
          xc(l, t),
          (i = t.memoizedProps),
          (h = Aa(a, i)),
          (u.props = h),
          (v = t.pendingProps),
          (m = u.context),
          (s = a.contextType),
          (f = Wa),
          typeof s == "object" && s !== null && (f = Sl(s)),
          (c = a.getDerivedStateFromProps),
          (s =
            typeof c == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function") ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((i !== v || m !== f) && pr(t, u, e, f)),
          (wt = !1),
          (m = t.memoizedState),
          (u.state = m),
          Je(t, e, u, n),
          Ke());
        var g = t.memoizedState;
        i !== v ||
        m !== g ||
        wt ||
        (l !== null && l.dependencies !== null && _u(l.dependencies))
          ? (typeof c == "function" && (ji(t, a, c, e), (g = t.memoizedState)),
            (h =
              wt ||
              yr(t, a, h, e, m, g, f) ||
              (l !== null && l.dependencies !== null && _u(l.dependencies)))
              ? (s ||
                  (typeof u.UNSAFE_componentWillUpdate != "function" &&
                    typeof u.componentWillUpdate != "function") ||
                  (typeof u.componentWillUpdate == "function" &&
                    u.componentWillUpdate(e, g, f),
                  typeof u.UNSAFE_componentWillUpdate == "function" &&
                    u.UNSAFE_componentWillUpdate(e, g, f)),
                typeof u.componentDidUpdate == "function" && (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof u.componentDidUpdate != "function" ||
                  (i === l.memoizedProps && m === l.memoizedState) ||
                  (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" ||
                  (i === l.memoizedProps && m === l.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = e),
                (t.memoizedState = g)),
            (u.props = e),
            (u.state = g),
            (u.context = f),
            (e = h))
          : (typeof u.componentDidUpdate != "function" ||
              (i === l.memoizedProps && m === l.memoizedState) ||
              (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" ||
              (i === l.memoizedProps && m === l.memoizedState) ||
              (t.flags |= 1024),
            (e = !1));
      }
      return (
        (u = e),
        cu(l, t),
        (e = (t.flags & 128) !== 0),
        u || e
          ? ((u = t.stateNode),
            (a =
              e && typeof a.getDerivedStateFromError != "function"
                ? null
                : u.render()),
            (t.flags |= 1),
            l !== null && e
              ? ((t.child = Ea(t, l.child, null, n)),
                (t.child = Ea(t, null, a, n)))
              : yl(l, t, a, n),
            (t.memoizedState = u.state),
            (l = t.child))
          : (l = Rt(l, t, n)),
        l
      );
    }
    function Ar(l, t, a, e) {
      return (za(), (t.flags |= 256), yl(l, t, a, e), t.child);
    }
    var Gi = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Xi(l) {
      return { baseLanes: l, cachePool: Fs() };
    }
    function wi(l, t, a) {
      return ((l = l !== null ? l.childLanes & ~a : 0), t && (l |= Xl), l);
    }
    function Qm(l, t, a) {
      var e = t.pendingProps,
        n = !1,
        u = (t.flags & 128) !== 0,
        i;
      if (
        ((i = u) ||
          (i =
            l !== null && l.memoizedState === null
              ? !1
              : (nl.current & 2) !== 0),
        i && ((n = !0), (t.flags &= -129)),
        (i = (t.flags & 32) !== 0),
        (t.flags &= -33),
        l === null)
      ) {
        if (R) {
          if (
            (n ? Zt(t) : Lt(t),
            (l = $)
              ? ((l = Hd(l, lt)),
                (l = l !== null && l.data !== "&" ? l : null),
                l !== null &&
                  ((t.memoizedState = {
                    dehydrated: l,
                    treeContext: ia !== null ? { id: ot, overflow: rt } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = Ks(l)),
                  (a.return = t),
                  (t.child = a),
                  (bl = t),
                  ($ = null)))
              : (l = null),
            l === null)
          )
            throw ca(t);
          return (Kc(l) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var c = e.children;
        return (
          (e = e.fallback),
          n
            ? (Lt(t),
              (n = t.mode),
              (c = Mu({ mode: "hidden", children: c }, n)),
              (e = pa(e, n, a, null)),
              (c.return = t),
              (e.return = t),
              (c.sibling = e),
              (t.child = c),
              (e = t.child),
              (e.memoizedState = Xi(a)),
              (e.childLanes = wi(l, i, a)),
              (t.memoizedState = Gi),
              Ge(null, e))
            : (Zt(t), Hc(t, c))
        );
      }
      var f = l.memoizedState;
      if (f !== null && ((c = f.dehydrated), c !== null)) {
        if (u)
          t.flags & 256
            ? (Zt(t), (t.flags &= -257), (t = Qi(l, t, a)))
            : t.memoizedState !== null
              ? (Lt(t), (t.child = l.child), (t.flags |= 128), (t = null))
              : (Lt(t),
                (c = e.fallback),
                (n = t.mode),
                (e = Mu({ mode: "visible", children: e.children }, n)),
                (c = pa(c, n, a, null)),
                (c.flags |= 2),
                (e.return = t),
                (c.return = t),
                (e.sibling = c),
                (t.child = e),
                Ea(t, l.child, null, a),
                (e = t.child),
                (e.memoizedState = Xi(a)),
                (e.childLanes = wi(l, i, a)),
                (t.memoizedState = Gi),
                (t = Ge(null, e)));
        else if ((Zt(t), Kc(c))) {
          if (((i = c.nextSibling && c.nextSibling.dataset), i)) var s = i.dgst;
          ((i = s),
            (e = Error(p(419))),
            (e.stack = ""),
            (e.digest = i),
            un({ value: e, source: null, stack: null }),
            (t = Qi(l, t, a)));
        } else if (
          (ol || be(l, t, a, !1), (i = (a & l.childLanes) !== 0), ol || i)
        ) {
          if (
            ((i = K),
            i !== null && ((e = ps(i, a)), e !== 0 && e !== f.retryLane))
          )
            throw ((f.retryLane = e), Da(l, e), Hl(i, l, e), Cf);
          (Vc(c) || Cu(), (t = Qi(l, t, a)));
        } else
          Vc(c)
            ? ((t.flags |= 192), (t.child = l.child), (t = null))
            : ((l = f.treeContext),
              ($ = at(c.nextSibling)),
              (bl = t),
              (R = !0),
              (It = null),
              (lt = !1),
              l !== null && ks(t, l),
              (t = Hc(t, e.children)),
              (t.flags |= 4096));
        return t;
      }
      return n
        ? (Lt(t),
          (c = e.fallback),
          (n = t.mode),
          (f = l.child),
          (s = f.sibling),
          (e = Mt(f, { mode: "hidden", children: e.children })),
          (e.subtreeFlags = f.subtreeFlags & 65011712),
          s !== null
            ? (c = Mt(s, c))
            : ((c = pa(c, n, a, null)), (c.flags |= 2)),
          (c.return = t),
          (e.return = t),
          (e.sibling = c),
          (t.child = e),
          Ge(null, e),
          (e = t.child),
          (c = l.child.memoizedState),
          c === null
            ? (c = Xi(a))
            : ((n = c.cachePool),
              n !== null
                ? ((f = fl._currentValue),
                  (n = n.parent !== f ? { parent: f, pool: f } : n))
                : (n = Fs()),
              (c = { baseLanes: c.baseLanes | a, cachePool: n })),
          (e.memoizedState = c),
          (e.childLanes = wi(l, i, a)),
          (t.memoizedState = Gi),
          Ge(l.child, e))
        : (Zt(t),
          (a = l.child),
          (l = a.sibling),
          (a = Mt(a, { mode: "visible", children: e.children })),
          (a.return = t),
          (a.sibling = null),
          l !== null &&
            ((i = t.deletions),
            i === null ? ((t.deletions = [l]), (t.flags |= 16)) : i.push(l)),
          (t.child = a),
          (t.memoizedState = null),
          a);
    }
    function Hc(l, t) {
      return (
        (t = Mu({ mode: "visible", children: t }, l.mode)),
        (t.return = l),
        (l.child = t)
      );
    }
    function Mu(l, t) {
      return ((l = Gl(22, l, null, t)), (l.lanes = 0), l);
    }
    function Qi(l, t, a) {
      return (
        Ea(t, l.child, null, a),
        (l = Hc(t, t.pendingProps.children)),
        (l.flags |= 2),
        (t.memoizedState = null),
        l
      );
    }
    function Nr(l, t, a) {
      l.lanes |= t;
      var e = l.alternate;
      (e !== null && (e.lanes |= t), Sc(l.return, t, a));
    }
    function Zi(l, t, a, e, n, u) {
      var i = l.memoizedState;
      i === null
        ? (l.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: e,
            tail: a,
            tailMode: n,
            treeForkCount: u,
          })
        : ((i.isBackwards = t),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = e),
          (i.tail = a),
          (i.tailMode = n),
          (i.treeForkCount = u));
    }
    function Zm(l, t, a) {
      var e = t.pendingProps,
        n = e.revealOrder,
        u = e.tail;
      e = e.children;
      var i = nl.current,
        c = (i & 2) !== 0;
      if (
        (c ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
        k(nl, i),
        yl(l, t, e, a),
        (e = R ? nn : 0),
        !c && l !== null && (l.flags & 128) !== 0)
      )
        l: for (l = t.child; l !== null; ) {
          if (l.tag === 13) l.memoizedState !== null && Nr(l, a, t);
          else if (l.tag === 19) Nr(l, a, t);
          else if (l.child !== null) {
            ((l.child.return = l), (l = l.child));
            continue;
          }
          if (l === t) break l;
          for (; l.sibling === null; ) {
            if (l.return === null || l.return === t) break l;
            l = l.return;
          }
          ((l.sibling.return = l.return), (l = l.sibling));
        }
      switch (n) {
        case "forwards":
          for (a = t.child, n = null; a !== null; )
            ((l = a.alternate),
              l !== null && Eu(l) === null && (n = a),
              (a = a.sibling));
          ((a = n),
            a === null
              ? ((n = t.child), (t.child = null))
              : ((n = a.sibling), (a.sibling = null)),
            Zi(t, !1, n, a, u, e));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, n = t.child, t.child = null; n !== null; ) {
            if (((l = n.alternate), l !== null && Eu(l) === null)) {
              t.child = n;
              break;
            }
            ((l = n.sibling), (n.sibling = a), (a = n), (n = l));
          }
          Zi(t, !0, a, null, u, e);
          break;
        case "together":
          Zi(t, !1, null, null, void 0, e);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Rt(l, t, a) {
      if (
        (l !== null && (t.dependencies = l.dependencies),
        (oa |= t.lanes),
        (a & t.childLanes) === 0)
      )
        if (l !== null) {
          if ((be(l, t, a, !1), (a & t.childLanes) === 0)) return null;
        } else return null;
      if (l !== null && t.child !== l.child) throw Error(p(153));
      if (t.child !== null) {
        for (
          l = t.child, a = Mt(l, l.pendingProps), t.child = a, a.return = t;
          l.sibling !== null;
        )
          ((l = l.sibling),
            (a = a.sibling = Mt(l, l.pendingProps)),
            (a.return = t));
        a.sibling = null;
      }
      return t.child;
    }
    function Hf(l, t) {
      return (l.lanes & t) !== 0
        ? !0
        : ((l = l.dependencies), !!(l !== null && _u(l)));
    }
    function h1(l, t, a) {
      switch (t.tag) {
        case 3:
          (vu(t, t.stateNode.containerInfo),
            Qt(t, fl, l.memoizedState.cache),
            za());
          break;
        case 27:
        case 5:
          cc(t);
          break;
        case 4:
          vu(t, t.stateNode.containerInfo);
          break;
        case 10:
          Qt(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), Ac(t), null);
          break;
        case 13:
          var e = t.memoizedState;
          if (e !== null)
            return e.dehydrated !== null
              ? (Zt(t), (t.flags |= 128), null)
              : (a & t.child.childLanes) !== 0
                ? Qm(l, t, a)
                : (Zt(t), (l = Rt(l, t, a)), l !== null ? l.sibling : null);
          Zt(t);
          break;
        case 19:
          var n = (l.flags & 128) !== 0;
          if (
            ((e = (a & t.childLanes) !== 0),
            e || (be(l, t, a, !1), (e = (a & t.childLanes) !== 0)),
            n)
          ) {
            if (e) return Zm(l, t, a);
            t.flags |= 128;
          }
          if (
            ((n = t.memoizedState),
            n !== null &&
              ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            k(nl, nl.current),
            e)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), wm(l, t, a, t.pendingProps));
        case 24:
          Qt(t, fl, l.memoizedState.cache);
      }
      return Rt(l, t, a);
    }
    function Lm(l, t, a) {
      if (l !== null)
        if (l.memoizedProps !== t.pendingProps) ol = !0;
        else {
          if (!Hf(l, a) && (t.flags & 128) === 0)
            return ((ol = !1), h1(l, t, a));
          ol = (l.flags & 131072) !== 0;
        }
      else ((ol = !1), R && (t.flags & 1048576) !== 0 && Js(t, nn, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          l: {
            var e = t.pendingProps;
            if (((l = ga(t.elementType)), (t.type = l), typeof l == "function"))
              sf(l)
                ? ((e = Aa(l, e)), (t.tag = 1), (t = Tr(null, t, l, e, a)))
                : ((t.tag = 0), (t = Cc(null, t, l, e, a)));
            else {
              if (l != null) {
                var n = l.$$typeof;
                if (n === Fc) {
                  ((t.tag = 11), (t = Sr(null, t, l, e, a)));
                  break l;
                } else if (n === $c) {
                  ((t.tag = 14), (t = _r(null, t, l, e, a)));
                  break l;
                }
              }
              throw ((t = uc(l) || l), Error(p(306, t, "")));
            }
          }
          return t;
        case 0:
          return Cc(l, t, t.type, t.pendingProps, a);
        case 1:
          return ((e = t.type), (n = Aa(e, t.pendingProps)), Tr(l, t, e, n, a));
        case 3:
          l: {
            if ((vu(t, t.stateNode.containerInfo), l === null))
              throw Error(p(387));
            e = t.pendingProps;
            var u = t.memoizedState;
            ((n = u.element), xc(l, t), Je(t, e, null, a));
            var i = t.memoizedState;
            if (
              ((e = i.cache),
              Qt(t, fl, e),
              e !== u.cache && _c(t, [fl], a, !0),
              Ke(),
              (e = i.element),
              u.isDehydrated)
            )
              if (
                ((u = { element: e, isDehydrated: !1, cache: i.cache }),
                (t.updateQueue.baseState = u),
                (t.memoizedState = u),
                t.flags & 256)
              ) {
                t = Ar(l, t, e, a);
                break l;
              } else if (e !== n) {
                ((n = Pl(Error(p(424)), t)), un(n), (t = Ar(l, t, e, a)));
                break l;
              } else
                for (
                  l = t.stateNode.containerInfo,
                    l.nodeType === 9
                      ? (l = l.body)
                      : (l = l.nodeName === "HTML" ? l.ownerDocument.body : l),
                    $ = at(l.firstChild),
                    bl = t,
                    R = !0,
                    It = null,
                    lt = !0,
                    a = Ps(t, null, e, a),
                    t.child = a;
                  a;
                )
                  ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            else {
              if ((za(), e === n)) {
                t = Rt(l, t, a);
                break l;
              }
              yl(l, t, e, a);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            cu(l, t),
            l === null
              ? (a = Wr(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = a)
                : R ||
                  ((a = t.type),
                  (l = t.pendingProps),
                  (e = Yu($t.current).createElement(a)),
                  (e[pl] = t),
                  (e[Rl] = l),
                  _l(e, a, l),
                  gl(e),
                  (t.stateNode = e))
              : (t.memoizedState = Wr(
                  t.type,
                  l.memoizedProps,
                  t.pendingProps,
                  l.memoizedState,
                )),
            null
          );
        case 27:
          return (
            cc(t),
            l === null &&
              R &&
              ((e = t.stateNode = Rd(t.type, t.pendingProps, $t.current)),
              (bl = t),
              (lt = !0),
              (n = $),
              sa(t.type) ? ((Jc = n), ($ = at(e.firstChild))) : ($ = n)),
            yl(l, t, t.pendingProps.children, a),
            cu(l, t),
            l === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            l === null &&
              R &&
              ((n = e = $) &&
                ((e = L1(e, t.type, t.pendingProps, lt)),
                e !== null
                  ? ((t.stateNode = e),
                    (bl = t),
                    ($ = at(e.firstChild)),
                    (lt = !1),
                    (n = !0))
                  : (n = !1)),
              n || ca(t)),
            cc(t),
            (n = t.type),
            (u = t.pendingProps),
            (i = l !== null ? l.memoizedProps : null),
            (e = u.children),
            Zc(n, u) ? (e = null) : i !== null && Zc(n, i) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((n = Sf(l, t, c1, null, null, a)), (mn._currentValue = n)),
            cu(l, t),
            yl(l, t, e, a),
            t.child
          );
        case 6:
          return (
            l === null &&
              R &&
              ((l = a = $) &&
                ((a = V1(a, t.pendingProps, lt)),
                a !== null
                  ? ((t.stateNode = a), (bl = t), ($ = null), (l = !0))
                  : (l = !1)),
              l || ca(t)),
            null
          );
        case 13:
          return Qm(l, t, a);
        case 4:
          return (
            vu(t, t.stateNode.containerInfo),
            (e = t.pendingProps),
            l === null ? (t.child = Ea(t, null, e, a)) : yl(l, t, e, a),
            t.child
          );
        case 11:
          return Sr(l, t, t.type, t.pendingProps, a);
        case 7:
          return (yl(l, t, t.pendingProps, a), t.child);
        case 8:
          return (yl(l, t, t.pendingProps.children, a), t.child);
        case 12:
          return (yl(l, t, t.pendingProps.children, a), t.child);
        case 10:
          return (
            (e = t.pendingProps),
            Qt(t, t.type, e.value),
            yl(l, t, e.children, a),
            t.child
          );
        case 9:
          return (
            (n = t.type._context),
            (e = t.pendingProps.children),
            xa(t),
            (n = Sl(n)),
            (e = e(n)),
            (t.flags |= 1),
            yl(l, t, e, a),
            t.child
          );
        case 14:
          return _r(l, t, t.type, t.pendingProps, a);
        case 15:
          return Xm(l, t, t.type, t.pendingProps, a);
        case 19:
          return Zm(l, t, a);
        case 31:
          return g1(l, t, a);
        case 22:
          return wm(l, t, a, t.pendingProps);
        case 24:
          return (
            xa(t),
            (e = Sl(fl)),
            l === null
              ? ((n = gf()),
                n === null &&
                  ((n = K),
                  (u = vf()),
                  (n.pooledCache = u),
                  u.refCount++,
                  u !== null && (n.pooledCacheLanes |= a),
                  (n = u)),
                (t.memoizedState = { parent: e, cache: n }),
                yf(t),
                Qt(t, fl, n))
              : ((l.lanes & a) !== 0 && (xc(l, t), Je(t, null, null, a), Ke()),
                (n = l.memoizedState),
                (u = t.memoizedState),
                n.parent !== e
                  ? ((n = { parent: e, cache: e }),
                    (t.memoizedState = n),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = n),
                    Qt(t, fl, e))
                  : ((e = u.cache),
                    Qt(t, fl, e),
                    e !== n.cache && _c(t, [fl], a, !0))),
            yl(l, t, t.pendingProps.children, a),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(p(156, t.tag));
    }
    function bt(l) {
      l.flags |= 4;
    }
    function Li(l, t, a, e, n) {
      if (((t = (l.mode & 32) !== 0) && (t = !1), t)) {
        if (((l.flags |= 16777216), (n & 335544128) === n))
          if (l.stateNode.complete) l.flags |= 8192;
          else if (vd()) l.flags |= 8192;
          else throw ((Sa = zu), hf);
      } else l.flags &= -16777217;
    }
    function Mr(l, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        l.flags &= -16777217;
      else if (((l.flags |= 16777216), !qd(t)))
        if (vd()) l.flags |= 8192;
        else throw ((Sa = zu), hf);
    }
    function Vn(l, t) {
      (t !== null && (l.flags |= 4),
        l.flags & 16384 &&
          ((t = l.tag !== 22 ? gs() : 536870912), (l.lanes |= t), (me |= t)));
    }
    function Ce(l, t) {
      if (!R)
        switch (l.tailMode) {
          case "hidden":
            t = l.tail;
            for (var a = null; t !== null; )
              (t.alternate !== null && (a = t), (t = t.sibling));
            a === null ? (l.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = l.tail;
            for (var e = null; a !== null; )
              (a.alternate !== null && (e = a), (a = a.sibling));
            e === null
              ? t || l.tail === null
                ? (l.tail = null)
                : (l.tail.sibling = null)
              : (e.sibling = null);
        }
    }
    function F(l) {
      var t = l.alternate !== null && l.alternate.child === l.child,
        a = 0,
        e = 0;
      if (t)
        for (var n = l.child; n !== null; )
          ((a |= n.lanes | n.childLanes),
            (e |= n.subtreeFlags & 65011712),
            (e |= n.flags & 65011712),
            (n.return = l),
            (n = n.sibling));
      else
        for (n = l.child; n !== null; )
          ((a |= n.lanes | n.childLanes),
            (e |= n.subtreeFlags),
            (e |= n.flags),
            (n.return = l),
            (n = n.sibling));
      return ((l.subtreeFlags |= e), (l.childLanes = a), t);
    }
    function y1(l, t, a) {
      var e = t.pendingProps;
      switch ((df(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (F(t), null);
        case 1:
          return (F(t), null);
        case 3:
          return (
            (a = t.stateNode),
            (e = null),
            l !== null && (e = l.memoizedState.cache),
            t.memoizedState.cache !== e && (t.flags |= 2048),
            Ot(fl),
            ie(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            (l === null || l.child === null) &&
              (qa(t)
                ? bt(t)
                : l === null ||
                  (l.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), Bi())),
            F(t),
            null
          );
        case 26:
          var n = t.type,
            u = t.memoizedState;
          return (
            l === null
              ? (bt(t),
                u !== null ? (F(t), Mr(t, u)) : (F(t), Li(t, n, null, e, a)))
              : u
                ? u !== l.memoizedState
                  ? (bt(t), F(t), Mr(t, u))
                  : (F(t), (t.flags &= -16777217))
                : ((l = l.memoizedProps),
                  l !== e && bt(t),
                  F(t),
                  Li(t, n, l, e, a)),
            null
          );
        case 27:
          if (
            (gu(t),
            (a = $t.current),
            (n = t.type),
            l !== null && t.stateNode != null)
          )
            l.memoizedProps !== e && bt(t);
          else {
            if (!e) {
              if (t.stateNode === null) throw Error(p(166));
              return (F(t), null);
            }
            ((l = mt.current),
              qa(t) ? er(t, l) : ((l = Rd(n, e, a)), (t.stateNode = l), bt(t)));
          }
          return (F(t), null);
        case 5:
          if ((gu(t), (n = t.type), l !== null && t.stateNode != null))
            l.memoizedProps !== e && bt(t);
          else {
            if (!e) {
              if (t.stateNode === null) throw Error(p(166));
              return (F(t), null);
            }
            if (((u = mt.current), qa(t))) er(t, u);
            else {
              var i = Yu($t.current);
              switch (u) {
                case 1:
                  u = i.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case 2:
                  u = i.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    n,
                  );
                  break;
                default:
                  switch (n) {
                    case "svg":
                      u = i.createElementNS("http://www.w3.org/2000/svg", n);
                      break;
                    case "math":
                      u = i.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        n,
                      );
                      break;
                    case "script":
                      ((u = i.createElement("div")),
                        (u.innerHTML = "<script><\/script>"),
                        (u = u.removeChild(u.firstChild)));
                      break;
                    case "select":
                      ((u =
                        typeof e.is == "string"
                          ? i.createElement("select", { is: e.is })
                          : i.createElement("select")),
                        e.multiple
                          ? (u.multiple = !0)
                          : e.size && (u.size = e.size));
                      break;
                    default:
                      u =
                        typeof e.is == "string"
                          ? i.createElement(n, { is: e.is })
                          : i.createElement(n);
                  }
              }
              ((u[pl] = t), (u[Rl] = e));
              l: for (i = t.child; i !== null; ) {
                if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  ((i.child.return = i), (i = i.child));
                  continue;
                }
                if (i === t) break l;
                for (; i.sibling === null; ) {
                  if (i.return === null || i.return === t) break l;
                  i = i.return;
                }
                ((i.sibling.return = i.return), (i = i.sibling));
              }
              t.stateNode = u;
              l: switch ((_l(u, n, e), n)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  e = !!e.autoFocus;
                  break l;
                case "img":
                  e = !0;
                  break l;
                default:
                  e = !1;
              }
              e && bt(t);
            }
          }
          return (
            F(t),
            Li(
              t,
              t.type,
              l === null ? null : l.memoizedProps,
              t.pendingProps,
              a,
            ),
            null
          );
        case 6:
          if (l && t.stateNode != null) l.memoizedProps !== e && bt(t);
          else {
            if (typeof e != "string" && t.stateNode === null)
              throw Error(p(166));
            if (((l = $t.current), qa(t))) {
              if (
                ((l = t.stateNode),
                (a = t.memoizedProps),
                (e = null),
                (n = bl),
                n !== null)
              )
                switch (n.tag) {
                  case 27:
                  case 5:
                    e = n.memoizedProps;
                }
              ((l[pl] = t),
                (l = !!(
                  l.nodeValue === a ||
                  (e !== null && e.suppressHydrationWarning === !0) ||
                  Dd(l.nodeValue, a)
                )),
                l || ca(t, !0));
            } else
              ((l = Yu(l).createTextNode(e)), (l[pl] = t), (t.stateNode = l));
          }
          return (F(t), null);
        case 31:
          if (((a = t.memoizedState), l === null || l.memoizedState !== null)) {
            if (((e = qa(t)), a !== null)) {
              if (l === null) {
                if (!e) throw Error(p(318));
                if (
                  ((l = t.memoizedState),
                  (l = l !== null ? l.dehydrated : null),
                  !l)
                )
                  throw Error(p(557));
                l[pl] = t;
              } else
                (za(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (F(t), (l = !1));
            } else
              ((a = Bi()),
                l !== null &&
                  l.memoizedState !== null &&
                  (l.memoizedState.hydrationErrors = a),
                (l = !0));
            if (!l) return t.flags & 256 ? (jl(t), t) : (jl(t), null);
            if ((t.flags & 128) !== 0) throw Error(p(558));
          }
          return (F(t), null);
        case 13:
          if (
            ((e = t.memoizedState),
            l === null ||
              (l.memoizedState !== null && l.memoizedState.dehydrated !== null))
          ) {
            if (((n = qa(t)), e !== null && e.dehydrated !== null)) {
              if (l === null) {
                if (!n) throw Error(p(318));
                if (
                  ((n = t.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
                )
                  throw Error(p(317));
                n[pl] = t;
              } else
                (za(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (F(t), (n = !1));
            } else
              ((n = Bi()),
                l !== null &&
                  l.memoizedState !== null &&
                  (l.memoizedState.hydrationErrors = n),
                (n = !0));
            if (!n) return t.flags & 256 ? (jl(t), t) : (jl(t), null);
          }
          return (
            jl(t),
            (t.flags & 128) !== 0
              ? ((t.lanes = a), t)
              : ((a = e !== null),
                (l = l !== null && l.memoizedState !== null),
                a &&
                  ((e = t.child),
                  (n = null),
                  e.alternate !== null &&
                    e.alternate.memoizedState !== null &&
                    e.alternate.memoizedState.cachePool !== null &&
                    (n = e.alternate.memoizedState.cachePool.pool),
                  (u = null),
                  e.memoizedState !== null &&
                    e.memoizedState.cachePool !== null &&
                    (u = e.memoizedState.cachePool.pool),
                  u !== n && (e.flags |= 2048)),
                a !== l && a && (t.child.flags |= 8192),
                Vn(t, t.updateQueue),
                F(t),
                null)
          );
        case 4:
          return (
            ie(),
            l === null && Xf(t.stateNode.containerInfo),
            F(t),
            null
          );
        case 10:
          return (Ot(t.type), F(t), null);
        case 19:
          if ((hl(nl), (e = t.memoizedState), e === null)) return (F(t), null);
          if (((n = (t.flags & 128) !== 0), (u = e.rendering), u === null))
            if (n) Ce(e, !1);
            else {
              if (el !== 0 || (l !== null && (l.flags & 128) !== 0))
                for (l = t.child; l !== null; ) {
                  if (((u = Eu(l)), u !== null)) {
                    for (
                      t.flags |= 128,
                        Ce(e, !1),
                        l = u.updateQueue,
                        t.updateQueue = l,
                        Vn(t, l),
                        t.subtreeFlags = 0,
                        l = a,
                        a = t.child;
                      a !== null;
                    )
                      (Vs(a, l), (a = a.sibling));
                    return (
                      k(nl, (nl.current & 1) | 2),
                      R && xt(t, e.treeForkCount),
                      t.child
                    );
                  }
                  l = l.sibling;
                }
              e.tail !== null &&
                wl() > Du &&
                ((t.flags |= 128), (n = !0), Ce(e, !1), (t.lanes = 4194304));
            }
          else {
            if (!n)
              if (((l = Eu(u)), l !== null)) {
                if (
                  ((t.flags |= 128),
                  (n = !0),
                  (l = l.updateQueue),
                  (t.updateQueue = l),
                  Vn(t, l),
                  Ce(e, !0),
                  e.tail === null &&
                    e.tailMode === "hidden" &&
                    !u.alternate &&
                    !R)
                )
                  return (F(t), null);
              } else
                2 * wl() - e.renderingStartTime > Du &&
                  a !== 536870912 &&
                  ((t.flags |= 128), (n = !0), Ce(e, !1), (t.lanes = 4194304));
            e.isBackwards
              ? ((u.sibling = t.child), (t.child = u))
              : ((l = e.last),
                l !== null ? (l.sibling = u) : (t.child = u),
                (e.last = u));
          }
          return e.tail !== null
            ? ((l = e.tail),
              (e.rendering = l),
              (e.tail = l.sibling),
              (e.renderingStartTime = wl()),
              (l.sibling = null),
              (a = nl.current),
              k(nl, n ? (a & 1) | 2 : a & 1),
              R && xt(t, e.treeForkCount),
              l)
            : (F(t), null);
        case 22:
        case 23:
          return (
            jl(t),
            pf(),
            (e = t.memoizedState !== null),
            l !== null
              ? (l.memoizedState !== null) !== e && (t.flags |= 8192)
              : e && (t.flags |= 8192),
            e
              ? (a & 536870912) !== 0 &&
                (t.flags & 128) === 0 &&
                (F(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : F(t),
            (a = t.updateQueue),
            a !== null && Vn(t, a.retryQueue),
            (a = null),
            l !== null &&
              l.memoizedState !== null &&
              l.memoizedState.cachePool !== null &&
              (a = l.memoizedState.cachePool.pool),
            (e = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (e = t.memoizedState.cachePool.pool),
            e !== a && (t.flags |= 2048),
            l !== null && hl(ba),
            null
          );
        case 24:
          return (
            (a = null),
            l !== null && (a = l.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            Ot(fl),
            F(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(p(156, t.tag));
    }
    function p1(l, t) {
      switch ((df(t), t.tag)) {
        case 1:
          return (
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 3:
          return (
            Ot(fl),
            ie(),
            (l = t.flags),
            (l & 65536) !== 0 && (l & 128) === 0
              ? ((t.flags = (l & -65537) | 128), t)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (gu(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((jl(t), t.alternate === null)) throw Error(p(340));
            za();
          }
          return (
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 13:
          if (
            (jl(t), (l = t.memoizedState), l !== null && l.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(p(340));
            za();
          }
          return (
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 19:
          return (hl(nl), null);
        case 4:
          return (ie(), null);
        case 10:
          return (Ot(t.type), null);
        case 22:
        case 23:
          return (
            jl(t),
            pf(),
            l !== null && hl(ba),
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 24:
          return (Ot(fl), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Vm(l, t) {
      switch ((df(t), t.tag)) {
        case 3:
          (Ot(fl), ie());
          break;
        case 26:
        case 27:
        case 5:
          gu(t);
          break;
        case 4:
          ie();
          break;
        case 31:
          t.memoizedState !== null && jl(t);
          break;
        case 13:
          jl(t);
          break;
        case 19:
          hl(nl);
          break;
        case 10:
          Ot(t.type);
          break;
        case 22:
        case 23:
          (jl(t), pf(), l !== null && hl(ba));
          break;
        case 24:
          Ot(fl);
      }
    }
    function xn(l, t) {
      try {
        var a = t.updateQueue,
          e = a !== null ? a.lastEffect : null;
        if (e !== null) {
          var n = e.next;
          a = n;
          do {
            if ((a.tag & l) === l) {
              e = void 0;
              var u = a.create,
                i = a.inst;
              ((e = u()), (i.destroy = e));
            }
            a = a.next;
          } while (a !== n);
        }
      } catch (c) {
        w(t, t.return, c);
      }
    }
    function fa(l, t, a) {
      try {
        var e = t.updateQueue,
          n = e !== null ? e.lastEffect : null;
        if (n !== null) {
          var u = n.next;
          e = u;
          do {
            if ((e.tag & l) === l) {
              var i = e.inst,
                c = i.destroy;
              if (c !== void 0) {
                ((i.destroy = void 0), (n = t));
                var f = a,
                  s = c;
                try {
                  s();
                } catch (h) {
                  w(n, f, h);
                }
              }
            }
            e = e.next;
          } while (e !== u);
        }
      } catch (h) {
        w(t, t.return, h);
      }
    }
    function Km(l) {
      var t = l.updateQueue;
      if (t !== null) {
        var a = l.stateNode;
        try {
          tm(t, a);
        } catch (e) {
          w(l, l.return, e);
        }
      }
    }
    function Jm(l, t, a) {
      ((a.props = Aa(l.type, l.memoizedProps)), (a.state = l.memoizedState));
      try {
        a.componentWillUnmount();
      } catch (e) {
        w(l, t, e);
      }
    }
    function We(l, t) {
      try {
        var a = l.ref;
        if (a !== null) {
          switch (l.tag) {
            case 26:
            case 27:
            case 5:
              var e = l.stateNode;
              break;
            case 30:
              e = l.stateNode;
              break;
            default:
              e = l.stateNode;
          }
          typeof a == "function" ? (l.refCleanup = a(e)) : (a.current = e);
        }
      } catch (n) {
        w(l, t, n);
      }
    }
    function st(l, t) {
      var a = l.ref,
        e = l.refCleanup;
      if (a !== null)
        if (typeof e == "function")
          try {
            e();
          } catch (n) {
            w(l, t, n);
          } finally {
            ((l.refCleanup = null),
              (l = l.alternate),
              l != null && (l.refCleanup = null));
          }
        else if (typeof a == "function")
          try {
            a(null);
          } catch (n) {
            w(l, t, n);
          }
        else a.current = null;
    }
    function km(l) {
      var t = l.type,
        a = l.memoizedProps,
        e = l.stateNode;
      try {
        l: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && e.focus();
            break l;
          case "img":
            a.src ? (e.src = a.src) : a.srcSet && (e.srcset = a.srcSet);
        }
      } catch (n) {
        w(l, l.return, n);
      }
    }
    function Vi(l, t, a) {
      try {
        var e = l.stateNode;
        (j1(e, l.type, a, t), (e[Rl] = t));
      } catch (n) {
        w(l, l.return, n);
      }
    }
    function Wm(l) {
      return (
        l.tag === 5 ||
        l.tag === 3 ||
        l.tag === 26 ||
        (l.tag === 27 && sa(l.type)) ||
        l.tag === 4
      );
    }
    function Ki(l) {
      l: for (;;) {
        for (; l.sibling === null; ) {
          if (l.return === null || Wm(l.return)) return null;
          l = l.return;
        }
        for (
          l.sibling.return = l.return, l = l.sibling;
          l.tag !== 5 && l.tag !== 6 && l.tag !== 18;
        ) {
          if (
            (l.tag === 27 && sa(l.type)) ||
            l.flags & 2 ||
            l.child === null ||
            l.tag === 4
          )
            continue l;
          ((l.child.return = l), (l = l.child));
        }
        if (!(l.flags & 2)) return l.stateNode;
      }
    }
    function Rc(l, t, a) {
      var e = l.tag;
      if (e === 5 || e === 6)
        ((l = l.stateNode),
          t
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a
              ).insertBefore(l, t)
            : ((t =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                    ? a.ownerDocument.body
                    : a),
              t.appendChild(l),
              (a = a._reactRootContainer),
              a != null || t.onclick !== null || (t.onclick = At)));
      else if (
        e !== 4 &&
        (e === 27 && sa(l.type) && ((a = l.stateNode), (t = null)),
        (l = l.child),
        l !== null)
      )
        for (Rc(l, t, a), l = l.sibling; l !== null; )
          (Rc(l, t, a), (l = l.sibling));
    }
    function Ou(l, t, a) {
      var e = l.tag;
      if (e === 5 || e === 6)
        ((l = l.stateNode), t ? a.insertBefore(l, t) : a.appendChild(l));
      else if (
        e !== 4 &&
        (e === 27 && sa(l.type) && (a = l.stateNode), (l = l.child), l !== null)
      )
        for (Ou(l, t, a), l = l.sibling; l !== null; )
          (Ou(l, t, a), (l = l.sibling));
    }
    function Fm(l) {
      var t = l.stateNode,
        a = l.memoizedProps;
      try {
        for (var e = l.type, n = t.attributes; n.length; )
          t.removeAttributeNode(n[0]);
        (_l(t, e, a), (t[pl] = l), (t[Rl] = a));
      } catch (u) {
        w(l, l.return, u);
      }
    }
    var Et = !1,
      cl = !1,
      Ji = !1,
      Or = typeof WeakSet == "function" ? WeakSet : Set,
      vl = null;
    function b1(l, t) {
      if (((l = l.containerInfo), (wc = Xu), (l = qs(l)), ff(l))) {
        if ("selectionStart" in l)
          var a = { start: l.selectionStart, end: l.selectionEnd };
        else
          l: {
            a = ((a = l.ownerDocument) && a.defaultView) || window;
            var e = a.getSelection && a.getSelection();
            if (e && e.rangeCount !== 0) {
              a = e.anchorNode;
              var n = e.anchorOffset,
                u = e.focusNode;
              e = e.focusOffset;
              try {
                (a.nodeType, u.nodeType);
              } catch {
                a = null;
                break l;
              }
              var i = 0,
                c = -1,
                f = -1,
                s = 0,
                h = 0,
                v = l,
                m = null;
              t: for (;;) {
                for (
                  var g;
                  v !== a || (n !== 0 && v.nodeType !== 3) || (c = i + n),
                    v !== u || (e !== 0 && v.nodeType !== 3) || (f = i + e),
                    v.nodeType === 3 && (i += v.nodeValue.length),
                    (g = v.firstChild) !== null;
                )
                  ((m = v), (v = g));
                for (;;) {
                  if (v === l) break t;
                  if (
                    (m === a && ++s === n && (c = i),
                    m === u && ++h === e && (f = i),
                    (g = v.nextSibling) !== null)
                  )
                    break;
                  ((v = m), (m = v.parentNode));
                }
                v = g;
              }
              a = c === -1 || f === -1 ? null : { start: c, end: f };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        Qc = { focusedElem: l, selectionRange: a }, Xu = !1, vl = t;
        vl !== null;
      )
        if (
          ((t = vl), (l = t.child), (t.subtreeFlags & 1028) !== 0 && l !== null)
        )
          ((l.return = t), (vl = l));
        else
          for (; vl !== null; ) {
            switch (((t = vl), (u = t.alternate), (l = t.flags), t.tag)) {
              case 0:
                if (
                  (l & 4) !== 0 &&
                  ((l = t.updateQueue),
                  (l = l !== null ? l.events : null),
                  l !== null)
                )
                  for (a = 0; a < l.length; a++)
                    ((n = l[a]), (n.ref.impl = n.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((l & 1024) !== 0 && u !== null) {
                  ((l = void 0),
                    (a = t),
                    (n = u.memoizedProps),
                    (u = u.memoizedState),
                    (e = a.stateNode));
                  try {
                    var b = Aa(a.type, n);
                    ((l = e.getSnapshotBeforeUpdate(b, u)),
                      (e.__reactInternalSnapshotBeforeUpdate = l));
                  } catch (z) {
                    w(a, a.return, z);
                  }
                }
                break;
              case 3:
                if ((l & 1024) !== 0) {
                  if (
                    ((l = t.stateNode.containerInfo), (a = l.nodeType), a === 9)
                  )
                    Lc(l);
                  else if (a === 1)
                    switch (l.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Lc(l);
                        break;
                      default:
                        l.textContent = "";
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
              default:
                if ((l & 1024) !== 0) throw Error(p(163));
            }
            if (((l = t.sibling), l !== null)) {
              ((l.return = t.return), (vl = l));
              break;
            }
            vl = t.return;
          }
    }
    function $m(l, t, a) {
      var e = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (_t(l, a), e & 4 && xn(5, a));
          break;
        case 1:
          if ((_t(l, a), e & 4))
            if (((l = a.stateNode), t === null))
              try {
                l.componentDidMount();
              } catch (i) {
                w(a, a.return, i);
              }
            else {
              var n = Aa(a.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                l.componentDidUpdate(
                  n,
                  t,
                  l.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (i) {
                w(a, a.return, i);
              }
            }
          (e & 64 && Km(a), e & 512 && We(a, a.return));
          break;
        case 3:
          if ((_t(l, a), e & 64 && ((l = a.updateQueue), l !== null))) {
            if (((t = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  t = a.child.stateNode;
                  break;
                case 1:
                  t = a.child.stateNode;
              }
            try {
              tm(l, t);
            } catch (i) {
              w(a, a.return, i);
            }
          }
          break;
        case 27:
          t === null && e & 4 && Fm(a);
        case 26:
        case 5:
          (_t(l, a), t === null && e & 4 && km(a), e & 512 && We(a, a.return));
          break;
        case 12:
          _t(l, a);
          break;
        case 31:
          (_t(l, a), e & 4 && ld(l, a));
          break;
        case 13:
          (_t(l, a),
            e & 4 && td(l, a),
            e & 64 &&
              ((l = a.memoizedState),
              l !== null &&
                ((l = l.dehydrated),
                l !== null && ((a = M1.bind(null, a)), K1(l, a)))));
          break;
        case 22:
          if (((e = a.memoizedState !== null || Et), !e)) {
            ((t = (t !== null && t.memoizedState !== null) || cl), (n = Et));
            var u = cl;
            ((Et = e),
              (cl = t) && !u
                ? zt(l, a, (a.subtreeFlags & 8772) !== 0)
                : _t(l, a),
              (Et = n),
              (cl = u));
          }
          break;
        case 30:
          break;
        default:
          _t(l, a);
      }
    }
    function Im(l) {
      var t = l.alternate;
      (t !== null && ((l.alternate = null), Im(t)),
        (l.child = null),
        (l.deletions = null),
        (l.sibling = null),
        l.tag === 5 && ((t = l.stateNode), t !== null && tf(t)),
        (l.stateNode = null),
        (l.return = null),
        (l.dependencies = null),
        (l.memoizedProps = null),
        (l.memoizedState = null),
        (l.pendingProps = null),
        (l.stateNode = null),
        (l.updateQueue = null));
    }
    var ll = null,
      Ul = !1;
    function St(l, t, a) {
      for (a = a.child; a !== null; ) (Pm(l, t, a), (a = a.sibling));
    }
    function Pm(l, t, a) {
      if (Ql && typeof Ql.onCommitFiberUnmount == "function")
        try {
          Ql.onCommitFiberUnmount(hn, a);
        } catch {}
      switch (a.tag) {
        case 26:
          (cl || st(a, t),
            St(l, t, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode &&
                ((a = a.stateNode), a.parentNode.removeChild(a)));
          break;
        case 27:
          cl || st(a, t);
          var e = ll,
            n = Ul;
          (sa(a.type) && ((ll = a.stateNode), (Ul = !1)),
            St(l, t, a),
            Pe(a.stateNode),
            (ll = e),
            (Ul = n));
          break;
        case 5:
          cl || st(a, t);
        case 6:
          if (
            ((e = ll),
            (n = Ul),
            (ll = null),
            St(l, t, a),
            (ll = e),
            (Ul = n),
            ll !== null)
          )
            if (Ul)
              try {
                (ll.nodeType === 9
                  ? ll.body
                  : ll.nodeName === "HTML"
                    ? ll.ownerDocument.body
                    : ll
                ).removeChild(a.stateNode);
              } catch (u) {
                w(a, t, u);
              }
            else
              try {
                ll.removeChild(a.stateNode);
              } catch (u) {
                w(a, t, u);
              }
          break;
        case 18:
          ll !== null &&
            (Ul
              ? ((l = ll),
                Lr(
                  l.nodeType === 9
                    ? l.body
                    : l.nodeName === "HTML"
                      ? l.ownerDocument.body
                      : l,
                  a.stateNode,
                ),
                he(l))
              : Lr(ll, a.stateNode));
          break;
        case 4:
          ((e = ll),
            (n = Ul),
            (ll = a.stateNode.containerInfo),
            (Ul = !0),
            St(l, t, a),
            (ll = e),
            (Ul = n));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (fa(2, a, t), cl || fa(4, a, t), St(l, t, a));
          break;
        case 1:
          (cl ||
            (st(a, t),
            (e = a.stateNode),
            typeof e.componentWillUnmount == "function" && Jm(a, t, e)),
            St(l, t, a));
          break;
        case 21:
          St(l, t, a);
          break;
        case 22:
          ((cl = (e = cl) || a.memoizedState !== null), St(l, t, a), (cl = e));
          break;
        default:
          St(l, t, a);
      }
    }
    function ld(l, t) {
      if (
        t.memoizedState === null &&
        ((l = t.alternate), l !== null && ((l = l.memoizedState), l !== null))
      ) {
        l = l.dehydrated;
        try {
          he(l);
        } catch (a) {
          w(t, t.return, a);
        }
      }
    }
    function td(l, t) {
      if (
        t.memoizedState === null &&
        ((l = t.alternate),
        l !== null &&
          ((l = l.memoizedState),
          l !== null && ((l = l.dehydrated), l !== null)))
      )
        try {
          he(l);
        } catch (a) {
          w(t, t.return, a);
        }
    }
    function S1(l) {
      switch (l.tag) {
        case 31:
        case 13:
        case 19:
          var t = l.stateNode;
          return (t === null && (t = l.stateNode = new Or()), t);
        case 22:
          return (
            (l = l.stateNode),
            (t = l._retryCache),
            t === null && (t = l._retryCache = new Or()),
            t
          );
        default:
          throw Error(p(435, l.tag));
      }
    }
    function Kn(l, t) {
      var a = S1(l);
      t.forEach(function (e) {
        if (!a.has(e)) {
          a.add(e);
          var n = O1.bind(null, l, e);
          e.then(n, n);
        }
      });
    }
    function Ol(l, t) {
      var a = t.deletions;
      if (a !== null)
        for (var e = 0; e < a.length; e++) {
          var n = a[e],
            u = l,
            i = t,
            c = i;
          l: for (; c !== null; ) {
            switch (c.tag) {
              case 27:
                if (sa(c.type)) {
                  ((ll = c.stateNode), (Ul = !1));
                  break l;
                }
                break;
              case 5:
                ((ll = c.stateNode), (Ul = !1));
                break l;
              case 3:
              case 4:
                ((ll = c.stateNode.containerInfo), (Ul = !0));
                break l;
            }
            c = c.return;
          }
          if (ll === null) throw Error(p(160));
          (Pm(u, i, n),
            (ll = null),
            (Ul = !1),
            (u = n.alternate),
            u !== null && (u.return = null),
            (n.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) (ad(t, l), (t = t.sibling));
    }
    var ut = null;
    function ad(l, t) {
      var a = l.alternate,
        e = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Ol(t, l),
            Dl(l),
            e & 4 && (fa(3, l, l.return), xn(3, l), fa(5, l, l.return)));
          break;
        case 1:
          (Ol(t, l),
            Dl(l),
            e & 512 && (cl || a === null || st(a, a.return)),
            e & 64 &&
              Et &&
              ((l = l.updateQueue),
              l !== null &&
                ((e = l.callbacks),
                e !== null &&
                  ((a = l.shared.hiddenCallbacks),
                  (l.shared.hiddenCallbacks = a === null ? e : a.concat(e))))));
          break;
        case 26:
          var n = ut;
          if (
            (Ol(t, l),
            Dl(l),
            e & 512 && (cl || a === null || st(a, a.return)),
            e & 4)
          ) {
            var u = a !== null ? a.memoizedState : null;
            if (((e = l.memoizedState), a === null))
              if (e === null)
                if (l.stateNode === null) {
                  l: {
                    ((e = l.type),
                      (a = l.memoizedProps),
                      (n = n.ownerDocument || n));
                    t: switch (e) {
                      case "title":
                        ((u = n.getElementsByTagName("title")[0]),
                          (!u ||
                            u[bn] ||
                            u[pl] ||
                            u.namespaceURI === "http://www.w3.org/2000/svg" ||
                            u.hasAttribute("itemprop")) &&
                            ((u = n.createElement(e)),
                            n.head.insertBefore(
                              u,
                              n.querySelector("head > title"),
                            )),
                          _l(u, e, a),
                          (u[pl] = l),
                          gl(u),
                          (e = u));
                        break l;
                      case "link":
                        var i = $r("link", "href", n).get(e + (a.href || ""));
                        if (i) {
                          for (var c = 0; c < i.length; c++)
                            if (
                              ((u = i[c]),
                              u.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                u.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                u.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                u.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              i.splice(c, 1);
                              break t;
                            }
                        }
                        ((u = n.createElement(e)),
                          _l(u, e, a),
                          n.head.appendChild(u));
                        break;
                      case "meta":
                        if (
                          (i = $r("meta", "content", n).get(
                            e + (a.content || ""),
                          ))
                        ) {
                          for (c = 0; c < i.length; c++)
                            if (
                              ((u = i[c]),
                              u.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                u.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                u.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                u.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                u.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              i.splice(c, 1);
                              break t;
                            }
                        }
                        ((u = n.createElement(e)),
                          _l(u, e, a),
                          n.head.appendChild(u));
                        break;
                      default:
                        throw Error(p(468, e));
                    }
                    ((u[pl] = l), gl(u), (e = u));
                  }
                  l.stateNode = e;
                } else Ir(n, l.type, l.stateNode);
              else l.stateNode = Fr(n, e, l.memoizedProps);
            else
              u !== e
                ? (u === null
                    ? a.stateNode !== null &&
                      ((a = a.stateNode), a.parentNode.removeChild(a))
                    : u.count--,
                  e === null
                    ? Ir(n, l.type, l.stateNode)
                    : Fr(n, e, l.memoizedProps))
                : e === null &&
                  l.stateNode !== null &&
                  Vi(l, l.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          (Ol(t, l),
            Dl(l),
            e & 512 && (cl || a === null || st(a, a.return)),
            a !== null && e & 4 && Vi(l, l.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            (Ol(t, l),
            Dl(l),
            e & 512 && (cl || a === null || st(a, a.return)),
            l.flags & 32)
          ) {
            n = l.stateNode;
            try {
              fe(n, "");
            } catch (b) {
              w(l, l.return, b);
            }
          }
          (e & 4 &&
            l.stateNode != null &&
            ((n = l.memoizedProps), Vi(l, n, a !== null ? a.memoizedProps : n)),
            e & 1024 && (Ji = !0));
          break;
        case 6:
          if ((Ol(t, l), Dl(l), e & 4)) {
            if (l.stateNode === null) throw Error(p(162));
            ((e = l.memoizedProps), (a = l.stateNode));
            try {
              a.nodeValue = e;
            } catch (b) {
              w(l, l.return, b);
            }
          }
          break;
        case 3:
          if (
            ((ru = null),
            (n = ut),
            (ut = qu(t.containerInfo)),
            Ol(t, l),
            (ut = n),
            Dl(l),
            e & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              he(t.containerInfo);
            } catch (b) {
              w(l, l.return, b);
            }
          Ji && ((Ji = !1), ed(l));
          break;
        case 4:
          ((e = ut),
            (ut = qu(l.stateNode.containerInfo)),
            Ol(t, l),
            Dl(l),
            (ut = e));
          break;
        case 12:
          (Ol(t, l), Dl(l));
          break;
        case 31:
          (Ol(t, l),
            Dl(l),
            e & 4 &&
              ((e = l.updateQueue),
              e !== null && ((l.updateQueue = null), Kn(l, e))));
          break;
        case 13:
          (Ol(t, l),
            Dl(l),
            l.child.flags & 8192 &&
              (l.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Pu = wl()),
            e & 4 &&
              ((e = l.updateQueue),
              e !== null && ((l.updateQueue = null), Kn(l, e))));
          break;
        case 22:
          n = l.memoizedState !== null;
          var f = a !== null && a.memoizedState !== null,
            s = Et,
            h = cl;
          if (
            ((Et = s || n),
            (cl = h || f),
            Ol(t, l),
            (cl = h),
            (Et = s),
            Dl(l),
            e & 8192)
          )
            l: for (
              t = l.stateNode,
                t._visibility = n ? t._visibility & -2 : t._visibility | 1,
                n && (a === null || f || Et || cl || ha(l)),
                a = null,
                t = l;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (a === null) {
                  f = a = t;
                  try {
                    if (((u = f.stateNode), n))
                      ((i = u.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"));
                    else {
                      c = f.stateNode;
                      var v = f.memoizedProps.style,
                        m =
                          v != null && v.hasOwnProperty("display")
                            ? v.display
                            : null;
                      c.style.display =
                        m == null || typeof m == "boolean"
                          ? ""
                          : ("" + m).trim();
                    }
                  } catch (b) {
                    w(f, f.return, b);
                  }
                }
              } else if (t.tag === 6) {
                if (a === null) {
                  f = t;
                  try {
                    f.stateNode.nodeValue = n ? "" : f.memoizedProps;
                  } catch (b) {
                    w(f, f.return, b);
                  }
                }
              } else if (t.tag === 18) {
                if (a === null) {
                  f = t;
                  try {
                    var g = f.stateNode;
                    n ? Vr(g, !0) : Vr(f.stateNode, !1);
                  } catch (b) {
                    w(f, f.return, b);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === l) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === l) break l;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === l) break l;
                (a === t && (a = null), (t = t.return));
              }
              (a === t && (a = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          e & 4 &&
            ((e = l.updateQueue),
            e !== null &&
              ((a = e.retryQueue),
              a !== null && ((e.retryQueue = null), Kn(l, a))));
          break;
        case 19:
          (Ol(t, l),
            Dl(l),
            e & 4 &&
              ((e = l.updateQueue),
              e !== null && ((l.updateQueue = null), Kn(l, e))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (Ol(t, l), Dl(l));
      }
    }
    function Dl(l) {
      var t = l.flags;
      if (t & 2) {
        try {
          for (var a, e = l.return; e !== null; ) {
            if (Wm(e)) {
              a = e;
              break;
            }
            e = e.return;
          }
          if (a == null) throw Error(p(160));
          switch (a.tag) {
            case 27:
              var n = a.stateNode,
                u = Ki(l);
              Ou(l, u, n);
              break;
            case 5:
              var i = a.stateNode;
              a.flags & 32 && (fe(i, ""), (a.flags &= -33));
              var c = Ki(l);
              Ou(l, c, i);
              break;
            case 3:
            case 4:
              var f = a.stateNode.containerInfo,
                s = Ki(l);
              Rc(l, s, f);
              break;
            default:
              throw Error(p(161));
          }
        } catch (h) {
          w(l, l.return, h);
        }
        l.flags &= -3;
      }
      t & 4096 && (l.flags &= -4097);
    }
    function ed(l) {
      if (l.subtreeFlags & 1024)
        for (l = l.child; l !== null; ) {
          var t = l;
          (ed(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (l = l.sibling));
        }
    }
    function _t(l, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          ($m(l, t.alternate, t), (t = t.sibling));
    }
    function ha(l) {
      for (l = l.child; l !== null; ) {
        var t = l;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (fa(4, t, t.return), ha(t));
            break;
          case 1:
            st(t, t.return);
            var a = t.stateNode;
            (typeof a.componentWillUnmount == "function" && Jm(t, t.return, a),
              ha(t));
            break;
          case 27:
            Pe(t.stateNode);
          case 26:
          case 5:
            (st(t, t.return), ha(t));
            break;
          case 22:
            t.memoizedState === null && ha(t);
            break;
          case 30:
            ha(t);
            break;
          default:
            ha(t);
        }
        l = l.sibling;
      }
    }
    function zt(l, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
        var e = t.alternate,
          n = l,
          u = t,
          i = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (zt(n, u, a), xn(4, u));
            break;
          case 1:
            if (
              (zt(n, u, a),
              (e = u),
              (n = e.stateNode),
              typeof n.componentDidMount == "function")
            )
              try {
                n.componentDidMount();
              } catch (s) {
                w(e, e.return, s);
              }
            if (((e = u), (n = e.updateQueue), n !== null)) {
              var c = e.stateNode;
              try {
                var f = n.shared.hiddenCallbacks;
                if (f !== null)
                  for (
                    n.shared.hiddenCallbacks = null, n = 0;
                    n < f.length;
                    n++
                  )
                    lm(f[n], c);
              } catch (s) {
                w(e, e.return, s);
              }
            }
            (a && i & 64 && Km(u), We(u, u.return));
            break;
          case 27:
            Fm(u);
          case 26:
          case 5:
            (zt(n, u, a), a && e === null && i & 4 && km(u), We(u, u.return));
            break;
          case 12:
            zt(n, u, a);
            break;
          case 31:
            (zt(n, u, a), a && i & 4 && ld(n, u));
            break;
          case 13:
            (zt(n, u, a), a && i & 4 && td(n, u));
            break;
          case 22:
            (u.memoizedState === null && zt(n, u, a), We(u, u.return));
            break;
          case 30:
            break;
          default:
            zt(n, u, a);
        }
        t = t.sibling;
      }
    }
    function Rf(l, t) {
      var a = null;
      (l !== null &&
        l.memoizedState !== null &&
        l.memoizedState.cachePool !== null &&
        (a = l.memoizedState.cachePool.pool),
        (l = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (l = t.memoizedState.cachePool.pool),
        l !== a && (l != null && l.refCount++, a != null && _n(a)));
    }
    function Bf(l, t) {
      ((l = null),
        t.alternate !== null && (l = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== l && (t.refCount++, l != null && _n(l)));
    }
    function nt(l, t, a, e) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) (nd(l, t, a, e), (t = t.sibling));
    }
    function nd(l, t, a, e) {
      var n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (nt(l, t, a, e), n & 2048 && xn(9, t));
          break;
        case 1:
          nt(l, t, a, e);
          break;
        case 3:
          (nt(l, t, a, e),
            n & 2048 &&
              ((l = null),
              t.alternate !== null && (l = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== l && (t.refCount++, l != null && _n(l))));
          break;
        case 12:
          if (n & 2048) {
            (nt(l, t, a, e), (l = t.stateNode));
            try {
              var u = t.memoizedProps,
                i = u.id,
                c = u.onPostCommit;
              typeof c == "function" &&
                c(
                  i,
                  t.alternate === null ? "mount" : "update",
                  l.passiveEffectDuration,
                  -0,
                );
            } catch (f) {
              w(t, t.return, f);
            }
          } else nt(l, t, a, e);
          break;
        case 31:
          nt(l, t, a, e);
          break;
        case 13:
          nt(l, t, a, e);
          break;
        case 23:
          break;
        case 22:
          ((u = t.stateNode),
            (i = t.alternate),
            t.memoizedState !== null
              ? u._visibility & 2
                ? nt(l, t, a, e)
                : Fe(l, t)
              : u._visibility & 2
                ? nt(l, t, a, e)
                : ((u._visibility |= 2),
                  Ga(l, t, a, e, (t.subtreeFlags & 10256) !== 0 || !1)),
            n & 2048 && Rf(i, t));
          break;
        case 24:
          (nt(l, t, a, e), n & 2048 && Bf(t.alternate, t));
          break;
        default:
          nt(l, t, a, e);
      }
    }
    function Ga(l, t, a, e, n) {
      for (
        n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
        t !== null;
      ) {
        var u = l,
          i = t,
          c = a,
          f = e,
          s = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Ga(u, i, c, f, n), xn(8, i));
            break;
          case 23:
            break;
          case 22:
            var h = i.stateNode;
            (i.memoizedState !== null
              ? h._visibility & 2
                ? Ga(u, i, c, f, n)
                : Fe(u, i)
              : ((h._visibility |= 2), Ga(u, i, c, f, n)),
              n && s & 2048 && Rf(i.alternate, i));
            break;
          case 24:
            (Ga(u, i, c, f, n), n && s & 2048 && Bf(i.alternate, i));
            break;
          default:
            Ga(u, i, c, f, n);
        }
        t = t.sibling;
      }
    }
    function Fe(l, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var a = l,
            e = t,
            n = e.flags;
          switch (e.tag) {
            case 22:
              (Fe(a, e), n & 2048 && Rf(e.alternate, e));
              break;
            case 24:
              (Fe(a, e), n & 2048 && Bf(e.alternate, e));
              break;
            default:
              Fe(a, e);
          }
          t = t.sibling;
        }
    }
    var Xe = 8192;
    function ja(l, t, a) {
      if (l.subtreeFlags & Xe)
        for (l = l.child; l !== null; ) (ud(l, t, a), (l = l.sibling));
    }
    function ud(l, t, a) {
      switch (l.tag) {
        case 26:
          (ja(l, t, a),
            l.flags & Xe &&
              l.memoizedState !== null &&
              ng(a, ut, l.memoizedState, l.memoizedProps));
          break;
        case 5:
          ja(l, t, a);
          break;
        case 3:
        case 4:
          var e = ut;
          ((ut = qu(l.stateNode.containerInfo)), ja(l, t, a), (ut = e));
          break;
        case 22:
          l.memoizedState === null &&
            ((e = l.alternate),
            e !== null && e.memoizedState !== null
              ? ((e = Xe), (Xe = 16777216), ja(l, t, a), (Xe = e))
              : ja(l, t, a));
          break;
        default:
          ja(l, t, a);
      }
    }
    function id(l) {
      var t = l.alternate;
      if (t !== null && ((l = t.child), l !== null)) {
        t.child = null;
        do ((t = l.sibling), (l.sibling = null), (l = t));
        while (l !== null);
      }
    }
    function He(l) {
      var t = l.deletions;
      if ((l.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var e = t[a];
            ((vl = e), fd(e, l));
          }
        id(l);
      }
      if (l.subtreeFlags & 10256)
        for (l = l.child; l !== null; ) (cd(l), (l = l.sibling));
    }
    function cd(l) {
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (He(l), l.flags & 2048 && fa(9, l, l.return));
          break;
        case 3:
          He(l);
          break;
        case 12:
          He(l);
          break;
        case 22:
          var t = l.stateNode;
          l.memoizedState !== null &&
          t._visibility & 2 &&
          (l.return === null || l.return.tag !== 13)
            ? ((t._visibility &= -3), fu(l))
            : He(l);
          break;
        default:
          He(l);
      }
    }
    function fu(l) {
      var t = l.deletions;
      if ((l.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var e = t[a];
            ((vl = e), fd(e, l));
          }
        id(l);
      }
      for (l = l.child; l !== null; ) {
        switch (((t = l), t.tag)) {
          case 0:
          case 11:
          case 15:
            (fa(8, t, t.return), fu(t));
            break;
          case 22:
            ((a = t.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), fu(t)));
            break;
          default:
            fu(t);
        }
        l = l.sibling;
      }
    }
    function fd(l, t) {
      for (; vl !== null; ) {
        var a = vl;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            fa(8, a, t);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var e = a.memoizedState.cachePool.pool;
              e != null && e.refCount++;
            }
            break;
          case 24:
            _n(a.memoizedState.cache);
        }
        if (((e = a.child), e !== null)) ((e.return = a), (vl = e));
        else
          l: for (a = l; vl !== null; ) {
            e = vl;
            var n = e.sibling,
              u = e.return;
            if ((Im(e), e === a)) {
              vl = null;
              break l;
            }
            if (n !== null) {
              ((n.return = u), (vl = n));
              break l;
            }
            vl = u;
          }
      }
    }
    var _1 = {
        getCacheForType: function (l) {
          var t = Sl(fl),
            a = t.data.get(l);
          return (a === void 0 && ((a = l()), t.data.set(l, a)), a);
        },
        cacheSignal: function () {
          return Sl(fl).controller.signal;
        },
      },
      z1 = typeof WeakMap == "function" ? WeakMap : Map,
      q = 0,
      K = null,
      O = null,
      H = 0,
      X = 0,
      ql = null,
      kt = !1,
      _e = !1,
      Yf = !1,
      Bt = 0,
      el = 0,
      oa = 0,
      _a = 0,
      qf = 0,
      Xl = 0,
      me = 0,
      $e = null,
      Cl = null,
      Bc = !1,
      Pu = 0,
      od = 0,
      Du = 1 / 0,
      Uu = null,
      ta = null,
      ml = 0,
      aa = null,
      de = null,
      Dt = 0,
      Yc = 0,
      qc = null,
      rd = null,
      Ie = 0,
      jc = null;
    function Ll() {
      return (q & 2) !== 0 && H !== 0 ? H & -H : x.T !== null ? Gf() : bs();
    }
    function sd() {
      if (Xl === 0)
        if ((H & 536870912) === 0 || R) {
          var l = Yn;
          ((Yn <<= 1), (Yn & 3932160) === 0 && (Yn = 262144), (Xl = l));
        } else Xl = 536870912;
      return ((l = Kl.current), l !== null && (l.flags |= 32), Xl);
    }
    function Hl(l, t, a) {
      (((l === K && (X === 2 || X === 9)) || l.cancelPendingCommit !== null) &&
        (ve(l, 0), Wt(l, H, Xl, !1)),
        pn(l, a),
        ((q & 2) === 0 || l !== K) &&
          (l === K &&
            ((q & 2) === 0 && (_a |= a), el === 4 && Wt(l, H, Xl, !1)),
          vt(l)));
    }
    function md(l, t, a) {
      if ((q & 6) !== 0) throw Error(p(327));
      var e = (!a && (t & 127) === 0 && (t & l.expiredLanes) === 0) || yn(l, t),
        n = e ? T1(l, t) : ki(l, t, !0),
        u = e;
      do {
        if (n === 0) {
          _e && !e && Wt(l, t, 0, !1);
          break;
        } else {
          if (((a = l.current.alternate), u && !x1(a))) {
            ((n = ki(l, t, !1)), (u = !1));
            continue;
          }
          if (n === 2) {
            if (((u = t), l.errorRecoveryDisabledLanes & u)) var i = 0;
            else
              ((i = l.pendingLanes & -536870913),
                (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
            if (i !== 0) {
              t = i;
              l: {
                var c = l;
                n = $e;
                var f = c.current.memoizedState.isDehydrated;
                if (
                  (f && (ve(c, i).flags |= 256), (i = ki(c, i, !1)), i !== 2)
                ) {
                  if (Yf && !f) {
                    ((c.errorRecoveryDisabledLanes |= u), (_a |= u), (n = 4));
                    break l;
                  }
                  ((u = Cl),
                    (Cl = n),
                    u !== null &&
                      (Cl === null ? (Cl = u) : Cl.push.apply(Cl, u)));
                }
                n = i;
              }
              if (((u = !1), n !== 2)) continue;
            }
          }
          if (n === 1) {
            (ve(l, 0), Wt(l, t, 0, !0));
            break;
          }
          l: {
            switch (((e = l), (u = n), u)) {
              case 0:
              case 1:
                throw Error(p(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                Wt(e, t, Xl, !kt);
                break l;
              case 2:
                Cl = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(p(329));
            }
            if ((t & 62914560) === t && ((n = Pu + 300 - wl()), 10 < n)) {
              if ((Wt(e, t, Xl, !kt), Qu(e, 0, !0) !== 0)) break l;
              ((Dt = t),
                (e.timeoutHandle = Cd(
                  Dr.bind(
                    null,
                    e,
                    a,
                    Cl,
                    Uu,
                    Bc,
                    t,
                    Xl,
                    _a,
                    me,
                    kt,
                    u,
                    "Throttled",
                    -0,
                    0,
                  ),
                  n,
                )));
              break l;
            }
            Dr(e, a, Cl, Uu, Bc, t, Xl, _a, me, kt, u, null, -0, 0);
          }
        }
        break;
      } while (!0);
      vt(l);
    }
    function Dr(l, t, a, e, n, u, i, c, f, s, h, v, m, g) {
      if (
        ((l.timeoutHandle = -1),
        (v = t.subtreeFlags),
        v & 8192 || (v & 16785408) === 16785408)
      ) {
        ((v = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: At,
        }),
          ud(t, u, v));
        var b =
          (u & 62914560) === u
            ? Pu - wl()
            : (u & 4194048) === u
              ? od - wl()
              : 0;
        if (((b = ug(v, b)), b !== null)) {
          ((Dt = u),
            (l.cancelPendingCommit = b(
              Cr.bind(null, l, t, u, a, e, n, i, c, f, h, v, null, m, g),
            )),
            Wt(l, u, i, !s));
          return;
        }
      }
      Cr(l, t, u, a, e, n, i, c, f);
    }
    function x1(l) {
      for (var t = l; ; ) {
        var a = t.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          t.flags & 16384 &&
          ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var e = 0; e < a.length; e++) {
            var n = a[e],
              u = n.getSnapshot;
            n = n.value;
            try {
              if (!Vl(u(), n)) return !1;
            } catch {
              return !1;
            }
          }
        if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
          ((a.return = t), (t = a));
        else {
          if (t === l) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === l) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Wt(l, t, a, e) {
      ((t &= ~qf),
        (t &= ~_a),
        (l.suspendedLanes |= t),
        (l.pingedLanes &= ~t),
        e && (l.warmLanes |= t),
        (e = l.expirationTimes));
      for (var n = t; 0 < n; ) {
        var u = 31 - Zl(n),
          i = 1 << u;
        ((e[u] = -1), (n &= ~i));
      }
      a !== 0 && hs(l, a, t);
    }
    function li() {
      return (q & 6) === 0 ? (En(0, !1), !1) : !0;
    }
    function jf() {
      if (O !== null) {
        if (X === 0) var l = O.return;
        else ((l = O), (Nt = Ua = null), xf(l), (ee = null), (cn = 0), (l = O));
        for (; l !== null; ) (Vm(l.alternate, l), (l = l.return));
        O = null;
      }
    }
    function ve(l, t) {
      var a = l.timeoutHandle;
      (a !== -1 && ((l.timeoutHandle = -1), w1(a)),
        (a = l.cancelPendingCommit),
        a !== null && ((l.cancelPendingCommit = null), a()),
        (Dt = 0),
        jf(),
        (K = l),
        (O = a = Mt(l.current, null)),
        (H = t),
        (X = 0),
        (ql = null),
        (kt = !1),
        (_e = yn(l, t)),
        (Yf = !1),
        (me = Xl = qf = _a = oa = el = 0),
        (Cl = $e = null),
        (Bc = !1),
        (t & 8) !== 0 && (t |= t & 32));
      var e = l.entangledLanes;
      if (e !== 0)
        for (l = l.entanglements, e &= t; 0 < e; ) {
          var n = 31 - Zl(e),
            u = 1 << n;
          ((t |= l[n]), (e &= ~u));
        }
      return ((Bt = t), Ku(), a);
    }
    function dd(l, t) {
      ((A = null),
        (x.H = on),
        t === Se || t === ku
          ? ((t = fr()), (X = 3))
          : t === hf
            ? ((t = fr()), (X = 4))
            : (X =
                t === Cf
                  ? 8
                  : t !== null &&
                      typeof t == "object" &&
                      typeof t.then == "function"
                    ? 6
                    : 1),
        (ql = t),
        O === null && ((el = 1), Nu(l, Pl(t, l.current))));
    }
    function vd() {
      var l = Kl.current;
      return l === null
        ? !0
        : (H & 4194048) === H
          ? tt === null
          : (H & 62914560) === H || (H & 536870912) !== 0
            ? l === tt
            : !1;
    }
    function gd() {
      var l = x.H;
      return ((x.H = on), l === null ? on : l);
    }
    function hd() {
      var l = x.A;
      return ((x.A = _1), l);
    }
    function Cu() {
      ((el = 4),
        kt || ((H & 4194048) !== H && Kl.current !== null) || (_e = !0),
        ((oa & 134217727) === 0 && (_a & 134217727) === 0) ||
          K === null ||
          Wt(K, H, Xl, !1));
    }
    function ki(l, t, a) {
      var e = q;
      q |= 2;
      var n = gd(),
        u = hd();
      ((K !== l || H !== t) && ((Uu = null), ve(l, t)), (t = !1));
      var i = el;
      l: do
        try {
          if (X !== 0 && O !== null) {
            var c = O,
              f = ql;
            switch (X) {
              case 8:
                (jf(), (i = 6));
                break l;
              case 3:
              case 2:
              case 9:
              case 6:
                Kl.current === null && (t = !0);
                var s = X;
                if (((X = 0), (ql = null), Ia(l, c, f, s), a && _e)) {
                  i = 0;
                  break l;
                }
                break;
              default:
                ((s = X), (X = 0), (ql = null), Ia(l, c, f, s));
            }
          }
          (E1(), (i = el));
          break;
        } catch (h) {
          dd(l, h);
        }
      while (!0);
      return (
        t && l.shellSuspendCounter++,
        (Nt = Ua = null),
        (q = e),
        (x.H = n),
        (x.A = u),
        O === null && ((K = null), (H = 0), Ku()),
        i
      );
    }
    function E1() {
      for (; O !== null; ) yd(O);
    }
    function T1(l, t) {
      var a = q;
      q |= 2;
      var e = gd(),
        n = hd();
      K !== l || H !== t
        ? ((Uu = null), (Du = wl() + 500), ve(l, t))
        : (_e = yn(l, t));
      l: do
        try {
          if (X !== 0 && O !== null) {
            t = O;
            var u = ql;
            t: switch (X) {
              case 1:
                ((X = 0), (ql = null), Ia(l, t, u, 1));
                break;
              case 2:
              case 9:
                if (cr(u)) {
                  ((X = 0), (ql = null), Ur(t));
                  break;
                }
                ((t = function () {
                  ((X !== 2 && X !== 9) || K !== l || (X = 7), vt(l));
                }),
                  u.then(t, t));
                break l;
              case 3:
                X = 7;
                break l;
              case 4:
                X = 5;
                break l;
              case 7:
                cr(u)
                  ? ((X = 0), (ql = null), Ur(t))
                  : ((X = 0), (ql = null), Ia(l, t, u, 7));
                break;
              case 5:
                var i = null;
                switch (O.tag) {
                  case 26:
                    i = O.memoizedState;
                  case 5:
                  case 27:
                    var c = O;
                    if (i ? qd(i) : c.stateNode.complete) {
                      ((X = 0), (ql = null));
                      var f = c.sibling;
                      if (f !== null) O = f;
                      else {
                        var s = c.return;
                        s !== null ? ((O = s), ti(s)) : (O = null);
                      }
                      break t;
                    }
                }
                ((X = 0), (ql = null), Ia(l, t, u, 5));
                break;
              case 6:
                ((X = 0), (ql = null), Ia(l, t, u, 6));
                break;
              case 8:
                (jf(), (el = 6));
                break l;
              default:
                throw Error(p(462));
            }
          }
          A1();
          break;
        } catch (h) {
          dd(l, h);
        }
      while (!0);
      return (
        (Nt = Ua = null),
        (x.H = e),
        (x.A = n),
        (q = a),
        O !== null ? 0 : ((K = null), (H = 0), Ku(), el)
      );
    }
    function A1() {
      for (; O !== null && !W0(); ) yd(O);
    }
    function yd(l) {
      var t = Lm(l.alternate, l, Bt);
      ((l.memoizedProps = l.pendingProps), t === null ? ti(l) : (O = t));
    }
    function Ur(l) {
      var t = l,
        a = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Er(a, t, t.pendingProps, t.type, void 0, H);
          break;
        case 11:
          t = Er(a, t, t.pendingProps, t.type.render, t.ref, H);
          break;
        case 5:
          xf(t);
        default:
          (Vm(a, t), (t = O = Vs(t, Bt)), (t = Lm(a, t, Bt)));
      }
      ((l.memoizedProps = l.pendingProps), t === null ? ti(l) : (O = t));
    }
    function Ia(l, t, a, e) {
      ((Nt = Ua = null), xf(t), (ee = null), (cn = 0));
      var n = t.return;
      try {
        if (v1(l, n, t, a, H)) {
          ((el = 1), Nu(l, Pl(a, l.current)), (O = null));
          return;
        }
      } catch (u) {
        if (n !== null) throw ((O = n), u);
        ((el = 1), Nu(l, Pl(a, l.current)), (O = null));
        return;
      }
      t.flags & 32768
        ? (R || e === 1
            ? (l = !0)
            : _e || (H & 536870912) !== 0
              ? (l = !1)
              : ((kt = l = !0),
                (e === 2 || e === 9 || e === 3 || e === 6) &&
                  ((e = Kl.current),
                  e !== null && e.tag === 13 && (e.flags |= 16384))),
          pd(t, l))
        : ti(t);
    }
    function ti(l) {
      var t = l;
      do {
        if ((t.flags & 32768) !== 0) {
          pd(t, kt);
          return;
        }
        l = t.return;
        var a = y1(t.alternate, t, Bt);
        if (a !== null) {
          O = a;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          O = t;
          return;
        }
        O = t = l;
      } while (t !== null);
      el === 0 && (el = 5);
    }
    function pd(l, t) {
      do {
        var a = p1(l.alternate, l);
        if (a !== null) {
          ((a.flags &= 32767), (O = a));
          return;
        }
        if (
          ((a = l.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !t && ((l = l.sibling), l !== null))
        ) {
          O = l;
          return;
        }
        O = l = a;
      } while (l !== null);
      ((el = 6), (O = null));
    }
    function Cr(l, t, a, e, n, u, i, c, f) {
      l.cancelPendingCommit = null;
      do ai();
      while (ml !== 0);
      if ((q & 6) !== 0) throw Error(p(327));
      if (t !== null) {
        if (t === l.current) throw Error(p(177));
        if (
          ((u = t.lanes | t.childLanes),
          (u |= of),
          uv(l, a, u, i, c, f),
          l === K && ((O = K = null), (H = 0)),
          (de = t),
          (aa = l),
          (Dt = a),
          (Yc = u),
          (qc = n),
          (rd = e),
          (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
            ? ((l.callbackNode = null),
              (l.callbackPriority = 0),
              D1(hu, function () {
                return (xd(), null);
              }))
            : ((l.callbackNode = null), (l.callbackPriority = 0)),
          (e = (t.flags & 13878) !== 0),
          (t.subtreeFlags & 13878) !== 0 || e)
        ) {
          ((e = x.T), (x.T = null), (n = j.p), (j.p = 2), (i = q), (q |= 4));
          try {
            b1(l, t, a);
          } finally {
            ((q = i), (j.p = n), (x.T = e));
          }
        }
        ((ml = 1), bd(), Sd(), _d());
      }
    }
    function bd() {
      if (ml === 1) {
        ml = 0;
        var l = aa,
          t = de,
          a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          ((a = x.T), (x.T = null));
          var e = j.p;
          j.p = 2;
          var n = q;
          q |= 4;
          try {
            ad(t, l);
            var u = Qc,
              i = qs(l.containerInfo),
              c = u.focusedElem,
              f = u.selectionRange;
            if (
              i !== c &&
              c &&
              c.ownerDocument &&
              Ys(c.ownerDocument.documentElement, c)
            ) {
              if (f !== null && ff(c)) {
                var s = f.start,
                  h = f.end;
                if ((h === void 0 && (h = s), "selectionStart" in c))
                  ((c.selectionStart = s),
                    (c.selectionEnd = Math.min(h, c.value.length)));
                else {
                  var v = c.ownerDocument || document,
                    m = (v && v.defaultView) || window;
                  if (m.getSelection) {
                    var g = m.getSelection(),
                      b = c.textContent.length,
                      z = Math.min(f.start, b),
                      Z = f.end === void 0 ? z : Math.min(f.end, b);
                    !g.extend && z > Z && ((i = Z), (Z = z), (z = i));
                    var r = lr(c, z),
                      o = lr(c, Z);
                    if (
                      r &&
                      o &&
                      (g.rangeCount !== 1 ||
                        g.anchorNode !== r.node ||
                        g.anchorOffset !== r.offset ||
                        g.focusNode !== o.node ||
                        g.focusOffset !== o.offset)
                    ) {
                      var d = v.createRange();
                      (d.setStart(r.node, r.offset),
                        g.removeAllRanges(),
                        z > Z
                          ? (g.addRange(d), g.extend(o.node, o.offset))
                          : (d.setEnd(o.node, o.offset), g.addRange(d)));
                    }
                  }
                }
              }
              for (v = [], g = c; (g = g.parentNode); )
                g.nodeType === 1 &&
                  v.push({ element: g, left: g.scrollLeft, top: g.scrollTop });
              for (
                typeof c.focus == "function" && c.focus(), c = 0;
                c < v.length;
                c++
              ) {
                var y = v[c];
                ((y.element.scrollLeft = y.left),
                  (y.element.scrollTop = y.top));
              }
            }
            ((Xu = !!wc), (Qc = wc = null));
          } finally {
            ((q = n), (j.p = e), (x.T = a));
          }
        }
        ((l.current = t), (ml = 2));
      }
    }
    function Sd() {
      if (ml === 2) {
        ml = 0;
        var l = aa,
          t = de,
          a = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || a) {
          ((a = x.T), (x.T = null));
          var e = j.p;
          j.p = 2;
          var n = q;
          q |= 4;
          try {
            $m(l, t.alternate, t);
          } finally {
            ((q = n), (j.p = e), (x.T = a));
          }
        }
        ml = 3;
      }
    }
    function _d() {
      if (ml === 4 || ml === 3) {
        ((ml = 0), F0());
        var l = aa,
          t = de,
          a = Dt,
          e = rd;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? (ml = 5)
          : ((ml = 0), (de = aa = null), zd(l, l.pendingLanes));
        var n = l.pendingLanes;
        if (
          (n === 0 && (ta = null),
          lf(a),
          (t = t.stateNode),
          Ql && typeof Ql.onCommitFiberRoot == "function")
        )
          try {
            Ql.onCommitFiberRoot(
              hn,
              t,
              void 0,
              (t.current.flags & 128) === 128,
            );
          } catch {}
        if (e !== null) {
          ((t = x.T), (n = j.p), (j.p = 2), (x.T = null));
          try {
            for (var u = l.onRecoverableError, i = 0; i < e.length; i++) {
              var c = e[i];
              u(c.value, { componentStack: c.stack });
            }
          } finally {
            ((x.T = t), (j.p = n));
          }
        }
        ((Dt & 3) !== 0 && ai(),
          vt(l),
          (n = l.pendingLanes),
          (a & 261930) !== 0 && (n & 42) !== 0
            ? l === jc
              ? Ie++
              : ((Ie = 0), (jc = l))
            : (Ie = 0),
          En(0, !1));
      }
    }
    function zd(l, t) {
      (l.pooledCacheLanes &= t) === 0 &&
        ((t = l.pooledCache), t != null && ((l.pooledCache = null), _n(t)));
    }
    function ai() {
      return (bd(), Sd(), _d(), xd());
    }
    function xd() {
      if (ml !== 5) return !1;
      var l = aa,
        t = Yc;
      Yc = 0;
      var a = lf(Dt),
        e = x.T,
        n = j.p;
      try {
        ((j.p = 32 > a ? 32 : a), (x.T = null), (a = qc), (qc = null));
        var u = aa,
          i = Dt;
        if (((ml = 0), (de = aa = null), (Dt = 0), (q & 6) !== 0))
          throw Error(p(331));
        var c = q;
        if (
          ((q |= 4),
          cd(u.current),
          nd(u, u.current, i, a),
          (q = c),
          En(0, !1),
          Ql && typeof Ql.onPostCommitFiberRoot == "function")
        )
          try {
            Ql.onPostCommitFiberRoot(hn, u);
          } catch {}
        return !0;
      } finally {
        ((j.p = n), (x.T = e), zd(l, t));
      }
    }
    function Hr(l, t, a) {
      ((t = Pl(a, t)),
        (t = Uc(l.stateNode, t, 2)),
        (l = la(l, t, 2)),
        l !== null && (pn(l, 2), vt(l)));
    }
    function w(l, t, a) {
      if (l.tag === 3) Hr(l, l, a);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            Hr(t, l, a);
            break;
          } else if (t.tag === 1) {
            var e = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof e.componentDidCatch == "function" &&
                (ta === null || !ta.has(e)))
            ) {
              ((l = Pl(a, l)),
                (a = jm(2)),
                (e = la(t, a, 2)),
                e !== null && (Gm(a, e, t, l), pn(e, 2), vt(e)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Wi(l, t, a) {
      var e = l.pingCache;
      if (e === null) {
        e = l.pingCache = new z1();
        var n = new Set();
        e.set(t, n);
      } else ((n = e.get(t)), n === void 0 && ((n = new Set()), e.set(t, n)));
      n.has(a) ||
        ((Yf = !0), n.add(a), (l = N1.bind(null, l, t, a)), t.then(l, l));
    }
    function N1(l, t, a) {
      var e = l.pingCache;
      (e !== null && e.delete(t),
        (l.pingedLanes |= l.suspendedLanes & a),
        (l.warmLanes &= ~a),
        K === l &&
          (H & a) === a &&
          (el === 4 || (el === 3 && (H & 62914560) === H && 300 > wl() - Pu)
            ? (q & 2) === 0 && ve(l, 0)
            : (qf |= a),
          me === H && (me = 0)),
        vt(l));
    }
    function Ed(l, t) {
      (t === 0 && (t = gs()), (l = Da(l, t)), l !== null && (pn(l, t), vt(l)));
    }
    function M1(l) {
      var t = l.memoizedState,
        a = 0;
      (t !== null && (a = t.retryLane), Ed(l, a));
    }
    function O1(l, t) {
      var a = 0;
      switch (l.tag) {
        case 31:
        case 13:
          var e = l.stateNode,
            n = l.memoizedState;
          n !== null && (a = n.retryLane);
          break;
        case 19:
          e = l.stateNode;
          break;
        case 22:
          e = l.stateNode._retryCache;
          break;
        default:
          throw Error(p(314));
      }
      (e !== null && e.delete(t), Ed(l, a));
    }
    function D1(l, t) {
      return Ic(l, t);
    }
    var Hu = null,
      Xa = null,
      Gc = !1,
      Ru = !1,
      Fi = !1,
      Ft = 0;
    function vt(l) {
      (l !== Xa &&
        l.next === null &&
        (Xa === null ? (Hu = Xa = l) : (Xa = Xa.next = l)),
        (Ru = !0),
        Gc || ((Gc = !0), C1()));
    }
    function En(l, t) {
      if (!Fi && Ru) {
        Fi = !0;
        do
          for (var a = !1, e = Hu; e !== null; ) {
            if (!t)
              if (l !== 0) {
                var n = e.pendingLanes;
                if (n === 0) var u = 0;
                else {
                  var i = e.suspendedLanes,
                    c = e.pingedLanes;
                  ((u = (1 << (31 - Zl(42 | l) + 1)) - 1),
                    (u &= n & ~(i & ~c)),
                    (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
                }
                u !== 0 && ((a = !0), Rr(e, u));
              } else
                ((u = H),
                  (u = Qu(
                    e,
                    e === K ? u : 0,
                    e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
                  )),
                  (u & 3) === 0 || yn(e, u) || ((a = !0), Rr(e, u)));
            e = e.next;
          }
        while (a);
        Fi = !1;
      }
    }
    function U1() {
      Td();
    }
    function Td() {
      Ru = Gc = !1;
      var l = 0;
      Ft !== 0 && X1() && (l = Ft);
      for (var t = wl(), a = null, e = Hu; e !== null; ) {
        var n = e.next,
          u = Ad(e, t);
        (u === 0
          ? ((e.next = null),
            a === null ? (Hu = n) : (a.next = n),
            n === null && (Xa = a))
          : ((a = e), (l !== 0 || (u & 3) !== 0) && (Ru = !0)),
          (e = n));
      }
      ((ml !== 0 && ml !== 5) || En(l, !1), Ft !== 0 && (Ft = 0));
    }
    function Ad(l, t) {
      for (
        var a = l.suspendedLanes,
          e = l.pingedLanes,
          n = l.expirationTimes,
          u = l.pendingLanes & -62914561;
        0 < u;
      ) {
        var i = 31 - Zl(u),
          c = 1 << i,
          f = n[i];
        (f === -1
          ? ((c & a) === 0 || (c & e) !== 0) && (n[i] = nv(c, t))
          : f <= t && (l.expiredLanes |= c),
          (u &= ~c));
      }
      if (
        ((t = K),
        (a = H),
        (a = Qu(
          l,
          l === t ? a : 0,
          l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
        )),
        (e = l.callbackNode),
        a === 0 ||
          (l === t && (X === 2 || X === 9)) ||
          l.cancelPendingCommit !== null)
      )
        return (
          e !== null && e !== null && Ti(e),
          (l.callbackNode = null),
          (l.callbackPriority = 0)
        );
      if ((a & 3) === 0 || yn(l, a)) {
        if (((t = a & -a), t === l.callbackPriority)) return t;
        switch ((e !== null && Ti(e), lf(a))) {
          case 2:
          case 8:
            a = ds;
            break;
          case 32:
            a = hu;
            break;
          case 268435456:
            a = vs;
            break;
          default:
            a = hu;
        }
        return (
          (e = Nd.bind(null, l)),
          (a = Ic(a, e)),
          (l.callbackPriority = t),
          (l.callbackNode = a),
          t
        );
      }
      return (
        e !== null && e !== null && Ti(e),
        (l.callbackPriority = 2),
        (l.callbackNode = null),
        2
      );
    }
    function Nd(l, t) {
      if (ml !== 0 && ml !== 5)
        return ((l.callbackNode = null), (l.callbackPriority = 0), null);
      var a = l.callbackNode;
      if (ai() && l.callbackNode !== a) return null;
      var e = H;
      return (
        (e = Qu(
          l,
          l === K ? e : 0,
          l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
        )),
        e === 0
          ? null
          : (md(l, e, t),
            Ad(l, wl()),
            l.callbackNode != null && l.callbackNode === a
              ? Nd.bind(null, l)
              : null)
      );
    }
    function Rr(l, t) {
      if (ai()) return null;
      md(l, t, !0);
    }
    function C1() {
      Q1(function () {
        (q & 6) !== 0 ? Ic(ms, U1) : Td();
      });
    }
    function Gf() {
      if (Ft === 0) {
        var l = oe;
        (l === 0 && ((l = Bn), (Bn <<= 1), (Bn & 261888) === 0 && (Bn = 256)),
          (Ft = l));
      }
      return Ft;
    }
    function Br(l) {
      return l == null || typeof l == "symbol" || typeof l == "boolean"
        ? null
        : typeof l == "function"
          ? l
          : Pn("" + l);
    }
    function Yr(l, t) {
      var a = t.ownerDocument.createElement("input");
      return (
        (a.name = t.name),
        (a.value = t.value),
        l.id && a.setAttribute("form", l.id),
        t.parentNode.insertBefore(a, t),
        (l = new FormData(l)),
        a.parentNode.removeChild(a),
        l
      );
    }
    function H1(l, t, a, e, n) {
      if (t === "submit" && a && a.stateNode === n) {
        var u = Br((n[Rl] || null).action),
          i = e.submitter;
        i &&
          ((t = (t = i[Rl] || null)
            ? Br(t.formAction)
            : i.getAttribute("formAction")),
          t !== null && ((u = t), (i = null)));
        var c = new Zu("action", "action", null, e, n);
        l.push({
          event: c,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (e.defaultPrevented) {
                  if (Ft !== 0) {
                    var f = i ? Yr(n, i) : new FormData(n);
                    Oc(
                      a,
                      { pending: !0, data: f, method: n.method, action: u },
                      null,
                      f,
                    );
                  }
                } else
                  typeof u == "function" &&
                    (c.preventDefault(),
                    (f = i ? Yr(n, i) : new FormData(n)),
                    Oc(
                      a,
                      { pending: !0, data: f, method: n.method, action: u },
                      u,
                      f,
                    ));
              },
              currentTarget: n,
            },
          ],
        });
      }
    }
    for (Jn = 0; Jn < yc.length; Jn++)
      ((kn = yc[Jn]),
        (qr = kn.toLowerCase()),
        (jr = kn[0].toUpperCase() + kn.slice(1)),
        it(qr, "on" + jr));
    var kn, qr, jr, Jn;
    it(Gs, "onAnimationEnd");
    it(Xs, "onAnimationIteration");
    it(ws, "onAnimationStart");
    it("dblclick", "onDoubleClick");
    it("focusin", "onFocus");
    it("focusout", "onBlur");
    it($v, "onTransitionRun");
    it(Iv, "onTransitionStart");
    it(Pv, "onTransitionCancel");
    it(Qs, "onTransitionEnd");
    ce("onMouseEnter", ["mouseout", "mouseover"]);
    ce("onMouseLeave", ["mouseout", "mouseover"]);
    ce("onPointerEnter", ["pointerout", "pointerover"]);
    ce("onPointerLeave", ["pointerout", "pointerover"]);
    Na(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    Na(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    Na("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    Na(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    Na(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    Na(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var rn =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      R1 = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(rn),
      );
    function Md(l, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < l.length; a++) {
        var e = l[a],
          n = e.event;
        e = e.listeners;
        l: {
          var u = void 0;
          if (t)
            for (var i = e.length - 1; 0 <= i; i--) {
              var c = e[i],
                f = c.instance,
                s = c.currentTarget;
              if (((c = c.listener), f !== u && n.isPropagationStopped()))
                break l;
              ((u = c), (n.currentTarget = s));
              try {
                u(n);
              } catch (h) {
                pu(h);
              }
              ((n.currentTarget = null), (u = f));
            }
          else
            for (i = 0; i < e.length; i++) {
              if (
                ((c = e[i]),
                (f = c.instance),
                (s = c.currentTarget),
                (c = c.listener),
                f !== u && n.isPropagationStopped())
              )
                break l;
              ((u = c), (n.currentTarget = s));
              try {
                u(n);
              } catch (h) {
                pu(h);
              }
              ((n.currentTarget = null), (u = f));
            }
        }
      }
    }
    function M(l, t) {
      var a = t[oc];
      a === void 0 && (a = t[oc] = new Set());
      var e = l + "__bubble";
      a.has(e) || (Od(t, l, 2, !1), a.add(e));
    }
    function $i(l, t, a) {
      var e = 0;
      (t && (e |= 4), Od(a, l, e, t));
    }
    var Wn = "_reactListening" + Math.random().toString(36).slice(2);
    function Xf(l) {
      if (!l[Wn]) {
        ((l[Wn] = !0),
          Ss.forEach(function (a) {
            a !== "selectionchange" &&
              (R1.has(a) || $i(a, !1, l), $i(a, !0, l));
          }));
        var t = l.nodeType === 9 ? l : l.ownerDocument;
        t === null || t[Wn] || ((t[Wn] = !0), $i("selectionchange", !1, t));
      }
    }
    function Od(l, t, a, e) {
      switch (Qd(t)) {
        case 2:
          var n = fg;
          break;
        case 8:
          n = og;
          break;
        default:
          n = Lf;
      }
      ((a = n.bind(null, t, a, l)),
        (n = void 0),
        !vc ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (n = !0),
        e
          ? n !== void 0
            ? l.addEventListener(t, a, { capture: !0, passive: n })
            : l.addEventListener(t, a, !0)
          : n !== void 0
            ? l.addEventListener(t, a, { passive: n })
            : l.addEventListener(t, a, !1));
    }
    function Ii(l, t, a, e, n) {
      var u = e;
      if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
        l: for (;;) {
          if (e === null) return;
          var i = e.tag;
          if (i === 3 || i === 4) {
            var c = e.stateNode.containerInfo;
            if (c === n) break;
            if (i === 4)
              for (i = e.return; i !== null; ) {
                var f = i.tag;
                if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                  return;
                i = i.return;
              }
            for (; c !== null; ) {
              if (((i = Za(c)), i === null)) return;
              if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
                e = u = i;
                continue l;
              }
              c = c.parentNode;
            }
          }
          e = e.return;
        }
      Ms(function () {
        var s = u,
          h = ef(a),
          v = [];
        l: {
          var m = Zs.get(l);
          if (m !== void 0) {
            var g = Zu,
              b = l;
            switch (l) {
              case "keypress":
                if (tu(a) === 0) break l;
              case "keydown":
              case "keyup":
                g = Ov;
                break;
              case "focusin":
                ((b = "focus"), (g = Di));
                break;
              case "focusout":
                ((b = "blur"), (g = Di));
                break;
              case "beforeblur":
              case "afterblur":
                g = Di;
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
                g = Vo;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                g = yv;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                g = Cv;
                break;
              case Gs:
              case Xs:
              case ws:
                g = Sv;
                break;
              case Qs:
                g = Rv;
                break;
              case "scroll":
              case "scrollend":
                g = gv;
                break;
              case "wheel":
                g = Yv;
                break;
              case "copy":
              case "cut":
              case "paste":
                g = zv;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                g = Jo;
                break;
              case "toggle":
              case "beforetoggle":
                g = jv;
            }
            var z = (t & 4) !== 0,
              Z = !z && (l === "scroll" || l === "scrollend"),
              r = z ? (m !== null ? m + "Capture" : null) : m;
            z = [];
            for (var o = s, d; o !== null; ) {
              var y = o;
              if (
                ((d = y.stateNode),
                (y = y.tag),
                (y !== 5 && y !== 26 && y !== 27) ||
                  d === null ||
                  r === null ||
                  ((y = tn(o, r)), y != null && z.push(sn(o, y, d))),
                Z)
              )
                break;
              o = o.return;
            }
            0 < z.length &&
              ((m = new g(m, b, null, a, h)),
              v.push({ event: m, listeners: z }));
          }
        }
        if ((t & 7) === 0) {
          l: {
            if (
              ((m = l === "mouseover" || l === "pointerover"),
              (g = l === "mouseout" || l === "pointerout"),
              m &&
                a !== dc &&
                (b = a.relatedTarget || a.fromElement) &&
                (Za(b) || b[ye]))
            )
              break l;
            if (
              (g || m) &&
              ((m =
                h.window === h
                  ? h
                  : (m = h.ownerDocument)
                    ? m.defaultView || m.parentWindow
                    : window),
              g
                ? ((b = a.relatedTarget || a.toElement),
                  (g = s),
                  (b = b ? Za(b) : null),
                  b !== null &&
                    ((Z = gn(b)),
                    (z = b.tag),
                    b !== Z || (z !== 5 && z !== 27 && z !== 6)) &&
                    (b = null))
                : ((g = null), (b = s)),
              g !== b)
            ) {
              if (
                ((z = Vo),
                (y = "onMouseLeave"),
                (r = "onMouseEnter"),
                (o = "mouse"),
                (l === "pointerout" || l === "pointerover") &&
                  ((z = Jo),
                  (y = "onPointerLeave"),
                  (r = "onPointerEnter"),
                  (o = "pointer")),
                (Z = g == null ? m : je(g)),
                (d = b == null ? m : je(b)),
                (m = new z(y, o + "leave", g, a, h)),
                (m.target = Z),
                (m.relatedTarget = d),
                (y = null),
                Za(h) === s &&
                  ((z = new z(r, o + "enter", b, a, h)),
                  (z.target = d),
                  (z.relatedTarget = Z),
                  (y = z)),
                (Z = y),
                g && b)
              )
                t: {
                  for (z = B1, r = g, o = b, d = 0, y = r; y; y = z(y)) d++;
                  y = 0;
                  for (var _ = o; _; _ = z(_)) y++;
                  for (; 0 < d - y; ) ((r = z(r)), d--);
                  for (; 0 < y - d; ) ((o = z(o)), y--);
                  for (; d--; ) {
                    if (r === o || (o !== null && r === o.alternate)) {
                      z = r;
                      break t;
                    }
                    ((r = z(r)), (o = z(o)));
                  }
                  z = null;
                }
              else z = null;
              (g !== null && Gr(v, m, g, z, !1),
                b !== null && Z !== null && Gr(v, Z, b, z, !0));
            }
          }
          l: {
            if (
              ((m = s ? je(s) : window),
              (g = m.nodeName && m.nodeName.toLowerCase()),
              g === "select" || (g === "input" && m.type === "file"))
            )
              var B = $o;
            else if (Fo(m))
              if (Rs) B = kv;
              else {
                B = Kv;
                var S = Vv;
              }
            else
              ((g = m.nodeName),
                !g ||
                g.toLowerCase() !== "input" ||
                (m.type !== "checkbox" && m.type !== "radio")
                  ? s && af(s.elementType) && (B = $o)
                  : (B = Jv));
            if (B && (B = B(l, s))) {
              Hs(v, B, a, h);
              break l;
            }
            (S && S(l, m, s),
              l === "focusout" &&
                s &&
                m.type === "number" &&
                s.memoizedProps.value != null &&
                mc(m, "number", m.value));
          }
          switch (((S = s ? je(s) : window), l)) {
            case "focusin":
              (Fo(S) || S.contentEditable === "true") &&
                ((Ka = S), (gc = s), (Ze = null));
              break;
            case "focusout":
              Ze = gc = Ka = null;
              break;
            case "mousedown":
              hc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((hc = !1), tr(v, a, h));
              break;
            case "selectionchange":
              if (Fv) break;
            case "keydown":
            case "keyup":
              tr(v, a, h);
          }
          var N;
          if (cf)
            l: {
              switch (l) {
                case "compositionstart":
                  var C = "onCompositionStart";
                  break l;
                case "compositionend":
                  C = "onCompositionEnd";
                  break l;
                case "compositionupdate":
                  C = "onCompositionUpdate";
                  break l;
              }
              C = void 0;
            }
          else
            Va
              ? Us(l, a) && (C = "onCompositionEnd")
              : l === "keydown" &&
                a.keyCode === 229 &&
                (C = "onCompositionStart");
          (C &&
            (Ds &&
              a.locale !== "ko" &&
              (Va || C !== "onCompositionStart"
                ? C === "onCompositionEnd" && Va && (N = Os())
                : ((Jt = h),
                  (nf = "value" in Jt ? Jt.value : Jt.textContent),
                  (Va = !0))),
            (S = Bu(s, C)),
            0 < S.length &&
              ((C = new Ko(C, l, null, a, h)),
              v.push({ event: C, listeners: S }),
              N ? (C.data = N) : ((N = Cs(a)), N !== null && (C.data = N)))),
            (N = Xv ? wv(l, a) : Qv(l, a)) &&
              ((C = Bu(s, "onBeforeInput")),
              0 < C.length &&
                ((S = new Ko("onBeforeInput", "beforeinput", null, a, h)),
                v.push({ event: S, listeners: C }),
                (S.data = N))),
            H1(v, l, s, a, h));
        }
        Md(v, t);
      });
    }
    function sn(l, t, a) {
      return { instance: l, listener: t, currentTarget: a };
    }
    function Bu(l, t) {
      for (var a = t + "Capture", e = []; l !== null; ) {
        var n = l,
          u = n.stateNode;
        if (
          ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
            u === null ||
            ((n = tn(l, a)),
            n != null && e.unshift(sn(l, n, u)),
            (n = tn(l, t)),
            n != null && e.push(sn(l, n, u))),
          l.tag === 3)
        )
          return e;
        l = l.return;
      }
      return [];
    }
    function B1(l) {
      if (l === null) return null;
      do l = l.return;
      while (l && l.tag !== 5 && l.tag !== 27);
      return l || null;
    }
    function Gr(l, t, a, e, n) {
      for (var u = t._reactName, i = []; a !== null && a !== e; ) {
        var c = a,
          f = c.alternate,
          s = c.stateNode;
        if (((c = c.tag), f !== null && f === e)) break;
        ((c !== 5 && c !== 26 && c !== 27) ||
          s === null ||
          ((f = s),
          n
            ? ((s = tn(a, u)), s != null && i.unshift(sn(a, s, f)))
            : n || ((s = tn(a, u)), s != null && i.push(sn(a, s, f)))),
          (a = a.return));
      }
      i.length !== 0 && l.push({ event: t, listeners: i });
    }
    var Y1 = /\r\n?/g,
      q1 = /\u0000|\uFFFD/g;
    function Xr(l) {
      return (typeof l == "string" ? l : "" + l)
        .replace(
          Y1,
          `
`,
        )
        .replace(q1, "");
    }
    function Dd(l, t) {
      return ((t = Xr(t)), Xr(l) === t);
    }
    function L(l, t, a, e, n, u) {
      switch (a) {
        case "children":
          typeof e == "string"
            ? t === "body" || (t === "textarea" && e === "") || fe(l, e)
            : (typeof e == "number" || typeof e == "bigint") &&
              t !== "body" &&
              fe(l, "" + e);
          break;
        case "className":
          jn(l, "class", e);
          break;
        case "tabIndex":
          jn(l, "tabindex", e);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          jn(l, a, e);
          break;
        case "style":
          Ns(l, e, u);
          break;
        case "data":
          if (t !== "object") {
            jn(l, "data", e);
            break;
          }
        case "src":
        case "href":
          if (e === "" && (t !== "a" || a !== "href")) {
            l.removeAttribute(a);
            break;
          }
          if (
            e == null ||
            typeof e == "function" ||
            typeof e == "symbol" ||
            typeof e == "boolean"
          ) {
            l.removeAttribute(a);
            break;
          }
          ((e = Pn("" + e)), l.setAttribute(a, e));
          break;
        case "action":
        case "formAction":
          if (typeof e == "function") {
            l.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof u == "function" &&
              (a === "formAction"
                ? (t !== "input" && L(l, t, "name", n.name, n, null),
                  L(l, t, "formEncType", n.formEncType, n, null),
                  L(l, t, "formMethod", n.formMethod, n, null),
                  L(l, t, "formTarget", n.formTarget, n, null))
                : (L(l, t, "encType", n.encType, n, null),
                  L(l, t, "method", n.method, n, null),
                  L(l, t, "target", n.target, n, null)));
          if (e == null || typeof e == "symbol" || typeof e == "boolean") {
            l.removeAttribute(a);
            break;
          }
          ((e = Pn("" + e)), l.setAttribute(a, e));
          break;
        case "onClick":
          e != null && (l.onclick = At);
          break;
        case "onScroll":
          e != null && M("scroll", l);
          break;
        case "onScrollEnd":
          e != null && M("scrollend", l);
          break;
        case "dangerouslySetInnerHTML":
          if (e != null) {
            if (typeof e != "object" || !("__html" in e)) throw Error(p(61));
            if (((a = e.__html), a != null)) {
              if (n.children != null) throw Error(p(60));
              l.innerHTML = a;
            }
          }
          break;
        case "multiple":
          l.multiple = e && typeof e != "function" && typeof e != "symbol";
          break;
        case "muted":
          l.muted = e && typeof e != "function" && typeof e != "symbol";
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
          if (
            e == null ||
            typeof e == "function" ||
            typeof e == "boolean" ||
            typeof e == "symbol"
          ) {
            l.removeAttribute("xlink:href");
            break;
          }
          ((a = Pn("" + e)),
            l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          e != null && typeof e != "function" && typeof e != "symbol"
            ? l.setAttribute(a, "" + e)
            : l.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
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
          e && typeof e != "function" && typeof e != "symbol"
            ? l.setAttribute(a, "")
            : l.removeAttribute(a);
          break;
        case "capture":
        case "download":
          e === !0
            ? l.setAttribute(a, "")
            : e !== !1 &&
                e != null &&
                typeof e != "function" &&
                typeof e != "symbol"
              ? l.setAttribute(a, e)
              : l.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          e != null &&
          typeof e != "function" &&
          typeof e != "symbol" &&
          !isNaN(e) &&
          1 <= e
            ? l.setAttribute(a, e)
            : l.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          e == null ||
          typeof e == "function" ||
          typeof e == "symbol" ||
          isNaN(e)
            ? l.removeAttribute(a)
            : l.setAttribute(a, e);
          break;
        case "popover":
          (M("beforetoggle", l), M("toggle", l), In(l, "popover", e));
          break;
        case "xlinkActuate":
          pt(l, "http://www.w3.org/1999/xlink", "xlink:actuate", e);
          break;
        case "xlinkArcrole":
          pt(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", e);
          break;
        case "xlinkRole":
          pt(l, "http://www.w3.org/1999/xlink", "xlink:role", e);
          break;
        case "xlinkShow":
          pt(l, "http://www.w3.org/1999/xlink", "xlink:show", e);
          break;
        case "xlinkTitle":
          pt(l, "http://www.w3.org/1999/xlink", "xlink:title", e);
          break;
        case "xlinkType":
          pt(l, "http://www.w3.org/1999/xlink", "xlink:type", e);
          break;
        case "xmlBase":
          pt(l, "http://www.w3.org/XML/1998/namespace", "xml:base", e);
          break;
        case "xmlLang":
          pt(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", e);
          break;
        case "xmlSpace":
          pt(l, "http://www.w3.org/XML/1998/namespace", "xml:space", e);
          break;
        case "is":
          In(l, "is", e);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")) &&
            ((a = dv.get(a) || a), In(l, a, e));
      }
    }
    function Xc(l, t, a, e, n, u) {
      switch (a) {
        case "style":
          Ns(l, e, u);
          break;
        case "dangerouslySetInnerHTML":
          if (e != null) {
            if (typeof e != "object" || !("__html" in e)) throw Error(p(61));
            if (((a = e.__html), a != null)) {
              if (n.children != null) throw Error(p(60));
              l.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof e == "string"
            ? fe(l, e)
            : (typeof e == "number" || typeof e == "bigint") && fe(l, "" + e);
          break;
        case "onScroll":
          e != null && M("scroll", l);
          break;
        case "onScrollEnd":
          e != null && M("scrollend", l);
          break;
        case "onClick":
          e != null && (l.onclick = At);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!_s.hasOwnProperty(a))
            l: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((n = a.endsWith("Capture")),
                (t = a.slice(2, n ? a.length - 7 : void 0)),
                (u = l[Rl] || null),
                (u = u != null ? u[a] : null),
                typeof u == "function" && l.removeEventListener(t, u, n),
                typeof e == "function")
              ) {
                (typeof u != "function" &&
                  u !== null &&
                  (a in l
                    ? (l[a] = null)
                    : l.hasAttribute(a) && l.removeAttribute(a)),
                  l.addEventListener(t, e, n));
                break l;
              }
              a in l
                ? (l[a] = e)
                : e === !0
                  ? l.setAttribute(a, "")
                  : In(l, a, e);
            }
      }
    }
    function _l(l, t, a) {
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
          (M("error", l), M("load", l));
          var e = !1,
            n = !1,
            u;
          for (u in a)
            if (a.hasOwnProperty(u)) {
              var i = a[u];
              if (i != null)
                switch (u) {
                  case "src":
                    e = !0;
                    break;
                  case "srcSet":
                    n = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(p(137, t));
                  default:
                    L(l, t, u, i, a, null);
                }
            }
          (n && L(l, t, "srcSet", a.srcSet, a, null),
            e && L(l, t, "src", a.src, a, null));
          return;
        case "input":
          M("invalid", l);
          var c = (u = i = n = null),
            f = null,
            s = null;
          for (e in a)
            if (a.hasOwnProperty(e)) {
              var h = a[e];
              if (h != null)
                switch (e) {
                  case "name":
                    n = h;
                    break;
                  case "type":
                    i = h;
                    break;
                  case "checked":
                    f = h;
                    break;
                  case "defaultChecked":
                    s = h;
                    break;
                  case "value":
                    u = h;
                    break;
                  case "defaultValue":
                    c = h;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (h != null) throw Error(p(137, t));
                    break;
                  default:
                    L(l, t, e, h, a, null);
                }
            }
          Es(l, u, c, f, s, i, n, !1);
          return;
        case "select":
          (M("invalid", l), (e = i = u = null));
          for (n in a)
            if (a.hasOwnProperty(n) && ((c = a[n]), c != null))
              switch (n) {
                case "value":
                  u = c;
                  break;
                case "defaultValue":
                  i = c;
                  break;
                case "multiple":
                  e = c;
                default:
                  L(l, t, n, c, a, null);
              }
          ((t = u),
            (a = i),
            (l.multiple = !!e),
            t != null ? le(l, !!e, t, !1) : a != null && le(l, !!e, a, !0));
          return;
        case "textarea":
          (M("invalid", l), (u = n = e = null));
          for (i in a)
            if (a.hasOwnProperty(i) && ((c = a[i]), c != null))
              switch (i) {
                case "value":
                  e = c;
                  break;
                case "defaultValue":
                  n = c;
                  break;
                case "children":
                  u = c;
                  break;
                case "dangerouslySetInnerHTML":
                  if (c != null) throw Error(p(91));
                  break;
                default:
                  L(l, t, i, c, a, null);
              }
          As(l, e, n, u);
          return;
        case "option":
          for (f in a)
            a.hasOwnProperty(f) &&
              ((e = a[f]), e != null) &&
              (f === "selected"
                ? (l.selected =
                    e && typeof e != "function" && typeof e != "symbol")
                : L(l, t, f, e, a, null));
          return;
        case "dialog":
          (M("beforetoggle", l), M("toggle", l), M("cancel", l), M("close", l));
          break;
        case "iframe":
        case "object":
          M("load", l);
          break;
        case "video":
        case "audio":
          for (e = 0; e < rn.length; e++) M(rn[e], l);
          break;
        case "image":
          (M("error", l), M("load", l));
          break;
        case "details":
          M("toggle", l);
          break;
        case "embed":
        case "source":
        case "link":
          (M("error", l), M("load", l));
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
          for (s in a)
            if (a.hasOwnProperty(s) && ((e = a[s]), e != null))
              switch (s) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(p(137, t));
                default:
                  L(l, t, s, e, a, null);
              }
          return;
        default:
          if (af(t)) {
            for (h in a)
              a.hasOwnProperty(h) &&
                ((e = a[h]), e !== void 0 && Xc(l, t, h, e, a, void 0));
            return;
          }
      }
      for (c in a)
        a.hasOwnProperty(c) &&
          ((e = a[c]), e != null && L(l, t, c, e, a, null));
    }
    function j1(l, t, a, e) {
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
          var n = null,
            u = null,
            i = null,
            c = null,
            f = null,
            s = null,
            h = null;
          for (g in a) {
            var v = a[g];
            if (a.hasOwnProperty(g) && v != null)
              switch (g) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  f = v;
                default:
                  e.hasOwnProperty(g) || L(l, t, g, null, e, v);
              }
          }
          for (var m in e) {
            var g = e[m];
            if (((v = a[m]), e.hasOwnProperty(m) && (g != null || v != null)))
              switch (m) {
                case "type":
                  u = g;
                  break;
                case "name":
                  n = g;
                  break;
                case "checked":
                  s = g;
                  break;
                case "defaultChecked":
                  h = g;
                  break;
                case "value":
                  i = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(p(137, t));
                  break;
                default:
                  g !== v && L(l, t, m, g, e, v);
              }
          }
          sc(l, i, c, f, s, h, u, n);
          return;
        case "select":
          g = i = c = m = null;
          for (u in a)
            if (((f = a[u]), a.hasOwnProperty(u) && f != null))
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  g = f;
                default:
                  e.hasOwnProperty(u) || L(l, t, u, null, e, f);
              }
          for (n in e)
            if (
              ((u = e[n]),
              (f = a[n]),
              e.hasOwnProperty(n) && (u != null || f != null))
            )
              switch (n) {
                case "value":
                  m = u;
                  break;
                case "defaultValue":
                  c = u;
                  break;
                case "multiple":
                  i = u;
                default:
                  u !== f && L(l, t, n, u, e, f);
              }
          ((t = c),
            (a = i),
            (e = g),
            m != null
              ? le(l, !!a, m, !1)
              : !!e != !!a &&
                (t != null ? le(l, !!a, t, !0) : le(l, !!a, a ? [] : "", !1)));
          return;
        case "textarea":
          g = m = null;
          for (c in a)
            if (
              ((n = a[c]),
              a.hasOwnProperty(c) && n != null && !e.hasOwnProperty(c))
            )
              switch (c) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  L(l, t, c, null, e, n);
              }
          for (i in e)
            if (
              ((n = e[i]),
              (u = a[i]),
              e.hasOwnProperty(i) && (n != null || u != null))
            )
              switch (i) {
                case "value":
                  m = n;
                  break;
                case "defaultValue":
                  g = n;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (n != null) throw Error(p(91));
                  break;
                default:
                  n !== u && L(l, t, i, n, e, u);
              }
          Ts(l, m, g);
          return;
        case "option":
          for (var b in a)
            ((m = a[b]),
              a.hasOwnProperty(b) &&
                m != null &&
                !e.hasOwnProperty(b) &&
                (b === "selected"
                  ? (l.selected = !1)
                  : L(l, t, b, null, e, m)));
          for (f in e)
            ((m = e[f]),
              (g = a[f]),
              e.hasOwnProperty(f) &&
                m !== g &&
                (m != null || g != null) &&
                (f === "selected"
                  ? (l.selected =
                      m && typeof m != "function" && typeof m != "symbol")
                  : L(l, t, f, m, e, g)));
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
          for (var z in a)
            ((m = a[z]),
              a.hasOwnProperty(z) &&
                m != null &&
                !e.hasOwnProperty(z) &&
                L(l, t, z, null, e, m));
          for (s in e)
            if (
              ((m = e[s]),
              (g = a[s]),
              e.hasOwnProperty(s) && m !== g && (m != null || g != null))
            )
              switch (s) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(p(137, t));
                  break;
                default:
                  L(l, t, s, m, e, g);
              }
          return;
        default:
          if (af(t)) {
            for (var Z in a)
              ((m = a[Z]),
                a.hasOwnProperty(Z) &&
                  m !== void 0 &&
                  !e.hasOwnProperty(Z) &&
                  Xc(l, t, Z, void 0, e, m));
            for (h in e)
              ((m = e[h]),
                (g = a[h]),
                !e.hasOwnProperty(h) ||
                  m === g ||
                  (m === void 0 && g === void 0) ||
                  Xc(l, t, h, m, e, g));
            return;
          }
      }
      for (var r in a)
        ((m = a[r]),
          a.hasOwnProperty(r) &&
            m != null &&
            !e.hasOwnProperty(r) &&
            L(l, t, r, null, e, m));
      for (v in e)
        ((m = e[v]),
          (g = a[v]),
          !e.hasOwnProperty(v) ||
            m === g ||
            (m == null && g == null) ||
            L(l, t, v, m, e, g));
    }
    function wr(l) {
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
    function G1() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var l = 0, t = 0, a = performance.getEntriesByType("resource"), e = 0;
          e < a.length;
          e++
        ) {
          var n = a[e],
            u = n.transferSize,
            i = n.initiatorType,
            c = n.duration;
          if (u && c && wr(i)) {
            for (i = 0, c = n.responseEnd, e += 1; e < a.length; e++) {
              var f = a[e],
                s = f.startTime;
              if (s > c) break;
              var h = f.transferSize,
                v = f.initiatorType;
              h &&
                wr(v) &&
                ((f = f.responseEnd),
                (i += h * (f < c ? 1 : (c - s) / (f - s))));
            }
            if ((--e, (t += (8 * (u + i)) / (n.duration / 1e3)), l++, 10 < l))
              break;
          }
        }
        if (0 < l) return t / l / 1e6;
      }
      return navigator.connection &&
        ((l = navigator.connection.downlink), typeof l == "number")
        ? l
        : 5;
    }
    var wc = null,
      Qc = null;
    function Yu(l) {
      return l.nodeType === 9 ? l : l.ownerDocument;
    }
    function Qr(l) {
      switch (l) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Ud(l, t) {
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
    function Zc(l, t) {
      return (
        l === "textarea" ||
        l === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        typeof t.children == "bigint" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Pi = null;
    function X1() {
      var l = window.event;
      return l && l.type === "popstate"
        ? l === Pi
          ? !1
          : ((Pi = l), !0)
        : ((Pi = null), !1);
    }
    var Cd = typeof setTimeout == "function" ? setTimeout : void 0,
      w1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
      Zr = typeof Promise == "function" ? Promise : void 0,
      Q1 =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof Zr < "u"
            ? function (l) {
                return Zr.resolve(null).then(l).catch(Z1);
              }
            : Cd;
    function Z1(l) {
      setTimeout(function () {
        throw l;
      });
    }
    function sa(l) {
      return l === "head";
    }
    function Lr(l, t) {
      var a = t,
        e = 0;
      do {
        var n = a.nextSibling;
        if ((l.removeChild(a), n && n.nodeType === 8))
          if (((a = n.data), a === "/$" || a === "/&")) {
            if (e === 0) {
              (l.removeChild(n), he(t));
              return;
            }
            e--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            e++;
          else if (a === "html") Pe(l.ownerDocument.documentElement);
          else if (a === "head") {
            ((a = l.ownerDocument.head), Pe(a));
            for (var u = a.firstChild; u; ) {
              var i = u.nextSibling,
                c = u.nodeName;
              (u[bn] ||
                c === "SCRIPT" ||
                c === "STYLE" ||
                (c === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(u),
                (u = i));
            }
          } else a === "body" && Pe(l.ownerDocument.body);
        a = n;
      } while (a);
      he(t);
    }
    function Vr(l, t) {
      var a = l;
      l = 0;
      do {
        var e = a.nextSibling;
        if (
          (a.nodeType === 1
            ? t
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (t
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          e && e.nodeType === 8)
        )
          if (((a = e.data), a === "/$")) {
            if (l === 0) break;
            l--;
          } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || l++;
        a = e;
      } while (a);
    }
    function Lc(l) {
      var t = l.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var a = t;
        switch (((t = t.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Lc(a), tf(a));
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
    function L1(l, t, a, e) {
      for (; l.nodeType === 1; ) {
        var n = a;
        if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden")) break;
        } else if (e) {
          if (!l[bn])
            switch (t) {
              case "meta":
                if (!l.hasAttribute("itemprop")) break;
                return l;
              case "link":
                if (
                  ((u = l.getAttribute("rel")),
                  u === "stylesheet" && l.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  u !== n.rel ||
                  l.getAttribute("href") !==
                    (n.href == null || n.href === "" ? null : n.href) ||
                  l.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin) ||
                  l.getAttribute("title") !== (n.title == null ? null : n.title)
                )
                  break;
                return l;
              case "style":
                if (l.hasAttribute("data-precedence")) break;
                return l;
              case "script":
                if (
                  ((u = l.getAttribute("src")),
                  (u !== (n.src == null ? null : n.src) ||
                    l.getAttribute("type") !==
                      (n.type == null ? null : n.type) ||
                    l.getAttribute("crossorigin") !==
                      (n.crossOrigin == null ? null : n.crossOrigin)) &&
                    u &&
                    l.hasAttribute("async") &&
                    !l.hasAttribute("itemprop"))
                )
                  break;
                return l;
              default:
                return l;
            }
        } else if (t === "input" && l.type === "hidden") {
          var u = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && l.getAttribute("name") === u) return l;
        } else return l;
        if (((l = at(l.nextSibling)), l === null)) break;
      }
      return null;
    }
    function V1(l, t, a) {
      if (t === "") return null;
      for (; l.nodeType !== 3; )
        if (
          ((l.nodeType !== 1 ||
            l.nodeName !== "INPUT" ||
            l.type !== "hidden") &&
            !a) ||
          ((l = at(l.nextSibling)), l === null)
        )
          return null;
      return l;
    }
    function Hd(l, t) {
      for (; l.nodeType !== 8; )
        if (
          ((l.nodeType !== 1 ||
            l.nodeName !== "INPUT" ||
            l.type !== "hidden") &&
            !t) ||
          ((l = at(l.nextSibling)), l === null)
        )
          return null;
      return l;
    }
    function Vc(l) {
      return l.data === "$?" || l.data === "$~";
    }
    function Kc(l) {
      return (
        l.data === "$!" ||
        (l.data === "$?" && l.ownerDocument.readyState !== "loading")
      );
    }
    function K1(l, t) {
      var a = l.ownerDocument;
      if (l.data === "$~") l._reactRetry = t;
      else if (l.data !== "$?" || a.readyState !== "loading") t();
      else {
        var e = function () {
          (t(), a.removeEventListener("DOMContentLoaded", e));
        };
        (a.addEventListener("DOMContentLoaded", e), (l._reactRetry = e));
      }
    }
    function at(l) {
      for (; l != null; l = l.nextSibling) {
        var t = l.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = l.data),
            t === "$" ||
              t === "$!" ||
              t === "$?" ||
              t === "$~" ||
              t === "&" ||
              t === "F!" ||
              t === "F")
          )
            break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return l;
    }
    var Jc = null;
    function Kr(l) {
      l = l.nextSibling;
      for (var t = 0; l; ) {
        if (l.nodeType === 8) {
          var a = l.data;
          if (a === "/$" || a === "/&") {
            if (t === 0) return at(l.nextSibling);
            t--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              t++;
        }
        l = l.nextSibling;
      }
      return null;
    }
    function Jr(l) {
      l = l.previousSibling;
      for (var t = 0; l; ) {
        if (l.nodeType === 8) {
          var a = l.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (t === 0) return l;
            t--;
          } else (a !== "/$" && a !== "/&") || t++;
        }
        l = l.previousSibling;
      }
      return null;
    }
    function Rd(l, t, a) {
      switch (((t = Yu(a)), l)) {
        case "html":
          if (((l = t.documentElement), !l)) throw Error(p(452));
          return l;
        case "head":
          if (((l = t.head), !l)) throw Error(p(453));
          return l;
        case "body":
          if (((l = t.body), !l)) throw Error(p(454));
          return l;
        default:
          throw Error(p(451));
      }
    }
    function Pe(l) {
      for (var t = l.attributes; t.length; ) l.removeAttributeNode(t[0]);
      tf(l);
    }
    var et = new Map(),
      kr = new Set();
    function qu(l) {
      return typeof l.getRootNode == "function"
        ? l.getRootNode()
        : l.nodeType === 9
          ? l
          : l.ownerDocument;
    }
    var Yt = j.d;
    j.d = { f: J1, r: k1, D: W1, C: F1, L: $1, m: I1, X: lg, S: P1, M: tg };
    function J1() {
      var l = Yt.f(),
        t = li();
      return l || t;
    }
    function k1(l) {
      var t = pe(l);
      t !== null && t.tag === 5 && t.type === "form" ? Nm(t) : Yt.r(l);
    }
    var ze = typeof document > "u" ? null : document;
    function Bd(l, t, a) {
      var e = ze;
      if (e && typeof t == "string" && t) {
        var n = Il(t);
        ((n = 'link[rel="' + l + '"][href="' + n + '"]'),
          typeof a == "string" && (n += '[crossorigin="' + a + '"]'),
          kr.has(n) ||
            (kr.add(n),
            (l = { rel: l, crossOrigin: a, href: t }),
            e.querySelector(n) === null &&
              ((t = e.createElement("link")),
              _l(t, "link", l),
              gl(t),
              e.head.appendChild(t))));
      }
    }
    function W1(l) {
      (Yt.D(l), Bd("dns-prefetch", l, null));
    }
    function F1(l, t) {
      (Yt.C(l, t), Bd("preconnect", l, t));
    }
    function $1(l, t, a) {
      Yt.L(l, t, a);
      var e = ze;
      if (e && l && t) {
        var n = 'link[rel="preload"][as="' + Il(t) + '"]';
        t === "image" && a && a.imageSrcSet
          ? ((n += '[imagesrcset="' + Il(a.imageSrcSet) + '"]'),
            typeof a.imageSizes == "string" &&
              (n += '[imagesizes="' + Il(a.imageSizes) + '"]'))
          : (n += '[href="' + Il(l) + '"]');
        var u = n;
        switch (t) {
          case "style":
            u = ge(l);
            break;
          case "script":
            u = xe(l);
        }
        et.has(u) ||
          ((l = I(
            {
              rel: "preload",
              href: t === "image" && a && a.imageSrcSet ? void 0 : l,
              as: t,
            },
            a,
          )),
          et.set(u, l),
          e.querySelector(n) !== null ||
            (t === "style" && e.querySelector(Tn(u))) ||
            (t === "script" && e.querySelector(An(u))) ||
            ((t = e.createElement("link")),
            _l(t, "link", l),
            gl(t),
            e.head.appendChild(t)));
      }
    }
    function I1(l, t) {
      Yt.m(l, t);
      var a = ze;
      if (a && l) {
        var e = t && typeof t.as == "string" ? t.as : "script",
          n =
            'link[rel="modulepreload"][as="' +
            Il(e) +
            '"][href="' +
            Il(l) +
            '"]',
          u = n;
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = xe(l);
        }
        if (
          !et.has(u) &&
          ((l = I({ rel: "modulepreload", href: l }, t)),
          et.set(u, l),
          a.querySelector(n) === null)
        ) {
          switch (e) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(An(u))) return;
          }
          ((e = a.createElement("link")),
            _l(e, "link", l),
            gl(e),
            a.head.appendChild(e));
        }
      }
    }
    function P1(l, t, a) {
      Yt.S(l, t, a);
      var e = ze;
      if (e && l) {
        var n = Pa(e).hoistableStyles,
          u = ge(l);
        t = t || "default";
        var i = n.get(u);
        if (!i) {
          var c = { loading: 0, preload: null };
          if ((i = e.querySelector(Tn(u)))) c.loading = 5;
          else {
            ((l = I({ rel: "stylesheet", href: l, "data-precedence": t }, a)),
              (a = et.get(u)) && wf(l, a));
            var f = (i = e.createElement("link"));
            (gl(f),
              _l(f, "link", l),
              (f._p = new Promise(function (s, h) {
                ((f.onload = s), (f.onerror = h));
              })),
              f.addEventListener("load", function () {
                c.loading |= 1;
              }),
              f.addEventListener("error", function () {
                c.loading |= 2;
              }),
              (c.loading |= 4),
              ou(i, t, e));
          }
          ((i = { type: "stylesheet", instance: i, count: 1, state: c }),
            n.set(u, i));
        }
      }
    }
    function lg(l, t) {
      Yt.X(l, t);
      var a = ze;
      if (a && l) {
        var e = Pa(a).hoistableScripts,
          n = xe(l),
          u = e.get(n);
        u ||
          ((u = a.querySelector(An(n))),
          u ||
            ((l = I({ src: l, async: !0 }, t)),
            (t = et.get(n)) && Qf(l, t),
            (u = a.createElement("script")),
            gl(u),
            _l(u, "link", l),
            a.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          e.set(n, u));
      }
    }
    function tg(l, t) {
      Yt.M(l, t);
      var a = ze;
      if (a && l) {
        var e = Pa(a).hoistableScripts,
          n = xe(l),
          u = e.get(n);
        u ||
          ((u = a.querySelector(An(n))),
          u ||
            ((l = I({ src: l, async: !0, type: "module" }, t)),
            (t = et.get(n)) && Qf(l, t),
            (u = a.createElement("script")),
            gl(u),
            _l(u, "link", l),
            a.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          e.set(n, u));
      }
    }
    function Wr(l, t, a, e) {
      var n = (n = $t.current) ? qu(n) : null;
      if (!n) throw Error(p(446));
      switch (l) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string"
            ? ((t = ge(a.href)),
              (a = Pa(n).hoistableStyles),
              (e = a.get(t)),
              e ||
                ((e = { type: "style", instance: null, count: 0, state: null }),
                a.set(t, e)),
              e)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href == "string" &&
            typeof a.precedence == "string"
          ) {
            l = ge(a.href);
            var u = Pa(n).hoistableStyles,
              i = u.get(l);
            if (
              (i ||
                ((n = n.ownerDocument || n),
                (i = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                u.set(l, i),
                (u = n.querySelector(Tn(l))) &&
                  !u._p &&
                  ((i.instance = u), (i.state.loading = 5)),
                et.has(l) ||
                  ((a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy,
                  }),
                  et.set(l, a),
                  u || ag(n, l, a, i.state))),
              t && e === null)
            )
              throw Error(p(528, ""));
            return i;
          }
          if (t && e !== null) throw Error(p(529, ""));
          return null;
        case "script":
          return (
            (t = a.async),
            (a = a.src),
            typeof a == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
              ? ((t = xe(a)),
                (a = Pa(n).hoistableScripts),
                (e = a.get(t)),
                e ||
                  ((e = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  a.set(t, e)),
                e)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(p(444, l));
      }
    }
    function ge(l) {
      return 'href="' + Il(l) + '"';
    }
    function Tn(l) {
      return 'link[rel="stylesheet"][' + l + "]";
    }
    function Yd(l) {
      return I({}, l, { "data-precedence": l.precedence, precedence: null });
    }
    function ag(l, t, a, e) {
      l.querySelector('link[rel="preload"][as="style"][' + t + "]")
        ? (e.loading = 1)
        : ((t = l.createElement("link")),
          (e.preload = t),
          t.addEventListener("load", function () {
            return (e.loading |= 1);
          }),
          t.addEventListener("error", function () {
            return (e.loading |= 2);
          }),
          _l(t, "link", a),
          gl(t),
          l.head.appendChild(t));
    }
    function xe(l) {
      return '[src="' + Il(l) + '"]';
    }
    function An(l) {
      return "script[async]" + l;
    }
    function Fr(l, t, a) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case "style":
            var e = l.querySelector('style[data-href~="' + Il(a.href) + '"]');
            if (e) return ((t.instance = e), gl(e), e);
            var n = I({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (e = (l.ownerDocument || l).createElement("style")),
              gl(e),
              _l(e, "style", n),
              ou(e, a.precedence, l),
              (t.instance = e)
            );
          case "stylesheet":
            n = ge(a.href);
            var u = l.querySelector(Tn(n));
            if (u) return ((t.state.loading |= 4), (t.instance = u), gl(u), u);
            ((e = Yd(a)),
              (n = et.get(n)) && wf(e, n),
              (u = (l.ownerDocument || l).createElement("link")),
              gl(u));
            var i = u;
            return (
              (i._p = new Promise(function (c, f) {
                ((i.onload = c), (i.onerror = f));
              })),
              _l(u, "link", e),
              (t.state.loading |= 4),
              ou(u, a.precedence, l),
              (t.instance = u)
            );
          case "script":
            return (
              (u = xe(a.src)),
              (n = l.querySelector(An(u)))
                ? ((t.instance = n), gl(n), n)
                : ((e = a),
                  (n = et.get(u)) && ((e = I({}, a)), Qf(e, n)),
                  (l = l.ownerDocument || l),
                  (n = l.createElement("script")),
                  gl(n),
                  _l(n, "link", e),
                  l.head.appendChild(n),
                  (t.instance = n))
            );
          case "void":
            return null;
          default:
            throw Error(p(443, t.type));
        }
      else
        t.type === "stylesheet" &&
          (t.state.loading & 4) === 0 &&
          ((e = t.instance), (t.state.loading |= 4), ou(e, a.precedence, l));
      return t.instance;
    }
    function ou(l, t, a) {
      for (
        var e = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          n = e.length ? e[e.length - 1] : null,
          u = n,
          i = 0;
        i < e.length;
        i++
      ) {
        var c = e[i];
        if (c.dataset.precedence === t) u = c;
        else if (u !== n) break;
      }
      u
        ? u.parentNode.insertBefore(l, u.nextSibling)
        : ((t = a.nodeType === 9 ? a.head : a),
          t.insertBefore(l, t.firstChild));
    }
    function wf(l, t) {
      (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
        l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
        l.title == null && (l.title = t.title));
    }
    function Qf(l, t) {
      (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
        l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
        l.integrity == null && (l.integrity = t.integrity));
    }
    var ru = null;
    function $r(l, t, a) {
      if (ru === null) {
        var e = new Map(),
          n = (ru = new Map());
        n.set(a, e);
      } else ((n = ru), (e = n.get(a)), e || ((e = new Map()), n.set(a, e)));
      if (e.has(l)) return e;
      for (
        e.set(l, null), a = a.getElementsByTagName(l), n = 0;
        n < a.length;
        n++
      ) {
        var u = a[n];
        if (
          !(
            u[bn] ||
            u[pl] ||
            (l === "link" && u.getAttribute("rel") === "stylesheet")
          ) &&
          u.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var i = u.getAttribute(t) || "";
          i = l + i;
          var c = e.get(i);
          c ? c.push(u) : e.set(i, [u]);
        }
      }
      return e;
    }
    function Ir(l, t, a) {
      ((l = l.ownerDocument || l),
        l.head.insertBefore(
          a,
          t === "title" ? l.querySelector("head > title") : null,
        ));
    }
    function eg(l, t, a) {
      if (a === 1 || t.itemProp != null) return !1;
      switch (l) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof t.precedence != "string" ||
            typeof t.href != "string" ||
            t.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof t.rel != "string" ||
            typeof t.href != "string" ||
            t.href === "" ||
            t.onLoad ||
            t.onError
          )
            break;
          return t.rel === "stylesheet"
            ? ((l = t.disabled), typeof t.precedence == "string" && l == null)
            : !0;
        case "script":
          if (
            t.async &&
            typeof t.async != "function" &&
            typeof t.async != "symbol" &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function qd(l) {
      return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
    }
    function ng(l, t, a, e) {
      if (
        a.type === "stylesheet" &&
        (typeof e.media != "string" || matchMedia(e.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var n = ge(e.href),
            u = t.querySelector(Tn(n));
          if (u) {
            ((t = u._p),
              t !== null &&
                typeof t == "object" &&
                typeof t.then == "function" &&
                (l.count++, (l = ju.bind(l)), t.then(l, l)),
              (a.state.loading |= 4),
              (a.instance = u),
              gl(u));
            return;
          }
          ((u = t.ownerDocument || t),
            (e = Yd(e)),
            (n = et.get(n)) && wf(e, n),
            (u = u.createElement("link")),
            gl(u));
          var i = u;
          ((i._p = new Promise(function (c, f) {
            ((i.onload = c), (i.onerror = f));
          })),
            _l(u, "link", e),
            (a.instance = u));
        }
        (l.stylesheets === null && (l.stylesheets = new Map()),
          l.stylesheets.set(a, t),
          (t = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (l.count++,
            (a = ju.bind(l)),
            t.addEventListener("load", a),
            t.addEventListener("error", a)));
      }
    }
    var lc = 0;
    function ug(l, t) {
      return (
        l.stylesheets && l.count === 0 && su(l, l.stylesheets),
        0 < l.count || 0 < l.imgCount
          ? function (a) {
              var e = setTimeout(function () {
                if ((l.stylesheets && su(l, l.stylesheets), l.unsuspend)) {
                  var u = l.unsuspend;
                  ((l.unsuspend = null), u());
                }
              }, 6e4 + t);
              0 < l.imgBytes && lc === 0 && (lc = 62500 * G1());
              var n = setTimeout(
                function () {
                  if (
                    ((l.waitingForImages = !1),
                    l.count === 0 &&
                      (l.stylesheets && su(l, l.stylesheets), l.unsuspend))
                  ) {
                    var u = l.unsuspend;
                    ((l.unsuspend = null), u());
                  }
                },
                (l.imgBytes > lc ? 50 : 800) + t,
              );
              return (
                (l.unsuspend = a),
                function () {
                  ((l.unsuspend = null), clearTimeout(e), clearTimeout(n));
                }
              );
            }
          : null
      );
    }
    function ju() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) su(this, this.stylesheets);
        else if (this.unsuspend) {
          var l = this.unsuspend;
          ((this.unsuspend = null), l());
        }
      }
    }
    var Gu = null;
    function su(l, t) {
      ((l.stylesheets = null),
        l.unsuspend !== null &&
          (l.count++,
          (Gu = new Map()),
          t.forEach(ig, l),
          (Gu = null),
          ju.call(l)));
    }
    function ig(l, t) {
      if (!(t.state.loading & 4)) {
        var a = Gu.get(l);
        if (a) var e = a.get(null);
        else {
          ((a = new Map()), Gu.set(l, a));
          for (
            var n = l.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              u = 0;
            u < n.length;
            u++
          ) {
            var i = n[u];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
              (a.set(i.dataset.precedence, i), (e = i));
          }
          e && a.set(null, e);
        }
        ((n = t.instance),
          (i = n.getAttribute("data-precedence")),
          (u = a.get(i) || e),
          u === e && a.set(null, n),
          a.set(i, n),
          this.count++,
          (e = ju.bind(this)),
          n.addEventListener("load", e),
          n.addEventListener("error", e),
          u
            ? u.parentNode.insertBefore(n, u.nextSibling)
            : ((l = l.nodeType === 9 ? l.head : l),
              l.insertBefore(n, l.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var mn = {
      $$typeof: Tt,
      Provider: null,
      Consumer: null,
      _currentValue: ya,
      _currentValue2: ya,
      _threadCount: 0,
    };
    function cg(l, t, a, e, n, u, i, c, f) {
      ((this.tag = 1),
        (this.containerInfo = l),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = Ai(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Ai(0)),
        (this.hiddenUpdates = Ai(null)),
        (this.identifierPrefix = e),
        (this.onUncaughtError = n),
        (this.onCaughtError = u),
        (this.onRecoverableError = i),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = f),
        (this.incompleteTransitions = new Map()));
    }
    function jd(l, t, a, e, n, u, i, c, f, s, h, v) {
      return (
        (l = new cg(l, t, a, i, f, s, h, v, c)),
        (t = 1),
        u === !0 && (t |= 24),
        (u = Gl(3, null, null, t)),
        (l.current = u),
        (u.stateNode = l),
        (t = vf()),
        t.refCount++,
        (l.pooledCache = t),
        t.refCount++,
        (u.memoizedState = { element: e, isDehydrated: a, cache: t }),
        yf(u),
        l
      );
    }
    function Gd(l) {
      return l ? ((l = Wa), l) : Wa;
    }
    function Xd(l, t, a, e, n, u) {
      ((n = Gd(n)),
        e.context === null ? (e.context = n) : (e.pendingContext = n),
        (e = Pt(t)),
        (e.payload = { element: a }),
        (u = u === void 0 ? null : u),
        u !== null && (e.callback = u),
        (a = la(l, e, t)),
        a !== null && (Hl(a, l, t), Ve(a, l, t)));
    }
    function Pr(l, t) {
      if (((l = l.memoizedState), l !== null && l.dehydrated !== null)) {
        var a = l.retryLane;
        l.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function Zf(l, t) {
      (Pr(l, t), (l = l.alternate) && Pr(l, t));
    }
    function wd(l) {
      if (l.tag === 13 || l.tag === 31) {
        var t = Da(l, 67108864);
        (t !== null && Hl(t, l, 67108864), Zf(l, 67108864));
      }
    }
    function ls(l) {
      if (l.tag === 13 || l.tag === 31) {
        var t = Ll();
        t = Pc(t);
        var a = Da(l, t);
        (a !== null && Hl(a, l, t), Zf(l, t));
      }
    }
    var Xu = !0;
    function fg(l, t, a, e) {
      var n = x.T;
      x.T = null;
      var u = j.p;
      try {
        ((j.p = 2), Lf(l, t, a, e));
      } finally {
        ((j.p = u), (x.T = n));
      }
    }
    function og(l, t, a, e) {
      var n = x.T;
      x.T = null;
      var u = j.p;
      try {
        ((j.p = 8), Lf(l, t, a, e));
      } finally {
        ((j.p = u), (x.T = n));
      }
    }
    function Lf(l, t, a, e) {
      if (Xu) {
        var n = kc(e);
        if (n === null) (Ii(l, t, e, wu, a), ts(l, e));
        else if (sg(n, l, t, a, e)) e.stopPropagation();
        else if ((ts(l, e), t & 4 && -1 < rg.indexOf(l))) {
          for (; n !== null; ) {
            var u = pe(n);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (
                    ((u = u.stateNode), u.current.memoizedState.isDehydrated)
                  ) {
                    var i = va(u.pendingLanes);
                    if (i !== 0) {
                      var c = u;
                      for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                        var f = 1 << (31 - Zl(i));
                        ((c.entanglements[1] |= f), (i &= ~f));
                      }
                      (vt(u), (q & 6) === 0 && ((Du = wl() + 500), En(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((c = Da(u, 2)), c !== null && Hl(c, u, 2), li(), Zf(u, 2));
              }
            if (((u = kc(e)), u === null && Ii(l, t, e, wu, a), u === n)) break;
            n = u;
          }
          n !== null && e.stopPropagation();
        } else Ii(l, t, e, null, a);
      }
    }
    function kc(l) {
      return ((l = ef(l)), Vf(l));
    }
    var wu = null;
    function Vf(l) {
      if (((wu = null), (l = Za(l)), l !== null)) {
        var t = gn(l);
        if (t === null) l = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (((l = cs(t)), l !== null)) return l;
            l = null;
          } else if (a === 31) {
            if (((l = fs(t)), l !== null)) return l;
            l = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            l = null;
          } else t !== l && (l = null);
        }
      }
      return ((wu = l), null);
    }
    function Qd(l) {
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
        case "resize":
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
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch ($0()) {
            case ms:
              return 2;
            case ds:
              return 8;
            case hu:
            case I0:
              return 32;
            case vs:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Wc = !1,
      ea = null,
      na = null,
      ua = null,
      dn = new Map(),
      vn = new Map(),
      Vt = [],
      rg =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function ts(l, t) {
      switch (l) {
        case "focusin":
        case "focusout":
          ea = null;
          break;
        case "dragenter":
        case "dragleave":
          na = null;
          break;
        case "mouseover":
        case "mouseout":
          ua = null;
          break;
        case "pointerover":
        case "pointerout":
          dn.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          vn.delete(t.pointerId);
      }
    }
    function Re(l, t, a, e, n, u) {
      return l === null || l.nativeEvent !== u
        ? ((l = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: e,
            nativeEvent: u,
            targetContainers: [n],
          }),
          t !== null && ((t = pe(t)), t !== null && wd(t)),
          l)
        : ((l.eventSystemFlags |= e),
          (t = l.targetContainers),
          n !== null && t.indexOf(n) === -1 && t.push(n),
          l);
    }
    function sg(l, t, a, e, n) {
      switch (t) {
        case "focusin":
          return ((ea = Re(ea, l, t, a, e, n)), !0);
        case "dragenter":
          return ((na = Re(na, l, t, a, e, n)), !0);
        case "mouseover":
          return ((ua = Re(ua, l, t, a, e, n)), !0);
        case "pointerover":
          var u = n.pointerId;
          return (dn.set(u, Re(dn.get(u) || null, l, t, a, e, n)), !0);
        case "gotpointercapture":
          return (
            (u = n.pointerId),
            vn.set(u, Re(vn.get(u) || null, l, t, a, e, n)),
            !0
          );
      }
      return !1;
    }
    function Zd(l) {
      var t = Za(l.target);
      if (t !== null) {
        var a = gn(t);
        if (a !== null) {
          if (((t = a.tag), t === 13)) {
            if (((t = cs(a)), t !== null)) {
              ((l.blockedOn = t),
                jo(l.priority, function () {
                  ls(a);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = fs(a)), t !== null)) {
              ((l.blockedOn = t),
                jo(l.priority, function () {
                  ls(a);
                }));
              return;
            }
          } else if (
            t === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      l.blockedOn = null;
    }
    function mu(l) {
      if (l.blockedOn !== null) return !1;
      for (var t = l.targetContainers; 0 < t.length; ) {
        var a = kc(l.nativeEvent);
        if (a === null) {
          a = l.nativeEvent;
          var e = new a.constructor(a.type, a);
          ((dc = e), a.target.dispatchEvent(e), (dc = null));
        } else return ((t = pe(a)), t !== null && wd(t), (l.blockedOn = a), !1);
        t.shift();
      }
      return !0;
    }
    function as(l, t, a) {
      mu(l) && a.delete(t);
    }
    function mg() {
      ((Wc = !1),
        ea !== null && mu(ea) && (ea = null),
        na !== null && mu(na) && (na = null),
        ua !== null && mu(ua) && (ua = null),
        dn.forEach(as),
        vn.forEach(as));
    }
    function Fn(l, t) {
      l.blockedOn === t &&
        ((l.blockedOn = null),
        Wc ||
          ((Wc = !0),
          dl.unstable_scheduleCallback(dl.unstable_NormalPriority, mg)));
    }
    var $n = null;
    function es(l) {
      $n !== l &&
        (($n = l),
        dl.unstable_scheduleCallback(dl.unstable_NormalPriority, function () {
          $n === l && ($n = null);
          for (var t = 0; t < l.length; t += 3) {
            var a = l[t],
              e = l[t + 1],
              n = l[t + 2];
            if (typeof e != "function") {
              if (Vf(e || a) === null) continue;
              break;
            }
            var u = pe(a);
            u !== null &&
              (l.splice(t, 3),
              (t -= 3),
              Oc(
                u,
                { pending: !0, data: n, method: a.method, action: e },
                e,
                n,
              ));
          }
        }));
    }
    function he(l) {
      function t(f) {
        return Fn(f, l);
      }
      (ea !== null && Fn(ea, l),
        na !== null && Fn(na, l),
        ua !== null && Fn(ua, l),
        dn.forEach(t),
        vn.forEach(t));
      for (var a = 0; a < Vt.length; a++) {
        var e = Vt[a];
        e.blockedOn === l && (e.blockedOn = null);
      }
      for (; 0 < Vt.length && ((a = Vt[0]), a.blockedOn === null); )
        (Zd(a), a.blockedOn === null && Vt.shift());
      if (((a = (l.ownerDocument || l).$$reactFormReplay), a != null))
        for (e = 0; e < a.length; e += 3) {
          var n = a[e],
            u = a[e + 1],
            i = n[Rl] || null;
          if (typeof u == "function") i || es(a);
          else if (i) {
            var c = null;
            if (u && u.hasAttribute("formAction")) {
              if (((n = u), (i = u[Rl] || null))) c = i.formAction;
              else if (Vf(n) !== null) continue;
            } else c = i.action;
            (typeof c == "function"
              ? (a[e + 1] = c)
              : (a.splice(e, 3), (e -= 3)),
              es(a));
          }
        }
    }
    function Ld() {
      function l(u) {
        u.canIntercept &&
          u.info === "react-transition" &&
          u.intercept({
            handler: function () {
              return new Promise(function (i) {
                return (n = i);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        (n !== null && (n(), (n = null)), e || setTimeout(a, 20));
      }
      function a() {
        if (!e && !navigation.transition) {
          var u = navigation.currentEntry;
          u &&
            u.url != null &&
            navigation.navigate(u.url, {
              state: u.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var e = !1,
          n = null;
        return (
          navigation.addEventListener("navigate", l),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(a, 100),
          function () {
            ((e = !0),
              navigation.removeEventListener("navigate", l),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              n !== null && (n(), (n = null)));
          }
        );
      }
    }
    function Kf(l) {
      this._internalRoot = l;
    }
    ei.prototype.render = Kf.prototype.render = function (l) {
      var t = this._internalRoot;
      if (t === null) throw Error(p(409));
      var a = t.current,
        e = Ll();
      Xd(a, e, l, t, null, null);
    };
    ei.prototype.unmount = Kf.prototype.unmount = function () {
      var l = this._internalRoot;
      if (l !== null) {
        this._internalRoot = null;
        var t = l.containerInfo;
        (Xd(l.current, 2, null, l, null, null), li(), (t[ye] = null));
      }
    };
    function ei(l) {
      this._internalRoot = l;
    }
    ei.prototype.unstable_scheduleHydration = function (l) {
      if (l) {
        var t = bs();
        l = { blockedOn: null, target: l, priority: t };
        for (var a = 0; a < Vt.length && t !== 0 && t < Vt[a].priority; a++);
        (Vt.splice(a, 0, l), a === 0 && Zd(l));
      }
    };
    var ns = us.version;
    if (ns !== "19.2.4") throw Error(p(527, ns, "19.2.4"));
    j.findDOMNode = function (l) {
      var t = l._reactInternals;
      if (t === void 0)
        throw typeof l.render == "function"
          ? Error(p(188))
          : ((l = Object.keys(l).join(",")), Error(p(268, l)));
      return (
        (l = L0(t)),
        (l = l !== null ? os(l) : null),
        (l = l === null ? null : l.stateNode),
        l
      );
    };
    var dg = {
      bundleType: 0,
      version: "19.2.4",
      rendererPackageName: "react-dom",
      currentDispatcherRef: x,
      reconcilerVersion: "19.2.4",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Be = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Be.isDisabled && Be.supportsFiber)
    )
      try {
        ((hn = Be.inject(dg)), (Ql = Be));
      } catch {}
    var Be;
    ni.createRoot = function (l, t) {
      if (!is(l)) throw Error(p(299));
      var a = !1,
        e = "",
        n = Bm,
        u = Ym,
        i = qm;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (e = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (u = t.onCaughtError),
          t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        (t = jd(l, 1, !1, null, null, a, e, null, n, u, i, Ld)),
        (l[ye] = t.current),
        Xf(l),
        new Kf(t)
      );
    };
    ni.hydrateRoot = function (l, t, a) {
      if (!is(l)) throw Error(p(299));
      var e = !1,
        n = "",
        u = Bm,
        i = Ym,
        c = qm,
        f = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (e = !0),
          a.identifierPrefix !== void 0 && (n = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (u = a.onUncaughtError),
          a.onCaughtError !== void 0 && (i = a.onCaughtError),
          a.onRecoverableError !== void 0 && (c = a.onRecoverableError),
          a.formState !== void 0 && (f = a.formState)),
        (t = jd(l, 1, !0, t, a ?? null, e, n, f, u, i, c, Ld)),
        (t.context = Gd(null)),
        (a = t.current),
        (e = Ll()),
        (e = Pc(e)),
        (n = Pt(e)),
        (n.callback = null),
        la(a, n, e),
        (a = e),
        (t.current.lanes = a),
        pn(t, a),
        vt(t),
        (l[ye] = t.current),
        Xf(l),
        new ei(t)
      );
    };
    ni.version = "19.2.4";
  });
  var kd = ct((Ug, Jd) => {
    "use strict";
    function Kd() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kd);
        } catch (l) {
          console.error(l);
        }
    }
    (Kd(), (Jd.exports = Vd()));
  });
  var Fd = ct((ui) => {
    "use strict";
    var vg = Symbol.for("react.transitional.element"),
      gg = Symbol.for("react.fragment");
    function Wd(l, t, a) {
      var e = null;
      if (
        (a !== void 0 && (e = "" + a),
        t.key !== void 0 && (e = "" + t.key),
        "key" in t)
      ) {
        a = {};
        for (var n in t) n !== "key" && (a[n] = t[n]);
      } else a = t;
      return (
        (t = a.ref),
        {
          $$typeof: vg,
          type: l,
          key: e,
          ref: t !== void 0 ? t : null,
          props: a,
        }
      );
    }
    ui.Fragment = gg;
    ui.jsx = Wd;
    ui.jsxs = Wd;
  });
  var tl = ct((Hg, $d) => {
    "use strict";
    $d.exports = Fd();
  });
  var ph = G(ht()),
    v0 = G(kd());
  var Mn = G(ht());
  var Nn = G(ht());
  var D = G(tl()),
    Ee = () =>
      (0, D.jsx)("svg", {
        width: "1em",
        height: "1em",
        fill: "currentColor",
        viewBox: "0 0 24 24",
        children: (0, D.jsx)("path", {
          d: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
        }),
      }),
    ii = () =>
      (0, D.jsx)("svg", {
        width: "1em",
        height: "1em",
        fill: "currentColor",
        viewBox: "0 0 24 24",
        children: (0, D.jsx)("path", {
          d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
        }),
      }),
    Id = () =>
      (0, D.jsxs)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: [
          (0, D.jsx)("path", {
            d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
          }),
          (0, D.jsx)("polyline", { points: "22,6 12,13 2,6" }),
        ],
      }),
    Pd = () =>
      (0, D.jsx)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: (0, D.jsx)("path", {
          d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3",
        }),
      }),
    l0 = () =>
      (0, D.jsx)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: (0, D.jsx)("path", {
          d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
        }),
      }),
    t0 = () =>
      (0, D.jsx)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: (0, D.jsx)("path", { d: "M5 12h14M12 5l7 7-7 7" }),
      }),
    a0 = () =>
      (0, D.jsxs)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: [
          (0, D.jsx)("line", { x1: "22", y1: "2", x2: "11", y2: "13" }),
          (0, D.jsx)("polygon", { points: "22 2 15 22 11 13 2 9 22 2" }),
        ],
      }),
    e0 = () =>
      (0, D.jsxs)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "5" }),
          (0, D.jsx)("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
          (0, D.jsx)("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
          (0, D.jsx)("line", {
            x1: "4.22",
            y1: "4.22",
            x2: "5.64",
            y2: "5.64",
          }),
          (0, D.jsx)("line", {
            x1: "18.36",
            y1: "18.36",
            x2: "19.78",
            y2: "19.78",
          }),
          (0, D.jsx)("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
          (0, D.jsx)("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
          (0, D.jsx)("line", {
            x1: "4.22",
            y1: "19.78",
            x2: "5.64",
            y2: "18.36",
          }),
          (0, D.jsx)("line", {
            x1: "18.36",
            y1: "5.64",
            x2: "19.78",
            y2: "4.22",
          }),
        ],
      }),
    n0 = () =>
      (0, D.jsx)("svg", {
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: (0, D.jsx)("path", {
          d: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
        }),
      }),
    u0 = () =>
      (0, D.jsxs)("svg", {
        width: "1.4em",
        height: "1.4em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: [
          (0, D.jsx)("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
          (0, D.jsx)("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
          (0, D.jsx)("line", { x1: "3", y1: "18", x2: "21", y2: "18" }),
        ],
      }),
    i0 = () =>
      (0, D.jsxs)("svg", {
        width: "1.4em",
        height: "1.4em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        children: [
          (0, D.jsx)("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
          (0, D.jsx)("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
        ],
      });
  var rl = G(tl());
  function Jf({ theme: l, setTheme: t }) {
    let [a, e] = (0, Nn.useState)(!1),
      [n, u] = (0, Nn.useState)(!1);
    (0, Nn.useEffect)(() => {
      let c = () => e(window.scrollY > 60);
      return (
        window.addEventListener("scroll", c),
        () => window.removeEventListener("scroll", c)
      );
    }, []);
    let i = [
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Projects", "#projects"],
      ["Achievements", "#achievements"],
      ["Certifications", "#certs"],
      ["Contact", "#contact"],
    ];
    return (0, rl.jsxs)(rl.Fragment, {
      children: [
        (0, rl.jsx)("nav", {
          className: `nav${a ? " nav--scrolled" : ""}`,
          children: (0, rl.jsxs)("div", {
            className: "nav__inner",
            children: [
              (0, rl.jsx)("button", {
                className: "nav__logo",
                onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
                children: "SK.",
              }),
              (0, rl.jsx)("ul", {
                className: "nav__links",
                children: i.map(([c, f]) =>
                  (0, rl.jsx)(
                    "li",
                    { children: (0, rl.jsx)("a", { href: f, children: c }) },
                    c,
                  ),
                ),
              }),
              (0, rl.jsxs)("div", {
                className: "nav__right",
                children: [
                  (0, rl.jsx)("button", {
                    className: "nav__theme",
                    onClick: () => t((c) => (c === "dark" ? "light" : "dark")),
                    "aria-label": "Toggle theme",
                    children:
                      l === "dark" ? (0, rl.jsx)(e0, {}) : (0, rl.jsx)(n0, {}),
                  }),
                  (0, rl.jsx)("button", {
                    className: "nav__hamburger",
                    onClick: () => u((c) => !c),
                    "aria-label": "Toggle menu",
                    children: n ? (0, rl.jsx)(i0, {}) : (0, rl.jsx)(u0, {}),
                  }),
                ],
              }),
            ],
          }),
        }),
        n &&
          (0, rl.jsx)("div", {
            className: "mob-nav",
            children: i.map(([c, f]) =>
              (0, rl.jsx)(
                "a",
                { href: f, onClick: () => u(!1), children: c },
                c,
              ),
            ),
          }),
      ],
    });
  }
  var gt = G(ht());
  function Yl() {
    let l = (0, gt.useRef)(null);
    return (
      (0, gt.useEffect)(() => {
        let t = l.current;
        if (!t) return;
        let a = new IntersectionObserver(
          ([e]) => {
            e.isIntersecting && (t.classList.add("visible"), a.disconnect());
          },
          { threshold: 0.06 },
        );
        return (a.observe(t), () => a.disconnect());
      }, []),
      l
    );
  }
  function c0(l) {
    let [t, a] = (0, gt.useState)("0"),
      e = (0, gt.useRef)(null);
    return (
      (0, gt.useEffect)(() => {
        let n = e.current;
        if (!n) return;
        let u = new IntersectionObserver(
          ([i]) => {
            if (!i.isIntersecting) return;
            if ((u.disconnect(), isNaN(parseInt(l)))) {
              a(l);
              return;
            }
            let c = parseInt(l),
              f = l.toString().replace(String(c), ""),
              s = 0,
              v = Math.max(1, Math.ceil(c / 28)),
              m = setInterval(() => {
                ((s = Math.min(s + v, c)),
                  a(s + f),
                  s >= c && clearInterval(m));
              }, 40);
          },
          { threshold: 0.3 },
        );
        return (u.observe(n), () => u.disconnect());
      }, [l]),
      [t, e]
    );
  }
  function f0() {
    let [l, t] = (0, gt.useState)({ x: -999, y: -999 });
    return (
      (0, gt.useEffect)(() => {
        let a = (e) => t({ x: e.clientX, y: e.clientY });
        return (
          window.addEventListener("mousemove", a),
          () => window.removeEventListener("mousemove", a)
        );
      }, []),
      l
    );
  }
  var U = G(tl());
  function kf() {
    let l = f0();
    return (0, U.jsxs)("section", {
      className: "hero",
      children: [
        (0, U.jsx)("div", {
          className: "hero__cursor",
          style: { left: l.x, top: l.y },
        }),
        (0, U.jsx)("div", { className: "hero__bg" }),
        (0, U.jsx)("div", { className: "hero__grid" }),
        (0, U.jsx)("div", { className: "hero__orb hero__orb--1" }),
        (0, U.jsx)("div", { className: "hero__orb hero__orb--2" }),
        (0, U.jsx)("div", { className: "hero__orb hero__orb--3" }),
        (0, U.jsxs)("div", {
          className: "hero__content",
          children: [
            (0, U.jsxs)("div", {
              className: "hero__badge",
              children: [
                (0, U.jsx)("span", { className: "hero__badge-dot" }),
                "Available for Internships & Collaborations",
              ],
            }),
            (0, U.jsxs)("h1", {
              className: "hero__name",
              children: [
                (0, U.jsx)("span", {
                  className: "hero__name-first",
                  children: "Shravani",
                }),
                (0, U.jsx)("span", {
                  className: "hero__name-last",
                  children: "Kadam",
                }),
              ],
            }),
            (0, U.jsxs)("p", {
              className: "hero__title",
              children: [
                (0, U.jsx)("span", { children: "Full Stack Developer" }),
                (0, U.jsx)("span", {
                  className: "hero__sep",
                  children: "\xB7",
                }),
                (0, U.jsx)("span", { children: "Database Engineer" }),
                (0, U.jsx)("span", {
                  className: "hero__sep",
                  children: "\xB7",
                }),
                (0, U.jsx)("span", { children: "AI/ML Enthusiast" }),
              ],
            }),
            (0, U.jsx)("p", {
              className: "hero__desc",
              children:
                "Passionate about building intelligent systems, secure authentication protocols, and scalable web applications that solve real-world problems.",
            }),
            (0, U.jsxs)("div", {
              className: "hero__actions",
              children: [
                (0, U.jsxs)("a", {
                  href: "#projects",
                  className: "btn btn--primary",
                  children: [(0, U.jsx)(t0, {}), " View Projects"],
                }),
                (0, U.jsxs)("a", {
                  href: "/portfolio-final/resume.pdf",
                  className: "btn btn--outline",
                  download: true,
                  children: [(0, U.jsx)(l0, {}), " Download Resume"],
                }),
              ],
            }),
            (0, U.jsxs)("div", {
              className: "hero__socials",
              children: [
                (0, U.jsx)("a", {
                  href: "https://github.com/Shrau26",
                  target: "_blank",
                  rel: "noreferrer",
                  className: "social-btn",
                  title: "GitHub",
                  children: (0, U.jsx)(Ee, {}),
                }),
                (0, U.jsx)("a", {
                  href: "https://linkedin.com/in/aspiringwebdeveloper",
                  target: "_blank",
                  rel: "noreferrer",
                  className: "social-btn",
                  title: "LinkedIn",
                  children: (0, U.jsx)(ii, {}),
                }),
                (0, U.jsx)("a", {
                  href: "mailto:kadamshravani389@gmail.com",
                  className: "social-btn",
                  title: "Email",
                  children: (0, U.jsx)(Id, {}),
                }),
              ],
            }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "hero__scroll",
          children: [
            (0, U.jsx)("span", { children: "SCROLL" }),
            (0, U.jsx)("div", { className: "hero__scroll-line" }),
          ],
        }),
      ],
    });
  }
  var Q = G(tl());
  function hg({ value: l, label: t }) {
    let [a, e] = c0(l);
    return (0, Q.jsxs)("div", {
      className: "stat-box",
      ref: e,
      children: [
        (0, Q.jsx)("div", { className: "stat-box__val", children: a }),
        (0, Q.jsx)("div", { className: "stat-box__lbl", children: t }),
      ],
    });
  }
  function Wf() {
    let l = Yl(),
      t = Yl(),
      a = [
        { value: "5+", label: "Projects Built" },
        { value: "6+", label: "Technologies" },
        { value: "2", label: "Internships" },
        { value: "2", label: "DIPEX Rounds" },
      ],
      e = [
        "Full Stack Dev",
        "AI/ML",
        "Database Engineering",
        "Cybersecurity",
        "Deep Learning",
        "IoT",
        "DIPEX Finalist",
      ];
    return (0, Q.jsx)("section", {
      id: "about",
      className: "section about-section",
      children: (0, Q.jsxs)("div", {
        className: "container",
        children: [
          (0, Q.jsx)("p", {
            className: "section__label",
            children: "01 \u2014 About Me",
          }),
          (0, Q.jsxs)("h2", {
            className: "section__title",
            children: [
              "Building Tomorrow's",
              (0, Q.jsx)("br", {}),
              "Technology, Today",
            ],
          }),
          (0, Q.jsxs)("div", {
            className: "about__grid",
            children: [
              (0, Q.jsx)("div", {
                ref: l,
                className: "reveal",
                children: (0, Q.jsxs)("div", {
                  className: "about__card",
                  children: [
                    (0, Q.jsx)("div", {
                      className: "about__avatar",
                      children: "SK",
                    }),
                    (0, Q.jsx)("div", {
                      className: "about__name",
                      children: "Shravani Kadam",
                    }),
                    (0, Q.jsx)("div", {
                      className: "about__role",
                      children: "Information Technology \xB7 VIT Pune",
                    }),
                    (0, Q.jsx)("div", {
                      className: "about__stats",
                      children: a.map((n) => (0, Q.jsx)(hg, { ...n }, n.label)),
                    }),
                  ],
                }),
              }),
              (0, Q.jsxs)("div", {
                ref: t,
                className: "reveal reveal--d2",
                children: [
                  (0, Q.jsxs)("p", {
                    className: "about__para",
                    children: [
                      "An IT student at ",
                      (0, Q.jsx)("strong", { children: "VIT Pune" }),
                      " with a strong foundation in",
                      " ",
                      (0, Q.jsx)("strong", {
                        children: "Java, Python, and SQL",
                      }),
                      ", driven by a passion for building systems that are intelligent, secure, and scalable.",
                    ],
                  }),
                  (0, Q.jsxs)("p", {
                    className: "about__para",
                    children: [
                      "My experience spans ",
                      (0, Q.jsx)("strong", {
                        children: "AI-powered health systems",
                      }),
                      ",",
                      " ",
                      (0, Q.jsx)("strong", {
                        children: "novel image encryption protocols",
                      }),
                      ", deep learning models, and full-stack web applications \u2014 bridging academic theory with real engineering.",
                    ],
                  }),
                  (0, Q.jsxs)("p", {
                    className: "about__para",
                    children: [
                      "A ",
                      (0, Q.jsx)("strong", {
                        children: "DIPEX 2025 State-Level Finalist",
                      }),
                      " currently seeking internships to scale impact. Passionate about the intersection of IoT and AI.",
                    ],
                  }),
                  (0, Q.jsx)("div", {
                    className: "about__tags",
                    children: e.map((n) =>
                      (0, Q.jsx)("span", { className: "chip", children: n }, n),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  var o0 = [
      {
        ico: "\u2328\uFE0F",
        name: "Programming",
        pills: ["Java", "Python", "JavaScript", "C++", "SQL"],
      },
      {
        ico: "\u{1F310}",
        name: "Web Development",
        pills: ["HTML5", "CSS3", "React", "Flask", "REST APIs"],
      },
      {
        ico: "\u{1F5C4}\uFE0F",
        name: "Databases",
        pills: ["MySQL", "Supabase", "PostgreSQL", "CRUD"],
      },
      {
        ico: "\u{1F916}",
        name: "AI / Machine Learning",
        pills: [
          "Machine Learning",
          "CNN",
          "Image Processing",
          "Model Training",
        ],
      },
      {
        ico: "\u{1F510}",
        name: "Security",
        pills: [
          "SHA-256 Hashing",
          "Logistic Map Encryption",
          "Steganography",
          "MFA",
        ],
      },
      {
        ico: "\u{1F6E0}\uFE0F",
        name: "Tools & Platforms",
        pills: ["Git", "GitHub", "VS Code", "Postman", "NPM"],
      },
    ],
    r0 = [
      {
        id: "01",
        cat: ["ai"],
        title: "PlantAI \u2013 Leaf Disease Prediction",
        desc: "Deep learning system using CNN to classify healthy vs. diseased plant leaves with advanced preprocessing pipelines.",
        feats: [
          "CNN-based leaf disease classification",
          "Image preprocessing & augmentation",
          "Model training & accuracy optimisation",
          "Real-world agricultural AI application",
        ],
        tech: ["Python", "CNN", "TensorFlow", "Image Processing"],
        impact:
          "\u{1F4A1} Helps farmers detect plant diseases early, reducing crop loss.",
        gh: "#",
      },
      {
        id: "02",
        cat: ["web", "ai"],
        title: "MediGuide \u2013 AI Health Assistant",
        desc: "AI-based health triage assistant that suggests medical conditions and provides guidance based on user-reported symptoms.",
        feats: [
          "Symptom-based AI via Gemini API",
          "Secure login & auth system",
          "Medicine suggestions + safety warnings",
          "Automated reminder scheduling",
        ],
        tech: ["Flask", "Supabase", "Gemini API", "JavaScript"],
        impact: "\u{1F4A1} Provides accessible preliminary health guidance.",
        gh: "#",
        demo: "#",
      },
      {
        id: "03",
        cat: ["security"],
        title: "Secure MFA with Image Encryption",
        desc: "Multi-layer authentication combining SHA-256, graphical passwords, steganography and logistic map image encryption.",
        feats: [
          "SHA-256 password hashing",
          "Cued click-based graphical password",
          "Steganographic image storage",
          "Multi-layer decryption on login",
        ],
        tech: ["Python", "MySQL", "SHA-256", "Steganography"],
        impact:
          "\u{1F4A1} Enhances authentication far beyond single-factor systems.",
        gh: "#",
      },
      {
        id: "04",
        cat: ["ai"],
        title: "Multilingual Digit Recognizer",
        desc: "CNN model recognising handwritten digits in both English and Devanagari scripts with high accuracy.",
        feats: [
          "Advanced image preprocessing",
          "CNN with Keras/TensorFlow",
          "Dual-language dataset support",
          "High-accuracy multilingual prediction",
        ],
        tech: ["Python", "CNN", "Keras", "TensorFlow"],
        impact:
          "\u{1F4A1} Enables multilingual recognition for education & banking.",
        gh: "#",
      },
      {
        id: "05",
        cat: ["web"],
        title: "BlackZip \u2013 PDF & Image Compressor",
        desc: "Lightweight utility for compressing images and merging PDF files efficiently with a clean user-friendly interface.",
        feats: [
          "Smart lossless image compression",
          "Multi-file PDF merging",
          "User-friendly interface",
          "Optimised file size reduction",
        ],
        tech: ["Python", "File Handling", "Compression Algorithms"],
        impact: "\u{1F4A1} Improves storage efficiency and document workflows.",
        gh: "#",
      },
    ],
    s0 = [
      {
        icon: "\u{1F3C6}",
        title: "Finalist \u2014 DIPEX 2025 (State Level)",
        org: "Directorate of Technical Education, Maharashtra",
        sub: "Represented VIT Pune among top engineering project teams across the entire state",
        badge: "State Level \xB7 2025",
      },
      {
        icon: "\u{1F393}",
        title: "Participant \u2014 DIPEX 2026 (Idea Presentation)",
        org: "Directorate of Technical Education, Maharashtra",
        sub: "Selected for Idea Presentation Round, Pune Region \u2014 recognition of innovative project concepts",
        badge: "Pune Region \xB7 2026",
      },
    ],
    m0 = [
      {
        ico: "\u{1F3A8}",
        name: "Google UX Design Certificate",
        issuer: "Google",
        year: "Jan 2026",
      },
      {
        ico: "\u{1F40D}",
        name: "Python & SQL for Data Science",
        issuer: "Scaler",
        year: "Jan 2026",
      },
      {
        ico: "\u{1F916}",
        name: "AI & ML Virtual Internship",
        issuer: "Kodacy",
        year: "Jan 2026",
      },
      {
        ico: "\u{1F3C5}",
        name: "Certificate \u2013 OpScape 2.0",
        issuer: "Unstop",
        year: "Feb 2026",
      },
    ];
  var Nl = G(tl());
  function yg({ cat: l, delay: t }) {
    let a = Yl();
    return (0, Nl.jsx)("div", {
      ref: a,
      className: `reveal reveal--d${t}`,
      children: (0, Nl.jsxs)("div", {
        className: "skill-card",
        children: [
          (0, Nl.jsxs)("div", {
            className: "skill-card__header",
            children: [
              (0, Nl.jsx)("span", {
                className: "skill-card__icon",
                children: l.ico,
              }),
              (0, Nl.jsx)("span", {
                className: "skill-card__name",
                children: l.name,
              }),
            ],
          }),
          (0, Nl.jsx)("div", {
            className: "skill-card__pills",
            children: l.pills.map((e) =>
              (0, Nl.jsx)("span", { className: "skill-pill", children: e }, e),
            ),
          }),
        ],
      }),
    });
  }
  function Ff() {
    return (0, Nl.jsx)("section", {
      id: "skills",
      className: "section skills-section",
      children: (0, Nl.jsxs)("div", {
        className: "container",
        children: [
          (0, Nl.jsx)("p", {
            className: "section__label",
            children: "02 \u2014 Technical Skills",
          }),
          (0, Nl.jsx)("h2", {
            className: "section__title",
            children: "Tools & Technologies",
          }),
          (0, Nl.jsx)("div", {
            className: "skills__grid",
            children: o0.map((l, t) =>
              (0, Nl.jsx)(yg, { cat: l, delay: (t % 4) + 1 }, l.name),
            ),
          }),
        ],
      }),
    });
  }
  var d0 = G(ht());
  var J = G(tl()),
    pg = [
      ["all", "All Projects"],
      ["ai", "AI / ML"],
      ["security", "Security"],
      ["web", "Web"],
    ];
  function bg({ p: l, i: t }) {
    let a = Yl();
    return (0, J.jsx)("div", {
      ref: a,
      className: `reveal reveal--d${(t % 4) + 1}`,
      children: (0, J.jsxs)("article", {
        className: "project-card",
        children: [
          (0, J.jsxs)("div", {
            className: "project-card__top",
            children: [
              (0, J.jsxs)("span", {
                className: "project-card__num",
                children: ["// ", l.id],
              }),
              (0, J.jsxs)("div", {
                className: "project-card__links",
                children: [
                  (0, J.jsx)("a", {
                    href: l.gh,
                    className: "icon-btn",
                    title: "GitHub",
                    children: (0, J.jsx)(Ee, {}),
                  }),
                  l.demo &&
                    (0, J.jsx)("a", {
                      href: l.demo,
                      className: "icon-btn",
                      title: "Live Demo",
                      children: (0, J.jsx)(Pd, {}),
                    }),
                ],
              }),
            ],
          }),
          (0, J.jsx)("h3", {
            className: "project-card__title",
            children: l.title,
          }),
          (0, J.jsx)("p", {
            className: "project-card__desc",
            children: l.desc,
          }),
          (0, J.jsx)("ul", {
            className: "project-card__feats",
            children: l.feats.map((e) =>
              (0, J.jsxs)(
                "li",
                {
                  children: [
                    (0, J.jsx)("span", {
                      className: "feat-arrow",
                      children: "\u25B8",
                    }),
                    e,
                  ],
                },
                e,
              ),
            ),
          }),
          (0, J.jsx)("div", {
            className: "project-card__tech",
            children: l.tech.map((e) =>
              (0, J.jsx)("span", { className: "tech-chip", children: e }, e),
            ),
          }),
          (0, J.jsx)("p", {
            className: "project-card__impact",
            children: l.impact,
          }),
        ],
      }),
    });
  }
  function $f() {
    let [l, t] = (0, d0.useState)("all"),
      a = r0.filter((e) => l === "all" || e.cat.includes(l));
    return (0, J.jsx)("section", {
      id: "projects",
      className: "section projects-section",
      children: (0, J.jsxs)("div", {
        className: "container",
        children: [
          (0, J.jsx)("p", {
            className: "section__label",
            children: "03 \u2014 Featured Projects",
          }),
          (0, J.jsx)("h2", {
            className: "section__title",
            children: "What I've Built",
          }),
          (0, J.jsx)("div", {
            className: "filter-bar",
            children: pg.map(([e, n]) =>
              (0, J.jsx)(
                "button",
                {
                  className: `filter-chip${l === e ? " filter-chip--active" : ""}`,
                  onClick: () => t(e),
                  children: n,
                },
                e,
              ),
            ),
          }),
          (0, J.jsx)("div", {
            className: "projects__grid",
            children: a.map((e, n) => (0, J.jsx)(bg, { p: e, i: n }, e.id)),
          }),
        ],
      }),
    });
  }
  var zl = G(tl());
  function Sg({ a: l, delay: t }) {
    let a = Yl();
    return (0, zl.jsx)("div", {
      ref: a,
      className: `reveal reveal--d${t}`,
      children: (0, zl.jsxs)("div", {
        className: "ach-card",
        children: [
          (0, zl.jsx)("div", { className: "ach-card__stripe" }),
          (0, zl.jsx)("div", { className: "ach-card__icon", children: l.icon }),
          (0, zl.jsxs)("div", {
            className: "ach-card__body",
            children: [
              (0, zl.jsx)("h3", {
                className: "ach-card__title",
                children: l.title,
              }),
              (0, zl.jsx)("p", { className: "ach-card__org", children: l.org }),
              (0, zl.jsx)("p", { className: "ach-card__sub", children: l.sub }),
              (0, zl.jsx)("span", {
                className: "chip chip--sm",
                children: l.badge,
              }),
            ],
          }),
        ],
      }),
    });
  }
  function If() {
    return (0, zl.jsx)("section", {
      id: "achievements",
      className: "section achievements-section",
      children: (0, zl.jsxs)("div", {
        className: "container",
        children: [
          (0, zl.jsx)("p", {
            className: "section__label",
            children: "04 \u2014 Achievements",
          }),
          (0, zl.jsx)("h2", {
            className: "section__title",
            children: "Recognition & Awards",
          }),
          (0, zl.jsx)("div", {
            className: "ach__grid",
            children: s0.map((l, t) =>
              (0, zl.jsx)(Sg, { a: l, delay: t + 1 }, l.title),
            ),
          }),
        ],
      }),
    });
  }
  var Ml = G(tl());
  function _g({ c: l, delay: t }) {
    let a = Yl();
    return (0, Ml.jsx)("div", {
      ref: a,
      className: `reveal reveal--d${t}`,
      children: (0, Ml.jsxs)("div", {
        className: "cert-card",
        children: [
          (0, Ml.jsx)("div", { className: "cert-card__icon", children: l.ico }),
          (0, Ml.jsxs)("div", {
            children: [
              (0, Ml.jsx)("div", {
                className: "cert-card__name",
                children: l.name,
              }),
              (0, Ml.jsx)("div", {
                className: "cert-card__issuer",
                children: l.issuer,
              }),
              (0, Ml.jsx)("div", {
                className: "cert-card__year",
                children: l.year,
              }),
            ],
          }),
        ],
      }),
    });
  }
  function Pf() {
    return (0, Ml.jsx)("section", {
      id: "certs",
      className: "section certs-section",
      children: (0, Ml.jsxs)("div", {
        className: "container",
        children: [
          (0, Ml.jsx)("p", {
            className: "section__label",
            children: "05 \u2014 Certifications",
          }),
          (0, Ml.jsx)("h2", {
            className: "section__title",
            children: "Professional Credentials",
          }),
          (0, Ml.jsx)("div", {
            className: "certs__grid",
            children: m0.map((l, t) =>
              (0, Ml.jsx)(_g, { c: l, delay: (t % 4) + 1 }, l.name),
            ),
          }),
        ],
      }),
    });
  }
  var lo = G(ht());
  var E = G(tl());
  function to() {
    let [l, t] = (0, lo.useState)({
        name: "",
        email: "",
        subject: "",
        message: "",
      }),
      [a, e] = (0, lo.useState)(!1),
      n = Yl(),
      u = Yl(),
      i = (f) => (s) => t((h) => ({ ...h, [f]: s.target.value })),
      c = () => {
        if (!l.name || !l.email || !l.message) {
          alert("Please fill in all required fields.");
          return;
        }
        let f = `mailto:kadamshravani389@gmail.com?subject=${encodeURIComponent(l.subject || "Portfolio Contact from " + l.name)}&body=${encodeURIComponent(l.message)}%0A%0AFrom: ${encodeURIComponent(l.name)} (${encodeURIComponent(l.email)})`;
        ((window.location.href = f), e(!0));
      };
    return (0, E.jsx)("section", {
      id: "contact",
      className: "section contact-section",
      children: (0, E.jsxs)("div", {
        className: "container",
        children: [
          (0, E.jsx)("p", {
            className: "section__label",
            children: "06 \u2014 Contact",
          }),
          (0, E.jsx)("h2", {
            className: "section__title",
            children: "Let's Work Together",
          }),
          (0, E.jsxs)("div", {
            className: "contact__grid",
            children: [
              (0, E.jsxs)("div", {
                ref: n,
                className: "reveal",
                children: [
                  (0, E.jsx)("h3", {
                    className: "contact__heading",
                    children: "Open to Opportunities",
                  }),
                  (0, E.jsx)("p", {
                    className: "contact__sub",
                    children:
                      "Actively looking for internships, hackathon collaborations, and projects. Whether you have a role, an idea, or just want to connect \u2014 my inbox is open.",
                  }),
                  (0, E.jsxs)("div", {
                    className: "contact__links",
                    children: [
                      (0, E.jsxs)("a", {
                        href: "mailto:kadamshravani389@gmail.com",
                        className: "contact-link",
                        children: [
                          (0, E.jsx)("span", {
                            className: "contact-link__icon",
                            children: "\u2709\uFE0F",
                          }),
                          (0, E.jsxs)("span", {
                            children: [
                              (0, E.jsx)("small", { children: "EMAIL" }),
                              (0, E.jsx)("strong", {
                                children: "kadamshravani389@gmail.com",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, E.jsxs)("a", {
                        href: "https://linkedin.com/in/aspiringwebdeveloper",
                        target: "_blank",
                        rel: "noreferrer",
                        className: "contact-link",
                        children: [
                          (0, E.jsx)("span", {
                            className: "contact-link__icon",
                            children: (0, E.jsx)(ii, {}),
                          }),
                          (0, E.jsxs)("span", {
                            children: [
                              (0, E.jsx)("small", { children: "LINKEDIN" }),
                              (0, E.jsx)("strong", {
                                children:
                                  "linkedin.com/in/aspiringwebdeveloper",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, E.jsxs)("a", {
                        href: "https://github.com/Shrau26",
                        target: "_blank",
                        rel: "noreferrer",
                        className: "contact-link",
                        children: [
                          (0, E.jsx)("span", {
                            className: "contact-link__icon",
                            children: (0, E.jsx)(Ee, {}),
                          }),
                          (0, E.jsxs)("span", {
                            children: [
                              (0, E.jsx)("small", { children: "GITHUB" }),
                              (0, E.jsx)("strong", {
                                children: "https://github.com/Shrau26",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, E.jsx)("div", {
                ref: u,
                className: "reveal reveal--d2",
                children: (0, E.jsxs)("div", {
                  className: "form-card",
                  children: [
                    (0, E.jsxs)("div", {
                      className: "form-row",
                      children: [
                        (0, E.jsxs)("div", {
                          className: "form-group",
                          children: [
                            (0, E.jsx)("label", {
                              className: "form-label",
                              children: "name *",
                            }),
                            (0, E.jsx)("input", {
                              className: "form-input",
                              placeholder: "Your name",
                              value: l.name,
                              onChange: i("name"),
                            }),
                          ],
                        }),
                        (0, E.jsxs)("div", {
                          className: "form-group",
                          children: [
                            (0, E.jsx)("label", {
                              className: "form-label",
                              children: "email *",
                            }),
                            (0, E.jsx)("input", {
                              className: "form-input",
                              type: "email",
                              placeholder: "you@email.com",
                              value: l.email,
                              onChange: i("email"),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, E.jsxs)("div", {
                      className: "form-group",
                      children: [
                        (0, E.jsx)("label", {
                          className: "form-label",
                          children: "subject",
                        }),
                        (0, E.jsx)("input", {
                          className: "form-input",
                          placeholder: "Internship / Collaboration / Project",
                          value: l.subject,
                          onChange: i("subject"),
                        }),
                      ],
                    }),
                    (0, E.jsxs)("div", {
                      className: "form-group",
                      children: [
                        (0, E.jsx)("label", {
                          className: "form-label",
                          children: "message *",
                        }),
                        (0, E.jsx)("textarea", {
                          className: "form-input form-textarea",
                          rows: "5",
                          placeholder: "Tell me about the opportunity...",
                          value: l.message,
                          onChange: i("message"),
                        }),
                      ],
                    }),
                    (0, E.jsxs)("button", {
                      className: "btn btn--primary btn--full",
                      onClick: c,
                      children: [
                        (0, E.jsx)(a0, {}),
                        " ",
                        a ? "Sent! \u2713" : "Send Message",
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
    });
  }
  var sl = G(tl());
  function zg() {
    let l = document.getElementById("particles");
    if (!l) return;
    let t = l.getContext("2d"),
      a,
      e,
      n = () => {
        ((a = l.width = window.innerWidth),
          (e = l.height = window.innerHeight));
      };
    (n(), window.addEventListener("resize", n));
    let u = Array.from({ length: 60 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.3 + 0.3,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        a: Math.random() * 0.45 + 0.12,
      })),
      i = 115,
      c,
      f = () => {
        t.clearRect(0, 0, a, e);
        let h =
          document.documentElement.getAttribute("data-theme") !== "light"
            ? "99,179,255"
            : "59,130,246";
        u.forEach((v) => {
          ((v.x += v.vx),
            (v.y += v.vy),
            v.x < 0 && (v.x = a),
            v.x > a && (v.x = 0),
            v.y < 0 && (v.y = e),
            v.y > e && (v.y = 0),
            t.beginPath(),
            t.arc(v.x, v.y, v.r, 0, Math.PI * 2),
            (t.fillStyle = `rgba(${h},${v.a})`),
            t.fill());
        });
        for (let v = 0; v < u.length; v++)
          for (let m = v + 1; m < u.length; m++) {
            let g = u[v].x - u[m].x,
              b = u[v].y - u[m].y,
              z = Math.hypot(g, b);
            z < i &&
              (t.beginPath(),
              t.moveTo(u[v].x, u[v].y),
              t.lineTo(u[m].x, u[m].y),
              (t.strokeStyle = `rgba(${h},${0.07 * (1 - z / i)})`),
              (t.lineWidth = 0.5),
              t.stroke());
          }
        c = requestAnimationFrame(f);
      };
    return (
      f(),
      () => {
        (cancelAnimationFrame(c), window.removeEventListener("resize", n));
      }
    );
  }
  function ao() {
    let [l, t] = (0, Mn.useState)("dark");
    return (
      (0, Mn.useEffect)(() => {
        document.documentElement.setAttribute("data-theme", l);
      }, [l]),
      (0, Mn.useEffect)(() => zg(), []),
      (0, sl.jsxs)(sl.Fragment, {
        children: [
          (0, sl.jsx)("canvas", {
            id: "particles",
            style: {
              position: "fixed",
              inset: 0,
              pointerEvents: "none",
              zIndex: 0,
              opacity: 0.35,
            },
          }),
          (0, sl.jsx)(Jf, { theme: l, setTheme: t }),
          (0, sl.jsxs)("main", {
            children: [
              (0, sl.jsx)(kf, {}),
              (0, sl.jsx)(Wf, {}),
              (0, sl.jsx)(Ff, {}),
              (0, sl.jsx)($f, {}),
              (0, sl.jsx)(If, {}),
              (0, sl.jsx)(Pf, {}),
              (0, sl.jsx)(to, {}),
            ],
          }),
          (0, sl.jsx)("footer", {
            className: "site-footer",
            children: (0, sl.jsxs)("p", {
              children: [
                "Built with ",
                (0, sl.jsx)("span", { children: "React" }),
                " by ",
                (0, sl.jsx)("span", { children: "Shravani Kadam" }),
                " \xB7 Information Technology \xB7 VIT Pune \xB7 ",
                (0, sl.jsx)("span", { children: "2025" }),
              ],
            }),
          }),
        ],
      })
    );
  }
  var g0 = G(tl());
  (0, v0.createRoot)(document.getElementById("root")).render(
    (0, g0.jsx)(ao, {}),
  );
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
