var Qu = e => {
    throw TypeError(e)
}
;
var Il = (e, t, n) => t.has(e) || Qu("Cannot " + n);
var P = (e, t, n) => (Il(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , te = (e, t, n) => t.has(e) ? Qu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , G = (e, t, n, r) => (Il(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , De = (e, t, n) => (Il(e, t, "access private method"),
n);
var Ds = (e, t, n, r) => ({
    set _(o) {
        G(e, t, o, n)
    },
    get _() {
        return P(e, t, r)
    }
});
function tv(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const o in r)
                if (o !== "default" && !(o in e)) {
                    const s = Object.getOwnPropertyDescriptor(r, o);
                    s && Object.defineProperty(e, o, s.get ? s : {
                        enumerable: !0,
                        get: () => r[o]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        r(o);
    new MutationObserver(o => {
        for (const s of o)
            if (s.type === "childList")
                for (const i of s.addedNodes)
                    i.tagName === "LINK" && i.rel === "modulepreload" && r(i)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(o) {
        const s = {};
        return o.integrity && (s.integrity = o.integrity),
        o.referrerPolicy && (s.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? s.credentials = "include" : o.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin",
        s
    }
    function r(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const s = n(o);
        fetch(o.href, s)
    }
}
)();
function Xf(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var qf = {
    exports: {}
}
  , el = {}
  , Jf = {
    exports: {}
}
  , X = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ks = Symbol.for("react.element")
  , nv = Symbol.for("react.portal")
  , rv = Symbol.for("react.fragment")
  , ov = Symbol.for("react.strict_mode")
  , sv = Symbol.for("react.profiler")
  , iv = Symbol.for("react.provider")
  , lv = Symbol.for("react.context")
  , av = Symbol.for("react.forward_ref")
  , cv = Symbol.for("react.suspense")
  , uv = Symbol.for("react.memo")
  , dv = Symbol.for("react.lazy")
  , Ku = Symbol.iterator;
function fv(e) {
    return e === null || typeof e != "object" ? null : (e = Ku && e[Ku] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Zf = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , ep = Object.assign
  , tp = {};
function fo(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = tp,
    this.updater = n || Zf
}
fo.prototype.isReactComponent = {};
fo.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
fo.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function np() {}
np.prototype = fo.prototype;
function kc(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = tp,
    this.updater = n || Zf
}
var jc = kc.prototype = new np;
jc.constructor = kc;
ep(jc, fo.prototype);
jc.isPureReactComponent = !0;
var Yu = Array.isArray
  , rp = Object.prototype.hasOwnProperty
  , Pc = {
    current: null
}
  , op = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function sp(e, t, n) {
    var r, o = {}, s = null, i = null;
    if (t != null)
        for (r in t.ref !== void 0 && (i = t.ref),
        t.key !== void 0 && (s = "" + t.key),
        t)
            rp.call(t, r) && !op.hasOwnProperty(r) && (o[r] = t[r]);
    var l = arguments.length - 2;
    if (l === 1)
        o.children = n;
    else if (1 < l) {
        for (var a = Array(l), u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        o.children = a
    }
    if (e && e.defaultProps)
        for (r in l = e.defaultProps,
        l)
            o[r] === void 0 && (o[r] = l[r]);
    return {
        $$typeof: ks,
        type: e,
        key: s,
        ref: i,
        props: o,
        _owner: Pc.current
    }
}
function pv(e, t) {
    return {
        $$typeof: ks,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Tc(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ks
}
function hv(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Gu = /\/+/g;
function Ml(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? hv("" + e.key) : t.toString(36)
}
function ii(e, t, n, r, o) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var i = !1;
    if (e === null)
        i = !0;
    else
        switch (s) {
        case "string":
        case "number":
            i = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case ks:
            case nv:
                i = !0
            }
        }
    if (i)
        return i = e,
        o = o(i),
        e = r === "" ? "." + Ml(i, 0) : r,
        Yu(o) ? (n = "",
        e != null && (n = e.replace(Gu, "$&/") + "/"),
        ii(o, t, n, "", function(u) {
            return u
        })) : o != null && (Tc(o) && (o = pv(o, n + (!o.key || i && i.key === o.key ? "" : ("" + o.key).replace(Gu, "$&/") + "/") + e)),
        t.push(o)),
        1;
    if (i = 0,
    r = r === "" ? "." : r + ":",
    Yu(e))
        for (var l = 0; l < e.length; l++) {
            s = e[l];
            var a = r + Ml(s, l);
            i += ii(s, t, n, a, o)
        }
    else if (a = fv(e),
    typeof a == "function")
        for (e = a.call(e),
        l = 0; !(s = e.next()).done; )
            s = s.value,
            a = r + Ml(s, l++),
            i += ii(s, t, n, a, o);
    else if (s === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return i
}
function Fs(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , o = 0;
    return ii(e, r, "", "", function(s) {
        return t.call(n, s, o++)
    }),
    r
}
function mv(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Ke = {
    current: null
}
  , li = {
    transition: null
}
  , gv = {
    ReactCurrentDispatcher: Ke,
    ReactCurrentBatchConfig: li,
    ReactCurrentOwner: Pc
};
function ip() {
    throw Error("act(...) is not supported in production builds of React.")
}
X.Children = {
    map: Fs,
    forEach: function(e, t, n) {
        Fs(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return Fs(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return Fs(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Tc(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
X.Component = fo;
X.Fragment = rv;
X.Profiler = sv;
X.PureComponent = kc;
X.StrictMode = ov;
X.Suspense = cv;
X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = gv;
X.act = ip;
X.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = ep({}, e.props)
      , o = e.key
      , s = e.ref
      , i = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (s = t.ref,
        i = Pc.current),
        t.key !== void 0 && (o = "" + t.key),
        e.type && e.type.defaultProps)
            var l = e.type.defaultProps;
        for (a in t)
            rp.call(t, a) && !op.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a])
    }
    var a = arguments.length - 2;
    if (a === 1)
        r.children = n;
    else if (1 < a) {
        l = Array(a);
        for (var u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        r.children = l
    }
    return {
        $$typeof: ks,
        type: e.type,
        key: o,
        ref: s,
        props: r,
        _owner: i
    }
}
;
X.createContext = function(e) {
    return e = {
        $$typeof: lv,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: iv,
        _context: e
    },
    e.Consumer = e
}
;
X.createElement = sp;
X.createFactory = function(e) {
    var t = sp.bind(null, e);
    return t.type = e,
    t
}
;
X.createRef = function() {
    return {
        current: null
    }
}
;
X.forwardRef = function(e) {
    return {
        $$typeof: av,
        render: e
    }
}
;
X.isValidElement = Tc;
X.lazy = function(e) {
    return {
        $$typeof: dv,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: mv
    }
}
;
X.memo = function(e, t) {
    return {
        $$typeof: uv,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
X.startTransition = function(e) {
    var t = li.transition;
    li.transition = {};
    try {
        e()
    } finally {
        li.transition = t
    }
}
;
X.unstable_act = ip;
X.useCallback = function(e, t) {
    return Ke.current.useCallback(e, t)
}
;
X.useContext = function(e) {
    return Ke.current.useContext(e)
}
;
X.useDebugValue = function() {}
;
X.useDeferredValue = function(e) {
    return Ke.current.useDeferredValue(e)
}
;
X.useEffect = function(e, t) {
    return Ke.current.useEffect(e, t)
}
;
X.useId = function() {
    return Ke.current.useId()
}
;
X.useImperativeHandle = function(e, t, n) {
    return Ke.current.useImperativeHandle(e, t, n)
}
;
X.useInsertionEffect = function(e, t) {
    return Ke.current.useInsertionEffect(e, t)
}
;
X.useLayoutEffect = function(e, t) {
    return Ke.current.useLayoutEffect(e, t)
}
;
X.useMemo = function(e, t) {
    return Ke.current.useMemo(e, t)
}
;
X.useReducer = function(e, t, n) {
    return Ke.current.useReducer(e, t, n)
}
;
X.useRef = function(e) {
    return Ke.current.useRef(e)
}
;
X.useState = function(e) {
    return Ke.current.useState(e)
}
;
X.useSyncExternalStore = function(e, t, n) {
    return Ke.current.useSyncExternalStore(e, t, n)
}
;
X.useTransition = function() {
    return Ke.current.useTransition()
}
;
X.version = "18.3.1";
Jf.exports = X;
var b = Jf.exports;
const L = Xf(b)
  , vv = tv({
    __proto__: null,
    default: L
}, [b]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yv = b
  , xv = Symbol.for("react.element")
  , wv = Symbol.for("react.fragment")
  , bv = Object.prototype.hasOwnProperty
  , Sv = yv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , Ev = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function lp(e, t, n) {
    var r, o = {}, s = null, i = null;
    n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (i = t.ref);
    for (r in t)
        bv.call(t, r) && !Ev.hasOwnProperty(r) && (o[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            o[r] === void 0 && (o[r] = t[r]);
    return {
        $$typeof: xv,
        type: e,
        key: s,
        ref: i,
        props: o,
        _owner: Sv.current
    }
}
el.Fragment = wv;
el.jsx = lp;
el.jsxs = lp;
qf.exports = el;
var c = qf.exports
  , ap = {
    exports: {}
}
  , pt = {}
  , cp = {
    exports: {}
}
  , up = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(k, O) {
        var z = k.length;
        k.push(O);
        e: for (; 0 < z; ) {
            var M = z - 1 >>> 1
              , B = k[M];
            if (0 < o(B, O))
                k[M] = O,
                k[z] = B,
                z = M;
            else
                break e
        }
    }
    function n(k) {
        return k.length === 0 ? null : k[0]
    }
    function r(k) {
        if (k.length === 0)
            return null;
        var O = k[0]
          , z = k.pop();
        if (z !== O) {
            k[0] = z;
            e: for (var M = 0, B = k.length, K = B >>> 1; M < K; ) {
                var Z = 2 * (M + 1) - 1
                  , ke = k[Z]
                  , q = Z + 1
                  , ce = k[q];
                if (0 > o(ke, z))
                    q < B && 0 > o(ce, ke) ? (k[M] = ce,
                    k[q] = z,
                    M = q) : (k[M] = ke,
                    k[Z] = z,
                    M = Z);
                else if (q < B && 0 > o(ce, z))
                    k[M] = ce,
                    k[q] = z,
                    M = q;
                else
                    break e
            }
        }
        return O
    }
    function o(k, O) {
        var z = k.sortIndex - O.sortIndex;
        return z !== 0 ? z : k.id - O.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var s = performance;
        e.unstable_now = function() {
            return s.now()
        }
    } else {
        var i = Date
          , l = i.now();
        e.unstable_now = function() {
            return i.now() - l
        }
    }
    var a = []
      , u = []
      , p = 1
      , f = null
      , d = 3
      , x = !1
      , v = !1
      , g = !1
      , w = typeof setTimeout == "function" ? setTimeout : null
      , h = typeof clearTimeout == "function" ? clearTimeout : null
      , m = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(k) {
        for (var O = n(u); O !== null; ) {
            if (O.callback === null)
                r(u);
            else if (O.startTime <= k)
                r(u),
                O.sortIndex = O.expirationTime,
                t(a, O);
            else
                break;
            O = n(u)
        }
    }
    function S(k) {
        if (g = !1,
        y(k),
        !v)
            if (n(a) !== null)
                v = !0,
                U(E);
            else {
                var O = n(u);
                O !== null && W(S, O.startTime - k)
            }
    }
    function E(k, O) {
        v = !1,
        g && (g = !1,
        h(j),
        j = -1),
        x = !0;
        var z = d;
        try {
            for (y(O),
            f = n(a); f !== null && (!(f.expirationTime > O) || k && !_()); ) {
                var M = f.callback;
                if (typeof M == "function") {
                    f.callback = null,
                    d = f.priorityLevel;
                    var B = M(f.expirationTime <= O);
                    O = e.unstable_now(),
                    typeof B == "function" ? f.callback = B : f === n(a) && r(a),
                    y(O)
                } else
                    r(a);
                f = n(a)
            }
            if (f !== null)
                var K = !0;
            else {
                var Z = n(u);
                Z !== null && W(S, Z.startTime - O),
                K = !1
            }
            return K
        } finally {
            f = null,
            d = z,
            x = !1
        }
    }
    var C = !1
      , N = null
      , j = -1
      , R = 5
      , A = -1;
    function _() {
        return !(e.unstable_now() - A < R)
    }
    function D() {
        if (N !== null) {
            var k = e.unstable_now();
            A = k;
            var O = !0;
            try {
                O = N(!0, k)
            } finally {
                O ? V() : (C = !1,
                N = null)
            }
        } else
            C = !1
    }
    var V;
    if (typeof m == "function")
        V = function() {
            m(D)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var I = new MessageChannel
          , H = I.port2;
        I.port1.onmessage = D,
        V = function() {
            H.postMessage(null)
        }
    } else
        V = function() {
            w(D, 0)
        }
        ;
    function U(k) {
        N = k,
        C || (C = !0,
        V())
    }
    function W(k, O) {
        j = w(function() {
            k(e.unstable_now())
        }, O)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(k) {
        k.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        v || x || (v = !0,
        U(E))
    }
    ,
    e.unstable_forceFrameRate = function(k) {
        0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : R = 0 < k ? Math.floor(1e3 / k) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return d
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(a)
    }
    ,
    e.unstable_next = function(k) {
        switch (d) {
        case 1:
        case 2:
        case 3:
            var O = 3;
            break;
        default:
            O = d
        }
        var z = d;
        d = O;
        try {
            return k()
        } finally {
            d = z
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(k, O) {
        switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            k = 3
        }
        var z = d;
        d = k;
        try {
            return O()
        } finally {
            d = z
        }
    }
    ,
    e.unstable_scheduleCallback = function(k, O, z) {
        var M = e.unstable_now();
        switch (typeof z == "object" && z !== null ? (z = z.delay,
        z = typeof z == "number" && 0 < z ? M + z : M) : z = M,
        k) {
        case 1:
            var B = -1;
            break;
        case 2:
            B = 250;
            break;
        case 5:
            B = 1073741823;
            break;
        case 4:
            B = 1e4;
            break;
        default:
            B = 5e3
        }
        return B = z + B,
        k = {
            id: p++,
            callback: O,
            priorityLevel: k,
            startTime: z,
            expirationTime: B,
            sortIndex: -1
        },
        z > M ? (k.sortIndex = z,
        t(u, k),
        n(a) === null && k === n(u) && (g ? (h(j),
        j = -1) : g = !0,
        W(S, z - M))) : (k.sortIndex = B,
        t(a, k),
        v || x || (v = !0,
        U(E))),
        k
    }
    ,
    e.unstable_shouldYield = _,
    e.unstable_wrapCallback = function(k) {
        var O = d;
        return function() {
            var z = d;
            d = O;
            try {
                return k.apply(this, arguments)
            } finally {
                d = z
            }
        }
    }
}
)(up);
cp.exports = up;
var Nv = cp.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cv = b
  , ft = Nv;
function T(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var dp = new Set
  , qo = {};
function xr(e, t) {
    to(e, t),
    to(e + "Capture", t)
}
function to(e, t) {
    for (qo[e] = t,
    e = 0; e < t.length; e++)
        dp.add(t[e])
}
var an = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , ga = Object.prototype.hasOwnProperty
  , kv = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Xu = {}
  , qu = {};
function jv(e) {
    return ga.call(qu, e) ? !0 : ga.call(Xu, e) ? !1 : kv.test(e) ? qu[e] = !0 : (Xu[e] = !0,
    !1)
}
function Pv(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function Tv(e, t, n, r) {
    if (t === null || typeof t > "u" || Pv(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Ye(e, t, n, r, o, s, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = o,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = s,
    this.removeEmptyString = i
}
var _e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    _e[e] = new Ye(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    _e[t] = new Ye(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    _e[e] = new Ye(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    _e[e] = new Ye(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    _e[e] = new Ye(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    _e[e] = new Ye(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    _e[e] = new Ye(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    _e[e] = new Ye(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    _e[e] = new Ye(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Rc = /[\-:]([a-z])/g;
function Oc(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Rc, Oc);
    _e[t] = new Ye(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Rc, Oc);
    _e[t] = new Ye(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Rc, Oc);
    _e[t] = new Ye(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    _e[e] = new Ye(e,1,!1,e.toLowerCase(),null,!1,!1)
});
_e.xlinkHref = new Ye("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    _e[e] = new Ye(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Ac(e, t, n, r) {
    var o = _e.hasOwnProperty(t) ? _e[t] : null;
    (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Tv(t, n, o, r) && (n = null),
    r || o === null ? jv(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName,
    r = o.attributeNamespace,
    n === null ? e.removeAttribute(t) : (o = o.type,
    n = o === 3 || o === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var hn = Cv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , zs = Symbol.for("react.element")
  , kr = Symbol.for("react.portal")
  , jr = Symbol.for("react.fragment")
  , Lc = Symbol.for("react.strict_mode")
  , va = Symbol.for("react.profiler")
  , fp = Symbol.for("react.provider")
  , pp = Symbol.for("react.context")
  , Ic = Symbol.for("react.forward_ref")
  , ya = Symbol.for("react.suspense")
  , xa = Symbol.for("react.suspense_list")
  , Mc = Symbol.for("react.memo")
  , wn = Symbol.for("react.lazy")
  , hp = Symbol.for("react.offscreen")
  , Ju = Symbol.iterator;
function Co(e) {
    return e === null || typeof e != "object" ? null : (e = Ju && e[Ju] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ye = Object.assign, _l;
function Mo(e) {
    if (_l === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            _l = t && t[1] || ""
        }
    return `
` + _l + e
}
var Dl = !1;
function Fl(e, t) {
    if (!e || Dl)
        return "";
    Dl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var o = u.stack.split(`
`), s = r.stack.split(`
`), i = o.length - 1, l = s.length - 1; 1 <= i && 0 <= l && o[i] !== s[l]; )
                l--;
            for (; 1 <= i && 0 <= l; i--,
            l--)
                if (o[i] !== s[l]) {
                    if (i !== 1 || l !== 1)
                        do
                            if (i--,
                            l--,
                            0 > l || o[i] !== s[l]) {
                                var a = `
` + o[i].replace(" at new ", " at ");
                                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)),
                                a
                            }
                        while (1 <= i && 0 <= l);
                    break
                }
        }
    } finally {
        Dl = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Mo(e) : ""
}
function Rv(e) {
    switch (e.tag) {
    case 5:
        return Mo(e.type);
    case 16:
        return Mo("Lazy");
    case 13:
        return Mo("Suspense");
    case 19:
        return Mo("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Fl(e.type, !1),
        e;
    case 11:
        return e = Fl(e.type.render, !1),
        e;
    case 1:
        return e = Fl(e.type, !0),
        e;
    default:
        return ""
    }
}
function wa(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case jr:
        return "Fragment";
    case kr:
        return "Portal";
    case va:
        return "Profiler";
    case Lc:
        return "StrictMode";
    case ya:
        return "Suspense";
    case xa:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case pp:
            return (e.displayName || "Context") + ".Consumer";
        case fp:
            return (e._context.displayName || "Context") + ".Provider";
        case Ic:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Mc:
            return t = e.displayName || null,
            t !== null ? t : wa(e.type) || "Memo";
        case wn:
            t = e._payload,
            e = e._init;
            try {
                return wa(e(t))
            } catch {}
        }
    return null
}
function Ov(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return wa(t);
    case 8:
        return t === Lc ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function Bn(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function mp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function Av(e) {
    var t = mp(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var o = n.get
          , s = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return o.call(this)
            },
            set: function(i) {
                r = "" + i,
                s.call(this, i)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(i) {
                r = "" + i
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function $s(e) {
    e._valueTracker || (e._valueTracker = Av(e))
}
function gp(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = mp(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function bi(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function ba(e, t) {
    var n = t.checked;
    return ye({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Zu(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = Bn(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function vp(e, t) {
    t = t.checked,
    t != null && Ac(e, "checked", t, !1)
}
function Sa(e, t) {
    vp(e, t);
    var n = Bn(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Ea(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ea(e, t.type, Bn(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function ed(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function Ea(e, t, n) {
    (t !== "number" || bi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var _o = Array.isArray;
function Fr(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var o = 0; o < n.length; o++)
            t["$" + n[o]] = !0;
        for (n = 0; n < e.length; n++)
            o = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== o && (e[n].selected = o),
            o && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Bn(n),
        t = null,
        o = 0; o < e.length; o++) {
            if (e[o].value === n) {
                e[o].selected = !0,
                r && (e[o].defaultSelected = !0);
                return
            }
            t !== null || e[o].disabled || (t = e[o])
        }
        t !== null && (t.selected = !0)
    }
}
function Na(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(T(91));
    return ye({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function td(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(T(92));
            if (_o(n)) {
                if (1 < n.length)
                    throw Error(T(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: Bn(n)
    }
}
function yp(e, t) {
    var n = Bn(t.value)
      , r = Bn(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function nd(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function xp(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Ca(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? xp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Bs, wp = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, o)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Bs = Bs || document.createElement("div"),
        Bs.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Bs.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Jo(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var $o = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , Lv = ["Webkit", "ms", "Moz", "O"];
Object.keys($o).forEach(function(e) {
    Lv.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        $o[t] = $o[e]
    })
});
function bp(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || $o.hasOwnProperty(e) && $o[e] ? ("" + t).trim() : t + "px"
}
function Sp(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , o = bp(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, o) : e[n] = o
        }
}
var Iv = ye({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function ka(e, t) {
    if (t) {
        if (Iv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(T(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(T(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(T(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(T(62))
    }
}
function ja(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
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
        return !0
    }
}
var Pa = null;
function _c(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var Ta = null
  , zr = null
  , $r = null;
function rd(e) {
    if (e = Ts(e)) {
        if (typeof Ta != "function")
            throw Error(T(280));
        var t = e.stateNode;
        t && (t = sl(t),
        Ta(e.stateNode, e.type, t))
    }
}
function Ep(e) {
    zr ? $r ? $r.push(e) : $r = [e] : zr = e
}
function Np() {
    if (zr) {
        var e = zr
          , t = $r;
        if ($r = zr = null,
        rd(e),
        t)
            for (e = 0; e < t.length; e++)
                rd(t[e])
    }
}
function Cp(e, t) {
    return e(t)
}
function kp() {}
var zl = !1;
function jp(e, t, n) {
    if (zl)
        return e(t, n);
    zl = !0;
    try {
        return Cp(e, t, n)
    } finally {
        zl = !1,
        (zr !== null || $r !== null) && (kp(),
        Np())
    }
}
function Zo(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = sl(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(T(231, t, typeof n));
    return n
}
var Ra = !1;
if (an)
    try {
        var ko = {};
        Object.defineProperty(ko, "passive", {
            get: function() {
                Ra = !0
            }
        }),
        window.addEventListener("test", ko, ko),
        window.removeEventListener("test", ko, ko)
    } catch {
        Ra = !1
    }
function Mv(e, t, n, r, o, s, i, l, a) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (p) {
        this.onError(p)
    }
}
var Bo = !1
  , Si = null
  , Ei = !1
  , Oa = null
  , _v = {
    onError: function(e) {
        Bo = !0,
        Si = e
    }
};
function Dv(e, t, n, r, o, s, i, l, a) {
    Bo = !1,
    Si = null,
    Mv.apply(_v, arguments)
}
function Fv(e, t, n, r, o, s, i, l, a) {
    if (Dv.apply(this, arguments),
    Bo) {
        if (Bo) {
            var u = Si;
            Bo = !1,
            Si = null
        } else
            throw Error(T(198));
        Ei || (Ei = !0,
        Oa = u)
    }
}
function wr(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function Pp(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function od(e) {
    if (wr(e) !== e)
        throw Error(T(188))
}
function zv(e) {
    var t = e.alternate;
    if (!t) {
        if (t = wr(e),
        t === null)
            throw Error(T(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var o = n.return;
        if (o === null)
            break;
        var s = o.alternate;
        if (s === null) {
            if (r = o.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (o.child === s.child) {
            for (s = o.child; s; ) {
                if (s === n)
                    return od(o),
                    e;
                if (s === r)
                    return od(o),
                    t;
                s = s.sibling
            }
            throw Error(T(188))
        }
        if (n.return !== r.return)
            n = o,
            r = s;
        else {
            for (var i = !1, l = o.child; l; ) {
                if (l === n) {
                    i = !0,
                    n = o,
                    r = s;
                    break
                }
                if (l === r) {
                    i = !0,
                    r = o,
                    n = s;
                    break
                }
                l = l.sibling
            }
            if (!i) {
                for (l = s.child; l; ) {
                    if (l === n) {
                        i = !0,
                        n = s,
                        r = o;
                        break
                    }
                    if (l === r) {
                        i = !0,
                        r = s,
                        n = o;
                        break
                    }
                    l = l.sibling
                }
                if (!i)
                    throw Error(T(189))
            }
        }
        if (n.alternate !== r)
            throw Error(T(190))
    }
    if (n.tag !== 3)
        throw Error(T(188));
    return n.stateNode.current === n ? e : t
}
function Tp(e) {
    return e = zv(e),
    e !== null ? Rp(e) : null
}
function Rp(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = Rp(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var Op = ft.unstable_scheduleCallback
  , sd = ft.unstable_cancelCallback
  , $v = ft.unstable_shouldYield
  , Bv = ft.unstable_requestPaint
  , Se = ft.unstable_now
  , Uv = ft.unstable_getCurrentPriorityLevel
  , Dc = ft.unstable_ImmediatePriority
  , Ap = ft.unstable_UserBlockingPriority
  , Ni = ft.unstable_NormalPriority
  , Vv = ft.unstable_LowPriority
  , Lp = ft.unstable_IdlePriority
  , tl = null
  , Qt = null;
function Hv(e) {
    if (Qt && typeof Qt.onCommitFiberRoot == "function")
        try {
            Qt.onCommitFiberRoot(tl, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Rt = Math.clz32 ? Math.clz32 : Kv
  , Wv = Math.log
  , Qv = Math.LN2;
function Kv(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (Wv(e) / Qv | 0) | 0
}
var Us = 64
  , Vs = 4194304;
function Do(e) {
    switch (e & -e) {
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
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function Ci(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , o = e.suspendedLanes
      , s = e.pingedLanes
      , i = n & 268435455;
    if (i !== 0) {
        var l = i & ~o;
        l !== 0 ? r = Do(l) : (s &= i,
        s !== 0 && (r = Do(s)))
    } else
        i = n & ~o,
        i !== 0 ? r = Do(i) : s !== 0 && (r = Do(s));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & o) && (o = r & -r,
    s = t & -t,
    o >= s || o === 16 && (s & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - Rt(t),
            o = 1 << n,
            r |= e[n],
            t &= ~o;
    return r
}
function Yv(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function Gv(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
        var i = 31 - Rt(s)
          , l = 1 << i
          , a = o[i];
        a === -1 ? (!(l & n) || l & r) && (o[i] = Yv(l, t)) : a <= t && (e.expiredLanes |= l),
        s &= ~l
    }
}
function Aa(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Ip() {
    var e = Us;
    return Us <<= 1,
    !(Us & 4194240) && (Us = 64),
    e
}
function $l(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function js(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Rt(t),
    e[t] = n
}
function Xv(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var o = 31 - Rt(n)
          , s = 1 << o;
        t[o] = 0,
        r[o] = -1,
        e[o] = -1,
        n &= ~s
    }
}
function Fc(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Rt(n)
          , o = 1 << r;
        o & t | e[r] & t && (e[r] |= t),
        n &= ~o
    }
}
var ne = 0;
function Mp(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var _p, zc, Dp, Fp, zp, La = !1, Hs = [], An = null, Ln = null, In = null, es = new Map, ts = new Map, Sn = [], qv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function id(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        An = null;
        break;
    case "dragenter":
    case "dragleave":
        Ln = null;
        break;
    case "mouseover":
    case "mouseout":
        In = null;
        break;
    case "pointerover":
    case "pointerout":
        es.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        ts.delete(t.pointerId)
    }
}
function jo(e, t, n, r, o, s) {
    return e === null || e.nativeEvent !== s ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [o]
    },
    t !== null && (t = Ts(t),
    t !== null && zc(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    o !== null && t.indexOf(o) === -1 && t.push(o),
    e)
}
function Jv(e, t, n, r, o) {
    switch (t) {
    case "focusin":
        return An = jo(An, e, t, n, r, o),
        !0;
    case "dragenter":
        return Ln = jo(Ln, e, t, n, r, o),
        !0;
    case "mouseover":
        return In = jo(In, e, t, n, r, o),
        !0;
    case "pointerover":
        var s = o.pointerId;
        return es.set(s, jo(es.get(s) || null, e, t, n, r, o)),
        !0;
    case "gotpointercapture":
        return s = o.pointerId,
        ts.set(s, jo(ts.get(s) || null, e, t, n, r, o)),
        !0
    }
    return !1
}
function $p(e) {
    var t = nr(e.target);
    if (t !== null) {
        var n = wr(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = Pp(n),
                t !== null) {
                    e.blockedOn = t,
                    zp(e.priority, function() {
                        Dp(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function ai(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Ia(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Pa = r,
            n.target.dispatchEvent(r),
            Pa = null
        } else
            return t = Ts(n),
            t !== null && zc(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function ld(e, t, n) {
    ai(e) && n.delete(t)
}
function Zv() {
    La = !1,
    An !== null && ai(An) && (An = null),
    Ln !== null && ai(Ln) && (Ln = null),
    In !== null && ai(In) && (In = null),
    es.forEach(ld),
    ts.forEach(ld)
}
function Po(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    La || (La = !0,
    ft.unstable_scheduleCallback(ft.unstable_NormalPriority, Zv)))
}
function ns(e) {
    function t(o) {
        return Po(o, e)
    }
    if (0 < Hs.length) {
        Po(Hs[0], e);
        for (var n = 1; n < Hs.length; n++) {
            var r = Hs[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (An !== null && Po(An, e),
    Ln !== null && Po(Ln, e),
    In !== null && Po(In, e),
    es.forEach(t),
    ts.forEach(t),
    n = 0; n < Sn.length; n++)
        r = Sn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Sn.length && (n = Sn[0],
    n.blockedOn === null); )
        $p(n),
        n.blockedOn === null && Sn.shift()
}
var Br = hn.ReactCurrentBatchConfig
  , ki = !0;
function ey(e, t, n, r) {
    var o = ne
      , s = Br.transition;
    Br.transition = null;
    try {
        ne = 1,
        $c(e, t, n, r)
    } finally {
        ne = o,
        Br.transition = s
    }
}
function ty(e, t, n, r) {
    var o = ne
      , s = Br.transition;
    Br.transition = null;
    try {
        ne = 4,
        $c(e, t, n, r)
    } finally {
        ne = o,
        Br.transition = s
    }
}
function $c(e, t, n, r) {
    if (ki) {
        var o = Ia(e, t, n, r);
        if (o === null)
            Xl(e, t, r, ji, n),
            id(e, r);
        else if (Jv(o, e, t, n, r))
            r.stopPropagation();
        else if (id(e, r),
        t & 4 && -1 < qv.indexOf(e)) {
            for (; o !== null; ) {
                var s = Ts(o);
                if (s !== null && _p(s),
                s = Ia(e, t, n, r),
                s === null && Xl(e, t, r, ji, n),
                s === o)
                    break;
                o = s
            }
            o !== null && r.stopPropagation()
        } else
            Xl(e, t, r, null, n)
    }
}
var ji = null;
function Ia(e, t, n, r) {
    if (ji = null,
    e = _c(r),
    e = nr(e),
    e !== null)
        if (t = wr(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = Pp(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return ji = e,
    null
}
function Bp(e) {
    switch (e) {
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
        return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (Uv()) {
        case Dc:
            return 1;
        case Ap:
            return 4;
        case Ni:
        case Vv:
            return 16;
        case Lp:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Tn = null
  , Bc = null
  , ci = null;
function Up() {
    if (ci)
        return ci;
    var e, t = Bc, n = t.length, r, o = "value"in Tn ? Tn.value : Tn.textContent, s = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++)
        ;
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === o[s - r]; r++)
        ;
    return ci = o.slice(e, 1 < r ? 1 - r : void 0)
}
function ui(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function Ws() {
    return !0
}
function ad() {
    return !1
}
function ht(e) {
    function t(n, r, o, s, i) {
        this._reactName = n,
        this._targetInst = o,
        this.type = r,
        this.nativeEvent = s,
        this.target = i,
        this.currentTarget = null;
        for (var l in e)
            e.hasOwnProperty(l) && (n = e[l],
            this[l] = n ? n(s) : s[l]);
        return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Ws : ad,
        this.isPropagationStopped = ad,
        this
    }
    return ye(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = Ws)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = Ws)
        },
        persist: function() {},
        isPersistent: Ws
    }),
    t
}
var po = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Uc = ht(po), Ps = ye({}, po, {
    view: 0,
    detail: 0
}), ny = ht(Ps), Bl, Ul, To, nl = ye({}, Ps, {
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
    getModifierState: Vc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== To && (To && e.type === "mousemove" ? (Bl = e.screenX - To.screenX,
        Ul = e.screenY - To.screenY) : Ul = Bl = 0,
        To = e),
        Bl)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Ul
    }
}), cd = ht(nl), ry = ye({}, nl, {
    dataTransfer: 0
}), oy = ht(ry), sy = ye({}, Ps, {
    relatedTarget: 0
}), Vl = ht(sy), iy = ye({}, po, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), ly = ht(iy), ay = ye({}, po, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), cy = ht(ay), uy = ye({}, po, {
    data: 0
}), ud = ht(uy), dy = {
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
}, fy = {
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
}, py = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function hy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = py[e]) ? !!t[e] : !1
}
function Vc() {
    return hy
}
var my = ye({}, Ps, {
    key: function(e) {
        if (e.key) {
            var t = dy[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = ui(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? fy[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Vc,
    charCode: function(e) {
        return e.type === "keypress" ? ui(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? ui(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , gy = ht(my)
  , vy = ye({}, nl, {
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
})
  , dd = ht(vy)
  , yy = ye({}, Ps, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Vc
})
  , xy = ht(yy)
  , wy = ye({}, po, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , by = ht(wy)
  , Sy = ye({}, nl, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , Ey = ht(Sy)
  , Ny = [9, 13, 27, 32]
  , Hc = an && "CompositionEvent"in window
  , Uo = null;
an && "documentMode"in document && (Uo = document.documentMode);
var Cy = an && "TextEvent"in window && !Uo
  , Vp = an && (!Hc || Uo && 8 < Uo && 11 >= Uo)
  , fd = " "
  , pd = !1;
function Hp(e, t) {
    switch (e) {
    case "keyup":
        return Ny.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function Wp(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var Pr = !1;
function ky(e, t) {
    switch (e) {
    case "compositionend":
        return Wp(t);
    case "keypress":
        return t.which !== 32 ? null : (pd = !0,
        fd);
    case "textInput":
        return e = t.data,
        e === fd && pd ? null : e;
    default:
        return null
    }
}
function jy(e, t) {
    if (Pr)
        return e === "compositionend" || !Hc && Hp(e, t) ? (e = Up(),
        ci = Bc = Tn = null,
        Pr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Vp && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var Py = {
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
function hd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Py[e.type] : t === "textarea"
}
function Qp(e, t, n, r) {
    Ep(r),
    t = Pi(t, "onChange"),
    0 < t.length && (n = new Uc("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Vo = null
  , rs = null;
function Ty(e) {
    rh(e, 0)
}
function rl(e) {
    var t = Or(e);
    if (gp(t))
        return e
}
function Ry(e, t) {
    if (e === "change")
        return t
}
var Kp = !1;
if (an) {
    var Hl;
    if (an) {
        var Wl = "oninput"in document;
        if (!Wl) {
            var md = document.createElement("div");
            md.setAttribute("oninput", "return;"),
            Wl = typeof md.oninput == "function"
        }
        Hl = Wl
    } else
        Hl = !1;
    Kp = Hl && (!document.documentMode || 9 < document.documentMode)
}
function gd() {
    Vo && (Vo.detachEvent("onpropertychange", Yp),
    rs = Vo = null)
}
function Yp(e) {
    if (e.propertyName === "value" && rl(rs)) {
        var t = [];
        Qp(t, rs, e, _c(e)),
        jp(Ty, t)
    }
}
function Oy(e, t, n) {
    e === "focusin" ? (gd(),
    Vo = t,
    rs = n,
    Vo.attachEvent("onpropertychange", Yp)) : e === "focusout" && gd()
}
function Ay(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return rl(rs)
}
function Ly(e, t) {
    if (e === "click")
        return rl(t)
}
function Iy(e, t) {
    if (e === "input" || e === "change")
        return rl(t)
}
function My(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Lt = typeof Object.is == "function" ? Object.is : My;
function os(e, t) {
    if (Lt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var o = n[r];
        if (!ga.call(t, o) || !Lt(e[o], t[o]))
            return !1
    }
    return !0
}
function vd(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function yd(e, t) {
    var n = vd(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = vd(n)
    }
}
function Gp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Gp(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Xp() {
    for (var e = window, t = bi(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = bi(e.document)
    }
    return t
}
function Wc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function _y(e) {
    var t = Xp()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Gp(n.ownerDocument.documentElement, n)) {
        if (r !== null && Wc(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var o = n.textContent.length
                  , s = Math.min(r.start, o);
                r = r.end === void 0 ? s : Math.min(r.end, o),
                !e.extend && s > r && (o = r,
                r = s,
                s = o),
                o = yd(n, s);
                var i = yd(n, r);
                o && i && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(),
                t.setStart(o.node, o.offset),
                e.removeAllRanges(),
                s > r ? (e.addRange(t),
                e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var Dy = an && "documentMode"in document && 11 >= document.documentMode
  , Tr = null
  , Ma = null
  , Ho = null
  , _a = !1;
function xd(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _a || Tr == null || Tr !== bi(r) || (r = Tr,
    "selectionStart"in r && Wc(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Ho && os(Ho, r) || (Ho = r,
    r = Pi(Ma, "onSelect"),
    0 < r.length && (t = new Uc("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = Tr)))
}
function Qs(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Rr = {
    animationend: Qs("Animation", "AnimationEnd"),
    animationiteration: Qs("Animation", "AnimationIteration"),
    animationstart: Qs("Animation", "AnimationStart"),
    transitionend: Qs("Transition", "TransitionEnd")
}
  , Ql = {}
  , qp = {};
an && (qp = document.createElement("div").style,
"AnimationEvent"in window || (delete Rr.animationend.animation,
delete Rr.animationiteration.animation,
delete Rr.animationstart.animation),
"TransitionEvent"in window || delete Rr.transitionend.transition);
function ol(e) {
    if (Ql[e])
        return Ql[e];
    if (!Rr[e])
        return e;
    var t = Rr[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in qp)
            return Ql[e] = t[n];
    return e
}
var Jp = ol("animationend")
  , Zp = ol("animationiteration")
  , eh = ol("animationstart")
  , th = ol("transitionend")
  , nh = new Map
  , wd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Kn(e, t) {
    nh.set(e, t),
    xr(t, [e])
}
for (var Kl = 0; Kl < wd.length; Kl++) {
    var Yl = wd[Kl]
      , Fy = Yl.toLowerCase()
      , zy = Yl[0].toUpperCase() + Yl.slice(1);
    Kn(Fy, "on" + zy)
}
Kn(Jp, "onAnimationEnd");
Kn(Zp, "onAnimationIteration");
Kn(eh, "onAnimationStart");
Kn("dblclick", "onDoubleClick");
Kn("focusin", "onFocus");
Kn("focusout", "onBlur");
Kn(th, "onTransitionEnd");
to("onMouseEnter", ["mouseout", "mouseover"]);
to("onMouseLeave", ["mouseout", "mouseover"]);
to("onPointerEnter", ["pointerout", "pointerover"]);
to("onPointerLeave", ["pointerout", "pointerover"]);
xr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
xr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
xr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
xr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
xr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
xr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Fo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , $y = new Set("cancel close invalid load scroll toggle".split(" ").concat(Fo));
function bd(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    Fv(r, t, void 0, e),
    e.currentTarget = null
}
function rh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , o = r.event;
        r = r.listeners;
        e: {
            var s = void 0;
            if (t)
                for (var i = r.length - 1; 0 <= i; i--) {
                    var l = r[i]
                      , a = l.instance
                      , u = l.currentTarget;
                    if (l = l.listener,
                    a !== s && o.isPropagationStopped())
                        break e;
                    bd(o, l, u),
                    s = a
                }
            else
                for (i = 0; i < r.length; i++) {
                    if (l = r[i],
                    a = l.instance,
                    u = l.currentTarget,
                    l = l.listener,
                    a !== s && o.isPropagationStopped())
                        break e;
                    bd(o, l, u),
                    s = a
                }
        }
    }
    if (Ei)
        throw e = Oa,
        Ei = !1,
        Oa = null,
        e
}
function de(e, t) {
    var n = t[Ba];
    n === void 0 && (n = t[Ba] = new Set);
    var r = e + "__bubble";
    n.has(r) || (oh(t, e, 2, !1),
    n.add(r))
}
function Gl(e, t, n) {
    var r = 0;
    t && (r |= 4),
    oh(n, e, r, t)
}
var Ks = "_reactListening" + Math.random().toString(36).slice(2);
function ss(e) {
    if (!e[Ks]) {
        e[Ks] = !0,
        dp.forEach(function(n) {
            n !== "selectionchange" && ($y.has(n) || Gl(n, !1, e),
            Gl(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Ks] || (t[Ks] = !0,
        Gl("selectionchange", !1, t))
    }
}
function oh(e, t, n, r) {
    switch (Bp(t)) {
    case 1:
        var o = ey;
        break;
    case 4:
        o = ty;
        break;
    default:
        o = $c
    }
    n = o.bind(null, t, n, e),
    o = void 0,
    !Ra || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0),
    r ? o !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
        passive: o
    }) : e.addEventListener(t, n, !1)
}
function Xl(e, t, n, r, o) {
    var s = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var i = r.tag;
            if (i === 3 || i === 4) {
                var l = r.stateNode.containerInfo;
                if (l === o || l.nodeType === 8 && l.parentNode === o)
                    break;
                if (i === 4)
                    for (i = r.return; i !== null; ) {
                        var a = i.tag;
                        if ((a === 3 || a === 4) && (a = i.stateNode.containerInfo,
                        a === o || a.nodeType === 8 && a.parentNode === o))
                            return;
                        i = i.return
                    }
                for (; l !== null; ) {
                    if (i = nr(l),
                    i === null)
                        return;
                    if (a = i.tag,
                    a === 5 || a === 6) {
                        r = s = i;
                        continue e
                    }
                    l = l.parentNode
                }
            }
            r = r.return
        }
    jp(function() {
        var u = s
          , p = _c(n)
          , f = [];
        e: {
            var d = nh.get(e);
            if (d !== void 0) {
                var x = Uc
                  , v = e;
                switch (e) {
                case "keypress":
                    if (ui(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    x = gy;
                    break;
                case "focusin":
                    v = "focus",
                    x = Vl;
                    break;
                case "focusout":
                    v = "blur",
                    x = Vl;
                    break;
                case "beforeblur":
                case "afterblur":
                    x = Vl;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    x = cd;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    x = oy;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    x = xy;
                    break;
                case Jp:
                case Zp:
                case eh:
                    x = ly;
                    break;
                case th:
                    x = by;
                    break;
                case "scroll":
                    x = ny;
                    break;
                case "wheel":
                    x = Ey;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    x = cy;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    x = dd
                }
                var g = (t & 4) !== 0
                  , w = !g && e === "scroll"
                  , h = g ? d !== null ? d + "Capture" : null : d;
                g = [];
                for (var m = u, y; m !== null; ) {
                    y = m;
                    var S = y.stateNode;
                    if (y.tag === 5 && S !== null && (y = S,
                    h !== null && (S = Zo(m, h),
                    S != null && g.push(is(m, S, y)))),
                    w)
                        break;
                    m = m.return
                }
                0 < g.length && (d = new x(d,v,null,n,p),
                f.push({
                    event: d,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (d = e === "mouseover" || e === "pointerover",
                x = e === "mouseout" || e === "pointerout",
                d && n !== Pa && (v = n.relatedTarget || n.fromElement) && (nr(v) || v[cn]))
                    break e;
                if ((x || d) && (d = p.window === p ? p : (d = p.ownerDocument) ? d.defaultView || d.parentWindow : window,
                x ? (v = n.relatedTarget || n.toElement,
                x = u,
                v = v ? nr(v) : null,
                v !== null && (w = wr(v),
                v !== w || v.tag !== 5 && v.tag !== 6) && (v = null)) : (x = null,
                v = u),
                x !== v)) {
                    if (g = cd,
                    S = "onMouseLeave",
                    h = "onMouseEnter",
                    m = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = dd,
                    S = "onPointerLeave",
                    h = "onPointerEnter",
                    m = "pointer"),
                    w = x == null ? d : Or(x),
                    y = v == null ? d : Or(v),
                    d = new g(S,m + "leave",x,n,p),
                    d.target = w,
                    d.relatedTarget = y,
                    S = null,
                    nr(p) === u && (g = new g(h,m + "enter",v,n,p),
                    g.target = y,
                    g.relatedTarget = w,
                    S = g),
                    w = S,
                    x && v)
                        t: {
                            for (g = x,
                            h = v,
                            m = 0,
                            y = g; y; y = Nr(y))
                                m++;
                            for (y = 0,
                            S = h; S; S = Nr(S))
                                y++;
                            for (; 0 < m - y; )
                                g = Nr(g),
                                m--;
                            for (; 0 < y - m; )
                                h = Nr(h),
                                y--;
                            for (; m--; ) {
                                if (g === h || h !== null && g === h.alternate)
                                    break t;
                                g = Nr(g),
                                h = Nr(h)
                            }
                            g = null
                        }
                    else
                        g = null;
                    x !== null && Sd(f, d, x, g, !1),
                    v !== null && w !== null && Sd(f, w, v, g, !0)
                }
            }
            e: {
                if (d = u ? Or(u) : window,
                x = d.nodeName && d.nodeName.toLowerCase(),
                x === "select" || x === "input" && d.type === "file")
                    var E = Ry;
                else if (hd(d))
                    if (Kp)
                        E = Iy;
                    else {
                        E = Ay;
                        var C = Oy
                    }
                else
                    (x = d.nodeName) && x.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (E = Ly);
                if (E && (E = E(e, u))) {
                    Qp(f, E, n, p);
                    break e
                }
                C && C(e, d, u),
                e === "focusout" && (C = d._wrapperState) && C.controlled && d.type === "number" && Ea(d, "number", d.value)
            }
            switch (C = u ? Or(u) : window,
            e) {
            case "focusin":
                (hd(C) || C.contentEditable === "true") && (Tr = C,
                Ma = u,
                Ho = null);
                break;
            case "focusout":
                Ho = Ma = Tr = null;
                break;
            case "mousedown":
                _a = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                _a = !1,
                xd(f, n, p);
                break;
            case "selectionchange":
                if (Dy)
                    break;
            case "keydown":
            case "keyup":
                xd(f, n, p)
            }
            var N;
            if (Hc)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var j = "onCompositionStart";
                        break e;
                    case "compositionend":
                        j = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        j = "onCompositionUpdate";
                        break e
                    }
                    j = void 0
                }
            else
                Pr ? Hp(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
            j && (Vp && n.locale !== "ko" && (Pr || j !== "onCompositionStart" ? j === "onCompositionEnd" && Pr && (N = Up()) : (Tn = p,
            Bc = "value"in Tn ? Tn.value : Tn.textContent,
            Pr = !0)),
            C = Pi(u, j),
            0 < C.length && (j = new ud(j,e,null,n,p),
            f.push({
                event: j,
                listeners: C
            }),
            N ? j.data = N : (N = Wp(n),
            N !== null && (j.data = N)))),
            (N = Cy ? ky(e, n) : jy(e, n)) && (u = Pi(u, "onBeforeInput"),
            0 < u.length && (p = new ud("onBeforeInput","beforeinput",null,n,p),
            f.push({
                event: p,
                listeners: u
            }),
            p.data = N))
        }
        rh(f, t)
    })
}
function is(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Pi(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var o = e
          , s = o.stateNode;
        o.tag === 5 && s !== null && (o = s,
        s = Zo(e, n),
        s != null && r.unshift(is(e, s, o)),
        s = Zo(e, t),
        s != null && r.push(is(e, s, o))),
        e = e.return
    }
    return r
}
function Nr(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Sd(e, t, n, r, o) {
    for (var s = t._reactName, i = []; n !== null && n !== r; ) {
        var l = n
          , a = l.alternate
          , u = l.stateNode;
        if (a !== null && a === r)
            break;
        l.tag === 5 && u !== null && (l = u,
        o ? (a = Zo(n, s),
        a != null && i.unshift(is(n, a, l))) : o || (a = Zo(n, s),
        a != null && i.push(is(n, a, l)))),
        n = n.return
    }
    i.length !== 0 && e.push({
        event: t,
        listeners: i
    })
}
var By = /\r\n?/g
  , Uy = /\u0000|\uFFFD/g;
function Ed(e) {
    return (typeof e == "string" ? e : "" + e).replace(By, `
`).replace(Uy, "")
}
function Ys(e, t, n) {
    if (t = Ed(t),
    Ed(e) !== t && n)
        throw Error(T(425))
}
function Ti() {}
var Da = null
  , Fa = null;
function za(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var $a = typeof setTimeout == "function" ? setTimeout : void 0
  , Vy = typeof clearTimeout == "function" ? clearTimeout : void 0
  , Nd = typeof Promise == "function" ? Promise : void 0
  , Hy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Nd < "u" ? function(e) {
    return Nd.resolve(null).then(e).catch(Wy)
}
: $a;
function Wy(e) {
    setTimeout(function() {
        throw e
    })
}
function ql(e, t) {
    var n = t
      , r = 0;
    do {
        var o = n.nextSibling;
        if (e.removeChild(n),
        o && o.nodeType === 8)
            if (n = o.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(o),
                    ns(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = o
    } while (n);
    ns(t)
}
function Mn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Cd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var ho = Math.random().toString(36).slice(2)
  , Wt = "__reactFiber$" + ho
  , ls = "__reactProps$" + ho
  , cn = "__reactContainer$" + ho
  , Ba = "__reactEvents$" + ho
  , Qy = "__reactListeners$" + ho
  , Ky = "__reactHandles$" + ho;
function nr(e) {
    var t = e[Wt];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[cn] || n[Wt]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Cd(e); e !== null; ) {
                    if (n = e[Wt])
                        return n;
                    e = Cd(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function Ts(e) {
    return e = e[Wt] || e[cn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Or(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(T(33))
}
function sl(e) {
    return e[ls] || null
}
var Ua = []
  , Ar = -1;
function Yn(e) {
    return {
        current: e
    }
}
function fe(e) {
    0 > Ar || (e.current = Ua[Ar],
    Ua[Ar] = null,
    Ar--)
}
function ae(e, t) {
    Ar++,
    Ua[Ar] = e.current,
    e.current = t
}
var Un = {}
  , Ue = Yn(Un)
  , Je = Yn(!1)
  , dr = Un;
function no(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return Un;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var o = {}, s;
    for (s in n)
        o[s] = t[s];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = o),
    o
}
function Ze(e) {
    return e = e.childContextTypes,
    e != null
}
function Ri() {
    fe(Je),
    fe(Ue)
}
function kd(e, t, n) {
    if (Ue.current !== Un)
        throw Error(T(168));
    ae(Ue, t),
    ae(Je, n)
}
function sh(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var o in r)
        if (!(o in t))
            throw Error(T(108, Ov(e) || "Unknown", o));
    return ye({}, n, r)
}
function Oi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Un,
    dr = Ue.current,
    ae(Ue, e),
    ae(Je, Je.current),
    !0
}
function jd(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(T(169));
    n ? (e = sh(e, t, dr),
    r.__reactInternalMemoizedMergedChildContext = e,
    fe(Je),
    fe(Ue),
    ae(Ue, e)) : fe(Je),
    ae(Je, n)
}
var rn = null
  , il = !1
  , Jl = !1;
function ih(e) {
    rn === null ? rn = [e] : rn.push(e)
}
function Yy(e) {
    il = !0,
    ih(e)
}
function Gn() {
    if (!Jl && rn !== null) {
        Jl = !0;
        var e = 0
          , t = ne;
        try {
            var n = rn;
            for (ne = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            rn = null,
            il = !1
        } catch (o) {
            throw rn !== null && (rn = rn.slice(e + 1)),
            Op(Dc, Gn),
            o
        } finally {
            ne = t,
            Jl = !1
        }
    }
    return null
}
var Lr = []
  , Ir = 0
  , Ai = null
  , Li = 0
  , vt = []
  , yt = 0
  , fr = null
  , on = 1
  , sn = "";
function er(e, t) {
    Lr[Ir++] = Li,
    Lr[Ir++] = Ai,
    Ai = e,
    Li = t
}
function lh(e, t, n) {
    vt[yt++] = on,
    vt[yt++] = sn,
    vt[yt++] = fr,
    fr = e;
    var r = on;
    e = sn;
    var o = 32 - Rt(r) - 1;
    r &= ~(1 << o),
    n += 1;
    var s = 32 - Rt(t) + o;
    if (30 < s) {
        var i = o - o % 5;
        s = (r & (1 << i) - 1).toString(32),
        r >>= i,
        o -= i,
        on = 1 << 32 - Rt(t) + o | n << o | r,
        sn = s + e
    } else
        on = 1 << s | n << o | r,
        sn = e
}
function Qc(e) {
    e.return !== null && (er(e, 1),
    lh(e, 1, 0))
}
function Kc(e) {
    for (; e === Ai; )
        Ai = Lr[--Ir],
        Lr[Ir] = null,
        Li = Lr[--Ir],
        Lr[Ir] = null;
    for (; e === fr; )
        fr = vt[--yt],
        vt[yt] = null,
        sn = vt[--yt],
        vt[yt] = null,
        on = vt[--yt],
        vt[yt] = null
}
var ut = null
  , ct = null
  , he = !1
  , Tt = null;
function ah(e, t) {
    var n = xt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function Pd(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        ut = e,
        ct = Mn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        ut = e,
        ct = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = fr !== null ? {
            id: on,
            overflow: sn
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = xt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        ut = e,
        ct = null,
        !0) : !1;
    default:
        return !1
    }
}
function Va(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Ha(e) {
    if (he) {
        var t = ct;
        if (t) {
            var n = t;
            if (!Pd(e, t)) {
                if (Va(e))
                    throw Error(T(418));
                t = Mn(n.nextSibling);
                var r = ut;
                t && Pd(e, t) ? ah(r, n) : (e.flags = e.flags & -4097 | 2,
                he = !1,
                ut = e)
            }
        } else {
            if (Va(e))
                throw Error(T(418));
            e.flags = e.flags & -4097 | 2,
            he = !1,
            ut = e
        }
    }
}
function Td(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    ut = e
}
function Gs(e) {
    if (e !== ut)
        return !1;
    if (!he)
        return Td(e),
        he = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !za(e.type, e.memoizedProps)),
    t && (t = ct)) {
        if (Va(e))
            throw ch(),
            Error(T(418));
        for (; t; )
            ah(e, t),
            t = Mn(t.nextSibling)
    }
    if (Td(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(T(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            ct = Mn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            ct = null
        }
    } else
        ct = ut ? Mn(e.stateNode.nextSibling) : null;
    return !0
}
function ch() {
    for (var e = ct; e; )
        e = Mn(e.nextSibling)
}
function ro() {
    ct = ut = null,
    he = !1
}
function Yc(e) {
    Tt === null ? Tt = [e] : Tt.push(e)
}
var Gy = hn.ReactCurrentBatchConfig;
function Ro(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(T(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(T(147, e));
            var o = r
              , s = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(i) {
                var l = o.refs;
                i === null ? delete l[s] : l[s] = i
            }
            ,
            t._stringRef = s,
            t)
        }
        if (typeof e != "string")
            throw Error(T(284));
        if (!n._owner)
            throw Error(T(290, e))
    }
    return e
}
function Xs(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(T(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function Rd(e) {
    var t = e._init;
    return t(e._payload)
}
function uh(e) {
    function t(h, m) {
        if (e) {
            var y = h.deletions;
            y === null ? (h.deletions = [m],
            h.flags |= 16) : y.push(m)
        }
    }
    function n(h, m) {
        if (!e)
            return null;
        for (; m !== null; )
            t(h, m),
            m = m.sibling;
        return null
    }
    function r(h, m) {
        for (h = new Map; m !== null; )
            m.key !== null ? h.set(m.key, m) : h.set(m.index, m),
            m = m.sibling;
        return h
    }
    function o(h, m) {
        return h = zn(h, m),
        h.index = 0,
        h.sibling = null,
        h
    }
    function s(h, m, y) {
        return h.index = y,
        e ? (y = h.alternate,
        y !== null ? (y = y.index,
        y < m ? (h.flags |= 2,
        m) : y) : (h.flags |= 2,
        m)) : (h.flags |= 1048576,
        m)
    }
    function i(h) {
        return e && h.alternate === null && (h.flags |= 2),
        h
    }
    function l(h, m, y, S) {
        return m === null || m.tag !== 6 ? (m = sa(y, h.mode, S),
        m.return = h,
        m) : (m = o(m, y),
        m.return = h,
        m)
    }
    function a(h, m, y, S) {
        var E = y.type;
        return E === jr ? p(h, m, y.props.children, S, y.key) : m !== null && (m.elementType === E || typeof E == "object" && E !== null && E.$$typeof === wn && Rd(E) === m.type) ? (S = o(m, y.props),
        S.ref = Ro(h, m, y),
        S.return = h,
        S) : (S = vi(y.type, y.key, y.props, null, h.mode, S),
        S.ref = Ro(h, m, y),
        S.return = h,
        S)
    }
    function u(h, m, y, S) {
        return m === null || m.tag !== 4 || m.stateNode.containerInfo !== y.containerInfo || m.stateNode.implementation !== y.implementation ? (m = ia(y, h.mode, S),
        m.return = h,
        m) : (m = o(m, y.children || []),
        m.return = h,
        m)
    }
    function p(h, m, y, S, E) {
        return m === null || m.tag !== 7 ? (m = ur(y, h.mode, S, E),
        m.return = h,
        m) : (m = o(m, y),
        m.return = h,
        m)
    }
    function f(h, m, y) {
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return m = sa("" + m, h.mode, y),
            m.return = h,
            m;
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case zs:
                return y = vi(m.type, m.key, m.props, null, h.mode, y),
                y.ref = Ro(h, null, m),
                y.return = h,
                y;
            case kr:
                return m = ia(m, h.mode, y),
                m.return = h,
                m;
            case wn:
                var S = m._init;
                return f(h, S(m._payload), y)
            }
            if (_o(m) || Co(m))
                return m = ur(m, h.mode, y, null),
                m.return = h,
                m;
            Xs(h, m)
        }
        return null
    }
    function d(h, m, y, S) {
        var E = m !== null ? m.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number")
            return E !== null ? null : l(h, m, "" + y, S);
        if (typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case zs:
                return y.key === E ? a(h, m, y, S) : null;
            case kr:
                return y.key === E ? u(h, m, y, S) : null;
            case wn:
                return E = y._init,
                d(h, m, E(y._payload), S)
            }
            if (_o(y) || Co(y))
                return E !== null ? null : p(h, m, y, S, null);
            Xs(h, y)
        }
        return null
    }
    function x(h, m, y, S, E) {
        if (typeof S == "string" && S !== "" || typeof S == "number")
            return h = h.get(y) || null,
            l(m, h, "" + S, E);
        if (typeof S == "object" && S !== null) {
            switch (S.$$typeof) {
            case zs:
                return h = h.get(S.key === null ? y : S.key) || null,
                a(m, h, S, E);
            case kr:
                return h = h.get(S.key === null ? y : S.key) || null,
                u(m, h, S, E);
            case wn:
                var C = S._init;
                return x(h, m, y, C(S._payload), E)
            }
            if (_o(S) || Co(S))
                return h = h.get(y) || null,
                p(m, h, S, E, null);
            Xs(m, S)
        }
        return null
    }
    function v(h, m, y, S) {
        for (var E = null, C = null, N = m, j = m = 0, R = null; N !== null && j < y.length; j++) {
            N.index > j ? (R = N,
            N = null) : R = N.sibling;
            var A = d(h, N, y[j], S);
            if (A === null) {
                N === null && (N = R);
                break
            }
            e && N && A.alternate === null && t(h, N),
            m = s(A, m, j),
            C === null ? E = A : C.sibling = A,
            C = A,
            N = R
        }
        if (j === y.length)
            return n(h, N),
            he && er(h, j),
            E;
        if (N === null) {
            for (; j < y.length; j++)
                N = f(h, y[j], S),
                N !== null && (m = s(N, m, j),
                C === null ? E = N : C.sibling = N,
                C = N);
            return he && er(h, j),
            E
        }
        for (N = r(h, N); j < y.length; j++)
            R = x(N, h, j, y[j], S),
            R !== null && (e && R.alternate !== null && N.delete(R.key === null ? j : R.key),
            m = s(R, m, j),
            C === null ? E = R : C.sibling = R,
            C = R);
        return e && N.forEach(function(_) {
            return t(h, _)
        }),
        he && er(h, j),
        E
    }
    function g(h, m, y, S) {
        var E = Co(y);
        if (typeof E != "function")
            throw Error(T(150));
        if (y = E.call(y),
        y == null)
            throw Error(T(151));
        for (var C = E = null, N = m, j = m = 0, R = null, A = y.next(); N !== null && !A.done; j++,
        A = y.next()) {
            N.index > j ? (R = N,
            N = null) : R = N.sibling;
            var _ = d(h, N, A.value, S);
            if (_ === null) {
                N === null && (N = R);
                break
            }
            e && N && _.alternate === null && t(h, N),
            m = s(_, m, j),
            C === null ? E = _ : C.sibling = _,
            C = _,
            N = R
        }
        if (A.done)
            return n(h, N),
            he && er(h, j),
            E;
        if (N === null) {
            for (; !A.done; j++,
            A = y.next())
                A = f(h, A.value, S),
                A !== null && (m = s(A, m, j),
                C === null ? E = A : C.sibling = A,
                C = A);
            return he && er(h, j),
            E
        }
        for (N = r(h, N); !A.done; j++,
        A = y.next())
            A = x(N, h, j, A.value, S),
            A !== null && (e && A.alternate !== null && N.delete(A.key === null ? j : A.key),
            m = s(A, m, j),
            C === null ? E = A : C.sibling = A,
            C = A);
        return e && N.forEach(function(D) {
            return t(h, D)
        }),
        he && er(h, j),
        E
    }
    function w(h, m, y, S) {
        if (typeof y == "object" && y !== null && y.type === jr && y.key === null && (y = y.props.children),
        typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case zs:
                e: {
                    for (var E = y.key, C = m; C !== null; ) {
                        if (C.key === E) {
                            if (E = y.type,
                            E === jr) {
                                if (C.tag === 7) {
                                    n(h, C.sibling),
                                    m = o(C, y.props.children),
                                    m.return = h,
                                    h = m;
                                    break e
                                }
                            } else if (C.elementType === E || typeof E == "object" && E !== null && E.$$typeof === wn && Rd(E) === C.type) {
                                n(h, C.sibling),
                                m = o(C, y.props),
                                m.ref = Ro(h, C, y),
                                m.return = h,
                                h = m;
                                break e
                            }
                            n(h, C);
                            break
                        } else
                            t(h, C);
                        C = C.sibling
                    }
                    y.type === jr ? (m = ur(y.props.children, h.mode, S, y.key),
                    m.return = h,
                    h = m) : (S = vi(y.type, y.key, y.props, null, h.mode, S),
                    S.ref = Ro(h, m, y),
                    S.return = h,
                    h = S)
                }
                return i(h);
            case kr:
                e: {
                    for (C = y.key; m !== null; ) {
                        if (m.key === C)
                            if (m.tag === 4 && m.stateNode.containerInfo === y.containerInfo && m.stateNode.implementation === y.implementation) {
                                n(h, m.sibling),
                                m = o(m, y.children || []),
                                m.return = h,
                                h = m;
                                break e
                            } else {
                                n(h, m);
                                break
                            }
                        else
                            t(h, m);
                        m = m.sibling
                    }
                    m = ia(y, h.mode, S),
                    m.return = h,
                    h = m
                }
                return i(h);
            case wn:
                return C = y._init,
                w(h, m, C(y._payload), S)
            }
            if (_o(y))
                return v(h, m, y, S);
            if (Co(y))
                return g(h, m, y, S);
            Xs(h, y)
        }
        return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y,
        m !== null && m.tag === 6 ? (n(h, m.sibling),
        m = o(m, y),
        m.return = h,
        h = m) : (n(h, m),
        m = sa(y, h.mode, S),
        m.return = h,
        h = m),
        i(h)) : n(h, m)
    }
    return w
}
var oo = uh(!0)
  , dh = uh(!1)
  , Ii = Yn(null)
  , Mi = null
  , Mr = null
  , Gc = null;
function Xc() {
    Gc = Mr = Mi = null
}
function qc(e) {
    var t = Ii.current;
    fe(Ii),
    e._currentValue = t
}
function Wa(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function Ur(e, t) {
    Mi = e,
    Gc = Mr = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (qe = !0),
    e.firstContext = null)
}
function bt(e) {
    var t = e._currentValue;
    if (Gc !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        Mr === null) {
            if (Mi === null)
                throw Error(T(308));
            Mr = e,
            Mi.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            Mr = Mr.next = e;
    return t
}
var rr = null;
function Jc(e) {
    rr === null ? rr = [e] : rr.push(e)
}
function fh(e, t, n, r) {
    var o = t.interleaved;
    return o === null ? (n.next = n,
    Jc(t)) : (n.next = o.next,
    o.next = n),
    t.interleaved = n,
    un(e, r)
}
function un(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var bn = !1;
function Zc(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function ph(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function ln(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function _n(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    ee & 2) {
        var o = r.pending;
        return o === null ? t.next = t : (t.next = o.next,
        o.next = t),
        r.pending = t,
        un(e, n)
    }
    return o = r.interleaved,
    o === null ? (t.next = t,
    Jc(r)) : (t.next = o.next,
    o.next = t),
    r.interleaved = t,
    un(e, n)
}
function di(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Fc(e, n)
    }
}
function Od(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var o = null
          , s = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var i = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                s === null ? o = s = i : s = s.next = i,
                n = n.next
            } while (n !== null);
            s === null ? o = s = t : s = s.next = t
        } else
            o = s = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: o,
            lastBaseUpdate: s,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function _i(e, t, n, r) {
    var o = e.updateQueue;
    bn = !1;
    var s = o.firstBaseUpdate
      , i = o.lastBaseUpdate
      , l = o.shared.pending;
    if (l !== null) {
        o.shared.pending = null;
        var a = l
          , u = a.next;
        a.next = null,
        i === null ? s = u : i.next = u,
        i = a;
        var p = e.alternate;
        p !== null && (p = p.updateQueue,
        l = p.lastBaseUpdate,
        l !== i && (l === null ? p.firstBaseUpdate = u : l.next = u,
        p.lastBaseUpdate = a))
    }
    if (s !== null) {
        var f = o.baseState;
        i = 0,
        p = u = a = null,
        l = s;
        do {
            var d = l.lane
              , x = l.eventTime;
            if ((r & d) === d) {
                p !== null && (p = p.next = {
                    eventTime: x,
                    lane: 0,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                });
                e: {
                    var v = e
                      , g = l;
                    switch (d = t,
                    x = n,
                    g.tag) {
                    case 1:
                        if (v = g.payload,
                        typeof v == "function") {
                            f = v.call(x, f, d);
                            break e
                        }
                        f = v;
                        break e;
                    case 3:
                        v.flags = v.flags & -65537 | 128;
                    case 0:
                        if (v = g.payload,
                        d = typeof v == "function" ? v.call(x, f, d) : v,
                        d == null)
                            break e;
                        f = ye({}, f, d);
                        break e;
                    case 2:
                        bn = !0
                    }
                }
                l.callback !== null && l.lane !== 0 && (e.flags |= 64,
                d = o.effects,
                d === null ? o.effects = [l] : d.push(l))
            } else
                x = {
                    eventTime: x,
                    lane: d,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                },
                p === null ? (u = p = x,
                a = f) : p = p.next = x,
                i |= d;
            if (l = l.next,
            l === null) {
                if (l = o.shared.pending,
                l === null)
                    break;
                d = l,
                l = d.next,
                d.next = null,
                o.lastBaseUpdate = d,
                o.shared.pending = null
            }
        } while (!0);
        if (p === null && (a = f),
        o.baseState = a,
        o.firstBaseUpdate = u,
        o.lastBaseUpdate = p,
        t = o.shared.interleaved,
        t !== null) {
            o = t;
            do
                i |= o.lane,
                o = o.next;
            while (o !== t)
        } else
            s === null && (o.shared.lanes = 0);
        hr |= i,
        e.lanes = i,
        e.memoizedState = f
    }
}
function Ad(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , o = r.callback;
            if (o !== null) {
                if (r.callback = null,
                r = n,
                typeof o != "function")
                    throw Error(T(191, o));
                o.call(r)
            }
        }
}
var Rs = {}
  , Kt = Yn(Rs)
  , as = Yn(Rs)
  , cs = Yn(Rs);
function or(e) {
    if (e === Rs)
        throw Error(T(174));
    return e
}
function eu(e, t) {
    switch (ae(cs, t),
    ae(as, e),
    ae(Kt, Rs),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ca(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Ca(t, e)
    }
    fe(Kt),
    ae(Kt, t)
}
function so() {
    fe(Kt),
    fe(as),
    fe(cs)
}
function hh(e) {
    or(cs.current);
    var t = or(Kt.current)
      , n = Ca(t, e.type);
    t !== n && (ae(as, e),
    ae(Kt, n))
}
function tu(e) {
    as.current === e && (fe(Kt),
    fe(as))
}
var me = Yn(0);
function Di(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Zl = [];
function nu() {
    for (var e = 0; e < Zl.length; e++)
        Zl[e]._workInProgressVersionPrimary = null;
    Zl.length = 0
}
var fi = hn.ReactCurrentDispatcher
  , ea = hn.ReactCurrentBatchConfig
  , pr = 0
  , ve = null
  , Pe = null
  , Ae = null
  , Fi = !1
  , Wo = !1
  , us = 0
  , Xy = 0;
function Fe() {
    throw Error(T(321))
}
function ru(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Lt(e[n], t[n]))
            return !1;
    return !0
}
function ou(e, t, n, r, o, s) {
    if (pr = s,
    ve = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    fi.current = e === null || e.memoizedState === null ? e0 : t0,
    e = n(r, o),
    Wo) {
        s = 0;
        do {
            if (Wo = !1,
            us = 0,
            25 <= s)
                throw Error(T(301));
            s += 1,
            Ae = Pe = null,
            t.updateQueue = null,
            fi.current = n0,
            e = n(r, o)
        } while (Wo)
    }
    if (fi.current = zi,
    t = Pe !== null && Pe.next !== null,
    pr = 0,
    Ae = Pe = ve = null,
    Fi = !1,
    t)
        throw Error(T(300));
    return e
}
function su() {
    var e = us !== 0;
    return us = 0,
    e
}
function Bt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Ae === null ? ve.memoizedState = Ae = e : Ae = Ae.next = e,
    Ae
}
function St() {
    if (Pe === null) {
        var e = ve.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = Pe.next;
    var t = Ae === null ? ve.memoizedState : Ae.next;
    if (t !== null)
        Ae = t,
        Pe = e;
    else {
        if (e === null)
            throw Error(T(310));
        Pe = e,
        e = {
            memoizedState: Pe.memoizedState,
            baseState: Pe.baseState,
            baseQueue: Pe.baseQueue,
            queue: Pe.queue,
            next: null
        },
        Ae === null ? ve.memoizedState = Ae = e : Ae = Ae.next = e
    }
    return Ae
}
function ds(e, t) {
    return typeof t == "function" ? t(e) : t
}
function ta(e) {
    var t = St()
      , n = t.queue;
    if (n === null)
        throw Error(T(311));
    n.lastRenderedReducer = e;
    var r = Pe
      , o = r.baseQueue
      , s = n.pending;
    if (s !== null) {
        if (o !== null) {
            var i = o.next;
            o.next = s.next,
            s.next = i
        }
        r.baseQueue = o = s,
        n.pending = null
    }
    if (o !== null) {
        s = o.next,
        r = r.baseState;
        var l = i = null
          , a = null
          , u = s;
        do {
            var p = u.lane;
            if ((pr & p) === p)
                a !== null && (a = a.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var f = {
                    lane: p,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                a === null ? (l = a = f,
                i = r) : a = a.next = f,
                ve.lanes |= p,
                hr |= p
            }
            u = u.next
        } while (u !== null && u !== s);
        a === null ? i = r : a.next = l,
        Lt(r, t.memoizedState) || (qe = !0),
        t.memoizedState = r,
        t.baseState = i,
        t.baseQueue = a,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        o = e;
        do
            s = o.lane,
            ve.lanes |= s,
            hr |= s,
            o = o.next;
        while (o !== e)
    } else
        o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function na(e) {
    var t = St()
      , n = t.queue;
    if (n === null)
        throw Error(T(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , o = n.pending
      , s = t.memoizedState;
    if (o !== null) {
        n.pending = null;
        var i = o = o.next;
        do
            s = e(s, i.action),
            i = i.next;
        while (i !== o);
        Lt(s, t.memoizedState) || (qe = !0),
        t.memoizedState = s,
        t.baseQueue === null && (t.baseState = s),
        n.lastRenderedState = s
    }
    return [s, r]
}
function mh() {}
function gh(e, t) {
    var n = ve
      , r = St()
      , o = t()
      , s = !Lt(r.memoizedState, o);
    if (s && (r.memoizedState = o,
    qe = !0),
    r = r.queue,
    iu(xh.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || Ae !== null && Ae.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        fs(9, yh.bind(null, n, r, o, t), void 0, null),
        Le === null)
            throw Error(T(349));
        pr & 30 || vh(n, t, o)
    }
    return o
}
function vh(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = ve.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ve.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function yh(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    wh(t) && bh(e)
}
function xh(e, t, n) {
    return n(function() {
        wh(t) && bh(e)
    })
}
function wh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Lt(e, n)
    } catch {
        return !0
    }
}
function bh(e) {
    var t = un(e, 1);
    t !== null && Ot(t, e, 1, -1)
}
function Ld(e) {
    var t = Bt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ds,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Zy.bind(null, ve, e),
    [t.memoizedState, e]
}
function fs(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = ve.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ve.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function Sh() {
    return St().memoizedState
}
function pi(e, t, n, r) {
    var o = Bt();
    ve.flags |= e,
    o.memoizedState = fs(1 | t, n, void 0, r === void 0 ? null : r)
}
function ll(e, t, n, r) {
    var o = St();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (Pe !== null) {
        var i = Pe.memoizedState;
        if (s = i.destroy,
        r !== null && ru(r, i.deps)) {
            o.memoizedState = fs(t, n, s, r);
            return
        }
    }
    ve.flags |= e,
    o.memoizedState = fs(1 | t, n, s, r)
}
function Id(e, t) {
    return pi(8390656, 8, e, t)
}
function iu(e, t) {
    return ll(2048, 8, e, t)
}
function Eh(e, t) {
    return ll(4, 2, e, t)
}
function Nh(e, t) {
    return ll(4, 4, e, t)
}
function Ch(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function kh(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    ll(4, 4, Ch.bind(null, t, e), n)
}
function lu() {}
function jh(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ru(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function Ph(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ru(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function Th(e, t, n) {
    return pr & 21 ? (Lt(n, t) || (n = Ip(),
    ve.lanes |= n,
    hr |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    qe = !0),
    e.memoizedState = n)
}
function qy(e, t) {
    var n = ne;
    ne = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = ea.transition;
    ea.transition = {};
    try {
        e(!1),
        t()
    } finally {
        ne = n,
        ea.transition = r
    }
}
function Rh() {
    return St().memoizedState
}
function Jy(e, t, n) {
    var r = Fn(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    Oh(e))
        Ah(t, n);
    else if (n = fh(e, t, n, r),
    n !== null) {
        var o = Qe();
        Ot(n, e, r, o),
        Lh(n, t, r)
    }
}
function Zy(e, t, n) {
    var r = Fn(e)
      , o = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (Oh(e))
        Ah(t, o);
    else {
        var s = e.alternate;
        if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer,
        s !== null))
            try {
                var i = t.lastRenderedState
                  , l = s(i, n);
                if (o.hasEagerState = !0,
                o.eagerState = l,
                Lt(l, i)) {
                    var a = t.interleaved;
                    a === null ? (o.next = o,
                    Jc(t)) : (o.next = a.next,
                    a.next = o),
                    t.interleaved = o;
                    return
                }
            } catch {} finally {}
        n = fh(e, t, o, r),
        n !== null && (o = Qe(),
        Ot(n, e, r, o),
        Lh(n, t, r))
    }
}
function Oh(e) {
    var t = e.alternate;
    return e === ve || t !== null && t === ve
}
function Ah(e, t) {
    Wo = Fi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function Lh(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Fc(e, n)
    }
}
var zi = {
    readContext: bt,
    useCallback: Fe,
    useContext: Fe,
    useEffect: Fe,
    useImperativeHandle: Fe,
    useInsertionEffect: Fe,
    useLayoutEffect: Fe,
    useMemo: Fe,
    useReducer: Fe,
    useRef: Fe,
    useState: Fe,
    useDebugValue: Fe,
    useDeferredValue: Fe,
    useTransition: Fe,
    useMutableSource: Fe,
    useSyncExternalStore: Fe,
    useId: Fe,
    unstable_isNewReconciler: !1
}
  , e0 = {
    readContext: bt,
    useCallback: function(e, t) {
        return Bt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: bt,
    useEffect: Id,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        pi(4194308, 4, Ch.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return pi(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return pi(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Bt();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Bt();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Jy.bind(null, ve, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Bt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Ld,
    useDebugValue: lu,
    useDeferredValue: function(e) {
        return Bt().memoizedState = e
    },
    useTransition: function() {
        var e = Ld(!1)
          , t = e[0];
        return e = qy.bind(null, e[1]),
        Bt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = ve
          , o = Bt();
        if (he) {
            if (n === void 0)
                throw Error(T(407));
            n = n()
        } else {
            if (n = t(),
            Le === null)
                throw Error(T(349));
            pr & 30 || vh(r, t, n)
        }
        o.memoizedState = n;
        var s = {
            value: n,
            getSnapshot: t
        };
        return o.queue = s,
        Id(xh.bind(null, r, s, e), [e]),
        r.flags |= 2048,
        fs(9, yh.bind(null, r, s, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Bt()
          , t = Le.identifierPrefix;
        if (he) {
            var n = sn
              , r = on;
            n = (r & ~(1 << 32 - Rt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = us++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = Xy++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , t0 = {
    readContext: bt,
    useCallback: jh,
    useContext: bt,
    useEffect: iu,
    useImperativeHandle: kh,
    useInsertionEffect: Eh,
    useLayoutEffect: Nh,
    useMemo: Ph,
    useReducer: ta,
    useRef: Sh,
    useState: function() {
        return ta(ds)
    },
    useDebugValue: lu,
    useDeferredValue: function(e) {
        var t = St();
        return Th(t, Pe.memoizedState, e)
    },
    useTransition: function() {
        var e = ta(ds)[0]
          , t = St().memoizedState;
        return [e, t]
    },
    useMutableSource: mh,
    useSyncExternalStore: gh,
    useId: Rh,
    unstable_isNewReconciler: !1
}
  , n0 = {
    readContext: bt,
    useCallback: jh,
    useContext: bt,
    useEffect: iu,
    useImperativeHandle: kh,
    useInsertionEffect: Eh,
    useLayoutEffect: Nh,
    useMemo: Ph,
    useReducer: na,
    useRef: Sh,
    useState: function() {
        return na(ds)
    },
    useDebugValue: lu,
    useDeferredValue: function(e) {
        var t = St();
        return Pe === null ? t.memoizedState = e : Th(t, Pe.memoizedState, e)
    },
    useTransition: function() {
        var e = na(ds)[0]
          , t = St().memoizedState;
        return [e, t]
    },
    useMutableSource: mh,
    useSyncExternalStore: gh,
    useId: Rh,
    unstable_isNewReconciler: !1
};
function Ct(e, t) {
    if (e && e.defaultProps) {
        t = ye({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Qa(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : ye({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var al = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? wr(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Qe()
          , o = Fn(e)
          , s = ln(r, o);
        s.payload = t,
        n != null && (s.callback = n),
        t = _n(e, s, o),
        t !== null && (Ot(t, e, o, r),
        di(t, e, o))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Qe()
          , o = Fn(e)
          , s = ln(r, o);
        s.tag = 1,
        s.payload = t,
        n != null && (s.callback = n),
        t = _n(e, s, o),
        t !== null && (Ot(t, e, o, r),
        di(t, e, o))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Qe()
          , r = Fn(e)
          , o = ln(n, r);
        o.tag = 2,
        t != null && (o.callback = t),
        t = _n(e, o, r),
        t !== null && (Ot(t, e, r, n),
        di(t, e, r))
    }
};
function Md(e, t, n, r, o, s, i) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, i) : t.prototype && t.prototype.isPureReactComponent ? !os(n, r) || !os(o, s) : !0
}
function Ih(e, t, n) {
    var r = !1
      , o = Un
      , s = t.contextType;
    return typeof s == "object" && s !== null ? s = bt(s) : (o = Ze(t) ? dr : Ue.current,
    r = t.contextTypes,
    s = (r = r != null) ? no(e, o) : Un),
    t = new t(n,s),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = al,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = o,
    e.__reactInternalMemoizedMaskedChildContext = s),
    t
}
function _d(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && al.enqueueReplaceState(t, t.state, null)
}
function Ka(e, t, n, r) {
    var o = e.stateNode;
    o.props = n,
    o.state = e.memoizedState,
    o.refs = {},
    Zc(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? o.context = bt(s) : (s = Ze(t) ? dr : Ue.current,
    o.context = no(e, s)),
    o.state = e.memoizedState,
    s = t.getDerivedStateFromProps,
    typeof s == "function" && (Qa(e, t, s, n),
    o.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state,
    typeof o.componentWillMount == "function" && o.componentWillMount(),
    typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
    t !== o.state && al.enqueueReplaceState(o, o.state, null),
    _i(e, n, o, r),
    o.state = e.memoizedState),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308)
}
function io(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += Rv(r),
            r = r.return;
        while (r);
        var o = n
    } catch (s) {
        o = `
Error generating stack: ` + s.message + `
` + s.stack
    }
    return {
        value: e,
        source: t,
        stack: o,
        digest: null
    }
}
function ra(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Ya(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var r0 = typeof WeakMap == "function" ? WeakMap : Map;
function Mh(e, t, n) {
    n = ln(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Bi || (Bi = !0,
        oc = r),
        Ya(e, t)
    }
    ,
    n
}
function _h(e, t, n) {
    n = ln(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var o = t.value;
        n.payload = function() {
            return r(o)
        }
        ,
        n.callback = function() {
            Ya(e, t)
        }
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
        Ya(e, t),
        typeof r != "function" && (Dn === null ? Dn = new Set([this]) : Dn.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: i !== null ? i : ""
        })
    }
    ),
    n
}
function Dd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new r0;
        var o = new Set;
        r.set(t, o)
    } else
        o = r.get(t),
        o === void 0 && (o = new Set,
        r.set(t, o));
    o.has(n) || (o.add(n),
    e = v0.bind(null, e, t, n),
    t.then(e, e))
}
function Fd(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function zd(e, t, n, r, o) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = o,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = ln(-1, 1),
    t.tag = 2,
    _n(n, t, 1))),
    n.lanes |= 1),
    e)
}
var o0 = hn.ReactCurrentOwner
  , qe = !1;
function He(e, t, n, r) {
    t.child = e === null ? dh(t, null, n, r) : oo(t, e.child, n, r)
}
function $d(e, t, n, r, o) {
    n = n.render;
    var s = t.ref;
    return Ur(t, o),
    r = ou(e, t, n, r, s, o),
    n = su(),
    e !== null && !qe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    dn(e, t, o)) : (he && n && Qc(t),
    t.flags |= 1,
    He(e, t, r, o),
    t.child)
}
function Bd(e, t, n, r, o) {
    if (e === null) {
        var s = n.type;
        return typeof s == "function" && !mu(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = s,
        Dh(e, t, s, r, o)) : (e = vi(n.type, null, r, t, t.mode, o),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (s = e.child,
    !(e.lanes & o)) {
        var i = s.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : os,
        n(i, r) && e.ref === t.ref)
            return dn(e, t, o)
    }
    return t.flags |= 1,
    e = zn(s, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Dh(e, t, n, r, o) {
    if (e !== null) {
        var s = e.memoizedProps;
        if (os(s, r) && e.ref === t.ref)
            if (qe = !1,
            t.pendingProps = r = s,
            (e.lanes & o) !== 0)
                e.flags & 131072 && (qe = !0);
            else
                return t.lanes = e.lanes,
                dn(e, t, o)
    }
    return Ga(e, t, n, r, o)
}
function Fh(e, t, n) {
    var r = t.pendingProps
      , o = r.children
      , s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            ae(Dr, lt),
            lt |= n;
        else {
            if (!(n & 1073741824))
                return e = s !== null ? s.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                ae(Dr, lt),
                lt |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = s !== null ? s.baseLanes : n,
            ae(Dr, lt),
            lt |= r
        }
    else
        s !== null ? (r = s.baseLanes | n,
        t.memoizedState = null) : r = n,
        ae(Dr, lt),
        lt |= r;
    return He(e, t, o, n),
    t.child
}
function zh(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function Ga(e, t, n, r, o) {
    var s = Ze(n) ? dr : Ue.current;
    return s = no(t, s),
    Ur(t, o),
    n = ou(e, t, n, r, s, o),
    r = su(),
    e !== null && !qe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    dn(e, t, o)) : (he && r && Qc(t),
    t.flags |= 1,
    He(e, t, n, o),
    t.child)
}
function Ud(e, t, n, r, o) {
    if (Ze(n)) {
        var s = !0;
        Oi(t)
    } else
        s = !1;
    if (Ur(t, o),
    t.stateNode === null)
        hi(e, t),
        Ih(t, n, r),
        Ka(t, n, r, o),
        r = !0;
    else if (e === null) {
        var i = t.stateNode
          , l = t.memoizedProps;
        i.props = l;
        var a = i.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = bt(u) : (u = Ze(n) ? dr : Ue.current,
        u = no(t, u));
        var p = n.getDerivedStateFromProps
          , f = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
        f || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (l !== r || a !== u) && _d(t, i, r, u),
        bn = !1;
        var d = t.memoizedState;
        i.state = d,
        _i(t, r, i, o),
        a = t.memoizedState,
        l !== r || d !== a || Je.current || bn ? (typeof p == "function" && (Qa(t, n, p, r),
        a = t.memoizedState),
        (l = bn || Md(t, n, l, r, d, a, u)) ? (f || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(),
        typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = a),
        i.props = r,
        i.state = a,
        i.context = u,
        r = l) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        i = t.stateNode,
        ph(e, t),
        l = t.memoizedProps,
        u = t.type === t.elementType ? l : Ct(t.type, l),
        i.props = u,
        f = t.pendingProps,
        d = i.context,
        a = n.contextType,
        typeof a == "object" && a !== null ? a = bt(a) : (a = Ze(n) ? dr : Ue.current,
        a = no(t, a));
        var x = n.getDerivedStateFromProps;
        (p = typeof x == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (l !== f || d !== a) && _d(t, i, r, a),
        bn = !1,
        d = t.memoizedState,
        i.state = d,
        _i(t, r, i, o);
        var v = t.memoizedState;
        l !== f || d !== v || Je.current || bn ? (typeof x == "function" && (Qa(t, n, x, r),
        v = t.memoizedState),
        (u = bn || Md(t, n, u, r, d, v, a) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, v, a),
        typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, v, a)),
        typeof i.componentDidUpdate == "function" && (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = v),
        i.props = r,
        i.state = v,
        i.context = a,
        r = u) : (typeof i.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return Xa(e, t, n, r, s, o)
}
function Xa(e, t, n, r, o, s) {
    zh(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i)
        return o && jd(t, n, !1),
        dn(e, t, s);
    r = t.stateNode,
    o0.current = t;
    var l = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && i ? (t.child = oo(t, e.child, null, s),
    t.child = oo(t, null, l, s)) : He(e, t, l, s),
    t.memoizedState = r.state,
    o && jd(t, n, !0),
    t.child
}
function $h(e) {
    var t = e.stateNode;
    t.pendingContext ? kd(e, t.pendingContext, t.pendingContext !== t.context) : t.context && kd(e, t.context, !1),
    eu(e, t.containerInfo)
}
function Vd(e, t, n, r, o) {
    return ro(),
    Yc(o),
    t.flags |= 256,
    He(e, t, n, r),
    t.child
}
var qa = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Ja(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function Bh(e, t, n) {
    var r = t.pendingProps, o = me.current, s = !1, i = (t.flags & 128) !== 0, l;
    if ((l = i) || (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l ? (s = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1),
    ae(me, o & 1),
    e === null)
        return Ha(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (i = r.children,
        e = r.fallback,
        s ? (r = t.mode,
        s = t.child,
        i = {
            mode: "hidden",
            children: i
        },
        !(r & 1) && s !== null ? (s.childLanes = 0,
        s.pendingProps = i) : s = dl(i, r, 0, null),
        e = ur(e, r, n, null),
        s.return = t,
        e.return = t,
        s.sibling = e,
        t.child = s,
        t.child.memoizedState = Ja(n),
        t.memoizedState = qa,
        e) : au(t, i));
    if (o = e.memoizedState,
    o !== null && (l = o.dehydrated,
    l !== null))
        return s0(e, t, i, r, l, o, n);
    if (s) {
        s = r.fallback,
        i = t.mode,
        o = e.child,
        l = o.sibling;
        var a = {
            mode: "hidden",
            children: r.children
        };
        return !(i & 1) && t.child !== o ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = a,
        t.deletions = null) : (r = zn(o, a),
        r.subtreeFlags = o.subtreeFlags & 14680064),
        l !== null ? s = zn(l, s) : (s = ur(s, i, n, null),
        s.flags |= 2),
        s.return = t,
        r.return = t,
        r.sibling = s,
        t.child = r,
        r = s,
        s = t.child,
        i = e.child.memoizedState,
        i = i === null ? Ja(n) : {
            baseLanes: i.baseLanes | n,
            cachePool: null,
            transitions: i.transitions
        },
        s.memoizedState = i,
        s.childLanes = e.childLanes & ~n,
        t.memoizedState = qa,
        r
    }
    return s = e.child,
    e = s.sibling,
    r = zn(s, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function au(e, t) {
    return t = dl({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function qs(e, t, n, r) {
    return r !== null && Yc(r),
    oo(t, e.child, null, n),
    e = au(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function s0(e, t, n, r, o, s, i) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = ra(Error(T(422))),
        qs(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (s = r.fallback,
        o = t.mode,
        r = dl({
            mode: "visible",
            children: r.children
        }, o, 0, null),
        s = ur(s, o, i, null),
        s.flags |= 2,
        r.return = t,
        s.return = t,
        r.sibling = s,
        t.child = r,
        t.mode & 1 && oo(t, e.child, null, i),
        t.child.memoizedState = Ja(i),
        t.memoizedState = qa,
        s);
    if (!(t.mode & 1))
        return qs(e, t, i, null);
    if (o.data === "$!") {
        if (r = o.nextSibling && o.nextSibling.dataset,
        r)
            var l = r.dgst;
        return r = l,
        s = Error(T(419)),
        r = ra(s, r, void 0),
        qs(e, t, i, r)
    }
    if (l = (i & e.childLanes) !== 0,
    qe || l) {
        if (r = Le,
        r !== null) {
            switch (i & -i) {
            case 4:
                o = 2;
                break;
            case 16:
                o = 8;
                break;
            case 64:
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
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                o = 32;
                break;
            case 536870912:
                o = 268435456;
                break;
            default:
                o = 0
            }
            o = o & (r.suspendedLanes | i) ? 0 : o,
            o !== 0 && o !== s.retryLane && (s.retryLane = o,
            un(e, o),
            Ot(r, e, o, -1))
        }
        return hu(),
        r = ra(Error(T(421))),
        qs(e, t, i, r)
    }
    return o.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = y0.bind(null, e),
    o._reactRetry = t,
    null) : (e = s.treeContext,
    ct = Mn(o.nextSibling),
    ut = t,
    he = !0,
    Tt = null,
    e !== null && (vt[yt++] = on,
    vt[yt++] = sn,
    vt[yt++] = fr,
    on = e.id,
    sn = e.overflow,
    fr = t),
    t = au(t, r.children),
    t.flags |= 4096,
    t)
}
function Hd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    Wa(e.return, t, n)
}
function oa(e, t, n, r, o) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o
    } : (s.isBackwards = t,
    s.rendering = null,
    s.renderingStartTime = 0,
    s.last = r,
    s.tail = n,
    s.tailMode = o)
}
function Uh(e, t, n) {
    var r = t.pendingProps
      , o = r.revealOrder
      , s = r.tail;
    if (He(e, t, r.children, n),
    r = me.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Hd(e, n, t);
                else if (e.tag === 19)
                    Hd(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (ae(me, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (o) {
        case "forwards":
            for (n = t.child,
            o = null; n !== null; )
                e = n.alternate,
                e !== null && Di(e) === null && (o = n),
                n = n.sibling;
            n = o,
            n === null ? (o = t.child,
            t.child = null) : (o = n.sibling,
            n.sibling = null),
            oa(t, !1, o, n, s);
            break;
        case "backwards":
            for (n = null,
            o = t.child,
            t.child = null; o !== null; ) {
                if (e = o.alternate,
                e !== null && Di(e) === null) {
                    t.child = o;
                    break
                }
                e = o.sibling,
                o.sibling = n,
                n = o,
                o = e
            }
            oa(t, !0, n, null, s);
            break;
        case "together":
            oa(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function hi(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function dn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    hr |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(T(153));
    if (t.child !== null) {
        for (e = t.child,
        n = zn(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = zn(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function i0(e, t, n) {
    switch (t.tag) {
    case 3:
        $h(t),
        ro();
        break;
    case 5:
        hh(t);
        break;
    case 1:
        Ze(t.type) && Oi(t);
        break;
    case 4:
        eu(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , o = t.memoizedProps.value;
        ae(Ii, r._currentValue),
        r._currentValue = o;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (ae(me, me.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? Bh(e, t, n) : (ae(me, me.current & 1),
            e = dn(e, t, n),
            e !== null ? e.sibling : null);
        ae(me, me.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return Uh(e, t, n);
            t.flags |= 128
        }
        if (o = t.memoizedState,
        o !== null && (o.rendering = null,
        o.tail = null,
        o.lastEffect = null),
        ae(me, me.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        Fh(e, t, n)
    }
    return dn(e, t, n)
}
var Vh, Za, Hh, Wh;
Vh = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Za = function() {}
;
Hh = function(e, t, n, r) {
    var o = e.memoizedProps;
    if (o !== r) {
        e = t.stateNode,
        or(Kt.current);
        var s = null;
        switch (n) {
        case "input":
            o = ba(e, o),
            r = ba(e, r),
            s = [];
            break;
        case "select":
            o = ye({}, o, {
                value: void 0
            }),
            r = ye({}, r, {
                value: void 0
            }),
            s = [];
            break;
        case "textarea":
            o = Na(e, o),
            r = Na(e, r),
            s = [];
            break;
        default:
            typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ti)
        }
        ka(n, r);
        var i;
        n = null;
        for (u in o)
            if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
                if (u === "style") {
                    var l = o[u];
                    for (i in l)
                        l.hasOwnProperty(i) && (n || (n = {}),
                        n[i] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (qo.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
        for (u in r) {
            var a = r[u];
            if (l = o != null ? o[u] : void 0,
            r.hasOwnProperty(u) && a !== l && (a != null || l != null))
                if (u === "style")
                    if (l) {
                        for (i in l)
                            !l.hasOwnProperty(i) || a && a.hasOwnProperty(i) || (n || (n = {}),
                            n[i] = "");
                        for (i in a)
                            a.hasOwnProperty(i) && l[i] !== a[i] && (n || (n = {}),
                            n[i] = a[i])
                    } else
                        n || (s || (s = []),
                        s.push(u, n)),
                        n = a;
                else
                    u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                    l = l ? l.__html : void 0,
                    a != null && l !== a && (s = s || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (s = s || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (qo.hasOwnProperty(u) ? (a != null && u === "onScroll" && de("scroll", e),
                    s || l === a || (s = [])) : (s = s || []).push(u, a))
        }
        n && (s = s || []).push("style", n);
        var u = s;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
Wh = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function Oo(e, t) {
    if (!he)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags & 14680064,
            r |= o.flags & 14680064,
            o.return = e,
            o = o.sibling;
    else
        for (o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags,
            r |= o.flags,
            o.return = e,
            o = o.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function l0(e, t, n) {
    var r = t.pendingProps;
    switch (Kc(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return ze(t),
        null;
    case 1:
        return Ze(t.type) && Ri(),
        ze(t),
        null;
    case 3:
        return r = t.stateNode,
        so(),
        fe(Je),
        fe(Ue),
        nu(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Gs(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        Tt !== null && (lc(Tt),
        Tt = null))),
        Za(e, t),
        ze(t),
        null;
    case 5:
        tu(t);
        var o = or(cs.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            Hh(e, t, n, r, o),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(T(166));
                return ze(t),
                null
            }
            if (e = or(Kt.current),
            Gs(t)) {
                r = t.stateNode,
                n = t.type;
                var s = t.memoizedProps;
                switch (r[Wt] = t,
                r[ls] = s,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    de("cancel", r),
                    de("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    de("load", r);
                    break;
                case "video":
                case "audio":
                    for (o = 0; o < Fo.length; o++)
                        de(Fo[o], r);
                    break;
                case "source":
                    de("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    de("error", r),
                    de("load", r);
                    break;
                case "details":
                    de("toggle", r);
                    break;
                case "input":
                    Zu(r, s),
                    de("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!s.multiple
                    },
                    de("invalid", r);
                    break;
                case "textarea":
                    td(r, s),
                    de("invalid", r)
                }
                ka(n, s),
                o = null;
                for (var i in s)
                    if (s.hasOwnProperty(i)) {
                        var l = s[i];
                        i === "children" ? typeof l == "string" ? r.textContent !== l && (s.suppressHydrationWarning !== !0 && Ys(r.textContent, l, e),
                        o = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (s.suppressHydrationWarning !== !0 && Ys(r.textContent, l, e),
                        o = ["children", "" + l]) : qo.hasOwnProperty(i) && l != null && i === "onScroll" && de("scroll", r)
                    }
                switch (n) {
                case "input":
                    $s(r),
                    ed(r, s, !0);
                    break;
                case "textarea":
                    $s(r),
                    nd(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof s.onClick == "function" && (r.onclick = Ti)
                }
                r = o,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                i = o.nodeType === 9 ? o : o.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = xp(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, {
                    is: r.is
                }) : (e = i.createElement(n),
                n === "select" && (i = e,
                r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n),
                e[Wt] = t,
                e[ls] = r,
                Vh(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (i = ja(n, r),
                    n) {
                    case "dialog":
                        de("cancel", e),
                        de("close", e),
                        o = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        de("load", e),
                        o = r;
                        break;
                    case "video":
                    case "audio":
                        for (o = 0; o < Fo.length; o++)
                            de(Fo[o], e);
                        o = r;
                        break;
                    case "source":
                        de("error", e),
                        o = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        de("error", e),
                        de("load", e),
                        o = r;
                        break;
                    case "details":
                        de("toggle", e),
                        o = r;
                        break;
                    case "input":
                        Zu(e, r),
                        o = ba(e, r),
                        de("invalid", e);
                        break;
                    case "option":
                        o = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        o = ye({}, r, {
                            value: void 0
                        }),
                        de("invalid", e);
                        break;
                    case "textarea":
                        td(e, r),
                        o = Na(e, r),
                        de("invalid", e);
                        break;
                    default:
                        o = r
                    }
                    ka(n, o),
                    l = o;
                    for (s in l)
                        if (l.hasOwnProperty(s)) {
                            var a = l[s];
                            s === "style" ? Sp(e, a) : s === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                            a != null && wp(e, a)) : s === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Jo(e, a) : typeof a == "number" && Jo(e, "" + a) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (qo.hasOwnProperty(s) ? a != null && s === "onScroll" && de("scroll", e) : a != null && Ac(e, s, a, i))
                        }
                    switch (n) {
                    case "input":
                        $s(e),
                        ed(e, r, !1);
                        break;
                    case "textarea":
                        $s(e),
                        nd(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + Bn(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        s = r.value,
                        s != null ? Fr(e, !!r.multiple, s, !1) : r.defaultValue != null && Fr(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof o.onClick == "function" && (e.onclick = Ti)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return ze(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            Wh(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(T(166));
            if (n = or(cs.current),
            or(Kt.current),
            Gs(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[Wt] = t,
                (s = r.nodeValue !== n) && (e = ut,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Ys(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Ys(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                s && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[Wt] = t,
                t.stateNode = r
        }
        return ze(t),
        null;
    case 13:
        if (fe(me),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (he && ct !== null && t.mode & 1 && !(t.flags & 128))
                ch(),
                ro(),
                t.flags |= 98560,
                s = !1;
            else if (s = Gs(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!s)
                        throw Error(T(318));
                    if (s = t.memoizedState,
                    s = s !== null ? s.dehydrated : null,
                    !s)
                        throw Error(T(317));
                    s[Wt] = t
                } else
                    ro(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                ze(t),
                s = !1
            } else
                Tt !== null && (lc(Tt),
                Tt = null),
                s = !0;
            if (!s)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || me.current & 1 ? Re === 0 && (Re = 3) : hu())),
        t.updateQueue !== null && (t.flags |= 4),
        ze(t),
        null);
    case 4:
        return so(),
        Za(e, t),
        e === null && ss(t.stateNode.containerInfo),
        ze(t),
        null;
    case 10:
        return qc(t.type._context),
        ze(t),
        null;
    case 17:
        return Ze(t.type) && Ri(),
        ze(t),
        null;
    case 19:
        if (fe(me),
        s = t.memoizedState,
        s === null)
            return ze(t),
            null;
        if (r = (t.flags & 128) !== 0,
        i = s.rendering,
        i === null)
            if (r)
                Oo(s, !1);
            else {
                if (Re !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (i = Di(e),
                        i !== null) {
                            for (t.flags |= 128,
                            Oo(s, !1),
                            r = i.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                s = n,
                                e = r,
                                s.flags &= 14680066,
                                i = s.alternate,
                                i === null ? (s.childLanes = 0,
                                s.lanes = e,
                                s.child = null,
                                s.subtreeFlags = 0,
                                s.memoizedProps = null,
                                s.memoizedState = null,
                                s.updateQueue = null,
                                s.dependencies = null,
                                s.stateNode = null) : (s.childLanes = i.childLanes,
                                s.lanes = i.lanes,
                                s.child = i.child,
                                s.subtreeFlags = 0,
                                s.deletions = null,
                                s.memoizedProps = i.memoizedProps,
                                s.memoizedState = i.memoizedState,
                                s.updateQueue = i.updateQueue,
                                s.type = i.type,
                                e = i.dependencies,
                                s.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return ae(me, me.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                s.tail !== null && Se() > lo && (t.flags |= 128,
                r = !0,
                Oo(s, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = Di(i),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    Oo(s, !0),
                    s.tail === null && s.tailMode === "hidden" && !i.alternate && !he)
                        return ze(t),
                        null
                } else
                    2 * Se() - s.renderingStartTime > lo && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    Oo(s, !1),
                    t.lanes = 4194304);
            s.isBackwards ? (i.sibling = t.child,
            t.child = i) : (n = s.last,
            n !== null ? n.sibling = i : t.child = i,
            s.last = i)
        }
        return s.tail !== null ? (t = s.tail,
        s.rendering = t,
        s.tail = t.sibling,
        s.renderingStartTime = Se(),
        t.sibling = null,
        n = me.current,
        ae(me, r ? n & 1 | 2 : n & 1),
        t) : (ze(t),
        null);
    case 22:
    case 23:
        return pu(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? lt & 1073741824 && (ze(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : ze(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(T(156, t.tag))
}
function a0(e, t) {
    switch (Kc(t),
    t.tag) {
    case 1:
        return Ze(t.type) && Ri(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return so(),
        fe(Je),
        fe(Ue),
        nu(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return tu(t),
        null;
    case 13:
        if (fe(me),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(T(340));
            ro()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return fe(me),
        null;
    case 4:
        return so(),
        null;
    case 10:
        return qc(t.type._context),
        null;
    case 22:
    case 23:
        return pu(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Js = !1
  , Be = !1
  , c0 = typeof WeakSet == "function" ? WeakSet : Set
  , F = null;
function _r(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                we(e, t, r)
            }
        else
            n.current = null
}
function ec(e, t, n) {
    try {
        n()
    } catch (r) {
        we(e, t, r)
    }
}
var Wd = !1;
function u0(e, t) {
    if (Da = ki,
    e = Xp(),
    Wc(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var o = r.anchorOffset
                      , s = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        s.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var i = 0
                      , l = -1
                      , a = -1
                      , u = 0
                      , p = 0
                      , f = e
                      , d = null;
                    t: for (; ; ) {
                        for (var x; f !== n || o !== 0 && f.nodeType !== 3 || (l = i + o),
                        f !== s || r !== 0 && f.nodeType !== 3 || (a = i + r),
                        f.nodeType === 3 && (i += f.nodeValue.length),
                        (x = f.firstChild) !== null; )
                            d = f,
                            f = x;
                        for (; ; ) {
                            if (f === e)
                                break t;
                            if (d === n && ++u === o && (l = i),
                            d === s && ++p === r && (a = i),
                            (x = f.nextSibling) !== null)
                                break;
                            f = d,
                            d = f.parentNode
                        }
                        f = x
                    }
                    n = l === -1 || a === -1 ? null : {
                        start: l,
                        end: a
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (Fa = {
        focusedElem: e,
        selectionRange: n
    },
    ki = !1,
    F = t; F !== null; )
        if (t = F,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            F = e;
        else
            for (; F !== null; ) {
                t = F;
                try {
                    var v = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (v !== null) {
                                var g = v.memoizedProps
                                  , w = v.memoizedState
                                  , h = t.stateNode
                                  , m = h.getSnapshotBeforeUpdate(t.elementType === t.type ? g : Ct(t.type, g), w);
                                h.__reactInternalSnapshotBeforeUpdate = m
                            }
                            break;
                        case 3:
                            var y = t.stateNode.containerInfo;
                            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(T(163))
                        }
                } catch (S) {
                    we(t, t.return, S)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    F = e;
                    break
                }
                F = t.return
            }
    return v = Wd,
    Wd = !1,
    v
}
function Qo(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var o = r = r.next;
        do {
            if ((o.tag & e) === e) {
                var s = o.destroy;
                o.destroy = void 0,
                s !== void 0 && ec(t, n, s)
            }
            o = o.next
        } while (o !== r)
    }
}
function cl(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function tc(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function Qh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    Qh(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[Wt],
    delete t[ls],
    delete t[Ba],
    delete t[Qy],
    delete t[Ky])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function Kh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Qd(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || Kh(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function nc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = Ti));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (nc(e, t, n),
        e = e.sibling; e !== null; )
            nc(e, t, n),
            e = e.sibling
}
function rc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (rc(e, t, n),
        e = e.sibling; e !== null; )
            rc(e, t, n),
            e = e.sibling
}
var Ie = null
  , Pt = !1;
function gn(e, t, n) {
    for (n = n.child; n !== null; )
        Yh(e, t, n),
        n = n.sibling
}
function Yh(e, t, n) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function")
        try {
            Qt.onCommitFiberUnmount(tl, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Be || _r(n, t);
    case 6:
        var r = Ie
          , o = Pt;
        Ie = null,
        gn(e, t, n),
        Ie = r,
        Pt = o,
        Ie !== null && (Pt ? (e = Ie,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ie.removeChild(n.stateNode));
        break;
    case 18:
        Ie !== null && (Pt ? (e = Ie,
        n = n.stateNode,
        e.nodeType === 8 ? ql(e.parentNode, n) : e.nodeType === 1 && ql(e, n),
        ns(e)) : ql(Ie, n.stateNode));
        break;
    case 4:
        r = Ie,
        o = Pt,
        Ie = n.stateNode.containerInfo,
        Pt = !0,
        gn(e, t, n),
        Ie = r,
        Pt = o;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Be && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            o = r = r.next;
            do {
                var s = o
                  , i = s.destroy;
                s = s.tag,
                i !== void 0 && (s & 2 || s & 4) && ec(n, t, i),
                o = o.next
            } while (o !== r)
        }
        gn(e, t, n);
        break;
    case 1:
        if (!Be && (_r(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (l) {
                we(n, t, l)
            }
        gn(e, t, n);
        break;
    case 21:
        gn(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Be = (r = Be) || n.memoizedState !== null,
        gn(e, t, n),
        Be = r) : gn(e, t, n);
        break;
    default:
        gn(e, t, n)
    }
}
function Kd(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new c0),
        t.forEach(function(r) {
            var o = x0.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(o, o))
        })
    }
}
function Nt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var o = n[r];
            try {
                var s = e
                  , i = t
                  , l = i;
                e: for (; l !== null; ) {
                    switch (l.tag) {
                    case 5:
                        Ie = l.stateNode,
                        Pt = !1;
                        break e;
                    case 3:
                        Ie = l.stateNode.containerInfo,
                        Pt = !0;
                        break e;
                    case 4:
                        Ie = l.stateNode.containerInfo,
                        Pt = !0;
                        break e
                    }
                    l = l.return
                }
                if (Ie === null)
                    throw Error(T(160));
                Yh(s, i, o),
                Ie = null,
                Pt = !1;
                var a = o.alternate;
                a !== null && (a.return = null),
                o.return = null
            } catch (u) {
                we(o, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            Gh(t, e),
            t = t.sibling
}
function Gh(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (Nt(t, e),
        zt(e),
        r & 4) {
            try {
                Qo(3, e, e.return),
                cl(3, e)
            } catch (g) {
                we(e, e.return, g)
            }
            try {
                Qo(5, e, e.return)
            } catch (g) {
                we(e, e.return, g)
            }
        }
        break;
    case 1:
        Nt(t, e),
        zt(e),
        r & 512 && n !== null && _r(n, n.return);
        break;
    case 5:
        if (Nt(t, e),
        zt(e),
        r & 512 && n !== null && _r(n, n.return),
        e.flags & 32) {
            var o = e.stateNode;
            try {
                Jo(o, "")
            } catch (g) {
                we(e, e.return, g)
            }
        }
        if (r & 4 && (o = e.stateNode,
        o != null)) {
            var s = e.memoizedProps
              , i = n !== null ? n.memoizedProps : s
              , l = e.type
              , a = e.updateQueue;
            if (e.updateQueue = null,
            a !== null)
                try {
                    l === "input" && s.type === "radio" && s.name != null && vp(o, s),
                    ja(l, i);
                    var u = ja(l, s);
                    for (i = 0; i < a.length; i += 2) {
                        var p = a[i]
                          , f = a[i + 1];
                        p === "style" ? Sp(o, f) : p === "dangerouslySetInnerHTML" ? wp(o, f) : p === "children" ? Jo(o, f) : Ac(o, p, f, u)
                    }
                    switch (l) {
                    case "input":
                        Sa(o, s);
                        break;
                    case "textarea":
                        yp(o, s);
                        break;
                    case "select":
                        var d = o._wrapperState.wasMultiple;
                        o._wrapperState.wasMultiple = !!s.multiple;
                        var x = s.value;
                        x != null ? Fr(o, !!s.multiple, x, !1) : d !== !!s.multiple && (s.defaultValue != null ? Fr(o, !!s.multiple, s.defaultValue, !0) : Fr(o, !!s.multiple, s.multiple ? [] : "", !1))
                    }
                    o[ls] = s
                } catch (g) {
                    we(e, e.return, g)
                }
        }
        break;
    case 6:
        if (Nt(t, e),
        zt(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(T(162));
            o = e.stateNode,
            s = e.memoizedProps;
            try {
                o.nodeValue = s
            } catch (g) {
                we(e, e.return, g)
            }
        }
        break;
    case 3:
        if (Nt(t, e),
        zt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                ns(t.containerInfo)
            } catch (g) {
                we(e, e.return, g)
            }
        break;
    case 4:
        Nt(t, e),
        zt(e);
        break;
    case 13:
        Nt(t, e),
        zt(e),
        o = e.child,
        o.flags & 8192 && (s = o.memoizedState !== null,
        o.stateNode.isHidden = s,
        !s || o.alternate !== null && o.alternate.memoizedState !== null || (du = Se())),
        r & 4 && Kd(e);
        break;
    case 22:
        if (p = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Be = (u = Be) || p,
        Nt(t, e),
        Be = u) : Nt(t, e),
        zt(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !p && e.mode & 1)
                for (F = e,
                p = e.child; p !== null; ) {
                    for (f = F = p; F !== null; ) {
                        switch (d = F,
                        x = d.child,
                        d.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Qo(4, d, d.return);
                            break;
                        case 1:
                            _r(d, d.return);
                            var v = d.stateNode;
                            if (typeof v.componentWillUnmount == "function") {
                                r = d,
                                n = d.return;
                                try {
                                    t = r,
                                    v.props = t.memoizedProps,
                                    v.state = t.memoizedState,
                                    v.componentWillUnmount()
                                } catch (g) {
                                    we(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            _r(d, d.return);
                            break;
                        case 22:
                            if (d.memoizedState !== null) {
                                Gd(f);
                                continue
                            }
                        }
                        x !== null ? (x.return = d,
                        F = x) : Gd(f)
                    }
                    p = p.sibling
                }
            e: for (p = null,
            f = e; ; ) {
                if (f.tag === 5) {
                    if (p === null) {
                        p = f;
                        try {
                            o = f.stateNode,
                            u ? (s = o.style,
                            typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (l = f.stateNode,
                            a = f.memoizedProps.style,
                            i = a != null && a.hasOwnProperty("display") ? a.display : null,
                            l.style.display = bp("display", i))
                        } catch (g) {
                            we(e, e.return, g)
                        }
                    }
                } else if (f.tag === 6) {
                    if (p === null)
                        try {
                            f.stateNode.nodeValue = u ? "" : f.memoizedProps
                        } catch (g) {
                            we(e, e.return, g)
                        }
                } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                    f.child.return = f,
                    f = f.child;
                    continue
                }
                if (f === e)
                    break e;
                for (; f.sibling === null; ) {
                    if (f.return === null || f.return === e)
                        break e;
                    p === f && (p = null),
                    f = f.return
                }
                p === f && (p = null),
                f.sibling.return = f.return,
                f = f.sibling
            }
        }
        break;
    case 19:
        Nt(t, e),
        zt(e),
        r & 4 && Kd(e);
        break;
    case 21:
        break;
    default:
        Nt(t, e),
        zt(e)
    }
}
function zt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (Kh(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(T(160))
            }
            switch (r.tag) {
            case 5:
                var o = r.stateNode;
                r.flags & 32 && (Jo(o, ""),
                r.flags &= -33);
                var s = Qd(e);
                rc(e, s, o);
                break;
            case 3:
            case 4:
                var i = r.stateNode.containerInfo
                  , l = Qd(e);
                nc(e, l, i);
                break;
            default:
                throw Error(T(161))
            }
        } catch (a) {
            we(e, e.return, a)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function d0(e, t, n) {
    F = e,
    Xh(e)
}
function Xh(e, t, n) {
    for (var r = (e.mode & 1) !== 0; F !== null; ) {
        var o = F
          , s = o.child;
        if (o.tag === 22 && r) {
            var i = o.memoizedState !== null || Js;
            if (!i) {
                var l = o.alternate
                  , a = l !== null && l.memoizedState !== null || Be;
                l = Js;
                var u = Be;
                if (Js = i,
                (Be = a) && !u)
                    for (F = o; F !== null; )
                        i = F,
                        a = i.child,
                        i.tag === 22 && i.memoizedState !== null ? Xd(o) : a !== null ? (a.return = i,
                        F = a) : Xd(o);
                for (; s !== null; )
                    F = s,
                    Xh(s),
                    s = s.sibling;
                F = o,
                Js = l,
                Be = u
            }
            Yd(e)
        } else
            o.subtreeFlags & 8772 && s !== null ? (s.return = o,
            F = s) : Yd(e)
    }
}
function Yd(e) {
    for (; F !== null; ) {
        var t = F;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Be || cl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Be)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var o = t.elementType === t.type ? n.memoizedProps : Ct(t.type, n.memoizedProps);
                                r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var s = t.updateQueue;
                        s !== null && Ad(t, s, r);
                        break;
                    case 3:
                        var i = t.updateQueue;
                        if (i !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            Ad(t, i, n)
                        }
                        break;
                    case 5:
                        var l = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = l;
                            var a = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                a.autoFocus && n.focus();
                                break;
                            case "img":
                                a.src && (n.src = a.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var p = u.memoizedState;
                                if (p !== null) {
                                    var f = p.dehydrated;
                                    f !== null && ns(f)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(T(163))
                    }
                Be || t.flags & 512 && tc(t)
            } catch (d) {
                we(t, t.return, d)
            }
        }
        if (t === e) {
            F = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            F = n;
            break
        }
        F = t.return
    }
}
function Gd(e) {
    for (; F !== null; ) {
        var t = F;
        if (t === e) {
            F = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            F = n;
            break
        }
        F = t.return
    }
}
function Xd(e) {
    for (; F !== null; ) {
        var t = F;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    cl(4, t)
                } catch (a) {
                    we(t, n, a)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var o = t.return;
                    try {
                        r.componentDidMount()
                    } catch (a) {
                        we(t, o, a)
                    }
                }
                var s = t.return;
                try {
                    tc(t)
                } catch (a) {
                    we(t, s, a)
                }
                break;
            case 5:
                var i = t.return;
                try {
                    tc(t)
                } catch (a) {
                    we(t, i, a)
                }
            }
        } catch (a) {
            we(t, t.return, a)
        }
        if (t === e) {
            F = null;
            break
        }
        var l = t.sibling;
        if (l !== null) {
            l.return = t.return,
            F = l;
            break
        }
        F = t.return
    }
}
var f0 = Math.ceil
  , $i = hn.ReactCurrentDispatcher
  , cu = hn.ReactCurrentOwner
  , wt = hn.ReactCurrentBatchConfig
  , ee = 0
  , Le = null
  , Ne = null
  , Me = 0
  , lt = 0
  , Dr = Yn(0)
  , Re = 0
  , ps = null
  , hr = 0
  , ul = 0
  , uu = 0
  , Ko = null
  , Xe = null
  , du = 0
  , lo = 1 / 0
  , nn = null
  , Bi = !1
  , oc = null
  , Dn = null
  , Zs = !1
  , Rn = null
  , Ui = 0
  , Yo = 0
  , sc = null
  , mi = -1
  , gi = 0;
function Qe() {
    return ee & 6 ? Se() : mi !== -1 ? mi : mi = Se()
}
function Fn(e) {
    return e.mode & 1 ? ee & 2 && Me !== 0 ? Me & -Me : Gy.transition !== null ? (gi === 0 && (gi = Ip()),
    gi) : (e = ne,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Bp(e.type)),
    e) : 1
}
function Ot(e, t, n, r) {
    if (50 < Yo)
        throw Yo = 0,
        sc = null,
        Error(T(185));
    js(e, n, r),
    (!(ee & 2) || e !== Le) && (e === Le && (!(ee & 2) && (ul |= n),
    Re === 4 && En(e, Me)),
    et(e, r),
    n === 1 && ee === 0 && !(t.mode & 1) && (lo = Se() + 500,
    il && Gn()))
}
function et(e, t) {
    var n = e.callbackNode;
    Gv(e, t);
    var r = Ci(e, e === Le ? Me : 0);
    if (r === 0)
        n !== null && sd(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && sd(n),
        t === 1)
            e.tag === 0 ? Yy(qd.bind(null, e)) : ih(qd.bind(null, e)),
            Hy(function() {
                !(ee & 6) && Gn()
            }),
            n = null;
        else {
            switch (Mp(r)) {
            case 1:
                n = Dc;
                break;
            case 4:
                n = Ap;
                break;
            case 16:
                n = Ni;
                break;
            case 536870912:
                n = Lp;
                break;
            default:
                n = Ni
            }
            n = om(n, qh.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function qh(e, t) {
    if (mi = -1,
    gi = 0,
    ee & 6)
        throw Error(T(327));
    var n = e.callbackNode;
    if (Vr() && e.callbackNode !== n)
        return null;
    var r = Ci(e, e === Le ? Me : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Vi(e, r);
    else {
        t = r;
        var o = ee;
        ee |= 2;
        var s = Zh();
        (Le !== e || Me !== t) && (nn = null,
        lo = Se() + 500,
        cr(e, t));
        do
            try {
                m0();
                break
            } catch (l) {
                Jh(e, l)
            }
        while (!0);
        Xc(),
        $i.current = s,
        ee = o,
        Ne !== null ? t = 0 : (Le = null,
        Me = 0,
        t = Re)
    }
    if (t !== 0) {
        if (t === 2 && (o = Aa(e),
        o !== 0 && (r = o,
        t = ic(e, o))),
        t === 1)
            throw n = ps,
            cr(e, 0),
            En(e, r),
            et(e, Se()),
            n;
        if (t === 6)
            En(e, r);
        else {
            if (o = e.current.alternate,
            !(r & 30) && !p0(o) && (t = Vi(e, r),
            t === 2 && (s = Aa(e),
            s !== 0 && (r = s,
            t = ic(e, s))),
            t === 1))
                throw n = ps,
                cr(e, 0),
                En(e, r),
                et(e, Se()),
                n;
            switch (e.finishedWork = o,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(T(345));
            case 2:
                tr(e, Xe, nn);
                break;
            case 3:
                if (En(e, r),
                (r & 130023424) === r && (t = du + 500 - Se(),
                10 < t)) {
                    if (Ci(e, 0) !== 0)
                        break;
                    if (o = e.suspendedLanes,
                    (o & r) !== r) {
                        Qe(),
                        e.pingedLanes |= e.suspendedLanes & o;
                        break
                    }
                    e.timeoutHandle = $a(tr.bind(null, e, Xe, nn), t);
                    break
                }
                tr(e, Xe, nn);
                break;
            case 4:
                if (En(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                o = -1; 0 < r; ) {
                    var i = 31 - Rt(r);
                    s = 1 << i,
                    i = t[i],
                    i > o && (o = i),
                    r &= ~s
                }
                if (r = o,
                r = Se() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * f0(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = $a(tr.bind(null, e, Xe, nn), r);
                    break
                }
                tr(e, Xe, nn);
                break;
            case 5:
                tr(e, Xe, nn);
                break;
            default:
                throw Error(T(329))
            }
        }
    }
    return et(e, Se()),
    e.callbackNode === n ? qh.bind(null, e) : null
}
function ic(e, t) {
    var n = Ko;
    return e.current.memoizedState.isDehydrated && (cr(e, t).flags |= 256),
    e = Vi(e, t),
    e !== 2 && (t = Xe,
    Xe = n,
    t !== null && lc(t)),
    e
}
function lc(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e)
}
function p0(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var o = n[r]
                      , s = o.getSnapshot;
                    o = o.value;
                    try {
                        if (!Lt(s(), o))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function En(e, t) {
    for (t &= ~uu,
    t &= ~ul,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Rt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function qd(e) {
    if (ee & 6)
        throw Error(T(327));
    Vr();
    var t = Ci(e, 0);
    if (!(t & 1))
        return et(e, Se()),
        null;
    var n = Vi(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Aa(e);
        r !== 0 && (t = r,
        n = ic(e, r))
    }
    if (n === 1)
        throw n = ps,
        cr(e, 0),
        En(e, t),
        et(e, Se()),
        n;
    if (n === 6)
        throw Error(T(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    tr(e, Xe, nn),
    et(e, Se()),
    null
}
function fu(e, t) {
    var n = ee;
    ee |= 1;
    try {
        return e(t)
    } finally {
        ee = n,
        ee === 0 && (lo = Se() + 500,
        il && Gn())
    }
}
function mr(e) {
    Rn !== null && Rn.tag === 0 && !(ee & 6) && Vr();
    var t = ee;
    ee |= 1;
    var n = wt.transition
      , r = ne;
    try {
        if (wt.transition = null,
        ne = 1,
        e)
            return e()
    } finally {
        ne = r,
        wt.transition = n,
        ee = t,
        !(ee & 6) && Gn()
    }
}
function pu() {
    lt = Dr.current,
    fe(Dr)
}
function cr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    Vy(n)),
    Ne !== null)
        for (n = Ne.return; n !== null; ) {
            var r = n;
            switch (Kc(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && Ri();
                break;
            case 3:
                so(),
                fe(Je),
                fe(Ue),
                nu();
                break;
            case 5:
                tu(r);
                break;
            case 4:
                so();
                break;
            case 13:
                fe(me);
                break;
            case 19:
                fe(me);
                break;
            case 10:
                qc(r.type._context);
                break;
            case 22:
            case 23:
                pu()
            }
            n = n.return
        }
    if (Le = e,
    Ne = e = zn(e.current, null),
    Me = lt = t,
    Re = 0,
    ps = null,
    uu = ul = hr = 0,
    Xe = Ko = null,
    rr !== null) {
        for (t = 0; t < rr.length; t++)
            if (n = rr[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var o = r.next
                  , s = n.pending;
                if (s !== null) {
                    var i = s.next;
                    s.next = o,
                    r.next = i
                }
                n.pending = r
            }
        rr = null
    }
    return e
}
function Jh(e, t) {
    do {
        var n = Ne;
        try {
            if (Xc(),
            fi.current = zi,
            Fi) {
                for (var r = ve.memoizedState; r !== null; ) {
                    var o = r.queue;
                    o !== null && (o.pending = null),
                    r = r.next
                }
                Fi = !1
            }
            if (pr = 0,
            Ae = Pe = ve = null,
            Wo = !1,
            us = 0,
            cu.current = null,
            n === null || n.return === null) {
                Re = 1,
                ps = t,
                Ne = null;
                break
            }
            e: {
                var s = e
                  , i = n.return
                  , l = n
                  , a = t;
                if (t = Me,
                l.flags |= 32768,
                a !== null && typeof a == "object" && typeof a.then == "function") {
                    var u = a
                      , p = l
                      , f = p.tag;
                    if (!(p.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var d = p.alternate;
                        d ? (p.updateQueue = d.updateQueue,
                        p.memoizedState = d.memoizedState,
                        p.lanes = d.lanes) : (p.updateQueue = null,
                        p.memoizedState = null)
                    }
                    var x = Fd(i);
                    if (x !== null) {
                        x.flags &= -257,
                        zd(x, i, l, s, t),
                        x.mode & 1 && Dd(s, u, t),
                        t = x,
                        a = u;
                        var v = t.updateQueue;
                        if (v === null) {
                            var g = new Set;
                            g.add(a),
                            t.updateQueue = g
                        } else
                            v.add(a);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Dd(s, u, t),
                            hu();
                            break e
                        }
                        a = Error(T(426))
                    }
                } else if (he && l.mode & 1) {
                    var w = Fd(i);
                    if (w !== null) {
                        !(w.flags & 65536) && (w.flags |= 256),
                        zd(w, i, l, s, t),
                        Yc(io(a, l));
                        break e
                    }
                }
                s = a = io(a, l),
                Re !== 4 && (Re = 2),
                Ko === null ? Ko = [s] : Ko.push(s),
                s = i;
                do {
                    switch (s.tag) {
                    case 3:
                        s.flags |= 65536,
                        t &= -t,
                        s.lanes |= t;
                        var h = Mh(s, a, t);
                        Od(s, h);
                        break e;
                    case 1:
                        l = a;
                        var m = s.type
                          , y = s.stateNode;
                        if (!(s.flags & 128) && (typeof m.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (Dn === null || !Dn.has(y)))) {
                            s.flags |= 65536,
                            t &= -t,
                            s.lanes |= t;
                            var S = _h(s, l, t);
                            Od(s, S);
                            break e
                        }
                    }
                    s = s.return
                } while (s !== null)
            }
            tm(n)
        } catch (E) {
            t = E,
            Ne === n && n !== null && (Ne = n = n.return);
            continue
        }
        break
    } while (!0)
}
function Zh() {
    var e = $i.current;
    return $i.current = zi,
    e === null ? zi : e
}
function hu() {
    (Re === 0 || Re === 3 || Re === 2) && (Re = 4),
    Le === null || !(hr & 268435455) && !(ul & 268435455) || En(Le, Me)
}
function Vi(e, t) {
    var n = ee;
    ee |= 2;
    var r = Zh();
    (Le !== e || Me !== t) && (nn = null,
    cr(e, t));
    do
        try {
            h0();
            break
        } catch (o) {
            Jh(e, o)
        }
    while (!0);
    if (Xc(),
    ee = n,
    $i.current = r,
    Ne !== null)
        throw Error(T(261));
    return Le = null,
    Me = 0,
    Re
}
function h0() {
    for (; Ne !== null; )
        em(Ne)
}
function m0() {
    for (; Ne !== null && !$v(); )
        em(Ne)
}
function em(e) {
    var t = rm(e.alternate, e, lt);
    e.memoizedProps = e.pendingProps,
    t === null ? tm(e) : Ne = t,
    cu.current = null
}
function tm(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = a0(n, t),
            n !== null) {
                n.flags &= 32767,
                Ne = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                Re = 6,
                Ne = null;
                return
            }
        } else if (n = l0(n, t, lt),
        n !== null) {
            Ne = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            Ne = t;
            return
        }
        Ne = t = e
    } while (t !== null);
    Re === 0 && (Re = 5)
}
function tr(e, t, n) {
    var r = ne
      , o = wt.transition;
    try {
        wt.transition = null,
        ne = 1,
        g0(e, t, n, r)
    } finally {
        wt.transition = o,
        ne = r
    }
    return null
}
function g0(e, t, n, r) {
    do
        Vr();
    while (Rn !== null);
    if (ee & 6)
        throw Error(T(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(T(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Xv(e, s),
    e === Le && (Ne = Le = null,
    Me = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Zs || (Zs = !0,
    om(Ni, function() {
        return Vr(),
        null
    })),
    s = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || s) {
        s = wt.transition,
        wt.transition = null;
        var i = ne;
        ne = 1;
        var l = ee;
        ee |= 4,
        cu.current = null,
        u0(e, n),
        Gh(n, e),
        _y(Fa),
        ki = !!Da,
        Fa = Da = null,
        e.current = n,
        d0(n),
        Bv(),
        ee = l,
        ne = i,
        wt.transition = s
    } else
        e.current = n;
    if (Zs && (Zs = !1,
    Rn = e,
    Ui = o),
    s = e.pendingLanes,
    s === 0 && (Dn = null),
    Hv(n.stateNode),
    et(e, Se()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            o = t[n],
            r(o.value, {
                componentStack: o.stack,
                digest: o.digest
            });
    if (Bi)
        throw Bi = !1,
        e = oc,
        oc = null,
        e;
    return Ui & 1 && e.tag !== 0 && Vr(),
    s = e.pendingLanes,
    s & 1 ? e === sc ? Yo++ : (Yo = 0,
    sc = e) : Yo = 0,
    Gn(),
    null
}
function Vr() {
    if (Rn !== null) {
        var e = Mp(Ui)
          , t = wt.transition
          , n = ne;
        try {
            if (wt.transition = null,
            ne = 16 > e ? 16 : e,
            Rn === null)
                var r = !1;
            else {
                if (e = Rn,
                Rn = null,
                Ui = 0,
                ee & 6)
                    throw Error(T(331));
                var o = ee;
                for (ee |= 4,
                F = e.current; F !== null; ) {
                    var s = F
                      , i = s.child;
                    if (F.flags & 16) {
                        var l = s.deletions;
                        if (l !== null) {
                            for (var a = 0; a < l.length; a++) {
                                var u = l[a];
                                for (F = u; F !== null; ) {
                                    var p = F;
                                    switch (p.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Qo(8, p, s)
                                    }
                                    var f = p.child;
                                    if (f !== null)
                                        f.return = p,
                                        F = f;
                                    else
                                        for (; F !== null; ) {
                                            p = F;
                                            var d = p.sibling
                                              , x = p.return;
                                            if (Qh(p),
                                            p === u) {
                                                F = null;
                                                break
                                            }
                                            if (d !== null) {
                                                d.return = x,
                                                F = d;
                                                break
                                            }
                                            F = x
                                        }
                                }
                            }
                            var v = s.alternate;
                            if (v !== null) {
                                var g = v.child;
                                if (g !== null) {
                                    v.child = null;
                                    do {
                                        var w = g.sibling;
                                        g.sibling = null,
                                        g = w
                                    } while (g !== null)
                                }
                            }
                            F = s
                        }
                    }
                    if (s.subtreeFlags & 2064 && i !== null)
                        i.return = s,
                        F = i;
                    else
                        e: for (; F !== null; ) {
                            if (s = F,
                            s.flags & 2048)
                                switch (s.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Qo(9, s, s.return)
                                }
                            var h = s.sibling;
                            if (h !== null) {
                                h.return = s.return,
                                F = h;
                                break e
                            }
                            F = s.return
                        }
                }
                var m = e.current;
                for (F = m; F !== null; ) {
                    i = F;
                    var y = i.child;
                    if (i.subtreeFlags & 2064 && y !== null)
                        y.return = i,
                        F = y;
                    else
                        e: for (i = m; F !== null; ) {
                            if (l = F,
                            l.flags & 2048)
                                try {
                                    switch (l.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        cl(9, l)
                                    }
                                } catch (E) {
                                    we(l, l.return, E)
                                }
                            if (l === i) {
                                F = null;
                                break e
                            }
                            var S = l.sibling;
                            if (S !== null) {
                                S.return = l.return,
                                F = S;
                                break e
                            }
                            F = l.return
                        }
                }
                if (ee = o,
                Gn(),
                Qt && typeof Qt.onPostCommitFiberRoot == "function")
                    try {
                        Qt.onPostCommitFiberRoot(tl, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            ne = n,
            wt.transition = t
        }
    }
    return !1
}
function Jd(e, t, n) {
    t = io(n, t),
    t = Mh(e, t, 1),
    e = _n(e, t, 1),
    t = Qe(),
    e !== null && (js(e, 1, t),
    et(e, t))
}
function we(e, t, n) {
    if (e.tag === 3)
        Jd(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Jd(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Dn === null || !Dn.has(r))) {
                    e = io(n, e),
                    e = _h(t, e, 1),
                    t = _n(t, e, 1),
                    e = Qe(),
                    t !== null && (js(t, 1, e),
                    et(t, e));
                    break
                }
            }
            t = t.return
        }
}
function v0(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Qe(),
    e.pingedLanes |= e.suspendedLanes & n,
    Le === e && (Me & n) === n && (Re === 4 || Re === 3 && (Me & 130023424) === Me && 500 > Se() - du ? cr(e, 0) : uu |= n),
    et(e, t)
}
function nm(e, t) {
    t === 0 && (e.mode & 1 ? (t = Vs,
    Vs <<= 1,
    !(Vs & 130023424) && (Vs = 4194304)) : t = 1);
    var n = Qe();
    e = un(e, t),
    e !== null && (js(e, t, n),
    et(e, n))
}
function y0(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    nm(e, n)
}
function x0(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(T(314))
    }
    r !== null && r.delete(t),
    nm(e, n)
}
var rm;
rm = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Je.current)
            qe = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return qe = !1,
                i0(e, t, n);
            qe = !!(e.flags & 131072)
        }
    else
        qe = !1,
        he && t.flags & 1048576 && lh(t, Li, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        hi(e, t),
        e = t.pendingProps;
        var o = no(t, Ue.current);
        Ur(t, n),
        o = ou(null, t, r, e, o, n);
        var s = su();
        return t.flags |= 1,
        typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Ze(r) ? (s = !0,
        Oi(t)) : s = !1,
        t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
        Zc(t),
        o.updater = al,
        t.stateNode = o,
        o._reactInternals = t,
        Ka(t, r, e, n),
        t = Xa(null, t, r, !0, s, n)) : (t.tag = 0,
        he && s && Qc(t),
        He(null, t, o, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (hi(e, t),
            e = t.pendingProps,
            o = r._init,
            r = o(r._payload),
            t.type = r,
            o = t.tag = b0(r),
            e = Ct(r, e),
            o) {
            case 0:
                t = Ga(null, t, r, e, n);
                break e;
            case 1:
                t = Ud(null, t, r, e, n);
                break e;
            case 11:
                t = $d(null, t, r, e, n);
                break e;
            case 14:
                t = Bd(null, t, r, Ct(r.type, e), n);
                break e
            }
            throw Error(T(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : Ct(r, o),
        Ga(e, t, r, o, n);
    case 1:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : Ct(r, o),
        Ud(e, t, r, o, n);
    case 3:
        e: {
            if ($h(t),
            e === null)
                throw Error(T(387));
            r = t.pendingProps,
            s = t.memoizedState,
            o = s.element,
            ph(e, t),
            _i(t, r, null, n);
            var i = t.memoizedState;
            if (r = i.element,
            s.isDehydrated)
                if (s = {
                    element: r,
                    isDehydrated: !1,
                    cache: i.cache,
                    pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                    transitions: i.transitions
                },
                t.updateQueue.baseState = s,
                t.memoizedState = s,
                t.flags & 256) {
                    o = io(Error(T(423)), t),
                    t = Vd(e, t, r, n, o);
                    break e
                } else if (r !== o) {
                    o = io(Error(T(424)), t),
                    t = Vd(e, t, r, n, o);
                    break e
                } else
                    for (ct = Mn(t.stateNode.containerInfo.firstChild),
                    ut = t,
                    he = !0,
                    Tt = null,
                    n = dh(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (ro(),
                r === o) {
                    t = dn(e, t, n);
                    break e
                }
                He(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return hh(t),
        e === null && Ha(t),
        r = t.type,
        o = t.pendingProps,
        s = e !== null ? e.memoizedProps : null,
        i = o.children,
        za(r, o) ? i = null : s !== null && za(r, s) && (t.flags |= 32),
        zh(e, t),
        He(e, t, i, n),
        t.child;
    case 6:
        return e === null && Ha(t),
        null;
    case 13:
        return Bh(e, t, n);
    case 4:
        return eu(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = oo(t, null, r, n) : He(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : Ct(r, o),
        $d(e, t, r, o, n);
    case 7:
        return He(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return He(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return He(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            o = t.pendingProps,
            s = t.memoizedProps,
            i = o.value,
            ae(Ii, r._currentValue),
            r._currentValue = i,
            s !== null)
                if (Lt(s.value, i)) {
                    if (s.children === o.children && !Je.current) {
                        t = dn(e, t, n);
                        break e
                    }
                } else
                    for (s = t.child,
                    s !== null && (s.return = t); s !== null; ) {
                        var l = s.dependencies;
                        if (l !== null) {
                            i = s.child;
                            for (var a = l.firstContext; a !== null; ) {
                                if (a.context === r) {
                                    if (s.tag === 1) {
                                        a = ln(-1, n & -n),
                                        a.tag = 2;
                                        var u = s.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var p = u.pending;
                                            p === null ? a.next = a : (a.next = p.next,
                                            p.next = a),
                                            u.pending = a
                                        }
                                    }
                                    s.lanes |= n,
                                    a = s.alternate,
                                    a !== null && (a.lanes |= n),
                                    Wa(s.return, n, t),
                                    l.lanes |= n;
                                    break
                                }
                                a = a.next
                            }
                        } else if (s.tag === 10)
                            i = s.type === t.type ? null : s.child;
                        else if (s.tag === 18) {
                            if (i = s.return,
                            i === null)
                                throw Error(T(341));
                            i.lanes |= n,
                            l = i.alternate,
                            l !== null && (l.lanes |= n),
                            Wa(i, n, t),
                            i = s.sibling
                        } else
                            i = s.child;
                        if (i !== null)
                            i.return = s;
                        else
                            for (i = s; i !== null; ) {
                                if (i === t) {
                                    i = null;
                                    break
                                }
                                if (s = i.sibling,
                                s !== null) {
                                    s.return = i.return,
                                    i = s;
                                    break
                                }
                                i = i.return
                            }
                        s = i
                    }
            He(e, t, o.children, n),
            t = t.child
        }
        return t;
    case 9:
        return o = t.type,
        r = t.pendingProps.children,
        Ur(t, n),
        o = bt(o),
        r = r(o),
        t.flags |= 1,
        He(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        o = Ct(r, t.pendingProps),
        o = Ct(r.type, o),
        Bd(e, t, r, o, n);
    case 15:
        return Dh(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : Ct(r, o),
        hi(e, t),
        t.tag = 1,
        Ze(r) ? (e = !0,
        Oi(t)) : e = !1,
        Ur(t, n),
        Ih(t, r, o),
        Ka(t, r, o, n),
        Xa(null, t, r, !0, e, n);
    case 19:
        return Uh(e, t, n);
    case 22:
        return Fh(e, t, n)
    }
    throw Error(T(156, t.tag))
}
;
function om(e, t) {
    return Op(e, t)
}
function w0(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function xt(e, t, n, r) {
    return new w0(e,t,n,r)
}
function mu(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function b0(e) {
    if (typeof e == "function")
        return mu(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Ic)
            return 11;
        if (e === Mc)
            return 14
    }
    return 2
}
function zn(e, t) {
    var n = e.alternate;
    return n === null ? (n = xt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function vi(e, t, n, r, o, s) {
    var i = 2;
    if (r = e,
    typeof e == "function")
        mu(e) && (i = 1);
    else if (typeof e == "string")
        i = 5;
    else
        e: switch (e) {
        case jr:
            return ur(n.children, o, s, t);
        case Lc:
            i = 8,
            o |= 8;
            break;
        case va:
            return e = xt(12, n, t, o | 2),
            e.elementType = va,
            e.lanes = s,
            e;
        case ya:
            return e = xt(13, n, t, o),
            e.elementType = ya,
            e.lanes = s,
            e;
        case xa:
            return e = xt(19, n, t, o),
            e.elementType = xa,
            e.lanes = s,
            e;
        case hp:
            return dl(n, o, s, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case fp:
                    i = 10;
                    break e;
                case pp:
                    i = 9;
                    break e;
                case Ic:
                    i = 11;
                    break e;
                case Mc:
                    i = 14;
                    break e;
                case wn:
                    i = 16,
                    r = null;
                    break e
                }
            throw Error(T(130, e == null ? e : typeof e, ""))
        }
    return t = xt(i, n, t, o),
    t.elementType = e,
    t.type = r,
    t.lanes = s,
    t
}
function ur(e, t, n, r) {
    return e = xt(7, e, r, t),
    e.lanes = n,
    e
}
function dl(e, t, n, r) {
    return e = xt(22, e, r, t),
    e.elementType = hp,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function sa(e, t, n) {
    return e = xt(6, e, null, t),
    e.lanes = n,
    e
}
function ia(e, t, n) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function S0(e, t, n, r, o) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = $l(0),
    this.expirationTimes = $l(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = $l(0),
    this.identifierPrefix = r,
    this.onRecoverableError = o,
    this.mutableSourceEagerHydrationData = null
}
function gu(e, t, n, r, o, s, i, l, a) {
    return e = new S0(e,t,n,l,a),
    t === 1 ? (t = 1,
    s === !0 && (t |= 8)) : t = 0,
    s = xt(3, null, null, t),
    e.current = s,
    s.stateNode = e,
    s.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Zc(s),
    e
}
function E0(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: kr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function sm(e) {
    if (!e)
        return Un;
    e = e._reactInternals;
    e: {
        if (wr(e) !== e || e.tag !== 1)
            throw Error(T(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Ze(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(T(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Ze(n))
            return sh(e, n, t)
    }
    return t
}
function im(e, t, n, r, o, s, i, l, a) {
    return e = gu(n, r, !0, e, o, s, i, l, a),
    e.context = sm(null),
    n = e.current,
    r = Qe(),
    o = Fn(n),
    s = ln(r, o),
    s.callback = t ?? null,
    _n(n, s, o),
    e.current.lanes = o,
    js(e, o, r),
    et(e, r),
    e
}
function fl(e, t, n, r) {
    var o = t.current
      , s = Qe()
      , i = Fn(o);
    return n = sm(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = ln(s, i),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = _n(o, t, i),
    e !== null && (Ot(e, o, i, s),
    di(e, o, i)),
    i
}
function Hi(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function Zd(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function vu(e, t) {
    Zd(e, t),
    (e = e.alternate) && Zd(e, t)
}
function N0() {
    return null
}
var lm = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function yu(e) {
    this._internalRoot = e
}
pl.prototype.render = yu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(T(409));
    fl(e, t, null, null)
}
;
pl.prototype.unmount = yu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        mr(function() {
            fl(null, e, null, null)
        }),
        t[cn] = null
    }
}
;
function pl(e) {
    this._internalRoot = e
}
pl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Fp();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Sn.length && t !== 0 && t < Sn[n].priority; n++)
            ;
        Sn.splice(n, 0, e),
        n === 0 && $p(e)
    }
}
;
function xu(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function hl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function ef() {}
function C0(e, t, n, r, o) {
    if (o) {
        if (typeof r == "function") {
            var s = r;
            r = function() {
                var u = Hi(i);
                s.call(u)
            }
        }
        var i = im(t, r, e, 0, null, !1, !1, "", ef);
        return e._reactRootContainer = i,
        e[cn] = i.current,
        ss(e.nodeType === 8 ? e.parentNode : e),
        mr(),
        i
    }
    for (; o = e.lastChild; )
        e.removeChild(o);
    if (typeof r == "function") {
        var l = r;
        r = function() {
            var u = Hi(a);
            l.call(u)
        }
    }
    var a = gu(e, 0, !1, null, null, !1, !1, "", ef);
    return e._reactRootContainer = a,
    e[cn] = a.current,
    ss(e.nodeType === 8 ? e.parentNode : e),
    mr(function() {
        fl(t, a, n, r)
    }),
    a
}
function ml(e, t, n, r, o) {
    var s = n._reactRootContainer;
    if (s) {
        var i = s;
        if (typeof o == "function") {
            var l = o;
            o = function() {
                var a = Hi(i);
                l.call(a)
            }
        }
        fl(t, i, e, o)
    } else
        i = C0(n, t, e, o, r);
    return Hi(i)
}
_p = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = Do(t.pendingLanes);
            n !== 0 && (Fc(t, n | 1),
            et(t, Se()),
            !(ee & 6) && (lo = Se() + 500,
            Gn()))
        }
        break;
    case 13:
        mr(function() {
            var r = un(e, 1);
            if (r !== null) {
                var o = Qe();
                Ot(r, e, 1, o)
            }
        }),
        vu(e, 1)
    }
}
;
zc = function(e) {
    if (e.tag === 13) {
        var t = un(e, 134217728);
        if (t !== null) {
            var n = Qe();
            Ot(t, e, 134217728, n)
        }
        vu(e, 134217728)
    }
}
;
Dp = function(e) {
    if (e.tag === 13) {
        var t = Fn(e)
          , n = un(e, t);
        if (n !== null) {
            var r = Qe();
            Ot(n, e, t, r)
        }
        vu(e, t)
    }
}
;
Fp = function() {
    return ne
}
;
zp = function(e, t) {
    var n = ne;
    try {
        return ne = e,
        t()
    } finally {
        ne = n
    }
}
;
Ta = function(e, t, n) {
    switch (t) {
    case "input":
        if (Sa(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var o = sl(r);
                    if (!o)
                        throw Error(T(90));
                    gp(r),
                    Sa(r, o)
                }
            }
        }
        break;
    case "textarea":
        yp(e, n);
        break;
    case "select":
        t = n.value,
        t != null && Fr(e, !!n.multiple, t, !1)
    }
}
;
Cp = fu;
kp = mr;
var k0 = {
    usingClientEntryPoint: !1,
    Events: [Ts, Or, sl, Ep, Np, fu]
}
  , Ao = {
    findFiberByHostInstance: nr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , j0 = {
    bundleType: Ao.bundleType,
    version: Ao.version,
    rendererPackageName: Ao.rendererPackageName,
    rendererConfig: Ao.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: hn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = Tp(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: Ao.findFiberByHostInstance || N0,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ei = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ei.isDisabled && ei.supportsFiber)
        try {
            tl = ei.inject(j0),
            Qt = ei
        } catch {}
}
pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = k0;
pt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!xu(t))
        throw Error(T(200));
    return E0(e, t, null, n)
}
;
pt.createRoot = function(e, t) {
    if (!xu(e))
        throw Error(T(299));
    var n = !1
      , r = ""
      , o = lm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    t = gu(e, 1, !1, null, null, n, !1, r, o),
    e[cn] = t.current,
    ss(e.nodeType === 8 ? e.parentNode : e),
    new yu(t)
}
;
pt.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(T(188)) : (e = Object.keys(e).join(","),
        Error(T(268, e)));
    return e = Tp(t),
    e = e === null ? null : e.stateNode,
    e
}
;
pt.flushSync = function(e) {
    return mr(e)
}
;
pt.hydrate = function(e, t, n) {
    if (!hl(t))
        throw Error(T(200));
    return ml(null, e, t, !0, n)
}
;
pt.hydrateRoot = function(e, t, n) {
    if (!xu(e))
        throw Error(T(405));
    var r = n != null && n.hydratedSources || null
      , o = !1
      , s = ""
      , i = lm;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0),
    n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
    t = im(t, null, e, 1, n ?? null, o, !1, s, i),
    e[cn] = t.current,
    ss(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            o = n._getVersion,
            o = o(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(n, o);
    return new pl(t)
}
;
pt.render = function(e, t, n) {
    if (!hl(t))
        throw Error(T(200));
    return ml(null, e, t, !1, n)
}
;
pt.unmountComponentAtNode = function(e) {
    if (!hl(e))
        throw Error(T(40));
    return e._reactRootContainer ? (mr(function() {
        ml(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[cn] = null
        })
    }),
    !0) : !1
}
;
pt.unstable_batchedUpdates = fu;
pt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!hl(n))
        throw Error(T(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(T(38));
    return ml(e, t, n, !1, r)
}
;
pt.version = "18.3.1-next-f1338f8080-20240426";
function am() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(am)
        } catch (e) {
            console.error(e)
        }
}
am(),
ap.exports = pt;
var Os = ap.exports;
const cm = Xf(Os);
var um, tf = Os;
um = tf.createRoot,
tf.hydrateRoot;
const P0 = 1
  , T0 = 1e6;
let la = 0;
function R0() {
    return la = (la + 1) % Number.MAX_SAFE_INTEGER,
    la.toString()
}
const aa = new Map
  , nf = e => {
    if (aa.has(e))
        return;
    const t = setTimeout( () => {
        aa.delete(e),
        Go({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , T0);
    aa.set(e, t)
}
  , O0 = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, P0)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? nf(n) : e.toasts.forEach(r => {
                nf(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , yi = [];
let xi = {
    toasts: []
};
function Go(e) {
    xi = O0(xi, e),
    yi.forEach(t => {
        t(xi)
    }
    )
}
function A0({...e}) {
    const t = R0()
      , n = o => Go({
        type: "UPDATE_TOAST",
        toast: {
            ...o,
            id: t
        }
    })
      , r = () => Go({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return Go({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: o => {
                o || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function L0() {
    const [e,t] = b.useState(xi);
    return b.useEffect( () => (yi.push(t),
    () => {
        const n = yi.indexOf(t);
        n > -1 && yi.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: A0,
        dismiss: n => Go({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function Te(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(o) {
        if (e == null || e(o),
        n === !1 || !o.defaultPrevented)
            return t == null ? void 0 : t(o)
    }
}
function I0(e, t) {
    typeof e == "function" ? e(t) : e != null && (e.current = t)
}
function dm(...e) {
    return t => e.forEach(n => I0(n, t))
}
function It(...e) {
    return b.useCallback(dm(...e), e)
}
function M0(e, t=[]) {
    let n = [];
    function r(s, i) {
        const l = b.createContext(i)
          , a = n.length;
        n = [...n, i];
        function u(f) {
            const {scope: d, children: x, ...v} = f
              , g = (d == null ? void 0 : d[e][a]) || l
              , w = b.useMemo( () => v, Object.values(v));
            return c.jsx(g.Provider, {
                value: w,
                children: x
            })
        }
        function p(f, d) {
            const x = (d == null ? void 0 : d[e][a]) || l
              , v = b.useContext(x);
            if (v)
                return v;
            if (i !== void 0)
                return i;
            throw new Error(`\`${f}\` must be used within \`${s}\``)
        }
        return u.displayName = s + "Provider",
        [u, p]
    }
    const o = () => {
        const s = n.map(i => b.createContext(i));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || s;
            return b.useMemo( () => ({
                [`__scope${e}`]: {
                    ...l,
                    [e]: a
                }
            }), [l, a])
        }
    }
    ;
    return o.scopeName = e,
    [r, _0(o, ...t)]
}
function _0(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(o => ({
            useScope: o(),
            scopeName: o.scopeName
        }));
        return function(s) {
            const i = r.reduce( (l, {useScope: a, scopeName: u}) => {
                const f = a(s)[`__scope${u}`];
                return {
                    ...l,
                    ...f
                }
            }
            , {});
            return b.useMemo( () => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
var hs = b.forwardRef( (e, t) => {
    const {children: n, ...r} = e
      , o = b.Children.toArray(n)
      , s = o.find(D0);
    if (s) {
        const i = s.props.children
          , l = o.map(a => a === s ? b.Children.count(i) > 1 ? b.Children.only(null) : b.isValidElement(i) ? i.props.children : null : a);
        return c.jsx(ac, {
            ...r,
            ref: t,
            children: b.isValidElement(i) ? b.cloneElement(i, void 0, l) : null
        })
    }
    return c.jsx(ac, {
        ...r,
        ref: t,
        children: n
    })
}
);
hs.displayName = "Slot";
var ac = b.forwardRef( (e, t) => {
    const {children: n, ...r} = e;
    if (b.isValidElement(n)) {
        const o = z0(n);
        return b.cloneElement(n, {
            ...F0(r, n.props),
            ref: t ? dm(t, o) : o
        })
    }
    return b.Children.count(n) > 1 ? b.Children.only(null) : null
}
);
ac.displayName = "SlotClone";
var fm = ({children: e}) => c.jsx(c.Fragment, {
    children: e
});
function D0(e) {
    return b.isValidElement(e) && e.type === fm
}
function F0(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const o = e[r]
          , s = t[r];
        /^on[A-Z]/.test(r) ? o && s ? n[r] = (...l) => {
            s(...l),
            o(...l)
        }
        : o && (n[r] = o) : r === "style" ? n[r] = {
            ...o,
            ...s
        } : r === "className" && (n[r] = [o, s].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function z0(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function $0(e) {
    const t = e + "CollectionProvider"
      , [n,r] = M0(t)
      , [o,s] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , i = x => {
        const {scope: v, children: g} = x
          , w = L.useRef(null)
          , h = L.useRef(new Map).current;
        return c.jsx(o, {
            scope: v,
            itemMap: h,
            collectionRef: w,
            children: g
        })
    }
    ;
    i.displayName = t;
    const l = e + "CollectionSlot"
      , a = L.forwardRef( (x, v) => {
        const {scope: g, children: w} = x
          , h = s(l, g)
          , m = It(v, h.collectionRef);
        return c.jsx(hs, {
            ref: m,
            children: w
        })
    }
    );
    a.displayName = l;
    const u = e + "CollectionItemSlot"
      , p = "data-radix-collection-item"
      , f = L.forwardRef( (x, v) => {
        const {scope: g, children: w, ...h} = x
          , m = L.useRef(null)
          , y = It(v, m)
          , S = s(u, g);
        return L.useEffect( () => (S.itemMap.set(m, {
            ref: m,
            ...h
        }),
        () => void S.itemMap.delete(m))),
        c.jsx(hs, {
            [p]: "",
            ref: y,
            children: w
        })
    }
    );
    f.displayName = u;
    function d(x) {
        const v = s(e + "CollectionConsumer", x);
        return L.useCallback( () => {
            const w = v.collectionRef.current;
            if (!w)
                return [];
            const h = Array.from(w.querySelectorAll(`[${p}]`));
            return Array.from(v.itemMap.values()).sort( (S, E) => h.indexOf(S.ref.current) - h.indexOf(E.ref.current))
        }
        , [v.collectionRef, v.itemMap])
    }
    return [{
        Provider: i,
        Slot: a,
        ItemSlot: f
    }, d, r]
}
function pm(e, t=[]) {
    let n = [];
    function r(s, i) {
        const l = b.createContext(i)
          , a = n.length;
        n = [...n, i];
        const u = f => {
            var h;
            const {scope: d, children: x, ...v} = f
              , g = ((h = d == null ? void 0 : d[e]) == null ? void 0 : h[a]) || l
              , w = b.useMemo( () => v, Object.values(v));
            return c.jsx(g.Provider, {
                value: w,
                children: x
            })
        }
        ;
        u.displayName = s + "Provider";
        function p(f, d) {
            var g;
            const x = ((g = d == null ? void 0 : d[e]) == null ? void 0 : g[a]) || l
              , v = b.useContext(x);
            if (v)
                return v;
            if (i !== void 0)
                return i;
            throw new Error(`\`${f}\` must be used within \`${s}\``)
        }
        return [u, p]
    }
    const o = () => {
        const s = n.map(i => b.createContext(i));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || s;
            return b.useMemo( () => ({
                [`__scope${e}`]: {
                    ...l,
                    [e]: a
                }
            }), [l, a])
        }
    }
    ;
    return o.scopeName = e,
    [r, B0(o, ...t)]
}
function B0(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(o => ({
            useScope: o(),
            scopeName: o.scopeName
        }));
        return function(s) {
            const i = r.reduce( (l, {useScope: a, scopeName: u}) => {
                const f = a(s)[`__scope${u}`];
                return {
                    ...l,
                    ...f
                }
            }
            , {});
            return b.useMemo( () => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
var U0 = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "span", "svg", "ul"]
  , tt = U0.reduce( (e, t) => {
    const n = b.forwardRef( (r, o) => {
        const {asChild: s, ...i} = r
          , l = s ? hs : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        c.jsx(l, {
            ...i,
            ref: o
        })
    }
    );
    return n.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: n
    }
}
, {});
function hm(e, t) {
    e && Os.flushSync( () => e.dispatchEvent(t))
}
function Yt(e) {
    const t = b.useRef(e);
    return b.useEffect( () => {
        t.current = e
    }
    ),
    b.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function V0(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = Yt(e);
    b.useEffect( () => {
        const r = o => {
            o.key === "Escape" && n(o)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var H0 = "DismissableLayer", cc = "dismissableLayer.update", W0 = "dismissableLayer.pointerDownOutside", Q0 = "dismissableLayer.focusOutside", rf, mm = b.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), wu = b.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: o, onFocusOutside: s, onInteractOutside: i, onDismiss: l, ...a} = e
      , u = b.useContext(mm)
      , [p,f] = b.useState(null)
      , d = (p == null ? void 0 : p.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,x] = b.useState({})
      , v = It(t, N => f(N))
      , g = Array.from(u.layers)
      , [w] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , h = g.indexOf(w)
      , m = p ? g.indexOf(p) : -1
      , y = u.layersWithOutsidePointerEventsDisabled.size > 0
      , S = m >= h
      , E = Y0(N => {
        const j = N.target
          , R = [...u.branches].some(A => A.contains(j));
        !S || R || (o == null || o(N),
        i == null || i(N),
        N.defaultPrevented || l == null || l())
    }
    , d)
      , C = G0(N => {
        const j = N.target;
        [...u.branches].some(A => A.contains(j)) || (s == null || s(N),
        i == null || i(N),
        N.defaultPrevented || l == null || l())
    }
    , d);
    return V0(N => {
        m === u.layers.size - 1 && (r == null || r(N),
        !N.defaultPrevented && l && (N.preventDefault(),
        l()))
    }
    , d),
    b.useEffect( () => {
        if (p)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (rf = d.body.style.pointerEvents,
            d.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(p)),
            u.layers.add(p),
            of(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (d.body.style.pointerEvents = rf)
            }
    }
    , [p, d, n, u]),
    b.useEffect( () => () => {
        p && (u.layers.delete(p),
        u.layersWithOutsidePointerEventsDisabled.delete(p),
        of())
    }
    , [p, u]),
    b.useEffect( () => {
        const N = () => x({});
        return document.addEventListener(cc, N),
        () => document.removeEventListener(cc, N)
    }
    , []),
    c.jsx(tt.div, {
        ...a,
        ref: v,
        style: {
            pointerEvents: y ? S ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: Te(e.onFocusCapture, C.onFocusCapture),
        onBlurCapture: Te(e.onBlurCapture, C.onBlurCapture),
        onPointerDownCapture: Te(e.onPointerDownCapture, E.onPointerDownCapture)
    })
}
);
wu.displayName = H0;
var K0 = "DismissableLayerBranch"
  , gm = b.forwardRef( (e, t) => {
    const n = b.useContext(mm)
      , r = b.useRef(null)
      , o = It(t, r);
    return b.useEffect( () => {
        const s = r.current;
        if (s)
            return n.branches.add(s),
            () => {
                n.branches.delete(s)
            }
    }
    , [n.branches]),
    c.jsx(tt.div, {
        ...e,
        ref: o
    })
}
);
gm.displayName = K0;
function Y0(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = Yt(e)
      , r = b.useRef(!1)
      , o = b.useRef( () => {}
    );
    return b.useEffect( () => {
        const s = l => {
            if (l.target && !r.current) {
                let a = function() {
                    vm(W0, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: l
                };
                l.pointerType === "touch" ? (t.removeEventListener("click", o.current),
                o.current = a,
                t.addEventListener("click", o.current, {
                    once: !0
                })) : a()
            } else
                t.removeEventListener("click", o.current);
            r.current = !1
        }
          , i = window.setTimeout( () => {
            t.addEventListener("pointerdown", s)
        }
        , 0);
        return () => {
            window.clearTimeout(i),
            t.removeEventListener("pointerdown", s),
            t.removeEventListener("click", o.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function G0(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = Yt(e)
      , r = b.useRef(!1);
    return b.useEffect( () => {
        const o = s => {
            s.target && !r.current && vm(Q0, n, {
                originalEvent: s
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function of() {
    const e = new CustomEvent(cc);
    document.dispatchEvent(e)
}
function vm(e, t, n, {discrete: r}) {
    const o = n.originalEvent.target
      , s = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? hm(o, s) : o.dispatchEvent(s)
}
var X0 = wu
  , q0 = gm
  , gr = globalThis != null && globalThis.document ? b.useLayoutEffect : () => {}
  , J0 = "Portal"
  , ym = b.forwardRef( (e, t) => {
    var l;
    const {container: n, ...r} = e
      , [o,s] = b.useState(!1);
    gr( () => s(!0), []);
    const i = n || o && ((l = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : l.body);
    return i ? cm.createPortal(c.jsx(tt.div, {
        ...r,
        ref: t
    }), i) : null
}
);
ym.displayName = J0;
function Z0(e, t) {
    return b.useReducer( (n, r) => t[n][r] ?? n, e)
}
var bu = e => {
    const {present: t, children: n} = e
      , r = ex(t)
      , o = typeof n == "function" ? n({
        present: r.isPresent
    }) : b.Children.only(n)
      , s = It(r.ref, tx(o));
    return typeof n == "function" || r.isPresent ? b.cloneElement(o, {
        ref: s
    }) : null
}
;
bu.displayName = "Presence";
function ex(e) {
    const [t,n] = b.useState()
      , r = b.useRef({})
      , o = b.useRef(e)
      , s = b.useRef("none")
      , i = e ? "mounted" : "unmounted"
      , [l,a] = Z0(i, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return b.useEffect( () => {
        const u = ti(r.current);
        s.current = l === "mounted" ? u : "none"
    }
    , [l]),
    gr( () => {
        const u = r.current
          , p = o.current;
        if (p !== e) {
            const d = s.current
              , x = ti(u);
            e ? a("MOUNT") : x === "none" || (u == null ? void 0 : u.display) === "none" ? a("UNMOUNT") : a(p && d !== x ? "ANIMATION_OUT" : "UNMOUNT"),
            o.current = e
        }
    }
    , [e, a]),
    gr( () => {
        if (t) {
            let u;
            const p = t.ownerDocument.defaultView ?? window
              , f = x => {
                const g = ti(r.current).includes(x.animationName);
                if (x.target === t && g && (a("ANIMATION_END"),
                !o.current)) {
                    const w = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = p.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w)
                    }
                    )
                }
            }
              , d = x => {
                x.target === t && (s.current = ti(r.current))
            }
            ;
            return t.addEventListener("animationstart", d),
            t.addEventListener("animationcancel", f),
            t.addEventListener("animationend", f),
            () => {
                p.clearTimeout(u),
                t.removeEventListener("animationstart", d),
                t.removeEventListener("animationcancel", f),
                t.removeEventListener("animationend", f)
            }
        } else
            a("ANIMATION_END")
    }
    , [t, a]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(l),
        ref: b.useCallback(u => {
            u && (r.current = getComputedStyle(u)),
            n(u)
        }
        , [])
    }
}
function ti(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function tx(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function nx({prop: e, defaultProp: t, onChange: n= () => {}
}) {
    const [r,o] = rx({
        defaultProp: t,
        onChange: n
    })
      , s = e !== void 0
      , i = s ? e : r
      , l = Yt(n)
      , a = b.useCallback(u => {
        if (s) {
            const f = typeof u == "function" ? u(e) : u;
            f !== e && l(f)
        } else
            o(u)
    }
    , [s, e, o, l]);
    return [i, a]
}
function rx({defaultProp: e, onChange: t}) {
    const n = b.useState(e)
      , [r] = n
      , o = b.useRef(r)
      , s = Yt(t);
    return b.useEffect( () => {
        o.current !== r && (s(r),
        o.current = r)
    }
    , [r, o, s]),
    n
}
var ox = "VisuallyHidden"
  , gl = b.forwardRef( (e, t) => c.jsx(tt.span, {
    ...e,
    ref: t,
    style: {
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        ...e.style
    }
}));
gl.displayName = ox;
var sx = gl
  , Su = "ToastProvider"
  , [Eu,ix,lx] = $0("Toast")
  , [xm,tN] = pm("Toast", [lx])
  , [ax,vl] = xm(Su)
  , wm = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: o="right", swipeThreshold: s=50, children: i} = e
      , [l,a] = b.useState(null)
      , [u,p] = b.useState(0)
      , f = b.useRef(!1)
      , d = b.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${Su}\`. Expected non-empty \`string\`.`),
    c.jsx(Eu.Provider, {
        scope: t,
        children: c.jsx(ax, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: o,
            swipeThreshold: s,
            toastCount: u,
            viewport: l,
            onViewportChange: a,
            onToastAdd: b.useCallback( () => p(x => x + 1), []),
            onToastRemove: b.useCallback( () => p(x => x - 1), []),
            isFocusedToastEscapeKeyDownRef: f,
            isClosePausedRef: d,
            children: i
        })
    })
}
;
wm.displayName = Su;
var bm = "ToastViewport"
  , cx = ["F8"]
  , uc = "toast.viewportPause"
  , dc = "toast.viewportResume"
  , Sm = b.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=cx, label: o="Notifications ({hotkey})", ...s} = e
      , i = vl(bm, n)
      , l = ix(n)
      , a = b.useRef(null)
      , u = b.useRef(null)
      , p = b.useRef(null)
      , f = b.useRef(null)
      , d = It(t, f, i.onViewportChange)
      , x = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , v = i.toastCount > 0;
    b.useEffect( () => {
        const w = h => {
            var y;
            r.length !== 0 && r.every(S => h[S] || h.code === S) && ((y = f.current) == null || y.focus())
        }
        ;
        return document.addEventListener("keydown", w),
        () => document.removeEventListener("keydown", w)
    }
    , [r]),
    b.useEffect( () => {
        const w = a.current
          , h = f.current;
        if (v && w && h) {
            const m = () => {
                if (!i.isClosePausedRef.current) {
                    const C = new CustomEvent(uc);
                    h.dispatchEvent(C),
                    i.isClosePausedRef.current = !0
                }
            }
              , y = () => {
                if (i.isClosePausedRef.current) {
                    const C = new CustomEvent(dc);
                    h.dispatchEvent(C),
                    i.isClosePausedRef.current = !1
                }
            }
              , S = C => {
                !w.contains(C.relatedTarget) && y()
            }
              , E = () => {
                w.contains(document.activeElement) || y()
            }
            ;
            return w.addEventListener("focusin", m),
            w.addEventListener("focusout", S),
            w.addEventListener("pointermove", m),
            w.addEventListener("pointerleave", E),
            window.addEventListener("blur", m),
            window.addEventListener("focus", y),
            () => {
                w.removeEventListener("focusin", m),
                w.removeEventListener("focusout", S),
                w.removeEventListener("pointermove", m),
                w.removeEventListener("pointerleave", E),
                window.removeEventListener("blur", m),
                window.removeEventListener("focus", y)
            }
        }
    }
    , [v, i.isClosePausedRef]);
    const g = b.useCallback( ({tabbingDirection: w}) => {
        const m = l().map(y => {
            const S = y.ref.current
              , E = [S, ...Sx(S)];
            return w === "forwards" ? E : E.reverse()
        }
        );
        return (w === "forwards" ? m.reverse() : m).flat()
    }
    , [l]);
    return b.useEffect( () => {
        const w = f.current;
        if (w) {
            const h = m => {
                var E, C, N;
                const y = m.altKey || m.ctrlKey || m.metaKey;
                if (m.key === "Tab" && !y) {
                    const j = document.activeElement
                      , R = m.shiftKey;
                    if (m.target === w && R) {
                        (E = u.current) == null || E.focus();
                        return
                    }
                    const D = g({
                        tabbingDirection: R ? "backwards" : "forwards"
                    })
                      , V = D.findIndex(I => I === j);
                    ca(D.slice(V + 1)) ? m.preventDefault() : R ? (C = u.current) == null || C.focus() : (N = p.current) == null || N.focus()
                }
            }
            ;
            return w.addEventListener("keydown", h),
            () => w.removeEventListener("keydown", h)
        }
    }
    , [l, g]),
    c.jsxs(q0, {
        ref: a,
        role: "region",
        "aria-label": o.replace("{hotkey}", x),
        tabIndex: -1,
        style: {
            pointerEvents: v ? void 0 : "none"
        },
        children: [v && c.jsx(fc, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const w = g({
                    tabbingDirection: "forwards"
                });
                ca(w)
            }
        }), c.jsx(Eu.Slot, {
            scope: n,
            children: c.jsx(tt.ol, {
                tabIndex: -1,
                ...s,
                ref: d
            })
        }), v && c.jsx(fc, {
            ref: p,
            onFocusFromOutsideViewport: () => {
                const w = g({
                    tabbingDirection: "backwards"
                });
                ca(w)
            }
        })]
    })
}
);
Sm.displayName = bm;
var Em = "ToastFocusProxy"
  , fc = b.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...o} = e
      , s = vl(Em, n);
    return c.jsx(gl, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...o,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: i => {
            var u;
            const l = i.relatedTarget;
            !((u = s.viewport) != null && u.contains(l)) && r()
        }
    })
}
);
fc.displayName = Em;
var yl = "Toast"
  , ux = "toast.swipeStart"
  , dx = "toast.swipeMove"
  , fx = "toast.swipeCancel"
  , px = "toast.swipeEnd"
  , Nm = b.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: o, onOpenChange: s, ...i} = e
      , [l=!0,a] = nx({
        prop: r,
        defaultProp: o,
        onChange: s
    });
    return c.jsx(bu, {
        present: n || l,
        children: c.jsx(gx, {
            open: l,
            ...i,
            ref: t,
            onClose: () => a(!1),
            onPause: Yt(e.onPause),
            onResume: Yt(e.onResume),
            onSwipeStart: Te(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: Te(e.onSwipeMove, u => {
                const {x: p, y: f} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${p}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${f}px`)
            }
            ),
            onSwipeCancel: Te(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: Te(e.onSwipeEnd, u => {
                const {x: p, y: f} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${p}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${f}px`),
                a(!1)
            }
            )
        })
    })
}
);
Nm.displayName = yl;
var [hx,mx] = xm(yl, {
    onClose() {}
})
  , gx = b.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: o, open: s, onClose: i, onEscapeKeyDown: l, onPause: a, onResume: u, onSwipeStart: p, onSwipeMove: f, onSwipeCancel: d, onSwipeEnd: x, ...v} = e
      , g = vl(yl, n)
      , [w,h] = b.useState(null)
      , m = It(t, I => h(I))
      , y = b.useRef(null)
      , S = b.useRef(null)
      , E = o || g.duration
      , C = b.useRef(0)
      , N = b.useRef(E)
      , j = b.useRef(0)
      , {onToastAdd: R, onToastRemove: A} = g
      , _ = Yt( () => {
        var H;
        (w == null ? void 0 : w.contains(document.activeElement)) && ((H = g.viewport) == null || H.focus()),
        i()
    }
    )
      , D = b.useCallback(I => {
        !I || I === 1 / 0 || (window.clearTimeout(j.current),
        C.current = new Date().getTime(),
        j.current = window.setTimeout(_, I))
    }
    , [_]);
    b.useEffect( () => {
        const I = g.viewport;
        if (I) {
            const H = () => {
                D(N.current),
                u == null || u()
            }
              , U = () => {
                const W = new Date().getTime() - C.current;
                N.current = N.current - W,
                window.clearTimeout(j.current),
                a == null || a()
            }
            ;
            return I.addEventListener(uc, U),
            I.addEventListener(dc, H),
            () => {
                I.removeEventListener(uc, U),
                I.removeEventListener(dc, H)
            }
        }
    }
    , [g.viewport, E, a, u, D]),
    b.useEffect( () => {
        s && !g.isClosePausedRef.current && D(E)
    }
    , [s, E, g.isClosePausedRef, D]),
    b.useEffect( () => (R(),
    () => A()), [R, A]);
    const V = b.useMemo( () => w ? Om(w) : null, [w]);
    return g.viewport ? c.jsxs(c.Fragment, {
        children: [V && c.jsx(vx, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: V
        }), c.jsx(hx, {
            scope: n,
            onClose: _,
            children: Os.createPortal(c.jsx(Eu.ItemSlot, {
                scope: n,
                children: c.jsx(X0, {
                    asChild: !0,
                    onEscapeKeyDown: Te(l, () => {
                        g.isFocusedToastEscapeKeyDownRef.current || _(),
                        g.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: c.jsx(tt.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": s ? "open" : "closed",
                        "data-swipe-direction": g.swipeDirection,
                        ...v,
                        ref: m,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Te(e.onKeyDown, I => {
                            I.key === "Escape" && (l == null || l(I.nativeEvent),
                            I.nativeEvent.defaultPrevented || (g.isFocusedToastEscapeKeyDownRef.current = !0,
                            _()))
                        }
                        ),
                        onPointerDown: Te(e.onPointerDown, I => {
                            I.button === 0 && (y.current = {
                                x: I.clientX,
                                y: I.clientY
                            })
                        }
                        ),
                        onPointerMove: Te(e.onPointerMove, I => {
                            if (!y.current)
                                return;
                            const H = I.clientX - y.current.x
                              , U = I.clientY - y.current.y
                              , W = !!S.current
                              , k = ["left", "right"].includes(g.swipeDirection)
                              , O = ["left", "up"].includes(g.swipeDirection) ? Math.min : Math.max
                              , z = k ? O(0, H) : 0
                              , M = k ? 0 : O(0, U)
                              , B = I.pointerType === "touch" ? 10 : 2
                              , K = {
                                x: z,
                                y: M
                            }
                              , Z = {
                                originalEvent: I,
                                delta: K
                            };
                            W ? (S.current = K,
                            ni(dx, f, Z, {
                                discrete: !1
                            })) : sf(K, g.swipeDirection, B) ? (S.current = K,
                            ni(ux, p, Z, {
                                discrete: !1
                            }),
                            I.target.setPointerCapture(I.pointerId)) : (Math.abs(H) > B || Math.abs(U) > B) && (y.current = null)
                        }
                        ),
                        onPointerUp: Te(e.onPointerUp, I => {
                            const H = S.current
                              , U = I.target;
                            if (U.hasPointerCapture(I.pointerId) && U.releasePointerCapture(I.pointerId),
                            S.current = null,
                            y.current = null,
                            H) {
                                const W = I.currentTarget
                                  , k = {
                                    originalEvent: I,
                                    delta: H
                                };
                                sf(H, g.swipeDirection, g.swipeThreshold) ? ni(px, x, k, {
                                    discrete: !0
                                }) : ni(fx, d, k, {
                                    discrete: !0
                                }),
                                W.addEventListener("click", O => O.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), g.viewport)
        })]
    }) : null
}
)
  , vx = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , o = vl(yl, t)
      , [s,i] = b.useState(!1)
      , [l,a] = b.useState(!1);
    return wx( () => i(!0)),
    b.useEffect( () => {
        const u = window.setTimeout( () => a(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    l ? null : c.jsx(ym, {
        asChild: !0,
        children: c.jsx(gl, {
            ...r,
            children: s && c.jsxs(c.Fragment, {
                children: [o.label, " ", n]
            })
        })
    })
}
  , yx = "ToastTitle"
  , Cm = b.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return c.jsx(tt.div, {
        ...r,
        ref: t
    })
}
);
Cm.displayName = yx;
var xx = "ToastDescription"
  , km = b.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return c.jsx(tt.div, {
        ...r,
        ref: t
    })
}
);
km.displayName = xx;
var jm = "ToastAction"
  , Pm = b.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? c.jsx(Rm, {
        altText: n,
        asChild: !0,
        children: c.jsx(Nu, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${jm}\`. Expected non-empty \`string\`.`),
    null)
}
);
Pm.displayName = jm;
var Tm = "ToastClose"
  , Nu = b.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , o = mx(Tm, n);
    return c.jsx(Rm, {
        asChild: !0,
        children: c.jsx(tt.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: Te(e.onClick, o.onClose)
        })
    })
}
);
Nu.displayName = Tm;
var Rm = b.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...o} = e;
    return c.jsx(tt.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...o,
        ref: t
    })
}
);
function Om(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        bx(r)) {
            const o = r.ariaHidden || r.hidden || r.style.display === "none"
              , s = r.dataset.radixToastAnnounceExclude === "";
            if (!o)
                if (s) {
                    const i = r.dataset.radixToastAnnounceAlt;
                    i && t.push(i)
                } else
                    t.push(...Om(r))
        }
    }
    ),
    t
}
function ni(e, t, n, {discrete: r}) {
    const o = n.originalEvent.currentTarget
      , s = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? hm(o, s) : o.dispatchEvent(s)
}
var sf = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , o = Math.abs(e.y)
      , s = r > o;
    return t === "left" || t === "right" ? s && r > n : !s && o > n
}
;
function wx(e= () => {}
) {
    const t = Yt(e);
    gr( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function bx(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function Sx(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const o = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function ca(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var Ex = wm
  , Am = Sm
  , Lm = Nm
  , Im = Cm
  , Mm = km
  , _m = Pm
  , Dm = Nu;
function Fm(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var o = e.length;
            for (t = 0; t < o; t++)
                e[t] && (n = Fm(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function zm() {
    for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
        (e = arguments[n]) && (t = Fm(e)) && (r && (r += " "),
        r += t);
    return r
}
const lf = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , af = zm
  , $m = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return af(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: o, defaultVariants: s} = t
      , i = Object.keys(o).map(u => {
        const p = n == null ? void 0 : n[u]
          , f = s == null ? void 0 : s[u];
        if (p === null)
            return null;
        const d = lf(p) || lf(f);
        return o[u][d]
    }
    )
      , l = n && Object.entries(n).reduce( (u, p) => {
        let[f,d] = p;
        return d === void 0 || (u[f] = d),
        u
    }
    , {})
      , a = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, p) => {
        let {class: f, className: d, ...x} = p;
        return Object.entries(x).every(v => {
            let[g,w] = v;
            return Array.isArray(w) ? w.includes({
                ...s,
                ...l
            }[g]) : {
                ...s,
                ...l
            }[g] === w
        }
        ) ? [...u, f, d] : u
    }
    , []);
    return af(e, i, a, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nx = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , Bm = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Cx = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kx = b.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: o="", children: s, iconNode: i, ...l}, a) => b.createElement("svg", {
    ref: a,
    ...Cx,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: Bm("lucide", o),
    ...l
}, [...i.map( ([u,p]) => b.createElement(u, p)), ...Array.isArray(s) ? s : [s]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xt = (e, t) => {
    const n = b.forwardRef( ({className: r, ...o}, s) => b.createElement(kx, {
        ref: s,
        iconNode: t,
        className: Bm(`lucide-${Nx(e)}`, r),
        ...o
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jx = Xt("ArrowDown", [["path", {
    d: "M12 5v14",
    key: "s699le"
}], ["path", {
    d: "m19 12-7 7-7-7",
    key: "1idqje"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Px = Xt("ArrowLeft", [["path", {
    d: "m12 19-7-7 7-7",
    key: "1l729n"
}], ["path", {
    d: "M19 12H5",
    key: "x3x0zl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tx = Xt("ArrowRight", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rx = Xt("ChevronLeft", [["path", {
    d: "m15 18-6-6 6-6",
    key: "1wnfg3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ox = Xt("ChevronRight", [["path", {
    d: "m9 18 6-6-6-6",
    key: "mthhwq"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ax = Xt("GalleryHorizontal", [["path", {
    d: "M2 3v18",
    key: "pzttux"
}], ["rect", {
    width: "12",
    height: "18",
    x: "6",
    y: "3",
    rx: "2",
    key: "btr8bg"
}], ["path", {
    d: "M22 3v18",
    key: "6jf3v"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wi = Xt("Linkedin", [["path", {
    d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
    key: "c2jq9f"
}], ["rect", {
    width: "4",
    height: "12",
    x: "2",
    y: "9",
    key: "mk3on5"
}], ["circle", {
    cx: "4",
    cy: "4",
    r: "2",
    key: "bt5ra8"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lx = Xt("Mail", [["rect", {
    width: "20",
    height: "16",
    x: "2",
    y: "4",
    rx: "2",
    key: "18n3k1"
}], ["path", {
    d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
    key: "1ocrg3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ix = Xt("MessageCircle", [["path", {
    d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
    key: "vv11sd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mx = Xt("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , Cu = "-"
  , _x = e => {
    const t = Fx(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: i => {
            const l = i.split(Cu);
            return l[0] === "" && l.length !== 1 && l.shift(),
            Um(l, t) || Dx(i)
        }
        ,
        getConflictingClassGroupIds: (i, l) => {
            const a = n[i] || [];
            return l && r[i] ? [...a, ...r[i]] : a
        }
    }
}
  , Um = (e, t) => {
    var i;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , o = r ? Um(e.slice(1), r) : void 0;
    if (o)
        return o;
    if (t.validators.length === 0)
        return;
    const s = e.join(Cu);
    return (i = t.validators.find( ({validator: l}) => l(s))) == null ? void 0 : i.classGroupId
}
  , cf = /^\[(.+)\]$/
  , Dx = e => {
    if (cf.test(e)) {
        const t = cf.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , Fx = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return $x(Object.entries(e.classGroups), n).forEach( ([s,i]) => {
        pc(i, r, s, t)
    }
    ),
    r
}
  , pc = (e, t, n, r) => {
    e.forEach(o => {
        if (typeof o == "string") {
            const s = o === "" ? t : uf(t, o);
            s.classGroupId = n;
            return
        }
        if (typeof o == "function") {
            if (zx(o)) {
                pc(o(r), t, n, r);
                return
            }
            t.validators.push({
                validator: o,
                classGroupId: n
            });
            return
        }
        Object.entries(o).forEach( ([s,i]) => {
            pc(i, uf(t, s), n, r)
        }
        )
    }
    )
}
  , uf = (e, t) => {
    let n = e;
    return t.split(Cu).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , zx = e => e.isThemeGetter
  , $x = (e, t) => t ? e.map( ([n,r]) => {
    const o = r.map(s => typeof s == "string" ? t + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map( ([i,l]) => [t + i, l])) : s);
    return [n, o]
}
) : e
  , Bx = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const o = (s, i) => {
        n.set(s, i),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(s) {
            let i = n.get(s);
            if (i !== void 0)
                return i;
            if ((i = r.get(s)) !== void 0)
                return o(s, i),
                i
        },
        set(s, i) {
            n.has(s) ? n.set(s, i) : o(s, i)
        }
    }
}
  , Vm = "!"
  , Ux = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , o = t[0]
      , s = t.length
      , i = l => {
        const a = [];
        let u = 0, p = 0, f;
        for (let w = 0; w < l.length; w++) {
            let h = l[w];
            if (u === 0) {
                if (h === o && (r || l.slice(w, w + s) === t)) {
                    a.push(l.slice(p, w)),
                    p = w + s;
                    continue
                }
                if (h === "/") {
                    f = w;
                    continue
                }
            }
            h === "[" ? u++ : h === "]" && u--
        }
        const d = a.length === 0 ? l : l.substring(p)
          , x = d.startsWith(Vm)
          , v = x ? d.substring(1) : d
          , g = f && f > p ? f - p : void 0;
        return {
            modifiers: a,
            hasImportantModifier: x,
            baseClassName: v,
            maybePostfixModifierPosition: g
        }
    }
    ;
    return n ? l => n({
        className: l,
        parseClassName: i
    }) : i
}
  , Vx = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , Hx = e => ({
    cache: Bx(e.cacheSize),
    parseClassName: Ux(e),
    ..._x(e)
})
  , Wx = /\s+/
  , Qx = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: o} = t
      , s = []
      , i = e.trim().split(Wx);
    let l = "";
    for (let a = i.length - 1; a >= 0; a -= 1) {
        const u = i[a]
          , {modifiers: p, hasImportantModifier: f, baseClassName: d, maybePostfixModifierPosition: x} = n(u);
        let v = !!x
          , g = r(v ? d.substring(0, x) : d);
        if (!g) {
            if (!v) {
                l = u + (l.length > 0 ? " " + l : l);
                continue
            }
            if (g = r(d),
            !g) {
                l = u + (l.length > 0 ? " " + l : l);
                continue
            }
            v = !1
        }
        const w = Vx(p).join(":")
          , h = f ? w + Vm : w
          , m = h + g;
        if (s.includes(m))
            continue;
        s.push(m);
        const y = o(g, v);
        for (let S = 0; S < y.length; ++S) {
            const E = y[S];
            s.push(h + E)
        }
        l = u + (l.length > 0 ? " " + l : l)
    }
    return l
}
;
function Kx() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = Hm(t)) && (r && (r += " "),
        r += n);
    return r
}
const Hm = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = Hm(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function Yx(e, ...t) {
    let n, r, o, s = i;
    function i(a) {
        const u = t.reduce( (p, f) => f(p), e());
        return n = Hx(u),
        r = n.cache.get,
        o = n.cache.set,
        s = l,
        l(a)
    }
    function l(a) {
        const u = r(a);
        if (u)
            return u;
        const p = Qx(a, n);
        return o(a, p),
        p
    }
    return function() {
        return s(Kx.apply(null, arguments))
    }
}
const ue = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , Wm = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , Gx = /^\d+\/\d+$/
  , Xx = new Set(["px", "full", "screen"])
  , qx = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , Jx = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , Zx = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , ew = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , tw = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , en = e => Hr(e) || Xx.has(e) || Gx.test(e)
  , vn = e => mo(e, "length", cw)
  , Hr = e => !!e && !Number.isNaN(Number(e))
  , ua = e => mo(e, "number", Hr)
  , Lo = e => !!e && Number.isInteger(Number(e))
  , nw = e => e.endsWith("%") && Hr(e.slice(0, -1))
  , Y = e => Wm.test(e)
  , yn = e => qx.test(e)
  , rw = new Set(["length", "size", "percentage"])
  , ow = e => mo(e, rw, Qm)
  , sw = e => mo(e, "position", Qm)
  , iw = new Set(["image", "url"])
  , lw = e => mo(e, iw, dw)
  , aw = e => mo(e, "", uw)
  , Io = () => !0
  , mo = (e, t, n) => {
    const r = Wm.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , cw = e => Jx.test(e) && !Zx.test(e)
  , Qm = () => !1
  , uw = e => ew.test(e)
  , dw = e => tw.test(e)
  , fw = () => {
    const e = ue("colors")
      , t = ue("spacing")
      , n = ue("blur")
      , r = ue("brightness")
      , o = ue("borderColor")
      , s = ue("borderRadius")
      , i = ue("borderSpacing")
      , l = ue("borderWidth")
      , a = ue("contrast")
      , u = ue("grayscale")
      , p = ue("hueRotate")
      , f = ue("invert")
      , d = ue("gap")
      , x = ue("gradientColorStops")
      , v = ue("gradientColorStopPositions")
      , g = ue("inset")
      , w = ue("margin")
      , h = ue("opacity")
      , m = ue("padding")
      , y = ue("saturate")
      , S = ue("scale")
      , E = ue("sepia")
      , C = ue("skew")
      , N = ue("space")
      , j = ue("translate")
      , R = () => ["auto", "contain", "none"]
      , A = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , _ = () => ["auto", Y, t]
      , D = () => [Y, t]
      , V = () => ["", en, vn]
      , I = () => ["auto", Hr, Y]
      , H = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , U = () => ["solid", "dashed", "dotted", "double", "none"]
      , W = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , k = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , O = () => ["", "0", Y]
      , z = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , M = () => [Hr, Y];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [Io],
            spacing: [en, vn],
            blur: ["none", "", yn, Y],
            brightness: M(),
            borderColor: [e],
            borderRadius: ["none", "", "full", yn, Y],
            borderSpacing: D(),
            borderWidth: V(),
            contrast: M(),
            grayscale: O(),
            hueRotate: M(),
            invert: O(),
            gap: D(),
            gradientColorStops: [e],
            gradientColorStopPositions: [nw, vn],
            inset: _(),
            margin: _(),
            opacity: M(),
            padding: D(),
            saturate: M(),
            scale: M(),
            sepia: O(),
            skew: M(),
            space: D(),
            translate: D()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", Y]
            }],
            container: ["container"],
            columns: [{
                columns: [yn]
            }],
            "break-after": [{
                "break-after": z()
            }],
            "break-before": [{
                "break-before": z()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...H(), Y]
            }],
            overflow: [{
                overflow: A()
            }],
            "overflow-x": [{
                "overflow-x": A()
            }],
            "overflow-y": [{
                "overflow-y": A()
            }],
            overscroll: [{
                overscroll: R()
            }],
            "overscroll-x": [{
                "overscroll-x": R()
            }],
            "overscroll-y": [{
                "overscroll-y": R()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [g]
            }],
            "inset-x": [{
                "inset-x": [g]
            }],
            "inset-y": [{
                "inset-y": [g]
            }],
            start: [{
                start: [g]
            }],
            end: [{
                end: [g]
            }],
            top: [{
                top: [g]
            }],
            right: [{
                right: [g]
            }],
            bottom: [{
                bottom: [g]
            }],
            left: [{
                left: [g]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", Lo, Y]
            }],
            basis: [{
                basis: _()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", Y]
            }],
            grow: [{
                grow: O()
            }],
            shrink: [{
                shrink: O()
            }],
            order: [{
                order: ["first", "last", "none", Lo, Y]
            }],
            "grid-cols": [{
                "grid-cols": [Io]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", Lo, Y]
                }, Y]
            }],
            "col-start": [{
                "col-start": I()
            }],
            "col-end": [{
                "col-end": I()
            }],
            "grid-rows": [{
                "grid-rows": [Io]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [Lo, Y]
                }, Y]
            }],
            "row-start": [{
                "row-start": I()
            }],
            "row-end": [{
                "row-end": I()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", Y]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", Y]
            }],
            gap: [{
                gap: [d]
            }],
            "gap-x": [{
                "gap-x": [d]
            }],
            "gap-y": [{
                "gap-y": [d]
            }],
            "justify-content": [{
                justify: ["normal", ...k()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...k(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...k(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [m]
            }],
            px: [{
                px: [m]
            }],
            py: [{
                py: [m]
            }],
            ps: [{
                ps: [m]
            }],
            pe: [{
                pe: [m]
            }],
            pt: [{
                pt: [m]
            }],
            pr: [{
                pr: [m]
            }],
            pb: [{
                pb: [m]
            }],
            pl: [{
                pl: [m]
            }],
            m: [{
                m: [w]
            }],
            mx: [{
                mx: [w]
            }],
            my: [{
                my: [w]
            }],
            ms: [{
                ms: [w]
            }],
            me: [{
                me: [w]
            }],
            mt: [{
                mt: [w]
            }],
            mr: [{
                mr: [w]
            }],
            mb: [{
                mb: [w]
            }],
            ml: [{
                ml: [w]
            }],
            "space-x": [{
                "space-x": [N]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [N]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", Y, t]
            }],
            "min-w": [{
                "min-w": [Y, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [Y, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [yn]
                }, yn]
            }],
            h: [{
                h: [Y, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [Y, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [Y, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [Y, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", yn, vn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", ua]
            }],
            "font-family": [{
                font: [Io]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", Y]
            }],
            "line-clamp": [{
                "line-clamp": ["none", Hr, ua]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", en, Y]
            }],
            "list-image": [{
                "list-image": ["none", Y]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", Y]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [h]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [h]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...U(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", en, vn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", en, Y]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: D()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Y]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", Y]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [h]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...H(), sw]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", ow]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, lw]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [v]
            }],
            "gradient-via-pos": [{
                via: [v]
            }],
            "gradient-to-pos": [{
                to: [v]
            }],
            "gradient-from": [{
                from: [x]
            }],
            "gradient-via": [{
                via: [x]
            }],
            "gradient-to": [{
                to: [x]
            }],
            rounded: [{
                rounded: [s]
            }],
            "rounded-s": [{
                "rounded-s": [s]
            }],
            "rounded-e": [{
                "rounded-e": [s]
            }],
            "rounded-t": [{
                "rounded-t": [s]
            }],
            "rounded-r": [{
                "rounded-r": [s]
            }],
            "rounded-b": [{
                "rounded-b": [s]
            }],
            "rounded-l": [{
                "rounded-l": [s]
            }],
            "rounded-ss": [{
                "rounded-ss": [s]
            }],
            "rounded-se": [{
                "rounded-se": [s]
            }],
            "rounded-ee": [{
                "rounded-ee": [s]
            }],
            "rounded-es": [{
                "rounded-es": [s]
            }],
            "rounded-tl": [{
                "rounded-tl": [s]
            }],
            "rounded-tr": [{
                "rounded-tr": [s]
            }],
            "rounded-br": [{
                "rounded-br": [s]
            }],
            "rounded-bl": [{
                "rounded-bl": [s]
            }],
            "border-w": [{
                border: [l]
            }],
            "border-w-x": [{
                "border-x": [l]
            }],
            "border-w-y": [{
                "border-y": [l]
            }],
            "border-w-s": [{
                "border-s": [l]
            }],
            "border-w-e": [{
                "border-e": [l]
            }],
            "border-w-t": [{
                "border-t": [l]
            }],
            "border-w-r": [{
                "border-r": [l]
            }],
            "border-w-b": [{
                "border-b": [l]
            }],
            "border-w-l": [{
                "border-l": [l]
            }],
            "border-opacity": [{
                "border-opacity": [h]
            }],
            "border-style": [{
                border: [...U(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [l]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [l]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [h]
            }],
            "divide-style": [{
                divide: U()
            }],
            "border-color": [{
                border: [o]
            }],
            "border-color-x": [{
                "border-x": [o]
            }],
            "border-color-y": [{
                "border-y": [o]
            }],
            "border-color-s": [{
                "border-s": [o]
            }],
            "border-color-e": [{
                "border-e": [o]
            }],
            "border-color-t": [{
                "border-t": [o]
            }],
            "border-color-r": [{
                "border-r": [o]
            }],
            "border-color-b": [{
                "border-b": [o]
            }],
            "border-color-l": [{
                "border-l": [o]
            }],
            "divide-color": [{
                divide: [o]
            }],
            "outline-style": [{
                outline: ["", ...U()]
            }],
            "outline-offset": [{
                "outline-offset": [en, Y]
            }],
            "outline-w": [{
                outline: [en, vn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: V()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [h]
            }],
            "ring-offset-w": [{
                "ring-offset": [en, vn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", yn, aw]
            }],
            "shadow-color": [{
                shadow: [Io]
            }],
            opacity: [{
                opacity: [h]
            }],
            "mix-blend": [{
                "mix-blend": [...W(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": W()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [a]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", yn, Y]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [p]
            }],
            invert: [{
                invert: [f]
            }],
            saturate: [{
                saturate: [y]
            }],
            sepia: [{
                sepia: [E]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [a]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [p]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [f]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [h]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [y]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [E]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [i]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [i]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [i]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", Y]
            }],
            duration: [{
                duration: M()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", Y]
            }],
            delay: [{
                delay: M()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", Y]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [S]
            }],
            "scale-x": [{
                "scale-x": [S]
            }],
            "scale-y": [{
                "scale-y": [S]
            }],
            rotate: [{
                rotate: [Lo, Y]
            }],
            "translate-x": [{
                "translate-x": [j]
            }],
            "translate-y": [{
                "translate-y": [j]
            }],
            "skew-x": [{
                "skew-x": [C]
            }],
            "skew-y": [{
                "skew-y": [C]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", Y]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Y]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": D()
            }],
            "scroll-mx": [{
                "scroll-mx": D()
            }],
            "scroll-my": [{
                "scroll-my": D()
            }],
            "scroll-ms": [{
                "scroll-ms": D()
            }],
            "scroll-me": [{
                "scroll-me": D()
            }],
            "scroll-mt": [{
                "scroll-mt": D()
            }],
            "scroll-mr": [{
                "scroll-mr": D()
            }],
            "scroll-mb": [{
                "scroll-mb": D()
            }],
            "scroll-ml": [{
                "scroll-ml": D()
            }],
            "scroll-p": [{
                "scroll-p": D()
            }],
            "scroll-px": [{
                "scroll-px": D()
            }],
            "scroll-py": [{
                "scroll-py": D()
            }],
            "scroll-ps": [{
                "scroll-ps": D()
            }],
            "scroll-pe": [{
                "scroll-pe": D()
            }],
            "scroll-pt": [{
                "scroll-pt": D()
            }],
            "scroll-pr": [{
                "scroll-pr": D()
            }],
            "scroll-pb": [{
                "scroll-pb": D()
            }],
            "scroll-pl": [{
                "scroll-pl": D()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", Y]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [en, vn, ua]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , pw = Yx(fw);
function mt(...e) {
    return pw(zm(e))
}
const hw = Ex
  , Km = b.forwardRef( ({className: e, ...t}, n) => c.jsx(Am, {
    ref: n,
    className: mt("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
Km.displayName = Am.displayName;
const mw = $m("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , Ym = b.forwardRef( ({className: e, variant: t, ...n}, r) => c.jsx(Lm, {
    ref: r,
    className: mt(mw({
        variant: t
    }), e),
    ...n
}));
Ym.displayName = Lm.displayName;
const gw = b.forwardRef( ({className: e, ...t}, n) => c.jsx(_m, {
    ref: n,
    className: mt("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e),
    ...t
}));
gw.displayName = _m.displayName;
const Gm = b.forwardRef( ({className: e, ...t}, n) => c.jsx(Dm, {
    ref: n,
    className: mt("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: c.jsx(Mx, {
        className: "h-4 w-4"
    })
}));
Gm.displayName = Dm.displayName;
const Xm = b.forwardRef( ({className: e, ...t}, n) => c.jsx(Im, {
    ref: n,
    className: mt("text-sm font-semibold", e),
    ...t
}));
Xm.displayName = Im.displayName;
const qm = b.forwardRef( ({className: e, ...t}, n) => c.jsx(Mm, {
    ref: n,
    className: mt("text-sm opacity-90", e),
    ...t
}));
qm.displayName = Mm.displayName;
function vw() {
    const {toasts: e} = L0();
    return c.jsxs(hw, {
        children: [e.map(function({id: t, title: n, description: r, action: o, ...s}) {
            return c.jsxs(Ym, {
                ...s,
                children: [c.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && c.jsx(Xm, {
                        children: n
                    }), r && c.jsx(qm, {
                        children: r
                    })]
                }), o, c.jsx(Gm, {})]
            }, t)
        }), c.jsx(Km, {})]
    })
}
var df = ["light", "dark"]
  , yw = "(prefers-color-scheme: dark)"
  , xw = b.createContext(void 0)
  , ww = {
    setTheme: e => {}
    ,
    themes: []
}
  , bw = () => {
    var e;
    return (e = b.useContext(xw)) != null ? e : ww
}
;
b.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: o, defaultTheme: s, value: i, attrs: l, nonce: a}) => {
    let u = s === "system"
      , p = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map(v => `'${v}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , f = o ? df.includes(s) && s ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${s}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , d = (v, g=!1, w=!0) => {
        let h = i ? i[v] : v
          , m = g ? v + "|| ''" : `'${h}'`
          , y = "";
        return o && w && !g && df.includes(v) && (y += `d.style.colorScheme = '${v}';`),
        n === "class" ? g || h ? y += `c.add(${m})` : y += "null" : h && (y += `d[s](n,${m})`),
        y
    }
      , x = e ? `!function(){${p}${d(e)}}()` : r ? `!function(){try{${p}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${yw}',m=window.matchMedia(t);if(m.media!==t||m.matches){${d("dark")}}else{${d("light")}}}else if(e){${i ? `var x=${JSON.stringify(i)};` : ""}${d(i ? "x[e]" : "e", !0)}}${u ? "" : "else{" + d(s, !1, !1) + "}"}${f}}catch(e){}}()` : `!function(){try{${p}var e=localStorage.getItem('${t}');if(e){${i ? `var x=${JSON.stringify(i)};` : ""}${d(i ? "x[e]" : "e", !0)}}else{${d(s, !1, !1)};}${f}}catch(t){}}();`;
    return b.createElement("script", {
        nonce: a,
        dangerouslySetInnerHTML: {
            __html: x
        }
    })
}
);
var Sw = e => {
    switch (e) {
    case "success":
        return Cw;
    case "info":
        return jw;
    case "warning":
        return kw;
    case "error":
        return Pw;
    default:
        return null
    }
}
  , Ew = Array(12).fill(0)
  , Nw = ({visible: e}) => L.createElement("div", {
    className: "sonner-loading-wrapper",
    "data-visible": e
}, L.createElement("div", {
    className: "sonner-spinner"
}, Ew.map( (t, n) => L.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${n}`
}))))
  , Cw = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , kw = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , jw = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , Pw = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , Tw = () => {
    let[e,t] = L.useState(document.hidden);
    return L.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , hc = 1
  , Rw = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , o = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : hc++
              , s = this.toasts.find(l => l.id === o)
              , i = e.dismissible === void 0 ? !0 : e.dismissible;
            return s ? this.toasts = this.toasts.map(l => l.id === o ? (this.publish({
                ...l,
                ...e,
                id: o,
                title: n
            }),
            {
                ...l,
                ...e,
                id: o,
                dismissible: i,
                title: n
            }) : l) : this.addToast({
                title: n,
                ...r,
                dismissible: i,
                id: o
            }),
            o
        }
        ,
        this.dismiss = e => (e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e()
              , o = n !== void 0;
            return r.then(async s => {
                if (Aw(s) && !s.ok) {
                    o = !1;
                    let i = typeof t.error == "function" ? await t.error(`HTTP error! status: ${s.status}`) : t.error
                      , l = typeof t.description == "function" ? await t.description(`HTTP error! status: ${s.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: i,
                        description: l
                    })
                } else if (t.success !== void 0) {
                    o = !1;
                    let i = typeof t.success == "function" ? await t.success(s) : t.success
                      , l = typeof t.description == "function" ? await t.description(s) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: i,
                        description: l
                    })
                }
            }
            ).catch(async s => {
                if (t.error !== void 0) {
                    o = !1;
                    let i = typeof t.error == "function" ? await t.error(s) : t.error
                      , l = typeof t.description == "function" ? await t.description(s) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: i,
                        description: l
                    })
                }
            }
            ).finally( () => {
                var s;
                o && (this.dismiss(n),
                n = void 0),
                (s = t.finally) == null || s.call(t)
            }
            ),
            n
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || hc++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.subscribers = [],
        this.toasts = []
    }
}
  , it = new Rw
  , Ow = (e, t) => {
    let n = (t == null ? void 0 : t.id) || hc++;
    return it.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , Aw = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , Lw = Ow
  , Iw = () => it.toasts;
Object.assign(Lw, {
    success: it.success,
    info: it.info,
    warning: it.warning,
    error: it.error,
    custom: it.custom,
    message: it.message,
    promise: it.promise,
    dismiss: it.dismiss,
    loading: it.loading
}, {
    getHistory: Iw
});
function Mw(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
Mw(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999}:where([data-sonner-toaster][data-x-position="right"]){right:max(var(--offset),env(safe-area-inset-right))}:where([data-sonner-toaster][data-x-position="left"]){left:max(var(--offset),env(safe-area-inset-left))}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:max(var(--offset),env(safe-area-inset-top))}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:max(var(--offset),env(safe-area-inset-bottom))}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;background:var(--gray1);color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:0;right:0;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount, 0px));transition:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation:swipe-out .2s ease-out forwards}@keyframes swipe-out{0%{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount)));opacity:1}to{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount) + var(--lift) * -100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;--mobile-offset: 16px;right:var(--mobile-offset);left:var(--mobile-offset);width:100%}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset)}[data-sonner-toaster][data-y-position=bottom]{bottom:20px}[data-sonner-toaster][data-y-position=top]{top:20px}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset);right:var(--mobile-offset);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function ri(e) {
    return e.label !== void 0
}
var _w = 3
  , Dw = "32px"
  , Fw = 4e3
  , zw = 356
  , $w = 14
  , Bw = 20
  , Uw = 200;
function Vw(...e) {
    return e.filter(Boolean).join(" ")
}
var Hw = e => {
    var t, n, r, o, s, i, l, a, u, p;
    let {invert: f, toast: d, unstyled: x, interacting: v, setHeights: g, visibleToasts: w, heights: h, index: m, toasts: y, expanded: S, removeToast: E, defaultRichColors: C, closeButton: N, style: j, cancelButtonStyle: R, actionButtonStyle: A, className: _="", descriptionClassName: D="", duration: V, position: I, gap: H, loadingIcon: U, expandByDefault: W, classNames: k, icons: O, closeButtonAriaLabel: z="Close toast", pauseWhenPageIsHidden: M, cn: B} = e
      , [K,Z] = L.useState(!1)
      , [ke,q] = L.useState(!1)
      , [ce,pe] = L.useState(!1)
      , [Oe,be] = L.useState(!1)
      , [re,$] = L.useState(0)
      , [J,ie] = L.useState(0)
      , Ee = L.useRef(null)
      , je = L.useRef(null)
      , nt = m === 0
      , Et = m + 1 <= w
      , le = d.type
      , Ge = d.dismissible !== !1
      , qn = d.className || ""
      , wo = d.descriptionClassName || ""
      , mn = L.useMemo( () => h.findIndex(Q => Q.toastId === d.id) || 0, [h, d.id])
      , Ms = L.useMemo( () => {
        var Q;
        return (Q = d.closeButton) != null ? Q : N
    }
    , [d.closeButton, N])
      , bo = L.useMemo( () => d.duration || V || Fw, [d.duration, V])
      , So = L.useRef(0)
      , Jt = L.useRef(0)
      , _s = L.useRef(0)
      , Dt = L.useRef(null)
      , [Zt,Eo] = I.split("-")
      , Er = L.useMemo( () => h.reduce( (Q, oe, se) => se >= mn ? Q : Q + oe.height, 0), [h, mn])
      , Jn = Tw()
      , Ol = d.invert || f
      , No = le === "loading";
    Jt.current = L.useMemo( () => mn * H + Er, [mn, Er]),
    L.useEffect( () => {
        Z(!0)
    }
    , []),
    L.useLayoutEffect( () => {
        if (!K)
            return;
        let Q = je.current
          , oe = Q.style.height;
        Q.style.height = "auto";
        let se = Q.getBoundingClientRect().height;
        Q.style.height = oe,
        ie(se),
        g(rt => rt.find(ot => ot.toastId === d.id) ? rt.map(ot => ot.toastId === d.id ? {
            ...ot,
            height: se
        } : ot) : [{
            toastId: d.id,
            height: se,
            position: d.position
        }, ...rt])
    }
    , [K, d.title, d.description, g, d.id]);
    let Ft = L.useCallback( () => {
        q(!0),
        $(Jt.current),
        g(Q => Q.filter(oe => oe.toastId !== d.id)),
        setTimeout( () => {
            E(d)
        }
        , Uw)
    }
    , [d, E, g, Jt]);
    L.useEffect( () => {
        if (d.promise && le === "loading" || d.duration === 1 / 0 || d.type === "loading")
            return;
        let Q, oe = bo;
        return S || v || M && Jn ? ( () => {
            if (_s.current < So.current) {
                let se = new Date().getTime() - So.current;
                oe = oe - se
            }
            _s.current = new Date().getTime()
        }
        )() : oe !== 1 / 0 && (So.current = new Date().getTime(),
        Q = setTimeout( () => {
            var se;
            (se = d.onAutoClose) == null || se.call(d, d),
            Ft()
        }
        , oe)),
        () => clearTimeout(Q)
    }
    , [S, v, W, d, bo, Ft, d.promise, le, M, Jn]),
    L.useEffect( () => {
        let Q = je.current;
        if (Q) {
            let oe = Q.getBoundingClientRect().height;
            return ie(oe),
            g(se => [{
                toastId: d.id,
                height: oe,
                position: d.position
            }, ...se]),
            () => g(se => se.filter(rt => rt.toastId !== d.id))
        }
    }
    , [g, d.id]),
    L.useEffect( () => {
        d.delete && Ft()
    }
    , [Ft, d.delete]);
    function Al() {
        return O != null && O.loading ? L.createElement("div", {
            className: "sonner-loader",
            "data-visible": le === "loading"
        }, O.loading) : U ? L.createElement("div", {
            className: "sonner-loader",
            "data-visible": le === "loading"
        }, U) : L.createElement(Nw, {
            visible: le === "loading"
        })
    }
    return L.createElement("li", {
        "aria-live": d.important ? "assertive" : "polite",
        "aria-atomic": "true",
        role: "status",
        tabIndex: 0,
        ref: je,
        className: B(_, qn, k == null ? void 0 : k.toast, (t = d == null ? void 0 : d.classNames) == null ? void 0 : t.toast, k == null ? void 0 : k.default, k == null ? void 0 : k[le], (n = d == null ? void 0 : d.classNames) == null ? void 0 : n[le]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = d.richColors) != null ? r : C,
        "data-styled": !(d.jsx || d.unstyled || x),
        "data-mounted": K,
        "data-promise": !!d.promise,
        "data-removed": ke,
        "data-visible": Et,
        "data-y-position": Zt,
        "data-x-position": Eo,
        "data-index": m,
        "data-front": nt,
        "data-swiping": ce,
        "data-dismissible": Ge,
        "data-type": le,
        "data-invert": Ol,
        "data-swipe-out": Oe,
        "data-expanded": !!(S || W && K),
        style: {
            "--index": m,
            "--toasts-before": m,
            "--z-index": y.length - m,
            "--offset": `${ke ? re : Jt.current}px`,
            "--initial-height": W ? "auto" : `${J}px`,
            ...j,
            ...d.style
        },
        onPointerDown: Q => {
            No || !Ge || (Ee.current = new Date,
            $(Jt.current),
            Q.target.setPointerCapture(Q.pointerId),
            Q.target.tagName !== "BUTTON" && (pe(!0),
            Dt.current = {
                x: Q.clientX,
                y: Q.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var Q, oe, se, rt;
            if (Oe || !Ge)
                return;
            Dt.current = null;
            let ot = Number(((Q = je.current) == null ? void 0 : Q.style.getPropertyValue("--swipe-amount").replace("px", "")) || 0)
              , Zn = new Date().getTime() - ((oe = Ee.current) == null ? void 0 : oe.getTime())
              , Ll = Math.abs(ot) / Zn;
            if (Math.abs(ot) >= Bw || Ll > .11) {
                $(Jt.current),
                (se = d.onDismiss) == null || se.call(d, d),
                Ft(),
                be(!0);
                return
            }
            (rt = je.current) == null || rt.style.setProperty("--swipe-amount", "0px"),
            pe(!1)
        }
        ,
        onPointerMove: Q => {
            var oe;
            if (!Dt.current || !Ge)
                return;
            let se = Q.clientY - Dt.current.y
              , rt = Q.clientX - Dt.current.x
              , ot = (Zt === "top" ? Math.min : Math.max)(0, se)
              , Zn = Q.pointerType === "touch" ? 10 : 2;
            Math.abs(ot) > Zn ? (oe = je.current) == null || oe.style.setProperty("--swipe-amount", `${se}px`) : Math.abs(rt) > Zn && (Dt.current = null)
        }
    }, Ms && !d.jsx ? L.createElement("button", {
        "aria-label": z,
        "data-disabled": No,
        "data-close-button": !0,
        onClick: No || !Ge ? () => {}
        : () => {
            var Q;
            Ft(),
            (Q = d.onDismiss) == null || Q.call(d, d)
        }
        ,
        className: B(k == null ? void 0 : k.closeButton, (o = d == null ? void 0 : d.classNames) == null ? void 0 : o.closeButton)
    }, L.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, L.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), L.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    }))) : null, d.jsx || L.isValidElement(d.title) ? d.jsx || d.title : L.createElement(L.Fragment, null, le || d.icon || d.promise ? L.createElement("div", {
        "data-icon": "",
        className: B(k == null ? void 0 : k.icon, (s = d == null ? void 0 : d.classNames) == null ? void 0 : s.icon)
    }, d.promise || d.type === "loading" && !d.icon ? d.icon || Al() : null, d.type !== "loading" ? d.icon || (O == null ? void 0 : O[le]) || Sw(le) : null) : null, L.createElement("div", {
        "data-content": "",
        className: B(k == null ? void 0 : k.content, (i = d == null ? void 0 : d.classNames) == null ? void 0 : i.content)
    }, L.createElement("div", {
        "data-title": "",
        className: B(k == null ? void 0 : k.title, (l = d == null ? void 0 : d.classNames) == null ? void 0 : l.title)
    }, d.title), d.description ? L.createElement("div", {
        "data-description": "",
        className: B(D, wo, k == null ? void 0 : k.description, (a = d == null ? void 0 : d.classNames) == null ? void 0 : a.description)
    }, d.description) : null), L.isValidElement(d.cancel) ? d.cancel : d.cancel && ri(d.cancel) ? L.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: d.cancelButtonStyle || R,
        onClick: Q => {
            var oe, se;
            ri(d.cancel) && Ge && ((se = (oe = d.cancel).onClick) == null || se.call(oe, Q),
            Ft())
        }
        ,
        className: B(k == null ? void 0 : k.cancelButton, (u = d == null ? void 0 : d.classNames) == null ? void 0 : u.cancelButton)
    }, d.cancel.label) : null, L.isValidElement(d.action) ? d.action : d.action && ri(d.action) ? L.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: d.actionButtonStyle || A,
        onClick: Q => {
            var oe, se;
            ri(d.action) && (Q.defaultPrevented || ((se = (oe = d.action).onClick) == null || se.call(oe, Q),
            Ft()))
        }
        ,
        className: B(k == null ? void 0 : k.actionButton, (p = d == null ? void 0 : d.classNames) == null ? void 0 : p.actionButton)
    }, d.action.label) : null))
}
;
function ff() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
var Ww = e => {
    let {invert: t, position: n="bottom-right", hotkey: r=["altKey", "KeyT"], expand: o, closeButton: s, className: i, offset: l, theme: a="light", richColors: u, duration: p, style: f, visibleToasts: d=_w, toastOptions: x, dir: v=ff(), gap: g=$w, loadingIcon: w, icons: h, containerAriaLabel: m="Notifications", pauseWhenPageIsHidden: y, cn: S=Vw} = e
      , [E,C] = L.useState([])
      , N = L.useMemo( () => Array.from(new Set([n].concat(E.filter(M => M.position).map(M => M.position)))), [E, n])
      , [j,R] = L.useState([])
      , [A,_] = L.useState(!1)
      , [D,V] = L.useState(!1)
      , [I,H] = L.useState(a !== "system" ? a : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , U = L.useRef(null)
      , W = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , k = L.useRef(null)
      , O = L.useRef(!1)
      , z = L.useCallback(M => {
        var B;
        (B = E.find(K => K.id === M.id)) != null && B.delete || it.dismiss(M.id),
        C(K => K.filter( ({id: Z}) => Z !== M.id))
    }
    , [E]);
    return L.useEffect( () => it.subscribe(M => {
        if (M.dismiss) {
            C(B => B.map(K => K.id === M.id ? {
                ...K,
                delete: !0
            } : K));
            return
        }
        setTimeout( () => {
            cm.flushSync( () => {
                C(B => {
                    let K = B.findIndex(Z => Z.id === M.id);
                    return K !== -1 ? [...B.slice(0, K), {
                        ...B[K],
                        ...M
                    }, ...B.slice(K + 1)] : [M, ...B]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    L.useEffect( () => {
        if (a !== "system") {
            H(a);
            return
        }
        a === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? H("dark") : H("light")),
        typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({matches: M}) => {
            H(M ? "dark" : "light")
        }
        )
    }
    , [a]),
    L.useEffect( () => {
        E.length <= 1 && _(!1)
    }
    , [E]),
    L.useEffect( () => {
        let M = B => {
            var K, Z;
            r.every(ke => B[ke] || B.code === ke) && (_(!0),
            (K = U.current) == null || K.focus()),
            B.code === "Escape" && (document.activeElement === U.current || (Z = U.current) != null && Z.contains(document.activeElement)) && _(!1)
        }
        ;
        return document.addEventListener("keydown", M),
        () => document.removeEventListener("keydown", M)
    }
    , [r]),
    L.useEffect( () => {
        if (U.current)
            return () => {
                k.current && (k.current.focus({
                    preventScroll: !0
                }),
                k.current = null,
                O.current = !1)
            }
    }
    , [U.current]),
    E.length ? L.createElement("section", {
        "aria-label": `${m} ${W}`,
        tabIndex: -1
    }, N.map( (M, B) => {
        var K;
        let[Z,ke] = M.split("-");
        return L.createElement("ol", {
            key: M,
            dir: v === "auto" ? ff() : v,
            tabIndex: -1,
            ref: U,
            className: i,
            "data-sonner-toaster": !0,
            "data-theme": I,
            "data-y-position": Z,
            "data-x-position": ke,
            style: {
                "--front-toast-height": `${((K = j[0]) == null ? void 0 : K.height) || 0}px`,
                "--offset": typeof l == "number" ? `${l}px` : l || Dw,
                "--width": `${zw}px`,
                "--gap": `${g}px`,
                ...f
            },
            onBlur: q => {
                O.current && !q.currentTarget.contains(q.relatedTarget) && (O.current = !1,
                k.current && (k.current.focus({
                    preventScroll: !0
                }),
                k.current = null))
            }
            ,
            onFocus: q => {
                q.target instanceof HTMLElement && q.target.dataset.dismissible === "false" || O.current || (O.current = !0,
                k.current = q.relatedTarget)
            }
            ,
            onMouseEnter: () => _(!0),
            onMouseMove: () => _(!0),
            onMouseLeave: () => {
                D || _(!1)
            }
            ,
            onPointerDown: q => {
                q.target instanceof HTMLElement && q.target.dataset.dismissible === "false" || V(!0)
            }
            ,
            onPointerUp: () => V(!1)
        }, E.filter(q => !q.position && B === 0 || q.position === M).map( (q, ce) => {
            var pe, Oe;
            return L.createElement(Hw, {
                key: q.id,
                icons: h,
                index: ce,
                toast: q,
                defaultRichColors: u,
                duration: (pe = x == null ? void 0 : x.duration) != null ? pe : p,
                className: x == null ? void 0 : x.className,
                descriptionClassName: x == null ? void 0 : x.descriptionClassName,
                invert: t,
                visibleToasts: d,
                closeButton: (Oe = x == null ? void 0 : x.closeButton) != null ? Oe : s,
                interacting: D,
                position: M,
                style: x == null ? void 0 : x.style,
                unstyled: x == null ? void 0 : x.unstyled,
                classNames: x == null ? void 0 : x.classNames,
                cancelButtonStyle: x == null ? void 0 : x.cancelButtonStyle,
                actionButtonStyle: x == null ? void 0 : x.actionButtonStyle,
                removeToast: z,
                toasts: E.filter(be => be.position == q.position),
                heights: j.filter(be => be.position == q.position),
                setHeights: R,
                expandByDefault: o,
                gap: g,
                loadingIcon: w,
                expanded: A,
                pauseWhenPageIsHidden: y,
                cn: S
            })
        }
        ))
    }
    )) : null
}
;
const Qw = ({...e}) => {
    const {theme: t="system"} = bw();
    return c.jsx(Ww, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
  , Kw = ["top", "right", "bottom", "left"]
  , Vn = Math.min
  , at = Math.max
  , Qi = Math.round
  , oi = Math.floor
  , Hn = e => ({
    x: e,
    y: e
})
  , Yw = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , Gw = {
    start: "end",
    end: "start"
};
function mc(e, t, n) {
    return at(e, Vn(t, n))
}
function fn(e, t) {
    return typeof e == "function" ? e(t) : e
}
function pn(e) {
    return e.split("-")[0]
}
function go(e) {
    return e.split("-")[1]
}
function ku(e) {
    return e === "x" ? "y" : "x"
}
function ju(e) {
    return e === "y" ? "height" : "width"
}
function Wn(e) {
    return ["top", "bottom"].includes(pn(e)) ? "y" : "x"
}
function Pu(e) {
    return ku(Wn(e))
}
function Xw(e, t, n) {
    n === void 0 && (n = !1);
    const r = go(e)
      , o = Pu(e)
      , s = ju(o);
    let i = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[s] > t.floating[s] && (i = Ki(i)),
    [i, Ki(i)]
}
function qw(e) {
    const t = Ki(e);
    return [gc(e), t, gc(t)]
}
function gc(e) {
    return e.replace(/start|end/g, t => Gw[t])
}
function Jw(e, t, n) {
    const r = ["left", "right"]
      , o = ["right", "left"]
      , s = ["top", "bottom"]
      , i = ["bottom", "top"];
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? o : r : t ? r : o;
    case "left":
    case "right":
        return t ? s : i;
    default:
        return []
    }
}
function Zw(e, t, n, r) {
    const o = go(e);
    let s = Jw(pn(e), n === "start", r);
    return o && (s = s.map(i => i + "-" + o),
    t && (s = s.concat(s.map(gc)))),
    s
}
function Ki(e) {
    return e.replace(/left|right|bottom|top/g, t => Yw[t])
}
function e1(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function Jm(e) {
    return typeof e != "number" ? e1(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function Yi(e) {
    const {x: t, y: n, width: r, height: o} = e;
    return {
        width: r,
        height: o,
        top: n,
        left: t,
        right: t + r,
        bottom: n + o,
        x: t,
        y: n
    }
}
function pf(e, t, n) {
    let {reference: r, floating: o} = e;
    const s = Wn(t)
      , i = Pu(t)
      , l = ju(i)
      , a = pn(t)
      , u = s === "y"
      , p = r.x + r.width / 2 - o.width / 2
      , f = r.y + r.height / 2 - o.height / 2
      , d = r[l] / 2 - o[l] / 2;
    let x;
    switch (a) {
    case "top":
        x = {
            x: p,
            y: r.y - o.height
        };
        break;
    case "bottom":
        x = {
            x: p,
            y: r.y + r.height
        };
        break;
    case "right":
        x = {
            x: r.x + r.width,
            y: f
        };
        break;
    case "left":
        x = {
            x: r.x - o.width,
            y: f
        };
        break;
    default:
        x = {
            x: r.x,
            y: r.y
        }
    }
    switch (go(t)) {
    case "start":
        x[i] -= d * (n && u ? -1 : 1);
        break;
    case "end":
        x[i] += d * (n && u ? -1 : 1);
        break
    }
    return x
}
const t1 = async (e, t, n) => {
    const {placement: r="bottom", strategy: o="absolute", middleware: s=[], platform: i} = n
      , l = s.filter(Boolean)
      , a = await (i.isRTL == null ? void 0 : i.isRTL(t));
    let u = await i.getElementRects({
        reference: e,
        floating: t,
        strategy: o
    })
      , {x: p, y: f} = pf(u, r, a)
      , d = r
      , x = {}
      , v = 0;
    for (let g = 0; g < l.length; g++) {
        const {name: w, fn: h} = l[g]
          , {x: m, y, data: S, reset: E} = await h({
            x: p,
            y: f,
            initialPlacement: r,
            placement: d,
            strategy: o,
            middlewareData: x,
            rects: u,
            platform: i,
            elements: {
                reference: e,
                floating: t
            }
        });
        p = m ?? p,
        f = y ?? f,
        x = {
            ...x,
            [w]: {
                ...x[w],
                ...S
            }
        },
        E && v <= 50 && (v++,
        typeof E == "object" && (E.placement && (d = E.placement),
        E.rects && (u = E.rects === !0 ? await i.getElementRects({
            reference: e,
            floating: t,
            strategy: o
        }) : E.rects),
        {x: p, y: f} = pf(u, d, a)),
        g = -1)
    }
    return {
        x: p,
        y: f,
        placement: d,
        strategy: o,
        middlewareData: x
    }
}
;
async function ms(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: o, platform: s, rects: i, elements: l, strategy: a} = e
      , {boundary: u="clippingAncestors", rootBoundary: p="viewport", elementContext: f="floating", altBoundary: d=!1, padding: x=0} = fn(t, e)
      , v = Jm(x)
      , w = l[d ? f === "floating" ? "reference" : "floating" : f]
      , h = Yi(await s.getClippingRect({
        element: (n = await (s.isElement == null ? void 0 : s.isElement(w))) == null || n ? w : w.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(l.floating)),
        boundary: u,
        rootBoundary: p,
        strategy: a
    }))
      , m = f === "floating" ? {
        x: r,
        y: o,
        width: i.floating.width,
        height: i.floating.height
    } : i.reference
      , y = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(l.floating))
      , S = await (s.isElement == null ? void 0 : s.isElement(y)) ? await (s.getScale == null ? void 0 : s.getScale(y)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , E = Yi(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: l,
        rect: m,
        offsetParent: y,
        strategy: a
    }) : m);
    return {
        top: (h.top - E.top + v.top) / S.y,
        bottom: (E.bottom - h.bottom + v.bottom) / S.y,
        left: (h.left - E.left + v.left) / S.x,
        right: (E.right - h.right + v.right) / S.x
    }
}
const n1 = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: o, rects: s, platform: i, elements: l, middlewareData: a} = t
          , {element: u, padding: p=0} = fn(e, t) || {};
        if (u == null)
            return {};
        const f = Jm(p)
          , d = {
            x: n,
            y: r
        }
          , x = Pu(o)
          , v = ju(x)
          , g = await i.getDimensions(u)
          , w = x === "y"
          , h = w ? "top" : "left"
          , m = w ? "bottom" : "right"
          , y = w ? "clientHeight" : "clientWidth"
          , S = s.reference[v] + s.reference[x] - d[x] - s.floating[v]
          , E = d[x] - s.reference[x]
          , C = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
        let N = C ? C[y] : 0;
        (!N || !await (i.isElement == null ? void 0 : i.isElement(C))) && (N = l.floating[y] || s.floating[v]);
        const j = S / 2 - E / 2
          , R = N / 2 - g[v] / 2 - 1
          , A = Vn(f[h], R)
          , _ = Vn(f[m], R)
          , D = A
          , V = N - g[v] - _
          , I = N / 2 - g[v] / 2 + j
          , H = mc(D, I, V)
          , U = !a.arrow && go(o) != null && I !== H && s.reference[v] / 2 - (I < D ? A : _) - g[v] / 2 < 0
          , W = U ? I < D ? I - D : I - V : 0;
        return {
            [x]: d[x] + W,
            data: {
                [x]: H,
                centerOffset: I - H - W,
                ...U && {
                    alignmentOffset: W
                }
            },
            reset: U
        }
    }
})
  , r1 = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, middlewareData: s, rects: i, initialPlacement: l, platform: a, elements: u} = t
              , {mainAxis: p=!0, crossAxis: f=!0, fallbackPlacements: d, fallbackStrategy: x="bestFit", fallbackAxisSideDirection: v="none", flipAlignment: g=!0, ...w} = fn(e, t);
            if ((n = s.arrow) != null && n.alignmentOffset)
                return {};
            const h = pn(o)
              , m = Wn(l)
              , y = pn(l) === l
              , S = await (a.isRTL == null ? void 0 : a.isRTL(u.floating))
              , E = d || (y || !g ? [Ki(l)] : qw(l))
              , C = v !== "none";
            !d && C && E.push(...Zw(l, g, v, S));
            const N = [l, ...E]
              , j = await ms(t, w)
              , R = [];
            let A = ((r = s.flip) == null ? void 0 : r.overflows) || [];
            if (p && R.push(j[h]),
            f) {
                const I = Xw(o, i, S);
                R.push(j[I[0]], j[I[1]])
            }
            if (A = [...A, {
                placement: o,
                overflows: R
            }],
            !R.every(I => I <= 0)) {
                var _, D;
                const I = (((_ = s.flip) == null ? void 0 : _.index) || 0) + 1
                  , H = N[I];
                if (H)
                    return {
                        data: {
                            index: I,
                            overflows: A
                        },
                        reset: {
                            placement: H
                        }
                    };
                let U = (D = A.filter(W => W.overflows[0] <= 0).sort( (W, k) => W.overflows[1] - k.overflows[1])[0]) == null ? void 0 : D.placement;
                if (!U)
                    switch (x) {
                    case "bestFit":
                        {
                            var V;
                            const W = (V = A.filter(k => {
                                if (C) {
                                    const O = Wn(k.placement);
                                    return O === m || O === "y"
                                }
                                return !0
                            }
                            ).map(k => [k.placement, k.overflows.filter(O => O > 0).reduce( (O, z) => O + z, 0)]).sort( (k, O) => k[1] - O[1])[0]) == null ? void 0 : V[0];
                            W && (U = W);
                            break
                        }
                    case "initialPlacement":
                        U = l;
                        break
                    }
                if (o !== U)
                    return {
                        reset: {
                            placement: U
                        }
                    }
            }
            return {}
        }
    }
};
function hf(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function mf(e) {
    return Kw.some(t => e[t] >= 0)
}
const o1 = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...o} = fn(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const s = await ms(t, {
                        ...o,
                        elementContext: "reference"
                    })
                      , i = hf(s, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: i,
                            referenceHidden: mf(i)
                        }
                    }
                }
            case "escaped":
                {
                    const s = await ms(t, {
                        ...o,
                        altBoundary: !0
                    })
                      , i = hf(s, n.floating);
                    return {
                        data: {
                            escapedOffsets: i,
                            escaped: mf(i)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
};
async function s1(e, t) {
    const {placement: n, platform: r, elements: o} = e
      , s = await (r.isRTL == null ? void 0 : r.isRTL(o.floating))
      , i = pn(n)
      , l = go(n)
      , a = Wn(n) === "y"
      , u = ["left", "top"].includes(i) ? -1 : 1
      , p = s && a ? -1 : 1
      , f = fn(t, e);
    let {mainAxis: d, crossAxis: x, alignmentAxis: v} = typeof f == "number" ? {
        mainAxis: f,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis
    };
    return l && typeof v == "number" && (x = l === "end" ? v * -1 : v),
    a ? {
        x: x * p,
        y: d * u
    } : {
        x: d * u,
        y: x * p
    }
}
const i1 = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: o, y: s, placement: i, middlewareData: l} = t
              , a = await s1(t, e);
            return i === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
                x: o + a.x,
                y: s + a.y,
                data: {
                    ...a,
                    placement: i
                }
            }
        }
    }
}
  , l1 = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: o} = t
              , {mainAxis: s=!0, crossAxis: i=!1, limiter: l={
                fn: w => {
                    let {x: h, y: m} = w;
                    return {
                        x: h,
                        y: m
                    }
                }
            }, ...a} = fn(e, t)
              , u = {
                x: n,
                y: r
            }
              , p = await ms(t, a)
              , f = Wn(pn(o))
              , d = ku(f);
            let x = u[d]
              , v = u[f];
            if (s) {
                const w = d === "y" ? "top" : "left"
                  , h = d === "y" ? "bottom" : "right"
                  , m = x + p[w]
                  , y = x - p[h];
                x = mc(m, x, y)
            }
            if (i) {
                const w = f === "y" ? "top" : "left"
                  , h = f === "y" ? "bottom" : "right"
                  , m = v + p[w]
                  , y = v - p[h];
                v = mc(m, v, y)
            }
            const g = l.fn({
                ...t,
                [d]: x,
                [f]: v
            });
            return {
                ...g,
                data: {
                    x: g.x - n,
                    y: g.y - r,
                    enabled: {
                        [d]: s,
                        [f]: i
                    }
                }
            }
        }
    }
}
  , a1 = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: o, rects: s, middlewareData: i} = t
              , {offset: l=0, mainAxis: a=!0, crossAxis: u=!0} = fn(e, t)
              , p = {
                x: n,
                y: r
            }
              , f = Wn(o)
              , d = ku(f);
            let x = p[d]
              , v = p[f];
            const g = fn(l, t)
              , w = typeof g == "number" ? {
                mainAxis: g,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...g
            };
            if (a) {
                const y = d === "y" ? "height" : "width"
                  , S = s.reference[d] - s.floating[y] + w.mainAxis
                  , E = s.reference[d] + s.reference[y] - w.mainAxis;
                x < S ? x = S : x > E && (x = E)
            }
            if (u) {
                var h, m;
                const y = d === "y" ? "width" : "height"
                  , S = ["top", "left"].includes(pn(o))
                  , E = s.reference[f] - s.floating[y] + (S && ((h = i.offset) == null ? void 0 : h[f]) || 0) + (S ? 0 : w.crossAxis)
                  , C = s.reference[f] + s.reference[y] + (S ? 0 : ((m = i.offset) == null ? void 0 : m[f]) || 0) - (S ? w.crossAxis : 0);
                v < E ? v = E : v > C && (v = C)
            }
            return {
                [d]: x,
                [f]: v
            }
        }
    }
}
  , c1 = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, rects: s, platform: i, elements: l} = t
              , {apply: a= () => {}
            , ...u} = fn(e, t)
              , p = await ms(t, u)
              , f = pn(o)
              , d = go(o)
              , x = Wn(o) === "y"
              , {width: v, height: g} = s.floating;
            let w, h;
            f === "top" || f === "bottom" ? (w = f,
            h = d === (await (i.isRTL == null ? void 0 : i.isRTL(l.floating)) ? "start" : "end") ? "left" : "right") : (h = f,
            w = d === "end" ? "top" : "bottom");
            const m = g - p.top - p.bottom
              , y = v - p.left - p.right
              , S = Vn(g - p[w], m)
              , E = Vn(v - p[h], y)
              , C = !t.middlewareData.shift;
            let N = S
              , j = E;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (j = y),
            (r = t.middlewareData.shift) != null && r.enabled.y && (N = m),
            C && !d) {
                const A = at(p.left, 0)
                  , _ = at(p.right, 0)
                  , D = at(p.top, 0)
                  , V = at(p.bottom, 0);
                x ? j = v - 2 * (A !== 0 || _ !== 0 ? A + _ : at(p.left, p.right)) : N = g - 2 * (D !== 0 || V !== 0 ? D + V : at(p.top, p.bottom))
            }
            await a({
                ...t,
                availableWidth: j,
                availableHeight: N
            });
            const R = await i.getDimensions(l.floating);
            return v !== R.width || g !== R.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function xl() {
    return typeof window < "u"
}
function vo(e) {
    return Zm(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function dt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function qt(e) {
    var t;
    return (t = (Zm(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function Zm(e) {
    return xl() ? e instanceof Node || e instanceof dt(e).Node : !1
}
function Mt(e) {
    return xl() ? e instanceof Element || e instanceof dt(e).Element : !1
}
function Gt(e) {
    return xl() ? e instanceof HTMLElement || e instanceof dt(e).HTMLElement : !1
}
function gf(e) {
    return !xl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof dt(e).ShadowRoot
}
function As(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: o} = _t(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o)
}
function u1(e) {
    return ["table", "td", "th"].includes(vo(e))
}
function wl(e) {
    return [":popover-open", ":modal"].some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
function Tu(e) {
    const t = Ru()
      , n = Mt(e) ? _t(e) : e;
    return n.transform !== "none" || n.perspective !== "none" || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "perspective", "filter"].some(r => (n.willChange || "").includes(r)) || ["paint", "layout", "strict", "content"].some(r => (n.contain || "").includes(r))
}
function d1(e) {
    let t = Qn(e);
    for (; Gt(t) && !ao(t); ) {
        if (Tu(t))
            return t;
        if (wl(t))
            return null;
        t = Qn(t)
    }
    return null
}
function Ru() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
function ao(e) {
    return ["html", "body", "#document"].includes(vo(e))
}
function _t(e) {
    return dt(e).getComputedStyle(e)
}
function bl(e) {
    return Mt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function Qn(e) {
    if (vo(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || gf(e) && e.host || qt(e);
    return gf(t) ? t.host : t
}
function eg(e) {
    const t = Qn(e);
    return ao(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Gt(t) && As(t) ? t : eg(t)
}
function gs(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const o = eg(e)
      , s = o === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , i = dt(o);
    if (s) {
        const l = vc(i);
        return t.concat(i, i.visualViewport || [], As(o) ? o : [], l && n ? gs(l) : [])
    }
    return t.concat(o, gs(o, [], n))
}
function vc(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function tg(e) {
    const t = _t(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const o = Gt(e)
      , s = o ? e.offsetWidth : n
      , i = o ? e.offsetHeight : r
      , l = Qi(n) !== s || Qi(r) !== i;
    return l && (n = s,
    r = i),
    {
        width: n,
        height: r,
        $: l
    }
}
function Ou(e) {
    return Mt(e) ? e : e.contextElement
}
function Wr(e) {
    const t = Ou(e);
    if (!Gt(t))
        return Hn(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: o, $: s} = tg(t);
    let i = (s ? Qi(n.width) : n.width) / r
      , l = (s ? Qi(n.height) : n.height) / o;
    return (!i || !Number.isFinite(i)) && (i = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    {
        x: i,
        y: l
    }
}
const f1 = Hn(0);
function ng(e) {
    const t = dt(e);
    return !Ru() || !t.visualViewport ? f1 : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function p1(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== dt(e) ? !1 : t
}
function vr(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const o = e.getBoundingClientRect()
      , s = Ou(e);
    let i = Hn(1);
    t && (r ? Mt(r) && (i = Wr(r)) : i = Wr(e));
    const l = p1(s, n, r) ? ng(s) : Hn(0);
    let a = (o.left + l.x) / i.x
      , u = (o.top + l.y) / i.y
      , p = o.width / i.x
      , f = o.height / i.y;
    if (s) {
        const d = dt(s)
          , x = r && Mt(r) ? dt(r) : r;
        let v = d
          , g = vc(v);
        for (; g && r && x !== v; ) {
            const w = Wr(g)
              , h = g.getBoundingClientRect()
              , m = _t(g)
              , y = h.left + (g.clientLeft + parseFloat(m.paddingLeft)) * w.x
              , S = h.top + (g.clientTop + parseFloat(m.paddingTop)) * w.y;
            a *= w.x,
            u *= w.y,
            p *= w.x,
            f *= w.y,
            a += y,
            u += S,
            v = dt(g),
            g = vc(v)
        }
    }
    return Yi({
        width: p,
        height: f,
        x: a,
        y: u
    })
}
function h1(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: o} = e;
    const s = o === "fixed"
      , i = qt(r)
      , l = t ? wl(t.floating) : !1;
    if (r === i || l && s)
        return n;
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = Hn(1);
    const p = Hn(0)
      , f = Gt(r);
    if ((f || !f && !s) && ((vo(r) !== "body" || As(i)) && (a = bl(r)),
    Gt(r))) {
        const d = vr(r);
        u = Wr(r),
        p.x = d.x + r.clientLeft,
        p.y = d.y + r.clientTop
    }
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - a.scrollLeft * u.x + p.x,
        y: n.y * u.y - a.scrollTop * u.y + p.y
    }
}
function m1(e) {
    return Array.from(e.getClientRects())
}
function yc(e, t) {
    const n = bl(e).scrollLeft;
    return t ? t.left + n : vr(qt(e)).left + n
}
function g1(e) {
    const t = qt(e)
      , n = bl(e)
      , r = e.ownerDocument.body
      , o = at(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , s = at(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let i = -n.scrollLeft + yc(e);
    const l = -n.scrollTop;
    return _t(r).direction === "rtl" && (i += at(t.clientWidth, r.clientWidth) - o),
    {
        width: o,
        height: s,
        x: i,
        y: l
    }
}
function v1(e, t) {
    const n = dt(e)
      , r = qt(e)
      , o = n.visualViewport;
    let s = r.clientWidth
      , i = r.clientHeight
      , l = 0
      , a = 0;
    if (o) {
        s = o.width,
        i = o.height;
        const u = Ru();
        (!u || u && t === "fixed") && (l = o.offsetLeft,
        a = o.offsetTop)
    }
    return {
        width: s,
        height: i,
        x: l,
        y: a
    }
}
function y1(e, t) {
    const n = vr(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , o = n.left + e.clientLeft
      , s = Gt(e) ? Wr(e) : Hn(1)
      , i = e.clientWidth * s.x
      , l = e.clientHeight * s.y
      , a = o * s.x
      , u = r * s.y;
    return {
        width: i,
        height: l,
        x: a,
        y: u
    }
}
function vf(e, t, n) {
    let r;
    if (t === "viewport")
        r = v1(e, n);
    else if (t === "document")
        r = g1(qt(e));
    else if (Mt(t))
        r = y1(t, n);
    else {
        const o = ng(e);
        r = {
            ...t,
            x: t.x - o.x,
            y: t.y - o.y
        }
    }
    return Yi(r)
}
function rg(e, t) {
    const n = Qn(e);
    return n === t || !Mt(n) || ao(n) ? !1 : _t(n).position === "fixed" || rg(n, t)
}
function x1(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = gs(e, [], !1).filter(l => Mt(l) && vo(l) !== "body")
      , o = null;
    const s = _t(e).position === "fixed";
    let i = s ? Qn(e) : e;
    for (; Mt(i) && !ao(i); ) {
        const l = _t(i)
          , a = Tu(i);
        !a && l.position === "fixed" && (o = null),
        (s ? !a && !o : !a && l.position === "static" && !!o && ["absolute", "fixed"].includes(o.position) || As(i) && !a && rg(e, i)) ? r = r.filter(p => p !== i) : o = l,
        i = Qn(i)
    }
    return t.set(e, r),
    r
}
function w1(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: o} = e;
    const i = [...n === "clippingAncestors" ? wl(t) ? [] : x1(t, this._c) : [].concat(n), r]
      , l = i[0]
      , a = i.reduce( (u, p) => {
        const f = vf(t, p, o);
        return u.top = at(f.top, u.top),
        u.right = Vn(f.right, u.right),
        u.bottom = Vn(f.bottom, u.bottom),
        u.left = at(f.left, u.left),
        u
    }
    , vf(t, l, o));
    return {
        width: a.right - a.left,
        height: a.bottom - a.top,
        x: a.left,
        y: a.top
    }
}
function b1(e) {
    const {width: t, height: n} = tg(e);
    return {
        width: t,
        height: n
    }
}
function S1(e, t, n) {
    const r = Gt(t)
      , o = qt(t)
      , s = n === "fixed"
      , i = vr(e, !0, s, t);
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const a = Hn(0);
    if (r || !r && !s)
        if ((vo(t) !== "body" || As(o)) && (l = bl(t)),
        r) {
            const x = vr(t, !0, s, t);
            a.x = x.x + t.clientLeft,
            a.y = x.y + t.clientTop
        } else
            o && (a.x = yc(o));
    let u = 0
      , p = 0;
    if (o && !r && !s) {
        const x = o.getBoundingClientRect();
        p = x.top + l.scrollTop,
        u = x.left + l.scrollLeft - yc(o, x)
    }
    const f = i.left + l.scrollLeft - a.x - u
      , d = i.top + l.scrollTop - a.y - p;
    return {
        x: f,
        y: d,
        width: i.width,
        height: i.height
    }
}
function da(e) {
    return _t(e).position === "static"
}
function yf(e, t) {
    if (!Gt(e) || _t(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return qt(e) === n && (n = n.ownerDocument.body),
    n
}
function og(e, t) {
    const n = dt(e);
    if (wl(e))
        return n;
    if (!Gt(e)) {
        let o = Qn(e);
        for (; o && !ao(o); ) {
            if (Mt(o) && !da(o))
                return o;
            o = Qn(o)
        }
        return n
    }
    let r = yf(e, t);
    for (; r && u1(r) && da(r); )
        r = yf(r, t);
    return r && ao(r) && da(r) && !Tu(r) ? n : r || d1(e) || n
}
const E1 = async function(e) {
    const t = this.getOffsetParent || og
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: S1(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function N1(e) {
    return _t(e).direction === "rtl"
}
const C1 = {
    convertOffsetParentRelativeRectToViewportRelativeRect: h1,
    getDocumentElement: qt,
    getClippingRect: w1,
    getOffsetParent: og,
    getElementRects: E1,
    getClientRects: m1,
    getDimensions: b1,
    getScale: Wr,
    isElement: Mt,
    isRTL: N1
};
function k1(e, t) {
    let n = null, r;
    const o = qt(e);
    function s() {
        var l;
        clearTimeout(r),
        (l = n) == null || l.disconnect(),
        n = null
    }
    function i(l, a) {
        l === void 0 && (l = !1),
        a === void 0 && (a = 1),
        s();
        const {left: u, top: p, width: f, height: d} = e.getBoundingClientRect();
        if (l || t(),
        !f || !d)
            return;
        const x = oi(p)
          , v = oi(o.clientWidth - (u + f))
          , g = oi(o.clientHeight - (p + d))
          , w = oi(u)
          , m = {
            rootMargin: -x + "px " + -v + "px " + -g + "px " + -w + "px",
            threshold: at(0, Vn(1, a)) || 1
        };
        let y = !0;
        function S(E) {
            const C = E[0].intersectionRatio;
            if (C !== a) {
                if (!y)
                    return i();
                C ? i(!1, C) : r = setTimeout( () => {
                    i(!1, 1e-7)
                }
                , 1e3)
            }
            y = !1
        }
        try {
            n = new IntersectionObserver(S,{
                ...m,
                root: o.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(S,m)
        }
        n.observe(e)
    }
    return i(!0),
    s
}
function j1(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: o=!0, ancestorResize: s=!0, elementResize: i=typeof ResizeObserver == "function", layoutShift: l=typeof IntersectionObserver == "function", animationFrame: a=!1} = r
      , u = Ou(e)
      , p = o || s ? [...u ? gs(u) : [], ...gs(t)] : [];
    p.forEach(h => {
        o && h.addEventListener("scroll", n, {
            passive: !0
        }),
        s && h.addEventListener("resize", n)
    }
    );
    const f = u && l ? k1(u, n) : null;
    let d = -1
      , x = null;
    i && (x = new ResizeObserver(h => {
        let[m] = h;
        m && m.target === u && x && (x.unobserve(t),
        cancelAnimationFrame(d),
        d = requestAnimationFrame( () => {
            var y;
            (y = x) == null || y.observe(t)
        }
        )),
        n()
    }
    ),
    u && !a && x.observe(u),
    x.observe(t));
    let v, g = a ? vr(e) : null;
    a && w();
    function w() {
        const h = vr(e);
        g && (h.x !== g.x || h.y !== g.y || h.width !== g.width || h.height !== g.height) && n(),
        g = h,
        v = requestAnimationFrame(w)
    }
    return n(),
    () => {
        var h;
        p.forEach(m => {
            o && m.removeEventListener("scroll", n),
            s && m.removeEventListener("resize", n)
        }
        ),
        f == null || f(),
        (h = x) == null || h.disconnect(),
        x = null,
        a && cancelAnimationFrame(v)
    }
}
const P1 = i1
  , T1 = l1
  , R1 = r1
  , O1 = c1
  , A1 = o1
  , xf = n1
  , L1 = a1
  , I1 = (e, t, n) => {
    const r = new Map
      , o = {
        platform: C1,
        ...n
    }
      , s = {
        ...o.platform,
        _c: r
    };
    return t1(e, t, {
        ...o,
        platform: s
    })
}
;
var wi = typeof document < "u" ? b.useLayoutEffect : b.useEffect;
function Gi(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, o;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!Gi(e[r], t[r]))
                    return !1;
            return !0
        }
        if (o = Object.keys(e),
        n = o.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, o[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const s = o[r];
            if (!(s === "_owner" && e.$$typeof) && !Gi(e[s], t[s]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function sg(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function wf(e, t) {
    const n = sg(e);
    return Math.round(t * n) / n
}
function fa(e) {
    const t = b.useRef(e);
    return wi( () => {
        t.current = e
    }
    ),
    t
}
function M1(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: o, elements: {reference: s, floating: i}={}, transform: l=!0, whileElementsMounted: a, open: u} = e
      , [p,f] = b.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [d,x] = b.useState(r);
    Gi(d, r) || x(r);
    const [v,g] = b.useState(null)
      , [w,h] = b.useState(null)
      , m = b.useCallback(k => {
        k !== C.current && (C.current = k,
        g(k))
    }
    , [])
      , y = b.useCallback(k => {
        k !== N.current && (N.current = k,
        h(k))
    }
    , [])
      , S = s || v
      , E = i || w
      , C = b.useRef(null)
      , N = b.useRef(null)
      , j = b.useRef(p)
      , R = a != null
      , A = fa(a)
      , _ = fa(o)
      , D = fa(u)
      , V = b.useCallback( () => {
        if (!C.current || !N.current)
            return;
        const k = {
            placement: t,
            strategy: n,
            middleware: d
        };
        _.current && (k.platform = _.current),
        I1(C.current, N.current, k).then(O => {
            const z = {
                ...O,
                isPositioned: D.current !== !1
            };
            I.current && !Gi(j.current, z) && (j.current = z,
            Os.flushSync( () => {
                f(z)
            }
            ))
        }
        )
    }
    , [d, t, n, _, D]);
    wi( () => {
        u === !1 && j.current.isPositioned && (j.current.isPositioned = !1,
        f(k => ({
            ...k,
            isPositioned: !1
        })))
    }
    , [u]);
    const I = b.useRef(!1);
    wi( () => (I.current = !0,
    () => {
        I.current = !1
    }
    ), []),
    wi( () => {
        if (S && (C.current = S),
        E && (N.current = E),
        S && E) {
            if (A.current)
                return A.current(S, E, V);
            V()
        }
    }
    , [S, E, V, A, R]);
    const H = b.useMemo( () => ({
        reference: C,
        floating: N,
        setReference: m,
        setFloating: y
    }), [m, y])
      , U = b.useMemo( () => ({
        reference: S,
        floating: E
    }), [S, E])
      , W = b.useMemo( () => {
        const k = {
            position: n,
            left: 0,
            top: 0
        };
        if (!U.floating)
            return k;
        const O = wf(U.floating, p.x)
          , z = wf(U.floating, p.y);
        return l ? {
            ...k,
            transform: "translate(" + O + "px, " + z + "px)",
            ...sg(U.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: O,
            top: z
        }
    }
    , [n, l, U.floating, p.x, p.y]);
    return b.useMemo( () => ({
        ...p,
        update: V,
        refs: H,
        elements: U,
        floatingStyles: W
    }), [p, V, H, U, W])
}
const _1 = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: o} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? xf({
                element: r.current,
                padding: o
            }).fn(n) : {} : r ? xf({
                element: r,
                padding: o
            }).fn(n) : {}
        }
    }
}
  , D1 = (e, t) => ({
    ...P1(e),
    options: [e, t]
})
  , F1 = (e, t) => ({
    ...T1(e),
    options: [e, t]
})
  , z1 = (e, t) => ({
    ...L1(e),
    options: [e, t]
})
  , $1 = (e, t) => ({
    ...R1(e),
    options: [e, t]
})
  , B1 = (e, t) => ({
    ...O1(e),
    options: [e, t]
})
  , U1 = (e, t) => ({
    ...A1(e),
    options: [e, t]
})
  , V1 = (e, t) => ({
    ..._1(e),
    options: [e, t]
});
var H1 = "Arrow"
  , ig = b.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: o=5, ...s} = e;
    return c.jsx(tt.svg, {
        ...s,
        ref: t,
        width: r,
        height: o,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : c.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
ig.displayName = H1;
var W1 = ig;
function Q1(e, t=[]) {
    let n = [];
    function r(s, i) {
        const l = b.createContext(i)
          , a = n.length;
        n = [...n, i];
        function u(f) {
            const {scope: d, children: x, ...v} = f
              , g = (d == null ? void 0 : d[e][a]) || l
              , w = b.useMemo( () => v, Object.values(v));
            return c.jsx(g.Provider, {
                value: w,
                children: x
            })
        }
        function p(f, d) {
            const x = (d == null ? void 0 : d[e][a]) || l
              , v = b.useContext(x);
            if (v)
                return v;
            if (i !== void 0)
                return i;
            throw new Error(`\`${f}\` must be used within \`${s}\``)
        }
        return u.displayName = s + "Provider",
        [u, p]
    }
    const o = () => {
        const s = n.map(i => b.createContext(i));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || s;
            return b.useMemo( () => ({
                [`__scope${e}`]: {
                    ...l,
                    [e]: a
                }
            }), [l, a])
        }
    }
    ;
    return o.scopeName = e,
    [r, K1(o, ...t)]
}
function K1(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(o => ({
            useScope: o(),
            scopeName: o.scopeName
        }));
        return function(s) {
            const i = r.reduce( (l, {useScope: a, scopeName: u}) => {
                const f = a(s)[`__scope${u}`];
                return {
                    ...l,
                    ...f
                }
            }
            , {});
            return b.useMemo( () => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function Y1(e) {
    const [t,n] = b.useState(void 0);
    return gr( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(o => {
                if (!Array.isArray(o) || !o.length)
                    return;
                const s = o[0];
                let i, l;
                if ("borderBoxSize"in s) {
                    const a = s.borderBoxSize
                      , u = Array.isArray(a) ? a[0] : a;
                    i = u.inlineSize,
                    l = u.blockSize
                } else
                    i = e.offsetWidth,
                    l = e.offsetHeight;
                n({
                    width: i,
                    height: l
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var lg = "Popper"
  , [ag,cg] = Q1(lg)
  , [nN,ug] = ag(lg)
  , dg = "PopperAnchor"
  , fg = b.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...o} = e
      , s = ug(dg, n)
      , i = b.useRef(null)
      , l = It(t, i);
    return b.useEffect( () => {
        s.onAnchorChange((r == null ? void 0 : r.current) || i.current)
    }
    ),
    r ? null : c.jsx(tt.div, {
        ...o,
        ref: l
    })
}
);
fg.displayName = dg;
var Au = "PopperContent"
  , [G1,X1] = ag(Au)
  , pg = b.forwardRef( (e, t) => {
    var ce, pe, Oe, be, re, $;
    const {__scopePopper: n, side: r="bottom", sideOffset: o=0, align: s="center", alignOffset: i=0, arrowPadding: l=0, avoidCollisions: a=!0, collisionBoundary: u=[], collisionPadding: p=0, sticky: f="partial", hideWhenDetached: d=!1, updatePositionStrategy: x="optimized", onPlaced: v, ...g} = e
      , w = ug(Au, n)
      , [h,m] = b.useState(null)
      , y = It(t, J => m(J))
      , [S,E] = b.useState(null)
      , C = Y1(S)
      , N = (C == null ? void 0 : C.width) ?? 0
      , j = (C == null ? void 0 : C.height) ?? 0
      , R = r + (s !== "center" ? "-" + s : "")
      , A = typeof p == "number" ? p : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...p
    }
      , _ = Array.isArray(u) ? u : [u]
      , D = _.length > 0
      , V = {
        padding: A,
        boundary: _.filter(J1),
        altBoundary: D
    }
      , {refs: I, floatingStyles: H, placement: U, isPositioned: W, middlewareData: k} = M1({
        strategy: "fixed",
        placement: R,
        whileElementsMounted: (...J) => j1(...J, {
            animationFrame: x === "always"
        }),
        elements: {
            reference: w.anchor
        },
        middleware: [D1({
            mainAxis: o + j,
            alignmentAxis: i
        }), a && F1({
            mainAxis: !0,
            crossAxis: !1,
            limiter: f === "partial" ? z1() : void 0,
            ...V
        }), a && $1({
            ...V
        }), B1({
            ...V,
            apply: ({elements: J, rects: ie, availableWidth: Ee, availableHeight: je}) => {
                const {width: nt, height: Et} = ie.reference
                  , le = J.floating.style;
                le.setProperty("--radix-popper-available-width", `${Ee}px`),
                le.setProperty("--radix-popper-available-height", `${je}px`),
                le.setProperty("--radix-popper-anchor-width", `${nt}px`),
                le.setProperty("--radix-popper-anchor-height", `${Et}px`)
            }
        }), S && V1({
            element: S,
            padding: l
        }), Z1({
            arrowWidth: N,
            arrowHeight: j
        }), d && U1({
            strategy: "referenceHidden",
            ...V
        })]
    })
      , [O,z] = gg(U)
      , M = Yt(v);
    gr( () => {
        W && (M == null || M())
    }
    , [W, M]);
    const B = (ce = k.arrow) == null ? void 0 : ce.x
      , K = (pe = k.arrow) == null ? void 0 : pe.y
      , Z = ((Oe = k.arrow) == null ? void 0 : Oe.centerOffset) !== 0
      , [ke,q] = b.useState();
    return gr( () => {
        h && q(window.getComputedStyle(h).zIndex)
    }
    , [h]),
    c.jsx("div", {
        ref: I.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...H,
            transform: W ? H.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: ke,
            "--radix-popper-transform-origin": [(be = k.transformOrigin) == null ? void 0 : be.x, (re = k.transformOrigin) == null ? void 0 : re.y].join(" "),
            ...(($ = k.hide) == null ? void 0 : $.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: c.jsx(G1, {
            scope: n,
            placedSide: O,
            onArrowChange: E,
            arrowX: B,
            arrowY: K,
            shouldHideArrow: Z,
            children: c.jsx(tt.div, {
                "data-side": O,
                "data-align": z,
                ...g,
                ref: y,
                style: {
                    ...g.style,
                    animation: W ? void 0 : "none"
                }
            })
        })
    })
}
);
pg.displayName = Au;
var hg = "PopperArrow"
  , q1 = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , mg = b.forwardRef(function(t, n) {
    const {__scopePopper: r, ...o} = t
      , s = X1(hg, r)
      , i = q1[s.placedSide];
    return c.jsx("span", {
        ref: s.onArrowChange,
        style: {
            position: "absolute",
            left: s.arrowX,
            top: s.arrowY,
            [i]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[s.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[s.placedSide],
            visibility: s.shouldHideArrow ? "hidden" : void 0
        },
        children: c.jsx(W1, {
            ...o,
            ref: n,
            style: {
                ...o.style,
                display: "block"
            }
        })
    })
});
mg.displayName = hg;
function J1(e) {
    return e !== null
}
var Z1 = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var w, h, m;
        const {placement: n, rects: r, middlewareData: o} = t
          , i = ((w = o.arrow) == null ? void 0 : w.centerOffset) !== 0
          , l = i ? 0 : e.arrowWidth
          , a = i ? 0 : e.arrowHeight
          , [u,p] = gg(n)
          , f = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[p]
          , d = (((h = o.arrow) == null ? void 0 : h.x) ?? 0) + l / 2
          , x = (((m = o.arrow) == null ? void 0 : m.y) ?? 0) + a / 2;
        let v = ""
          , g = "";
        return u === "bottom" ? (v = i ? f : `${d}px`,
        g = `${-a}px`) : u === "top" ? (v = i ? f : `${d}px`,
        g = `${r.floating.height + a}px`) : u === "right" ? (v = `${-a}px`,
        g = i ? f : `${x}px`) : u === "left" && (v = `${r.floating.width + a}px`,
        g = i ? f : `${x}px`),
        {
            data: {
                x: v,
                y: g
            }
        }
    }
});
function gg(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var eb = fg
  , tb = pg
  , nb = mg
  , [Sl,rN] = pm("Tooltip", [cg])
  , Lu = cg()
  , vg = "TooltipProvider"
  , rb = 700
  , bf = "tooltip.open"
  , [ob,yg] = Sl(vg)
  , xg = e => {
    const {__scopeTooltip: t, delayDuration: n=rb, skipDelayDuration: r=300, disableHoverableContent: o=!1, children: s} = e
      , [i,l] = b.useState(!0)
      , a = b.useRef(!1)
      , u = b.useRef(0);
    return b.useEffect( () => {
        const p = u.current;
        return () => window.clearTimeout(p)
    }
    , []),
    c.jsx(ob, {
        scope: t,
        isOpenDelayed: i,
        delayDuration: n,
        onOpen: b.useCallback( () => {
            window.clearTimeout(u.current),
            l(!1)
        }
        , []),
        onClose: b.useCallback( () => {
            window.clearTimeout(u.current),
            u.current = window.setTimeout( () => l(!0), r)
        }
        , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: b.useCallback(p => {
            a.current = p
        }
        , []),
        disableHoverableContent: o,
        children: s
    })
}
;
xg.displayName = vg;
var wg = "Tooltip"
  , [oN,El] = Sl(wg)
  , xc = "TooltipTrigger"
  , sb = b.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = El(xc, n)
      , s = yg(xc, n)
      , i = Lu(n)
      , l = b.useRef(null)
      , a = It(t, l, o.onTriggerChange)
      , u = b.useRef(!1)
      , p = b.useRef(!1)
      , f = b.useCallback( () => u.current = !1, []);
    return b.useEffect( () => () => document.removeEventListener("pointerup", f), [f]),
    c.jsx(eb, {
        asChild: !0,
        ...i,
        children: c.jsx(tt.button, {
            "aria-describedby": o.open ? o.contentId : void 0,
            "data-state": o.stateAttribute,
            ...r,
            ref: a,
            onPointerMove: Te(e.onPointerMove, d => {
                d.pointerType !== "touch" && !p.current && !s.isPointerInTransitRef.current && (o.onTriggerEnter(),
                p.current = !0)
            }
            ),
            onPointerLeave: Te(e.onPointerLeave, () => {
                o.onTriggerLeave(),
                p.current = !1
            }
            ),
            onPointerDown: Te(e.onPointerDown, () => {
                u.current = !0,
                document.addEventListener("pointerup", f, {
                    once: !0
                })
            }
            ),
            onFocus: Te(e.onFocus, () => {
                u.current || o.onOpen()
            }
            ),
            onBlur: Te(e.onBlur, o.onClose),
            onClick: Te(e.onClick, o.onClose)
        })
    })
}
);
sb.displayName = xc;
var ib = "TooltipPortal"
  , [sN,lb] = Sl(ib, {
    forceMount: void 0
})
  , co = "TooltipContent"
  , bg = b.forwardRef( (e, t) => {
    const n = lb(co, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: o="top", ...s} = e
      , i = El(co, e.__scopeTooltip);
    return c.jsx(bu, {
        present: r || i.open,
        children: i.disableHoverableContent ? c.jsx(Sg, {
            side: o,
            ...s,
            ref: t
        }) : c.jsx(ab, {
            side: o,
            ...s,
            ref: t
        })
    })
}
)
  , ab = b.forwardRef( (e, t) => {
    const n = El(co, e.__scopeTooltip)
      , r = yg(co, e.__scopeTooltip)
      , o = b.useRef(null)
      , s = It(t, o)
      , [i,l] = b.useState(null)
      , {trigger: a, onClose: u} = n
      , p = o.current
      , {onPointerInTransitChange: f} = r
      , d = b.useCallback( () => {
        l(null),
        f(!1)
    }
    , [f])
      , x = b.useCallback( (v, g) => {
        const w = v.currentTarget
          , h = {
            x: v.clientX,
            y: v.clientY
        }
          , m = fb(h, w.getBoundingClientRect())
          , y = pb(h, m)
          , S = hb(g.getBoundingClientRect())
          , E = gb([...y, ...S]);
        l(E),
        f(!0)
    }
    , [f]);
    return b.useEffect( () => () => d(), [d]),
    b.useEffect( () => {
        if (a && p) {
            const v = w => x(w, p)
              , g = w => x(w, a);
            return a.addEventListener("pointerleave", v),
            p.addEventListener("pointerleave", g),
            () => {
                a.removeEventListener("pointerleave", v),
                p.removeEventListener("pointerleave", g)
            }
        }
    }
    , [a, p, x, d]),
    b.useEffect( () => {
        if (i) {
            const v = g => {
                const w = g.target
                  , h = {
                    x: g.clientX,
                    y: g.clientY
                }
                  , m = (a == null ? void 0 : a.contains(w)) || (p == null ? void 0 : p.contains(w))
                  , y = !mb(h, i);
                m ? d() : y && (d(),
                u())
            }
            ;
            return document.addEventListener("pointermove", v),
            () => document.removeEventListener("pointermove", v)
        }
    }
    , [a, p, i, u, d]),
    c.jsx(Sg, {
        ...e,
        ref: s
    })
}
)
  , [cb,ub] = Sl(wg, {
    isInside: !1
})
  , Sg = b.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": o, onEscapeKeyDown: s, onPointerDownOutside: i, ...l} = e
      , a = El(co, n)
      , u = Lu(n)
      , {onClose: p} = a;
    return b.useEffect( () => (document.addEventListener(bf, p),
    () => document.removeEventListener(bf, p)), [p]),
    b.useEffect( () => {
        if (a.trigger) {
            const f = d => {
                const x = d.target;
                x != null && x.contains(a.trigger) && p()
            }
            ;
            return window.addEventListener("scroll", f, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", f, {
                capture: !0
            })
        }
    }
    , [a.trigger, p]),
    c.jsx(wu, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: s,
        onPointerDownOutside: i,
        onFocusOutside: f => f.preventDefault(),
        onDismiss: p,
        children: c.jsxs(tb, {
            "data-state": a.stateAttribute,
            ...u,
            ...l,
            ref: t,
            style: {
                ...l.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [c.jsx(fm, {
                children: r
            }), c.jsx(cb, {
                scope: n,
                isInside: !0,
                children: c.jsx(sx, {
                    id: a.contentId,
                    role: "tooltip",
                    children: o || r
                })
            })]
        })
    })
}
);
bg.displayName = co;
var Eg = "TooltipArrow"
  , db = b.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = Lu(n);
    return ub(Eg, n).isInside ? null : c.jsx(nb, {
        ...o,
        ...r,
        ref: t
    })
}
);
db.displayName = Eg;
function fb(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , o = Math.abs(t.right - e.x)
      , s = Math.abs(t.left - e.x);
    switch (Math.min(n, r, o, s)) {
    case s:
        return "left";
    case o:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function pb(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function hb(e) {
    const {top: t, right: n, bottom: r, left: o} = e;
    return [{
        x: o,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: o,
        y: r
    }]
}
function mb(e, t) {
    const {x: n, y: r} = e;
    let o = !1;
    for (let s = 0, i = t.length - 1; s < t.length; i = s++) {
        const l = t[s].x
          , a = t[s].y
          , u = t[i].x
          , p = t[i].y;
        a > r != p > r && n < (u - l) * (r - a) / (p - a) + l && (o = !o)
    }
    return o
}
function gb(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    vb(t)
}
function vb(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const o = e[r];
        for (; t.length >= 2; ) {
            const s = t[t.length - 1]
              , i = t[t.length - 2];
            if ((s.x - i.x) * (o.y - i.y) >= (s.y - i.y) * (o.x - i.x))
                t.pop();
            else
                break
        }
        t.push(o)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const o = e[r];
        for (; n.length >= 2; ) {
            const s = n[n.length - 1]
              , i = n[n.length - 2];
            if ((s.x - i.x) * (o.y - i.y) >= (s.y - i.y) * (o.x - i.x))
                n.pop();
            else
                break
        }
        n.push(o)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var yb = xg
  , Ng = bg;
const xb = yb
  , wb = b.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => c.jsx(Ng, {
    ref: r,
    sideOffset: t,
    className: mt("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
wb.displayName = Ng.displayName;
var Nl = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , Cl = typeof window > "u" || "Deno"in globalThis;
function kt() {}
function bb(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Sb(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function Eb(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function Sf(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Nb(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Ef(e, t) {
    const {type: n="all", exact: r, fetchStatus: o, predicate: s, queryKey: i, stale: l} = e;
    if (i) {
        if (r) {
            if (t.queryHash !== Iu(i, t.options))
                return !1
        } else if (!ys(t.queryKey, i))
            return !1
    }
    if (n !== "all") {
        const a = t.isActive();
        if (n === "active" && !a || n === "inactive" && a)
            return !1
    }
    return !(typeof l == "boolean" && t.isStale() !== l || o && o !== t.state.fetchStatus || s && !s(t))
}
function Nf(e, t) {
    const {exact: n, status: r, predicate: o, mutationKey: s} = e;
    if (s) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (vs(t.options.mutationKey) !== vs(s))
                return !1
        } else if (!ys(t.options.mutationKey, s))
            return !1
    }
    return !(r && t.state.status !== r || o && !o(t))
}
function Iu(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || vs)(e)
}
function vs(e) {
    return JSON.stringify(e, (t, n) => wc(n) ? Object.keys(n).sort().reduce( (r, o) => (r[o] = n[o],
    r), {}) : n)
}
function ys(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? !Object.keys(t).some(n => !ys(e[n], t[n])) : !1
}
function Cg(e, t) {
    if (e === t)
        return e;
    const n = Cf(e) && Cf(t);
    if (n || wc(e) && wc(t)) {
        const r = n ? e : Object.keys(e)
          , o = r.length
          , s = n ? t : Object.keys(t)
          , i = s.length
          , l = n ? [] : {};
        let a = 0;
        for (let u = 0; u < i; u++) {
            const p = n ? u : s[u];
            (!n && r.includes(p) || n) && e[p] === void 0 && t[p] === void 0 ? (l[p] = void 0,
            a++) : (l[p] = Cg(e[p], t[p]),
            l[p] === e[p] && e[p] !== void 0 && a++)
        }
        return o === i && a === o ? e : l
    }
    return t
}
function Cf(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function wc(e) {
    if (!kf(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!kf(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function kf(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Cb(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function kb(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? Cg(e, t) : t
}
function jb(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function Pb(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var Mu = Symbol();
function kg(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Mu ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var sr, Nn, Qr, Uf, Tb = (Uf = class extends Nl {
    constructor() {
        super();
        te(this, sr);
        te(this, Nn);
        te(this, Qr);
        G(this, Qr, t => {
            if (!Cl && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        P(this, Nn) || this.setEventListener(P(this, Qr))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = P(this, Nn)) == null || t.call(this),
        G(this, Nn, void 0))
    }
    setEventListener(t) {
        var n;
        G(this, Qr, t),
        (n = P(this, Nn)) == null || n.call(this),
        G(this, Nn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        P(this, sr) !== t && (G(this, sr, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof P(this, sr) == "boolean" ? P(this, sr) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
sr = new WeakMap,
Nn = new WeakMap,
Qr = new WeakMap,
Uf), jg = new Tb, Kr, Cn, Yr, Vf, Rb = (Vf = class extends Nl {
    constructor() {
        super();
        te(this, Kr, !0);
        te(this, Cn);
        te(this, Yr);
        G(this, Yr, t => {
            if (!Cl && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        P(this, Cn) || this.setEventListener(P(this, Yr))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = P(this, Cn)) == null || t.call(this),
        G(this, Cn, void 0))
    }
    setEventListener(t) {
        var n;
        G(this, Yr, t),
        (n = P(this, Cn)) == null || n.call(this),
        G(this, Cn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        P(this, Kr) !== t && (G(this, Kr, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return P(this, Kr)
    }
}
,
Kr = new WeakMap,
Cn = new WeakMap,
Yr = new WeakMap,
Vf), Xi = new Rb;
function Ob() {
    let e, t;
    const n = new Promise( (o, s) => {
        e = o,
        t = s
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(o) {
        Object.assign(n, o),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = o => {
        r({
            status: "fulfilled",
            value: o
        }),
        e(o)
    }
    ,
    n.reject = o => {
        r({
            status: "rejected",
            reason: o
        }),
        t(o)
    }
    ,
    n
}
function Ab(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function Pg(e) {
    return (e ?? "online") === "online" ? Xi.isOnline() : !0
}
var Tg = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function pa(e) {
    return e instanceof Tg
}
function Rg(e) {
    let t = !1, n = 0, r = !1, o;
    const s = Ob()
      , i = g => {
        var w;
        r || (d(new Tg(g)),
        (w = e.abort) == null || w.call(e))
    }
      , l = () => {
        t = !0
    }
      , a = () => {
        t = !1
    }
      , u = () => jg.isFocused() && (e.networkMode === "always" || Xi.isOnline()) && e.canRun()
      , p = () => Pg(e.networkMode) && e.canRun()
      , f = g => {
        var w;
        r || (r = !0,
        (w = e.onSuccess) == null || w.call(e, g),
        o == null || o(),
        s.resolve(g))
    }
      , d = g => {
        var w;
        r || (r = !0,
        (w = e.onError) == null || w.call(e, g),
        o == null || o(),
        s.reject(g))
    }
      , x = () => new Promise(g => {
        var w;
        o = h => {
            (r || u()) && g(h)
        }
        ,
        (w = e.onPause) == null || w.call(e)
    }
    ).then( () => {
        var g;
        o = void 0,
        r || (g = e.onContinue) == null || g.call(e)
    }
    )
      , v = () => {
        if (r)
            return;
        let g;
        const w = n === 0 ? e.initialPromise : void 0;
        try {
            g = w ?? e.fn()
        } catch (h) {
            g = Promise.reject(h)
        }
        Promise.resolve(g).then(f).catch(h => {
            var C;
            if (r)
                return;
            const m = e.retry ?? (Cl ? 0 : 3)
              , y = e.retryDelay ?? Ab
              , S = typeof y == "function" ? y(n, h) : y
              , E = m === !0 || typeof m == "number" && n < m || typeof m == "function" && m(n, h);
            if (t || !E) {
                d(h);
                return
            }
            n++,
            (C = e.onFail) == null || C.call(e, n, h),
            Cb(S).then( () => u() ? void 0 : x()).then( () => {
                t ? d(h) : v()
            }
            )
        }
        )
    }
    ;
    return {
        promise: s,
        cancel: i,
        continue: () => (o == null || o(),
        s),
        cancelRetry: l,
        continueRetry: a,
        canStart: p,
        start: () => (p() ? v() : x().then(v),
        s)
    }
}
function Lb() {
    let e = []
      , t = 0
      , n = l => {
        l()
    }
      , r = l => {
        l()
    }
      , o = l => setTimeout(l, 0);
    const s = l => {
        t ? e.push(l) : o( () => {
            n(l)
        }
        )
    }
      , i = () => {
        const l = e;
        e = [],
        l.length && o( () => {
            r( () => {
                l.forEach(a => {
                    n(a)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: l => {
            let a;
            t++;
            try {
                a = l()
            } finally {
                t--,
                t || i()
            }
            return a
        }
        ,
        batchCalls: l => (...a) => {
            s( () => {
                l(...a)
            }
            )
        }
        ,
        schedule: s,
        setNotifyFunction: l => {
            n = l
        }
        ,
        setBatchNotifyFunction: l => {
            r = l
        }
        ,
        setScheduler: l => {
            o = l
        }
    }
}
var We = Lb(), ir, Hf, Og = (Hf = class {
    constructor() {
        te(this, ir)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        Sb(this.gcTime) && G(this, ir, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (Cl ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        P(this, ir) && (clearTimeout(P(this, ir)),
        G(this, ir, void 0))
    }
}
,
ir = new WeakMap,
Hf), Gr, Xr, gt, $e, Ns, lr, jt, tn, Wf, Ib = (Wf = class extends Og {
    constructor(t) {
        super();
        te(this, jt);
        te(this, Gr);
        te(this, Xr);
        te(this, gt);
        te(this, $e);
        te(this, Ns);
        te(this, lr);
        G(this, lr, !1),
        G(this, Ns, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        G(this, gt, t.cache),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        G(this, Gr, _b(this.options)),
        this.state = t.state ?? P(this, Gr),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = P(this, $e)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...P(this, Ns),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && P(this, gt).remove(this)
    }
    setData(t, n) {
        const r = kb(this.state.data, t, this.options);
        return De(this, jt, tn).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        De(this, jt, tn).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, o;
        const n = (r = P(this, $e)) == null ? void 0 : r.promise;
        return (o = P(this, $e)) == null || o.cancel(t),
        n ? n.then(kt).catch(kt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(P(this, Gr))
    }
    isActive() {
        return this.observers.some(t => Nb(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Mu || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStale() {
        return this.state.isInvalidated ? !0 : this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0
    }
    isStaleByTime(t=0) {
        return this.state.isInvalidated || this.state.data === void 0 || !Eb(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = P(this, $e)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = P(this, $e)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        P(this, gt).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (P(this, $e) && (P(this, lr) ? P(this, $e).cancel({
            revert: !0
        }) : P(this, $e).cancelRetry()),
        this.scheduleGc()),
        P(this, gt).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || De(this, jt, tn).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var a, u, p;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (P(this, $e))
                return P(this, $e).continueRetry(),
                P(this, $e).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const f = this.observers.find(d => d.options.queryFn);
            f && this.setOptions(f.options)
        }
        const r = new AbortController
          , o = f => {
            Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (G(this, lr, !0),
                r.signal)
            })
        }
          , s = () => {
            const f = kg(this.options, n)
              , d = {
                queryKey: this.queryKey,
                meta: this.meta
            };
            return o(d),
            G(this, lr, !1),
            this.options.persister ? this.options.persister(f, d, this) : f(d)
        }
          , i = {
            fetchOptions: n,
            options: this.options,
            queryKey: this.queryKey,
            state: this.state,
            fetchFn: s
        };
        o(i),
        (a = this.options.behavior) == null || a.onFetch(i, this),
        G(this, Xr, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((u = i.fetchOptions) == null ? void 0 : u.meta)) && De(this, jt, tn).call(this, {
            type: "fetch",
            meta: (p = i.fetchOptions) == null ? void 0 : p.meta
        });
        const l = f => {
            var d, x, v, g;
            pa(f) && f.silent || De(this, jt, tn).call(this, {
                type: "error",
                error: f
            }),
            pa(f) || ((x = (d = P(this, gt).config).onError) == null || x.call(d, f, this),
            (g = (v = P(this, gt).config).onSettled) == null || g.call(v, this.state.data, f, this)),
            this.scheduleGc()
        }
        ;
        return G(this, $e, Rg({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: i.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: f => {
                var d, x, v, g;
                if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(f)
                } catch (w) {
                    l(w);
                    return
                }
                (x = (d = P(this, gt).config).onSuccess) == null || x.call(d, f, this),
                (g = (v = P(this, gt).config).onSettled) == null || g.call(v, f, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: l,
            onFail: (f, d) => {
                De(this, jt, tn).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: d
                })
            }
            ,
            onPause: () => {
                De(this, jt, tn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                De(this, jt, tn).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: i.options.retry,
            retryDelay: i.options.retryDelay,
            networkMode: i.options.networkMode,
            canRun: () => !0
        })),
        P(this, $e).start()
    }
}
,
Gr = new WeakMap,
Xr = new WeakMap,
gt = new WeakMap,
$e = new WeakMap,
Ns = new WeakMap,
lr = new WeakMap,
jt = new WeakSet,
tn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...Mb(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const o = t.error;
            return pa(o) && o.revert && P(this, Xr) ? {
                ...P(this, Xr),
                fetchStatus: "idle"
            } : {
                ...r,
                error: o,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: o,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    We.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        P(this, gt).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Wf);
function Mb(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Pg(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function _b(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Ut, Qf, Db = (Qf = class extends Nl {
    constructor(t={}) {
        super();
        te(this, Ut);
        this.config = t,
        G(this, Ut, new Map)
    }
    build(t, n, r) {
        const o = n.queryKey
          , s = n.queryHash ?? Iu(o, n);
        let i = this.get(s);
        return i || (i = new Ib({
            cache: this,
            queryKey: o,
            queryHash: s,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(o)
        }),
        this.add(i)),
        i
    }
    add(t) {
        P(this, Ut).has(t.queryHash) || (P(this, Ut).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = P(this, Ut).get(t.queryHash);
        n && (t.destroy(),
        n === t && P(this, Ut).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        We.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return P(this, Ut).get(t)
    }
    getAll() {
        return [...P(this, Ut).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Ef(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => Ef(t, r)) : n
    }
    notify(t) {
        We.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        We.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        We.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
Ut = new WeakMap,
Qf), Vt, Ve, ar, Ht, xn, Kf, Fb = (Kf = class extends Og {
    constructor(t) {
        super();
        te(this, Ht);
        te(this, Vt);
        te(this, Ve);
        te(this, ar);
        this.mutationId = t.mutationId,
        G(this, Ve, t.mutationCache),
        G(this, Vt, []),
        this.state = t.state || zb(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        P(this, Vt).includes(t) || (P(this, Vt).push(t),
        this.clearGcTimeout(),
        P(this, Ve).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        G(this, Vt, P(this, Vt).filter(n => n !== t)),
        this.scheduleGc(),
        P(this, Ve).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        P(this, Vt).length || (this.state.status === "pending" ? this.scheduleGc() : P(this, Ve).remove(this))
    }
    continue() {
        var t;
        return ((t = P(this, ar)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var o, s, i, l, a, u, p, f, d, x, v, g, w, h, m, y, S, E, C, N;
        G(this, ar, Rg({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (j, R) => {
                De(this, Ht, xn).call(this, {
                    type: "failed",
                    failureCount: j,
                    error: R
                })
            }
            ,
            onPause: () => {
                De(this, Ht, xn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                De(this, Ht, xn).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => P(this, Ve).canRun(this)
        }));
        const n = this.state.status === "pending"
          , r = !P(this, ar).canStart();
        try {
            if (!n) {
                De(this, Ht, xn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: r
                }),
                await ((s = (o = P(this, Ve).config).onMutate) == null ? void 0 : s.call(o, t, this));
                const R = await ((l = (i = this.options).onMutate) == null ? void 0 : l.call(i, t));
                R !== this.state.context && De(this, Ht, xn).call(this, {
                    type: "pending",
                    context: R,
                    variables: t,
                    isPaused: r
                })
            }
            const j = await P(this, ar).start();
            return await ((u = (a = P(this, Ve).config).onSuccess) == null ? void 0 : u.call(a, j, t, this.state.context, this)),
            await ((f = (p = this.options).onSuccess) == null ? void 0 : f.call(p, j, t, this.state.context)),
            await ((x = (d = P(this, Ve).config).onSettled) == null ? void 0 : x.call(d, j, null, this.state.variables, this.state.context, this)),
            await ((g = (v = this.options).onSettled) == null ? void 0 : g.call(v, j, null, t, this.state.context)),
            De(this, Ht, xn).call(this, {
                type: "success",
                data: j
            }),
            j
        } catch (j) {
            try {
                throw await ((h = (w = P(this, Ve).config).onError) == null ? void 0 : h.call(w, j, t, this.state.context, this)),
                await ((y = (m = this.options).onError) == null ? void 0 : y.call(m, j, t, this.state.context)),
                await ((E = (S = P(this, Ve).config).onSettled) == null ? void 0 : E.call(S, void 0, j, this.state.variables, this.state.context, this)),
                await ((N = (C = this.options).onSettled) == null ? void 0 : N.call(C, void 0, j, t, this.state.context)),
                j
            } finally {
                De(this, Ht, xn).call(this, {
                    type: "error",
                    error: j
                })
            }
        } finally {
            P(this, Ve).runNext(this)
        }
    }
}
,
Vt = new WeakMap,
Ve = new WeakMap,
ar = new WeakMap,
Ht = new WeakSet,
xn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    We.batch( () => {
        P(this, Vt).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        P(this, Ve).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Kf);
function zb() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var st, Cs, Yf, $b = (Yf = class extends Nl {
    constructor(t={}) {
        super();
        te(this, st);
        te(this, Cs);
        this.config = t,
        G(this, st, new Map),
        G(this, Cs, Date.now())
    }
    build(t, n, r) {
        const o = new Fb({
            mutationCache: this,
            mutationId: ++Ds(this, Cs)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(o),
        o
    }
    add(t) {
        const n = si(t)
          , r = P(this, st).get(n) ?? [];
        r.push(t),
        P(this, st).set(n, r),
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        var r;
        const n = si(t);
        if (P(this, st).has(n)) {
            const o = (r = P(this, st).get(n)) == null ? void 0 : r.filter(s => s !== t);
            o && (o.length === 0 ? P(this, st).delete(n) : P(this, st).set(n, o))
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        var r;
        const n = (r = P(this, st).get(si(t))) == null ? void 0 : r.find(o => o.state.status === "pending");
        return !n || n === t
    }
    runNext(t) {
        var r;
        const n = (r = P(this, st).get(si(t))) == null ? void 0 : r.find(o => o !== t && o.state.isPaused);
        return (n == null ? void 0 : n.continue()) ?? Promise.resolve()
    }
    clear() {
        We.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    getAll() {
        return [...P(this, st).values()].flat()
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Nf(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => Nf(t, n))
    }
    notify(t) {
        We.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return We.batch( () => Promise.all(t.map(n => n.continue().catch(kt))))
    }
}
,
st = new WeakMap,
Cs = new WeakMap,
Yf);
function si(e) {
    var t;
    return ((t = e.options.scope) == null ? void 0 : t.id) ?? String(e.mutationId)
}
function jf(e) {
    return {
        onFetch: (t, n) => {
            var p, f, d, x, v;
            const r = t.options
              , o = (d = (f = (p = t.fetchOptions) == null ? void 0 : p.meta) == null ? void 0 : f.fetchMore) == null ? void 0 : d.direction
              , s = ((x = t.state.data) == null ? void 0 : x.pages) || []
              , i = ((v = t.state.data) == null ? void 0 : v.pageParams) || [];
            let l = {
                pages: [],
                pageParams: []
            }
              , a = 0;
            const u = async () => {
                let g = !1;
                const w = y => {
                    Object.defineProperty(y, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? g = !0 : t.signal.addEventListener("abort", () => {
                            g = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , h = kg(t.options, t.fetchOptions)
                  , m = async (y, S, E) => {
                    if (g)
                        return Promise.reject();
                    if (S == null && y.pages.length)
                        return Promise.resolve(y);
                    const C = {
                        queryKey: t.queryKey,
                        pageParam: S,
                        direction: E ? "backward" : "forward",
                        meta: t.options.meta
                    };
                    w(C);
                    const N = await h(C)
                      , {maxPages: j} = t.options
                      , R = E ? Pb : jb;
                    return {
                        pages: R(y.pages, N, j),
                        pageParams: R(y.pageParams, S, j)
                    }
                }
                ;
                if (o && s.length) {
                    const y = o === "backward"
                      , S = y ? Bb : Pf
                      , E = {
                        pages: s,
                        pageParams: i
                    }
                      , C = S(r, E);
                    l = await m(E, C, y)
                } else {
                    const y = e ?? s.length;
                    do {
                        const S = a === 0 ? i[0] ?? r.initialPageParam : Pf(r, l);
                        if (a > 0 && S == null)
                            break;
                        l = await m(l, S),
                        a++
                    } while (a < y)
                }
                return l
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var g, w;
                return (w = (g = t.options).persister) == null ? void 0 : w.call(g, u, {
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function Pf(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function Bb(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var xe, kn, jn, qr, Jr, Pn, Zr, eo, Gf, Ub = (Gf = class {
    constructor(e={}) {
        te(this, xe);
        te(this, kn);
        te(this, jn);
        te(this, qr);
        te(this, Jr);
        te(this, Pn);
        te(this, Zr);
        te(this, eo);
        G(this, xe, e.queryCache || new Db),
        G(this, kn, e.mutationCache || new $b),
        G(this, jn, e.defaultOptions || {}),
        G(this, qr, new Map),
        G(this, Jr, new Map),
        G(this, Pn, 0)
    }
    mount() {
        Ds(this, Pn)._++,
        P(this, Pn) === 1 && (G(this, Zr, jg.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            P(this, xe).onFocus())
        }
        )),
        G(this, eo, Xi.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            P(this, xe).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        Ds(this, Pn)._--,
        P(this, Pn) === 0 && ((e = P(this, Zr)) == null || e.call(this),
        G(this, Zr, void 0),
        (t = P(this, eo)) == null || t.call(this),
        G(this, eo, void 0))
    }
    isFetching(e) {
        return P(this, xe).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return P(this, kn).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = P(this, xe).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.getQueryData(e.queryKey);
        if (t === void 0)
            return this.fetchQuery(e);
        {
            const n = this.defaultQueryOptions(e)
              , r = P(this, xe).build(this, n);
            return e.revalidateIfStale && r.isStaleByTime(Sf(n.staleTime, r)) && this.prefetchQuery(n),
            Promise.resolve(t)
        }
    }
    getQueriesData(e) {
        return P(this, xe).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , o = P(this, xe).get(r.queryHash)
          , s = o == null ? void 0 : o.state.data
          , i = bb(t, s);
        if (i !== void 0)
            return P(this, xe).build(this, r).setData(i, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return We.batch( () => P(this, xe).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = P(this, xe).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = P(this, xe);
        We.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = P(this, xe)
          , r = {
            type: "active",
            ...e
        };
        return We.batch( () => (n.findAll(e).forEach(o => {
            o.reset()
        }
        ),
        this.refetchQueries(r, t)))
    }
    cancelQueries(e={}, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = We.batch( () => P(this, xe).findAll(e).map(o => o.cancel(n)));
        return Promise.all(r).then(kt).catch(kt)
    }
    invalidateQueries(e={}, t={}) {
        return We.batch( () => {
            if (P(this, xe).findAll(e).forEach(r => {
                r.invalidate()
            }
            ),
            e.refetchType === "none")
                return Promise.resolve();
            const n = {
                ...e,
                type: e.refetchType ?? e.type ?? "active"
            };
            return this.refetchQueries(n, t)
        }
        )
    }
    refetchQueries(e={}, t) {
        const n = {
            ...t,
            cancelRefetch: (t == null ? void 0 : t.cancelRefetch) ?? !0
        }
          , r = We.batch( () => P(this, xe).findAll(e).filter(o => !o.isDisabled()).map(o => {
            let s = o.fetch(void 0, n);
            return n.throwOnError || (s = s.catch(kt)),
            o.state.fetchStatus === "paused" ? Promise.resolve() : s
        }
        ));
        return Promise.all(r).then(kt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = P(this, xe).build(this, t);
        return n.isStaleByTime(Sf(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(kt).catch(kt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = jf(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(kt).catch(kt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = jf(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return Xi.isOnline() ? P(this, kn).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return P(this, xe)
    }
    getMutationCache() {
        return P(this, kn)
    }
    getDefaultOptions() {
        return P(this, jn)
    }
    setDefaultOptions(e) {
        G(this, jn, e)
    }
    setQueryDefaults(e, t) {
        P(this, qr).set(vs(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...P(this, qr).values()];
        let n = {};
        return t.forEach(r => {
            ys(e, r.queryKey) && (n = {
                ...n,
                ...r.defaultOptions
            })
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        P(this, Jr).set(vs(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...P(this, Jr).values()];
        let n = {};
        return t.forEach(r => {
            ys(e, r.mutationKey) && (n = {
                ...n,
                ...r.defaultOptions
            })
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...P(this, jn).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = Iu(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.enabled !== !0 && t.queryFn === Mu && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...P(this, jn).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        P(this, xe).clear(),
        P(this, kn).clear()
    }
}
,
xe = new WeakMap,
kn = new WeakMap,
jn = new WeakMap,
qr = new WeakMap,
Jr = new WeakMap,
Pn = new WeakMap,
Zr = new WeakMap,
eo = new WeakMap,
Gf), Vb = b.createContext(void 0), Hb = ({client: e, children: t}) => (b.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
c.jsx(Vb.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.20.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function xs() {
    return xs = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    xs.apply(this, arguments)
}
var On;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(On || (On = {}));
const Tf = "popstate";
function Wb(e) {
    e === void 0 && (e = {});
    function t(r, o) {
        let {pathname: s, search: i, hash: l} = r.location;
        return bc("", {
            pathname: s,
            search: i,
            hash: l
        }, o.state && o.state.usr || null, o.state && o.state.key || "default")
    }
    function n(r, o) {
        return typeof o == "string" ? o : qi(o)
    }
    return Kb(t, n, null, e)
}
function Ce(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Ag(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function Qb() {
    return Math.random().toString(36).substr(2, 8)
}
function Rf(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function bc(e, t, n, r) {
    return n === void 0 && (n = null),
    xs({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? yo(t) : t, {
        state: n,
        key: t && t.key || r || Qb()
    })
}
function qi(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function yo(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Kb(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: o=document.defaultView, v5Compat: s=!1} = r
      , i = o.history
      , l = On.Pop
      , a = null
      , u = p();
    u == null && (u = 0,
    i.replaceState(xs({}, i.state, {
        idx: u
    }), ""));
    function p() {
        return (i.state || {
            idx: null
        }).idx
    }
    function f() {
        l = On.Pop;
        let w = p()
          , h = w == null ? null : w - u;
        u = w,
        a && a({
            action: l,
            location: g.location,
            delta: h
        })
    }
    function d(w, h) {
        l = On.Push;
        let m = bc(g.location, w, h);
        u = p() + 1;
        let y = Rf(m, u)
          , S = g.createHref(m);
        try {
            i.pushState(y, "", S)
        } catch (E) {
            if (E instanceof DOMException && E.name === "DataCloneError")
                throw E;
            o.location.assign(S)
        }
        s && a && a({
            action: l,
            location: g.location,
            delta: 1
        })
    }
    function x(w, h) {
        l = On.Replace;
        let m = bc(g.location, w, h);
        u = p();
        let y = Rf(m, u)
          , S = g.createHref(m);
        i.replaceState(y, "", S),
        s && a && a({
            action: l,
            location: g.location,
            delta: 0
        })
    }
    function v(w) {
        let h = o.location.origin !== "null" ? o.location.origin : o.location.href
          , m = typeof w == "string" ? w : qi(w);
        return m = m.replace(/ $/, "%20"),
        Ce(h, "No window.location.(origin|href) available to create URL for href: " + m),
        new URL(m,h)
    }
    let g = {
        get action() {
            return l
        },
        get location() {
            return e(o, i)
        },
        listen(w) {
            if (a)
                throw new Error("A history only accepts one active listener");
            return o.addEventListener(Tf, f),
            a = w,
            () => {
                o.removeEventListener(Tf, f),
                a = null
            }
        },
        createHref(w) {
            return t(o, w)
        },
        createURL: v,
        encodeLocation(w) {
            let h = v(w);
            return {
                pathname: h.pathname,
                search: h.search,
                hash: h.hash
            }
        },
        push: d,
        replace: x,
        go(w) {
            return i.go(w)
        }
    };
    return g
}
var Of;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(Of || (Of = {}));
function Yb(e, t, n) {
    return n === void 0 && (n = "/"),
    Gb(e, t, n, !1)
}
function Gb(e, t, n, r) {
    let o = typeof t == "string" ? yo(t) : t
      , s = _u(o.pathname || "/", n);
    if (s == null)
        return null;
    let i = Lg(e);
    Xb(i);
    let l = null;
    for (let a = 0; l == null && a < i.length; ++a) {
        let u = lS(s);
        l = sS(i[a], u, r)
    }
    return l
}
function Lg(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let o = (s, i, l) => {
        let a = {
            relativePath: l === void 0 ? s.path || "" : l,
            caseSensitive: s.caseSensitive === !0,
            childrenIndex: i,
            route: s
        };
        a.relativePath.startsWith("/") && (Ce(a.relativePath.startsWith(r), 'Absolute route path "' + a.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        a.relativePath = a.relativePath.slice(r.length));
        let u = $n([r, a.relativePath])
          , p = n.concat(a);
        s.children && s.children.length > 0 && (Ce(s.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Lg(s.children, t, p, u)),
        !(s.path == null && !s.index) && t.push({
            path: u,
            score: rS(u, s.index),
            routesMeta: p
        })
    }
    ;
    return e.forEach( (s, i) => {
        var l;
        if (s.path === "" || !((l = s.path) != null && l.includes("?")))
            o(s, i);
        else
            for (let a of Ig(s.path))
                o(s, i, a)
    }
    ),
    t
}
function Ig(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , o = n.endsWith("?")
      , s = n.replace(/\?$/, "");
    if (r.length === 0)
        return o ? [s, ""] : [s];
    let i = Ig(r.join("/"))
      , l = [];
    return l.push(...i.map(a => a === "" ? s : [s, a].join("/"))),
    o && l.push(...i),
    l.map(a => e.startsWith("/") && a === "" ? "/" : a)
}
function Xb(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : oS(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const qb = /^:[\w-]+$/
  , Jb = 3
  , Zb = 2
  , eS = 1
  , tS = 10
  , nS = -2
  , Af = e => e === "*";
function rS(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(Af) && (r += nS),
    t && (r += Zb),
    n.filter(o => !Af(o)).reduce( (o, s) => o + (qb.test(s) ? Jb : s === "" ? eS : tS), r)
}
function oS(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, o) => r === t[o]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function sS(e, t, n) {
    let {routesMeta: r} = e
      , o = {}
      , s = "/"
      , i = [];
    for (let l = 0; l < r.length; ++l) {
        let a = r[l]
          , u = l === r.length - 1
          , p = s === "/" ? t : t.slice(s.length) || "/"
          , f = Lf({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: u
        }, p)
          , d = a.route;
        if (!f && u && n && !r[r.length - 1].route.index && (f = Lf({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: !1
        }, p)),
        !f)
            return null;
        Object.assign(o, f.params),
        i.push({
            params: o,
            pathname: $n([s, f.pathname]),
            pathnameBase: dS($n([s, f.pathnameBase])),
            route: d
        }),
        f.pathnameBase !== "/" && (s = $n([s, f.pathnameBase]))
    }
    return i
}
function Lf(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = iS(e.path, e.caseSensitive, e.end)
      , o = t.match(n);
    if (!o)
        return null;
    let s = o[0]
      , i = s.replace(/(.)\/+$/, "$1")
      , l = o.slice(1);
    return {
        params: r.reduce( (u, p, f) => {
            let {paramName: d, isOptional: x} = p;
            if (d === "*") {
                let g = l[f] || "";
                i = s.slice(0, s.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const v = l[f];
            return x && !v ? u[d] = void 0 : u[d] = (v || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: s,
        pathnameBase: i,
        pattern: e
    }
}
function iS(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Ag(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , o = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (i, l, a) => (r.push({
        paramName: l,
        isOptional: a != null
    }),
    a ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? o += "\\/*$" : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o,t ? void 0 : "i"), r]
}
function lS(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Ag(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function _u(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
function aS(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: o=""} = typeof e == "string" ? yo(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : cS(n, t) : t,
        search: fS(r),
        hash: pS(o)
    }
}
function cS(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(o => {
        o === ".." ? n.length > 1 && n.pop() : o !== "." && n.push(o)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function ha(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function uS(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function Mg(e, t) {
    let n = uS(e);
    return t ? n.map( (r, o) => o === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}
function _g(e, t, n, r) {
    r === void 0 && (r = !1);
    let o;
    typeof e == "string" ? o = yo(e) : (o = xs({}, e),
    Ce(!o.pathname || !o.pathname.includes("?"), ha("?", "pathname", "search", o)),
    Ce(!o.pathname || !o.pathname.includes("#"), ha("#", "pathname", "hash", o)),
    Ce(!o.search || !o.search.includes("#"), ha("#", "search", "hash", o)));
    let s = e === "" || o.pathname === "", i = s ? "/" : o.pathname, l;
    if (i == null)
        l = n;
    else {
        let f = t.length - 1;
        if (!r && i.startsWith("..")) {
            let d = i.split("/");
            for (; d[0] === ".."; )
                d.shift(),
                f -= 1;
            o.pathname = d.join("/")
        }
        l = f >= 0 ? t[f] : "/"
    }
    let a = aS(o, l)
      , u = i && i !== "/" && i.endsWith("/")
      , p = (s || i === ".") && n.endsWith("/");
    return !a.pathname.endsWith("/") && (u || p) && (a.pathname += "/"),
    a
}
const $n = e => e.join("/").replace(/\/\/+/g, "/")
  , dS = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , fS = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , pS = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function hS(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const Dg = ["post", "put", "patch", "delete"];
new Set(Dg);
const mS = ["get", ...Dg];
new Set(mS);
/**
 * React Router v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function ws() {
    return ws = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    ws.apply(this, arguments)
}
const Du = b.createContext(null)
  , gS = b.createContext(null)
  , br = b.createContext(null)
  , kl = b.createContext(null)
  , Xn = b.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Fg = b.createContext(null);
function vS(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    Ls() || Ce(!1);
    let {basename: r, navigator: o} = b.useContext(br)
      , {hash: s, pathname: i, search: l} = $g(e, {
        relative: n
    })
      , a = i;
    return r !== "/" && (a = i === "/" ? r : $n([r, i])),
    o.createHref({
        pathname: a,
        search: l,
        hash: s
    })
}
function Ls() {
    return b.useContext(kl) != null
}
function xo() {
    return Ls() || Ce(!1),
    b.useContext(kl).location
}
function zg(e) {
    b.useContext(br).static || b.useLayoutEffect(e)
}
function jl() {
    let {isDataRoute: e} = b.useContext(Xn);
    return e ? OS() : yS()
}
function yS() {
    Ls() || Ce(!1);
    let e = b.useContext(Du)
      , {basename: t, future: n, navigator: r} = b.useContext(br)
      , {matches: o} = b.useContext(Xn)
      , {pathname: s} = xo()
      , i = JSON.stringify(Mg(o, n.v7_relativeSplatPath))
      , l = b.useRef(!1);
    return zg( () => {
        l.current = !0
    }
    ),
    b.useCallback(function(u, p) {
        if (p === void 0 && (p = {}),
        !l.current)
            return;
        if (typeof u == "number") {
            r.go(u);
            return
        }
        let f = _g(u, JSON.parse(i), s, p.relative === "path");
        e == null && t !== "/" && (f.pathname = f.pathname === "/" ? t : $n([t, f.pathname])),
        (p.replace ? r.replace : r.push)(f, p.state, p)
    }, [t, r, i, s, e])
}
function xS() {
    let {matches: e} = b.useContext(Xn)
      , t = e[e.length - 1];
    return t ? t.params : {}
}
function $g(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = b.useContext(br)
      , {matches: o} = b.useContext(Xn)
      , {pathname: s} = xo()
      , i = JSON.stringify(Mg(o, r.v7_relativeSplatPath));
    return b.useMemo( () => _g(e, JSON.parse(i), s, n === "path"), [e, i, s, n])
}
function wS(e, t) {
    return bS(e, t)
}
function bS(e, t, n, r) {
    Ls() || Ce(!1);
    let {navigator: o} = b.useContext(br)
      , {matches: s} = b.useContext(Xn)
      , i = s[s.length - 1]
      , l = i ? i.params : {};
    i && i.pathname;
    let a = i ? i.pathnameBase : "/";
    i && i.route;
    let u = xo(), p;
    if (t) {
        var f;
        let w = typeof t == "string" ? yo(t) : t;
        a === "/" || (f = w.pathname) != null && f.startsWith(a) || Ce(!1),
        p = w
    } else
        p = u;
    let d = p.pathname || "/"
      , x = d;
    if (a !== "/") {
        let w = a.replace(/^\//, "").split("/");
        x = "/" + d.replace(/^\//, "").split("/").slice(w.length).join("/")
    }
    let v = Yb(e, {
        pathname: x
    })
      , g = kS(v && v.map(w => Object.assign({}, w, {
        params: Object.assign({}, l, w.params),
        pathname: $n([a, o.encodeLocation ? o.encodeLocation(w.pathname).pathname : w.pathname]),
        pathnameBase: w.pathnameBase === "/" ? a : $n([a, o.encodeLocation ? o.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
    })), s, n, r);
    return t && g ? b.createElement(kl.Provider, {
        value: {
            location: ws({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, p),
            navigationType: On.Pop
        }
    }, g) : g
}
function SS() {
    let e = RS()
      , t = hS(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , o = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return b.createElement(b.Fragment, null, b.createElement("h2", null, "Unexpected Application Error!"), b.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? b.createElement("pre", {
        style: o
    }, n) : null, null)
}
const ES = b.createElement(SS, null);
class NS extends b.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? b.createElement(Xn.Provider, {
            value: this.props.routeContext
        }, b.createElement(Fg.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function CS(e) {
    let {routeContext: t, match: n, children: r} = e
      , o = b.useContext(Du);
    return o && o.static && o.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    b.createElement(Xn.Provider, {
        value: t
    }, r)
}
function kS(e, t, n, r) {
    var o;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var s;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((s = r) != null && s.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let i = e
      , l = (o = n) == null ? void 0 : o.errors;
    if (l != null) {
        let p = i.findIndex(f => f.route.id && (l == null ? void 0 : l[f.route.id]) !== void 0);
        p >= 0 || Ce(!1),
        i = i.slice(0, Math.min(i.length, p + 1))
    }
    let a = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let p = 0; p < i.length; p++) {
            let f = i[p];
            if ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = p),
            f.route.id) {
                let {loaderData: d, errors: x} = n
                  , v = f.route.loader && d[f.route.id] === void 0 && (!x || x[f.route.id] === void 0);
                if (f.route.lazy || v) {
                    a = !0,
                    u >= 0 ? i = i.slice(0, u + 1) : i = [i[0]];
                    break
                }
            }
        }
    return i.reduceRight( (p, f, d) => {
        let x, v = !1, g = null, w = null;
        n && (x = l && f.route.id ? l[f.route.id] : void 0,
        g = f.route.errorElement || ES,
        a && (u < 0 && d === 0 ? (v = !0,
        w = null) : u === d && (v = !0,
        w = f.route.hydrateFallbackElement || null)));
        let h = t.concat(i.slice(0, d + 1))
          , m = () => {
            let y;
            return x ? y = g : v ? y = w : f.route.Component ? y = b.createElement(f.route.Component, null) : f.route.element ? y = f.route.element : y = p,
            b.createElement(CS, {
                match: f,
                routeContext: {
                    outlet: p,
                    matches: h,
                    isDataRoute: n != null
                },
                children: y
            })
        }
        ;
        return n && (f.route.ErrorBoundary || f.route.errorElement || d === 0) ? b.createElement(NS, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: x,
            children: m(),
            routeContext: {
                outlet: null,
                matches: h,
                isDataRoute: !0
            }
        }) : m()
    }
    , null)
}
var Bg = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e
}(Bg || {})
  , Ji = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(Ji || {});
function jS(e) {
    let t = b.useContext(Du);
    return t || Ce(!1),
    t
}
function PS(e) {
    let t = b.useContext(gS);
    return t || Ce(!1),
    t
}
function TS(e) {
    let t = b.useContext(Xn);
    return t || Ce(!1),
    t
}
function Ug(e) {
    let t = TS()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || Ce(!1),
    n.route.id
}
function RS() {
    var e;
    let t = b.useContext(Fg)
      , n = PS(Ji.UseRouteError)
      , r = Ug(Ji.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function OS() {
    let {router: e} = jS(Bg.UseNavigateStable)
      , t = Ug(Ji.UseNavigateStable)
      , n = b.useRef(!1);
    return zg( () => {
        n.current = !0
    }
    ),
    b.useCallback(function(o, s) {
        s === void 0 && (s = {}),
        n.current && (typeof o == "number" ? e.navigate(o) : e.navigate(o, ws({
            fromRouteId: t
        }, s)))
    }, [e, t])
}
function $t(e) {
    Ce(!1)
}
function AS(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: o=On.Pop, navigator: s, static: i=!1, future: l} = e;
    Ls() && Ce(!1);
    let a = t.replace(/^\/*/, "/")
      , u = b.useMemo( () => ({
        basename: a,
        navigator: s,
        static: i,
        future: ws({
            v7_relativeSplatPath: !1
        }, l)
    }), [a, l, s, i]);
    typeof r == "string" && (r = yo(r));
    let {pathname: p="/", search: f="", hash: d="", state: x=null, key: v="default"} = r
      , g = b.useMemo( () => {
        let w = _u(p, a);
        return w == null ? null : {
            location: {
                pathname: w,
                search: f,
                hash: d,
                state: x,
                key: v
            },
            navigationType: o
        }
    }
    , [a, p, f, d, x, v, o]);
    return g == null ? null : b.createElement(br.Provider, {
        value: u
    }, b.createElement(kl.Provider, {
        children: n,
        value: g
    }))
}
function LS(e) {
    let {children: t, location: n} = e;
    return wS(Sc(t), n)
}
new Promise( () => {}
);
function Sc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return b.Children.forEach(e, (r, o) => {
        if (!b.isValidElement(r))
            return;
        let s = [...t, o];
        if (r.type === b.Fragment) {
            n.push.apply(n, Sc(r.props.children, s));
            return
        }
        r.type !== $t && Ce(!1),
        !r.props.index || !r.props.children || Ce(!1);
        let i = {
            id: r.props.id || s.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (i.children = Sc(r.props.children, s)),
        n.push(i)
    }
    ),
    n
}
/**
 * React Router DOM v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ec() {
    return Ec = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ec.apply(this, arguments)
}
function IS(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), o, s;
    for (s = 0; s < r.length; s++)
        o = r[s],
        !(t.indexOf(o) >= 0) && (n[o] = e[o]);
    return n
}
function MS(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function _S(e, t) {
    return e.button === 0 && (!t || t === "_self") && !MS(e)
}
const DS = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"]
  , FS = "6";
try {
    window.__reactRouterVersion = FS
} catch {}
const zS = "startTransition"
  , If = vv[zS];
function $S(e) {
    let {basename: t, children: n, future: r, window: o} = e
      , s = b.useRef();
    s.current == null && (s.current = Wb({
        window: o,
        v5Compat: !0
    }));
    let i = s.current
      , [l,a] = b.useState({
        action: i.action,
        location: i.location
    })
      , {v7_startTransition: u} = r || {}
      , p = b.useCallback(f => {
        u && If ? If( () => a(f)) : a(f)
    }
    , [a, u]);
    return b.useLayoutEffect( () => i.listen(p), [i, p]),
    b.createElement(AS, {
        basename: t,
        children: n,
        location: l.location,
        navigationType: l.action,
        navigator: i,
        future: r
    })
}
const BS = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , US = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Pl = b.forwardRef(function(t, n) {
    let {onClick: r, relative: o, reloadDocument: s, replace: i, state: l, target: a, to: u, preventScrollReset: p, viewTransition: f} = t, d = IS(t, DS), {basename: x} = b.useContext(br), v, g = !1;
    if (typeof u == "string" && US.test(u) && (v = u,
    BS))
        try {
            let y = new URL(window.location.href)
              , S = u.startsWith("//") ? new URL(y.protocol + u) : new URL(u)
              , E = _u(S.pathname, x);
            S.origin === y.origin && E != null ? u = E + S.search + S.hash : g = !0
        } catch {}
    let w = vS(u, {
        relative: o
    })
      , h = VS(u, {
        replace: i,
        state: l,
        target: a,
        preventScrollReset: p,
        relative: o,
        viewTransition: f
    });
    function m(y) {
        r && r(y),
        y.defaultPrevented || h(y)
    }
    return b.createElement("a", Ec({}, d, {
        href: v || w,
        onClick: g || s ? r : m,
        ref: n,
        target: a
    }))
});
var Mf;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(Mf || (Mf = {}));
var _f;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(_f || (_f = {}));
function VS(e, t) {
    let {target: n, replace: r, state: o, preventScrollReset: s, relative: i, viewTransition: l} = t === void 0 ? {} : t
      , a = jl()
      , u = xo()
      , p = $g(e, {
        relative: i
    });
    return b.useCallback(f => {
        if (_S(f, n)) {
            f.preventDefault();
            let d = r !== void 0 ? r : qi(u) === qi(p);
            a(e, {
                replace: d,
                state: o,
                preventScrollReset: s,
                relative: i,
                viewTransition: l
            })
        }
    }
    , [u, a, p, r, o, n, e, s, i, l])
}
const HS = () => {
    const [e,t] = b.useState(!1)
      , [n,r] = b.useState(!1)
      , [o,s] = b.useState({
        x: 0,
        y: 0
    })
      , i = b.useRef(null)
      , l = jl();
    b.useEffect( () => {
        sessionStorage.getItem("hasVisitedSite") && l("/landing", {
            replace: !0
        })
    }
    , [l]),
    b.useEffect( () => {
        const u = p => {
            if (!e && !n) {
                const {clientX: f, clientY: d} = p
                  , x = window.innerWidth
                  , v = window.innerHeight
                  , g = (f / x - .5) * .7
                  , w = (d / v - .5) * .7;
                s({
                    x: g,
                    y: w
                })
            }
        }
        ;
        return window.addEventListener("mousemove", u),
        () => window.removeEventListener("mousemove", u)
    }
    , [e, n]),
    b.useEffect( () => {
        if (!e) {
            const u = setTimeout( () => {
                t(!0),
                r(!0),
                sessionStorage.setItem("hasVisitedSite", "true"),
                setTimeout( () => {
                    l("/landing")
                }
                , 2e3)
            }
            , 6e3);
            return () => clearTimeout(u)
        }
    }
    , [e, l]);
    const a = () => {
        t(!0),
        r(!0),
        sessionStorage.setItem("hasVisitedSite", "true"),
        setTimeout( () => {
            l("/landing")
        }
        , 1e3)
    }
    ;
    return n ? c.jsx("div", {
        className: "fixed inset-0 bg-black flex items-center justify-center overflow-hidden",
        children: c.jsxs("div", {
            className: "text-center animate-fade-in",
            children: [c.jsx("p", {
                className: "text-white text-4xl md:text-6xl lg:text-7xl font-bold",
                children: "Eye officially caught."
            }), c.jsx("p", {
                className: "text-white text-2xl md:text-3xl lg:text-4xl font-normal mt-2",
                children: "Let's begin."
            })]
        })
    }) : e ? null : c.jsx("div", {
        className: "fixed inset-0 bg-black flex items-center justify-center overflow-hidden",
        children: c.jsxs("div", {
            className: "relative w-48 h-48 cursor-pointer transition-transform duration-300 hover:scale-105",
            onClick: a,
            ref: i,
            children: [c.jsx("div", {
                className: "absolute w-full h-full rounded-full bg-white border-4 border-black"
            }), c.jsx("div", {
                className: "absolute w-24 h-24 rounded-full bg-black",
                style: {
                    top: "50%",
                    left: "50%",
                    transform: `translate(-50%, -50%) translate(${o.x * 60}px, ${o.y * 60}px)`
                },
                children: c.jsx("div", {
                    className: "absolute w-8 h-8 rounded-full bg-white opacity-70 top-2 left-2"
                })
            })]
        })
    })
}
  , Sr = () => {
    const e = xo()
      , [t,n] = b.useState(!1);
    return c.jsxs("nav", {
        className: "w-full bg-white text-black px-6 py-4 md:py-6 fixed top-0 left-0 z-50 border-b border-black",
        children: [c.jsxs("div", {
            className: "flex justify-between items-center max-w-7xl mx-auto",
            children: [c.jsx(Pl, {
                to: "/",
                className: "text-xs md:text-sm font-bold",
                children: "I'm Katy Hartley, Solo Creative, lover of big ideas."
            }), c.jsx("button", {
                className: "md:hidden text-black border border-black px-3 py-1 text-xs",
                onClick: () => n(!t),
                children: t ? "CLOSE" : "MENU"
            }), c.jsxs("div", {
                className: "hidden md:flex space-x-6 text-xs items-center",
                children: [c.jsx(Cr, {
                    to: "/",
                    isActive: e.pathname === "/",
                    children: "PORTFOLIO"
                }), c.jsx(Cr, {
                    to: "/about",
                    isActive: e.pathname === "/about",
                    children: "ABOUT ME"
                }), c.jsx(Cr, {
                    to: "/awards",
                    isActive: e.pathname === "/awards",
                    children: "AWARDS"
                }), c.jsx("a", {
                    href: "http://linkedin.com/in/katy-hartley-5a5a2b180",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "hover:opacity-70 transition-opacity",
                    children: c.jsx(Wi, {
                        size: 16,
                        strokeWidth: 1.5
                    })
                })]
            })]
        }), t && c.jsx("div", {
            className: "md:hidden fixed left-0 w-full bg-white border-b border-black",
            children: c.jsxs("div", {
                className: "flex flex-col space-y-4 p-4",
                children: [c.jsx(Cr, {
                    to: "/",
                    isActive: e.pathname === "/",
                    onClick: () => n(!1),
                    children: "PORTFOLIO"
                }), c.jsx(Cr, {
                    to: "/about",
                    isActive: e.pathname === "/about",
                    onClick: () => n(!1),
                    children: "ABOUT ME"
                }), c.jsx(Cr, {
                    to: "/awards",
                    isActive: e.pathname === "/awards",
                    onClick: () => n(!1),
                    children: "AWARDS"
                }), c.jsxs("a", {
                    href: "http://linkedin.com/in/katy-hartley-5a5a2b180",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center space-x-2 text-xs",
                    onClick: () => n(!1),
                    children: [c.jsx(Wi, {
                        size: 16,
                        strokeWidth: 1.5
                    }), c.jsx("span", {
                        children: "LINKEDIN"
                    })]
                })]
            })
        })]
    })
}
  , Cr = ({to: e, isActive: t, children: n, onClick: r}) => c.jsx(Pl, {
    to: e,
    onClick: r,
    className: `hover:text-black transition-colors text-xs ${t ? "text-black font-bold border-b-2 border-black" : "text-gray-600"}`,
    children: n
})
  , WS = ({project: e}) => c.jsx(Pl, {
    to: `/portfolio/${e.id}`,
    className: "group block w-full relative transition-transform hover:scale-105 duration-300",
    children: c.jsxs("div", {
        className: "aspect-square overflow-hidden relative",
        children: [c.jsx("img", {
            src: e.coverImage,
            alt: e.title,
            className: "w-full h-full object-cover"
        }), c.jsx("div", {
            className: "absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center",
            children: c.jsx("div", {
                className: "text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                children: c.jsx("h3", {
                    className: "text-white font-bold text-lg",
                    children: e.title
                })
            })
        })]
    })
})
  , Vg = ({projects: e}) => c.jsx("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mx-auto max-w-7xl pb-8",
    children: e.map(t => c.jsx("div", {
        className: "w-full",
        children: c.jsx(WS, {
            project: t
        })
    }, t.id))
})
  , Fu = [{
    id: "project-6",
    title: "INSTANT HITS",
    description: "Collection of creative concepts",
    coverImage: "/lovable-uploads/282f9901-3267-424d-a517-f4777762a0a6.png",
    detailImage: "/lovable-uploads/0ec9bdbb-375f-4b50-8e6e-b9f13398d925.png",
    category: "Mixed Media",
    fullDescription: "A diverse collection of creative concepts and ideas spanning multiple styles and mediums.",
    additionalImages: ["/lovable-uploads/0ec9bdbb-375f-4b50-8e6e-b9f13398d925.png", "/lovable-uploads/f081a3c3-63c6-4e0c-a8fa-dc4cbe1dd6de.png", "/lovable-uploads/6e6e0d69-5678-4d39-b61f-01d16bc4fbb8.png", "/lovable-uploads/e302c34b-7ab5-4e64-971f-d0f61d781687.png", "/lovable-uploads/6ef6f58f-eb17-4337-98ef-481dc2f8cc4e.png", "/lovable-uploads/ef3a0e02-b71b-4ebe-8d82-d12f2f22c7dc.png"]
}, {
    id: "project-1",
    title: "LAWN OF THE DEAD",
    description: "Creative campaign for Flymo lawnmowers",
    coverImage: "/lovable-uploads/50c4c3ce-5de0-4bf6-bb6e-21e4b63fcbd0.png",
    detailImage: "/lovable-uploads/d6c05896-7e0d-4f8b-859a-daeb5a738aba.png",
    category: "Advertising",
    fullDescription: "A creative campaign for Flymo lawnmowers featuring a unique zombie-themed concept that highlights the ease of use and reliability of their products.",
    additionalImages: ["/lovable-uploads/a8737b08-f694-4f87-9584-7d56a43b711d.png", "/lovable-uploads/079c6356-ec1d-438b-aa27-7c3e6dbd1bef.png"]
}, {
    id: "project-2",
    title: "LOVE YOUR BED",
    description: "Typography campaign for Dreams mattresses",
    coverImage: "/lovable-uploads/680a67fa-4f5b-41dd-a929-ca0fbff5feaa.png",
    detailImage: "/lovable-uploads/680a67fa-4f5b-41dd-a929-ca0fbff5feaa.png",
    category: "Advertising",
    fullDescription: "An emotional campaign for Dreams mattresses that frames mattress replacement as ending a relationship that's no longer working, encouraging customers to find new love with a perfect mattress.",
    additionalImages: ["/lovable-uploads/904057e0-6372-4146-9368-e7d29b32b4d9.png", "/lovable-uploads/61e7bcc1-d4c5-4387-8beb-ff5cc6e04396.png", "/lovable-uploads/0b921513-9767-46e0-9c0c-a89d0ed1929b.png", "/lovable-uploads/f61d93d6-beeb-4985-96ea-a2c5c839a803.png", "/lovable-uploads/ffafd9e0-2b45-4e73-8ae8-b9ced932c48f.png", "/lovable-uploads/33adf95e-d348-4406-981a-1000d6f25135.png", "/lovable-uploads/680a67fa-4f5b-41dd-a929-ca0fbff5feaa.png", "/lovable-uploads/2ae3df49-55f4-4b6d-b127-abfbb93f7ed6.png"]
}, {
    id: "project-3",
    title: "VOICES UNHEARD",
    description: "Typography design for Monotype",
    coverImage: "/lovable-uploads/40bdef87-b901-47a4-8724-8c5926630d27.png",
    detailImage: "/lovable-uploads/40bdef87-b901-47a4-8724-8c5926630d27.png",
    category: "Typography",
    fullDescription: "A typography series for Monotype celebrating underrepresented languages and scripts, bringing visibility to voices that aren't commonly heard in design.",
    additionalImages: ["/lovable-uploads/40bdef87-b901-47a4-8724-8c5926630d27.png"]
}, {
    id: "project-4",
    title: "CHEW ON THIS",
    description: "Social campaign for Wrigley's Extra gum",
    coverImage: "/lovable-uploads/23b2d8d4-72ab-48e1-aa5d-9a86526faa9b.png",
    detailImage: "/lovable-uploads/23b2d8d4-72ab-48e1-aa5d-9a86526faa9b.png",
    category: "Social Media",
    fullDescription: "A bold social media campaign for Wrigley's Extra gum that reveals the microscopic reality of what happens in your mouth without proper care, positioning Extra gum as a practical part of daily oral hygiene.",
    additionalImages: ["/lovable-uploads/23b2d8d4-72ab-48e1-aa5d-9a86526faa9b.png"]
}, {
    id: "project-5",
    title: "TURN THE PAGE",
    description: "Campaign for Bookmark Reading Charity",
    coverImage: "/lovable-uploads/0e52d7dd-4091-4fc8-9d34-91e66851b386.png",
    detailImage: "/lovable-uploads/0e52d7dd-4091-4fc8-9d34-91e66851b386.png",
    category: "Print",
    fullDescription: "A print and digital campaign for Bookmark Reading Charity visualizing books as portals to extraordinary worlds, designed to reignite children's interest in reading through immersive illustrations.",
    additionalImages: ["/lovable-uploads/0e52d7dd-4091-4fc8-9d34-91e66851b386.png"]
}]
  , QS = e => Fu.find(t => t.id === e)
  , KS = () => {
    const e = b.useRef(null);
    return b.useEffect( () => {
        const t = new IntersectionObserver(r => {
            r.forEach(o => {
                o.isIntersecting && (o.target.classList.add("animate-fadeInUp"),
                o.target.classList.remove("opacity-0", "translate-y-10"))
            }
            )
        }
        ,{
            threshold: .1,
            rootMargin: "0px 0px -100px 0px"
        })
          , n = document.querySelectorAll(".animate-on-scroll");
        return n.forEach(r => {
            r.classList.add("opacity-0", "translate-y-10"),
            t.observe(r)
        }
        ),
        () => {
            n.forEach(r => t.unobserve(r))
        }
    }
    , []),
    c.jsxs("div", {
        className: "min-h-screen bg-white text-black",
        children: [c.jsx(Sr, {}), c.jsxs("div", {
            className: "relative h-screen w-full flex items-center justify-center overflow-hidden",
            children: [c.jsx("div", {
                className: "absolute inset-0 z-0",
                children: c.jsx("img", {
                    src: "/lovable-uploads/fdd2378d-6c00-4f82-88ac-6fd49d90100f.png",
                    alt: "Background texture",
                    className: "w-full h-full object-cover"
                })
            }), c.jsxs("h1", {
                className: "relative z-10 text-[15vw] md:text-[20vw] font-black leading-none tracking-tighter text-center animate-on-scroll",
                style: {
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: "900",
                    transform: "scaleY(1.2)",
                    letterSpacing: "-0.05em"
                },
                children: ["KATY", c.jsx("br", {}), "HARTLEY"]
            }), c.jsxs("div", {
                className: "absolute bottom-8 w-full flex flex-col items-center justify-center z-0 animate-on-scroll",
                children: [c.jsx("p", {
                    className: "text-lg mb-4 text-black font-medium",
                    children: "scroll to see my work"
                }), c.jsx(jx, {
                    className: "w-6 h-6 text-black animate-bounce"
                })]
            })]
        }), c.jsx("main", {
            ref: e,
            className: "px-3 py-16 bg-white",
            children: c.jsxs("div", {
                className: "max-w-full mx-auto py-0",
                children: [c.jsx("h2", {
                    className: "text-6xl font-bold text-black text-center mb-12 md:mb-16 animate-on-scroll",
                    children: "PORTFOLIO"
                }), c.jsx("div", {
                    className: "animate-on-scroll",
                    children: c.jsx(Vg, {
                        projects: Fu
                    })
                })]
            })
        }), c.jsx("footer", {
            className: "px-6 bg-white text-black border-t border-black py-[23px]",
            children: c.jsxs("div", {
                className: "max-w-7xl mx-auto flex flex-col md:flex-row justify-between animate-on-scroll",
                children: [c.jsx("div", {
                    children: c.jsx("p", {
                        className: "mt-2",
                        children: "I'd love to hear your thoughts!"
                    })
                }), c.jsx("div", {
                    className: "mt-6 md:mt-0",
                    children: c.jsxs("p", {
                        className: "text-sm",
                        children: ["© ", new Date().getFullYear(), " All rights reserved"]
                    })
                })]
            })
        }), c.jsx("style", {
            children: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .translate-y-10 {
          transform: translateY(20px);
        }
        
        .opacity-0 {
          opacity: 0;
        }
        
        .transition-opacity-transform {
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
      `
        })]
    })
}
  , YS = () => c.jsxs("div", {
    className: "min-h-screen bg-white text-black",
    children: [c.jsx(Sr, {}), c.jsx("main", {
        className: "pt-24 px-6 pb-24",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto",
            children: [c.jsx("header", {
                className: "my-8 md:my-12"
            }), c.jsx("div", {
                className: "mb-16",
                children: c.jsxs("div", {
                    className: "mx-auto max-w-4xl flex flex-col md:flex-row gap-10 items-start",
                    children: [c.jsx("div", {
                        className: "w-56 h-56 rounded-full overflow-hidden border-4 border-black flex-shrink-0 mx-auto md:mx-0",
                        children: c.jsx("img", {
                            alt: "Katy Hartley",
                            className: "w-full h-full object-cover",
                            src: "/lovable-uploads/5318324b-19ec-4a84-951f-0a70a0bbda61.jpg"
                        })
                    }), c.jsxs("div", {
                        className: "prose max-w-none",
                        children: [c.jsx("h2", {
                            className: "font-bold mb-6 text-4xl",
                            children: "Hello!"
                        }), c.jsx("p", {
                            className: "text-lg mb-6",
                            children: "I am an aspiring art director from the North who loves bold ideas rooted in real human truths. ​I'm into work that makes people feel something. A laugh, a lump in the throat, or just a weird little moment that sticks. I particularly love disruptive work. Creating has always been my way of expressing what I care about and has led me to pursue a career where I could do just that. "
                        }), c.jsx("p", {
                            className: "text-lg mb-10",
                            children: "What makes me, me? I'm a seaside kid, currently drafting and illustrating a children's picture book for fun, vibing to everything from death metal to dance anthems, hooked on Doctor Who, and riding that post‑uni mix of excitement and nerves for whatever's next."
                        })]
                    })]
                })
            }), c.jsxs("div", {
                className: "mx-auto max-w-4xl bg-gray-50 p-8 rounded-lg",
                children: [c.jsx("h2", {
                    className: "font-bold mb-8 text-center text-xl",
                    children: "GET IN TOUCH"
                }), c.jsxs("div", {
                    className: "p-8 relative max-w-2xl mx-auto bg-white border-3 border-black rounded-lg shadow-md",
                    children: [c.jsx("p", {
                        className: "text-lg mb-6",
                        children: "If you want to chat through any of my work, or just want to say hi, I would love to connect!"
                    }), c.jsxs("div", {
                        className: "mt-8",
                        children: [c.jsxs("div", {
                            className: "flex items-center gap-4 mb-4",
                            children: [c.jsx(Ix, {
                                className: "h-6 w-6"
                            }), c.jsx("a", {
                                href: "mailto:Katy.hartley@me.com",
                                className: "text-lg hover:underline",
                                children: "Katy.hartley@me.com"
                            })]
                        }), c.jsxs("div", {
                            className: "flex items-center gap-4",
                            children: [c.jsx(Wi, {
                                className: "h-6 w-6"
                            }), c.jsx("a", {
                                href: "http://linkedin.com/in/katy-hartley-5a5a2b180",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-lg hover:underline",
                                children: "linkedin.com/in/katy-hartley-5a5a2b180"
                            })]
                        })]
                    })]
                })]
            })]
        })
    }), c.jsx("footer", {
        className: "px-6 bg-white text-black border-t border-black py-[27px]",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto flex flex-col md:flex-row justify-between",
            children: [c.jsx("div", {}), c.jsx("div", {
                className: "mt-6 md:mt-0",
                children: c.jsxs("p", {
                    className: "text-sm",
                    children: ["© ", new Date().getFullYear(), " All rights reserved"]
                })
            })]
        })
    })]
})
  , Hg = () => c.jsx("div", {
    className: "w-full py-3 bg-gray-50 border-t border-gray-200 text-center text-black",
    children: c.jsx("p", {
        className: "text-sm",
        children: "I'd love to hear what you think."
    })
})
  , GS = () => c.jsxs("div", {
    className: "min-h-screen bg-white text-black",
    children: [c.jsx(Sr, {}), c.jsx("main", {
        className: "pt-24 px-6 pb-24 rounded-none py-[60px]",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto py-0",
            children: [c.jsx("header", {
                className: "mt-10 md:mt-16 mb-12 md:mb-16 relative",
                children: c.jsx("h1", {
                    className: "text-6xl font-bold text-black text-center md:text-4xl",
                    children: "PORTFOLIO"
                })
            }), c.jsx(Vg, {
                projects: Fu
            })]
        })
    }), c.jsx("footer", {
        className: "px-6 bg-white text-black border-t border-black py-[23px]",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto flex flex-col md:flex-row justify-between",
            children: [c.jsx("div", {
                children: c.jsx("p", {
                    className: "mt-2",
                    children: "I'd love to hear your thoughts!"
                })
            }), c.jsx("div", {
                className: "mt-6 md:mt-0",
                children: c.jsxs("p", {
                    className: "text-sm",
                    children: ["© ", new Date().getFullYear(), " All rights reserved"]
                })
            })]
        })
    }), c.jsx(Hg, {})]
})
  , XS = ({project: e}) => c.jsxs(c.Fragment, {
    children: [c.jsx(Pl, {
        to: "/portfolio",
        className: "inline-block mb-8 font-bold text-lg brutalist-hover",
        children: "← BACK TO PORTFOLIO"
    }), c.jsxs("div", {
        className: "mb-12",
        children: [c.jsx("h1", {
            className: "text-4xl md:text-6xl font-bold",
            children: e.title
        }), c.jsx("div", {
            className: "h-2 w-24 bg-accent mt-6"
        })]
    })]
})
  , qS = () => c.jsxs("div", {
    className: "space-y-8",
    children: [c.jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-2 gap-8",
        children: [c.jsxs("div", {
            children: [c.jsx("p", {
                className: "text-base font-normal",
                children: "Brand: Flymo"
            }), c.jsx("p", {
                children: "Problem: People often don't see their lawns as exciting."
            }), c.jsx("p", {
                children: "Insight: A great lawn can steal the show."
            })]
        }), c.jsx("div", {})]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("p", {
            className: "my-[16px] py-0",
            children: "Solution: A guy at Flymo that is so OBSESSED with lawns, that he can't help but notice them EVERYWHERE (e.g. films, sport, and pop culture.) "
        }), c.jsx("p", {
            className: "mt-4",
            children: "Launchpoint:  Lawn of the Dead kicks things off by asking: why do lawns still look perfect in apocalyptic films? It's theorised that zombies can remember easy actions they did as humans. So, what better way to demonstrate the ease and durability of using Flymo than by showing that even zombies can use it?"
        }), c.jsx("p", {
            className: "mt-4 font-bold",
            children: "Launchpoint insight: Even at the end of the world, you can trust in Flymo."
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "TV Ad"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/55ff7748-66a7-454e-b129-9819bc70940a.png",
                alt: "Lawn of the Dead TV Ad storyboard",
                className: "w-full h-auto"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Experiential/ Interactive Showroom: Zombie-run "
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/079c6356-ec1d-438b-aa27-7c3e6dbd1bef.png",
                alt: "Lawn of the Dead Experiential Marketing",
                className: "w-full h-auto"
            })
        })]
    })]
})
  , JS = () => c.jsxs("div", {
    className: "space-y-8",
    children: [c.jsx("div", {
        className: "flex justify-center mb-8",
        children: c.jsx("img", {
            src: "/lovable-uploads/d1aa7988-1864-4057-a230-b90c23720804.png",
            alt: "Speech bubble: What if breaking up with your bed was just like ending a relationship? (Couples therapist included.)",
            className: "w-full h-auto max-w-xl",
            onLoad: () => console.log("Image loaded successfully"),
            onError: e => console.log("Image failed to load:", e)
        })
    }), c.jsxs("div", {
        className: "mb-8",
        children: [c.jsx("div", {
            className: "grid grid-cols-1 gap-8 w-full",
            children: c.jsxs("div", {
                className: "w-full",
                children: [c.jsx("p", {
                    className: "text-base font-normal",
                    children: "Brand: Dreams"
                }), c.jsx("p", {
                    className: "py-0 px-0",
                    children: "Problem: Too many people settle for uncomfortable beds they've had for years."
                }), c.jsx("p", {
                    children: "Insight: Dreams beds offer relationships without compromises."
                })]
            })
        }), c.jsx("div", {
            className: "mt-4 w-full",
            children: c.jsx("p", {
                children: "Solution: A 360 campaign treating worn-out mattresses like exes you've outgrown. Through the lens of couples therapy, we help people realise it's time to stop settling and start something better."
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Out Of Home Campaign"
        }), c.jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-8",
            children: [c.jsx("div", {
                className: "brutalist-border",
                children: c.jsx("img", {
                    src: "/lovable-uploads/love-your-bed-1.png",
                    alt: "Love Your Bed - Still pretending they'd change if you give them one more night?",
                    className: "w-full h-auto"
                })
            }), c.jsx("div", {
                className: "brutalist-border",
                children: c.jsx("img", {
                    src: "/lovable-uploads/love-your-bed-2.png",
                    alt: "Love Your Bed - Tried every position under the sun and it still isn't right?",
                    className: "w-full h-auto"
                })
            })]
        }), c.jsx("div", {
            className: "mt-8 flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-2xl",
                children: c.jsx("img", {
                    src: "/lovable-uploads/love-your-bed-3.png",
                    alt: "Love Your Bed - Have they got you sleeping on the couch again?",
                    className: "w-full h-auto"
                })
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Radio Ad"
        }), c.jsx("div", {
            className: "aspect-w-16 aspect-h-9",
            children: c.jsx("iframe", {
                src: "https://www.youtube.com/embed/wDh1od2oeio?si=iBtIZc82-31-Pe9U",
                title: "Dreams Radio Ad",
                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                allowFullScreen: !0,
                className: "w-full h-[400px] rounded-lg shadow-md"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: 'TV Ad 1: "Moving On"'
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/904057e0-6372-4146-9368-e7d29b32b4d9.png",
                alt: "Love Your Bed - TV Ad: Moving On",
                className: "w-full h-auto"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: 'TV Ad 2: "The Next Steps"'
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/61e7bcc1-d4c5-4387-8beb-ff5cc6e04396.png",
                alt: "Love Your Bed - TV Ad: The Next Steps",
                className: "w-full h-auto"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Bed Therapist"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/f721072d-73cd-477b-8e23-b2c5393e7236.png",
                alt: "Dreams Bed Therapist",
                className: "w-full h-auto"
            })
        }), c.jsx("div", {
            className: "mt-4",
            children: c.jsx("p", {
                children: 'Dreams will introduce "Bed Therapists" to guide heartbroken sleepers through the emotional (and physical) journey of letting go of their old mattress and finding new love. Customers are greeted with questions like "How long have you two been together?" and "Is your bed giving you the support you deserve?" '
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Dump Your Old Bed (Mattress Recycling)"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/57c9c551-94c1-46d6-957a-09f2aa1482e0.png",
                alt: "Dreams - Dump Your Old Bed storefront",
                className: "w-full h-auto"
            })
        }), c.jsx("div", {
            className: "mt-4",
            children: c.jsx("p", {
                children: 'The "Dump Your Old Bed" service is an extension of the campaign that offers customers a way to end their relationship with their old, tired mattress. '
            })
        })]
    })]
})
  , ZS = () => c.jsxs("div", {
    className: "space-y-8",
    children: [c.jsx("div", {
        className: "flex justify-center mb-8",
        children: c.jsx("img", {
            src: "/lovable-uploads/b264a9ae-6a34-4967-9fa9-4f8ef4675d9a.png",
            alt: "Speech bubble: What if U and I had more power than you'd think?",
            className: "w-full h-auto max-w-xl"
        })
    }), c.jsx("div", {
        className: "grid grid-cols-1 gap-8 w-full",
        children: c.jsxs("div", {
            children: [c.jsx("p", {
                className: "text-base font-normal",
                children: "Brand: United Nations"
            }), c.jsx("p", {
                children: "Fact: 71% of the world's population lives in countries where inequality has increased."
            }), c.jsx("p", {
                children: "Problem: People who aren't represented in laws intended to protect them lack a voice."
            })]
        })
    }), c.jsxs("div", {
        className: "mt-8 w-full",
        children: [c.jsx("p", {
            className: "py-0 my-0",
            children: "Insight: It's only when you look into issues that you notice what's missing..."
        }), c.jsx("p", {
            className: "mt-4",
            children: "Solution: The campaign removes the letters U and I from legal quotes, breaking apart the very words meant to protect us, symbolising the voices that go unheard. It demands that those who have a voice speak up for those ignored by the law."
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Campaign Video"
        }), c.jsx("div", {
            className: "brutalist-border w-full aspect-video",
            children: c.jsx("iframe", {
                className: "w-full h-full",
                src: "https://www.youtube.com/embed/h4rQWhXiy5s",
                title: "Voices Unheard Campaign Video",
                frameBorder: "0",
                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                allowFullScreen: !0
            })
        })]
    }), c.jsx("div", {
        className: "mt-8",
        children: c.jsx("div", {
            className: "brutalist-border"
        })
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Billboards"
        }), c.jsxs("div", {
            className: "grid grid-cols-1 gap-6",
            children: [c.jsx("div", {
                className: "brutalist-border",
                children: c.jsx("img", {
                    src: "/lovable-uploads/937212a0-1c8e-4a59-b9a5-1015e34c3bb9.png",
                    alt: "Billboard: Every child has the right to express their views freely",
                    className: "w-full h-auto"
                })
            }), c.jsx("div", {
                className: "brutalist-border",
                children: c.jsx("img", {
                    src: "/lovable-uploads/2cddb383-871a-4ee3-8194-e645bba76855.png",
                    alt: "Billboard: Everyone has the right to education",
                    className: "w-full h-auto"
                })
            }), c.jsx("div", {
                className: "brutalist-border",
                children: c.jsx("img", {
                    src: "/lovable-uploads/57f94e50-298b-4ef8-97aa-cb5bc2344fd2.png",
                    alt: "Billboard: All human beings are made free and equal",
                    className: "w-full h-auto"
                })
            })]
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Posters"
        }), c.jsx("p", {
            className: "mb-4 text-sm text-gray-600",
            children: "All print media is placed in locations with longer dwell times, allowing people to absorb the message and reflect."
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/9ccbe4b2-3538-454e-aedb-01ea03be5577.png",
                alt: "Poster series showing legal quotes with missing letters U and I",
                className: "w-full h-auto"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Stunt"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/c8cb54c5-58ba-4a8f-af99-0f168667a696.png",
                alt: "UN breaks 'JUSTICE' in Trafalgar Square to spotlight those the law ignores",
                className: "w-full h-auto"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Placards"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/8ad00601-e42b-4af2-9108-1f95b0d462dd.png",
                alt: "Protest placards with silence is cruel and equal rights messages",
                className: "w-full h-auto"
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Instagram Carousels"
        }), c.jsx("p", {
            className: "mb-4 text-sm text-gray-600",
            children: "Instagram carousels designed to educate and engage social media audiences about the campaign message."
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/f3c56005-44e7-4c91-859a-3b09a6b4685a.png",
                alt: "Instagram carousel series showing voices unheard campaign with missing U and I letters",
                className: "w-full h-auto"
            })
        })]
    })]
})
  , eE = () => c.jsxs("div", {
    className: "space-y-8",
    children: [c.jsx("div", {
        className: "grid grid-cols-1 gap-8 w-full",
        children: c.jsxs("div", {
            children: [c.jsx("p", {
                className: "text-base font-normal",
                children: "Brand: Wrigley's Extra"
            }), c.jsx("p", {
                children: "Problem: Female students are more than twice as likely to face mental health challenges compared to their male peers."
            }), c.jsx("p", {
                children: "Insight: The one place they know they can escape to recentre themselves whilst in education is the bathroom."
            })]
        })
    }), c.jsx("div", {
        className: "mt-8 w-full",
        children: c.jsx("p", {
            className: "my-[16px] py-0",
            children: "Solution: Expand Extra's current 'Chew You Good' campaign with 'Chew On This, which allows Extra to be there in female students' time of need."
        })
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Campaign Video"
        }), c.jsx("div", {
            className: "brutalist-border w-full aspect-video",
            children: c.jsx("iframe", {
                className: "w-full h-full",
                src: "https://www.youtube.com/embed/fFRbp76LV50",
                title: "Chew On This Campaign Video",
                frameBorder: "0",
                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                allowFullScreen: !0
            })
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Cubicle Confessional"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/ca91f7fb-99da-46e2-a014-12a42efad648.png",
                alt: "Cubicle Confessional Concept",
                className: "w-full h-auto"
            })
        }), c.jsx("p", {
            className: "mt-2 text-sm text-gray-600",
            children: "A pop-up experience in schools where girls can write supportive messages in bathrooms, creating a positive space for mental health awareness."
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Digital & Packaging Campaign"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/a84513d5-4ff1-4489-a7a5-18a1fefa5d4f.png",
                alt: "Digital and Packaging Integration",
                className: "w-full h-auto"
            })
        }), c.jsx("p", {
            className: "mt-2 text-sm text-gray-600",
            children: "Special packaging featuring mental health messages and integration with digital platforms for broader engagement."
        })]
    }), c.jsxs("div", {
        className: "mt-8",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Print & Social Media"
        }), c.jsx("div", {
            className: "brutalist-border",
            children: c.jsx("img", {
                src: "/lovable-uploads/332cad23-e0c6-4860-9344-fb33001b455a.png",
                alt: "Print and Social Media Campaign",
                className: "w-full h-auto"
            })
        }), c.jsx("p", {
            className: "mt-2 text-sm text-gray-600",
            children: 'Coordinated print ads and social media content promoting positive mental health messaging through the "Chew On This" campaign.'
        })]
    }), c.jsx("div", {
        className: "mt-8",
        children: c.jsx("div", {
            className: "brutalist-border"
        })
    })]
})
  , tE = () => c.jsxs(c.Fragment, {
    children: [c.jsx("div", {
        className: "grid grid-cols-1 gap-8 w-full",
        children: c.jsxs("div", {
            children: [c.jsx("p", {
                className: "text-base font-normal",
                children: "Brand: Bookmark Reading Charity"
            }), c.jsx("p", {
                children: "Problem: Not enough parents realise how rewarding it is to volunteer to teach kids (that aren't their own) how to read."
            }), c.jsx("p", {
                children: "Insight: Every unread story is a world unexplored."
            })]
        })
    }), c.jsx("div", {
        className: "mt-8 w-full",
        children: c.jsx("p", {
            className: "py-0 my-0",
            children: "Solution: A child's book which is tailored towards parents with older children. Appearing as a children's book, it aims to bring up the memories that parents have from when their children were young. The words appear jumbled at the beginning, representing how reading feels to the children, which changes once the main character learns to read. It would be written by Stacey Solomon and illustrated by Oliver Jeffers to to drive the conversation further."
        })
    })]
})
  , ma = [{
    src: "/lovable-uploads/2e5d48a5-ed7d-4a8b-b287-1c38b86d19cb.png",
    alt: "Book cover - Where the Words Lead"
}, {
    src: "/lovable-uploads/09471fb8-7f39-4103-8c9d-bf3f49c00039.png",
    alt: "Page 1 - Sam in the village"
}, {
    src: "/lovable-uploads/0f924e0f-710d-4113-a560-127398985de3.png",
    alt: "Page 2 - Sam dreaming of tales with dragons"
}, {
    src: "/lovable-uploads/8b78998b-bf00-40f4-b2bb-c352924129a0.png",
    alt: "Page 3 - Sam with a book and tangled words"
}, {
    src: "/lovable-uploads/ec74cd0d-8034-406d-b430-6f3c1ebdd51b.png",
    alt: "Page 4 - Sam with the wise sage"
}, {
    src: "/lovable-uploads/72e274ff-34ef-4d08-b69f-f24234ddae06.png",
    alt: "Page 5 - Sam's underwater adventure"
}, {
    src: "/lovable-uploads/f34dbe14-ca97-4b86-8cca-bee232f21b33.png",
    alt: "Page 6 - Sam's courage and smile"
}, {
    src: "/lovable-uploads/0e6ca63d-9dc7-4a76-83a9-a8f61b626edf.png",
    alt: "Page 7 - The book's message"
}]
  , nE = $m("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , uo = b.forwardRef( ({className: e, variant: t, size: n, asChild: r=!1, ...o}, s) => {
    const i = r ? hs : "button";
    return c.jsx(i, {
        className: mt(nE({
            variant: t,
            size: n,
            className: e
        })),
        ref: s,
        ...o
    })
}
);
uo.displayName = "Button";
const rE = () => {
    const [e,t] = b.useState(0)
      , n = ma.length
      , r = () => {
        t(s => s > 0 ? s - 1 : s)
    }
      , o = () => {
        t(s => s < n - 1 ? s + 1 : s)
    }
    ;
    return b.useEffect( () => {
        const s = i => {
            i.key === "ArrowLeft" ? r() : i.key === "ArrowRight" && o()
        }
        ;
        return window.addEventListener("keydown", s),
        () => window.removeEventListener("keydown", s)
    }
    , []),
    c.jsxs("div", {
        className: "book-viewer relative max-w-4xl mx-auto",
        children: [c.jsxs("div", {
            className: "flex justify-between items-center mb-4",
            children: [c.jsxs(uo, {
                variant: "outline",
                className: "flex items-center gap-2",
                onClick: r,
                disabled: e === 0,
                children: [c.jsx(Rx, {
                    className: "h-5 w-5"
                }), c.jsx("span", {
                    className: "hidden sm:inline",
                    children: "Previous"
                })]
            }), c.jsx("div", {
                className: "flex items-center justify-center",
                children: c.jsxs("span", {
                    className: "text-sm font-medium",
                    children: ["Page ", e + 1, " of ", n]
                })
            }), c.jsxs(uo, {
                variant: "outline",
                className: "flex items-center gap-2",
                onClick: o,
                disabled: e === n - 1,
                children: [c.jsx("span", {
                    className: "hidden sm:inline",
                    children: "Next"
                }), c.jsx(Ox, {
                    className: "h-5 w-5"
                })]
            })]
        }), c.jsx("div", {
            className: "slideshow-container relative",
            children: c.jsx("div", {
                className: "rounded-lg overflow-hidden shadow-lg",
                children: c.jsx("img", {
                    src: ma[e].src,
                    alt: ma[e].alt,
                    className: "w-full h-auto object-contain mx-auto transition-opacity duration-300",
                    style: {
                        minHeight: "300px"
                    },
                    loading: "eager"
                })
            })
        }), c.jsx("div", {
            className: "mt-4 text-center text-sm text-gray-500",
            children: c.jsx("span", {
                children: "Use the arrows or keyboard arrow keys to browse the book"
            })
        })]
    })
}
  , oE = () => c.jsx("div", {
    className: "mb-4"
})
  , sE = ({children: e}) => c.jsx("div", {
    className: "brutalist-border p-6 border-2 border-black rounded-lg bg-white shadow-lg",
    children: c.jsx("div", {
        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
        children: e
    })
})
  , iE = () => c.jsxs("div", {
    className: "space-y-4",
    children: [c.jsx("h4", {
        className: "text-xl font-bold",
        children: "Book Campaign Elements"
    }), c.jsxs("ul", {
        className: "list-disc pl-5 space-y-2 text-gray-700",
        children: [c.jsx("li", {
            children: "Written by Stacey Solomon, illustrated by famous author Oliver Jeffers"
        }), c.jsx("li", {
            className: "py-0",
            children: "X amount of copies given free with purchase at Waterstones with gifts"
        })]
    })]
})
  , lE = () => c.jsxs("div", {
    className: "space-y-4",
    children: [c.jsx("h4", {
        className: "text-xl font-bold",
        children: "Pop-ups"
    }), c.jsx("p", {
        className: "text-gray-700",
        children: "Stacey Solomon will read this book at the Lit Festivals and in Waterstones, where the book will also be handed out. The aim of this is to get the book into as many households in Britain as possible"
    })]
})
  , aE = () => c.jsxs("div", {
    className: "mt-16",
    children: [c.jsx(oE, {}), c.jsxs(sE, {
        children: [c.jsx(iE, {}), c.jsx(lE, {})]
    })]
})
  , cE = () => c.jsxs("div", {
    className: "space-y-12",
    children: [c.jsx(tE, {}), c.jsxs("div", {
        className: "my-16 w-full",
        children: [c.jsx("div", {
            className: "max-w-4xl mx-auto text-center",
            children: c.jsx("h2", {
                className: "text-3xl font-bold mb-6",
                children: "The Book:"
            })
        }), c.jsx("div", {
            className: "bg-gradient-to-b from-amber-50 to-white py-12 px-4 sm:px-6 rounded-xl shadow-inner",
            children: c.jsx(rE, {})
        })]
    }), c.jsxs("div", {
        className: "my-16 w-full",
        children: [c.jsxs("div", {
            className: "text-center mb-6",
            children: [c.jsx("h3", {
                className: "text-xl font-bold mb-1",
                children: "Getting People Talking"
            }), c.jsx("p", {
                className: "text-base",
                children: "Book signings, potential headlines and free bookmark"
            })]
        }), c.jsxs("div", {
            className: "grid grid-cols-3 gap-4 mb-8",
            children: [c.jsx("div", {
                className: "py-0 px-0 text-center"
            }), c.jsx("div", {
                className: "text-center"
            }), c.jsx("div", {
                className: "text-right text-base font-normal"
            })]
        }), c.jsx("div", {
            className: "w-full text-left text-base font-normal",
            children: c.jsx("img", {
                src: "/lovable-uploads/fdcd1fbe-f762-4307-ad86-a74422ec0509.png",
                alt: "Campaign materials showing book signings, news headlines, and bookmarks",
                className: "w-full h-auto object-contain"
            })
        })]
    }), c.jsx(aE, {})]
})
  , uE = () => c.jsxs("div", {
    className: "space-y-20",
    children: [c.jsxs("div", {
        className: "text-center",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Heineken 0.0"
        }), c.jsx("p", {
            className: "mb-6 text-lg",
            children: "Show that Heineken 0.0 lets you enjoy today without compromising tomorrow."
        }), c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-7xl shadow-lg",
                children: c.jsx("img", {
                    src: "/lovable-uploads/c385a024-12cf-4a07-bd3c-31929cb841ca.png",
                    alt: "Heineken 0.0 - Lizzie enjoyed Monday",
                    className: "w-full h-auto max-h-[700px] object-contain"
                })
            })
        })]
    }), c.jsxs("div", {
        className: "text-center",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Leyland Trade"
        }), c.jsx("p", {
            className: "mb-6 text-lg",
            children: "Paint brands overcomplicate paint. Show that Leyland Trade is different."
        }), c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-7xl shadow-lg",
                children: c.jsx("img", {
                    src: "/lovable-uploads/3880260f-fde4-4338-8c18-5e1c9b468346.png",
                    alt: "Leyland Trade Paint Campaign",
                    className: "w-full h-auto max-h-[700px] object-contain"
                })
            })
        })]
    }), c.jsxs("div", {
        className: "text-center",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Cotton Traders"
        }), c.jsx("p", {
            className: "mb-6 text-lg",
            children: "Market Cotton traders to those who believe it is a brand that only older people would wear."
        }), c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-7xl shadow-lg",
                children: c.jsx("img", {
                    src: "/lovable-uploads/6e6e0d69-5678-4d39-b61f-01d16bc4fbb8.png",
                    alt: "Cotton Traders Campaign",
                    className: "w-full h-auto max-h-[700px] object-contain"
                })
            })
        })]
    }), c.jsx("div", {
        className: "text-center",
        children: c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-7xl shadow-lg"
            })
        })
    }), c.jsxs("div", {
        className: "text-center",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Knect Lube"
        }), c.jsx("p", {
            className: "mb-6 text-lg",
            children: "Show menopausal women who struggle with vaginal dryness that Knect Lube can take their sex from pain, to pleasure."
        }), c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-7xl shadow-lg",
                children: c.jsx("img", {
                    src: "/lovable-uploads/6ef6f58f-eb17-4337-98ef-481dc2f8cc4e.png",
                    alt: "Knect Lube Campaign",
                    className: "w-full h-auto max-h-[700px] object-contain"
                })
            })
        })]
    }), c.jsxs("div", {
        className: "text-center",
        children: [c.jsx("h3", {
            className: "text-2xl font-bold mb-4",
            children: "Walls"
        }), c.jsx("p", {
            className: "mb-6 text-lg",
            children: "Show that Walls supports all bodies for body positivity month."
        }), c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
                className: "brutalist-border max-w-7xl shadow-lg",
                children: c.jsx("img", {
                    src: "/lovable-uploads/ef3a0e02-b71b-4ebe-8d82-d12f2f22c7dc.png",
                    alt: "Walls Body Positivity Campaign",
                    className: "w-full h-auto max-h-[700px] object-contain"
                })
            })
        })]
    })]
})
  , dE = ({project: e}) => c.jsxs(c.Fragment, {
    children: [c.jsxs("div", {
        className: "max-w-3xl mb-16",
        children: [c.jsx("h2", {
            className: "text-2xl md:text-3xl font-bold mb-6",
            children: "PROJECT DETAILS"
        }), c.jsx("p", {
            className: "text-lg",
            children: e.fullDescription
        })]
    }), e.additionalImages && e.additionalImages.length > 0 && c.jsxs("div", {
        className: "space-y-12",
        children: [c.jsx("h2", {
            className: "text-2xl md:text-3xl font-bold mb-6",
            children: "PROJECT GALLERY"
        }), c.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-6",
            children: e.additionalImages.map( (t, n) => c.jsx("div", {
                className: "brutalist-border brutalist-hover",
                children: c.jsx("img", {
                    src: t,
                    alt: `${e.title} - Image ${n + 1}`,
                    className: "w-full h-auto"
                })
            }, n))
        })]
    })]
})
  , fE = ({project: e}) => {
    switch (e.id) {
    case "project-1":
        return c.jsx(qS, {});
    case "project-2":
        return c.jsx(JS, {});
    case "project-3":
        return c.jsx(ZS, {});
    case "project-4":
        return c.jsx(eE, {});
    case "project-5":
        return c.jsx(cE, {});
    case "project-6":
        return c.jsx(uE, {});
    default:
        return c.jsx(dE, {
            project: e
        })
    }
}
  , pE = () => {
    const {id: e} = xS()
      , [t,n] = b.useState(null)
      , r = jl();
    return b.useEffect( () => {
        if (e) {
            const o = QS(e);
            o ? n(o) : r("/portfolio")
        }
    }
    , [e, r]),
    t ? c.jsxs("div", {
        className: "min-h-screen bg-white",
        children: [c.jsx(Sr, {}), c.jsx("main", {
            className: "pt-24 px-6 pb-24",
            children: c.jsxs("div", {
                className: "max-w-7xl mx-auto",
                children: [c.jsx(XS, {
                    project: t
                }), c.jsx(fE, {
                    project: t
                })]
            })
        }), c.jsx(Hg, {})]
    }) : c.jsx("div", {
        className: "min-h-screen flex items-center justify-center",
        children: c.jsx("p", {
            children: "Loading..."
        })
    })
}
  , hE = () => {
    const e = xo();
    return b.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    c.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-100",
        children: c.jsxs("div", {
            className: "text-center",
            children: [c.jsx("h1", {
                className: "text-4xl font-bold mb-4",
                children: "404"
            }), c.jsx("p", {
                className: "text-xl text-gray-600 mb-4",
                children: "Oops! Page not found"
            }), c.jsx("a", {
                href: "/",
                className: "text-blue-500 hover:text-blue-700 underline",
                children: "Return to Home"
            })]
        })
    })
}
;
function mE(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Df(e) {
    return mE(e) || Array.isArray(e)
}
function gE() {
    return !!(typeof window < "u" && window.document && window.document.createElement)
}
function zu(e, t) {
    const n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    const o = JSON.stringify(Object.keys(e.breakpoints || {}))
      , s = JSON.stringify(Object.keys(t.breakpoints || {}));
    return o !== s ? !1 : n.every(i => {
        const l = e[i]
          , a = t[i];
        return typeof l == "function" ? `${l}` == `${a}` : !Df(l) || !Df(a) ? l === a : zu(l, a)
    }
    )
}
function Ff(e) {
    return e.concat().sort( (t, n) => t.name > n.name ? 1 : -1).map(t => t.options)
}
function vE(e, t) {
    if (e.length !== t.length)
        return !1;
    const n = Ff(e)
      , r = Ff(t);
    return n.every( (o, s) => {
        const i = r[s];
        return zu(o, i)
    }
    )
}
function $u(e) {
    return typeof e == "number"
}
function Nc(e) {
    return typeof e == "string"
}
function Tl(e) {
    return typeof e == "boolean"
}
function zf(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function ge(e) {
    return Math.abs(e)
}
function Bu(e) {
    return Math.sign(e)
}
function Xo(e, t) {
    return ge(e - t)
}
function yE(e, t) {
    if (e === 0 || t === 0 || ge(e) <= ge(t))
        return 0;
    const n = Xo(ge(e), ge(t));
    return ge(n / e)
}
function xE(e) {
    return Math.round(e * 100) / 100
}
function bs(e) {
    return Ss(e).map(Number)
}
function At(e) {
    return e[Is(e)]
}
function Is(e) {
    return Math.max(0, e.length - 1)
}
function Uu(e, t) {
    return t === Is(e)
}
function $f(e, t=0) {
    return Array.from(Array(e), (n, r) => t + r)
}
function Ss(e) {
    return Object.keys(e)
}
function Wg(e, t) {
    return [e, t].reduce( (n, r) => (Ss(r).forEach(o => {
        const s = n[o]
          , i = r[o]
          , l = zf(s) && zf(i);
        n[o] = l ? Wg(s, i) : i
    }
    ),
    n), {})
}
function Cc(e, t) {
    return typeof t.MouseEvent < "u" && e instanceof t.MouseEvent
}
function wE(e, t) {
    const n = {
        start: r,
        center: o,
        end: s
    };
    function r() {
        return 0
    }
    function o(a) {
        return s(a) / 2
    }
    function s(a) {
        return t - a
    }
    function i(a, u) {
        return Nc(e) ? n[e](a) : e(t, a, u)
    }
    return {
        measure: i
    }
}
function Es() {
    let e = [];
    function t(o, s, i, l={
        passive: !0
    }) {
        let a;
        if ("addEventListener"in o)
            o.addEventListener(s, i, l),
            a = () => o.removeEventListener(s, i, l);
        else {
            const u = o;
            u.addListener(i),
            a = () => u.removeListener(i)
        }
        return e.push(a),
        r
    }
    function n() {
        e = e.filter(o => o())
    }
    const r = {
        add: t,
        clear: n
    };
    return r
}
function bE(e, t, n, r) {
    const o = Es()
      , s = 1e3 / 60;
    let i = null
      , l = 0
      , a = 0;
    function u() {
        o.add(e, "visibilitychange", () => {
            e.hidden && v()
        }
        )
    }
    function p() {
        x(),
        o.clear()
    }
    function f(w) {
        if (!a)
            return;
        i || (i = w,
        n(),
        n());
        const h = w - i;
        for (i = w,
        l += h; l >= s; )
            n(),
            l -= s;
        const m = l / s;
        r(m),
        a && (a = t.requestAnimationFrame(f))
    }
    function d() {
        a || (a = t.requestAnimationFrame(f))
    }
    function x() {
        t.cancelAnimationFrame(a),
        i = null,
        l = 0,
        a = 0
    }
    function v() {
        i = null,
        l = 0
    }
    return {
        init: u,
        destroy: p,
        start: d,
        stop: x,
        update: n,
        render: r
    }
}
function SE(e, t) {
    const n = t === "rtl"
      , r = e === "y"
      , o = r ? "y" : "x"
      , s = r ? "x" : "y"
      , i = !r && n ? -1 : 1
      , l = p()
      , a = f();
    function u(v) {
        const {height: g, width: w} = v;
        return r ? g : w
    }
    function p() {
        return r ? "top" : n ? "right" : "left"
    }
    function f() {
        return r ? "bottom" : n ? "left" : "right"
    }
    function d(v) {
        return v * i
    }
    return {
        scroll: o,
        cross: s,
        startEdge: l,
        endEdge: a,
        measureSize: u,
        direction: d
    }
}
function yr(e=0, t=0) {
    const n = ge(e - t);
    function r(u) {
        return u < e
    }
    function o(u) {
        return u > t
    }
    function s(u) {
        return r(u) || o(u)
    }
    function i(u) {
        return s(u) ? r(u) ? e : t : u
    }
    function l(u) {
        return n ? u - n * Math.ceil((u - t) / n) : u
    }
    return {
        length: n,
        max: t,
        min: e,
        constrain: i,
        reachedAny: s,
        reachedMax: o,
        reachedMin: r,
        removeOffset: l
    }
}
function Qg(e, t, n) {
    const {constrain: r} = yr(0, e)
      , o = e + 1;
    let s = i(t);
    function i(d) {
        return n ? ge((o + d) % o) : r(d)
    }
    function l() {
        return s
    }
    function a(d) {
        return s = i(d),
        f
    }
    function u(d) {
        return p().set(l() + d)
    }
    function p() {
        return Qg(e, l(), n)
    }
    const f = {
        get: l,
        set: a,
        add: u,
        clone: p
    };
    return f
}
function EE(e, t, n, r, o, s, i, l, a, u, p, f, d, x, v, g, w, h, m) {
    const {cross: y, direction: S} = e
      , E = ["INPUT", "SELECT", "TEXTAREA"]
      , C = {
        passive: !1
    }
      , N = Es()
      , j = Es()
      , R = yr(50, 225).constrain(x.measure(20))
      , A = {
        mouse: 300,
        touch: 400
    }
      , _ = {
        mouse: 500,
        touch: 600
    }
      , D = v ? 43 : 25;
    let V = !1
      , I = 0
      , H = 0
      , U = !1
      , W = !1
      , k = !1
      , O = !1;
    function z($) {
        if (!m)
            return;
        function J(Ee) {
            (Tl(m) || m($, Ee)) && q(Ee)
        }
        const ie = t;
        N.add(ie, "dragstart", Ee => Ee.preventDefault(), C).add(ie, "touchmove", () => {}
        , C).add(ie, "touchend", () => {}
        ).add(ie, "touchstart", J).add(ie, "mousedown", J).add(ie, "touchcancel", pe).add(ie, "contextmenu", pe).add(ie, "click", Oe, !0)
    }
    function M() {
        N.clear(),
        j.clear()
    }
    function B() {
        const $ = O ? n : t;
        j.add($, "touchmove", ce, C).add($, "touchend", pe).add($, "mousemove", ce, C).add($, "mouseup", pe)
    }
    function K($) {
        const J = $.nodeName || "";
        return E.includes(J)
    }
    function Z() {
        return (v ? _ : A)[O ? "mouse" : "touch"]
    }
    function ke($, J) {
        const ie = f.add(Bu($) * -1)
          , Ee = p.byDistance($, !v).distance;
        return v || ge($) < R ? Ee : w && J ? Ee * .5 : p.byIndex(ie.get(), 0).distance
    }
    function q($) {
        const J = Cc($, r);
        O = J,
        k = v && J && !$.buttons && V,
        V = Xo(o.get(), i.get()) >= 2,
        !(J && $.button !== 0) && (K($.target) || (U = !0,
        s.pointerDown($),
        u.useFriction(0).useDuration(0),
        o.set(i),
        B(),
        I = s.readPoint($),
        H = s.readPoint($, y),
        d.emit("pointerDown")))
    }
    function ce($) {
        if (!Cc($, r) && $.touches.length >= 2)
            return pe($);
        const ie = s.readPoint($)
          , Ee = s.readPoint($, y)
          , je = Xo(ie, I)
          , nt = Xo(Ee, H);
        if (!W && !O && (!$.cancelable || (W = je > nt,
        !W)))
            return pe($);
        const Et = s.pointerMove($);
        je > g && (k = !0),
        u.useFriction(.3).useDuration(.75),
        l.start(),
        o.add(S(Et)),
        $.preventDefault()
    }
    function pe($) {
        const ie = p.byDistance(0, !1).index !== f.get()
          , Ee = s.pointerUp($) * Z()
          , je = ke(S(Ee), ie)
          , nt = yE(Ee, je)
          , Et = D - 10 * nt
          , le = h + nt / 50;
        W = !1,
        U = !1,
        j.clear(),
        u.useDuration(Et).useFriction(le),
        a.distance(je, !v),
        O = !1,
        d.emit("pointerUp")
    }
    function Oe($) {
        k && ($.stopPropagation(),
        $.preventDefault(),
        k = !1)
    }
    function be() {
        return U
    }
    return {
        init: z,
        destroy: M,
        pointerDown: be
    }
}
function NE(e, t) {
    let r, o;
    function s(f) {
        return f.timeStamp
    }
    function i(f, d) {
        const v = `client${(d || e.scroll) === "x" ? "X" : "Y"}`;
        return (Cc(f, t) ? f : f.touches[0])[v]
    }
    function l(f) {
        return r = f,
        o = f,
        i(f)
    }
    function a(f) {
        const d = i(f) - i(o)
          , x = s(f) - s(r) > 170;
        return o = f,
        x && (r = f),
        d
    }
    function u(f) {
        if (!r || !o)
            return 0;
        const d = i(o) - i(r)
          , x = s(f) - s(r)
          , v = s(f) - s(o) > 170
          , g = d / x;
        return x && !v && ge(g) > .1 ? g : 0
    }
    return {
        pointerDown: l,
        pointerMove: a,
        pointerUp: u,
        readPoint: i
    }
}
function CE() {
    function e(n) {
        const {offsetTop: r, offsetLeft: o, offsetWidth: s, offsetHeight: i} = n;
        return {
            top: r,
            right: o + s,
            bottom: r + i,
            left: o,
            width: s,
            height: i
        }
    }
    return {
        measure: e
    }
}
function kE(e) {
    function t(r) {
        return e * (r / 100)
    }
    return {
        measure: t
    }
}
function jE(e, t, n, r, o, s, i) {
    const l = [e].concat(r);
    let a, u, p = [], f = !1;
    function d(w) {
        return o.measureSize(i.measure(w))
    }
    function x(w) {
        if (!s)
            return;
        u = d(e),
        p = r.map(d);
        function h(m) {
            for (const y of m) {
                if (f)
                    return;
                const S = y.target === e
                  , E = r.indexOf(y.target)
                  , C = S ? u : p[E]
                  , N = d(S ? e : r[E]);
                if (ge(N - C) >= .5) {
                    w.reInit(),
                    t.emit("resize");
                    break
                }
            }
        }
        a = new ResizeObserver(m => {
            (Tl(s) || s(w, m)) && h(m)
        }
        ),
        n.requestAnimationFrame( () => {
            l.forEach(m => a.observe(m))
        }
        )
    }
    function v() {
        f = !0,
        a && a.disconnect()
    }
    return {
        init: x,
        destroy: v
    }
}
function PE(e, t, n, r, o, s) {
    let i = 0
      , l = 0
      , a = o
      , u = s
      , p = e.get()
      , f = 0;
    function d() {
        const C = r.get() - e.get()
          , N = !a;
        let j = 0;
        return N ? (i = 0,
        n.set(r),
        e.set(r),
        j = C) : (n.set(e),
        i += C / a,
        i *= u,
        p += i,
        e.add(i),
        j = p - f),
        l = Bu(j),
        f = p,
        E
    }
    function x() {
        const C = r.get() - t.get();
        return ge(C) < .001
    }
    function v() {
        return a
    }
    function g() {
        return l
    }
    function w() {
        return i
    }
    function h() {
        return y(o)
    }
    function m() {
        return S(s)
    }
    function y(C) {
        return a = C,
        E
    }
    function S(C) {
        return u = C,
        E
    }
    const E = {
        direction: g,
        duration: v,
        velocity: w,
        seek: d,
        settled: x,
        useBaseFriction: m,
        useBaseDuration: h,
        useFriction: S,
        useDuration: y
    };
    return E
}
function TE(e, t, n, r, o) {
    const s = o.measure(10)
      , i = o.measure(50)
      , l = yr(.1, .99);
    let a = !1;
    function u() {
        return !(a || !e.reachedAny(n.get()) || !e.reachedAny(t.get()))
    }
    function p(x) {
        if (!u())
            return;
        const v = e.reachedMin(t.get()) ? "min" : "max"
          , g = ge(e[v] - t.get())
          , w = n.get() - t.get()
          , h = l.constrain(g / i);
        n.subtract(w * h),
        !x && ge(w) < s && (n.set(e.constrain(n.get())),
        r.useDuration(25).useBaseFriction())
    }
    function f(x) {
        a = !x
    }
    return {
        shouldConstrain: u,
        constrain: p,
        toggleActive: f
    }
}
function RE(e, t, n, r, o) {
    const s = yr(-t + e, 0)
      , i = f()
      , l = p()
      , a = d();
    function u(v, g) {
        return Xo(v, g) <= 1
    }
    function p() {
        const v = i[0]
          , g = At(i)
          , w = i.lastIndexOf(v)
          , h = i.indexOf(g) + 1;
        return yr(w, h)
    }
    function f() {
        return n.map( (v, g) => {
            const {min: w, max: h} = s
              , m = s.constrain(v)
              , y = !g
              , S = Uu(n, g);
            return y ? h : S || u(w, m) ? w : u(h, m) ? h : m
        }
        ).map(v => parseFloat(v.toFixed(3)))
    }
    function d() {
        if (t <= e + o)
            return [s.max];
        if (r === "keepSnaps")
            return i;
        const {min: v, max: g} = l;
        return i.slice(v, g)
    }
    return {
        snapsContained: a,
        scrollContainLimit: l
    }
}
function OE(e, t, n) {
    const r = t[0]
      , o = n ? r - e : At(t);
    return {
        limit: yr(o, r)
    }
}
function AE(e, t, n, r) {
    const s = t.min + .1
      , i = t.max + .1
      , {reachedMin: l, reachedMax: a} = yr(s, i);
    function u(d) {
        return d === 1 ? a(n.get()) : d === -1 ? l(n.get()) : !1
    }
    function p(d) {
        if (!u(d))
            return;
        const x = e * (d * -1);
        r.forEach(v => v.add(x))
    }
    return {
        loop: p
    }
}
function LE(e) {
    const {max: t, length: n} = e;
    function r(s) {
        const i = s - t;
        return n ? i / -n : 0
    }
    return {
        get: r
    }
}
function IE(e, t, n, r, o) {
    const {startEdge: s, endEdge: i} = e
      , {groupSlides: l} = o
      , a = f().map(t.measure)
      , u = d()
      , p = x();
    function f() {
        return l(r).map(g => At(g)[i] - g[0][s]).map(ge)
    }
    function d() {
        return r.map(g => n[s] - g[s]).map(g => -ge(g))
    }
    function x() {
        return l(u).map(g => g[0]).map( (g, w) => g + a[w])
    }
    return {
        snaps: u,
        snapsAligned: p
    }
}
function ME(e, t, n, r, o, s) {
    const {groupSlides: i} = o
      , {min: l, max: a} = r
      , u = p();
    function p() {
        const d = i(s)
          , x = !e || t === "keepSnaps";
        return n.length === 1 ? [s] : x ? d : d.slice(l, a).map( (v, g, w) => {
            const h = !g
              , m = Uu(w, g);
            if (h) {
                const y = At(w[0]) + 1;
                return $f(y)
            }
            if (m) {
                const y = Is(s) - At(w)[0] + 1;
                return $f(y, At(w)[0])
            }
            return v
        }
        )
    }
    return {
        slideRegistry: u
    }
}
function _E(e, t, n, r, o) {
    const {reachedAny: s, removeOffset: i, constrain: l} = r;
    function a(v) {
        return v.concat().sort( (g, w) => ge(g) - ge(w))[0]
    }
    function u(v) {
        const g = e ? i(v) : l(v)
          , w = t.map( (m, y) => ({
            diff: p(m - g, 0),
            index: y
        })).sort( (m, y) => ge(m.diff) - ge(y.diff))
          , {index: h} = w[0];
        return {
            index: h,
            distance: g
        }
    }
    function p(v, g) {
        const w = [v, v + n, v - n];
        if (!e)
            return v;
        if (!g)
            return a(w);
        const h = w.filter(m => Bu(m) === g);
        return h.length ? a(h) : At(w) - n
    }
    function f(v, g) {
        const w = t[v] - o.get()
          , h = p(w, g);
        return {
            index: v,
            distance: h
        }
    }
    function d(v, g) {
        const w = o.get() + v
          , {index: h, distance: m} = u(w)
          , y = !e && s(w);
        if (!g || y)
            return {
                index: h,
                distance: v
            };
        const S = t[h] - m
          , E = v + p(S, 0);
        return {
            index: h,
            distance: E
        }
    }
    return {
        byDistance: d,
        byIndex: f,
        shortcut: p
    }
}
function DE(e, t, n, r, o, s, i) {
    function l(f) {
        const d = f.distance
          , x = f.index !== t.get();
        s.add(d),
        d && (r.duration() ? e.start() : (e.update(),
        e.render(1),
        e.update())),
        x && (n.set(t.get()),
        t.set(f.index),
        i.emit("select"))
    }
    function a(f, d) {
        const x = o.byDistance(f, d);
        l(x)
    }
    function u(f, d) {
        const x = t.clone().set(f)
          , v = o.byIndex(x.get(), d);
        l(v)
    }
    return {
        distance: a,
        index: u
    }
}
function FE(e, t, n, r, o, s, i, l) {
    const a = {
        passive: !0,
        capture: !0
    };
    let u = 0;
    function p(x) {
        if (!l)
            return;
        function v(g) {
            if (new Date().getTime() - u > 10)
                return;
            i.emit("slideFocusStart"),
            e.scrollLeft = 0;
            const m = n.findIndex(y => y.includes(g));
            $u(m) && (o.useDuration(0),
            r.index(m, 0),
            i.emit("slideFocus"))
        }
        s.add(document, "keydown", f, !1),
        t.forEach( (g, w) => {
            s.add(g, "focus", h => {
                (Tl(l) || l(x, h)) && v(w)
            }
            , a)
        }
        )
    }
    function f(x) {
        x.code === "Tab" && (u = new Date().getTime())
    }
    return {
        init: p
    }
}
function zo(e) {
    let t = e;
    function n() {
        return t
    }
    function r(a) {
        t = i(a)
    }
    function o(a) {
        t += i(a)
    }
    function s(a) {
        t -= i(a)
    }
    function i(a) {
        return $u(a) ? a : a.get()
    }
    return {
        get: n,
        set: r,
        add: o,
        subtract: s
    }
}
function Kg(e, t) {
    const n = e.scroll === "x" ? i : l
      , r = t.style;
    let o = null
      , s = !1;
    function i(d) {
        return `translate3d(${d}px,0px,0px)`
    }
    function l(d) {
        return `translate3d(0px,${d}px,0px)`
    }
    function a(d) {
        if (s)
            return;
        const x = xE(e.direction(d));
        x !== o && (r.transform = n(x),
        o = x)
    }
    function u(d) {
        s = !d
    }
    function p() {
        s || (r.transform = "",
        t.getAttribute("style") || t.removeAttribute("style"))
    }
    return {
        clear: p,
        to: a,
        toggleActive: u
    }
}
function zE(e, t, n, r, o, s, i, l, a) {
    const p = bs(o)
      , f = bs(o).reverse()
      , d = h().concat(m());
    function x(N, j) {
        return N.reduce( (R, A) => R - o[A], j)
    }
    function v(N, j) {
        return N.reduce( (R, A) => x(R, j) > 0 ? R.concat([A]) : R, [])
    }
    function g(N) {
        return s.map( (j, R) => ({
            start: j - r[R] + .5 + N,
            end: j + t - .5 + N
        }))
    }
    function w(N, j, R) {
        const A = g(j);
        return N.map(_ => {
            const D = R ? 0 : -n
              , V = R ? n : 0
              , I = R ? "end" : "start"
              , H = A[_][I];
            return {
                index: _,
                loopPoint: H,
                slideLocation: zo(-1),
                translate: Kg(e, a[_]),
                target: () => l.get() > H ? D : V
            }
        }
        )
    }
    function h() {
        const N = i[0]
          , j = v(f, N);
        return w(j, n, !1)
    }
    function m() {
        const N = t - i[0] - 1
          , j = v(p, N);
        return w(j, -n, !0)
    }
    function y() {
        return d.every( ({index: N}) => {
            const j = p.filter(R => R !== N);
            return x(j, t) <= .1
        }
        )
    }
    function S() {
        d.forEach(N => {
            const {target: j, translate: R, slideLocation: A} = N
              , _ = j();
            _ !== A.get() && (R.to(_),
            A.set(_))
        }
        )
    }
    function E() {
        d.forEach(N => N.translate.clear())
    }
    return {
        canLoop: y,
        clear: E,
        loop: S,
        loopPoints: d
    }
}
function $E(e, t, n) {
    let r, o = !1;
    function s(a) {
        if (!n)
            return;
        function u(p) {
            for (const f of p)
                if (f.type === "childList") {
                    a.reInit(),
                    t.emit("slidesChanged");
                    break
                }
        }
        r = new MutationObserver(p => {
            o || (Tl(n) || n(a, p)) && u(p)
        }
        ),
        r.observe(e, {
            childList: !0
        })
    }
    function i() {
        r && r.disconnect(),
        o = !0
    }
    return {
        init: s,
        destroy: i
    }
}
function BE(e, t, n, r) {
    const o = {};
    let s = null, i = null, l, a = !1;
    function u() {
        l = new IntersectionObserver(v => {
            a || (v.forEach(g => {
                const w = t.indexOf(g.target);
                o[w] = g
            }
            ),
            s = null,
            i = null,
            n.emit("slidesInView"))
        }
        ,{
            root: e.parentElement,
            threshold: r
        }),
        t.forEach(v => l.observe(v))
    }
    function p() {
        l && l.disconnect(),
        a = !0
    }
    function f(v) {
        return Ss(o).reduce( (g, w) => {
            const h = parseInt(w)
              , {isIntersecting: m} = o[h];
            return (v && m || !v && !m) && g.push(h),
            g
        }
        , [])
    }
    function d(v=!0) {
        if (v && s)
            return s;
        if (!v && i)
            return i;
        const g = f(v);
        return v && (s = g),
        v || (i = g),
        g
    }
    return {
        init: u,
        destroy: p,
        get: d
    }
}
function UE(e, t, n, r, o, s) {
    const {measureSize: i, startEdge: l, endEdge: a} = e
      , u = n[0] && o
      , p = v()
      , f = g()
      , d = n.map(i)
      , x = w();
    function v() {
        if (!u)
            return 0;
        const m = n[0];
        return ge(t[l] - m[l])
    }
    function g() {
        if (!u)
            return 0;
        const m = s.getComputedStyle(At(r));
        return parseFloat(m.getPropertyValue(`margin-${a}`))
    }
    function w() {
        return n.map( (m, y, S) => {
            const E = !y
              , C = Uu(S, y);
            return E ? d[y] + p : C ? d[y] + f : S[y + 1][l] - m[l]
        }
        ).map(ge)
    }
    return {
        slideSizes: d,
        slideSizesWithGaps: x,
        startGap: p,
        endGap: f
    }
}
function VE(e, t, n, r, o, s, i, l, a) {
    const {startEdge: u, endEdge: p, direction: f} = e
      , d = $u(n);
    function x(h, m) {
        return bs(h).filter(y => y % m === 0).map(y => h.slice(y, y + m))
    }
    function v(h) {
        return h.length ? bs(h).reduce( (m, y, S) => {
            const E = At(m) || 0
              , C = E === 0
              , N = y === Is(h)
              , j = o[u] - s[E][u]
              , R = o[u] - s[y][p]
              , A = !r && C ? f(i) : 0
              , _ = !r && N ? f(l) : 0
              , D = ge(R - _ - (j + A));
            return S && D > t + a && m.push(y),
            N && m.push(h.length),
            m
        }
        , []).map( (m, y, S) => {
            const E = Math.max(S[y - 1] || 0);
            return h.slice(E, m)
        }
        ) : []
    }
    function g(h) {
        return d ? x(h, n) : v(h)
    }
    return {
        groupSlides: g
    }
}
function HE(e, t, n, r, o, s, i) {
    const {align: l, axis: a, direction: u, startIndex: p, loop: f, duration: d, dragFree: x, dragThreshold: v, inViewThreshold: g, slidesToScroll: w, skipSnaps: h, containScroll: m, watchResize: y, watchSlides: S, watchDrag: E, watchFocus: C} = s
      , N = 2
      , j = CE()
      , R = j.measure(t)
      , A = n.map(j.measure)
      , _ = SE(a, u)
      , D = _.measureSize(R)
      , V = kE(D)
      , I = wE(l, D)
      , H = !f && !!m
      , U = f || !!m
      , {slideSizes: W, slideSizesWithGaps: k, startGap: O, endGap: z} = UE(_, R, A, n, U, o)
      , M = VE(_, D, w, f, R, A, O, z, N)
      , {snaps: B, snapsAligned: K} = IE(_, I, R, A, M)
      , Z = -At(B) + At(k)
      , {snapsContained: ke, scrollContainLimit: q} = RE(D, Z, K, m, N)
      , ce = H ? ke : K
      , {limit: pe} = OE(Z, ce, f)
      , Oe = Qg(Is(ce), p, f)
      , be = Oe.clone()
      , re = bs(n)
      , $ = ({dragHandler: Zt, scrollBody: Eo, scrollBounds: Er, options: {loop: Jn}}) => {
        Jn || Er.constrain(Zt.pointerDown()),
        Eo.seek()
    }
      , J = ({scrollBody: Zt, translate: Eo, location: Er, offsetLocation: Jn, previousLocation: Ol, scrollLooper: No, slideLooper: Ft, dragHandler: Al, animation: Q, eventHandler: oe, scrollBounds: se, options: {loop: rt}}, ot) => {
        const Zn = Zt.settled()
          , Ll = !se.shouldConstrain()
          , Hu = rt ? Zn : Zn && Ll
          , Wu = Hu && !Al.pointerDown();
        Wu && Q.stop();
        const ev = Er.get() * ot + Ol.get() * (1 - ot);
        Jn.set(ev),
        rt && (No.loop(Zt.direction()),
        Ft.loop()),
        Eo.to(Jn.get()),
        Wu && oe.emit("settle"),
        Hu || oe.emit("scroll")
    }
      , ie = bE(r, o, () => $(Dt), Zt => J(Dt, Zt))
      , Ee = .68
      , je = ce[Oe.get()]
      , nt = zo(je)
      , Et = zo(je)
      , le = zo(je)
      , Ge = zo(je)
      , qn = PE(nt, le, Et, Ge, d, Ee)
      , wo = _E(f, ce, Z, pe, Ge)
      , mn = DE(ie, Oe, be, qn, wo, Ge, i)
      , Ms = LE(pe)
      , bo = Es()
      , So = BE(t, n, i, g)
      , {slideRegistry: Jt} = ME(H, m, ce, q, M, re)
      , _s = FE(e, n, Jt, mn, qn, bo, i, C)
      , Dt = {
        ownerDocument: r,
        ownerWindow: o,
        eventHandler: i,
        containerRect: R,
        slideRects: A,
        animation: ie,
        axis: _,
        dragHandler: EE(_, e, r, o, Ge, NE(_, o), nt, ie, mn, qn, wo, Oe, i, V, x, v, h, Ee, E),
        eventStore: bo,
        percentOfView: V,
        index: Oe,
        indexPrevious: be,
        limit: pe,
        location: nt,
        offsetLocation: le,
        previousLocation: Et,
        options: s,
        resizeHandler: jE(t, i, o, n, _, y, j),
        scrollBody: qn,
        scrollBounds: TE(pe, le, Ge, qn, V),
        scrollLooper: AE(Z, pe, le, [nt, le, Et, Ge]),
        scrollProgress: Ms,
        scrollSnapList: ce.map(Ms.get),
        scrollSnaps: ce,
        scrollTarget: wo,
        scrollTo: mn,
        slideLooper: zE(_, D, Z, W, k, B, ce, le, n),
        slideFocus: _s,
        slidesHandler: $E(t, i, S),
        slidesInView: So,
        slideIndexes: re,
        slideRegistry: Jt,
        slidesToScroll: M,
        target: Ge,
        translate: Kg(_, t)
    };
    return Dt
}
function WE() {
    let e = {}, t;
    function n(u) {
        t = u
    }
    function r(u) {
        return e[u] || []
    }
    function o(u) {
        return r(u).forEach(p => p(t, u)),
        a
    }
    function s(u, p) {
        return e[u] = r(u).concat([p]),
        a
    }
    function i(u, p) {
        return e[u] = r(u).filter(f => f !== p),
        a
    }
    function l() {
        e = {}
    }
    const a = {
        init: n,
        emit: o,
        off: i,
        on: s,
        clear: l
    };
    return a
}
const QE = {
    align: "center",
    axis: "x",
    container: null,
    slides: null,
    containScroll: "trimSnaps",
    direction: "ltr",
    slidesToScroll: 1,
    inViewThreshold: 0,
    breakpoints: {},
    dragFree: !1,
    dragThreshold: 10,
    loop: !1,
    skipSnaps: !1,
    duration: 25,
    startIndex: 0,
    active: !0,
    watchDrag: !0,
    watchResize: !0,
    watchSlides: !0,
    watchFocus: !0
};
function KE(e) {
    function t(s, i) {
        return Wg(s, i || {})
    }
    function n(s) {
        const i = s.breakpoints || {}
          , l = Ss(i).filter(a => e.matchMedia(a).matches).map(a => i[a]).reduce( (a, u) => t(a, u), {});
        return t(s, l)
    }
    function r(s) {
        return s.map(i => Ss(i.breakpoints || {})).reduce( (i, l) => i.concat(l), []).map(e.matchMedia)
    }
    return {
        mergeOptions: t,
        optionsAtMedia: n,
        optionsMediaQueries: r
    }
}
function YE(e) {
    let t = [];
    function n(s, i) {
        return t = i.filter( ({options: l}) => e.optionsAtMedia(l).active !== !1),
        t.forEach(l => l.init(s, e)),
        i.reduce( (l, a) => Object.assign(l, {
            [a.name]: a
        }), {})
    }
    function r() {
        t = t.filter(s => s.destroy())
    }
    return {
        init: n,
        destroy: r
    }
}
function Zi(e, t, n) {
    const r = e.ownerDocument
      , o = r.defaultView
      , s = KE(o)
      , i = YE(s)
      , l = Es()
      , a = WE()
      , {mergeOptions: u, optionsAtMedia: p, optionsMediaQueries: f} = s
      , {on: d, off: x, emit: v} = a
      , g = _;
    let w = !1, h, m = u(QE, Zi.globalOptions), y = u(m), S = [], E, C, N;
    function j() {
        const {container: re, slides: $} = y;
        C = (Nc(re) ? e.querySelector(re) : re) || e.children[0];
        const ie = Nc($) ? C.querySelectorAll($) : $;
        N = [].slice.call(ie || C.children)
    }
    function R(re) {
        const $ = HE(e, C, N, r, o, re, a);
        if (re.loop && !$.slideLooper.canLoop()) {
            const J = Object.assign({}, re, {
                loop: !1
            });
            return R(J)
        }
        return $
    }
    function A(re, $) {
        w || (m = u(m, re),
        y = p(m),
        S = $ || S,
        j(),
        h = R(y),
        f([m, ...S.map( ({options: J}) => J)]).forEach(J => l.add(J, "change", _)),
        y.active && (h.translate.to(h.location.get()),
        h.animation.init(),
        h.slidesInView.init(),
        h.slideFocus.init(be),
        h.eventHandler.init(be),
        h.resizeHandler.init(be),
        h.slidesHandler.init(be),
        h.options.loop && h.slideLooper.loop(),
        C.offsetParent && N.length && h.dragHandler.init(be),
        E = i.init(be, S)))
    }
    function _(re, $) {
        const J = M();
        D(),
        A(u({
            startIndex: J
        }, re), $),
        a.emit("reInit")
    }
    function D() {
        h.dragHandler.destroy(),
        h.eventStore.clear(),
        h.translate.clear(),
        h.slideLooper.clear(),
        h.resizeHandler.destroy(),
        h.slidesHandler.destroy(),
        h.slidesInView.destroy(),
        h.animation.destroy(),
        i.destroy(),
        l.clear()
    }
    function V() {
        w || (w = !0,
        l.clear(),
        D(),
        a.emit("destroy"),
        a.clear())
    }
    function I(re, $, J) {
        !y.active || w || (h.scrollBody.useBaseFriction().useDuration($ === !0 ? 0 : y.duration),
        h.scrollTo.index(re, J || 0))
    }
    function H(re) {
        const $ = h.index.add(1).get();
        I($, re, -1)
    }
    function U(re) {
        const $ = h.index.add(-1).get();
        I($, re, 1)
    }
    function W() {
        return h.index.add(1).get() !== M()
    }
    function k() {
        return h.index.add(-1).get() !== M()
    }
    function O() {
        return h.scrollSnapList
    }
    function z() {
        return h.scrollProgress.get(h.offsetLocation.get())
    }
    function M() {
        return h.index.get()
    }
    function B() {
        return h.indexPrevious.get()
    }
    function K() {
        return h.slidesInView.get()
    }
    function Z() {
        return h.slidesInView.get(!1)
    }
    function ke() {
        return E
    }
    function q() {
        return h
    }
    function ce() {
        return e
    }
    function pe() {
        return C
    }
    function Oe() {
        return N
    }
    const be = {
        canScrollNext: W,
        canScrollPrev: k,
        containerNode: pe,
        internalEngine: q,
        destroy: V,
        off: x,
        on: d,
        emit: v,
        plugins: ke,
        previousScrollSnap: B,
        reInit: g,
        rootNode: ce,
        scrollNext: H,
        scrollPrev: U,
        scrollProgress: z,
        scrollSnapList: O,
        scrollTo: I,
        selectedScrollSnap: M,
        slideNodes: Oe,
        slidesInView: K,
        slidesNotInView: Z
    };
    return A(t, n),
    setTimeout( () => a.emit("init"), 0),
    be
}
Zi.globalOptions = void 0;
function Vu(e={}, t=[]) {
    const n = b.useRef(e)
      , r = b.useRef(t)
      , [o,s] = b.useState()
      , [i,l] = b.useState()
      , a = b.useCallback( () => {
        o && o.reInit(n.current, r.current)
    }
    , [o]);
    return b.useEffect( () => {
        zu(n.current, e) || (n.current = e,
        a())
    }
    , [e, a]),
    b.useEffect( () => {
        vE(r.current, t) || (r.current = t,
        a())
    }
    , [t, a]),
    b.useEffect( () => {
        if (gE() && i) {
            Zi.globalOptions = Vu.globalOptions;
            const u = Zi(i, n.current, r.current);
            return s(u),
            () => u.destroy()
        } else
            s(void 0)
    }
    , [i, s]),
    [l, o]
}
Vu.globalOptions = void 0;
const Yg = b.createContext(null);
function Rl() {
    const e = b.useContext(Yg);
    if (!e)
        throw new Error("useCarousel must be used within a <Carousel />");
    return e
}
const Gg = b.forwardRef( ({orientation: e="horizontal", opts: t, setApi: n, plugins: r, className: o, children: s, ...i}, l) => {
    const [a,u] = Vu({
        ...t,
        axis: e === "horizontal" ? "x" : "y"
    }, r)
      , [p,f] = b.useState(!1)
      , [d,x] = b.useState(!1)
      , v = b.useCallback(m => {
        m && (f(m.canScrollPrev()),
        x(m.canScrollNext()))
    }
    , [])
      , g = b.useCallback( () => {
        u == null || u.scrollPrev()
    }
    , [u])
      , w = b.useCallback( () => {
        u == null || u.scrollNext()
    }
    , [u])
      , h = b.useCallback(m => {
        m.key === "ArrowLeft" ? (m.preventDefault(),
        g()) : m.key === "ArrowRight" && (m.preventDefault(),
        w())
    }
    , [g, w]);
    return b.useEffect( () => {
        !u || !n || n(u)
    }
    , [u, n]),
    b.useEffect( () => {
        if (u)
            return v(u),
            u.on("reInit", v),
            u.on("select", v),
            () => {
                u == null || u.off("select", v)
            }
    }
    , [u, v]),
    c.jsx(Yg.Provider, {
        value: {
            carouselRef: a,
            api: u,
            opts: t,
            orientation: e || ((t == null ? void 0 : t.axis) === "y" ? "vertical" : "horizontal"),
            scrollPrev: g,
            scrollNext: w,
            canScrollPrev: p,
            canScrollNext: d
        },
        children: c.jsx("div", {
            ref: l,
            onKeyDownCapture: h,
            className: mt("relative", o),
            role: "region",
            "aria-roledescription": "carousel",
            ...i,
            children: s
        })
    })
}
);
Gg.displayName = "Carousel";
const Xg = b.forwardRef( ({className: e, ...t}, n) => {
    const {carouselRef: r, orientation: o} = Rl();
    return c.jsx("div", {
        ref: r,
        className: "overflow-hidden",
        children: c.jsx("div", {
            ref: n,
            className: mt("flex", o === "horizontal" ? "-ml-4" : "-mt-4 flex-col", e),
            ...t
        })
    })
}
);
Xg.displayName = "CarouselContent";
const qg = b.forwardRef( ({className: e, ...t}, n) => {
    const {orientation: r} = Rl();
    return c.jsx("div", {
        ref: n,
        role: "group",
        "aria-roledescription": "slide",
        className: mt("min-w-0 shrink-0 grow-0 basis-full", r === "horizontal" ? "pl-4" : "pt-4", e),
        ...t
    })
}
);
qg.displayName = "CarouselItem";
const Jg = b.forwardRef( ({className: e, variant: t="outline", size: n="icon", ...r}, o) => {
    const {orientation: s, scrollPrev: i, canScrollPrev: l} = Rl();
    return c.jsxs(uo, {
        ref: o,
        variant: t,
        size: n,
        className: mt("absolute  h-8 w-8 rounded-full", s === "horizontal" ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", e),
        disabled: !l,
        onClick: i,
        ...r,
        children: [c.jsx(Px, {
            className: "h-4 w-4"
        }), c.jsx("span", {
            className: "sr-only",
            children: "Previous slide"
        })]
    })
}
);
Jg.displayName = "CarouselPrevious";
const Zg = b.forwardRef( ({className: e, variant: t="outline", size: n="icon", ...r}, o) => {
    const {orientation: s, scrollNext: i, canScrollNext: l} = Rl();
    return c.jsxs(uo, {
        ref: o,
        variant: t,
        size: n,
        className: mt("absolute h-8 w-8 rounded-full", s === "horizontal" ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", e),
        disabled: !l,
        onClick: i,
        ...r,
        children: [c.jsx(Tx, {
            className: "h-4 w-4"
        }), c.jsx("span", {
            className: "sr-only",
            children: "Next slide"
        })]
    })
}
);
Zg.displayName = "CarouselNext";
const Bf = [{
    id: "img-1",
    src: "/lovable-uploads/9d788c3f-c2c5-4fbf-8e14-c6cc71efd984.png",
    alt: "School of Thought trophy presentation"
}, {
    id: "img-2",
    src: "/lovable-uploads/e6a7520d-2928-4901-a7ba-cf96cf95a196.png",
    alt: "School of Thought award ceremony with light bulb trophy"
}, {
    id: "img-3",
    src: "/lovable-uploads/319127fd-5a21-40f7-a77f-5ee57f87f9e4.png",
    alt: "Team with medals at award ceremony"
}, {
    id: "img-4",
    src: "/lovable-uploads/e4bbc562-4d3b-40da-9cd5-f2d42e6c9e33.png",
    alt: "Presentation at Stand with Crypto event"
}, {
    id: "img-5",
    src: "/lovable-uploads/c88f9632-6bf1-41a3-ac38-cf58c997ee16.png",
    alt: "Team presenting to large audience"
}, {
    id: "img-6",
    src: "/lovable-uploads/18545c3f-6e3e-41dc-a280-918aa12ad7e8.png",
    alt: "Presenting creative work on screen"
}, {
    id: "img-7",
    src: "/lovable-uploads/b8be820d-228c-4afa-a04d-5fc9f04b44b2.png",
    alt: "Winner announcement at School of Thought event"
}, {
    id: "img-8",
    src: "/lovable-uploads/5ae23736-ccc2-481d-9ab7-efc61ef14b43.png",
    alt: "School of Thought Leeds 2024 Winner announcement"
}, {
    id: "img-9",
    src: "/lovable-uploads/7c2ba2cd-0e5f-4ccd-8120-b799f08c1ecc.png",
    alt: "Best Art Direction Award shortlist presentation"
}]
  , GE = () => {
    const [e,t] = b.useState(!1)
      , n = jl()
      , r = () => {
        setTimeout( () => {
            t(!0)
        }
        , 300)
    }
    ;
    return c.jsxs("div", {
        className: "min-h-screen bg-black text-white",
        children: [c.jsx(Sr, {}), c.jsx("main", {
            className: "pt-20 px-6 pb-10 flex flex-col items-center justify-center min-h-[calc(100vh-60px)]",
            children: c.jsx("div", {
                className: "max-w-3xl mx-auto py-0 my-[33px]",
                children: e ? c.jsxs(c.Fragment, {
                    children: [c.jsxs("button", {
                        onClick: () => {
                            t(!1)
                        }
                        ,
                        className: "mb-8 flex items-center text-sm font-medium hover:underline",
                        children: [c.jsx("svg", {
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            className: "mr-1",
                            children: c.jsx("path", {
                                d: "M19 12H5M5 12L12 19M5 12L12 5",
                                stroke: "white",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        }), "Back to awards shelf"]
                    }), c.jsxs("div", {
                        className: "space-y-8",
                        children: [c.jsxs("div", {
                            className: "bg-white p-6 text-black relative py-[36px]",
                            children: [c.jsx("div", {
                                className: "absolute top-4 right-4 w-16 h-16",
                                children: c.jsx("img", {
                                    src: "/lovable-uploads/62467c94-dcd7-437a-92af-7341d0035449.png",
                                    alt: "D&AD New Blood",
                                    className: "w-full object-contain"
                                })
                            }), c.jsxs("div", {
                                className: "space-y-3 pr-20",
                                children: [c.jsx("h2", {
                                    className: "text-xl font-bold",
                                    children: "D&AD NEW BLOOD: THE PORTFOLIOS"
                                }), c.jsx("div", {
                                    children: c.jsx("p", {
                                        className: "text-sm font-medium",
                                        children: "2025 Winner"
                                    })
                                }), c.jsx("p", {
                                    className: "text-sm",
                                    children: "The Portfolios competition recognises excellent portfolio websites across a number of disciplines, highlighting the creatives to watch out for. I am so pleased for this website to be one of the winners!"
                                })]
                            })]
                        }), c.jsxs("div", {
                            className: "bg-white p-6 text-black relative py-[36px]",
                            children: [c.jsx("div", {
                                className: "absolute top-4 right-4 w-16 h-16",
                                children: c.jsx("img", {
                                    src: "/lovable-uploads/64396d33-13c0-4d90-b029-c46aeff7a1d8.png",
                                    alt: "School of Thought",
                                    className: "w-full object-contain"
                                })
                            }), c.jsxs("div", {
                                className: "space-y-3 pr-20",
                                children: [c.jsx("h2", {
                                    className: "text-xl font-bold",
                                    children: "SCHOOL OF THOUGHT"
                                }), c.jsxs("div", {
                                    className: "space-y-1",
                                    children: [c.jsx("p", {
                                        className: "text-sm font-medium",
                                        children: "Overall Winner 2024"
                                    }), c.jsx("p", {
                                        className: "text-sm font-medium",
                                        children: "Copywriting Award Winner"
                                    }), c.jsx("p", {
                                        className: "text-sm font-medium",
                                        children: "Art Direction Award Runner Up"
                                    })]
                                }), c.jsx("p", {
                                    className: "text-sm",
                                    children: "School Of Thought is an intensive 12-week competition, hosted by agencies in the North, for everyone of any level of experience who wants to flex their creative muscles by developing and pitching big ideas... And I won!"
                                })]
                            })]
                        }), c.jsxs("div", {
                            className: "bg-white p-6 text-black relative",
                            children: [c.jsx("div", {
                                className: "absolute top-4 right-4 w-9 h-9",
                                children: c.jsx("div", {
                                    className: "text-2xl font-bold",
                                    children: "🦁"
                                })
                            }), c.jsxs("div", {
                                className: "space-y-3 pr-20",
                                children: [c.jsx("h2", {
                                    className: "text-xl font-bold",
                                    children: "FUTURE LIONS"
                                }), c.jsx("div", {
                                    children: c.jsx("p", {
                                        className: "text-sm font-medium",
                                        children: "Shortlisted 2025"
                                    })
                                }), c.jsx("p", {
                                    className: "text-sm",
                                    children: "Future Lions is AKQA's annual initiative that celebrates bold and progressive ideas from students all over the world, where winners are celebrated on stage at the Palais des Festivals, Cannes."
                                }), c.jsx(uo, {
                                    onClick: () => n("/phreshness-detector"),
                                    variant: "outline",
                                    className: "mt-3 text-black border-black hover:bg-black hover:text-white",
                                    children: "View my shortlisted work here"
                                })]
                            })]
                        }), c.jsxs("div", {
                            className: "bg-white p-6 text-black relative",
                            children: [c.jsx("div", {
                                className: "absolute top-4 right-4 w-9 h-9",
                                children: c.jsx("img", {
                                    src: "/lovable-uploads/5e2f75ef-4358-44dd-b808-0b643b88e175.png",
                                    alt: "Two+Two",
                                    className: "w-full object-contain"
                                })
                            }), c.jsxs("div", {
                                className: "space-y-3 pr-20",
                                children: [c.jsx("h2", {
                                    className: "text-xl font-bold",
                                    children: "TWO+TWO"
                                }), c.jsx("div", {
                                    children: c.jsx("p", {
                                        className: "text-sm font-medium",
                                        children: "2nd Place Winner 2024"
                                    })
                                }), c.jsx("p", {
                                    className: "text-sm",
                                    children: "Two+Two is a one-day event where students come together to crack a day brief. The twist? They have never met their team before. I attended in 2024 and with my team, achieved 2nd place!​"
                                })]
                            })]
                        }), c.jsxs("div", {
                            className: "mt-16 pt-8 border-t border-white",
                            children: [c.jsxs("div", {
                                className: "flex items-center gap-2 mb-8",
                                children: [c.jsx(Ax, {
                                    className: "w-6 h-6"
                                }), c.jsx("h2", {
                                    className: "text-2xl md:text-3xl font-bold",
                                    children: "GALLERY"
                                })]
                            }), c.jsx("div", {
                                className: "hidden md:grid grid-cols-3 gap-4",
                                children: Bf.map(o => c.jsx("div", {
                                    className: "overflow-hidden bg-neutral-900 aspect-square",
                                    children: c.jsx("img", {
                                        src: o.src,
                                        alt: o.alt,
                                        className: "w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    })
                                }, o.id))
                            }), c.jsx("div", {
                                className: "md:hidden",
                                children: c.jsxs(Gg, {
                                    children: [c.jsx(Xg, {
                                        children: Bf.map(o => c.jsx(qg, {
                                            className: "md:basis-1/2 lg:basis-1/3",
                                            children: c.jsx("div", {
                                                className: "overflow-hidden bg-neutral-900 aspect-square",
                                                children: c.jsx("img", {
                                                    src: o.src,
                                                    alt: o.alt,
                                                    className: "w-full h-full object-cover"
                                                })
                                            })
                                        }, o.id))
                                    }), c.jsxs("div", {
                                        className: "flex justify-center gap-2 mt-4",
                                        children: [c.jsx(Jg, {
                                            className: "static translate-y-0 translate-x-0"
                                        }), c.jsx(Zg, {
                                            className: "static translate-y-0 translate-x-0"
                                        })]
                                    })]
                                })
                            })]
                        })]
                    })]
                }) : c.jsxs(c.Fragment, {
                    children: [c.jsx("div", {
                        className: "relative flex justify-center cursor-pointer transition-all duration-300 hover:scale-105",
                        onClick: r,
                        children: c.jsx("img", {
                            src: "/lovable-uploads/0f0be418-8a61-43e9-a31f-db1f46a1d830.png",
                            alt: "Awards shelf with trophies and certificates",
                            className: "w-full max-w-lg"
                        })
                    }), c.jsx("div", {
                        className: "text-center mt-8 text-lg opacity-80",
                        children: c.jsx("p", {
                            className: "text-xs",
                            children: "^ Click ^"
                        })
                    })]
                })
            })
        })]
    })
}
  , XE = () => c.jsxs("div", {
    className: "min-h-screen bg-white text-black",
    children: [c.jsx(Sr, {}), c.jsx("section", {
        className: "relative",
        children: c.jsxs("div", {
            className: "w-full h-[40vh] md:h-[50vh] relative overflow-hidden",
            children: [c.jsx("img", {
                src: "/lovable-uploads/c6391623-03f1-44cf-8dd8-6492a5dd8d6d.png",
                alt: "Scenic coastline view",
                className: "absolute inset-0 w-full h-full object-cover"
            }), c.jsx("div", {
                className: "absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center",
                children: c.jsx("h1", {
                    className: "text-7xl md:text-9xl font-bold text-white",
                    children: "ABOUT ME"
                })
            }), c.jsx("div", {
                className: "absolute -bottom-1 left-0 right-0",
                children: c.jsx("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 1440 120",
                    fill: "#ffffff",
                    preserveAspectRatio: "none",
                    children: c.jsx("path", {
                        d: "M0,64L80,69.3C160,75,320,85,480,90.7C640,96,800,96,960,85.3C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
                    })
                })
            })]
        })
    }), c.jsx("main", {
        className: "px-6 pb-24 bg-white",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto",
            children: [c.jsxs("div", {
                className: "py-16",
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-bold mb-8 text-black",
                    children: "MY APPROACH"
                }), c.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-8 items-center",
                    children: [c.jsxs("div", {
                        className: "space-y-6 text-lg text-black",
                        children: [c.jsx("p", {
                            children: "I’m a creative who loves big, disruptive ideas that make people feel something. A laugh, a lump in the throat, or just a weird little moment that sticks. Creating has always been my way of expressing what I care about and it’s what’s driving me to build a career doing just that."
                        }), c.jsx("p", {
                            children: "What makes me, me? I’m from a seaside town where the biggest thrill is watching seagulls steal chips. I spend any spare time writing a children’s picture book, all while listening to my 'relaxing' tunes, (probably death metal). I’m a Doctor Who nerd, a late-night drive lover, and I never say no to a cheeky sausage roll for lunch. When I’m not lost in a book or picking up a new hobby, I’m itching to trade sea air for something new (and hopefully less damp)."
                        })]
                    }), c.jsx("div", {
                        className: "flex justify-center",
                        children: c.jsx("div", {
                            className: "rounded-full overflow-hidden border-4 border-black w-64 h-64",
                            children: c.jsx("img", {
                                src: "/lovable-uploads/5318324b-19ec-4a84-951f-0a70a0bbda61.jpg",
                                alt: "Portrait",
                                className: "w-full h-full object-cover"
                            })
                        })
                    })]
                })]
            }), c.jsxs("div", {
                className: "py-10",
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-bold mb-8 text-black",
                    children: "AGENCY EXPERIENCE"
                }), c.jsx("div", {
                    className: "space-y-6 text-lg text-black",
                    children: c.jsx("p", {
                        children: "Throughout university, I've had the privilege of working with some of the UK's most innovative and creative agencies. Spot yours on this list?"
                    })
                })]
            }), c.jsxs("div", {
                className: "mt-8 mb-20",
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-bold mb-8 text-black",
                    children: "AGENCIES I'VE WORKED WITH"
                }), c.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                    children: [c.jsx("div", {
                        className: "bg-white",
                        children: c.jsx("div", {
                            className: "h-full flex items-center justify-center",
                            children: c.jsx("img", {
                                src: "/lovable-uploads/c57f5cb0-77f9-4c88-b7ba-adef58440f34.png",
                                alt: "UK Map with Agency Locations",
                                className: "max-w-full h-auto"
                            })
                        })
                    }), c.jsx("div", {
                        className: "bg-white text-black",
                        children: c.jsxs("div", {
                            className: "space-y-6",
                            children: [c.jsxs("div", {
                                children: [c.jsx("h3", {
                                    className: "text-xl font-bold mb-2",
                                    children: "London"
                                }), c.jsx("p", {
                                    children: "AKQA, Leo Burnett, Ogilvy, Anomaly"
                                })]
                            }), c.jsxs("div", {
                                children: [c.jsx("h3", {
                                    className: "text-xl font-bold mb-2",
                                    children: "Leeds"
                                }), c.jsx("p", {
                                    children: "McCann, Propaganda, Creative Race, IMA, Jaywing, Finn Communications, Gold79, Tall, Ponderosa, We Are Syn, Principles, PHA Group"
                                })]
                            }), c.jsxs("div", {
                                children: [c.jsx("h3", {
                                    className: "text-xl font-bold mb-2",
                                    children: "Manchester"
                                }), c.jsx("p", {
                                    children: "TBWA, Zeal, McCann, Havas LYNX, Social Chain"
                                })]
                            }), c.jsxs("div", {
                                children: [c.jsx("h3", {
                                    className: "text-xl font-bold mb-2",
                                    children: "Liverpool"
                                }), c.jsx("p", {
                                    children: "Continuous"
                                })]
                            }), c.jsxs("div", {
                                children: [c.jsx("h3", {
                                    className: "text-xl font-bold mb-2",
                                    children: "Newcastle"
                                }), c.jsx("p", {
                                    children: "Drummond Central"
                                })]
                            }), c.jsxs("div", {
                                children: [c.jsx("h3", {
                                    className: "text-xl font-bold mb-2",
                                    children: "Huddersfield"
                                }), c.jsx("p", {
                                    children: "Sharp"
                                })]
                            })]
                        })
                    })]
                })]
            }), c.jsxs("div", {
                className: "mx-auto w-full border-t border-gray-200 pt-12 pb-8",
                children: [c.jsx("h2", {
                    className: "font-bold mb-8 text-center text-xl text-black",
                    children: "DROP ME A MESSAGE"
                }), c.jsxs("div", {
                    className: "flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto",
                    children: [c.jsx("div", {
                        className: "w-24 h-24 md:w-32 md:h-32",
                        children: c.jsx("div", {
                            className: "rounded-full overflow-hidden border-2 border-black h-full w-full",
                            children: c.jsx("img", {
                                src: "/lovable-uploads/5318324b-19ec-4a84-951f-0a70a0bbda61.jpg",
                                alt: "Portrait",
                                className: "w-full h-full object-cover"
                            })
                        })
                    }), c.jsxs("div", {
                        className: "flex flex-col md:flex-row gap-8 items-center",
                        children: [c.jsx("p", {
                            className: "text-lg text-black",
                            children: "Enough about me, I'd love to hear from you! So, if you want to chat through any work or just want to say hi, I would love to connect!"
                        }), c.jsxs("div", {
                            className: "flex flex-col gap-3",
                            children: [c.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [c.jsx(Lx, {
                                    className: "h-6 w-6"
                                }), c.jsx("a", {
                                    href: "mailto:Katy.hartley@me.com",
                                    className: "text-lg hover:underline",
                                    children: "Katy.hartley@me.com"
                                })]
                            }), c.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [c.jsx(Wi, {
                                    className: "h-6 w-6"
                                }), c.jsx("a", {
                                    href: "http://linkedin.com/in/katy-hartley-5a5a2b180",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-lg hover:underline",
                                    children: "linkedin.com/in/katy-hartley-5a5a2b180"
                                })]
                            })]
                        })]
                    })]
                })]
            })]
        })
    }), c.jsx("footer", {
        className: "px-6 bg-white text-black border-t border-black py-[27px]",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto flex flex-col md:flex-row justify-between",
            children: [c.jsx("div", {}), c.jsx("div", {
                className: "mt-6 md:mt-0",
                children: c.jsxs("p", {
                    className: "text-sm",
                    children: ["© ", new Date().getFullYear(), " All rights reserved"]
                })
            })]
        })
    })]
})
  , qE = () => c.jsxs("div", {
    className: "min-h-screen bg-white text-black",
    children: [c.jsx(Sr, {}), c.jsx("main", {
        className: "pt-24 px-6 pb-10",
        children: c.jsxs("div", {
            className: "max-w-4xl mx-auto",
            children: [c.jsx("h1", {
                className: "text-4xl font-bold mb-8 py-[24px] md:text-7xl",
                children: "THE PHRESHNESS DETECTOR"
            }), c.jsxs("div", {
                className: "mb-8",
                children: [c.jsx("p", {
                    className: "leading-relaxed text-base py-0",
                    children: "Brief: Connect an audience to a product or service from a brand you choose in a way that wasn't possible three years ago."
                }), c.jsx("p", {
                    className: "leading-relaxed text-base py-0 mt-4",
                    children: "Solution: A Cravendale bottle that combines technology and creativity to help reduce milk waste. The built-in pHreshness detector alerts people when their milk is still good to drink, helping prevent the 490 million pints wasted every year."
                })]
            }), c.jsx("div", {
                className: "w-full mb-8",
                children: c.jsx("img", {
                    src: "/lovable-uploads/0064ae7c-1ac5-487a-a759-af879645a2ab.png",
                    alt: "pHreshness Detector product showcase showing Cravendale milk bottle with freshness indicator and Future Lions award recognition",
                    className: "w-full rounded-lg"
                })
            }), c.jsx("div", {
                className: "aspect-video w-full mb-8",
                children: c.jsx("iframe", {
                    width: "100%",
                    height: "100%",
                    src: "https://www.youtube.com/embed/37L2vJibnOY?si=YfUMPmuOb6ASEVHn",
                    title: "The pHreshness Detector",
                    frameBorder: "0",
                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                    allowFullScreen: !0,
                    className: "rounded-lg"
                })
            })]
        })
    })]
})
  , JE = new Ub
  , ZE = () => c.jsx(Hb, {
    client: JE,
    children: c.jsxs(xb, {
        children: [c.jsx(vw, {}), c.jsx(Qw, {}), c.jsx($S, {
            children: c.jsxs(LS, {
                children: [c.jsx($t, {
                    path: "/",
                    element: c.jsx(HS, {})
                }), c.jsx($t, {
                    path: "/landing",
                    element: c.jsx(KS, {})
                }), c.jsx($t, {
                    path: "/portfolio",
                    element: c.jsx(GS, {})
                }), c.jsx($t, {
                    path: "/about",
                    element: c.jsx(XE, {})
                }), c.jsx($t, {
                    path: "/contact",
                    element: c.jsx(YS, {})
                }), c.jsx($t, {
                    path: "/portfolio/:id",
                    element: c.jsx(pE, {})
                }), c.jsx($t, {
                    path: "/awards",
                    element: c.jsx(GE, {})
                }), c.jsx($t, {
                    path: "/phreshness-detector",
                    element: c.jsx(qE, {})
                }), c.jsx($t, {
                    path: "*",
                    element: c.jsx(hE, {})
                })]
            })
        })]
    })
});
um(document.getElementById("root")).render(c.jsx(ZE, {}));
