function dd(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != 'string' && !Array.isArray(r)) {
      for (const l in r)
        if (l !== 'default' && !(l in e)) {
          const i = Object.getOwnPropertyDescriptor(r, l);
          i && Object.defineProperty(e, l, i.get ? i : { enumerable: !0, get: () => r[l] });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }));
}
(function () {
  const t = document.createElement('link').relList;
  if (t && t.supports && t.supports('modulepreload')) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver(l => {
    for (const i of l)
      if (i.type === 'childList')
        for (const o of i.addedNodes) o.tagName === 'LINK' && o.rel === 'modulepreload' && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const i = {};
    return (
      l.integrity && (i.integrity = l.integrity),
      l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === 'use-credentials'
        ? (i.credentials = 'include')
        : l.crossOrigin === 'anonymous'
          ? (i.credentials = 'omit')
          : (i.credentials = 'same-origin'),
      i
    );
  }
  function r(l) {
    if (l.ep) return;
    l.ep = !0;
    const i = n(l);
    fetch(l.href, i);
  }
})();
function fd(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default') ? e.default : e;
}
var La = { exports: {} },
  gl = {},
  Ta = { exports: {} },
  M = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ur = Symbol.for('react.element'),
  pd = Symbol.for('react.portal'),
  hd = Symbol.for('react.fragment'),
  md = Symbol.for('react.strict_mode'),
  yd = Symbol.for('react.profiler'),
  vd = Symbol.for('react.provider'),
  gd = Symbol.for('react.context'),
  xd = Symbol.for('react.forward_ref'),
  wd = Symbol.for('react.suspense'),
  Sd = Symbol.for('react.memo'),
  kd = Symbol.for('react.lazy'),
  ps = Symbol.iterator;
function Nd(e) {
  return e === null || typeof e != 'object'
    ? null
    : ((e = (ps && e[ps]) || e['@@iterator']), typeof e == 'function' ? e : null);
}
var za = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Ra = Object.assign,
  Ma = {};
function hn(e, t, n) {
  ((this.props = e), (this.context = t), (this.refs = Ma), (this.updater = n || za));
}
hn.prototype.isReactComponent = {};
hn.prototype.setState = function (e, t) {
  if (typeof e != 'object' && typeof e != 'function' && e != null)
    throw Error(
      'setState(...): takes an object of state variables to update or a function which returns an object of state variables.'
    );
  this.updater.enqueueSetState(this, e, t, 'setState');
};
hn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, 'forceUpdate');
};
function Oa() {}
Oa.prototype = hn.prototype;
function fo(e, t, n) {
  ((this.props = e), (this.context = t), (this.refs = Ma), (this.updater = n || za));
}
var po = (fo.prototype = new Oa());
po.constructor = fo;
Ra(po, hn.prototype);
po.isPureReactComponent = !0;
var hs = Array.isArray,
  Ia = Object.prototype.hasOwnProperty,
  ho = { current: null },
  Da = { key: !0, ref: !0, __self: !0, __source: !0 };
function Fa(e, t, n) {
  var r,
    l = {},
    i = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (i = '' + t.key), t))
      Ia.call(t, r) && !Da.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
    l.children = u;
  }
  if (e && e.defaultProps) for (r in ((s = e.defaultProps), s)) l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: ur, type: e, key: i, ref: o, props: l, _owner: ho.current };
}
function Cd(e, t) {
  return { $$typeof: ur, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function mo(e) {
  return typeof e == 'object' && e !== null && e.$$typeof === ur;
}
function jd(e) {
  var t = { '=': '=0', ':': '=2' };
  return (
    '$' +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var ms = /\/+/g;
function Vl(e, t) {
  return typeof e == 'object' && e !== null && e.key != null ? jd('' + e.key) : t.toString(36);
}
function Mr(e, t, n, r, l) {
  var i = typeof e;
  (i === 'undefined' || i === 'boolean') && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (i) {
      case 'string':
      case 'number':
        o = !0;
        break;
      case 'object':
        switch (e.$$typeof) {
          case ur:
          case pd:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (l = l(o)),
      (e = r === '' ? '.' + Vl(o, 0) : r),
      hs(l)
        ? ((n = ''),
          e != null && (n = e.replace(ms, '$&/') + '/'),
          Mr(l, t, n, '', function (c) {
            return c;
          }))
        : l != null &&
          (mo(l) &&
            (l = Cd(
              l,
              n +
                (!l.key || (o && o.key === l.key) ? '' : ('' + l.key).replace(ms, '$&/') + '/') +
                e
            )),
          t.push(l)),
      1
    );
  if (((o = 0), (r = r === '' ? '.' : r + ':'), hs(e)))
    for (var s = 0; s < e.length; s++) {
      i = e[s];
      var u = r + Vl(i, s);
      o += Mr(i, t, n, u, l);
    }
  else if (((u = Nd(e)), typeof u == 'function'))
    for (e = u.call(e), s = 0; !(i = e.next()).done; )
      ((i = i.value), (u = r + Vl(i, s++)), (o += Mr(i, t, n, u, l)));
  else if (i === 'object')
    throw (
      (t = String(e)),
      Error(
        'Objects are not valid as a React child (found: ' +
          (t === '[object Object]' ? 'object with keys {' + Object.keys(e).join(', ') + '}' : t) +
          '). If you meant to render a collection of children, use an array instead.'
      )
    );
  return o;
}
function yr(e, t, n) {
  if (e == null) return e;
  var r = [],
    l = 0;
  return (
    Mr(e, r, '', '', function (i) {
      return t.call(n, i, l++);
    }),
    r
  );
}
function Ed(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) && ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) && ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ce = { current: null },
  Or = { transition: null },
  Pd = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Or, ReactCurrentOwner: ho };
function Ua() {
  throw Error('act(...) is not supported in production builds of React.');
}
M.Children = {
  map: yr,
  forEach: function (e, t, n) {
    yr(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      yr(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      yr(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!mo(e))
      throw Error('React.Children.only expected to receive a single React element child.');
    return e;
  },
};
M.Component = hn;
M.Fragment = hd;
M.Profiler = yd;
M.PureComponent = fo;
M.StrictMode = md;
M.Suspense = wd;
M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Pd;
M.act = Ua;
M.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      'React.cloneElement(...): The argument must be a React element, but you passed ' + e + '.'
    );
  var r = Ra({}, e.props),
    l = e.key,
    i = e.ref,
    o = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((i = t.ref), (o = ho.current)),
      t.key !== void 0 && (l = '' + t.key),
      e.type && e.type.defaultProps)
    )
      var s = e.type.defaultProps;
    for (u in t)
      Ia.call(t, u) &&
        !Da.hasOwnProperty(u) &&
        (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
    r.children = s;
  }
  return { $$typeof: ur, type: e.type, key: l, ref: i, props: r, _owner: o };
};
M.createContext = function (e) {
  return (
    (e = {
      $$typeof: gd,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: vd, _context: e }),
    (e.Consumer = e)
  );
};
M.createElement = Fa;
M.createFactory = function (e) {
  var t = Fa.bind(null, e);
  return ((t.type = e), t);
};
M.createRef = function () {
  return { current: null };
};
M.forwardRef = function (e) {
  return { $$typeof: xd, render: e };
};
M.isValidElement = mo;
M.lazy = function (e) {
  return { $$typeof: kd, _payload: { _status: -1, _result: e }, _init: Ed };
};
M.memo = function (e, t) {
  return { $$typeof: Sd, type: e, compare: t === void 0 ? null : t };
};
M.startTransition = function (e) {
  var t = Or.transition;
  Or.transition = {};
  try {
    e();
  } finally {
    Or.transition = t;
  }
};
M.unstable_act = Ua;
M.useCallback = function (e, t) {
  return ce.current.useCallback(e, t);
};
M.useContext = function (e) {
  return ce.current.useContext(e);
};
M.useDebugValue = function () {};
M.useDeferredValue = function (e) {
  return ce.current.useDeferredValue(e);
};
M.useEffect = function (e, t) {
  return ce.current.useEffect(e, t);
};
M.useId = function () {
  return ce.current.useId();
};
M.useImperativeHandle = function (e, t, n) {
  return ce.current.useImperativeHandle(e, t, n);
};
M.useInsertionEffect = function (e, t) {
  return ce.current.useInsertionEffect(e, t);
};
M.useLayoutEffect = function (e, t) {
  return ce.current.useLayoutEffect(e, t);
};
M.useMemo = function (e, t) {
  return ce.current.useMemo(e, t);
};
M.useReducer = function (e, t, n) {
  return ce.current.useReducer(e, t, n);
};
M.useRef = function (e) {
  return ce.current.useRef(e);
};
M.useState = function (e) {
  return ce.current.useState(e);
};
M.useSyncExternalStore = function (e, t, n) {
  return ce.current.useSyncExternalStore(e, t, n);
};
M.useTransition = function () {
  return ce.current.useTransition();
};
M.version = '18.3.1';
Ta.exports = M;
var S = Ta.exports;
const $a = fd(S),
  _d = dd({ __proto__: null, default: $a }, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ld = S,
  Td = Symbol.for('react.element'),
  zd = Symbol.for('react.fragment'),
  Rd = Object.prototype.hasOwnProperty,
  Md = Ld.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Od = { key: !0, ref: !0, __self: !0, __source: !0 };
function Aa(e, t, n) {
  var r,
    l = {},
    i = null,
    o = null;
  (n !== void 0 && (i = '' + n),
    t.key !== void 0 && (i = '' + t.key),
    t.ref !== void 0 && (o = t.ref));
  for (r in t) Rd.call(t, r) && !Od.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in ((t = e.defaultProps), t)) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Td, type: e, key: i, ref: o, props: l, _owner: Md.current };
}
gl.Fragment = zd;
gl.jsx = Aa;
gl.jsxs = Aa;
La.exports = gl;
var a = La.exports,
  Ba = { exports: {} },
  ke = {},
  Va = { exports: {} },
  Wa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(E, T) {
    var R = E.length;
    E.push(T);
    e: for (; 0 < R; ) {
      var K = (R - 1) >>> 1,
        q = E[K];
      if (0 < l(q, T)) ((E[K] = T), (E[R] = q), (R = K));
      else break e;
    }
  }
  function n(E) {
    return E.length === 0 ? null : E[0];
  }
  function r(E) {
    if (E.length === 0) return null;
    var T = E[0],
      R = E.pop();
    if (R !== T) {
      E[0] = R;
      e: for (var K = 0, q = E.length, hr = q >>> 1; K < hr; ) {
        var kt = 2 * (K + 1) - 1,
          Bl = E[kt],
          Nt = kt + 1,
          mr = E[Nt];
        if (0 > l(Bl, R))
          Nt < q && 0 > l(mr, Bl)
            ? ((E[K] = mr), (E[Nt] = R), (K = Nt))
            : ((E[K] = Bl), (E[kt] = R), (K = kt));
        else if (Nt < q && 0 > l(mr, R)) ((E[K] = mr), (E[Nt] = R), (K = Nt));
        else break e;
      }
    }
    return T;
  }
  function l(E, T) {
    var R = E.sortIndex - T.sortIndex;
    return R !== 0 ? R : E.id - T.id;
  }
  if (typeof performance == 'object' && typeof performance.now == 'function') {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var o = Date,
      s = o.now();
    e.unstable_now = function () {
      return o.now() - s;
    };
  }
  var u = [],
    c = [],
    p = 1,
    h = null,
    y = 3,
    g = !1,
    x = !1,
    w = !1,
    N = typeof setTimeout == 'function' ? setTimeout : null,
    f = typeof clearTimeout == 'function' ? clearTimeout : null,
    d = typeof setImmediate < 'u' ? setImmediate : null;
  typeof navigator < 'u' &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(E) {
    for (var T = n(c); T !== null; ) {
      if (T.callback === null) r(c);
      else if (T.startTime <= E) (r(c), (T.sortIndex = T.expirationTime), t(u, T));
      else break;
      T = n(c);
    }
  }
  function v(E) {
    if (((w = !1), m(E), !x))
      if (n(u) !== null) ((x = !0), $l(C));
      else {
        var T = n(c);
        T !== null && Al(v, T.startTime - E);
      }
  }
  function C(E, T) {
    ((x = !1), w && ((w = !1), f(L), (L = -1)), (g = !0));
    var R = y;
    try {
      for (m(T), h = n(u); h !== null && (!(h.expirationTime > T) || (E && !ve())); ) {
        var K = h.callback;
        if (typeof K == 'function') {
          ((h.callback = null), (y = h.priorityLevel));
          var q = K(h.expirationTime <= T);
          ((T = e.unstable_now()),
            typeof q == 'function' ? (h.callback = q) : h === n(u) && r(u),
            m(T));
        } else r(u);
        h = n(u);
      }
      if (h !== null) var hr = !0;
      else {
        var kt = n(c);
        (kt !== null && Al(v, kt.startTime - T), (hr = !1));
      }
      return hr;
    } finally {
      ((h = null), (y = R), (g = !1));
    }
  }
  var P = !1,
    _ = null,
    L = -1,
    B = 5,
    z = -1;
  function ve() {
    return !(e.unstable_now() - z < B);
  }
  function wn() {
    if (_ !== null) {
      var E = e.unstable_now();
      z = E;
      var T = !0;
      try {
        T = _(!0, E);
      } finally {
        T ? Sn() : ((P = !1), (_ = null));
      }
    } else P = !1;
  }
  var Sn;
  if (typeof d == 'function')
    Sn = function () {
      d(wn);
    };
  else if (typeof MessageChannel < 'u') {
    var fs = new MessageChannel(),
      cd = fs.port2;
    ((fs.port1.onmessage = wn),
      (Sn = function () {
        cd.postMessage(null);
      }));
  } else
    Sn = function () {
      N(wn, 0);
    };
  function $l(E) {
    ((_ = E), P || ((P = !0), Sn()));
  }
  function Al(E, T) {
    L = N(function () {
      E(e.unstable_now());
    }, T);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (E) {
      E.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      x || g || ((x = !0), $l(C));
    }),
    (e.unstable_forceFrameRate = function (E) {
      0 > E || 125 < E
        ? console.error(
            'forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported'
          )
        : (B = 0 < E ? Math.floor(1e3 / E) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return y;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(u);
    }),
    (e.unstable_next = function (E) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var T = 3;
          break;
        default:
          T = y;
      }
      var R = y;
      y = T;
      try {
        return E();
      } finally {
        y = R;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (E, T) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var R = y;
      y = E;
      try {
        return T();
      } finally {
        y = R;
      }
    }),
    (e.unstable_scheduleCallback = function (E, T, R) {
      var K = e.unstable_now();
      switch (
        (typeof R == 'object' && R !== null
          ? ((R = R.delay), (R = typeof R == 'number' && 0 < R ? K + R : K))
          : (R = K),
        E)
      ) {
        case 1:
          var q = -1;
          break;
        case 2:
          q = 250;
          break;
        case 5:
          q = 1073741823;
          break;
        case 4:
          q = 1e4;
          break;
        default:
          q = 5e3;
      }
      return (
        (q = R + q),
        (E = {
          id: p++,
          callback: T,
          priorityLevel: E,
          startTime: R,
          expirationTime: q,
          sortIndex: -1,
        }),
        R > K
          ? ((E.sortIndex = R),
            t(c, E),
            n(u) === null && E === n(c) && (w ? (f(L), (L = -1)) : (w = !0), Al(v, R - K)))
          : ((E.sortIndex = q), t(u, E), x || g || ((x = !0), $l(C))),
        E
      );
    }),
    (e.unstable_shouldYield = ve),
    (e.unstable_wrapCallback = function (E) {
      var T = y;
      return function () {
        var R = y;
        y = T;
        try {
          return E.apply(this, arguments);
        } finally {
          y = R;
        }
      };
    }));
})(Wa);
Va.exports = Wa;
var Id = Va.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Dd = S,
  Se = Id;
function k(e) {
  for (
    var t = 'https://reactjs.org/docs/error-decoder.html?invariant=' + e, n = 1;
    n < arguments.length;
    n++
  )
    t += '&args[]=' + encodeURIComponent(arguments[n]);
  return (
    'Minified React error #' +
    e +
    '; visit ' +
    t +
    ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
  );
}
var Ha = new Set(),
  Hn = {};
function Ft(e, t) {
  (on(e, t), on(e + 'Capture', t));
}
function on(e, t) {
  for (Hn[e] = t, e = 0; e < t.length; e++) Ha.add(t[e]);
}
var Ke = !(
    typeof window > 'u' ||
    typeof window.document > 'u' ||
    typeof window.document.createElement > 'u'
  ),
  mi = Object.prototype.hasOwnProperty,
  Fd =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  ys = {},
  vs = {};
function Ud(e) {
  return mi.call(vs, e) ? !0 : mi.call(ys, e) ? !1 : Fd.test(e) ? (vs[e] = !0) : ((ys[e] = !0), !1);
}
function $d(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case 'function':
    case 'symbol':
      return !0;
    case 'boolean':
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== 'data-' && e !== 'aria-');
    default:
      return !1;
  }
}
function Ad(e, t, n, r) {
  if (t === null || typeof t > 'u' || $d(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function de(e, t, n, r, l, i, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = i),
    (this.removeEmptyString = o));
}
var re = {};
'children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style'
  .split(' ')
  .forEach(function (e) {
    re[e] = new de(e, 0, !1, e, null, !1, !1);
  });
[
  ['acceptCharset', 'accept-charset'],
  ['className', 'class'],
  ['htmlFor', 'for'],
  ['httpEquiv', 'http-equiv'],
].forEach(function (e) {
  var t = e[0];
  re[t] = new de(t, 1, !1, e[1], null, !1, !1);
});
['contentEditable', 'draggable', 'spellCheck', 'value'].forEach(function (e) {
  re[e] = new de(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
['autoReverse', 'externalResourcesRequired', 'focusable', 'preserveAlpha'].forEach(function (e) {
  re[e] = new de(e, 2, !1, e, null, !1, !1);
});
'allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope'
  .split(' ')
  .forEach(function (e) {
    re[e] = new de(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
['checked', 'multiple', 'muted', 'selected'].forEach(function (e) {
  re[e] = new de(e, 3, !0, e, null, !1, !1);
});
['capture', 'download'].forEach(function (e) {
  re[e] = new de(e, 4, !1, e, null, !1, !1);
});
['cols', 'rows', 'size', 'span'].forEach(function (e) {
  re[e] = new de(e, 6, !1, e, null, !1, !1);
});
['rowSpan', 'start'].forEach(function (e) {
  re[e] = new de(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var yo = /[\-:]([a-z])/g;
function vo(e) {
  return e[1].toUpperCase();
}
'accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height'
  .split(' ')
  .forEach(function (e) {
    var t = e.replace(yo, vo);
    re[t] = new de(t, 1, !1, e, null, !1, !1);
  });
'xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type'
  .split(' ')
  .forEach(function (e) {
    var t = e.replace(yo, vo);
    re[t] = new de(t, 1, !1, e, 'http://www.w3.org/1999/xlink', !1, !1);
  });
['xml:base', 'xml:lang', 'xml:space'].forEach(function (e) {
  var t = e.replace(yo, vo);
  re[t] = new de(t, 1, !1, e, 'http://www.w3.org/XML/1998/namespace', !1, !1);
});
['tabIndex', 'crossOrigin'].forEach(function (e) {
  re[e] = new de(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
re.xlinkHref = new de('xlinkHref', 1, !1, 'xlink:href', 'http://www.w3.org/1999/xlink', !0, !1);
['src', 'href', 'action', 'formAction'].forEach(function (e) {
  re[e] = new de(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function go(e, t, n, r) {
  var l = re.hasOwnProperty(t) ? re[t] : null;
  (l !== null
    ? l.type !== 0
    : r || !(2 < t.length) || (t[0] !== 'o' && t[0] !== 'O') || (t[1] !== 'n' && t[1] !== 'N')) &&
    (Ad(t, n, l, r) && (n = null),
    r || l === null
      ? Ud(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, '' + n))
      : l.mustUseProperty
        ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : '') : n)
        : ((t = l.attributeName),
          (r = l.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((l = l.type),
              (n = l === 3 || (l === 4 && n === !0) ? '' : '' + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Ze = Dd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  vr = Symbol.for('react.element'),
  Bt = Symbol.for('react.portal'),
  Vt = Symbol.for('react.fragment'),
  xo = Symbol.for('react.strict_mode'),
  yi = Symbol.for('react.profiler'),
  Ja = Symbol.for('react.provider'),
  Qa = Symbol.for('react.context'),
  wo = Symbol.for('react.forward_ref'),
  vi = Symbol.for('react.suspense'),
  gi = Symbol.for('react.suspense_list'),
  So = Symbol.for('react.memo'),
  et = Symbol.for('react.lazy'),
  Ka = Symbol.for('react.offscreen'),
  gs = Symbol.iterator;
function kn(e) {
  return e === null || typeof e != 'object'
    ? null
    : ((e = (gs && e[gs]) || e['@@iterator']), typeof e == 'function' ? e : null);
}
var J = Object.assign,
  Wl;
function Tn(e) {
  if (Wl === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Wl = (t && t[1]) || '';
    }
  return (
    `
` +
    Wl +
    e
  );
}
var Hl = !1;
function Jl(e, t) {
  if (!e || Hl) return '';
  Hl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, 'props', {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == 'object' && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          r = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == 'string') {
      for (
        var l = c.stack.split(`
`),
          i = r.stack.split(`
`),
          o = l.length - 1,
          s = i.length - 1;
        1 <= o && 0 <= s && l[o] !== i[s];

      )
        s--;
      for (; 1 <= o && 0 <= s; o--, s--)
        if (l[o] !== i[s]) {
          if (o !== 1 || s !== 1)
            do
              if ((o--, s--, 0 > s || l[o] !== i[s])) {
                var u =
                  `
` + l[o].replace(' at new ', ' at ');
                return (
                  e.displayName &&
                    u.includes('<anonymous>') &&
                    (u = u.replace('<anonymous>', e.displayName)),
                  u
                );
              }
            while (1 <= o && 0 <= s);
          break;
        }
    }
  } finally {
    ((Hl = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : '') ? Tn(e) : '';
}
function Bd(e) {
  switch (e.tag) {
    case 5:
      return Tn(e.type);
    case 16:
      return Tn('Lazy');
    case 13:
      return Tn('Suspense');
    case 19:
      return Tn('SuspenseList');
    case 0:
    case 2:
    case 15:
      return ((e = Jl(e.type, !1)), e);
    case 11:
      return ((e = Jl(e.type.render, !1)), e);
    case 1:
      return ((e = Jl(e.type, !0)), e);
    default:
      return '';
  }
}
function xi(e) {
  if (e == null) return null;
  if (typeof e == 'function') return e.displayName || e.name || null;
  if (typeof e == 'string') return e;
  switch (e) {
    case Vt:
      return 'Fragment';
    case Bt:
      return 'Portal';
    case yi:
      return 'Profiler';
    case xo:
      return 'StrictMode';
    case vi:
      return 'Suspense';
    case gi:
      return 'SuspenseList';
  }
  if (typeof e == 'object')
    switch (e.$$typeof) {
      case Qa:
        return (e.displayName || 'Context') + '.Consumer';
      case Ja:
        return (e._context.displayName || 'Context') + '.Provider';
      case wo:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ''),
            (e = e !== '' ? 'ForwardRef(' + e + ')' : 'ForwardRef')),
          e
        );
      case So:
        return ((t = e.displayName || null), t !== null ? t : xi(e.type) || 'Memo');
      case et:
        ((t = e._payload), (e = e._init));
        try {
          return xi(e(t));
        } catch {}
    }
  return null;
}
function Vd(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return 'Cache';
    case 9:
      return (t.displayName || 'Context') + '.Consumer';
    case 10:
      return (t._context.displayName || 'Context') + '.Provider';
    case 18:
      return 'DehydratedFragment';
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ''),
        t.displayName || (e !== '' ? 'ForwardRef(' + e + ')' : 'ForwardRef')
      );
    case 7:
      return 'Fragment';
    case 5:
      return t;
    case 4:
      return 'Portal';
    case 3:
      return 'Root';
    case 6:
      return 'Text';
    case 16:
      return xi(t);
    case 8:
      return t === xo ? 'StrictMode' : 'Mode';
    case 22:
      return 'Offscreen';
    case 12:
      return 'Profiler';
    case 21:
      return 'Scope';
    case 13:
      return 'Suspense';
    case 19:
      return 'SuspenseList';
    case 25:
      return 'TracingMarker';
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == 'function') return t.displayName || t.name || null;
      if (typeof t == 'string') return t;
  }
  return null;
}
function yt(e) {
  switch (typeof e) {
    case 'boolean':
    case 'number':
    case 'string':
    case 'undefined':
      return e;
    case 'object':
      return e;
    default:
      return '';
  }
}
function Ya(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === 'input' && (t === 'checkbox' || t === 'radio');
}
function Wd(e) {
  var t = Ya(e) ? 'checked' : 'value',
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = '' + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < 'u' &&
    typeof n.get == 'function' &&
    typeof n.set == 'function'
  ) {
    var l = n.get,
      i = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (o) {
          ((r = '' + o), i.call(this, o));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = '' + o;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function gr(e) {
  e._valueTracker || (e._valueTracker = Wd(e));
}
function Xa(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = '';
  return (
    e && (r = Ya(e) ? (e.checked ? 'true' : 'false') : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function Jr(e) {
  if (((e = e || (typeof document < 'u' ? document : void 0)), typeof e > 'u')) return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function wi(e, t) {
  var n = t.checked;
  return J({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function xs(e, t) {
  var n = t.defaultValue == null ? '' : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = yt(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled: t.type === 'checkbox' || t.type === 'radio' ? t.checked != null : t.value != null,
    }));
}
function Ga(e, t) {
  ((t = t.checked), t != null && go(e, 'checked', t, !1));
}
function Si(e, t) {
  Ga(e, t);
  var n = yt(t.value),
    r = t.type;
  if (n != null)
    r === 'number'
      ? ((n === 0 && e.value === '') || e.value != n) && (e.value = '' + n)
      : e.value !== '' + n && (e.value = '' + n);
  else if (r === 'submit' || r === 'reset') {
    e.removeAttribute('value');
    return;
  }
  (t.hasOwnProperty('value')
    ? ki(e, t.type, n)
    : t.hasOwnProperty('defaultValue') && ki(e, t.type, yt(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked));
}
function ws(e, t, n) {
  if (t.hasOwnProperty('value') || t.hasOwnProperty('defaultValue')) {
    var r = t.type;
    if (!((r !== 'submit' && r !== 'reset') || (t.value !== void 0 && t.value !== null))) return;
    ((t = '' + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== '' && (e.name = ''),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== '' && (e.name = n));
}
function ki(e, t, n) {
  (t !== 'number' || Jr(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = '' + e._wrapperState.initialValue)
      : e.defaultValue !== '' + n && (e.defaultValue = '' + n));
}
var zn = Array.isArray;
function bt(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t['$' + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      ((l = t.hasOwnProperty('$' + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && r && (e[n].defaultSelected = !0));
  } else {
    for (n = '' + yt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ni(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(k(91));
  return J({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: '' + e._wrapperState.initialValue,
  });
}
function Ss(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(k(92));
      if (zn(n)) {
        if (1 < n.length) throw Error(k(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ''), (n = t));
  }
  e._wrapperState = { initialValue: yt(n) };
}
function Za(e, t) {
  var n = yt(t.value),
    r = yt(t.defaultValue);
  (n != null &&
    ((n = '' + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = '' + r));
}
function ks(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== '' && t !== null && (e.value = t);
}
function qa(e) {
  switch (e) {
    case 'svg':
      return 'http://www.w3.org/2000/svg';
    case 'math':
      return 'http://www.w3.org/1998/Math/MathML';
    default:
      return 'http://www.w3.org/1999/xhtml';
  }
}
function Ci(e, t) {
  return e == null || e === 'http://www.w3.org/1999/xhtml'
    ? qa(t)
    : e === 'http://www.w3.org/2000/svg' && t === 'foreignObject'
      ? 'http://www.w3.org/1999/xhtml'
      : e;
}
var xr,
  ba = (function (e) {
    return typeof MSApp < 'u' && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== 'http://www.w3.org/2000/svg' || 'innerHTML' in e) e.innerHTML = t;
    else {
      for (
        xr = xr || document.createElement('div'),
          xr.innerHTML = '<svg>' + t.valueOf().toString() + '</svg>',
          t = xr.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Jn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var In = {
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
    strokeWidth: !0,
  },
  Hd = ['Webkit', 'ms', 'Moz', 'O'];
Object.keys(In).forEach(function (e) {
  Hd.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (In[t] = In[e]));
  });
});
function eu(e, t, n) {
  return t == null || typeof t == 'boolean' || t === ''
    ? ''
    : n || typeof t != 'number' || t === 0 || (In.hasOwnProperty(e) && In[e])
      ? ('' + t).trim()
      : t + 'px';
}
function tu(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf('--') === 0,
        l = eu(n, t[n], r);
      (n === 'float' && (n = 'cssFloat'), r ? e.setProperty(n, l) : (e[n] = l));
    }
}
var Jd = J(
  { menuitem: !0 },
  {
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
    wbr: !0,
  }
);
function ji(e, t) {
  if (t) {
    if (Jd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(k(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(k(60));
      if (typeof t.dangerouslySetInnerHTML != 'object' || !('__html' in t.dangerouslySetInnerHTML))
        throw Error(k(61));
    }
    if (t.style != null && typeof t.style != 'object') throw Error(k(62));
  }
}
function Ei(e, t) {
  if (e.indexOf('-') === -1) return typeof t.is == 'string';
  switch (e) {
    case 'annotation-xml':
    case 'color-profile':
    case 'font-face':
    case 'font-face-src':
    case 'font-face-uri':
    case 'font-face-format':
    case 'font-face-name':
    case 'missing-glyph':
      return !1;
    default:
      return !0;
  }
}
var Pi = null;
function ko(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var _i = null,
  en = null,
  tn = null;
function Ns(e) {
  if ((e = fr(e))) {
    if (typeof _i != 'function') throw Error(k(280));
    var t = e.stateNode;
    t && ((t = Nl(t)), _i(e.stateNode, e.type, t));
  }
}
function nu(e) {
  en ? (tn ? tn.push(e) : (tn = [e])) : (en = e);
}
function ru() {
  if (en) {
    var e = en,
      t = tn;
    if (((tn = en = null), Ns(e), t)) for (e = 0; e < t.length; e++) Ns(t[e]);
  }
}
function lu(e, t) {
  return e(t);
}
function iu() {}
var Ql = !1;
function ou(e, t, n) {
  if (Ql) return e(t, n);
  Ql = !0;
  try {
    return lu(e, t, n);
  } finally {
    ((Ql = !1), (en !== null || tn !== null) && (iu(), ru()));
  }
}
function Qn(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Nl(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case 'onClick':
    case 'onClickCapture':
    case 'onDoubleClick':
    case 'onDoubleClickCapture':
    case 'onMouseDown':
    case 'onMouseDownCapture':
    case 'onMouseMove':
    case 'onMouseMoveCapture':
    case 'onMouseUp':
    case 'onMouseUpCapture':
    case 'onMouseEnter':
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(e === 'button' || e === 'input' || e === 'select' || e === 'textarea'))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != 'function') throw Error(k(231, t, typeof n));
  return n;
}
var Li = !1;
if (Ke)
  try {
    var Nn = {};
    (Object.defineProperty(Nn, 'passive', {
      get: function () {
        Li = !0;
      },
    }),
      window.addEventListener('test', Nn, Nn),
      window.removeEventListener('test', Nn, Nn));
  } catch {
    Li = !1;
  }
function Qd(e, t, n, r, l, i, o, s, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (p) {
    this.onError(p);
  }
}
var Dn = !1,
  Qr = null,
  Kr = !1,
  Ti = null,
  Kd = {
    onError: function (e) {
      ((Dn = !0), (Qr = e));
    },
  };
function Yd(e, t, n, r, l, i, o, s, u) {
  ((Dn = !1), (Qr = null), Qd.apply(Kd, arguments));
}
function Xd(e, t, n, r, l, i, o, s, u) {
  if ((Yd.apply(this, arguments), Dn)) {
    if (Dn) {
      var c = Qr;
      ((Dn = !1), (Qr = null));
    } else throw Error(k(198));
    Kr || ((Kr = !0), (Ti = c));
  }
}
function Ut(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function su(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null))
      return t.dehydrated;
  }
  return null;
}
function Cs(e) {
  if (Ut(e) !== e) throw Error(k(188));
}
function Gd(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Ut(e)), t === null)) throw Error(k(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var i = l.alternate;
    if (i === null) {
      if (((r = l.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === i.child) {
      for (i = l.child; i; ) {
        if (i === n) return (Cs(l), e);
        if (i === r) return (Cs(l), t);
        i = i.sibling;
      }
      throw Error(k(188));
    }
    if (n.return !== r.return) ((n = l), (r = i));
    else {
      for (var o = !1, s = l.child; s; ) {
        if (s === n) {
          ((o = !0), (n = l), (r = i));
          break;
        }
        if (s === r) {
          ((o = !0), (r = l), (n = i));
          break;
        }
        s = s.sibling;
      }
      if (!o) {
        for (s = i.child; s; ) {
          if (s === n) {
            ((o = !0), (n = i), (r = l));
            break;
          }
          if (s === r) {
            ((o = !0), (r = i), (n = l));
            break;
          }
          s = s.sibling;
        }
        if (!o) throw Error(k(189));
      }
    }
    if (n.alternate !== r) throw Error(k(190));
  }
  if (n.tag !== 3) throw Error(k(188));
  return n.stateNode.current === n ? e : t;
}
function au(e) {
  return ((e = Gd(e)), e !== null ? uu(e) : null);
}
function uu(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = uu(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var cu = Se.unstable_scheduleCallback,
  js = Se.unstable_cancelCallback,
  Zd = Se.unstable_shouldYield,
  qd = Se.unstable_requestPaint,
  Y = Se.unstable_now,
  bd = Se.unstable_getCurrentPriorityLevel,
  No = Se.unstable_ImmediatePriority,
  du = Se.unstable_UserBlockingPriority,
  Yr = Se.unstable_NormalPriority,
  ef = Se.unstable_LowPriority,
  fu = Se.unstable_IdlePriority,
  xl = null,
  Ae = null;
function tf(e) {
  if (Ae && typeof Ae.onCommitFiberRoot == 'function')
    try {
      Ae.onCommitFiberRoot(xl, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Oe = Math.clz32 ? Math.clz32 : lf,
  nf = Math.log,
  rf = Math.LN2;
function lf(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((nf(e) / rf) | 0)) | 0);
}
var wr = 64,
  Sr = 4194304;
function Rn(e) {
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
      return e;
  }
}
function Xr(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    l = e.suspendedLanes,
    i = e.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var s = o & ~l;
    s !== 0 ? (r = Rn(s)) : ((i &= o), i !== 0 && (r = Rn(i)));
  } else ((o = n & ~l), o !== 0 ? (r = Rn(o)) : i !== 0 && (r = Rn(i)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & l) &&
    ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - Oe(t)), (l = 1 << n), (r |= e[n]), (t &= ~l));
  return r;
}
function of(e, t) {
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
      return -1;
  }
}
function sf(e, t) {
  for (
    var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes;
    0 < i;

  ) {
    var o = 31 - Oe(i),
      s = 1 << o,
      u = l[o];
    (u === -1 ? (!(s & n) || s & r) && (l[o] = of(s, t)) : u <= t && (e.expiredLanes |= s),
      (i &= ~s));
  }
}
function zi(e) {
  return ((e = e.pendingLanes & -1073741825), e !== 0 ? e : e & 1073741824 ? 1073741824 : 0);
}
function pu() {
  var e = wr;
  return ((wr <<= 1), !(wr & 4194240) && (wr = 64), e);
}
function Kl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function cr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Oe(t)),
    (e[t] = n));
}
function af(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Oe(n),
      i = 1 << l;
    ((t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i));
  }
}
function Co(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Oe(n),
      l = 1 << r;
    ((l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l));
  }
}
var I = 0;
function hu(e) {
  return ((e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1);
}
var mu,
  jo,
  yu,
  vu,
  gu,
  Ri = !1,
  kr = [],
  st = null,
  at = null,
  ut = null,
  Kn = new Map(),
  Yn = new Map(),
  nt = [],
  uf =
    'mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit'.split(
      ' '
    );
function Es(e, t) {
  switch (e) {
    case 'focusin':
    case 'focusout':
      st = null;
      break;
    case 'dragenter':
    case 'dragleave':
      at = null;
      break;
    case 'mouseover':
    case 'mouseout':
      ut = null;
      break;
    case 'pointerover':
    case 'pointerout':
      Kn.delete(t.pointerId);
      break;
    case 'gotpointercapture':
    case 'lostpointercapture':
      Yn.delete(t.pointerId);
  }
}
function Cn(e, t, n, r, l, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [l],
      }),
      t !== null && ((t = fr(t)), t !== null && jo(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function cf(e, t, n, r, l) {
  switch (t) {
    case 'focusin':
      return ((st = Cn(st, e, t, n, r, l)), !0);
    case 'dragenter':
      return ((at = Cn(at, e, t, n, r, l)), !0);
    case 'mouseover':
      return ((ut = Cn(ut, e, t, n, r, l)), !0);
    case 'pointerover':
      var i = l.pointerId;
      return (Kn.set(i, Cn(Kn.get(i) || null, e, t, n, r, l)), !0);
    case 'gotpointercapture':
      return ((i = l.pointerId), Yn.set(i, Cn(Yn.get(i) || null, e, t, n, r, l)), !0);
  }
  return !1;
}
function xu(e) {
  var t = Et(e.target);
  if (t !== null) {
    var n = Ut(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = su(n)), t !== null)) {
          ((e.blockedOn = t),
            gu(e.priority, function () {
              yu(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Ir(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Mi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((Pi = r), n.target.dispatchEvent(r), (Pi = null));
    } else return ((t = fr(n)), t !== null && jo(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Ps(e, t, n) {
  Ir(e) && n.delete(t);
}
function df() {
  ((Ri = !1),
    st !== null && Ir(st) && (st = null),
    at !== null && Ir(at) && (at = null),
    ut !== null && Ir(ut) && (ut = null),
    Kn.forEach(Ps),
    Yn.forEach(Ps));
}
function jn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Ri || ((Ri = !0), Se.unstable_scheduleCallback(Se.unstable_NormalPriority, df)));
}
function Xn(e) {
  function t(l) {
    return jn(l, e);
  }
  if (0 < kr.length) {
    jn(kr[0], e);
    for (var n = 1; n < kr.length; n++) {
      var r = kr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    st !== null && jn(st, e),
      at !== null && jn(at, e),
      ut !== null && jn(ut, e),
      Kn.forEach(t),
      Yn.forEach(t),
      n = 0;
    n < nt.length;
    n++
  )
    ((r = nt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < nt.length && ((n = nt[0]), n.blockedOn === null); )
    (xu(n), n.blockedOn === null && nt.shift());
}
var nn = Ze.ReactCurrentBatchConfig,
  Gr = !0;
function ff(e, t, n, r) {
  var l = I,
    i = nn.transition;
  nn.transition = null;
  try {
    ((I = 1), Eo(e, t, n, r));
  } finally {
    ((I = l), (nn.transition = i));
  }
}
function pf(e, t, n, r) {
  var l = I,
    i = nn.transition;
  nn.transition = null;
  try {
    ((I = 4), Eo(e, t, n, r));
  } finally {
    ((I = l), (nn.transition = i));
  }
}
function Eo(e, t, n, r) {
  if (Gr) {
    var l = Mi(e, t, n, r);
    if (l === null) (ri(e, t, r, Zr, n), Es(e, r));
    else if (cf(l, e, t, n, r)) r.stopPropagation();
    else if ((Es(e, r), t & 4 && -1 < uf.indexOf(e))) {
      for (; l !== null; ) {
        var i = fr(l);
        if ((i !== null && mu(i), (i = Mi(e, t, n, r)), i === null && ri(e, t, r, Zr, n), i === l))
          break;
        l = i;
      }
      l !== null && r.stopPropagation();
    } else ri(e, t, r, null, n);
  }
}
var Zr = null;
function Mi(e, t, n, r) {
  if (((Zr = null), (e = ko(r)), (e = Et(e)), e !== null))
    if (((t = Ut(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = su(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((Zr = e), null);
}
function wu(e) {
  switch (e) {
    case 'cancel':
    case 'click':
    case 'close':
    case 'contextmenu':
    case 'copy':
    case 'cut':
    case 'auxclick':
    case 'dblclick':
    case 'dragend':
    case 'dragstart':
    case 'drop':
    case 'focusin':
    case 'focusout':
    case 'input':
    case 'invalid':
    case 'keydown':
    case 'keypress':
    case 'keyup':
    case 'mousedown':
    case 'mouseup':
    case 'paste':
    case 'pause':
    case 'play':
    case 'pointercancel':
    case 'pointerdown':
    case 'pointerup':
    case 'ratechange':
    case 'reset':
    case 'resize':
    case 'seeked':
    case 'submit':
    case 'touchcancel':
    case 'touchend':
    case 'touchstart':
    case 'volumechange':
    case 'change':
    case 'selectionchange':
    case 'textInput':
    case 'compositionstart':
    case 'compositionend':
    case 'compositionupdate':
    case 'beforeblur':
    case 'afterblur':
    case 'beforeinput':
    case 'blur':
    case 'fullscreenchange':
    case 'focus':
    case 'hashchange':
    case 'popstate':
    case 'select':
    case 'selectstart':
      return 1;
    case 'drag':
    case 'dragenter':
    case 'dragexit':
    case 'dragleave':
    case 'dragover':
    case 'mousemove':
    case 'mouseout':
    case 'mouseover':
    case 'pointermove':
    case 'pointerout':
    case 'pointerover':
    case 'scroll':
    case 'toggle':
    case 'touchmove':
    case 'wheel':
    case 'mouseenter':
    case 'mouseleave':
    case 'pointerenter':
    case 'pointerleave':
      return 4;
    case 'message':
      switch (bd()) {
        case No:
          return 1;
        case du:
          return 4;
        case Yr:
        case ef:
          return 16;
        case fu:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var lt = null,
  Po = null,
  Dr = null;
function Su() {
  if (Dr) return Dr;
  var e,
    t = Po,
    n = t.length,
    r,
    l = 'value' in lt ? lt.value : lt.textContent,
    i = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === l[i - r]; r++);
  return (Dr = l.slice(e, 1 < r ? 1 - r : void 0));
}
function Fr(e) {
  var t = e.keyCode;
  return (
    'charCode' in e ? ((e = e.charCode), e === 0 && t === 13 && (e = 13)) : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Nr() {
  return !0;
}
function _s() {
  return !1;
}
function Ne(e) {
  function t(n, r, l, i, o) {
    ((this._reactName = n),
      (this._targetInst = l),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = o),
      (this.currentTarget = null));
    for (var s in e) e.hasOwnProperty(s) && ((n = e[s]), (this[s] = n ? n(i) : i[s]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? Nr
        : _s),
      (this.isPropagationStopped = _s),
      this
    );
  }
  return (
    J(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != 'unknown' && (n.returnValue = !1),
          (this.isDefaultPrevented = Nr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != 'unknown' && (n.cancelBubble = !0),
          (this.isPropagationStopped = Nr));
      },
      persist: function () {},
      isPersistent: Nr,
    }),
    t
  );
}
var mn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  _o = Ne(mn),
  dr = J({}, mn, { view: 0, detail: 0 }),
  hf = Ne(dr),
  Yl,
  Xl,
  En,
  wl = J({}, dr, {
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
    getModifierState: Lo,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return 'movementX' in e
        ? e.movementX
        : (e !== En &&
            (En && e.type === 'mousemove'
              ? ((Yl = e.screenX - En.screenX), (Xl = e.screenY - En.screenY))
              : (Xl = Yl = 0),
            (En = e)),
          Yl);
    },
    movementY: function (e) {
      return 'movementY' in e ? e.movementY : Xl;
    },
  }),
  Ls = Ne(wl),
  mf = J({}, wl, { dataTransfer: 0 }),
  yf = Ne(mf),
  vf = J({}, dr, { relatedTarget: 0 }),
  Gl = Ne(vf),
  gf = J({}, mn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  xf = Ne(gf),
  wf = J({}, mn, {
    clipboardData: function (e) {
      return 'clipboardData' in e ? e.clipboardData : window.clipboardData;
    },
  }),
  Sf = Ne(wf),
  kf = J({}, mn, { data: 0 }),
  Ts = Ne(kf),
  Nf = {
    Esc: 'Escape',
    Spacebar: ' ',
    Left: 'ArrowLeft',
    Up: 'ArrowUp',
    Right: 'ArrowRight',
    Down: 'ArrowDown',
    Del: 'Delete',
    Win: 'OS',
    Menu: 'ContextMenu',
    Apps: 'ContextMenu',
    Scroll: 'ScrollLock',
    MozPrintableKey: 'Unidentified',
  },
  Cf = {
    8: 'Backspace',
    9: 'Tab',
    12: 'Clear',
    13: 'Enter',
    16: 'Shift',
    17: 'Control',
    18: 'Alt',
    19: 'Pause',
    20: 'CapsLock',
    27: 'Escape',
    32: ' ',
    33: 'PageUp',
    34: 'PageDown',
    35: 'End',
    36: 'Home',
    37: 'ArrowLeft',
    38: 'ArrowUp',
    39: 'ArrowRight',
    40: 'ArrowDown',
    45: 'Insert',
    46: 'Delete',
    112: 'F1',
    113: 'F2',
    114: 'F3',
    115: 'F4',
    116: 'F5',
    117: 'F6',
    118: 'F7',
    119: 'F8',
    120: 'F9',
    121: 'F10',
    122: 'F11',
    123: 'F12',
    144: 'NumLock',
    145: 'ScrollLock',
    224: 'Meta',
  },
  jf = { Alt: 'altKey', Control: 'ctrlKey', Meta: 'metaKey', Shift: 'shiftKey' };
function Ef(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = jf[e]) ? !!t[e] : !1;
}
function Lo() {
  return Ef;
}
var Pf = J({}, dr, {
    key: function (e) {
      if (e.key) {
        var t = Nf[e.key] || e.key;
        if (t !== 'Unidentified') return t;
      }
      return e.type === 'keypress'
        ? ((e = Fr(e)), e === 13 ? 'Enter' : String.fromCharCode(e))
        : e.type === 'keydown' || e.type === 'keyup'
          ? Cf[e.keyCode] || 'Unidentified'
          : '';
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Lo,
    charCode: function (e) {
      return e.type === 'keypress' ? Fr(e) : 0;
    },
    keyCode: function (e) {
      return e.type === 'keydown' || e.type === 'keyup' ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === 'keypress'
        ? Fr(e)
        : e.type === 'keydown' || e.type === 'keyup'
          ? e.keyCode
          : 0;
    },
  }),
  _f = Ne(Pf),
  Lf = J({}, wl, {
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
  zs = Ne(Lf),
  Tf = J({}, dr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Lo,
  }),
  zf = Ne(Tf),
  Rf = J({}, mn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Mf = Ne(Rf),
  Of = J({}, wl, {
    deltaX: function (e) {
      return 'deltaX' in e ? e.deltaX : 'wheelDeltaX' in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return 'deltaY' in e
        ? e.deltaY
        : 'wheelDeltaY' in e
          ? -e.wheelDeltaY
          : 'wheelDelta' in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  If = Ne(Of),
  Df = [9, 13, 27, 32],
  To = Ke && 'CompositionEvent' in window,
  Fn = null;
Ke && 'documentMode' in document && (Fn = document.documentMode);
var Ff = Ke && 'TextEvent' in window && !Fn,
  ku = Ke && (!To || (Fn && 8 < Fn && 11 >= Fn)),
  Rs = ' ',
  Ms = !1;
function Nu(e, t) {
  switch (e) {
    case 'keyup':
      return Df.indexOf(t.keyCode) !== -1;
    case 'keydown':
      return t.keyCode !== 229;
    case 'keypress':
    case 'mousedown':
    case 'focusout':
      return !0;
    default:
      return !1;
  }
}
function Cu(e) {
  return ((e = e.detail), typeof e == 'object' && 'data' in e ? e.data : null);
}
var Wt = !1;
function Uf(e, t) {
  switch (e) {
    case 'compositionend':
      return Cu(t);
    case 'keypress':
      return t.which !== 32 ? null : ((Ms = !0), Rs);
    case 'textInput':
      return ((e = t.data), e === Rs && Ms ? null : e);
    default:
      return null;
  }
}
function $f(e, t) {
  if (Wt)
    return e === 'compositionend' || (!To && Nu(e, t))
      ? ((e = Su()), (Dr = Po = lt = null), (Wt = !1), e)
      : null;
  switch (e) {
    case 'paste':
      return null;
    case 'keypress':
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case 'compositionend':
      return ku && t.locale !== 'ko' ? null : t.data;
    default:
      return null;
  }
}
var Af = {
  color: !0,
  date: !0,
  datetime: !0,
  'datetime-local': !0,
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
function Os(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === 'input' ? !!Af[e.type] : t === 'textarea';
}
function ju(e, t, n, r) {
  (nu(r),
    (t = qr(t, 'onChange')),
    0 < t.length &&
      ((n = new _o('onChange', 'change', null, n, r)), e.push({ event: n, listeners: t })));
}
var Un = null,
  Gn = null;
function Bf(e) {
  Du(e, 0);
}
function Sl(e) {
  var t = Qt(e);
  if (Xa(t)) return e;
}
function Vf(e, t) {
  if (e === 'change') return t;
}
var Eu = !1;
if (Ke) {
  var Zl;
  if (Ke) {
    var ql = 'oninput' in document;
    if (!ql) {
      var Is = document.createElement('div');
      (Is.setAttribute('oninput', 'return;'), (ql = typeof Is.oninput == 'function'));
    }
    Zl = ql;
  } else Zl = !1;
  Eu = Zl && (!document.documentMode || 9 < document.documentMode);
}
function Ds() {
  Un && (Un.detachEvent('onpropertychange', Pu), (Gn = Un = null));
}
function Pu(e) {
  if (e.propertyName === 'value' && Sl(Gn)) {
    var t = [];
    (ju(t, Gn, e, ko(e)), ou(Bf, t));
  }
}
function Wf(e, t, n) {
  e === 'focusin'
    ? (Ds(), (Un = t), (Gn = n), Un.attachEvent('onpropertychange', Pu))
    : e === 'focusout' && Ds();
}
function Hf(e) {
  if (e === 'selectionchange' || e === 'keyup' || e === 'keydown') return Sl(Gn);
}
function Jf(e, t) {
  if (e === 'click') return Sl(t);
}
function Qf(e, t) {
  if (e === 'input' || e === 'change') return Sl(t);
}
function Kf(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var De = typeof Object.is == 'function' ? Object.is : Kf;
function Zn(e, t) {
  if (De(e, t)) return !0;
  if (typeof e != 'object' || e === null || typeof t != 'object' || t === null) return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!mi.call(t, l) || !De(e[l], t[l])) return !1;
  }
  return !0;
}
function Fs(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Us(e, t) {
  var n = Fs(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t)) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Fs(n);
  }
}
function _u(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? _u(e, t.parentNode)
          : 'contains' in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function Lu() {
  for (var e = window, t = Jr(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == 'string';
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Jr(e.document);
  }
  return t;
}
function zo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === 'input' &&
      (e.type === 'text' ||
        e.type === 'search' ||
        e.type === 'tel' ||
        e.type === 'url' ||
        e.type === 'password')) ||
      t === 'textarea' ||
      e.contentEditable === 'true')
  );
}
function Yf(e) {
  var t = Lu(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && _u(n.ownerDocument.documentElement, n)) {
    if (r !== null && zo(n)) {
      if (((t = r.start), (e = r.end), e === void 0 && (e = t), 'selectionStart' in n))
        ((n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window), e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          i = Math.min(r.start, l);
        ((r = r.end === void 0 ? i : Math.min(r.end, l)),
          !e.extend && i > r && ((l = r), (r = i), (i = l)),
          (l = Us(n, i)));
        var o = Us(n, r);
        l &&
          o &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== o.node ||
            e.focusOffset !== o.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(t), e.extend(o.node, o.offset))
            : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == 'function' && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]), (e.element.scrollLeft = e.left), (e.element.scrollTop = e.top));
  }
}
var Xf = Ke && 'documentMode' in document && 11 >= document.documentMode,
  Ht = null,
  Oi = null,
  $n = null,
  Ii = !1;
function $s(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ii ||
    Ht == null ||
    Ht !== Jr(r) ||
    ((r = Ht),
    'selectionStart' in r && zo(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = ((r.ownerDocument && r.ownerDocument.defaultView) || window).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    ($n && Zn($n, r)) ||
      (($n = r),
      (r = qr(Oi, 'onSelect')),
      0 < r.length &&
        ((t = new _o('onSelect', 'select', null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Ht))));
}
function Cr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n['Webkit' + e] = 'webkit' + t),
    (n['Moz' + e] = 'moz' + t),
    n
  );
}
var Jt = {
    animationend: Cr('Animation', 'AnimationEnd'),
    animationiteration: Cr('Animation', 'AnimationIteration'),
    animationstart: Cr('Animation', 'AnimationStart'),
    transitionend: Cr('Transition', 'TransitionEnd'),
  },
  bl = {},
  Tu = {};
Ke &&
  ((Tu = document.createElement('div').style),
  'AnimationEvent' in window ||
    (delete Jt.animationend.animation,
    delete Jt.animationiteration.animation,
    delete Jt.animationstart.animation),
  'TransitionEvent' in window || delete Jt.transitionend.transition);
function kl(e) {
  if (bl[e]) return bl[e];
  if (!Jt[e]) return e;
  var t = Jt[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Tu) return (bl[e] = t[n]);
  return e;
}
var zu = kl('animationend'),
  Ru = kl('animationiteration'),
  Mu = kl('animationstart'),
  Ou = kl('transitionend'),
  Iu = new Map(),
  As =
    'abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel'.split(
      ' '
    );
function gt(e, t) {
  (Iu.set(e, t), Ft(t, [e]));
}
for (var ei = 0; ei < As.length; ei++) {
  var ti = As[ei],
    Gf = ti.toLowerCase(),
    Zf = ti[0].toUpperCase() + ti.slice(1);
  gt(Gf, 'on' + Zf);
}
gt(zu, 'onAnimationEnd');
gt(Ru, 'onAnimationIteration');
gt(Mu, 'onAnimationStart');
gt('dblclick', 'onDoubleClick');
gt('focusin', 'onFocus');
gt('focusout', 'onBlur');
gt(Ou, 'onTransitionEnd');
on('onMouseEnter', ['mouseout', 'mouseover']);
on('onMouseLeave', ['mouseout', 'mouseover']);
on('onPointerEnter', ['pointerout', 'pointerover']);
on('onPointerLeave', ['pointerout', 'pointerover']);
Ft('onChange', 'change click focusin focusout input keydown keyup selectionchange'.split(' '));
Ft(
  'onSelect',
  'focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange'.split(' ')
);
Ft('onBeforeInput', ['compositionend', 'keypress', 'textInput', 'paste']);
Ft('onCompositionEnd', 'compositionend focusout keydown keypress keyup mousedown'.split(' '));
Ft('onCompositionStart', 'compositionstart focusout keydown keypress keyup mousedown'.split(' '));
Ft('onCompositionUpdate', 'compositionupdate focusout keydown keypress keyup mousedown'.split(' '));
var Mn =
    'abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting'.split(
      ' '
    ),
  qf = new Set('cancel close invalid load scroll toggle'.split(' ').concat(Mn));
function Bs(e, t, n) {
  var r = e.type || 'unknown-event';
  ((e.currentTarget = n), Xd(r, t, void 0, e), (e.currentTarget = null));
}
function Du(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      l = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var s = r[o],
            u = s.instance,
            c = s.currentTarget;
          if (((s = s.listener), u !== i && l.isPropagationStopped())) break e;
          (Bs(l, s, c), (i = u));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((s = r[o]),
            (u = s.instance),
            (c = s.currentTarget),
            (s = s.listener),
            u !== i && l.isPropagationStopped())
          )
            break e;
          (Bs(l, s, c), (i = u));
        }
    }
  }
  if (Kr) throw ((e = Ti), (Kr = !1), (Ti = null), e);
}
function F(e, t) {
  var n = t[Ai];
  n === void 0 && (n = t[Ai] = new Set());
  var r = e + '__bubble';
  n.has(r) || (Fu(t, e, 2, !1), n.add(r));
}
function ni(e, t, n) {
  var r = 0;
  (t && (r |= 4), Fu(n, e, r, t));
}
var jr = '_reactListening' + Math.random().toString(36).slice(2);
function qn(e) {
  if (!e[jr]) {
    ((e[jr] = !0),
      Ha.forEach(function (n) {
        n !== 'selectionchange' && (qf.has(n) || ni(n, !1, e), ni(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[jr] || ((t[jr] = !0), ni('selectionchange', !1, t));
  }
}
function Fu(e, t, n, r) {
  switch (wu(t)) {
    case 1:
      var l = ff;
      break;
    case 4:
      l = pf;
      break;
    default:
      l = Eo;
  }
  ((n = l.bind(null, t, n, e)),
    (l = void 0),
    !Li || (t !== 'touchstart' && t !== 'touchmove' && t !== 'wheel') || (l = !0),
    r
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
        ? e.addEventListener(t, n, { passive: l })
        : e.addEventListener(t, n, !1));
}
function ri(e, t, n, r, l) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var s = r.stateNode.containerInfo;
        if (s === l || (s.nodeType === 8 && s.parentNode === l)) break;
        if (o === 4)
          for (o = r.return; o !== null; ) {
            var u = o.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = o.stateNode.containerInfo), u === l || (u.nodeType === 8 && u.parentNode === l))
            )
              return;
            o = o.return;
          }
        for (; s !== null; ) {
          if (((o = Et(s)), o === null)) return;
          if (((u = o.tag), u === 5 || u === 6)) {
            r = i = o;
            continue e;
          }
          s = s.parentNode;
        }
      }
      r = r.return;
    }
  ou(function () {
    var c = i,
      p = ko(n),
      h = [];
    e: {
      var y = Iu.get(e);
      if (y !== void 0) {
        var g = _o,
          x = e;
        switch (e) {
          case 'keypress':
            if (Fr(n) === 0) break e;
          case 'keydown':
          case 'keyup':
            g = _f;
            break;
          case 'focusin':
            ((x = 'focus'), (g = Gl));
            break;
          case 'focusout':
            ((x = 'blur'), (g = Gl));
            break;
          case 'beforeblur':
          case 'afterblur':
            g = Gl;
            break;
          case 'click':
            if (n.button === 2) break e;
          case 'auxclick':
          case 'dblclick':
          case 'mousedown':
          case 'mousemove':
          case 'mouseup':
          case 'mouseout':
          case 'mouseover':
          case 'contextmenu':
            g = Ls;
            break;
          case 'drag':
          case 'dragend':
          case 'dragenter':
          case 'dragexit':
          case 'dragleave':
          case 'dragover':
          case 'dragstart':
          case 'drop':
            g = yf;
            break;
          case 'touchcancel':
          case 'touchend':
          case 'touchmove':
          case 'touchstart':
            g = zf;
            break;
          case zu:
          case Ru:
          case Mu:
            g = xf;
            break;
          case Ou:
            g = Mf;
            break;
          case 'scroll':
            g = hf;
            break;
          case 'wheel':
            g = If;
            break;
          case 'copy':
          case 'cut':
          case 'paste':
            g = Sf;
            break;
          case 'gotpointercapture':
          case 'lostpointercapture':
          case 'pointercancel':
          case 'pointerdown':
          case 'pointermove':
          case 'pointerout':
          case 'pointerover':
          case 'pointerup':
            g = zs;
        }
        var w = (t & 4) !== 0,
          N = !w && e === 'scroll',
          f = w ? (y !== null ? y + 'Capture' : null) : y;
        w = [];
        for (var d = c, m; d !== null; ) {
          m = d;
          var v = m.stateNode;
          if (
            (m.tag === 5 &&
              v !== null &&
              ((m = v), f !== null && ((v = Qn(d, f)), v != null && w.push(bn(d, v, m)))),
            N)
          )
            break;
          d = d.return;
        }
        0 < w.length && ((y = new g(y, x, null, n, p)), h.push({ event: y, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((y = e === 'mouseover' || e === 'pointerover'),
          (g = e === 'mouseout' || e === 'pointerout'),
          y && n !== Pi && (x = n.relatedTarget || n.fromElement) && (Et(x) || x[Ye]))
        )
          break e;
        if (
          (g || y) &&
          ((y =
            p.window === p ? p : (y = p.ownerDocument) ? y.defaultView || y.parentWindow : window),
          g
            ? ((x = n.relatedTarget || n.toElement),
              (g = c),
              (x = x ? Et(x) : null),
              x !== null && ((N = Ut(x)), x !== N || (x.tag !== 5 && x.tag !== 6)) && (x = null))
            : ((g = null), (x = c)),
          g !== x)
        ) {
          if (
            ((w = Ls),
            (v = 'onMouseLeave'),
            (f = 'onMouseEnter'),
            (d = 'mouse'),
            (e === 'pointerout' || e === 'pointerover') &&
              ((w = zs), (v = 'onPointerLeave'), (f = 'onPointerEnter'), (d = 'pointer')),
            (N = g == null ? y : Qt(g)),
            (m = x == null ? y : Qt(x)),
            (y = new w(v, d + 'leave', g, n, p)),
            (y.target = N),
            (y.relatedTarget = m),
            (v = null),
            Et(p) === c &&
              ((w = new w(f, d + 'enter', x, n, p)),
              (w.target = m),
              (w.relatedTarget = N),
              (v = w)),
            (N = v),
            g && x)
          )
            t: {
              for (w = g, f = x, d = 0, m = w; m; m = $t(m)) d++;
              for (m = 0, v = f; v; v = $t(v)) m++;
              for (; 0 < d - m; ) ((w = $t(w)), d--);
              for (; 0 < m - d; ) ((f = $t(f)), m--);
              for (; d--; ) {
                if (w === f || (f !== null && w === f.alternate)) break t;
                ((w = $t(w)), (f = $t(f)));
              }
              w = null;
            }
          else w = null;
          (g !== null && Vs(h, y, g, w, !1), x !== null && N !== null && Vs(h, N, x, w, !0));
        }
      }
      e: {
        if (
          ((y = c ? Qt(c) : window),
          (g = y.nodeName && y.nodeName.toLowerCase()),
          g === 'select' || (g === 'input' && y.type === 'file'))
        )
          var C = Vf;
        else if (Os(y))
          if (Eu) C = Qf;
          else {
            C = Hf;
            var P = Wf;
          }
        else
          (g = y.nodeName) &&
            g.toLowerCase() === 'input' &&
            (y.type === 'checkbox' || y.type === 'radio') &&
            (C = Jf);
        if (C && (C = C(e, c))) {
          ju(h, C, n, p);
          break e;
        }
        (P && P(e, y, c),
          e === 'focusout' &&
            (P = y._wrapperState) &&
            P.controlled &&
            y.type === 'number' &&
            ki(y, 'number', y.value));
      }
      switch (((P = c ? Qt(c) : window), e)) {
        case 'focusin':
          (Os(P) || P.contentEditable === 'true') && ((Ht = P), (Oi = c), ($n = null));
          break;
        case 'focusout':
          $n = Oi = Ht = null;
          break;
        case 'mousedown':
          Ii = !0;
          break;
        case 'contextmenu':
        case 'mouseup':
        case 'dragend':
          ((Ii = !1), $s(h, n, p));
          break;
        case 'selectionchange':
          if (Xf) break;
        case 'keydown':
        case 'keyup':
          $s(h, n, p);
      }
      var _;
      if (To)
        e: {
          switch (e) {
            case 'compositionstart':
              var L = 'onCompositionStart';
              break e;
            case 'compositionend':
              L = 'onCompositionEnd';
              break e;
            case 'compositionupdate':
              L = 'onCompositionUpdate';
              break e;
          }
          L = void 0;
        }
      else
        Wt
          ? Nu(e, n) && (L = 'onCompositionEnd')
          : e === 'keydown' && n.keyCode === 229 && (L = 'onCompositionStart');
      (L &&
        (ku &&
          n.locale !== 'ko' &&
          (Wt || L !== 'onCompositionStart'
            ? L === 'onCompositionEnd' && Wt && (_ = Su())
            : ((lt = p), (Po = 'value' in lt ? lt.value : lt.textContent), (Wt = !0))),
        (P = qr(c, L)),
        0 < P.length &&
          ((L = new Ts(L, e, null, n, p)),
          h.push({ event: L, listeners: P }),
          _ ? (L.data = _) : ((_ = Cu(n)), _ !== null && (L.data = _)))),
        (_ = Ff ? Uf(e, n) : $f(e, n)) &&
          ((c = qr(c, 'onBeforeInput')),
          0 < c.length &&
            ((p = new Ts('onBeforeInput', 'beforeinput', null, n, p)),
            h.push({ event: p, listeners: c }),
            (p.data = _))));
    }
    Du(h, t);
  });
}
function bn(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function qr(e, t) {
  for (var n = t + 'Capture', r = []; e !== null; ) {
    var l = e,
      i = l.stateNode;
    (l.tag === 5 &&
      i !== null &&
      ((l = i),
      (i = Qn(e, n)),
      i != null && r.unshift(bn(e, i, l)),
      (i = Qn(e, t)),
      i != null && r.push(bn(e, i, l))),
      (e = e.return));
  }
  return r;
}
function $t(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Vs(e, t, n, r, l) {
  for (var i = t._reactName, o = []; n !== null && n !== r; ) {
    var s = n,
      u = s.alternate,
      c = s.stateNode;
    if (u !== null && u === r) break;
    (s.tag === 5 &&
      c !== null &&
      ((s = c),
      l
        ? ((u = Qn(n, i)), u != null && o.unshift(bn(n, u, s)))
        : l || ((u = Qn(n, i)), u != null && o.push(bn(n, u, s)))),
      (n = n.return));
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var bf = /\r\n?/g,
  ep = /\u0000|\uFFFD/g;
function Ws(e) {
  return (typeof e == 'string' ? e : '' + e)
    .replace(
      bf,
      `
`
    )
    .replace(ep, '');
}
function Er(e, t, n) {
  if (((t = Ws(t)), Ws(e) !== t && n)) throw Error(k(425));
}
function br() {}
var Di = null,
  Fi = null;
function Ui(e, t) {
  return (
    e === 'textarea' ||
    e === 'noscript' ||
    typeof t.children == 'string' ||
    typeof t.children == 'number' ||
    (typeof t.dangerouslySetInnerHTML == 'object' &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var $i = typeof setTimeout == 'function' ? setTimeout : void 0,
  tp = typeof clearTimeout == 'function' ? clearTimeout : void 0,
  Hs = typeof Promise == 'function' ? Promise : void 0,
  np =
    typeof queueMicrotask == 'function'
      ? queueMicrotask
      : typeof Hs < 'u'
        ? function (e) {
            return Hs.resolve(null).then(e).catch(rp);
          }
        : $i;
function rp(e) {
  setTimeout(function () {
    throw e;
  });
}
function li(e, t) {
  var n = t,
    r = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === '/$')) {
        if (r === 0) {
          (e.removeChild(l), Xn(t));
          return;
        }
        r--;
      } else (n !== '$' && n !== '$?' && n !== '$!') || r++;
    n = l;
  } while (n);
  Xn(t);
}
function ct(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === '$' || t === '$!' || t === '$?')) break;
      if (t === '/$') return null;
    }
  }
  return e;
}
function Js(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === '$' || n === '$!' || n === '$?') {
        if (t === 0) return e;
        t--;
      } else n === '/$' && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var yn = Math.random().toString(36).slice(2),
  $e = '__reactFiber$' + yn,
  er = '__reactProps$' + yn,
  Ye = '__reactContainer$' + yn,
  Ai = '__reactEvents$' + yn,
  lp = '__reactListeners$' + yn,
  ip = '__reactHandles$' + yn;
function Et(e) {
  var t = e[$e];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[Ye] || n[$e])) {
      if (((n = t.alternate), t.child !== null || (n !== null && n.child !== null)))
        for (e = Js(e); e !== null; ) {
          if ((n = e[$e])) return n;
          e = Js(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function fr(e) {
  return (
    (e = e[$e] || e[Ye]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function Qt(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(k(33));
}
function Nl(e) {
  return e[er] || null;
}
var Bi = [],
  Kt = -1;
function xt(e) {
  return { current: e };
}
function U(e) {
  0 > Kt || ((e.current = Bi[Kt]), (Bi[Kt] = null), Kt--);
}
function D(e, t) {
  (Kt++, (Bi[Kt] = e.current), (e.current = t));
}
var vt = {},
  se = xt(vt),
  he = xt(!1),
  Rt = vt;
function sn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return vt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    i;
  for (i in n) l[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function me(e) {
  return ((e = e.childContextTypes), e != null);
}
function el() {
  (U(he), U(se));
}
function Qs(e, t, n) {
  if (se.current !== vt) throw Error(k(168));
  (D(se, t), D(he, n));
}
function Uu(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != 'function')) return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(k(108, Vd(e) || 'Unknown', l));
  return J({}, n, r);
}
function tl(e) {
  return (
    (e = ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || vt),
    (Rt = se.current),
    D(se, e),
    D(he, he.current),
    !0
  );
}
function Ks(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(k(169));
  (n
    ? ((e = Uu(e, t, Rt)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      U(he),
      U(se),
      D(se, e))
    : U(he),
    D(he, n));
}
var We = null,
  Cl = !1,
  ii = !1;
function $u(e) {
  We === null ? (We = [e]) : We.push(e);
}
function op(e) {
  ((Cl = !0), $u(e));
}
function wt() {
  if (!ii && We !== null) {
    ii = !0;
    var e = 0,
      t = I;
    try {
      var n = We;
      for (I = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((We = null), (Cl = !1));
    } catch (l) {
      throw (We !== null && (We = We.slice(e + 1)), cu(No, wt), l);
    } finally {
      ((I = t), (ii = !1));
    }
  }
  return null;
}
var Yt = [],
  Xt = 0,
  nl = null,
  rl = 0,
  Ce = [],
  je = 0,
  Mt = null,
  He = 1,
  Je = '';
function Ct(e, t) {
  ((Yt[Xt++] = rl), (Yt[Xt++] = nl), (nl = e), (rl = t));
}
function Au(e, t, n) {
  ((Ce[je++] = He), (Ce[je++] = Je), (Ce[je++] = Mt), (Mt = e));
  var r = He;
  e = Je;
  var l = 32 - Oe(r) - 1;
  ((r &= ~(1 << l)), (n += 1));
  var i = 32 - Oe(t) + l;
  if (30 < i) {
    var o = l - (l % 5);
    ((i = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (l -= o),
      (He = (1 << (32 - Oe(t) + l)) | (n << l) | r),
      (Je = i + e));
  } else ((He = (1 << i) | (n << l) | r), (Je = e));
}
function Ro(e) {
  e.return !== null && (Ct(e, 1), Au(e, 1, 0));
}
function Mo(e) {
  for (; e === nl; ) ((nl = Yt[--Xt]), (Yt[Xt] = null), (rl = Yt[--Xt]), (Yt[Xt] = null));
  for (; e === Mt; )
    ((Mt = Ce[--je]),
      (Ce[je] = null),
      (Je = Ce[--je]),
      (Ce[je] = null),
      (He = Ce[--je]),
      (Ce[je] = null));
}
var we = null,
  xe = null,
  A = !1,
  Me = null;
function Bu(e, t) {
  var n = Ee(5, null, null, 0);
  ((n.elementType = 'DELETED'),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function Ys(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t),
        t !== null ? ((e.stateNode = t), (we = e), (xe = ct(t.firstChild)), !0) : !1
      );
    case 6:
      return (
        (t = e.pendingProps === '' || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (we = e), (xe = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Mt !== null ? { id: He, overflow: Je } : null),
            (e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }),
            (n = Ee(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (we = e),
            (xe = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Vi(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Wi(e) {
  if (A) {
    var t = xe;
    if (t) {
      var n = t;
      if (!Ys(e, t)) {
        if (Vi(e)) throw Error(k(418));
        t = ct(n.nextSibling);
        var r = we;
        t && Ys(e, t) ? Bu(r, n) : ((e.flags = (e.flags & -4097) | 2), (A = !1), (we = e));
      }
    } else {
      if (Vi(e)) throw Error(k(418));
      ((e.flags = (e.flags & -4097) | 2), (A = !1), (we = e));
    }
  }
}
function Xs(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  we = e;
}
function Pr(e) {
  if (e !== we) return !1;
  if (!A) return (Xs(e), (A = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type), (t = t !== 'head' && t !== 'body' && !Ui(e.type, e.memoizedProps))),
    t && (t = xe))
  ) {
    if (Vi(e)) throw (Vu(), Error(k(418)));
    for (; t; ) (Bu(e, t), (t = ct(t.nextSibling)));
  }
  if ((Xs(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e)) throw Error(k(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === '/$') {
            if (t === 0) {
              xe = ct(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== '$' && n !== '$!' && n !== '$?') || t++;
        }
        e = e.nextSibling;
      }
      xe = null;
    }
  } else xe = we ? ct(e.stateNode.nextSibling) : null;
  return !0;
}
function Vu() {
  for (var e = xe; e; ) e = ct(e.nextSibling);
}
function an() {
  ((xe = we = null), (A = !1));
}
function Oo(e) {
  Me === null ? (Me = [e]) : Me.push(e);
}
var sp = Ze.ReactCurrentBatchConfig;
function Pn(e, t, n) {
  if (((e = n.ref), e !== null && typeof e != 'function' && typeof e != 'object')) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(k(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(k(147, e));
      var l = r,
        i = '' + e;
      return t !== null && t.ref !== null && typeof t.ref == 'function' && t.ref._stringRef === i
        ? t.ref
        : ((t = function (o) {
            var s = l.refs;
            o === null ? delete s[i] : (s[i] = o);
          }),
          (t._stringRef = i),
          t);
    }
    if (typeof e != 'string') throw Error(k(284));
    if (!n._owner) throw Error(k(290, e));
  }
  return e;
}
function _r(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      k(31, e === '[object Object]' ? 'object with keys {' + Object.keys(t).join(', ') + '}' : e)
    )
  );
}
function Gs(e) {
  var t = e._init;
  return t(e._payload);
}
function Wu(e) {
  function t(f, d) {
    if (e) {
      var m = f.deletions;
      m === null ? ((f.deletions = [d]), (f.flags |= 16)) : m.push(d);
    }
  }
  function n(f, d) {
    if (!e) return null;
    for (; d !== null; ) (t(f, d), (d = d.sibling));
    return null;
  }
  function r(f, d) {
    for (f = new Map(); d !== null; )
      (d.key !== null ? f.set(d.key, d) : f.set(d.index, d), (d = d.sibling));
    return f;
  }
  function l(f, d) {
    return ((f = ht(f, d)), (f.index = 0), (f.sibling = null), f);
  }
  function i(f, d, m) {
    return (
      (f.index = m),
      e
        ? ((m = f.alternate),
          m !== null ? ((m = m.index), m < d ? ((f.flags |= 2), d) : m) : ((f.flags |= 2), d))
        : ((f.flags |= 1048576), d)
    );
  }
  function o(f) {
    return (e && f.alternate === null && (f.flags |= 2), f);
  }
  function s(f, d, m, v) {
    return d === null || d.tag !== 6
      ? ((d = fi(m, f.mode, v)), (d.return = f), d)
      : ((d = l(d, m)), (d.return = f), d);
  }
  function u(f, d, m, v) {
    var C = m.type;
    return C === Vt
      ? p(f, d, m.props.children, v, m.key)
      : d !== null &&
          (d.elementType === C ||
            (typeof C == 'object' && C !== null && C.$$typeof === et && Gs(C) === d.type))
        ? ((v = l(d, m.props)), (v.ref = Pn(f, d, m)), (v.return = f), v)
        : ((v = Hr(m.type, m.key, m.props, null, f.mode, v)),
          (v.ref = Pn(f, d, m)),
          (v.return = f),
          v);
  }
  function c(f, d, m, v) {
    return d === null ||
      d.tag !== 4 ||
      d.stateNode.containerInfo !== m.containerInfo ||
      d.stateNode.implementation !== m.implementation
      ? ((d = pi(m, f.mode, v)), (d.return = f), d)
      : ((d = l(d, m.children || [])), (d.return = f), d);
  }
  function p(f, d, m, v, C) {
    return d === null || d.tag !== 7
      ? ((d = zt(m, f.mode, v, C)), (d.return = f), d)
      : ((d = l(d, m)), (d.return = f), d);
  }
  function h(f, d, m) {
    if ((typeof d == 'string' && d !== '') || typeof d == 'number')
      return ((d = fi('' + d, f.mode, m)), (d.return = f), d);
    if (typeof d == 'object' && d !== null) {
      switch (d.$$typeof) {
        case vr:
          return (
            (m = Hr(d.type, d.key, d.props, null, f.mode, m)),
            (m.ref = Pn(f, null, d)),
            (m.return = f),
            m
          );
        case Bt:
          return ((d = pi(d, f.mode, m)), (d.return = f), d);
        case et:
          var v = d._init;
          return h(f, v(d._payload), m);
      }
      if (zn(d) || kn(d)) return ((d = zt(d, f.mode, m, null)), (d.return = f), d);
      _r(f, d);
    }
    return null;
  }
  function y(f, d, m, v) {
    var C = d !== null ? d.key : null;
    if ((typeof m == 'string' && m !== '') || typeof m == 'number')
      return C !== null ? null : s(f, d, '' + m, v);
    if (typeof m == 'object' && m !== null) {
      switch (m.$$typeof) {
        case vr:
          return m.key === C ? u(f, d, m, v) : null;
        case Bt:
          return m.key === C ? c(f, d, m, v) : null;
        case et:
          return ((C = m._init), y(f, d, C(m._payload), v));
      }
      if (zn(m) || kn(m)) return C !== null ? null : p(f, d, m, v, null);
      _r(f, m);
    }
    return null;
  }
  function g(f, d, m, v, C) {
    if ((typeof v == 'string' && v !== '') || typeof v == 'number')
      return ((f = f.get(m) || null), s(d, f, '' + v, C));
    if (typeof v == 'object' && v !== null) {
      switch (v.$$typeof) {
        case vr:
          return ((f = f.get(v.key === null ? m : v.key) || null), u(d, f, v, C));
        case Bt:
          return ((f = f.get(v.key === null ? m : v.key) || null), c(d, f, v, C));
        case et:
          var P = v._init;
          return g(f, d, m, P(v._payload), C);
      }
      if (zn(v) || kn(v)) return ((f = f.get(m) || null), p(d, f, v, C, null));
      _r(d, v);
    }
    return null;
  }
  function x(f, d, m, v) {
    for (var C = null, P = null, _ = d, L = (d = 0), B = null; _ !== null && L < m.length; L++) {
      _.index > L ? ((B = _), (_ = null)) : (B = _.sibling);
      var z = y(f, _, m[L], v);
      if (z === null) {
        _ === null && (_ = B);
        break;
      }
      (e && _ && z.alternate === null && t(f, _),
        (d = i(z, d, L)),
        P === null ? (C = z) : (P.sibling = z),
        (P = z),
        (_ = B));
    }
    if (L === m.length) return (n(f, _), A && Ct(f, L), C);
    if (_ === null) {
      for (; L < m.length; L++)
        ((_ = h(f, m[L], v)),
          _ !== null && ((d = i(_, d, L)), P === null ? (C = _) : (P.sibling = _), (P = _)));
      return (A && Ct(f, L), C);
    }
    for (_ = r(f, _); L < m.length; L++)
      ((B = g(_, f, L, m[L], v)),
        B !== null &&
          (e && B.alternate !== null && _.delete(B.key === null ? L : B.key),
          (d = i(B, d, L)),
          P === null ? (C = B) : (P.sibling = B),
          (P = B)));
    return (
      e &&
        _.forEach(function (ve) {
          return t(f, ve);
        }),
      A && Ct(f, L),
      C
    );
  }
  function w(f, d, m, v) {
    var C = kn(m);
    if (typeof C != 'function') throw Error(k(150));
    if (((m = C.call(m)), m == null)) throw Error(k(151));
    for (
      var P = (C = null), _ = d, L = (d = 0), B = null, z = m.next();
      _ !== null && !z.done;
      L++, z = m.next()
    ) {
      _.index > L ? ((B = _), (_ = null)) : (B = _.sibling);
      var ve = y(f, _, z.value, v);
      if (ve === null) {
        _ === null && (_ = B);
        break;
      }
      (e && _ && ve.alternate === null && t(f, _),
        (d = i(ve, d, L)),
        P === null ? (C = ve) : (P.sibling = ve),
        (P = ve),
        (_ = B));
    }
    if (z.done) return (n(f, _), A && Ct(f, L), C);
    if (_ === null) {
      for (; !z.done; L++, z = m.next())
        ((z = h(f, z.value, v)),
          z !== null && ((d = i(z, d, L)), P === null ? (C = z) : (P.sibling = z), (P = z)));
      return (A && Ct(f, L), C);
    }
    for (_ = r(f, _); !z.done; L++, z = m.next())
      ((z = g(_, f, L, z.value, v)),
        z !== null &&
          (e && z.alternate !== null && _.delete(z.key === null ? L : z.key),
          (d = i(z, d, L)),
          P === null ? (C = z) : (P.sibling = z),
          (P = z)));
    return (
      e &&
        _.forEach(function (wn) {
          return t(f, wn);
        }),
      A && Ct(f, L),
      C
    );
  }
  function N(f, d, m, v) {
    if (
      (typeof m == 'object' &&
        m !== null &&
        m.type === Vt &&
        m.key === null &&
        (m = m.props.children),
      typeof m == 'object' && m !== null)
    ) {
      switch (m.$$typeof) {
        case vr:
          e: {
            for (var C = m.key, P = d; P !== null; ) {
              if (P.key === C) {
                if (((C = m.type), C === Vt)) {
                  if (P.tag === 7) {
                    (n(f, P.sibling), (d = l(P, m.props.children)), (d.return = f), (f = d));
                    break e;
                  }
                } else if (
                  P.elementType === C ||
                  (typeof C == 'object' && C !== null && C.$$typeof === et && Gs(C) === P.type)
                ) {
                  (n(f, P.sibling),
                    (d = l(P, m.props)),
                    (d.ref = Pn(f, P, m)),
                    (d.return = f),
                    (f = d));
                  break e;
                }
                n(f, P);
                break;
              } else t(f, P);
              P = P.sibling;
            }
            m.type === Vt
              ? ((d = zt(m.props.children, f.mode, v, m.key)), (d.return = f), (f = d))
              : ((v = Hr(m.type, m.key, m.props, null, f.mode, v)),
                (v.ref = Pn(f, d, m)),
                (v.return = f),
                (f = v));
          }
          return o(f);
        case Bt:
          e: {
            for (P = m.key; d !== null; ) {
              if (d.key === P)
                if (
                  d.tag === 4 &&
                  d.stateNode.containerInfo === m.containerInfo &&
                  d.stateNode.implementation === m.implementation
                ) {
                  (n(f, d.sibling), (d = l(d, m.children || [])), (d.return = f), (f = d));
                  break e;
                } else {
                  n(f, d);
                  break;
                }
              else t(f, d);
              d = d.sibling;
            }
            ((d = pi(m, f.mode, v)), (d.return = f), (f = d));
          }
          return o(f);
        case et:
          return ((P = m._init), N(f, d, P(m._payload), v));
      }
      if (zn(m)) return x(f, d, m, v);
      if (kn(m)) return w(f, d, m, v);
      _r(f, m);
    }
    return (typeof m == 'string' && m !== '') || typeof m == 'number'
      ? ((m = '' + m),
        d !== null && d.tag === 6
          ? (n(f, d.sibling), (d = l(d, m)), (d.return = f), (f = d))
          : (n(f, d), (d = fi(m, f.mode, v)), (d.return = f), (f = d)),
        o(f))
      : n(f, d);
  }
  return N;
}
var un = Wu(!0),
  Hu = Wu(!1),
  ll = xt(null),
  il = null,
  Gt = null,
  Io = null;
function Do() {
  Io = Gt = il = null;
}
function Fo(e) {
  var t = ll.current;
  (U(ll), (e._currentValue = t));
}
function Hi(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function rn(e, t) {
  ((il = e),
    (Io = Gt = null),
    (e = e.dependencies),
    e !== null && e.firstContext !== null && (e.lanes & t && (pe = !0), (e.firstContext = null)));
}
function _e(e) {
  var t = e._currentValue;
  if (Io !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), Gt === null)) {
      if (il === null) throw Error(k(308));
      ((Gt = e), (il.dependencies = { lanes: 0, firstContext: e }));
    } else Gt = Gt.next = e;
  return t;
}
var Pt = null;
function Uo(e) {
  Pt === null ? (Pt = [e]) : Pt.push(e);
}
function Ju(e, t, n, r) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), Uo(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    Xe(e, r)
  );
}
function Xe(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var tt = !1;
function $o(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Qu(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function Qe(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function dt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), O & 2)) {
    var l = r.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (r.pending = t),
      Xe(e, n)
    );
  }
  return (
    (l = r.interleaved),
    l === null ? ((t.next = t), Uo(r)) : ((t.next = l.next), (l.next = t)),
    (r.interleaved = t),
    Xe(e, n)
  );
}
function Ur(e, t, n) {
  if (((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Co(e, n));
  }
}
function Zs(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var l = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (i === null ? (l = i = o) : (i = i.next = o), (n = n.next));
      } while (n !== null);
      i === null ? (l = i = t) : (i = i.next = t);
    } else l = i = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function ol(e, t, n, r) {
  var l = e.updateQueue;
  tt = !1;
  var i = l.firstBaseUpdate,
    o = l.lastBaseUpdate,
    s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var u = s,
      c = u.next;
    ((u.next = null), o === null ? (i = c) : (o.next = c), (o = u));
    var p = e.alternate;
    p !== null &&
      ((p = p.updateQueue),
      (s = p.lastBaseUpdate),
      s !== o && (s === null ? (p.firstBaseUpdate = c) : (s.next = c), (p.lastBaseUpdate = u)));
  }
  if (i !== null) {
    var h = l.baseState;
    ((o = 0), (p = c = u = null), (s = i));
    do {
      var y = s.lane,
        g = s.eventTime;
      if ((r & y) === y) {
        p !== null &&
          (p = p.next =
            {
              eventTime: g,
              lane: 0,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            });
        e: {
          var x = e,
            w = s;
          switch (((y = t), (g = n), w.tag)) {
            case 1:
              if (((x = w.payload), typeof x == 'function')) {
                h = x.call(g, h, y);
                break e;
              }
              h = x;
              break e;
            case 3:
              x.flags = (x.flags & -65537) | 128;
            case 0:
              if (((x = w.payload), (y = typeof x == 'function' ? x.call(g, h, y) : x), y == null))
                break e;
              h = J({}, h, y);
              break e;
            case 2:
              tt = !0;
          }
        }
        s.callback !== null &&
          s.lane !== 0 &&
          ((e.flags |= 64), (y = l.effects), y === null ? (l.effects = [s]) : y.push(s));
      } else
        ((g = {
          eventTime: g,
          lane: y,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null,
        }),
          p === null ? ((c = p = g), (u = h)) : (p = p.next = g),
          (o |= y));
      if (((s = s.next), s === null)) {
        if (((s = l.shared.pending), s === null)) break;
        ((y = s), (s = y.next), (y.next = null), (l.lastBaseUpdate = y), (l.shared.pending = null));
      }
    } while (!0);
    if (
      (p === null && (u = h),
      (l.baseState = u),
      (l.firstBaseUpdate = c),
      (l.lastBaseUpdate = p),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do ((o |= l.lane), (l = l.next));
      while (l !== t);
    } else i === null && (l.shared.lanes = 0);
    ((It |= o), (e.lanes = o), (e.memoizedState = h));
  }
}
function qs(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        l = r.callback;
      if (l !== null) {
        if (((r.callback = null), (r = n), typeof l != 'function')) throw Error(k(191, l));
        l.call(r);
      }
    }
}
var pr = {},
  Be = xt(pr),
  tr = xt(pr),
  nr = xt(pr);
function _t(e) {
  if (e === pr) throw Error(k(174));
  return e;
}
function Ao(e, t) {
  switch ((D(nr, t), D(tr, e), D(Be, pr), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ci(null, '');
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Ci(t, e)));
  }
  (U(Be), D(Be, t));
}
function cn() {
  (U(Be), U(tr), U(nr));
}
function Ku(e) {
  _t(nr.current);
  var t = _t(Be.current),
    n = Ci(t, e.type);
  t !== n && (D(tr, e), D(Be, n));
}
function Bo(e) {
  tr.current === e && (U(Be), U(tr));
}
var V = xt(0);
function sl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && ((n = n.dehydrated), n === null || n.data === '$?' || n.data === '$!'))
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var oi = [];
function Vo() {
  for (var e = 0; e < oi.length; e++) oi[e]._workInProgressVersionPrimary = null;
  oi.length = 0;
}
var $r = Ze.ReactCurrentDispatcher,
  si = Ze.ReactCurrentBatchConfig,
  Ot = 0,
  W = null,
  G = null,
  b = null,
  al = !1,
  An = !1,
  rr = 0,
  ap = 0;
function le() {
  throw Error(k(321));
}
function Wo(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!De(e[n], t[n])) return !1;
  return !0;
}
function Ho(e, t, n, r, l, i) {
  if (
    ((Ot = i),
    (W = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    ($r.current = e === null || e.memoizedState === null ? fp : pp),
    (e = n(r, l)),
    An)
  ) {
    i = 0;
    do {
      if (((An = !1), (rr = 0), 25 <= i)) throw Error(k(301));
      ((i += 1), (b = G = null), (t.updateQueue = null), ($r.current = hp), (e = n(r, l)));
    } while (An);
  }
  if (
    (($r.current = ul),
    (t = G !== null && G.next !== null),
    (Ot = 0),
    (b = G = W = null),
    (al = !1),
    t)
  )
    throw Error(k(300));
  return e;
}
function Jo() {
  var e = rr !== 0;
  return ((rr = 0), e);
}
function Ue() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return (b === null ? (W.memoizedState = b = e) : (b = b.next = e), b);
}
function Le() {
  if (G === null) {
    var e = W.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = G.next;
  var t = b === null ? W.memoizedState : b.next;
  if (t !== null) ((b = t), (G = e));
  else {
    if (e === null) throw Error(k(310));
    ((G = e),
      (e = {
        memoizedState: G.memoizedState,
        baseState: G.baseState,
        baseQueue: G.baseQueue,
        queue: G.queue,
        next: null,
      }),
      b === null ? (W.memoizedState = b = e) : (b = b.next = e));
  }
  return b;
}
function lr(e, t) {
  return typeof t == 'function' ? t(e) : t;
}
function ai(e) {
  var t = Le(),
    n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = G,
    l = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (l !== null) {
      var o = l.next;
      ((l.next = i.next), (i.next = o));
    }
    ((r.baseQueue = l = i), (n.pending = null));
  }
  if (l !== null) {
    ((i = l.next), (r = r.baseState));
    var s = (o = null),
      u = null,
      c = i;
    do {
      var p = c.lane;
      if ((Ot & p) === p)
        (u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action)));
      else {
        var h = {
          lane: p,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        (u === null ? ((s = u = h), (o = r)) : (u = u.next = h), (W.lanes |= p), (It |= p));
      }
      c = c.next;
    } while (c !== null && c !== i);
    (u === null ? (o = r) : (u.next = s),
      De(r, t.memoizedState) || (pe = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = u),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do ((i = l.lane), (W.lanes |= i), (It |= i), (l = l.next));
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ui(e) {
  var t = Le(),
    n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    l = n.pending,
    i = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var o = (l = l.next);
    do ((i = e(i, o.action)), (o = o.next));
    while (o !== l);
    (De(i, t.memoizedState) || (pe = !0),
      (t.memoizedState = i),
      t.baseQueue === null && (t.baseState = i),
      (n.lastRenderedState = i));
  }
  return [i, r];
}
function Yu() {}
function Xu(e, t) {
  var n = W,
    r = Le(),
    l = t(),
    i = !De(r.memoizedState, l);
  if (
    (i && ((r.memoizedState = l), (pe = !0)),
    (r = r.queue),
    Qo(qu.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || (b !== null && b.memoizedState.tag & 1))
  ) {
    if (((n.flags |= 2048), ir(9, Zu.bind(null, n, r, l, t), void 0, null), ee === null))
      throw Error(k(349));
    Ot & 30 || Gu(n, t, l);
  }
  return l;
}
function Gu(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = W.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }), (W.updateQueue = t), (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function Zu(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), bu(t) && ec(e));
}
function qu(e, t, n) {
  return n(function () {
    bu(t) && ec(e);
  });
}
function bu(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !De(e, n);
  } catch {
    return !0;
  }
}
function ec(e) {
  var t = Xe(e, 1);
  t !== null && Ie(t, e, 1, -1);
}
function bs(e) {
  var t = Ue();
  return (
    typeof e == 'function' && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: lr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = dp.bind(null, W, e)),
    [t.memoizedState, e]
  );
}
function ir(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = W.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }), (W.updateQueue = t), (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function tc() {
  return Le().memoizedState;
}
function Ar(e, t, n, r) {
  var l = Ue();
  ((W.flags |= e), (l.memoizedState = ir(1 | t, n, void 0, r === void 0 ? null : r)));
}
function jl(e, t, n, r) {
  var l = Le();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (G !== null) {
    var o = G.memoizedState;
    if (((i = o.destroy), r !== null && Wo(r, o.deps))) {
      l.memoizedState = ir(t, n, i, r);
      return;
    }
  }
  ((W.flags |= e), (l.memoizedState = ir(1 | t, n, i, r)));
}
function ea(e, t) {
  return Ar(8390656, 8, e, t);
}
function Qo(e, t) {
  return jl(2048, 8, e, t);
}
function nc(e, t) {
  return jl(4, 2, e, t);
}
function rc(e, t) {
  return jl(4, 4, e, t);
}
function lc(e, t) {
  if (typeof t == 'function')
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function ic(e, t, n) {
  return ((n = n != null ? n.concat([e]) : null), jl(4, 4, lc.bind(null, t, e), n));
}
function Ko() {}
function oc(e, t) {
  var n = Le();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Wo(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
}
function sc(e, t) {
  var n = Le();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Wo(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function ac(e, t, n) {
  return Ot & 21
    ? (De(n, t) || ((n = pu()), (W.lanes |= n), (It |= n), (e.baseState = !0)), t)
    : (e.baseState && ((e.baseState = !1), (pe = !0)), (e.memoizedState = n));
}
function up(e, t) {
  var n = I;
  ((I = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = si.transition;
  si.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((I = n), (si.transition = r));
  }
}
function uc() {
  return Le().memoizedState;
}
function cp(e, t, n) {
  var r = pt(e);
  if (((n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }), cc(e)))
    dc(t, n);
  else if (((n = Ju(e, t, n, r)), n !== null)) {
    var l = ue();
    (Ie(n, e, r, l), fc(n, t, r));
  }
}
function dp(e, t, n) {
  var r = pt(e),
    l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (cc(e)) dc(t, l);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && ((i = t.lastRenderedReducer), i !== null))
      try {
        var o = t.lastRenderedState,
          s = i(o, n);
        if (((l.hasEagerState = !0), (l.eagerState = s), De(s, o))) {
          var u = t.interleaved;
          (u === null ? ((l.next = l), Uo(t)) : ((l.next = u.next), (u.next = l)),
            (t.interleaved = l));
          return;
        }
      } catch {
      } finally {
      }
    ((n = Ju(e, t, l, r)), n !== null && ((l = ue()), Ie(n, e, r, l), fc(n, t, r)));
  }
}
function cc(e) {
  var t = e.alternate;
  return e === W || (t !== null && t === W);
}
function dc(e, t) {
  An = al = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)), (e.pending = t));
}
function fc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Co(e, n));
  }
}
var ul = {
    readContext: _e,
    useCallback: le,
    useContext: le,
    useEffect: le,
    useImperativeHandle: le,
    useInsertionEffect: le,
    useLayoutEffect: le,
    useMemo: le,
    useReducer: le,
    useRef: le,
    useState: le,
    useDebugValue: le,
    useDeferredValue: le,
    useTransition: le,
    useMutableSource: le,
    useSyncExternalStore: le,
    useId: le,
    unstable_isNewReconciler: !1,
  },
  fp = {
    readContext: _e,
    useCallback: function (e, t) {
      return ((Ue().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: _e,
    useEffect: ea,
    useImperativeHandle: function (e, t, n) {
      return ((n = n != null ? n.concat([e]) : null), Ar(4194308, 4, lc.bind(null, t, e), n));
    },
    useLayoutEffect: function (e, t) {
      return Ar(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Ar(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Ue();
      return ((t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e);
    },
    useReducer: function (e, t, n) {
      var r = Ue();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = cp.bind(null, W, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Ue();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: bs,
    useDebugValue: Ko,
    useDeferredValue: function (e) {
      return (Ue().memoizedState = e);
    },
    useTransition: function () {
      var e = bs(!1),
        t = e[0];
      return ((e = up.bind(null, e[1])), (Ue().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = W,
        l = Ue();
      if (A) {
        if (n === void 0) throw Error(k(407));
        n = n();
      } else {
        if (((n = t()), ee === null)) throw Error(k(349));
        Ot & 30 || Gu(r, t, n);
      }
      l.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return (
        (l.queue = i),
        ea(qu.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        ir(9, Zu.bind(null, r, i, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Ue(),
        t = ee.identifierPrefix;
      if (A) {
        var n = Je,
          r = He;
        ((n = (r & ~(1 << (32 - Oe(r) - 1))).toString(32) + n),
          (t = ':' + t + 'R' + n),
          (n = rr++),
          0 < n && (t += 'H' + n.toString(32)),
          (t += ':'));
      } else ((n = ap++), (t = ':' + t + 'r' + n.toString(32) + ':'));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  pp = {
    readContext: _e,
    useCallback: oc,
    useContext: _e,
    useEffect: Qo,
    useImperativeHandle: ic,
    useInsertionEffect: nc,
    useLayoutEffect: rc,
    useMemo: sc,
    useReducer: ai,
    useRef: tc,
    useState: function () {
      return ai(lr);
    },
    useDebugValue: Ko,
    useDeferredValue: function (e) {
      var t = Le();
      return ac(t, G.memoizedState, e);
    },
    useTransition: function () {
      var e = ai(lr)[0],
        t = Le().memoizedState;
      return [e, t];
    },
    useMutableSource: Yu,
    useSyncExternalStore: Xu,
    useId: uc,
    unstable_isNewReconciler: !1,
  },
  hp = {
    readContext: _e,
    useCallback: oc,
    useContext: _e,
    useEffect: Qo,
    useImperativeHandle: ic,
    useInsertionEffect: nc,
    useLayoutEffect: rc,
    useMemo: sc,
    useReducer: ui,
    useRef: tc,
    useState: function () {
      return ui(lr);
    },
    useDebugValue: Ko,
    useDeferredValue: function (e) {
      var t = Le();
      return G === null ? (t.memoizedState = e) : ac(t, G.memoizedState, e);
    },
    useTransition: function () {
      var e = ui(lr)[0],
        t = Le().memoizedState;
      return [e, t];
    },
    useMutableSource: Yu,
    useSyncExternalStore: Xu,
    useId: uc,
    unstable_isNewReconciler: !1,
  };
function ze(e, t) {
  if (e && e.defaultProps) {
    ((t = J({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ji(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : J({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var El = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Ut(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = ue(),
      l = pt(e),
      i = Qe(r, l);
    ((i.payload = t),
      n != null && (i.callback = n),
      (t = dt(e, i, l)),
      t !== null && (Ie(t, e, l, r), Ur(t, e, l)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = ue(),
      l = pt(e),
      i = Qe(r, l);
    ((i.tag = 1),
      (i.payload = t),
      n != null && (i.callback = n),
      (t = dt(e, i, l)),
      t !== null && (Ie(t, e, l, r), Ur(t, e, l)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = ue(),
      r = pt(e),
      l = Qe(n, r);
    ((l.tag = 2),
      t != null && (l.callback = t),
      (t = dt(e, l, r)),
      t !== null && (Ie(t, e, r, n), Ur(t, e, r)));
  },
};
function ta(e, t, n, r, l, i, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == 'function'
      ? e.shouldComponentUpdate(r, i, o)
      : t.prototype && t.prototype.isPureReactComponent
        ? !Zn(n, r) || !Zn(l, i)
        : !0
  );
}
function pc(e, t, n) {
  var r = !1,
    l = vt,
    i = t.contextType;
  return (
    typeof i == 'object' && i !== null
      ? (i = _e(i))
      : ((l = me(t) ? Rt : se.current),
        (r = t.contextTypes),
        (i = (r = r != null) ? sn(e, l) : vt)),
    (t = new t(n, i)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = El),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    t
  );
}
function na(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == 'function' && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == 'function' &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && El.enqueueReplaceState(t, t.state, null));
}
function Qi(e, t, n, r) {
  var l = e.stateNode;
  ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), $o(e));
  var i = t.contextType;
  (typeof i == 'object' && i !== null
    ? (l.context = _e(i))
    : ((i = me(t) ? Rt : se.current), (l.context = sn(e, i))),
    (l.state = e.memoizedState),
    (i = t.getDerivedStateFromProps),
    typeof i == 'function' && (Ji(e, t, i, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == 'function' ||
      typeof l.getSnapshotBeforeUpdate == 'function' ||
      (typeof l.UNSAFE_componentWillMount != 'function' &&
        typeof l.componentWillMount != 'function') ||
      ((t = l.state),
      typeof l.componentWillMount == 'function' && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == 'function' && l.UNSAFE_componentWillMount(),
      t !== l.state && El.enqueueReplaceState(l, l.state, null),
      ol(e, n, l, r),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == 'function' && (e.flags |= 4194308));
}
function dn(e, t) {
  try {
    var n = '',
      r = t;
    do ((n += Bd(r)), (r = r.return));
    while (r);
    var l = n;
  } catch (i) {
    l =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function ci(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ki(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var mp = typeof WeakMap == 'function' ? WeakMap : Map;
function hc(e, t, n) {
  ((n = Qe(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (dl || ((dl = !0), (ro = r)), Ki(e, t));
    }),
    n
  );
}
function mc(e, t, n) {
  ((n = Qe(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == 'function') {
    var l = t.value;
    ((n.payload = function () {
      return r(l);
    }),
      (n.callback = function () {
        Ki(e, t);
      }));
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == 'function' &&
      (n.callback = function () {
        (Ki(e, t), typeof r != 'function' && (ft === null ? (ft = new Set([this])) : ft.add(this)));
        var o = t.stack;
        this.componentDidCatch(t.value, { componentStack: o !== null ? o : '' });
      }),
    n
  );
}
function ra(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new mp();
    var l = new Set();
    r.set(t, l);
  } else ((l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l)));
  l.has(n) || (l.add(n), (e = Lp.bind(null, e, t, n)), t.then(e, e));
}
function la(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) && ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function ia(e, t, n, r, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null ? (n.tag = 17) : ((t = Qe(-1, 1)), (t.tag = 2), dt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var yp = Ze.ReactCurrentOwner,
  pe = !1;
function ae(e, t, n, r) {
  t.child = e === null ? Hu(t, null, n, r) : un(t, e.child, n, r);
}
function oa(e, t, n, r, l) {
  n = n.render;
  var i = t.ref;
  return (
    rn(t, l),
    (r = Ho(e, t, n, r, i, l)),
    (n = Jo()),
    e !== null && !pe
      ? ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l), Ge(e, t, l))
      : (A && n && Ro(t), (t.flags |= 1), ae(e, t, r, l), t.child)
  );
}
function sa(e, t, n, r, l) {
  if (e === null) {
    var i = n.type;
    return typeof i == 'function' &&
      !ts(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = i), yc(e, t, i, r, l))
      : ((e = Hr(n.type, null, r, t, t.mode, l)), (e.ref = t.ref), (e.return = t), (t.child = e));
  }
  if (((i = e.child), !(e.lanes & l))) {
    var o = i.memoizedProps;
    if (((n = n.compare), (n = n !== null ? n : Zn), n(o, r) && e.ref === t.ref))
      return Ge(e, t, l);
  }
  return ((t.flags |= 1), (e = ht(i, r)), (e.ref = t.ref), (e.return = t), (t.child = e));
}
function yc(e, t, n, r, l) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (Zn(i, r) && e.ref === t.ref)
      if (((pe = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0)) e.flags & 131072 && (pe = !0);
      else return ((t.lanes = e.lanes), Ge(e, t, l));
  }
  return Yi(e, t, n, r, l);
}
function vc(e, t, n) {
  var r = t.pendingProps,
    l = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === 'hidden')
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        D(qt, ge),
        (ge |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }),
          (t.updateQueue = null),
          D(qt, ge),
          (ge |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        D(qt, ge),
        (ge |= r));
    }
  else
    (i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
      D(qt, ge),
      (ge |= r));
  return (ae(e, t, l, n), t.child);
}
function gc(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Yi(e, t, n, r, l) {
  var i = me(n) ? Rt : se.current;
  return (
    (i = sn(t, i)),
    rn(t, l),
    (n = Ho(e, t, n, r, i, l)),
    (r = Jo()),
    e !== null && !pe
      ? ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l), Ge(e, t, l))
      : (A && r && Ro(t), (t.flags |= 1), ae(e, t, n, l), t.child)
  );
}
function aa(e, t, n, r, l) {
  if (me(n)) {
    var i = !0;
    tl(t);
  } else i = !1;
  if ((rn(t, l), t.stateNode === null)) (Br(e, t), pc(t, n, r), Qi(t, n, r, l), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      s = t.memoizedProps;
    o.props = s;
    var u = o.context,
      c = n.contextType;
    typeof c == 'object' && c !== null
      ? (c = _e(c))
      : ((c = me(n) ? Rt : se.current), (c = sn(t, c)));
    var p = n.getDerivedStateFromProps,
      h = typeof p == 'function' || typeof o.getSnapshotBeforeUpdate == 'function';
    (h ||
      (typeof o.UNSAFE_componentWillReceiveProps != 'function' &&
        typeof o.componentWillReceiveProps != 'function') ||
      ((s !== r || u !== c) && na(t, o, r, c)),
      (tt = !1));
    var y = t.memoizedState;
    ((o.state = y),
      ol(t, r, o, l),
      (u = t.memoizedState),
      s !== r || y !== u || he.current || tt
        ? (typeof p == 'function' && (Ji(t, n, p, r), (u = t.memoizedState)),
          (s = tt || ta(t, n, s, r, y, u, c))
            ? (h ||
                (typeof o.UNSAFE_componentWillMount != 'function' &&
                  typeof o.componentWillMount != 'function') ||
                (typeof o.componentWillMount == 'function' && o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == 'function' && o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == 'function' && (t.flags |= 4194308))
            : (typeof o.componentDidMount == 'function' && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = u)),
          (o.props = r),
          (o.state = u),
          (o.context = c),
          (r = s))
        : (typeof o.componentDidMount == 'function' && (t.flags |= 4194308), (r = !1)));
  } else {
    ((o = t.stateNode),
      Qu(e, t),
      (s = t.memoizedProps),
      (c = t.type === t.elementType ? s : ze(t.type, s)),
      (o.props = c),
      (h = t.pendingProps),
      (y = o.context),
      (u = n.contextType),
      typeof u == 'object' && u !== null
        ? (u = _e(u))
        : ((u = me(n) ? Rt : se.current), (u = sn(t, u))));
    var g = n.getDerivedStateFromProps;
    ((p = typeof g == 'function' || typeof o.getSnapshotBeforeUpdate == 'function') ||
      (typeof o.UNSAFE_componentWillReceiveProps != 'function' &&
        typeof o.componentWillReceiveProps != 'function') ||
      ((s !== h || y !== u) && na(t, o, r, u)),
      (tt = !1),
      (y = t.memoizedState),
      (o.state = y),
      ol(t, r, o, l));
    var x = t.memoizedState;
    s !== h || y !== x || he.current || tt
      ? (typeof g == 'function' && (Ji(t, n, g, r), (x = t.memoizedState)),
        (c = tt || ta(t, n, c, r, y, x, u) || !1)
          ? (p ||
              (typeof o.UNSAFE_componentWillUpdate != 'function' &&
                typeof o.componentWillUpdate != 'function') ||
              (typeof o.componentWillUpdate == 'function' && o.componentWillUpdate(r, x, u),
              typeof o.UNSAFE_componentWillUpdate == 'function' &&
                o.UNSAFE_componentWillUpdate(r, x, u)),
            typeof o.componentDidUpdate == 'function' && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == 'function' && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != 'function' ||
              (s === e.memoizedProps && y === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != 'function' ||
              (s === e.memoizedProps && y === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = x)),
        (o.props = r),
        (o.state = x),
        (o.context = u),
        (r = c))
      : (typeof o.componentDidUpdate != 'function' ||
          (s === e.memoizedProps && y === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != 'function' ||
          (s === e.memoizedProps && y === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Xi(e, t, n, r, i, l);
}
function Xi(e, t, n, r, l, i) {
  gc(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return (l && Ks(t, n, !1), Ge(e, t, i));
  ((r = t.stateNode), (yp.current = t));
  var s = o && typeof n.getDerivedStateFromError != 'function' ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = un(t, e.child, null, i)), (t.child = un(t, null, s, i)))
      : ae(e, t, s, i),
    (t.memoizedState = r.state),
    l && Ks(t, n, !0),
    t.child
  );
}
function xc(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? Qs(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && Qs(e, t.context, !1),
    Ao(e, t.containerInfo));
}
function ua(e, t, n, r, l) {
  return (an(), Oo(l), (t.flags |= 256), ae(e, t, n, r), t.child);
}
var Gi = { dehydrated: null, treeContext: null, retryLane: 0 };
function Zi(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function wc(e, t, n) {
  var r = t.pendingProps,
    l = V.current,
    i = !1,
    o = (t.flags & 128) !== 0,
    s;
  if (
    ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    s ? ((i = !0), (t.flags &= -129)) : (e === null || e.memoizedState !== null) && (l |= 1),
    D(V, l & 1),
    e === null)
  )
    return (
      Wi(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1 ? (e.data === '$!' ? (t.lanes = 8) : (t.lanes = 1073741824)) : (t.lanes = 1),
          null)
        : ((o = r.children),
          (e = r.fallback),
          i
            ? ((r = t.mode),
              (i = t.child),
              (o = { mode: 'hidden', children: o }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = o))
                : (i = Ll(o, r, 0, null)),
              (e = zt(e, r, n, null)),
              (i.return = t),
              (e.return = t),
              (i.sibling = e),
              (t.child = i),
              (t.child.memoizedState = Zi(n)),
              (t.memoizedState = Gi),
              e)
            : Yo(t, o))
    );
  if (((l = e.memoizedState), l !== null && ((s = l.dehydrated), s !== null)))
    return vp(e, t, o, r, s, l, n);
  if (i) {
    ((i = r.fallback), (o = t.mode), (l = e.child), (s = l.sibling));
    var u = { mode: 'hidden', children: r.children };
    return (
      !(o & 1) && t.child !== l
        ? ((r = t.child), (r.childLanes = 0), (r.pendingProps = u), (t.deletions = null))
        : ((r = ht(l, u)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
      s !== null ? (i = ht(s, i)) : ((i = zt(i, o, n, null)), (i.flags |= 2)),
      (i.return = t),
      (r.return = t),
      (r.sibling = i),
      (t.child = r),
      (r = i),
      (i = t.child),
      (o = e.child.memoizedState),
      (o =
        o === null
          ? Zi(n)
          : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }),
      (i.memoizedState = o),
      (i.childLanes = e.childLanes & ~n),
      (t.memoizedState = Gi),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = ht(i, { mode: 'visible', children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions), n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function Yo(e, t) {
  return (
    (t = Ll({ mode: 'visible', children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Lr(e, t, n, r) {
  return (
    r !== null && Oo(r),
    un(t, e.child, null, n),
    (e = Yo(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function vp(e, t, n, r, l, i, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = ci(Error(k(422)))), Lr(e, t, o, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((i = r.fallback),
          (l = t.mode),
          (r = Ll({ mode: 'visible', children: r.children }, l, 0, null)),
          (i = zt(i, l, o, null)),
          (i.flags |= 2),
          (r.return = t),
          (i.return = t),
          (r.sibling = i),
          (t.child = r),
          t.mode & 1 && un(t, e.child, null, o),
          (t.child.memoizedState = Zi(o)),
          (t.memoizedState = Gi),
          i);
  if (!(t.mode & 1)) return Lr(e, t, o, null);
  if (l.data === '$!') {
    if (((r = l.nextSibling && l.nextSibling.dataset), r)) var s = r.dgst;
    return ((r = s), (i = Error(k(419))), (r = ci(i, r, void 0)), Lr(e, t, o, r));
  }
  if (((s = (o & e.childLanes) !== 0), pe || s)) {
    if (((r = ee), r !== null)) {
      switch (o & -o) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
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
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      ((l = l & (r.suspendedLanes | o) ? 0 : l),
        l !== 0 && l !== i.retryLane && ((i.retryLane = l), Xe(e, l), Ie(r, e, l, -1)));
    }
    return (es(), (r = ci(Error(k(421)))), Lr(e, t, o, r));
  }
  return l.data === '$?'
    ? ((t.flags |= 128), (t.child = e.child), (t = Tp.bind(null, e)), (l._reactRetry = t), null)
    : ((e = i.treeContext),
      (xe = ct(l.nextSibling)),
      (we = t),
      (A = !0),
      (Me = null),
      e !== null &&
        ((Ce[je++] = He),
        (Ce[je++] = Je),
        (Ce[je++] = Mt),
        (He = e.id),
        (Je = e.overflow),
        (Mt = t)),
      (t = Yo(t, r.children)),
      (t.flags |= 4096),
      t);
}
function ca(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), Hi(e.return, t, n));
}
function di(e, t, n, r, l) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = l));
}
function Sc(e, t, n) {
  var r = t.pendingProps,
    l = r.revealOrder,
    i = r.tail;
  if ((ae(e, t, r.children, n), (r = V.current), r & 2)) ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ca(e, n, t);
        else if (e.tag === 19) ca(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((D(V, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case 'forwards':
        for (n = t.child, l = null; n !== null; )
          ((e = n.alternate), e !== null && sl(e) === null && (l = n), (n = n.sibling));
        ((n = l),
          n === null ? ((l = t.child), (t.child = null)) : ((l = n.sibling), (n.sibling = null)),
          di(t, !1, l, n, i));
        break;
      case 'backwards':
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && sl(e) === null)) {
            t.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
        }
        di(t, !0, n, null, i);
        break;
      case 'together':
        di(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Br(e, t) {
  !(t.mode & 1) && e !== null && ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Ge(e, t, n) {
  if ((e !== null && (t.dependencies = e.dependencies), (It |= t.lanes), !(n & t.childLanes)))
    return null;
  if (e !== null && t.child !== e.child) throw Error(k(153));
  if (t.child !== null) {
    for (e = t.child, n = ht(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
      ((e = e.sibling), (n = n.sibling = ht(e, e.pendingProps)), (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function gp(e, t, n) {
  switch (t.tag) {
    case 3:
      (xc(t), an());
      break;
    case 5:
      Ku(t);
      break;
    case 1:
      me(t.type) && tl(t);
      break;
    case 4:
      Ao(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        l = t.memoizedProps.value;
      (D(ll, r._currentValue), (r._currentValue = l));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (D(V, V.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? wc(e, t, n)
            : (D(V, V.current & 1), (e = Ge(e, t, n)), e !== null ? e.sibling : null);
      D(V, V.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Sc(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null && ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        D(V, V.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), vc(e, t, n));
  }
  return Ge(e, t, n);
}
var kc, qi, Nc, Cc;
kc = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
qi = function () {};
Nc = function (e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    ((e = t.stateNode), _t(Be.current));
    var i = null;
    switch (n) {
      case 'input':
        ((l = wi(e, l)), (r = wi(e, r)), (i = []));
        break;
      case 'select':
        ((l = J({}, l, { value: void 0 })), (r = J({}, r, { value: void 0 })), (i = []));
        break;
      case 'textarea':
        ((l = Ni(e, l)), (r = Ni(e, r)), (i = []));
        break;
      default:
        typeof l.onClick != 'function' && typeof r.onClick == 'function' && (e.onclick = br);
    }
    ji(n, r);
    var o;
    n = null;
    for (c in l)
      if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
        if (c === 'style') {
          var s = l[c];
          for (o in s) s.hasOwnProperty(o) && (n || (n = {}), (n[o] = ''));
        } else
          c !== 'dangerouslySetInnerHTML' &&
            c !== 'children' &&
            c !== 'suppressContentEditableWarning' &&
            c !== 'suppressHydrationWarning' &&
            c !== 'autoFocus' &&
            (Hn.hasOwnProperty(c) ? i || (i = []) : (i = i || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (
        ((s = l != null ? l[c] : void 0),
        r.hasOwnProperty(c) && u !== s && (u != null || s != null))
      )
        if (c === 'style')
          if (s) {
            for (o in s)
              !s.hasOwnProperty(o) || (u && u.hasOwnProperty(o)) || (n || (n = {}), (n[o] = ''));
            for (o in u) u.hasOwnProperty(o) && s[o] !== u[o] && (n || (n = {}), (n[o] = u[o]));
          } else (n || (i || (i = []), i.push(c, n)), (n = u));
        else
          c === 'dangerouslySetInnerHTML'
            ? ((u = u ? u.__html : void 0),
              (s = s ? s.__html : void 0),
              u != null && s !== u && (i = i || []).push(c, u))
            : c === 'children'
              ? (typeof u != 'string' && typeof u != 'number') || (i = i || []).push(c, '' + u)
              : c !== 'suppressContentEditableWarning' &&
                c !== 'suppressHydrationWarning' &&
                (Hn.hasOwnProperty(c)
                  ? (u != null && c === 'onScroll' && F('scroll', e), i || s === u || (i = []))
                  : (i = i || []).push(c, u));
    }
    n && (i = i || []).push('style', n);
    var c = i;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Cc = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function _n(e, t) {
  if (!A)
    switch (e.tailMode) {
      case 'hidden':
        t = e.tail;
        for (var n = null; t !== null; ) (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case 'collapsed':
        n = e.tail;
        for (var r = null; n !== null; ) (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ie(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var l = e.child; l !== null; )
      ((n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags & 14680064),
        (r |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling));
  else
    for (l = e.child; l !== null; )
      ((n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags),
        (r |= l.flags),
        (l.return = e),
        (l = l.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function xp(e, t, n) {
  var r = t.pendingProps;
  switch ((Mo(t), t.tag)) {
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
      return (ie(t), null);
    case 1:
      return (me(t.type) && el(), ie(t), null);
    case 3:
      return (
        (r = t.stateNode),
        cn(),
        U(he),
        U(se),
        Vo(),
        r.pendingContext && ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Pr(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Me !== null && (oo(Me), (Me = null)))),
        qi(e, t),
        ie(t),
        null
      );
    case 5:
      Bo(t);
      var l = _t(nr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Nc(e, t, n, r, l), e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(k(166));
          return (ie(t), null);
        }
        if (((e = _t(Be.current)), Pr(t))) {
          ((r = t.stateNode), (n = t.type));
          var i = t.memoizedProps;
          switch (((r[$e] = t), (r[er] = i), (e = (t.mode & 1) !== 0), n)) {
            case 'dialog':
              (F('cancel', r), F('close', r));
              break;
            case 'iframe':
            case 'object':
            case 'embed':
              F('load', r);
              break;
            case 'video':
            case 'audio':
              for (l = 0; l < Mn.length; l++) F(Mn[l], r);
              break;
            case 'source':
              F('error', r);
              break;
            case 'img':
            case 'image':
            case 'link':
              (F('error', r), F('load', r));
              break;
            case 'details':
              F('toggle', r);
              break;
            case 'input':
              (xs(r, i), F('invalid', r));
              break;
            case 'select':
              ((r._wrapperState = { wasMultiple: !!i.multiple }), F('invalid', r));
              break;
            case 'textarea':
              (Ss(r, i), F('invalid', r));
          }
          (ji(n, i), (l = null));
          for (var o in i)
            if (i.hasOwnProperty(o)) {
              var s = i[o];
              o === 'children'
                ? typeof s == 'string'
                  ? r.textContent !== s &&
                    (i.suppressHydrationWarning !== !0 && Er(r.textContent, s, e),
                    (l = ['children', s]))
                  : typeof s == 'number' &&
                    r.textContent !== '' + s &&
                    (i.suppressHydrationWarning !== !0 && Er(r.textContent, s, e),
                    (l = ['children', '' + s]))
                : Hn.hasOwnProperty(o) && s != null && o === 'onScroll' && F('scroll', r);
            }
          switch (n) {
            case 'input':
              (gr(r), ws(r, i, !0));
              break;
            case 'textarea':
              (gr(r), ks(r));
              break;
            case 'select':
            case 'option':
              break;
            default:
              typeof i.onClick == 'function' && (r.onclick = br);
          }
          ((r = l), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = l.nodeType === 9 ? l : l.ownerDocument),
            e === 'http://www.w3.org/1999/xhtml' && (e = qa(n)),
            e === 'http://www.w3.org/1999/xhtml'
              ? n === 'script'
                ? ((e = o.createElement('div')),
                  (e.innerHTML = '<script><\/script>'),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == 'string'
                  ? (e = o.createElement(n, { is: r.is }))
                  : ((e = o.createElement(n)),
                    n === 'select' &&
                      ((o = e), r.multiple ? (o.multiple = !0) : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[$e] = t),
            (e[er] = r),
            kc(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = Ei(n, r)), n)) {
              case 'dialog':
                (F('cancel', e), F('close', e), (l = r));
                break;
              case 'iframe':
              case 'object':
              case 'embed':
                (F('load', e), (l = r));
                break;
              case 'video':
              case 'audio':
                for (l = 0; l < Mn.length; l++) F(Mn[l], e);
                l = r;
                break;
              case 'source':
                (F('error', e), (l = r));
                break;
              case 'img':
              case 'image':
              case 'link':
                (F('error', e), F('load', e), (l = r));
                break;
              case 'details':
                (F('toggle', e), (l = r));
                break;
              case 'input':
                (xs(e, r), (l = wi(e, r)), F('invalid', e));
                break;
              case 'option':
                l = r;
                break;
              case 'select':
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (l = J({}, r, { value: void 0 })),
                  F('invalid', e));
                break;
              case 'textarea':
                (Ss(e, r), (l = Ni(e, r)), F('invalid', e));
                break;
              default:
                l = r;
            }
            (ji(n, l), (s = l));
            for (i in s)
              if (s.hasOwnProperty(i)) {
                var u = s[i];
                i === 'style'
                  ? tu(e, u)
                  : i === 'dangerouslySetInnerHTML'
                    ? ((u = u ? u.__html : void 0), u != null && ba(e, u))
                    : i === 'children'
                      ? typeof u == 'string'
                        ? (n !== 'textarea' || u !== '') && Jn(e, u)
                        : typeof u == 'number' && Jn(e, '' + u)
                      : i !== 'suppressContentEditableWarning' &&
                        i !== 'suppressHydrationWarning' &&
                        i !== 'autoFocus' &&
                        (Hn.hasOwnProperty(i)
                          ? u != null && i === 'onScroll' && F('scroll', e)
                          : u != null && go(e, i, u, o));
              }
            switch (n) {
              case 'input':
                (gr(e), ws(e, r, !1));
                break;
              case 'textarea':
                (gr(e), ks(e));
                break;
              case 'option':
                r.value != null && e.setAttribute('value', '' + yt(r.value));
                break;
              case 'select':
                ((e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? bt(e, !!r.multiple, i, !1)
                    : r.defaultValue != null && bt(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof l.onClick == 'function' && (e.onclick = br);
            }
            switch (n) {
              case 'button':
              case 'input':
              case 'select':
              case 'textarea':
                r = !!r.autoFocus;
                break e;
              case 'img':
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (ie(t), null);
    case 6:
      if (e && t.stateNode != null) Cc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != 'string' && t.stateNode === null) throw Error(k(166));
        if (((n = _t(nr.current)), _t(Be.current), Pr(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[$e] = t),
            (i = r.nodeValue !== n) && ((e = we), e !== null))
          )
            switch (e.tag) {
              case 3:
                Er(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Er(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[$e] = t),
            (t.stateNode = r));
      }
      return (ie(t), null);
    case 13:
      if (
        (U(V),
        (r = t.memoizedState),
        e === null || (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (A && xe !== null && t.mode & 1 && !(t.flags & 128))
          (Vu(), an(), (t.flags |= 98560), (i = !1));
        else if (((i = Pr(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(k(318));
            if (((i = t.memoizedState), (i = i !== null ? i.dehydrated : null), !i))
              throw Error(k(317));
            i[$e] = t;
          } else (an(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4));
          (ie(t), (i = !1));
        } else (Me !== null && (oo(Me), (Me = null)), (i = !0));
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 && (e === null || V.current & 1 ? Z === 0 && (Z = 3) : es())),
          t.updateQueue !== null && (t.flags |= 4),
          ie(t),
          null);
    case 4:
      return (cn(), qi(e, t), e === null && qn(t.stateNode.containerInfo), ie(t), null);
    case 10:
      return (Fo(t.type._context), ie(t), null);
    case 17:
      return (me(t.type) && el(), ie(t), null);
    case 19:
      if ((U(V), (i = t.memoizedState), i === null)) return (ie(t), null);
      if (((r = (t.flags & 128) !== 0), (o = i.rendering), o === null))
        if (r) _n(i, !1);
        else {
          if (Z !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((o = sl(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    _n(i, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  ((i = n),
                    (e = r),
                    (i.flags &= 14680066),
                    (o = i.alternate),
                    o === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = o.childLanes),
                        (i.lanes = o.lanes),
                        (i.child = o.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = o.memoizedProps),
                        (i.memoizedState = o.memoizedState),
                        (i.updateQueue = o.updateQueue),
                        (i.type = o.type),
                        (e = o.dependencies),
                        (i.dependencies =
                          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext })),
                    (n = n.sibling));
                return (D(V, (V.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          i.tail !== null &&
            Y() > fn &&
            ((t.flags |= 128), (r = !0), _n(i, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = sl(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              _n(i, !0),
              i.tail === null && i.tailMode === 'hidden' && !o.alternate && !A)
            )
              return (ie(t), null);
          } else
            2 * Y() - i.renderingStartTime > fn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), _n(i, !1), (t.lanes = 4194304));
        i.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = i.last), n !== null ? (n.sibling = o) : (t.child = o), (i.last = o));
      }
      return i.tail !== null
        ? ((t = i.tail),
          (i.rendering = t),
          (i.tail = t.sibling),
          (i.renderingStartTime = Y()),
          (t.sibling = null),
          (n = V.current),
          D(V, r ? (n & 1) | 2 : n & 1),
          t)
        : (ie(t), null);
    case 22:
    case 23:
      return (
        bo(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? ge & 1073741824 && (ie(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : ie(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(k(156, t.tag));
}
function wp(e, t) {
  switch ((Mo(t), t.tag)) {
    case 1:
      return (
        me(t.type) && el(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        cn(),
        U(he),
        U(se),
        Vo(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (Bo(t), null);
    case 13:
      if ((U(V), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(k(340));
        an();
      }
      return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
    case 19:
      return (U(V), null);
    case 4:
      return (cn(), null);
    case 10:
      return (Fo(t.type._context), null);
    case 22:
    case 23:
      return (bo(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Tr = !1,
  oe = !1,
  Sp = typeof WeakSet == 'function' ? WeakSet : Set,
  j = null;
function Zt(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == 'function')
      try {
        n(null);
      } catch (r) {
        Q(e, t, r);
      }
    else n.current = null;
}
function bi(e, t, n) {
  try {
    n();
  } catch (r) {
    Q(e, t, r);
  }
}
var da = !1;
function kp(e, t) {
  if (((Di = Gr), (e = Lu()), zo(e))) {
    if ('selectionStart' in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, i.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            s = -1,
            u = -1,
            c = 0,
            p = 0,
            h = e,
            y = null;
          t: for (;;) {
            for (
              var g;
              h !== n || (l !== 0 && h.nodeType !== 3) || (s = o + l),
                h !== i || (r !== 0 && h.nodeType !== 3) || (u = o + r),
                h.nodeType === 3 && (o += h.nodeValue.length),
                (g = h.firstChild) !== null;

            )
              ((y = h), (h = g));
            for (;;) {
              if (h === e) break t;
              if (
                (y === n && ++c === l && (s = o),
                y === i && ++p === r && (u = o),
                (g = h.nextSibling) !== null)
              )
                break;
              ((h = y), (y = h.parentNode));
            }
            h = g;
          }
          n = s === -1 || u === -1 ? null : { start: s, end: u };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Fi = { focusedElem: e, selectionRange: n }, Gr = !1, j = t; j !== null; )
    if (((t = j), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (j = e));
    else
      for (; j !== null; ) {
        t = j;
        try {
          var x = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (x !== null) {
                  var w = x.memoizedProps,
                    N = x.memoizedState,
                    f = t.stateNode,
                    d = f.getSnapshotBeforeUpdate(t.elementType === t.type ? w : ze(t.type, w), N);
                  f.__reactInternalSnapshotBeforeUpdate = d;
                }
                break;
              case 3:
                var m = t.stateNode.containerInfo;
                m.nodeType === 1
                  ? (m.textContent = '')
                  : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(k(163));
            }
        } catch (v) {
          Q(t, t.return, v);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (j = e));
          break;
        }
        j = t.return;
      }
  return ((x = da), (da = !1), x);
}
function Bn(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var l = (r = r.next);
    do {
      if ((l.tag & e) === e) {
        var i = l.destroy;
        ((l.destroy = void 0), i !== void 0 && bi(t, n, i));
      }
      l = l.next;
    } while (l !== r);
  }
}
function Pl(e, t) {
  if (((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function eo(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == 'function' ? t(e) : (t.current = e);
  }
}
function jc(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), jc(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null && (delete t[$e], delete t[er], delete t[Ai], delete t[lp], delete t[ip])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Ec(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function fa(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ec(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function to(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = br)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (to(e, t, n), e = e.sibling; e !== null; ) (to(e, t, n), (e = e.sibling));
}
function no(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (no(e, t, n), e = e.sibling; e !== null; ) (no(e, t, n), (e = e.sibling));
}
var te = null,
  Re = !1;
function be(e, t, n) {
  for (n = n.child; n !== null; ) (Pc(e, t, n), (n = n.sibling));
}
function Pc(e, t, n) {
  if (Ae && typeof Ae.onCommitFiberUnmount == 'function')
    try {
      Ae.onCommitFiberUnmount(xl, n);
    } catch {}
  switch (n.tag) {
    case 5:
      oe || Zt(n, t);
    case 6:
      var r = te,
        l = Re;
      ((te = null),
        be(e, t, n),
        (te = r),
        (Re = l),
        te !== null &&
          (Re
            ? ((e = te),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : te.removeChild(n.stateNode)));
      break;
    case 18:
      te !== null &&
        (Re
          ? ((e = te),
            (n = n.stateNode),
            e.nodeType === 8 ? li(e.parentNode, n) : e.nodeType === 1 && li(e, n),
            Xn(e))
          : li(te, n.stateNode));
      break;
    case 4:
      ((r = te),
        (l = Re),
        (te = n.stateNode.containerInfo),
        (Re = !0),
        be(e, t, n),
        (te = r),
        (Re = l));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!oe && ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))) {
        l = r = r.next;
        do {
          var i = l,
            o = i.destroy;
          ((i = i.tag), o !== void 0 && (i & 2 || i & 4) && bi(n, t, o), (l = l.next));
        } while (l !== r);
      }
      be(e, t, n);
      break;
    case 1:
      if (!oe && (Zt(n, t), (r = n.stateNode), typeof r.componentWillUnmount == 'function'))
        try {
          ((r.props = n.memoizedProps), (r.state = n.memoizedState), r.componentWillUnmount());
        } catch (s) {
          Q(n, t, s);
        }
      be(e, t, n);
      break;
    case 21:
      be(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((oe = (r = oe) || n.memoizedState !== null), be(e, t, n), (oe = r))
        : be(e, t, n);
      break;
    default:
      be(e, t, n);
  }
}
function pa(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Sp()),
      t.forEach(function (r) {
        var l = zp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      }));
  }
}
function Te(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e,
          o = t,
          s = o;
        e: for (; s !== null; ) {
          switch (s.tag) {
            case 5:
              ((te = s.stateNode), (Re = !1));
              break e;
            case 3:
              ((te = s.stateNode.containerInfo), (Re = !0));
              break e;
            case 4:
              ((te = s.stateNode.containerInfo), (Re = !0));
              break e;
          }
          s = s.return;
        }
        if (te === null) throw Error(k(160));
        (Pc(i, o, l), (te = null), (Re = !1));
        var u = l.alternate;
        (u !== null && (u.return = null), (l.return = null));
      } catch (c) {
        Q(l, t, c);
      }
    }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) (_c(t, e), (t = t.sibling));
}
function _c(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Te(t, e), Fe(e), r & 4)) {
        try {
          (Bn(3, e, e.return), Pl(3, e));
        } catch (w) {
          Q(e, e.return, w);
        }
        try {
          Bn(5, e, e.return);
        } catch (w) {
          Q(e, e.return, w);
        }
      }
      break;
    case 1:
      (Te(t, e), Fe(e), r & 512 && n !== null && Zt(n, n.return));
      break;
    case 5:
      if ((Te(t, e), Fe(e), r & 512 && n !== null && Zt(n, n.return), e.flags & 32)) {
        var l = e.stateNode;
        try {
          Jn(l, '');
        } catch (w) {
          Q(e, e.return, w);
        }
      }
      if (r & 4 && ((l = e.stateNode), l != null)) {
        var i = e.memoizedProps,
          o = n !== null ? n.memoizedProps : i,
          s = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            (s === 'input' && i.type === 'radio' && i.name != null && Ga(l, i), Ei(s, o));
            var c = Ei(s, i);
            for (o = 0; o < u.length; o += 2) {
              var p = u[o],
                h = u[o + 1];
              p === 'style'
                ? tu(l, h)
                : p === 'dangerouslySetInnerHTML'
                  ? ba(l, h)
                  : p === 'children'
                    ? Jn(l, h)
                    : go(l, p, h, c);
            }
            switch (s) {
              case 'input':
                Si(l, i);
                break;
              case 'textarea':
                Za(l, i);
                break;
              case 'select':
                var y = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var g = i.value;
                g != null
                  ? bt(l, !!i.multiple, g, !1)
                  : y !== !!i.multiple &&
                    (i.defaultValue != null
                      ? bt(l, !!i.multiple, i.defaultValue, !0)
                      : bt(l, !!i.multiple, i.multiple ? [] : '', !1));
            }
            l[er] = i;
          } catch (w) {
            Q(e, e.return, w);
          }
      }
      break;
    case 6:
      if ((Te(t, e), Fe(e), r & 4)) {
        if (e.stateNode === null) throw Error(k(162));
        ((l = e.stateNode), (i = e.memoizedProps));
        try {
          l.nodeValue = i;
        } catch (w) {
          Q(e, e.return, w);
        }
      }
      break;
    case 3:
      if ((Te(t, e), Fe(e), r & 4 && n !== null && n.memoizedState.isDehydrated))
        try {
          Xn(t.containerInfo);
        } catch (w) {
          Q(e, e.return, w);
        }
      break;
    case 4:
      (Te(t, e), Fe(e));
      break;
    case 13:
      (Te(t, e),
        Fe(e),
        (l = e.child),
        l.flags & 8192 &&
          ((i = l.memoizedState !== null),
          (l.stateNode.isHidden = i),
          !i || (l.alternate !== null && l.alternate.memoizedState !== null) || (Zo = Y())),
        r & 4 && pa(e));
      break;
    case 22:
      if (
        ((p = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((oe = (c = oe) || p), Te(t, e), (oe = c)) : Te(t, e),
        Fe(e),
        r & 8192)
      ) {
        if (((c = e.memoizedState !== null), (e.stateNode.isHidden = c) && !p && e.mode & 1))
          for (j = e, p = e.child; p !== null; ) {
            for (h = j = p; j !== null; ) {
              switch (((y = j), (g = y.child), y.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Bn(4, y, y.return);
                  break;
                case 1:
                  Zt(y, y.return);
                  var x = y.stateNode;
                  if (typeof x.componentWillUnmount == 'function') {
                    ((r = y), (n = y.return));
                    try {
                      ((t = r),
                        (x.props = t.memoizedProps),
                        (x.state = t.memoizedState),
                        x.componentWillUnmount());
                    } catch (w) {
                      Q(r, n, w);
                    }
                  }
                  break;
                case 5:
                  Zt(y, y.return);
                  break;
                case 22:
                  if (y.memoizedState !== null) {
                    ma(h);
                    continue;
                  }
              }
              g !== null ? ((g.return = y), (j = g)) : ma(h);
            }
            p = p.sibling;
          }
        e: for (p = null, h = e; ; ) {
          if (h.tag === 5) {
            if (p === null) {
              p = h;
              try {
                ((l = h.stateNode),
                  c
                    ? ((i = l.style),
                      typeof i.setProperty == 'function'
                        ? i.setProperty('display', 'none', 'important')
                        : (i.display = 'none'))
                    : ((s = h.stateNode),
                      (u = h.memoizedProps.style),
                      (o = u != null && u.hasOwnProperty('display') ? u.display : null),
                      (s.style.display = eu('display', o))));
              } catch (w) {
                Q(e, e.return, w);
              }
            }
          } else if (h.tag === 6) {
            if (p === null)
              try {
                h.stateNode.nodeValue = c ? '' : h.memoizedProps;
              } catch (w) {
                Q(e, e.return, w);
              }
          } else if (
            ((h.tag !== 22 && h.tag !== 23) || h.memoizedState === null || h === e) &&
            h.child !== null
          ) {
            ((h.child.return = h), (h = h.child));
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null; ) {
            if (h.return === null || h.return === e) break e;
            (p === h && (p = null), (h = h.return));
          }
          (p === h && (p = null), (h.sibling.return = h.return), (h = h.sibling));
        }
      }
      break;
    case 19:
      (Te(t, e), Fe(e), r & 4 && pa(e));
      break;
    case 21:
      break;
    default:
      (Te(t, e), Fe(e));
  }
}
function Fe(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ec(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(k(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (Jn(l, ''), (r.flags &= -33));
          var i = fa(e);
          no(e, i, l);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            s = fa(e);
          to(e, s, o);
          break;
        default:
          throw Error(k(161));
      }
    } catch (u) {
      Q(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Np(e, t, n) {
  ((j = e), Lc(e));
}
function Lc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; j !== null; ) {
    var l = j,
      i = l.child;
    if (l.tag === 22 && r) {
      var o = l.memoizedState !== null || Tr;
      if (!o) {
        var s = l.alternate,
          u = (s !== null && s.memoizedState !== null) || oe;
        s = Tr;
        var c = oe;
        if (((Tr = o), (oe = u) && !c))
          for (j = l; j !== null; )
            ((o = j),
              (u = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? ya(l)
                : u !== null
                  ? ((u.return = o), (j = u))
                  : ya(l));
        for (; i !== null; ) ((j = i), Lc(i), (i = i.sibling));
        ((j = l), (Tr = s), (oe = c));
      }
      ha(e);
    } else l.subtreeFlags & 8772 && i !== null ? ((i.return = l), (j = i)) : ha(e);
  }
}
function ha(e) {
  for (; j !== null; ) {
    var t = j;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              oe || Pl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !oe)
                if (n === null) r.componentDidMount();
                else {
                  var l = t.elementType === t.type ? n.memoizedProps : ze(t.type, n.memoizedProps);
                  r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              var i = t.updateQueue;
              i !== null && qs(t, i, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                qs(t, o, n);
              }
              break;
            case 5:
              var s = t.stateNode;
              if (n === null && t.flags & 4) {
                n = s;
                var u = t.memoizedProps;
                switch (t.type) {
                  case 'button':
                  case 'input':
                  case 'select':
                  case 'textarea':
                    u.autoFocus && n.focus();
                    break;
                  case 'img':
                    u.src && (n.src = u.src);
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
                var c = t.alternate;
                if (c !== null) {
                  var p = c.memoizedState;
                  if (p !== null) {
                    var h = p.dehydrated;
                    h !== null && Xn(h);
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
              throw Error(k(163));
          }
        oe || (t.flags & 512 && eo(t));
      } catch (y) {
        Q(t, t.return, y);
      }
    }
    if (t === e) {
      j = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (j = n));
      break;
    }
    j = t.return;
  }
}
function ma(e) {
  for (; j !== null; ) {
    var t = j;
    if (t === e) {
      j = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (j = n));
      break;
    }
    j = t.return;
  }
}
function ya(e) {
  for (; j !== null; ) {
    var t = j;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Pl(4, t);
          } catch (u) {
            Q(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == 'function') {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              Q(t, l, u);
            }
          }
          var i = t.return;
          try {
            eo(t);
          } catch (u) {
            Q(t, i, u);
          }
          break;
        case 5:
          var o = t.return;
          try {
            eo(t);
          } catch (u) {
            Q(t, o, u);
          }
      }
    } catch (u) {
      Q(t, t.return, u);
    }
    if (t === e) {
      j = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      ((s.return = t.return), (j = s));
      break;
    }
    j = t.return;
  }
}
var Cp = Math.ceil,
  cl = Ze.ReactCurrentDispatcher,
  Xo = Ze.ReactCurrentOwner,
  Pe = Ze.ReactCurrentBatchConfig,
  O = 0,
  ee = null,
  X = null,
  ne = 0,
  ge = 0,
  qt = xt(0),
  Z = 0,
  or = null,
  It = 0,
  _l = 0,
  Go = 0,
  Vn = null,
  fe = null,
  Zo = 0,
  fn = 1 / 0,
  Ve = null,
  dl = !1,
  ro = null,
  ft = null,
  zr = !1,
  it = null,
  fl = 0,
  Wn = 0,
  lo = null,
  Vr = -1,
  Wr = 0;
function ue() {
  return O & 6 ? Y() : Vr !== -1 ? Vr : (Vr = Y());
}
function pt(e) {
  return e.mode & 1
    ? O & 2 && ne !== 0
      ? ne & -ne
      : sp.transition !== null
        ? (Wr === 0 && (Wr = pu()), Wr)
        : ((e = I), e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : wu(e.type))), e)
    : 1;
}
function Ie(e, t, n, r) {
  if (50 < Wn) throw ((Wn = 0), (lo = null), Error(k(185)));
  (cr(e, n, r),
    (!(O & 2) || e !== ee) &&
      (e === ee && (!(O & 2) && (_l |= n), Z === 4 && rt(e, ne)),
      ye(e, r),
      n === 1 && O === 0 && !(t.mode & 1) && ((fn = Y() + 500), Cl && wt())));
}
function ye(e, t) {
  var n = e.callbackNode;
  sf(e, t);
  var r = Xr(e, e === ee ? ne : 0);
  if (r === 0) (n !== null && js(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && js(n), t === 1))
      (e.tag === 0 ? op(va.bind(null, e)) : $u(va.bind(null, e)),
        np(function () {
          !(O & 6) && wt();
        }),
        (n = null));
    else {
      switch (hu(r)) {
        case 1:
          n = No;
          break;
        case 4:
          n = du;
          break;
        case 16:
          n = Yr;
          break;
        case 536870912:
          n = fu;
          break;
        default:
          n = Yr;
      }
      n = Fc(n, Tc.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Tc(e, t) {
  if (((Vr = -1), (Wr = 0), O & 6)) throw Error(k(327));
  var n = e.callbackNode;
  if (ln() && e.callbackNode !== n) return null;
  var r = Xr(e, e === ee ? ne : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = pl(e, r);
  else {
    t = r;
    var l = O;
    O |= 2;
    var i = Rc();
    (ee !== e || ne !== t) && ((Ve = null), (fn = Y() + 500), Tt(e, t));
    do
      try {
        Pp();
        break;
      } catch (s) {
        zc(e, s);
      }
    while (!0);
    (Do(), (cl.current = i), (O = l), X !== null ? (t = 0) : ((ee = null), (ne = 0), (t = Z)));
  }
  if (t !== 0) {
    if ((t === 2 && ((l = zi(e)), l !== 0 && ((r = l), (t = io(e, l)))), t === 1))
      throw ((n = or), Tt(e, 0), rt(e, r), ye(e, Y()), n);
    if (t === 6) rt(e, r);
    else {
      if (
        ((l = e.current.alternate),
        !(r & 30) &&
          !jp(l) &&
          ((t = pl(e, r)), t === 2 && ((i = zi(e)), i !== 0 && ((r = i), (t = io(e, i)))), t === 1))
      )
        throw ((n = or), Tt(e, 0), rt(e, r), ye(e, Y()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(k(345));
        case 2:
          jt(e, fe, Ve);
          break;
        case 3:
          if ((rt(e, r), (r & 130023424) === r && ((t = Zo + 500 - Y()), 10 < t))) {
            if (Xr(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & r) !== r)) {
              (ue(), (e.pingedLanes |= e.suspendedLanes & l));
              break;
            }
            e.timeoutHandle = $i(jt.bind(null, e, fe, Ve), t);
            break;
          }
          jt(e, fe, Ve);
          break;
        case 4:
          if ((rt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var o = 31 - Oe(r);
            ((i = 1 << o), (o = t[o]), o > l && (l = o), (r &= ~i));
          }
          if (
            ((r = l),
            (r = Y() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Cp(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = $i(jt.bind(null, e, fe, Ve), r);
            break;
          }
          jt(e, fe, Ve);
          break;
        case 5:
          jt(e, fe, Ve);
          break;
        default:
          throw Error(k(329));
      }
    }
  }
  return (ye(e, Y()), e.callbackNode === n ? Tc.bind(null, e) : null);
}
function io(e, t) {
  var n = Vn;
  return (
    e.current.memoizedState.isDehydrated && (Tt(e, t).flags |= 256),
    (e = pl(e, t)),
    e !== 2 && ((t = fe), (fe = n), t !== null && oo(t)),
    e
  );
}
function oo(e) {
  fe === null ? (fe = e) : fe.push.apply(fe, e);
}
function jp(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var l = n[r],
            i = l.getSnapshot;
          l = l.value;
          try {
            if (!De(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null)) ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function rt(e, t) {
  for (
    t &= ~Go, t &= ~_l, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - Oe(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function va(e) {
  if (O & 6) throw Error(k(327));
  ln();
  var t = Xr(e, 0);
  if (!(t & 1)) return (ye(e, Y()), null);
  var n = pl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = zi(e);
    r !== 0 && ((t = r), (n = io(e, r)));
  }
  if (n === 1) throw ((n = or), Tt(e, 0), rt(e, t), ye(e, Y()), n);
  if (n === 6) throw Error(k(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    jt(e, fe, Ve),
    ye(e, Y()),
    null
  );
}
function qo(e, t) {
  var n = O;
  O |= 1;
  try {
    return e(t);
  } finally {
    ((O = n), O === 0 && ((fn = Y() + 500), Cl && wt()));
  }
}
function Dt(e) {
  it !== null && it.tag === 0 && !(O & 6) && ln();
  var t = O;
  O |= 1;
  var n = Pe.transition,
    r = I;
  try {
    if (((Pe.transition = null), (I = 1), e)) return e();
  } finally {
    ((I = r), (Pe.transition = n), (O = t), !(O & 6) && wt());
  }
}
function bo() {
  ((ge = qt.current), U(qt));
}
function Tt(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), tp(n)), X !== null))
    for (n = X.return; n !== null; ) {
      var r = n;
      switch ((Mo(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && el());
          break;
        case 3:
          (cn(), U(he), U(se), Vo());
          break;
        case 5:
          Bo(r);
          break;
        case 4:
          cn();
          break;
        case 13:
          U(V);
          break;
        case 19:
          U(V);
          break;
        case 10:
          Fo(r.type._context);
          break;
        case 22:
        case 23:
          bo();
      }
      n = n.return;
    }
  if (
    ((ee = e),
    (X = e = ht(e.current, null)),
    (ne = ge = t),
    (Z = 0),
    (or = null),
    (Go = _l = It = 0),
    (fe = Vn = null),
    Pt !== null)
  ) {
    for (t = 0; t < Pt.length; t++)
      if (((n = Pt[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var l = r.next,
          i = n.pending;
        if (i !== null) {
          var o = i.next;
          ((i.next = l), (r.next = o));
        }
        n.pending = r;
      }
    Pt = null;
  }
  return e;
}
function zc(e, t) {
  do {
    var n = X;
    try {
      if ((Do(), ($r.current = ul), al)) {
        for (var r = W.memoizedState; r !== null; ) {
          var l = r.queue;
          (l !== null && (l.pending = null), (r = r.next));
        }
        al = !1;
      }
      if (
        ((Ot = 0),
        (b = G = W = null),
        (An = !1),
        (rr = 0),
        (Xo.current = null),
        n === null || n.return === null)
      ) {
        ((Z = 1), (or = t), (X = null));
        break;
      }
      e: {
        var i = e,
          o = n.return,
          s = n,
          u = t;
        if (
          ((t = ne),
          (s.flags |= 32768),
          u !== null && typeof u == 'object' && typeof u.then == 'function')
        ) {
          var c = u,
            p = s,
            h = p.tag;
          if (!(p.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var y = p.alternate;
            y
              ? ((p.updateQueue = y.updateQueue),
                (p.memoizedState = y.memoizedState),
                (p.lanes = y.lanes))
              : ((p.updateQueue = null), (p.memoizedState = null));
          }
          var g = la(o);
          if (g !== null) {
            ((g.flags &= -257), ia(g, o, s, i, t), g.mode & 1 && ra(i, c, t), (t = g), (u = c));
            var x = t.updateQueue;
            if (x === null) {
              var w = new Set();
              (w.add(u), (t.updateQueue = w));
            } else x.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              (ra(i, c, t), es());
              break e;
            }
            u = Error(k(426));
          }
        } else if (A && s.mode & 1) {
          var N = la(o);
          if (N !== null) {
            (!(N.flags & 65536) && (N.flags |= 256), ia(N, o, s, i, t), Oo(dn(u, s)));
            break e;
          }
        }
        ((i = u = dn(u, s)), Z !== 4 && (Z = 2), Vn === null ? (Vn = [i]) : Vn.push(i), (i = o));
        do {
          switch (i.tag) {
            case 3:
              ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
              var f = hc(i, u, t);
              Zs(i, f);
              break e;
            case 1:
              s = u;
              var d = i.type,
                m = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof d.getDerivedStateFromError == 'function' ||
                  (m !== null &&
                    typeof m.componentDidCatch == 'function' &&
                    (ft === null || !ft.has(m))))
              ) {
                ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                var v = mc(i, s, t);
                Zs(i, v);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      Oc(n);
    } catch (C) {
      ((t = C), X === n && n !== null && (X = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function Rc() {
  var e = cl.current;
  return ((cl.current = ul), e === null ? ul : e);
}
function es() {
  ((Z === 0 || Z === 3 || Z === 2) && (Z = 4),
    ee === null || (!(It & 268435455) && !(_l & 268435455)) || rt(ee, ne));
}
function pl(e, t) {
  var n = O;
  O |= 2;
  var r = Rc();
  (ee !== e || ne !== t) && ((Ve = null), Tt(e, t));
  do
    try {
      Ep();
      break;
    } catch (l) {
      zc(e, l);
    }
  while (!0);
  if ((Do(), (O = n), (cl.current = r), X !== null)) throw Error(k(261));
  return ((ee = null), (ne = 0), Z);
}
function Ep() {
  for (; X !== null; ) Mc(X);
}
function Pp() {
  for (; X !== null && !Zd(); ) Mc(X);
}
function Mc(e) {
  var t = Dc(e.alternate, e, ge);
  ((e.memoizedProps = e.pendingProps), t === null ? Oc(e) : (X = t), (Xo.current = null));
}
function Oc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = wp(n, t)), n !== null)) {
        ((n.flags &= 32767), (X = n));
        return;
      }
      if (e !== null) ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((Z = 6), (X = null));
        return;
      }
    } else if (((n = xp(n, t, ge)), n !== null)) {
      X = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      X = t;
      return;
    }
    X = t = e;
  } while (t !== null);
  Z === 0 && (Z = 5);
}
function jt(e, t, n) {
  var r = I,
    l = Pe.transition;
  try {
    ((Pe.transition = null), (I = 1), _p(e, t, n, r));
  } finally {
    ((Pe.transition = l), (I = r));
  }
  return null;
}
function _p(e, t, n, r) {
  do ln();
  while (it !== null);
  if (O & 6) throw Error(k(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current)) throw Error(k(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var i = n.lanes | n.childLanes;
  if (
    (af(e, i),
    e === ee && ((X = ee = null), (ne = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      zr ||
      ((zr = !0),
      Fc(Yr, function () {
        return (ln(), null);
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    ((i = Pe.transition), (Pe.transition = null));
    var o = I;
    I = 1;
    var s = O;
    ((O |= 4),
      (Xo.current = null),
      kp(e, n),
      _c(n, e),
      Yf(Fi),
      (Gr = !!Di),
      (Fi = Di = null),
      (e.current = n),
      Np(n),
      qd(),
      (O = s),
      (I = o),
      (Pe.transition = i));
  } else e.current = n;
  if (
    (zr && ((zr = !1), (it = e), (fl = l)),
    (i = e.pendingLanes),
    i === 0 && (ft = null),
    tf(n.stateNode),
    ye(e, Y()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest }));
  if (dl) throw ((dl = !1), (e = ro), (ro = null), e);
  return (
    fl & 1 && e.tag !== 0 && ln(),
    (i = e.pendingLanes),
    i & 1 ? (e === lo ? Wn++ : ((Wn = 0), (lo = e))) : (Wn = 0),
    wt(),
    null
  );
}
function ln() {
  if (it !== null) {
    var e = hu(fl),
      t = Pe.transition,
      n = I;
    try {
      if (((Pe.transition = null), (I = 16 > e ? 16 : e), it === null)) var r = !1;
      else {
        if (((e = it), (it = null), (fl = 0), O & 6)) throw Error(k(331));
        var l = O;
        for (O |= 4, j = e.current; j !== null; ) {
          var i = j,
            o = i.child;
          if (j.flags & 16) {
            var s = i.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var c = s[u];
                for (j = c; j !== null; ) {
                  var p = j;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Bn(8, p, i);
                  }
                  var h = p.child;
                  if (h !== null) ((h.return = p), (j = h));
                  else
                    for (; j !== null; ) {
                      p = j;
                      var y = p.sibling,
                        g = p.return;
                      if ((jc(p), p === c)) {
                        j = null;
                        break;
                      }
                      if (y !== null) {
                        ((y.return = g), (j = y));
                        break;
                      }
                      j = g;
                    }
                }
              }
              var x = i.alternate;
              if (x !== null) {
                var w = x.child;
                if (w !== null) {
                  x.child = null;
                  do {
                    var N = w.sibling;
                    ((w.sibling = null), (w = N));
                  } while (w !== null);
                }
              }
              j = i;
            }
          }
          if (i.subtreeFlags & 2064 && o !== null) ((o.return = i), (j = o));
          else
            e: for (; j !== null; ) {
              if (((i = j), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Bn(9, i, i.return);
                }
              var f = i.sibling;
              if (f !== null) {
                ((f.return = i.return), (j = f));
                break e;
              }
              j = i.return;
            }
        }
        var d = e.current;
        for (j = d; j !== null; ) {
          o = j;
          var m = o.child;
          if (o.subtreeFlags & 2064 && m !== null) ((m.return = o), (j = m));
          else
            e: for (o = d; j !== null; ) {
              if (((s = j), s.flags & 2048))
                try {
                  switch (s.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pl(9, s);
                  }
                } catch (C) {
                  Q(s, s.return, C);
                }
              if (s === o) {
                j = null;
                break e;
              }
              var v = s.sibling;
              if (v !== null) {
                ((v.return = s.return), (j = v));
                break e;
              }
              j = s.return;
            }
        }
        if (((O = l), wt(), Ae && typeof Ae.onPostCommitFiberRoot == 'function'))
          try {
            Ae.onPostCommitFiberRoot(xl, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((I = n), (Pe.transition = t));
    }
  }
  return !1;
}
function ga(e, t, n) {
  ((t = dn(n, t)),
    (t = hc(e, t, 1)),
    (e = dt(e, t, 1)),
    (t = ue()),
    e !== null && (cr(e, 1, t), ye(e, t)));
}
function Q(e, t, n) {
  if (e.tag === 3) ga(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        ga(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == 'function' ||
          (typeof r.componentDidCatch == 'function' && (ft === null || !ft.has(r)))
        ) {
          ((e = dn(n, e)),
            (e = mc(t, e, 1)),
            (t = dt(t, e, 1)),
            (e = ue()),
            t !== null && (cr(t, 1, e), ye(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Lp(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = ue()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ee === e &&
      (ne & n) === n &&
      (Z === 4 || (Z === 3 && (ne & 130023424) === ne && 500 > Y() - Zo) ? Tt(e, 0) : (Go |= n)),
    ye(e, t));
}
function Ic(e, t) {
  t === 0 && (e.mode & 1 ? ((t = Sr), (Sr <<= 1), !(Sr & 130023424) && (Sr = 4194304)) : (t = 1));
  var n = ue();
  ((e = Xe(e, t)), e !== null && (cr(e, t, n), ye(e, n)));
}
function Tp(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Ic(e, n));
}
function zp(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(k(314));
  }
  (r !== null && r.delete(t), Ic(e, n));
}
var Dc;
Dc = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || he.current) pe = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((pe = !1), gp(e, t, n));
      pe = !!(e.flags & 131072);
    }
  else ((pe = !1), A && t.flags & 1048576 && Au(t, rl, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (Br(e, t), (e = t.pendingProps));
      var l = sn(t, se.current);
      (rn(t, n), (l = Ho(null, t, r, e, l, n)));
      var i = Jo();
      return (
        (t.flags |= 1),
        typeof l == 'object' && l !== null && typeof l.render == 'function' && l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            me(r) ? ((i = !0), tl(t)) : (i = !1),
            (t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null),
            $o(t),
            (l.updater = El),
            (t.stateNode = l),
            (l._reactInternals = t),
            Qi(t, r, e, n),
            (t = Xi(null, t, r, !0, i, n)))
          : ((t.tag = 0), A && i && Ro(t), ae(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Br(e, t),
          (e = t.pendingProps),
          (l = r._init),
          (r = l(r._payload)),
          (t.type = r),
          (l = t.tag = Mp(r)),
          (e = ze(r, e)),
          l)
        ) {
          case 0:
            t = Yi(null, t, r, e, n);
            break e;
          case 1:
            t = aa(null, t, r, e, n);
            break e;
          case 11:
            t = oa(null, t, r, e, n);
            break e;
          case 14:
            t = sa(null, t, r, ze(r.type, e), n);
            break e;
        }
        throw Error(k(306, r, ''));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : ze(r, l)),
        Yi(e, t, r, l, n)
      );
    case 1:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : ze(r, l)),
        aa(e, t, r, l, n)
      );
    case 3:
      e: {
        if ((xc(t), e === null)) throw Error(k(387));
        ((r = t.pendingProps), (i = t.memoizedState), (l = i.element), Qu(e, t), ol(t, r, null, n));
        var o = t.memoizedState;
        if (((r = o.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (t.updateQueue.baseState = i),
            (t.memoizedState = i),
            t.flags & 256)
          ) {
            ((l = dn(Error(k(423)), t)), (t = ua(e, t, r, n, l)));
            break e;
          } else if (r !== l) {
            ((l = dn(Error(k(424)), t)), (t = ua(e, t, r, n, l)));
            break e;
          } else
            for (
              xe = ct(t.stateNode.containerInfo.firstChild),
                we = t,
                A = !0,
                Me = null,
                n = Hu(t, null, r, n),
                t.child = n;
              n;

            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((an(), r === l)) {
            t = Ge(e, t, n);
            break e;
          }
          ae(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Ku(t),
        e === null && Wi(t),
        (r = t.type),
        (l = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (o = l.children),
        Ui(r, l) ? (o = null) : i !== null && Ui(r, i) && (t.flags |= 32),
        gc(e, t),
        ae(e, t, o, n),
        t.child
      );
    case 6:
      return (e === null && Wi(t), null);
    case 13:
      return wc(e, t, n);
    case 4:
      return (
        Ao(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = un(t, null, r, n)) : ae(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : ze(r, l)),
        oa(e, t, r, l, n)
      );
    case 7:
      return (ae(e, t, t.pendingProps, n), t.child);
    case 8:
      return (ae(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (ae(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (l = t.pendingProps),
          (i = t.memoizedProps),
          (o = l.value),
          D(ll, r._currentValue),
          (r._currentValue = o),
          i !== null)
        )
          if (De(i.value, o)) {
            if (i.children === l.children && !he.current) {
              t = Ge(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null; ) {
              var s = i.dependencies;
              if (s !== null) {
                o = i.child;
                for (var u = s.firstContext; u !== null; ) {
                  if (u.context === r) {
                    if (i.tag === 1) {
                      ((u = Qe(-1, n & -n)), (u.tag = 2));
                      var c = i.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var p = c.pending;
                        (p === null ? (u.next = u) : ((u.next = p.next), (p.next = u)),
                          (c.pending = u));
                      }
                    }
                    ((i.lanes |= n),
                      (u = i.alternate),
                      u !== null && (u.lanes |= n),
                      Hi(i.return, n, t),
                      (s.lanes |= n));
                    break;
                  }
                  u = u.next;
                }
              } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (((o = i.return), o === null)) throw Error(k(341));
                ((o.lanes |= n),
                  (s = o.alternate),
                  s !== null && (s.lanes |= n),
                  Hi(o, n, t),
                  (o = i.sibling));
              } else o = i.child;
              if (o !== null) o.return = i;
              else
                for (o = i; o !== null; ) {
                  if (o === t) {
                    o = null;
                    break;
                  }
                  if (((i = o.sibling), i !== null)) {
                    ((i.return = o.return), (o = i));
                    break;
                  }
                  o = o.return;
                }
              i = o;
            }
        (ae(e, t, l.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (r = t.pendingProps.children),
        rn(t, n),
        (l = _e(l)),
        (r = r(l)),
        (t.flags |= 1),
        ae(e, t, r, n),
        t.child
      );
    case 14:
      return ((r = t.type), (l = ze(r, t.pendingProps)), (l = ze(r.type, l)), sa(e, t, r, l, n));
    case 15:
      return yc(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : ze(r, l)),
        Br(e, t),
        (t.tag = 1),
        me(r) ? ((e = !0), tl(t)) : (e = !1),
        rn(t, n),
        pc(t, r, l),
        Qi(t, r, l, n),
        Xi(null, t, r, !0, e, n)
      );
    case 19:
      return Sc(e, t, n);
    case 22:
      return vc(e, t, n);
  }
  throw Error(k(156, t.tag));
};
function Fc(e, t) {
  return cu(e, t);
}
function Rp(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Ee(e, t, n, r) {
  return new Rp(e, t, n, r);
}
function ts(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Mp(e) {
  if (typeof e == 'function') return ts(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === wo)) return 11;
    if (e === So) return 14;
  }
  return 2;
}
function ht(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Ee(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function Hr(e, t, n, r, l, i) {
  var o = 2;
  if (((r = e), typeof e == 'function')) ts(e) && (o = 1);
  else if (typeof e == 'string') o = 5;
  else
    e: switch (e) {
      case Vt:
        return zt(n.children, l, i, t);
      case xo:
        ((o = 8), (l |= 8));
        break;
      case yi:
        return ((e = Ee(12, n, t, l | 2)), (e.elementType = yi), (e.lanes = i), e);
      case vi:
        return ((e = Ee(13, n, t, l)), (e.elementType = vi), (e.lanes = i), e);
      case gi:
        return ((e = Ee(19, n, t, l)), (e.elementType = gi), (e.lanes = i), e);
      case Ka:
        return Ll(n, l, i, t);
      default:
        if (typeof e == 'object' && e !== null)
          switch (e.$$typeof) {
            case Ja:
              o = 10;
              break e;
            case Qa:
              o = 9;
              break e;
            case wo:
              o = 11;
              break e;
            case So:
              o = 14;
              break e;
            case et:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(k(130, e == null ? e : typeof e, ''));
    }
  return ((t = Ee(o, n, t, l)), (t.elementType = e), (t.type = r), (t.lanes = i), t);
}
function zt(e, t, n, r) {
  return ((e = Ee(7, e, r, t)), (e.lanes = n), e);
}
function Ll(e, t, n, r) {
  return (
    (e = Ee(22, e, r, t)),
    (e.elementType = Ka),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function fi(e, t, n) {
  return ((e = Ee(6, e, null, t)), (e.lanes = n), e);
}
function pi(e, t, n) {
  return (
    (t = Ee(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Op(e, t, n, r, l) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork = this.pingCache = this.current = this.pendingChildren = null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Kl(0)),
    (this.expirationTimes = Kl(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Kl(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null));
}
function ns(e, t, n, r, l, i, o, s, u) {
  return (
    (e = new Op(e, t, n, s, u)),
    t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
    (i = Ee(3, null, null, t)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    $o(i),
    e
  );
}
function Ip(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Bt,
    key: r == null ? null : '' + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Uc(e) {
  if (!e) return vt;
  e = e._reactInternals;
  e: {
    if (Ut(e) !== e || e.tag !== 1) throw Error(k(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (me(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(k(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (me(n)) return Uu(e, n, t);
  }
  return t;
}
function $c(e, t, n, r, l, i, o, s, u) {
  return (
    (e = ns(n, r, !0, e, l, i, o, s, u)),
    (e.context = Uc(null)),
    (n = e.current),
    (r = ue()),
    (l = pt(n)),
    (i = Qe(r, l)),
    (i.callback = t ?? null),
    dt(n, i, l),
    (e.current.lanes = l),
    cr(e, l, r),
    ye(e, r),
    e
  );
}
function Tl(e, t, n, r) {
  var l = t.current,
    i = ue(),
    o = pt(l);
  return (
    (n = Uc(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = Qe(i, o)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = dt(l, t, o)),
    e !== null && (Ie(e, l, o, i), Ur(e, l, o)),
    o
  );
}
function hl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function xa(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function rs(e, t) {
  (xa(e, t), (e = e.alternate) && xa(e, t));
}
function Dp() {
  return null;
}
var Ac =
  typeof reportError == 'function'
    ? reportError
    : function (e) {
        console.error(e);
      };
function ls(e) {
  this._internalRoot = e;
}
zl.prototype.render = ls.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(k(409));
  Tl(e, t, null, null);
};
zl.prototype.unmount = ls.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (Dt(function () {
      Tl(null, e, null, null);
    }),
      (t[Ye] = null));
  }
};
function zl(e) {
  this._internalRoot = e;
}
zl.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = vu();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < nt.length && t !== 0 && t < nt[n].priority; n++);
    (nt.splice(n, 0, e), n === 0 && xu(e));
  }
};
function is(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Rl(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== ' react-mount-point-unstable '))
  );
}
function wa() {}
function Fp(e, t, n, r, l) {
  if (l) {
    if (typeof r == 'function') {
      var i = r;
      r = function () {
        var c = hl(o);
        i.call(c);
      };
    }
    var o = $c(t, r, e, 0, null, !1, !1, '', wa);
    return (
      (e._reactRootContainer = o),
      (e[Ye] = o.current),
      qn(e.nodeType === 8 ? e.parentNode : e),
      Dt(),
      o
    );
  }
  for (; (l = e.lastChild); ) e.removeChild(l);
  if (typeof r == 'function') {
    var s = r;
    r = function () {
      var c = hl(u);
      s.call(c);
    };
  }
  var u = ns(e, 0, !1, null, null, !1, !1, '', wa);
  return (
    (e._reactRootContainer = u),
    (e[Ye] = u.current),
    qn(e.nodeType === 8 ? e.parentNode : e),
    Dt(function () {
      Tl(t, u, n, r);
    }),
    u
  );
}
function Ml(e, t, n, r, l) {
  var i = n._reactRootContainer;
  if (i) {
    var o = i;
    if (typeof l == 'function') {
      var s = l;
      l = function () {
        var u = hl(o);
        s.call(u);
      };
    }
    Tl(t, o, e, l);
  } else o = Fp(n, t, e, l, r);
  return hl(o);
}
mu = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Rn(t.pendingLanes);
        n !== 0 && (Co(t, n | 1), ye(t, Y()), !(O & 6) && ((fn = Y() + 500), wt()));
      }
      break;
    case 13:
      (Dt(function () {
        var r = Xe(e, 1);
        if (r !== null) {
          var l = ue();
          Ie(r, e, 1, l);
        }
      }),
        rs(e, 1));
  }
};
jo = function (e) {
  if (e.tag === 13) {
    var t = Xe(e, 134217728);
    if (t !== null) {
      var n = ue();
      Ie(t, e, 134217728, n);
    }
    rs(e, 134217728);
  }
};
yu = function (e) {
  if (e.tag === 13) {
    var t = pt(e),
      n = Xe(e, t);
    if (n !== null) {
      var r = ue();
      Ie(n, e, t, r);
    }
    rs(e, t);
  }
};
vu = function () {
  return I;
};
gu = function (e, t) {
  var n = I;
  try {
    return ((I = e), t());
  } finally {
    I = n;
  }
};
_i = function (e, t, n) {
  switch (t) {
    case 'input':
      if ((Si(e, n), (t = n.name), n.type === 'radio' && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll('input[name=' + JSON.stringify('' + t) + '][type="radio"]'), t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Nl(r);
            if (!l) throw Error(k(90));
            (Xa(r), Si(r, l));
          }
        }
      }
      break;
    case 'textarea':
      Za(e, n);
      break;
    case 'select':
      ((t = n.value), t != null && bt(e, !!n.multiple, t, !1));
  }
};
lu = qo;
iu = Dt;
var Up = { usingClientEntryPoint: !1, Events: [fr, Qt, Nl, nu, ru, qo] },
  Ln = {
    findFiberByHostInstance: Et,
    bundleType: 0,
    version: '18.3.1',
    rendererPackageName: 'react-dom',
  },
  $p = {
    bundleType: Ln.bundleType,
    version: Ln.version,
    rendererPackageName: Ln.rendererPackageName,
    rendererConfig: Ln.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Ze.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = au(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: Ln.findFiberByHostInstance || Dp,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: '18.3.1-next-f1338f8080-20240426',
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < 'u') {
  var Rr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Rr.isDisabled && Rr.supportsFiber)
    try {
      ((xl = Rr.inject($p)), (Ae = Rr));
    } catch {}
}
ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Up;
ke.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!is(t)) throw Error(k(200));
  return Ip(e, t, null, n);
};
ke.createRoot = function (e, t) {
  if (!is(e)) throw Error(k(299));
  var n = !1,
    r = '',
    l = Ac;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = ns(e, 1, !1, null, null, n, !1, r, l)),
    (e[Ye] = t.current),
    qn(e.nodeType === 8 ? e.parentNode : e),
    new ls(t)
  );
};
ke.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == 'function'
      ? Error(k(188))
      : ((e = Object.keys(e).join(',')), Error(k(268, e)));
  return ((e = au(t)), (e = e === null ? null : e.stateNode), e);
};
ke.flushSync = function (e) {
  return Dt(e);
};
ke.hydrate = function (e, t, n) {
  if (!Rl(t)) throw Error(k(200));
  return Ml(null, e, t, !0, n);
};
ke.hydrateRoot = function (e, t, n) {
  if (!is(e)) throw Error(k(405));
  var r = (n != null && n.hydratedSources) || null,
    l = !1,
    i = '',
    o = Ac;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (t = $c(t, null, e, 1, n ?? null, l, !1, i, o)),
    (e[Ye] = t.current),
    qn(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l));
  return new zl(t);
};
ke.render = function (e, t, n) {
  if (!Rl(t)) throw Error(k(200));
  return Ml(null, e, t, !1, n);
};
ke.unmountComponentAtNode = function (e) {
  if (!Rl(e)) throw Error(k(40));
  return e._reactRootContainer
    ? (Dt(function () {
        Ml(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[Ye] = null));
        });
      }),
      !0)
    : !1;
};
ke.unstable_batchedUpdates = qo;
ke.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Rl(n)) throw Error(k(200));
  if (e == null || e._reactInternals === void 0) throw Error(k(38));
  return Ml(e, t, n, !1, r);
};
ke.version = '18.3.1-next-f1338f8080-20240426';
function Bc() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bc);
    } catch (e) {
      console.error(e);
    }
}
(Bc(), (Ba.exports = ke));
var Ap = Ba.exports,
  Vc,
  Sa = Ap;
((Vc = Sa.createRoot), Sa.hydrateRoot);
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function sr() {
  return (
    (sr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    sr.apply(this, arguments)
  );
}
var ot;
(function (e) {
  ((e.Pop = 'POP'), (e.Push = 'PUSH'), (e.Replace = 'REPLACE'));
})(ot || (ot = {}));
const ka = 'popstate';
function Bp(e) {
  e === void 0 && (e = {});
  function t(r, l) {
    let { pathname: i, search: o, hash: s } = r.location;
    return so(
      '',
      { pathname: i, search: o, hash: s },
      (l.state && l.state.usr) || null,
      (l.state && l.state.key) || 'default'
    );
  }
  function n(r, l) {
    return typeof l == 'string' ? l : ml(l);
  }
  return Wp(t, n, null, e);
}
function H(e, t) {
  if (e === !1 || e === null || typeof e > 'u') throw new Error(t);
}
function Wc(e, t) {
  if (!e) {
    typeof console < 'u' && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Vp() {
  return Math.random().toString(36).substr(2, 8);
}
function Na(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function so(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    sr(
      { pathname: typeof e == 'string' ? e : e.pathname, search: '', hash: '' },
      typeof t == 'string' ? vn(t) : t,
      { state: n, key: (t && t.key) || r || Vp() }
    )
  );
}
function ml(e) {
  let { pathname: t = '/', search: n = '', hash: r = '' } = e;
  return (
    n && n !== '?' && (t += n.charAt(0) === '?' ? n : '?' + n),
    r && r !== '#' && (t += r.charAt(0) === '#' ? r : '#' + r),
    t
  );
}
function vn(e) {
  let t = {};
  if (e) {
    let n = e.indexOf('#');
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf('?');
    (r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))), e && (t.pathname = e));
  }
  return t;
}
function Wp(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: l = document.defaultView, v5Compat: i = !1 } = r,
    o = l.history,
    s = ot.Pop,
    u = null,
    c = p();
  c == null && ((c = 0), o.replaceState(sr({}, o.state, { idx: c }), ''));
  function p() {
    return (o.state || { idx: null }).idx;
  }
  function h() {
    s = ot.Pop;
    let N = p(),
      f = N == null ? null : N - c;
    ((c = N), u && u({ action: s, location: w.location, delta: f }));
  }
  function y(N, f) {
    s = ot.Push;
    let d = so(w.location, N, f);
    c = p() + 1;
    let m = Na(d, c),
      v = w.createHref(d);
    try {
      o.pushState(m, '', v);
    } catch (C) {
      if (C instanceof DOMException && C.name === 'DataCloneError') throw C;
      l.location.assign(v);
    }
    i && u && u({ action: s, location: w.location, delta: 1 });
  }
  function g(N, f) {
    s = ot.Replace;
    let d = so(w.location, N, f);
    c = p();
    let m = Na(d, c),
      v = w.createHref(d);
    (o.replaceState(m, '', v), i && u && u({ action: s, location: w.location, delta: 0 }));
  }
  function x(N) {
    let f = l.location.origin !== 'null' ? l.location.origin : l.location.href,
      d = typeof N == 'string' ? N : ml(N);
    return (
      (d = d.replace(/ $/, '%20')),
      H(f, 'No window.location.(origin|href) available to create URL for href: ' + d),
      new URL(d, f)
    );
  }
  let w = {
    get action() {
      return s;
    },
    get location() {
      return e(l, o);
    },
    listen(N) {
      if (u) throw new Error('A history only accepts one active listener');
      return (
        l.addEventListener(ka, h),
        (u = N),
        () => {
          (l.removeEventListener(ka, h), (u = null));
        }
      );
    },
    createHref(N) {
      return t(l, N);
    },
    createURL: x,
    encodeLocation(N) {
      let f = x(N);
      return { pathname: f.pathname, search: f.search, hash: f.hash };
    },
    push: y,
    replace: g,
    go(N) {
      return o.go(N);
    },
  };
  return w;
}
var Ca;
(function (e) {
  ((e.data = 'data'), (e.deferred = 'deferred'), (e.redirect = 'redirect'), (e.error = 'error'));
})(Ca || (Ca = {}));
function Hp(e, t, n) {
  return (n === void 0 && (n = '/'), Jp(e, t, n));
}
function Jp(e, t, n, r) {
  let l = typeof t == 'string' ? vn(t) : t,
    i = pn(l.pathname || '/', n);
  if (i == null) return null;
  let o = Hc(e);
  Qp(o);
  let s = null;
  for (let u = 0; s == null && u < o.length; ++u) {
    let c = rh(i);
    s = th(o[u], c);
  }
  return s;
}
function Hc(e, t, n, r) {
  (t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = ''));
  let l = (i, o, s) => {
    let u = {
      relativePath: s === void 0 ? i.path || '' : s,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: o,
      route: i,
    };
    u.relativePath.startsWith('/') &&
      (H(
        u.relativePath.startsWith(r),
        'Absolute route path "' +
          u.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          'must start with the combined path of all its parent routes.'
      ),
      (u.relativePath = u.relativePath.slice(r.length)));
    let c = mt([r, u.relativePath]),
      p = n.concat(u);
    (i.children &&
      i.children.length > 0 &&
      (H(
        i.index !== !0,
        'Index routes must not have child routes. Please remove ' +
          ('all child routes from route path "' + c + '".')
      ),
      Hc(i.children, t, p, c)),
      !(i.path == null && !i.index) && t.push({ path: c, score: bp(c, i.index), routesMeta: p }));
  };
  return (
    e.forEach((i, o) => {
      var s;
      if (i.path === '' || !((s = i.path) != null && s.includes('?'))) l(i, o);
      else for (let u of Jc(i.path)) l(i, o, u);
    }),
    t
  );
}
function Jc(e) {
  let t = e.split('/');
  if (t.length === 0) return [];
  let [n, ...r] = t,
    l = n.endsWith('?'),
    i = n.replace(/\?$/, '');
  if (r.length === 0) return l ? [i, ''] : [i];
  let o = Jc(r.join('/')),
    s = [];
  return (
    s.push(...o.map(u => (u === '' ? i : [i, u].join('/')))),
    l && s.push(...o),
    s.map(u => (e.startsWith('/') && u === '' ? '/' : u))
  );
}
function Qp(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : eh(
          t.routesMeta.map(r => r.childrenIndex),
          n.routesMeta.map(r => r.childrenIndex)
        )
  );
}
const Kp = /^:[\w-]+$/,
  Yp = 3,
  Xp = 2,
  Gp = 1,
  Zp = 10,
  qp = -2,
  ja = e => e === '*';
function bp(e, t) {
  let n = e.split('/'),
    r = n.length;
  return (
    n.some(ja) && (r += qp),
    t && (r += Xp),
    n.filter(l => !ja(l)).reduce((l, i) => l + (Kp.test(i) ? Yp : i === '' ? Gp : Zp), r)
  );
}
function eh(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function th(e, t, n) {
  let { routesMeta: r } = e,
    l = {},
    i = '/',
    o = [];
  for (let s = 0; s < r.length; ++s) {
    let u = r[s],
      c = s === r.length - 1,
      p = i === '/' ? t : t.slice(i.length) || '/',
      h = ao({ path: u.relativePath, caseSensitive: u.caseSensitive, end: c }, p),
      y = u.route;
    if (!h) return null;
    (Object.assign(l, h.params),
      o.push({
        params: l,
        pathname: mt([i, h.pathname]),
        pathnameBase: sh(mt([i, h.pathnameBase])),
        route: y,
      }),
      h.pathnameBase !== '/' && (i = mt([i, h.pathnameBase])));
  }
  return o;
}
function ao(e, t) {
  typeof e == 'string' && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = nh(e.path, e.caseSensitive, e.end),
    l = t.match(n);
  if (!l) return null;
  let i = l[0],
    o = i.replace(/(.)\/+$/, '$1'),
    s = l.slice(1);
  return {
    params: r.reduce((c, p, h) => {
      let { paramName: y, isOptional: g } = p;
      if (y === '*') {
        let w = s[h] || '';
        o = i.slice(0, i.length - w.length).replace(/(.)\/+$/, '$1');
      }
      const x = s[h];
      return (g && !x ? (c[y] = void 0) : (c[y] = (x || '').replace(/%2F/g, '/')), c);
    }, {}),
    pathname: i,
    pathnameBase: o,
    pattern: e,
  };
}
function nh(e, t, n) {
  (t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Wc(
      e === '*' || !e.endsWith('*') || e.endsWith('/*'),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, '/*') + '" because the `*` character must ') +
        'always follow a `/` in the pattern. To get rid of this warning, ' +
        ('please change the route path to "' + e.replace(/\*$/, '/*') + '".')
    ));
  let r = [],
    l =
      '^' +
      e
        .replace(/\/*\*?$/, '')
        .replace(/^\/*/, '/')
        .replace(/[\\.*+^${}|()[\]]/g, '\\$&')
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (o, s, u) => (
            r.push({ paramName: s, isOptional: u != null }),
            u ? '/?([^\\/]+)?' : '/([^\\/]+)'
          )
        );
  return (
    e.endsWith('*')
      ? (r.push({ paramName: '*' }), (l += e === '*' || e === '/*' ? '(.*)$' : '(?:\\/(.+)|\\/*)$'))
      : n
        ? (l += '\\/*$')
        : e !== '' && e !== '/' && (l += '(?:(?=\\/|$))'),
    [new RegExp(l, t ? void 0 : 'i'), r]
  );
}
function rh(e) {
  try {
    return e
      .split('/')
      .map(t => decodeURIComponent(t).replace(/\//g, '%2F'))
      .join('/');
  } catch (t) {
    return (
      Wc(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ('encoding (' + t + ').')
      ),
      e
    );
  }
}
function pn(e, t) {
  if (t === '/') return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith('/') ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== '/' ? null : e.slice(n) || '/';
}
function lh(e, t) {
  t === void 0 && (t = '/');
  let { pathname: n, search: r = '', hash: l = '' } = typeof e == 'string' ? vn(e) : e;
  return { pathname: n ? (n.startsWith('/') ? n : ih(n, t)) : t, search: ah(r), hash: uh(l) };
}
function ih(e, t) {
  let n = t.replace(/\/+$/, '').split('/');
  return (
    e.split('/').forEach(l => {
      l === '..' ? n.length > 1 && n.pop() : l !== '.' && n.push(l);
    }),
    n.length > 1 ? n.join('/') : '/'
  );
}
function hi(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ('`to.' + t + '` field [' + JSON.stringify(r) + '].  Please separate it out to the ') +
    ('`to.' + n + '` field. Alternatively you may provide the full path as ') +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function oh(e) {
  return e.filter((t, n) => n === 0 || (t.route.path && t.route.path.length > 0));
}
function os(e, t) {
  let n = oh(e);
  return t
    ? n.map((r, l) => (l === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map(r => r.pathnameBase);
}
function ss(e, t, n, r) {
  r === void 0 && (r = !1);
  let l;
  typeof e == 'string'
    ? (l = vn(e))
    : ((l = sr({}, e)),
      H(!l.pathname || !l.pathname.includes('?'), hi('?', 'pathname', 'search', l)),
      H(!l.pathname || !l.pathname.includes('#'), hi('#', 'pathname', 'hash', l)),
      H(!l.search || !l.search.includes('#'), hi('#', 'search', 'hash', l)));
  let i = e === '' || l.pathname === '',
    o = i ? '/' : l.pathname,
    s;
  if (o == null) s = n;
  else {
    let h = t.length - 1;
    if (!r && o.startsWith('..')) {
      let y = o.split('/');
      for (; y[0] === '..'; ) (y.shift(), (h -= 1));
      l.pathname = y.join('/');
    }
    s = h >= 0 ? t[h] : '/';
  }
  let u = lh(l, s),
    c = o && o !== '/' && o.endsWith('/'),
    p = (i || o === '.') && n.endsWith('/');
  return (!u.pathname.endsWith('/') && (c || p) && (u.pathname += '/'), u);
}
const mt = e => e.join('/').replace(/\/\/+/g, '/'),
  sh = e => e.replace(/\/+$/, '').replace(/^\/*/, '/'),
  ah = e => (!e || e === '?' ? '' : e.startsWith('?') ? e : '?' + e),
  uh = e => (!e || e === '#' ? '' : e.startsWith('#') ? e : '#' + e);
function ch(e) {
  return (
    e != null &&
    typeof e.status == 'number' &&
    typeof e.statusText == 'string' &&
    typeof e.internal == 'boolean' &&
    'data' in e
  );
}
const Qc = ['post', 'put', 'patch', 'delete'];
new Set(Qc);
const dh = ['get', ...Qc];
new Set(dh);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function ar() {
  return (
    (ar = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    ar.apply(this, arguments)
  );
}
const Ol = S.createContext(null),
  Kc = S.createContext(null),
  qe = S.createContext(null),
  Il = S.createContext(null),
  St = S.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  Yc = S.createContext(null);
function fh(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  gn() || H(!1);
  let { basename: r, navigator: l } = S.useContext(qe),
    { hash: i, pathname: o, search: s } = Dl(e, { relative: n }),
    u = o;
  return (
    r !== '/' && (u = o === '/' ? r : mt([r, o])),
    l.createHref({ pathname: u, search: s, hash: i })
  );
}
function gn() {
  return S.useContext(Il) != null;
}
function xn() {
  return (gn() || H(!1), S.useContext(Il).location);
}
function Xc(e) {
  S.useContext(qe).static || S.useLayoutEffect(e);
}
function Gc() {
  let { isDataRoute: e } = S.useContext(St);
  return e ? jh() : ph();
}
function ph() {
  gn() || H(!1);
  let e = S.useContext(Ol),
    { basename: t, future: n, navigator: r } = S.useContext(qe),
    { matches: l } = S.useContext(St),
    { pathname: i } = xn(),
    o = JSON.stringify(os(l, n.v7_relativeSplatPath)),
    s = S.useRef(!1);
  return (
    Xc(() => {
      s.current = !0;
    }),
    S.useCallback(
      function (c, p) {
        if ((p === void 0 && (p = {}), !s.current)) return;
        if (typeof c == 'number') {
          r.go(c);
          return;
        }
        let h = ss(c, JSON.parse(o), i, p.relative === 'path');
        (e == null && t !== '/' && (h.pathname = h.pathname === '/' ? t : mt([t, h.pathname])),
          (p.replace ? r.replace : r.push)(h, p.state, p));
      },
      [t, r, o, i, e]
    )
  );
}
function Dl(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = S.useContext(qe),
    { matches: l } = S.useContext(St),
    { pathname: i } = xn(),
    o = JSON.stringify(os(l, r.v7_relativeSplatPath));
  return S.useMemo(() => ss(e, JSON.parse(o), i, n === 'path'), [e, o, i, n]);
}
function hh(e, t) {
  return mh(e, t);
}
function mh(e, t, n, r) {
  gn() || H(!1);
  let { navigator: l } = S.useContext(qe),
    { matches: i } = S.useContext(St),
    o = i[i.length - 1],
    s = o ? o.params : {};
  o && o.pathname;
  let u = o ? o.pathnameBase : '/';
  o && o.route;
  let c = xn(),
    p;
  if (t) {
    var h;
    let N = typeof t == 'string' ? vn(t) : t;
    (u === '/' || ((h = N.pathname) != null && h.startsWith(u)) || H(!1), (p = N));
  } else p = c;
  let y = p.pathname || '/',
    g = y;
  if (u !== '/') {
    let N = u.replace(/^\//, '').split('/');
    g = '/' + y.replace(/^\//, '').split('/').slice(N.length).join('/');
  }
  let x = Hp(e, { pathname: g }),
    w = wh(
      x &&
        x.map(N =>
          Object.assign({}, N, {
            params: Object.assign({}, s, N.params),
            pathname: mt([
              u,
              l.encodeLocation ? l.encodeLocation(N.pathname).pathname : N.pathname,
            ]),
            pathnameBase:
              N.pathnameBase === '/'
                ? u
                : mt([
                    u,
                    l.encodeLocation ? l.encodeLocation(N.pathnameBase).pathname : N.pathnameBase,
                  ]),
          })
        ),
      i,
      n,
      r
    );
  return t && w
    ? S.createElement(
        Il.Provider,
        {
          value: {
            location: ar({ pathname: '/', search: '', hash: '', state: null, key: 'default' }, p),
            navigationType: ot.Pop,
          },
        },
        w
      )
    : w;
}
function yh() {
  let e = Ch(),
    t = ch(e) ? e.status + ' ' + e.statusText : e instanceof Error ? e.message : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    l = { padding: '0.5rem', backgroundColor: 'rgba(200,200,200, 0.5)' };
  return S.createElement(
    S.Fragment,
    null,
    S.createElement('h2', null, 'Unexpected Application Error!'),
    S.createElement('h3', { style: { fontStyle: 'italic' } }, t),
    n ? S.createElement('pre', { style: l }, n) : null,
    null
  );
}
const vh = S.createElement(yh, null);
class gh extends S.Component {
  constructor(t) {
    (super(t),
      (this.state = { location: t.location, revalidation: t.revalidation, error: t.error }));
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location || (n.revalidation !== 'idle' && t.revalidation === 'idle')
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error('React Router caught the following error during render', t, n);
  }
  render() {
    return this.state.error !== void 0
      ? S.createElement(
          St.Provider,
          { value: this.props.routeContext },
          S.createElement(Yc.Provider, { value: this.state.error, children: this.props.component })
        )
      : this.props.children;
  }
}
function xh(e) {
  let { routeContext: t, match: n, children: r } = e,
    l = S.useContext(Ol);
  return (
    l &&
      l.static &&
      l.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (l.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(St.Provider, { value: t }, r)
  );
}
function wh(e, t, n, r) {
  var l;
  if (
    (t === void 0 && (t = []), n === void 0 && (n = null), r === void 0 && (r = null), e == null)
  ) {
    var i;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (i = r) != null &&
      i.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let o = e,
    s = (l = n) == null ? void 0 : l.errors;
  if (s != null) {
    let p = o.findIndex(h => h.route.id && (s == null ? void 0 : s[h.route.id]) !== void 0);
    (p >= 0 || H(!1), (o = o.slice(0, Math.min(o.length, p + 1))));
  }
  let u = !1,
    c = -1;
  if (n && r && r.v7_partialHydration)
    for (let p = 0; p < o.length; p++) {
      let h = o[p];
      if (((h.route.HydrateFallback || h.route.hydrateFallbackElement) && (c = p), h.route.id)) {
        let { loaderData: y, errors: g } = n,
          x = h.route.loader && y[h.route.id] === void 0 && (!g || g[h.route.id] === void 0);
        if (h.route.lazy || x) {
          ((u = !0), c >= 0 ? (o = o.slice(0, c + 1)) : (o = [o[0]]));
          break;
        }
      }
    }
  return o.reduceRight((p, h, y) => {
    let g,
      x = !1,
      w = null,
      N = null;
    n &&
      ((g = s && h.route.id ? s[h.route.id] : void 0),
      (w = h.route.errorElement || vh),
      u &&
        (c < 0 && y === 0
          ? (Eh('route-fallback'), (x = !0), (N = null))
          : c === y && ((x = !0), (N = h.route.hydrateFallbackElement || null))));
    let f = t.concat(o.slice(0, y + 1)),
      d = () => {
        let m;
        return (
          g
            ? (m = w)
            : x
              ? (m = N)
              : h.route.Component
                ? (m = S.createElement(h.route.Component, null))
                : h.route.element
                  ? (m = h.route.element)
                  : (m = p),
          S.createElement(xh, {
            match: h,
            routeContext: { outlet: p, matches: f, isDataRoute: n != null },
            children: m,
          })
        );
      };
    return n && (h.route.ErrorBoundary || h.route.errorElement || y === 0)
      ? S.createElement(gh, {
          location: n.location,
          revalidation: n.revalidation,
          component: w,
          error: g,
          children: d(),
          routeContext: { outlet: null, matches: f, isDataRoute: !0 },
        })
      : d();
  }, null);
}
var Zc = (function (e) {
    return (
      (e.UseBlocker = 'useBlocker'),
      (e.UseRevalidator = 'useRevalidator'),
      (e.UseNavigateStable = 'useNavigate'),
      e
    );
  })(Zc || {}),
  qc = (function (e) {
    return (
      (e.UseBlocker = 'useBlocker'),
      (e.UseLoaderData = 'useLoaderData'),
      (e.UseActionData = 'useActionData'),
      (e.UseRouteError = 'useRouteError'),
      (e.UseNavigation = 'useNavigation'),
      (e.UseRouteLoaderData = 'useRouteLoaderData'),
      (e.UseMatches = 'useMatches'),
      (e.UseRevalidator = 'useRevalidator'),
      (e.UseNavigateStable = 'useNavigate'),
      (e.UseRouteId = 'useRouteId'),
      e
    );
  })(qc || {});
function Sh(e) {
  let t = S.useContext(Ol);
  return (t || H(!1), t);
}
function kh(e) {
  let t = S.useContext(Kc);
  return (t || H(!1), t);
}
function Nh(e) {
  let t = S.useContext(St);
  return (t || H(!1), t);
}
function bc(e) {
  let t = Nh(),
    n = t.matches[t.matches.length - 1];
  return (n.route.id || H(!1), n.route.id);
}
function Ch() {
  var e;
  let t = S.useContext(Yc),
    n = kh(),
    r = bc();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function jh() {
  let { router: e } = Sh(Zc.UseNavigateStable),
    t = bc(qc.UseNavigateStable),
    n = S.useRef(!1);
  return (
    Xc(() => {
      n.current = !0;
    }),
    S.useCallback(
      function (l, i) {
        (i === void 0 && (i = {}),
          n.current &&
            (typeof l == 'number' ? e.navigate(l) : e.navigate(l, ar({ fromRouteId: t }, i))));
      },
      [e, t]
    )
  );
}
const Ea = {};
function Eh(e, t, n) {
  Ea[e] || (Ea[e] = !0);
}
function Ph(e, t) {
  (e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath);
}
function _h(e) {
  let { to: t, replace: n, state: r, relative: l } = e;
  gn() || H(!1);
  let { future: i, static: o } = S.useContext(qe),
    { matches: s } = S.useContext(St),
    { pathname: u } = xn(),
    c = Gc(),
    p = ss(t, os(s, i.v7_relativeSplatPath), u, l === 'path'),
    h = JSON.stringify(p);
  return (
    S.useEffect(() => c(JSON.parse(h), { replace: n, state: r, relative: l }), [c, h, l, n, r]),
    null
  );
}
function On(e) {
  H(!1);
}
function Lh(e) {
  let {
    basename: t = '/',
    children: n = null,
    location: r,
    navigationType: l = ot.Pop,
    navigator: i,
    static: o = !1,
    future: s,
  } = e;
  gn() && H(!1);
  let u = t.replace(/^\/*/, '/'),
    c = S.useMemo(
      () => ({ basename: u, navigator: i, static: o, future: ar({ v7_relativeSplatPath: !1 }, s) }),
      [u, s, i, o]
    );
  typeof r == 'string' && (r = vn(r));
  let { pathname: p = '/', search: h = '', hash: y = '', state: g = null, key: x = 'default' } = r,
    w = S.useMemo(() => {
      let N = pn(p, u);
      return N == null
        ? null
        : { location: { pathname: N, search: h, hash: y, state: g, key: x }, navigationType: l };
    }, [u, p, h, y, g, x, l]);
  return w == null
    ? null
    : S.createElement(
        qe.Provider,
        { value: c },
        S.createElement(Il.Provider, { children: n, value: w })
      );
}
function Th(e) {
  let { children: t, location: n } = e;
  return hh(uo(t), n);
}
new Promise(() => {});
function uo(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    S.Children.forEach(e, (r, l) => {
      if (!S.isValidElement(r)) return;
      let i = [...t, l];
      if (r.type === S.Fragment) {
        n.push.apply(n, uo(r.props.children, i));
        return;
      }
      (r.type !== On && H(!1), !r.props.index || !r.props.children || H(!1));
      let o = {
        id: r.props.id || i.join('-'),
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
        lazy: r.props.lazy,
      };
      (r.props.children && (o.children = uo(r.props.children, i)), n.push(o));
    }),
    n
  );
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function yl() {
  return (
    (yl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    yl.apply(this, arguments)
  );
}
function ed(e, t) {
  if (e == null) return {};
  var n = {},
    r = Object.keys(e),
    l,
    i;
  for (i = 0; i < r.length; i++) ((l = r[i]), !(t.indexOf(l) >= 0) && (n[l] = e[l]));
  return n;
}
function zh(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Rh(e, t) {
  return e.button === 0 && (!t || t === '_self') && !zh(e);
}
const Mh = [
    'onClick',
    'relative',
    'reloadDocument',
    'replace',
    'state',
    'target',
    'to',
    'preventScrollReset',
    'viewTransition',
  ],
  Oh = [
    'aria-current',
    'caseSensitive',
    'className',
    'end',
    'style',
    'to',
    'viewTransition',
    'children',
  ],
  Ih = '6';
try {
  window.__reactRouterVersion = Ih;
} catch {}
const Dh = S.createContext({ isTransitioning: !1 }),
  Fh = 'startTransition',
  Pa = _d[Fh];
function Uh(e) {
  let { basename: t, children: n, future: r, window: l } = e,
    i = S.useRef();
  i.current == null && (i.current = Bp({ window: l, v5Compat: !0 }));
  let o = i.current,
    [s, u] = S.useState({ action: o.action, location: o.location }),
    { v7_startTransition: c } = r || {},
    p = S.useCallback(
      h => {
        c && Pa ? Pa(() => u(h)) : u(h);
      },
      [u, c]
    );
  return (
    S.useLayoutEffect(() => o.listen(p), [o, p]),
    S.useEffect(() => Ph(r), [r]),
    S.createElement(Lh, {
      basename: t,
      children: n,
      location: s.location,
      navigationType: s.action,
      navigator: o,
      future: r,
    })
  );
}
const $h =
    typeof window < 'u' &&
    typeof window.document < 'u' &&
    typeof window.document.createElement < 'u',
  Ah = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Bh = S.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: l,
        reloadDocument: i,
        replace: o,
        state: s,
        target: u,
        to: c,
        preventScrollReset: p,
        viewTransition: h,
      } = t,
      y = ed(t, Mh),
      { basename: g } = S.useContext(qe),
      x,
      w = !1;
    if (typeof c == 'string' && Ah.test(c) && ((x = c), $h))
      try {
        let m = new URL(window.location.href),
          v = c.startsWith('//') ? new URL(m.protocol + c) : new URL(c),
          C = pn(v.pathname, g);
        v.origin === m.origin && C != null ? (c = C + v.search + v.hash) : (w = !0);
      } catch {}
    let N = fh(c, { relative: l }),
      f = Hh(c, {
        replace: o,
        state: s,
        target: u,
        preventScrollReset: p,
        relative: l,
        viewTransition: h,
      });
    function d(m) {
      (r && r(m), m.defaultPrevented || f(m));
    }
    return S.createElement(
      'a',
      yl({}, y, { href: x || N, onClick: w || i ? r : d, ref: n, target: u })
    );
  }),
  Vh = S.forwardRef(function (t, n) {
    let {
        'aria-current': r = 'page',
        caseSensitive: l = !1,
        className: i = '',
        end: o = !1,
        style: s,
        to: u,
        viewTransition: c,
        children: p,
      } = t,
      h = ed(t, Oh),
      y = Dl(u, { relative: h.relative }),
      g = xn(),
      x = S.useContext(Kc),
      { navigator: w, basename: N } = S.useContext(qe),
      f = x != null && Jh(y) && c === !0,
      d = w.encodeLocation ? w.encodeLocation(y).pathname : y.pathname,
      m = g.pathname,
      v = x && x.navigation && x.navigation.location ? x.navigation.location.pathname : null;
    (l || ((m = m.toLowerCase()), (v = v ? v.toLowerCase() : null), (d = d.toLowerCase())),
      v && N && (v = pn(v, N) || v));
    const C = d !== '/' && d.endsWith('/') ? d.length - 1 : d.length;
    let P = m === d || (!o && m.startsWith(d) && m.charAt(C) === '/'),
      _ = v != null && (v === d || (!o && v.startsWith(d) && v.charAt(d.length) === '/')),
      L = { isActive: P, isPending: _, isTransitioning: f },
      B = P ? r : void 0,
      z;
    typeof i == 'function'
      ? (z = i(L))
      : (z = [i, P ? 'active' : null, _ ? 'pending' : null, f ? 'transitioning' : null]
          .filter(Boolean)
          .join(' '));
    let ve = typeof s == 'function' ? s(L) : s;
    return S.createElement(
      Bh,
      yl({}, h, { 'aria-current': B, className: z, ref: n, style: ve, to: u, viewTransition: c }),
      typeof p == 'function' ? p(L) : p
    );
  });
var co;
(function (e) {
  ((e.UseScrollRestoration = 'useScrollRestoration'),
    (e.UseSubmit = 'useSubmit'),
    (e.UseSubmitFetcher = 'useSubmitFetcher'),
    (e.UseFetcher = 'useFetcher'),
    (e.useViewTransitionState = 'useViewTransitionState'));
})(co || (co = {}));
var _a;
(function (e) {
  ((e.UseFetcher = 'useFetcher'),
    (e.UseFetchers = 'useFetchers'),
    (e.UseScrollRestoration = 'useScrollRestoration'));
})(_a || (_a = {}));
function Wh(e) {
  let t = S.useContext(Ol);
  return (t || H(!1), t);
}
function Hh(e, t) {
  let {
      target: n,
      replace: r,
      state: l,
      preventScrollReset: i,
      relative: o,
      viewTransition: s,
    } = t === void 0 ? {} : t,
    u = Gc(),
    c = xn(),
    p = Dl(e, { relative: o });
  return S.useCallback(
    h => {
      if (Rh(h, n)) {
        h.preventDefault();
        let y = r !== void 0 ? r : ml(c) === ml(p);
        u(e, { replace: y, state: l, preventScrollReset: i, relative: o, viewTransition: s });
      }
    },
    [c, u, p, r, l, n, e, i, o, s]
  );
}
function Jh(e, t) {
  t === void 0 && (t = {});
  let n = S.useContext(Dh);
  n == null && H(!1);
  let { basename: r } = Wh(co.useViewTransitionState),
    l = Dl(e, { relative: t.relative });
  if (!n.isTransitioning) return !1;
  let i = pn(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    o = pn(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return ao(l.pathname, o) != null || ao(l.pathname, i) != null;
}
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Qh = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kh = e =>
    e
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .toLowerCase()
      .trim(),
  $ = (e, t) => {
    const n = S.forwardRef(
      (
        {
          color: r = 'currentColor',
          size: l = 24,
          strokeWidth: i = 2,
          absoluteStrokeWidth: o,
          className: s = '',
          children: u,
          ...c
        },
        p
      ) =>
        S.createElement(
          'svg',
          {
            ref: p,
            ...Qh,
            width: l,
            height: l,
            stroke: r,
            strokeWidth: o ? (Number(i) * 24) / Number(l) : i,
            className: ['lucide', `lucide-${Kh(e)}`, s].join(' '),
            ...c,
          },
          [...t.map(([h, y]) => S.createElement(h, y)), ...(Array.isArray(u) ? u : [u])]
        )
    );
    return ((n.displayName = `${e}`), n);
  };
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const td = $('AlertCircle', [
  ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
  ['line', { x1: '12', x2: '12', y1: '8', y2: '12', key: '1pkeuh' }],
  ['line', { x1: '12', x2: '12.01', y1: '16', y2: '16', key: '4dfq90' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yh = $('ArrowUpNarrowWide', [
  ['path', { d: 'm3 8 4-4 4 4', key: '11wl7u' }],
  ['path', { d: 'M7 4v16', key: '1glfcx' }],
  ['path', { d: 'M11 12h4', key: 'q8tih4' }],
  ['path', { d: 'M11 16h7', key: 'uosisv' }],
  ['path', { d: 'M11 20h10', key: 'jvxblo' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xh = $('BarChart3', [
  ['path', { d: 'M3 3v18h18', key: '1s2lah' }],
  ['path', { d: 'M18 17V9', key: '2bz60n' }],
  ['path', { d: 'M13 17V5', key: '1frdt8' }],
  ['path', { d: 'M8 17v-3', key: '17ska0' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nd = $('Briefcase', [
  ['rect', { width: '20', height: '14', x: '2', y: '7', rx: '2', ry: '2', key: 'eto64e' }],
  ['path', { d: 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16', key: 'zwj3tp' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const as = $('Building', [
  ['rect', { width: '16', height: '20', x: '4', y: '2', rx: '2', ry: '2', key: '76otgf' }],
  ['path', { d: 'M9 22v-4h6v4', key: 'r93iot' }],
  ['path', { d: 'M8 6h.01', key: '1dz90k' }],
  ['path', { d: 'M16 6h.01', key: '1x0f13' }],
  ['path', { d: 'M12 6h.01', key: '1vi96p' }],
  ['path', { d: 'M12 10h.01', key: '1nrarc' }],
  ['path', { d: 'M12 14h.01', key: '1etili' }],
  ['path', { d: 'M16 10h.01', key: '1m94wz' }],
  ['path', { d: 'M16 14h.01', key: '1gbofw' }],
  ['path', { d: 'M8 10h.01', key: '19clt8' }],
  ['path', { d: 'M8 14h.01', key: '6423bh' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vl = $('Calendar', [
  ['path', { d: 'M8 2v4', key: '1cmpym' }],
  ['path', { d: 'M16 2v4', key: '4m81vk' }],
  ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2', key: '1hopcy' }],
  ['path', { d: 'M3 10h18', key: '8toen8' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gh = $('CheckCircle', [
  ['path', { d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14', key: 'g774vq' }],
  ['path', { d: 'm9 11 3 3L22 4', key: '1pflzl' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rd = $('Clock', [
  ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
  ['polyline', { points: '12 6 12 12 16 14', key: '68esgv' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zh = $('DollarSign', [
  ['line', { x1: '12', x2: '12', y1: '2', y2: '22', key: '7eqyqh' }],
  ['path', { d: 'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', key: '1b0p4s' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qh = $('ExternalLink', [
  ['path', { d: 'M15 3h6v6', key: '1q9fwt' }],
  ['path', { d: 'M10 14 21 3', key: 'gplh6r' }],
  ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', key: 'a6xqqp' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ld = $('FileText', [
  ['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', key: '1rqfz7' }],
  ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4', key: 'tnqrlb' }],
  ['path', { d: 'M10 9H8', key: 'b1mrlr' }],
  ['path', { d: 'M16 13H8', key: 't4e002' }],
  ['path', { d: 'M16 17H8', key: 'z1uh3a' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bh = $('Filter', [
  ['polygon', { points: '22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3', key: '1yg77f' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const em = $('Globe', [
  ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
  ['path', { d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20', key: '13o1zl' }],
  ['path', { d: 'M2 12h20', key: '9i4pu4' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const tm = $('LayoutDashboard', [
  ['rect', { width: '7', height: '9', x: '3', y: '3', rx: '1', key: '10lvy0' }],
  ['rect', { width: '7', height: '5', x: '14', y: '3', rx: '1', key: '16une8' }],
  ['rect', { width: '7', height: '9', x: '14', y: '12', rx: '1', key: '1hutg5' }],
  ['rect', { width: '7', height: '5', x: '3', y: '16', rx: '1', key: 'ldoo1y' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nm = $('Lightbulb', [
  [
    'path',
    {
      d: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5',
      key: '1gvzjb',
    },
  ],
  ['path', { d: 'M9 18h6', key: 'x1upvd' }],
  ['path', { d: 'M10 22h4', key: 'ceow96' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rm = $('List', [
  ['line', { x1: '8', x2: '21', y1: '6', y2: '6', key: '7ey8pc' }],
  ['line', { x1: '8', x2: '21', y1: '12', y2: '12', key: 'rjfblc' }],
  ['line', { x1: '8', x2: '21', y1: '18', y2: '18', key: 'c3b1m8' }],
  ['line', { x1: '3', x2: '3.01', y1: '6', y2: '6', key: '1g7gq3' }],
  ['line', { x1: '3', x2: '3.01', y1: '12', y2: '12', key: '1pjlvk' }],
  ['line', { x1: '3', x2: '3.01', y1: '18', y2: '18', key: '28t2mc' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const id = $('Mail', [
  ['rect', { width: '20', height: '16', x: '2', y: '4', rx: '2', key: '18n3k1' }],
  ['path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7', key: '1ocrg3' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const od = $('MapPin', [
  ['path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z', key: '2oe9fu' }],
  ['circle', { cx: '12', cy: '10', r: '3', key: 'ilqhr7' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lm = $('MessageCircle', [
  ['path', { d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z', key: 'vv11sd' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const im = $('MessageSquare', [
  ['path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', key: '1lielz' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const om = $('Search', [
  ['circle', { cx: '11', cy: '11', r: '8', key: '4ej97u' }],
  ['path', { d: 'm21 21-4.3-4.3', key: '1qie3q' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sm = $('Settings', [
  [
    'path',
    {
      d: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z',
      key: '1qme2f',
    },
  ],
  ['circle', { cx: '12', cy: '12', r: '3', key: '1v7zrd' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const am = $('Star', [
  [
    'polygon',
    {
      points:
        '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
      key: '8f66p6',
    },
  ],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const um = $('TrendingUp', [
  ['polyline', { points: '22 7 13.5 15.5 8.5 10.5 2 17', key: '126l90' }],
  ['polyline', { points: '16 7 22 7 22 13', key: 'kwv8wd' }],
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cm = $('User', [
    ['path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', key: '975kel' }],
    ['circle', { cx: '12', cy: '7', r: '4', key: '17ys0d' }],
  ]),
  dm = 'http://localhost:3001/api';
class fm {
  async request(t, n = {}) {
    const r = `${dm}${t}`,
      l = { headers: { 'Content-Type': 'application/json', ...n.headers }, ...n };
    try {
      const i = await fetch(r, l);
      if (!i.ok) {
        const o = await i.json().catch(() => ({}));
        throw new Error(o.error || `HTTP error! status: ${i.status}`);
      }
      return i.status === 204 ? {} : await i.json();
    } catch (i) {
      throw (console.error(`API request failed: ${t}`, i), i);
    }
  }
  async getJobs() {
    return this.request('/jobs');
  }
  async getJob(t) {
    return this.request(`/jobs/${t}`);
  }
  async createJob(t) {
    return this.request('/jobs', { method: 'POST', body: JSON.stringify(t) });
  }
  async updateJob(t, n) {
    return this.request(`/jobs/${t}`, { method: 'PUT', body: JSON.stringify(n) });
  }
  async deleteJob(t) {
    return this.request(`/jobs/${t}`, { method: 'DELETE' });
  }
  async updateJobStatus(t, n) {
    return this.request(`/jobs/${t}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: n }),
    });
  }
  async updateJobNotes(t, n) {
    return this.request(`/jobs/${t}/notes`, {
      method: 'PATCH',
      body: JSON.stringify({ notes: n }),
    });
  }
  async createResponse(t) {
    return this.request('/responses', { method: 'POST', body: JSON.stringify(t) });
  }
  async getJobResponses(t) {
    return this.request(`/responses/job/${t}`);
  }
  async deleteResponse(t) {
    return this.request(`/responses/${t}`, { method: 'DELETE' });
  }
  async importFromMarkdown() {
    return this.request('/import/markdown', { method: 'POST' });
  }
}
const us = new fm(),
  pm = e => {
    let t = 0;
    return (
      e.location.toLowerCase().includes('uruguay') ||
      e.location.toLowerCase().includes('montevideo')
        ? (t += 3)
        : e.location.toLowerCase().includes('remote') ||
            e.location.toLowerCase().includes('latin america')
          ? (t += 2)
          : (t += 1),
      e.technologies.some(n => n.toLowerCase().includes('java')) && (t += 2),
      e.salary && e.salary.includes('$') && (t += 1),
      t >= 5 ? 'high' : t >= 3 ? 'medium' : 'low'
    );
  },
  hm = e => {
    switch (e) {
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'low':
        return 'text-green-600 bg-green-50';
    }
  },
  sd = e => {
    switch (e) {
      case 'new':
        return 'text-blue-600 bg-blue-50';
      case 'reviewing':
        return 'text-purple-600 bg-purple-50';
      case 'applied':
        return 'text-indigo-600 bg-indigo-50';
      case 'interview_scheduled':
        return 'text-orange-600 bg-orange-50';
      case 'interviewed':
        return 'text-cyan-600 bg-cyan-50';
      case 'awaiting_response':
        return 'text-yellow-600 bg-yellow-50';
      case 'offer_received':
        return 'text-green-600 bg-green-50';
      case 'rejected':
        return 'text-red-600 bg-red-50';
      case 'withdrawn':
        return 'text-gray-600 bg-gray-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  },
  Fl = e => e.replace(/_/g, ' ').replace(/\b\w/g, t => t.toUpperCase());
function mm(e) {
  var l;
  const t = (l = e.contactInfo) == null ? void 0 : l.website;
  let n = e.comments,
    r = t;
  return (
    t &&
      !/^https?:\/\//i.test(t) &&
      ((n = n
        ? `${n}
${t}`
        : t),
      (r = void 0)),
    { ...e, comments: n, contactInfo: { ...e.contactInfo, website: r } }
  );
}
const ym = (e = us) => {
    const [t, n] = S.useState([]),
      [r, l] = S.useState(!0),
      [i, o] = S.useState(null),
      s = async () => {
        try {
          (l(!0), o(null));
          const h = (await e.getJobs()).map(y => {
            const g = y.priority || pm(y);
            return { ...mm(y), priority: g };
          });
          n(h);
        } catch (p) {
          (o(p instanceof Error ? p.message : 'Failed to fetch jobs'),
            console.error('Error fetching jobs:', p));
        } finally {
          l(!1);
        }
      },
      u = async (p, h) => {
        try {
          const y = await e.updateJobStatus(p, h);
          return (n(g => g.map(x => (x.id === p ? y : x))), y);
        } catch (y) {
          throw (o(y instanceof Error ? y.message : 'Failed to update job status'), y);
        }
      },
      c = async (p, h) => {
        try {
          const y = t.find(w => w.id === p);
          if (!y) throw new Error('Job not found');
          const g = y.notes
              ? `${y.notes}
${h}`
              : h,
            x = await e.updateJobNotes(p, g);
          return (n(w => w.map(N => (N.id === p ? x : N))), x);
        } catch (y) {
          throw (o(y instanceof Error ? y.message : 'Failed to add note'), y);
        }
      };
    return (
      S.useEffect(() => {
        s();
      }, []),
      { jobs: t, loading: r, error: i, refetch: s, updateJobStatus: u, addJobNote: c }
    );
  },
  ad = S.createContext(void 0),
  vm = ({ children: e }) => {
    const { jobs: t, loading: n, error: r, updateJobStatus: l, addJobNote: i, refetch: o } = ym(us),
      [s, u] = S.useState(null),
      [c, p] = S.useState(0);
    S.useEffect(() => {
      if (t.length > 0 && !s) {
        const f = t.find(d => d.priority === 'high');
        f ? (u(f), p(t.findIndex(d => d.id === f.id))) : (u(t[0]), p(0));
      }
    }, [t, s]);
    const h = async (f, d) => {
        const m = await l(f, d);
        (s == null ? void 0 : s.id) === f && u(m);
      },
      y = async (f, d) => {
        const m = await i(f, d);
        (s == null ? void 0 : s.id) === f && u(m);
      },
      g = f => {
        (u(f), p(t.findIndex(d => d.id === f.id)));
      },
      x = f => {
        const d = f === 'next' ? c + 1 : c - 1;
        d >= 0 && d < t.length && (p(d), u(t[d]));
      },
      w = [...t].sort((f, d) => {
        const m = { high: 3, medium: 2, low: 1 };
        return m[d.priority] - m[f.priority];
      }),
      N = {
        jobs: t,
        loading: n,
        error: r,
        selectedJob: s,
        currentJobIndex: c,
        prioritizedJobs: w,
        handleSelectJob: g,
        handleStatusChange: h,
        handleAddNote: y,
        navigateJob: x,
        refetchJobs: o,
      };
    return a.jsx(ad.Provider, { value: N, children: e });
  },
  Ul = () => {
    const e = S.useContext(ad);
    if (e === void 0) throw new Error('useJobContext must be used within a JobProvider');
    return e;
  },
  gm = ({ onImportSuccess: e, importService: t }) => {
    const [n, r] = S.useState(!1),
      [l, i] = S.useState(null),
      [o, s] = S.useState(null),
      u = async () => {
        const c = t || us;
        (r(!0), i(null), s(null));
        try {
          const p = await c.importFromMarkdown();
          (s(`${p.created} new jobs imported, ${p.skipped} skipped.`), e());
        } catch (p) {
          i(p instanceof Error ? p.message : 'An unknown error occurred during import.');
        } finally {
          r(!1);
        }
      };
    return a.jsxs('div', {
      className: 'text-sm',
      children: [
        a.jsx('h3', { className: 'font-semibold text-text-primary mb-2', children: 'Import Jobs' }),
        a.jsx('p', {
          className: 'text-text-secondary mb-3',
          children: 'Import new jobs from the markdown source file. Duplicates will be skipped.',
        }),
        a.jsx('button', {
          onClick: u,
          disabled: n,
          className:
            'w-full bg-accent/10 text-accent px-4 py-2 rounded-lg hover:bg-accent/20 disabled:opacity-50 transition-colors text-center',
          children: n ? 'Importing...' : 'Import from Markdown',
        }),
        l && a.jsxs('p', { className: 'text-red-500 text-sm mt-2', children: ['Error: ', l] }),
        o && a.jsx('p', { className: 'text-green-500 text-sm mt-2', children: o }),
      ],
    });
  },
  xm = ({ menuItems: e, onImportSuccess: t }) =>
    a.jsxs('div', {
      className: 'w-64 bg-bg-secondary shadow-lg border-r border-border-primary flex flex-col',
      children: [
        a.jsx('div', {
          className: 'p-6 border-b border-border-primary',
          children: a.jsxs('div', {
            className: 'flex items-center space-x-3',
            children: [
              a.jsx('div', {
                className: 'w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center',
                children: a.jsx(nd, { className: 'w-6 h-6 text-white' }),
              }),
              a.jsxs('div', {
                children: [
                  a.jsx('h1', {
                    className: 'text-xl font-bold text-text-primary',
                    children: 'JobTracker',
                  }),
                  a.jsx('p', {
                    className: 'text-sm text-text-secondary',
                    children: 'Application Assistant',
                  }),
                ],
              }),
            ],
          }),
        }),
        a.jsx('nav', {
          className: 'flex-1 p-4',
          children: a.jsx('ul', {
            className: 'space-y-2',
            children: e.map(n => {
              const r = n.icon;
              return a.jsx(
                'li',
                {
                  children: a.jsxs(Vh, {
                    to: n.route,
                    className: ({ isActive: l }) =>
                      `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${l ? 'bg-accent/10 text-accent' : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'}`,
                    children: [
                      a.jsx(r, { className: 'w-5 h-5' }),
                      a.jsx('span', { className: 'font-medium', children: n.label }),
                    ],
                  }),
                },
                n.id
              );
            }),
          }),
        }),
        a.jsxs('div', {
          className: 'mt-auto',
          children: [
            a.jsx('div', {
              className: 'p-4 border-t border-border-primary',
              children: a.jsx(gm, { onImportSuccess: t }),
            }),
            a.jsx('div', {
              className: 'p-4 border-t border-border-primary',
              children: a.jsxs('button', {
                className:
                  'flex items-center w-full px-4 py-2 text-sm font-medium text-left text-text-secondary rounded-md hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-accent',
                children: [a.jsx(sm, { className: 'w-5 h-5 mr-3' }), 'Settings'],
              }),
            }),
          ],
        }),
      ],
    }),
  wm = ({ menuItems: e, onImportSuccess: t, children: n }) =>
    a.jsxs('div', {
      className: 'min-h-screen bg-bg-primary flex',
      children: [
        a.jsx(xm, { menuItems: e, onImportSuccess: t }),
        a.jsx('main', {
          className: 'flex-1 flex flex-col overflow-hidden',
          children: a.jsx('div', { className: 'flex-1 flex overflow-y-auto', children: n }),
        }),
      ],
    }),
  Sm = e => {
    const t = S.useMemo(
        () => ({
          total: e.length,
          applied: e.filter(l => l.status === 'applied').length,
          interviews: e.filter(
            l => l.status === 'interview_scheduled' || l.status === 'interviewed'
          ).length,
          rejected: e.filter(l => l.status === 'rejected').length,
          pending: e.filter(l => l.status === 'awaiting_response').length,
          offers: e.filter(l => l.status === 'offer_received').length,
        }),
        [e]
      ),
      n = S.useMemo(
        () => ({
          high: e.filter(l => l.priority === 'high').length,
          medium: e.filter(l => l.priority === 'medium').length,
          low: e.filter(l => l.priority === 'low').length,
        }),
        [e]
      ),
      r = S.useMemo(
        () =>
          e
            .filter(l => l.responses.length > 0)
            .sort((l, i) => {
              const o = Math.max(...l.responses.map(u => new Date(u.date).getTime()));
              return Math.max(...i.responses.map(u => new Date(u.date).getTime())) - o;
            })
            .slice(0, 5),
        [e]
      );
    return { stats: t, priorityStats: n, recentActivity: r };
  },
  Lt = ({ children: e, className: t = '', ...n }) =>
    a.jsx('div', {
      className: `bg-bg-secondary p-6 rounded-lg shadow-lg border border-border-primary ${t}`,
      ...n,
      children: e,
    }),
  km = ({ stats: e }) =>
    a.jsxs('div', {
      className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
      children: [
        a.jsx(Lt, {
          children: a.jsxs('div', {
            className: 'flex items-center justify-between',
            children: [
              a.jsxs('div', {
                children: [
                  a.jsx('p', {
                    className: 'text-sm font-medium text-text-secondary',
                    children: 'Total Jobs',
                  }),
                  a.jsx('p', {
                    className: 'text-2xl font-bold text-text-primary',
                    children: e.total,
                  }),
                ],
              }),
              a.jsx(Xh, { className: 'w-8 h-8 text-accent' }),
            ],
          }),
        }),
        a.jsx(Lt, {
          children: a.jsxs('div', {
            className: 'flex items-center justify-between',
            children: [
              a.jsxs('div', {
                children: [
                  a.jsx('p', {
                    className: 'text-sm font-medium text-text-secondary',
                    children: 'Applications Sent',
                  }),
                  a.jsx('p', {
                    className: 'text-2xl font-bold text-green-400',
                    children: e.applied,
                  }),
                ],
              }),
              a.jsx(Gh, { className: 'w-8 h-8 text-green-400' }),
            ],
          }),
        }),
        a.jsx(Lt, {
          children: a.jsxs('div', {
            className: 'flex items-center justify-between',
            children: [
              a.jsxs('div', {
                children: [
                  a.jsx('p', {
                    className: 'text-sm font-medium text-text-secondary',
                    children: 'Interviews',
                  }),
                  a.jsx('p', {
                    className: 'text-2xl font-bold text-purple-400',
                    children: e.interviews,
                  }),
                ],
              }),
              a.jsx(um, { className: 'w-8 h-8 text-purple-400' }),
            ],
          }),
        }),
        a.jsx(Lt, {
          children: a.jsxs('div', {
            className: 'flex items-center justify-between',
            children: [
              a.jsxs('div', {
                children: [
                  a.jsx('p', {
                    className: 'text-sm font-medium text-text-secondary',
                    children: 'Pending Response',
                  }),
                  a.jsx('p', {
                    className: 'text-2xl font-bold text-yellow-400',
                    children: e.pending,
                  }),
                ],
              }),
              a.jsx(rd, { className: 'w-8 h-8 text-yellow-400' }),
            ],
          }),
        }),
      ],
    }),
  Nm = ({ priorityStats: e }) =>
    a.jsxs(Lt, {
      children: [
        a.jsx('h3', {
          className: 'text-lg font-semibold text-text-primary mb-4',
          children: 'Priority Distribution',
        }),
        a.jsxs('div', {
          className: 'space-y-4',
          children: [
            a.jsxs('div', {
              className: 'flex items-center justify-between',
              children: [
                a.jsxs('div', {
                  className: 'flex items-center space-x-2',
                  children: [
                    a.jsx('div', { className: 'w-3 h-3 bg-red-500 rounded-full' }),
                    a.jsx('span', {
                      className: 'text-sm font-medium text-text-secondary',
                      children: 'High Priority',
                    }),
                  ],
                }),
                a.jsxs('span', {
                  className: 'text-sm text-text-secondary',
                  children: [e.high, ' jobs'],
                }),
              ],
            }),
            a.jsxs('div', {
              className: 'flex items-center justify-between',
              children: [
                a.jsxs('div', {
                  className: 'flex items-center space-x-2',
                  children: [
                    a.jsx('div', { className: 'w-3 h-3 bg-yellow-500 rounded-full' }),
                    a.jsx('span', {
                      className: 'text-sm font-medium text-text-secondary',
                      children: 'Medium Priority',
                    }),
                  ],
                }),
                a.jsxs('span', {
                  className: 'text-sm text-text-secondary',
                  children: [e.medium, ' jobs'],
                }),
              ],
            }),
            a.jsxs('div', {
              className: 'flex items-center justify-between',
              children: [
                a.jsxs('div', {
                  className: 'flex items-center space-x-2',
                  children: [
                    a.jsx('div', { className: 'w-3 h-3 bg-green-500 rounded-full' }),
                    a.jsx('span', {
                      className: 'text-sm font-medium text-text-secondary',
                      children: 'Low Priority',
                    }),
                  ],
                }),
                a.jsxs('span', {
                  className: 'text-sm text-text-secondary',
                  children: [e.low, ' jobs'],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  Cm = ({ stats: e }) =>
    a.jsxs(Lt, {
      children: [
        a.jsx('h3', {
          className: 'text-lg font-semibold text-text-primary mb-4',
          children: 'Application Status',
        }),
        a.jsxs('div', {
          className: 'grid grid-cols-2 gap-4',
          children: [
            a.jsxs('div', {
              className: 'text-center',
              children: [
                a.jsx('div', {
                  className: 'text-2xl font-bold text-green-400',
                  children: e.offers,
                }),
                a.jsx('div', {
                  className: 'text-xs text-text-secondary',
                  children: 'Offers Received',
                }),
              ],
            }),
            a.jsxs('div', {
              className: 'text-center',
              children: [
                a.jsx('div', {
                  className: 'text-2xl font-bold text-red-400',
                  children: e.rejected,
                }),
                a.jsx('div', { className: 'text-xs text-text-secondary', children: 'Rejected' }),
              ],
            }),
            a.jsxs('div', {
              className: 'text-center',
              children: [
                a.jsx('div', {
                  className: 'text-2xl font-bold text-yellow-400',
                  children: e.pending,
                }),
                a.jsx('div', {
                  className: 'text-xs text-text-secondary',
                  children: 'Awaiting Response',
                }),
              ],
            }),
            a.jsxs('div', {
              className: 'text-center',
              children: [
                a.jsxs('div', {
                  className: 'text-2xl font-bold text-accent',
                  children: [e.total > 0 ? Math.round((e.applied / e.total) * 100) : 0, '%'],
                }),
                a.jsx('div', {
                  className: 'text-xs text-text-secondary',
                  children: 'Application Rate',
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  jm = ({ recentActivity: e }) =>
    a.jsxs(Lt, {
      children: [
        a.jsx('h3', {
          className: 'text-lg font-semibold text-text-primary mb-4',
          children: 'Recent Activity',
        }),
        e.length === 0
          ? a.jsx('p', {
              className: 'text-text-secondary text-center py-4',
              children: 'No recent activity',
            })
          : a.jsx('div', {
              className: 'space-y-4',
              children: e.map(t => {
                const n = t.responses[t.responses.length - 1];
                return a.jsxs(
                  'div',
                  {
                    className: 'flex items-start space-x-3 p-3 bg-bg-primary rounded-lg',
                    children: [
                      a.jsx(td, { className: 'w-5 h-5 text-accent mt-0.5 flex-shrink-0' }),
                      a.jsxs('div', {
                        className: 'flex-1 min-w-0',
                        children: [
                          a.jsxs('p', {
                            className: 'text-sm font-medium text-text-primary',
                            children: [t.company, ' - ', t.title],
                          }),
                          a.jsx('p', {
                            className: 'text-sm text-text-secondary truncate',
                            children: n.message,
                          }),
                          a.jsxs('p', {
                            className: 'text-xs text-text-secondary mt-1',
                            children: [new Date(n.date).toLocaleDateString(), ' by ', n.sender],
                          }),
                        ],
                      }),
                    ],
                  },
                  t.id
                );
              }),
            }),
      ],
    }),
  Em = ({ jobs: e }) => {
    const { stats: t, priorityStats: n, recentActivity: r } = Sm(e);
    return a.jsxs('div', {
      className: 'space-y-6',
      children: [
        a.jsx(km, { stats: t }),
        a.jsxs('div', {
          className: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
          children: [a.jsx(Nm, { priorityStats: n }), a.jsx(Cm, { stats: t })],
        }),
        a.jsx(jm, { recentActivity: r }),
      ],
    });
  },
  cs = ({ message: e = 'Loading...' }) =>
    a.jsx('div', {
      className: 'min-h-screen bg-bg-primary flex items-center justify-center',
      children: a.jsxs('div', {
        className: 'text-center',
        children: [
          a.jsx('div', {
            className: 'animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4',
          }),
          a.jsx('p', { className: 'text-text-secondary', children: e }),
        ],
      }),
    }),
  ds = ({ message: e, suggestion: t }) =>
    a.jsx('div', {
      className: 'min-h-screen bg-bg-primary flex items-center justify-center',
      children: a.jsxs('div', {
        className: 'text-center',
        children: [
          a.jsx(td, { className: 'w-12 h-12 text-red-400 mx-auto mb-4' }),
          a.jsx('h2', {
            className: 'text-xl font-semibold text-text-primary mb-2',
            children: 'Connection Error',
          }),
          a.jsx('p', { className: 'text-text-secondary mb-4', children: e }),
          t && a.jsx('p', { className: 'text-sm text-text-secondary', children: t }),
        ],
      }),
    }),
  Pm = () => {
    const { jobs: e, loading: t, error: n } = Ul();
    return t
      ? a.jsx(cs, { message: 'Loading...' })
      : n
        ? a.jsx(ds, {
            message: n,
            suggestion: 'Make sure the backend server is running on port 3001',
          })
        : a.jsxs('div', {
            className: 'flex-1 p-6',
            children: [
              a.jsxs('div', {
                className: 'mb-10',
                children: [
                  a.jsx('h1', {
                    className: 'text-3xl font-bold text-text-primary',
                    children: 'Dashboard',
                  }),
                  a.jsx('p', {
                    className: 'text-text-secondary mt-1',
                    children: 'An overview of your job application progress.',
                  }),
                ],
              }),
              a.jsx(Em, { jobs: e }),
            ],
          });
  },
  _m = e => {
    const [t, n] = S.useState(''),
      [r, l] = S.useState({}),
      [i, o] = S.useState('dateAdded'),
      s = S.useMemo(
        () =>
          e.filter(p => {
            var f, d, m;
            const h =
                p.title.toLowerCase().includes(t.toLowerCase()) ||
                p.company.toLowerCase().includes(t.toLowerCase()) ||
                p.location.toLowerCase().includes(t.toLowerCase()) ||
                p.technologies.some(v => v.toLowerCase().includes(t.toLowerCase())),
              y = !((f = r.status) != null && f.length) || r.status.includes(p.status),
              g = !((d = r.priority) != null && d.length) || r.priority.includes(p.priority),
              x = !r.location || p.location.toLowerCase().includes(r.location.toLowerCase()),
              w =
                !((m = r.technologies) != null && m.length) ||
                r.technologies.some(v => p.technologies.includes(v)),
              N = !r.company || p.company.toLowerCase().includes(r.company.toLowerCase());
            return h && y && g && x && w && N;
          }),
        [e, t, r]
      ),
      u = S.useMemo(
        () =>
          [...s].sort((p, h) => {
            switch (i) {
              case 'priority': {
                const y = { high: 3, medium: 2, low: 1 };
                return y[h.priority] - y[p.priority];
              }
              case 'company':
                return p.company.localeCompare(h.company);
              case 'dateAdded':
              default:
                return new Date(h.dateAdded).getTime() - new Date(p.dateAdded).getTime();
            }
          }),
        [s, i]
      ),
      c = S.useMemo(() => e.reduce((p, h) => ((p[h.status] = (p[h.status] || 0) + 1), p), {}), [e]);
    return {
      searchTerm: t,
      setSearchTerm: n,
      filters: r,
      setFilters: l,
      sortBy: i,
      setSortBy: o,
      sortedJobs: u,
      statusCounts: c,
    };
  },
  Lm = ({
    jobCount: e,
    totalJobs: t,
    searchTerm: n,
    onSearchTermChange: r,
    onToggleFilters: l,
    sortBy: i,
    onSortByChange: o,
  }) =>
    a.jsxs('div', {
      className: 'p-4 border-b border-border-primary',
      children: [
        a.jsxs('div', {
          className: 'flex items-center justify-between mb-4',
          children: [
            a.jsx('h2', {
              className: 'text-xl font-bold text-text-primary',
              children: 'Job Applications',
            }),
            a.jsxs('span', {
              className: 'text-sm text-text-secondary',
              children: [e, ' of ', t, ' jobs'],
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'relative mb-4',
          children: [
            a.jsx(om, {
              className:
                'absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4',
            }),
            a.jsx('input', {
              type: 'text',
              placeholder: 'Search jobs, companies, technologies...',
              value: n,
              onChange: s => r(s.target.value),
              className:
                'w-full pl-10 pr-4 py-2 bg-bg-primary border border-border-primary text-text-primary rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'flex items-center justify-between',
          children: [
            a.jsxs('button', {
              onClick: l,
              className:
                'flex items-center space-x-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors',
              children: [
                a.jsx(bh, { className: 'w-4 h-4' }),
                a.jsx('span', { children: 'Filters' }),
              ],
            }),
            a.jsxs('div', {
              className: 'flex items-center space-x-2',
              children: [
                a.jsx(Yh, { className: 'w-4 h-4 text-text-secondary' }),
                a.jsxs('select', {
                  value: i,
                  onChange: s => o(s.target.value),
                  className:
                    'text-sm bg-bg-primary border border-border-primary text-text-primary rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-accent',
                  children: [
                    a.jsx('option', { value: 'dateAdded', children: 'Date Added' }),
                    a.jsx('option', { value: 'priority', children: 'Priority' }),
                    a.jsx('option', { value: 'company', children: 'Company' }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  Tm = ({ filters: e, onFiltersChange: t, statusCounts: n }) =>
    a.jsxs('div', {
      className: 'p-4 bg-bg-primary rounded-lg space-y-3',
      children: [
        a.jsxs('div', {
          children: [
            a.jsx('label', {
              className: 'block text-sm font-medium text-text-primary mb-1',
              children: 'Status',
            }),
            a.jsx('div', {
              className: 'flex flex-wrap gap-2',
              children: Object.keys(n).map(r => {
                var l;
                return a.jsxs(
                  'label',
                  {
                    className: 'flex items-center space-x-1',
                    children: [
                      a.jsx('input', {
                        type: 'checkbox',
                        checked: ((l = e.status) == null ? void 0 : l.includes(r)) || !1,
                        onChange: i => {
                          const o = e.status || [];
                          i.target.checked
                            ? t({ ...e, status: [...o, r] })
                            : t({ ...e, status: o.filter(s => s !== r) });
                        },
                        className: 'rounded border-border-primary text-accent focus:ring-accent',
                      }),
                      a.jsxs('span', {
                        className: 'text-sm text-text-secondary',
                        children: [Fl(r), ' (', n[r], ')'],
                      }),
                    ],
                  },
                  r
                );
              }),
            }),
          ],
        }),
        a.jsxs('div', {
          children: [
            a.jsx('label', {
              className: 'block text-sm font-medium text-text-primary mb-1',
              children: 'Priority',
            }),
            a.jsx('div', {
              className: 'flex space-x-4',
              children: ['high', 'medium', 'low'].map(r => {
                var l;
                return a.jsxs(
                  'label',
                  {
                    className: 'flex items-center space-x-1',
                    children: [
                      a.jsx('input', {
                        type: 'checkbox',
                        checked: ((l = e.priority) == null ? void 0 : l.includes(r)) || !1,
                        onChange: i => {
                          const o = e.priority || [];
                          i.target.checked
                            ? t({ ...e, priority: [...o, r] })
                            : t({ ...e, priority: o.filter(s => s !== r) });
                        },
                        className: 'rounded border-border-primary text-accent focus:ring-accent',
                      }),
                      a.jsx('span', {
                        className: 'text-sm text-text-secondary capitalize',
                        children: r,
                      }),
                    ],
                  },
                  r
                );
              }),
            }),
          ],
        }),
      ],
    }),
  ud = ({ priority: e, className: t = '', variant: n = 'full' }) => {
    const r = n === 'full' ? `${e.toUpperCase()} PRIORITY` : e.charAt(0).toUpperCase(),
      l = n === 'full' ? 'px-3 py-1' : 'px-2 py-1';
    return a.jsxs('span', {
      className: `${l} rounded-full text-xs font-medium ${hm(e)} ${t}`,
      children: [a.jsx(am, { className: 'w-3 h-3 inline mr-1' }), r],
    });
  },
  zm = ({ job: e, onSelectJob: t, isSelected: n }) =>
    a.jsxs('div', {
      onClick: () => t(e),
      className: `p-4 cursor-pointer transition-colors hover:bg-bg-primary ${n ? 'bg-accent/10 border-r-4 border-accent' : ''}`,
      children: [
        a.jsxs('div', {
          className: 'flex items-start justify-between mb-2',
          children: [
            a.jsx('h3', {
              className: 'font-semibold text-text-primary text-sm',
              children: e.title,
            }),
            a.jsxs('div', {
              className: 'flex space-x-1',
              children: [
                a.jsx(ud, { priority: e.priority, variant: 'short' }),
                a.jsx('span', {
                  className: `px-2 py-1 rounded-full text-xs font-medium ${sd(e.status)}`,
                  children: Fl(e.status),
                }),
              ],
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'space-y-1 text-xs text-text-secondary',
          children: [
            a.jsxs('div', {
              className: 'flex items-center space-x-1',
              children: [
                a.jsx(as, { className: 'w-3 h-3' }),
                a.jsx('span', { children: e.company }),
              ],
            }),
            a.jsxs('div', {
              className: 'flex items-center space-x-1',
              children: [
                a.jsx(od, { className: 'w-3 h-3' }),
                a.jsx('span', { children: e.location }),
              ],
            }),
            a.jsxs('div', {
              className: 'flex items-center space-x-1',
              children: [
                a.jsx(vl, { className: 'w-3 h-3' }),
                a.jsx('span', { children: new Date(e.dateAdded).toLocaleDateString() }),
              ],
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'mt-2 flex flex-wrap gap-1',
          children: [
            e.technologies
              .slice(0, 3)
              .map((r, l) =>
                a.jsx(
                  'span',
                  { className: 'px-2 py-1 bg-accent/20 text-accent rounded text-xs', children: r },
                  l
                )
              ),
            e.technologies.length > 3 &&
              a.jsxs('span', {
                className: 'px-2 py-1 bg-bg-primary rounded text-xs text-text-secondary',
                children: ['+', e.technologies.length - 3, ' more'],
              }),
          ],
        }),
      ],
    }),
  Rm = ({ jobs: e, onSelectJob: t, selectedJobId: n }) => {
    const [r, l] = S.useState(!1),
      {
        searchTerm: i,
        setSearchTerm: o,
        filters: s,
        setFilters: u,
        sortBy: c,
        setSortBy: p,
        sortedJobs: h,
        statusCounts: y,
      } = _m(e);
    return a.jsxs('div', {
      className:
        'bg-bg-secondary rounded-lg shadow-lg border border-border-primary h-full flex flex-col',
      children: [
        a.jsx(Lm, {
          jobCount: h.length,
          totalJobs: e.length,
          searchTerm: i,
          onSearchTermChange: o,
          onToggleFilters: () => l(!r),
          sortBy: c,
          onSortByChange: p,
        }),
        r &&
          a.jsx('div', {
            className: 'p-4 border-b border-border-primary',
            children: a.jsx(Tm, { filters: s, onFiltersChange: u, statusCounts: y }),
          }),
        a.jsx('div', {
          className: 'flex-1 overflow-y-auto',
          children:
            h.length === 0
              ? a.jsxs('div', {
                  className: 'p-8 text-center text-text-secondary',
                  children: [
                    a.jsx(as, { className: 'w-12 h-12 mx-auto mb-4 text-border-primary' }),
                    a.jsx('p', { children: 'No jobs found matching your criteria.' }),
                  ],
                })
              : a.jsx('div', {
                  className: 'divide-y divide-border-primary',
                  children: h.map(g =>
                    a.jsx(zm, { job: g, onSelectJob: t, isSelected: n === g.id }, g.id)
                  ),
                }),
        }),
      ],
    });
  },
  Mm = ({ job: e }) =>
    a.jsxs('div', {
      className: 'flex justify-between items-start',
      children: [
        a.jsxs('div', {
          className: 'flex-1',
          children: [
            a.jsx('h2', {
              className: 'text-2xl font-bold text-text-primary mb-2',
              children: e.title,
            }),
            a.jsxs('div', {
              className: 'flex items-center space-x-4 text-text-secondary',
              children: [
                a.jsxs('div', {
                  className: 'flex items-center space-x-1',
                  children: [
                    a.jsx(as, { className: 'w-4 h-4' }),
                    a.jsx('span', { children: e.company }),
                  ],
                }),
                a.jsxs('div', {
                  className: 'flex items-center space-x-1',
                  children: [
                    a.jsx(od, { className: 'w-4 h-4' }),
                    a.jsx('span', { children: e.location }),
                  ],
                }),
                e.salary &&
                  a.jsxs('div', {
                    className: 'flex items-center space-x-1',
                    children: [
                      a.jsx(Zh, { className: 'w-4 h-4' }),
                      a.jsx('span', { children: e.salary }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'flex flex-col space-y-2',
          children: [
            a.jsx(ud, { priority: e.priority }),
            a.jsx('span', {
              className: `px-3 py-1 rounded-full text-xs font-medium text-center ${sd(e.status)}`,
              children: Fl(e.status),
            }),
          ],
        }),
      ],
    }),
  At = ({ title: e, children: t }) =>
    a.jsxs('div', {
      children: [
        a.jsx('h3', { className: 'text-sm font-semibold text-text-primary mb-2', children: e }),
        t,
      ],
    }),
  Om = ({ job: e }) =>
    a.jsxs('div', {
      className: 'grid grid-cols-1 md:grid-cols-3 gap-4',
      children: [
        a.jsxs('div', {
          className: 'flex items-center space-x-2 text-sm text-text-secondary',
          children: [
            a.jsx(vl, { className: 'w-4 h-4' }),
            a.jsxs('span', { children: ['Added: ', new Date(e.dateAdded).toLocaleDateString()] }),
          ],
        }),
        e.applicationDate &&
          a.jsxs('div', {
            className: 'flex items-center space-x-2 text-sm text-text-secondary',
            children: [
              a.jsx(cm, { className: 'w-4 h-4' }),
              a.jsxs('span', {
                children: ['Applied: ', new Date(e.applicationDate).toLocaleDateString()],
              }),
            ],
          }),
        e.applicationDeadline &&
          a.jsxs('div', {
            className: 'flex items-center space-x-2 text-sm text-orange-400',
            children: [
              a.jsx(rd, { className: 'w-4 h-4' }),
              a.jsxs('span', {
                children: ['Deadline: ', new Date(e.applicationDeadline).toLocaleDateString()],
              }),
            ],
          }),
      ],
    }),
  Im = ({ responses: e }) =>
    a.jsxs('div', {
      children: [
        a.jsx('h3', {
          className: 'text-sm font-semibold text-text-primary mb-3',
          children: 'Communication History',
        }),
        a.jsx('div', {
          className: 'space-y-3',
          children: e.map(t =>
            a.jsxs(
              'div',
              {
                className: 'bg-bg-primary rounded-lg p-3',
                children: [
                  a.jsxs('div', {
                    className: 'flex items-center justify-between mb-2',
                    children: [
                      a.jsx('span', {
                        className: 'text-sm font-medium text-text-primary',
                        children: t.sender,
                      }),
                      a.jsx('span', {
                        className: 'text-xs text-text-secondary',
                        children: new Date(t.date).toLocaleDateString(),
                      }),
                    ],
                  }),
                  a.jsx('p', { className: 'text-sm text-text-secondary', children: t.message }),
                ],
              },
              t.id
            )
          ),
        }),
      ],
    }),
  Dm = ({ jobId: e, notes: t, onAddNote: n }) => {
    const r = l => {
      l.preventDefault();
      const o = new FormData(l.currentTarget).get('note');
      o.trim() && (n(e, o), l.currentTarget.reset());
    };
    return a.jsxs('div', {
      children: [
        a.jsx('h3', {
          className: 'text-sm font-semibold text-text-primary mb-2',
          children: 'Notes',
        }),
        t &&
          a.jsx('div', {
            className: 'bg-yellow-900/50 border border-yellow-700 rounded-lg p-3 mb-3',
            children: a.jsx('p', { className: 'text-sm text-yellow-200', children: t }),
          }),
        a.jsxs('form', {
          onSubmit: r,
          className: 'flex space-x-2',
          children: [
            a.jsx('input', {
              type: 'text',
              name: 'note',
              placeholder: 'Add a note...',
              className:
                'flex-1 px-3 py-2 bg-bg-primary border border-border-primary text-text-primary rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
            }),
            a.jsx('button', {
              type: 'submit',
              className:
                'px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors',
              children: a.jsx(im, { className: 'w-4 h-4' }),
            }),
          ],
        }),
      ],
    });
  },
  Fm = ({ email: e, website: t }) =>
    a.jsxs('div', {
      className: 'space-y-1',
      children: [
        e &&
          a.jsxs('div', {
            className: 'flex items-center space-x-2 text-text-secondary',
            children: [
              a.jsx(id, { className: 'w-4 h-4' }),
              a.jsx('a', {
                href: `mailto:${e}`,
                className: 'text-accent hover:underline',
                children: e,
              }),
            ],
          }),
        a.jsxs('div', {
          className: 'flex items-center space-x-2 text-text-secondary',
          children: [
            a.jsx(em, { className: 'w-4 h-4' }),
            t
              ? a.jsx('a', {
                  href: t,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'text-accent hover:underline',
                  children: 'Company Website',
                })
              : a.jsx('span', {
                  className: 'text-text-secondary',
                  children: 'No web site provided',
                }),
          ],
        }),
      ],
    }),
  Um = ({ contactInfo: e }) =>
    a.jsxs('div', {
      children: [
        a.jsx('h3', {
          className: 'text-sm font-semibold text-text-primary mb-2',
          children: 'Contact Information',
        }),
        a.jsx(Fm, { email: e.email, website: e.website }),
      ],
    }),
  $m = ({ job: e, onStatusChange: t, onAddNote: n }) => {
    const r = [
      'new',
      'reviewing',
      'applied',
      'interview_scheduled',
      'interviewed',
      'awaiting_response',
      'offer_received',
      'rejected',
      'withdrawn',
    ];
    return a.jsxs('div', {
      className: 'bg-bg-secondary rounded-lg shadow-lg border border-border-primary p-6 space-y-6',
      children: [
        a.jsx(Mm, { job: e }),
        a.jsx(At, {
          title: 'Technologies',
          children: a.jsx('div', {
            className: 'flex flex-wrap gap-2',
            children: e.technologies.map((l, i) =>
              a.jsx(
                'span',
                {
                  className: 'px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium',
                  children: l,
                },
                i
              )
            ),
          }),
        }),
        a.jsx(At, {
          title: 'Description',
          children: a.jsx('p', {
            className: 'text-text-secondary leading-relaxed',
            children: e.description,
          }),
        }),
        a.jsx(At, {
          title: 'Requirements',
          children: a.jsx('ul', {
            className: 'list-disc list-inside space-y-1 text-text-secondary',
            children: e.requirements.map((l, i) => a.jsx('li', { children: l }, i)),
          }),
        }),
        e.benefits &&
          e.benefits.length > 0 &&
          a.jsx(At, {
            title: 'Benefits',
            children: a.jsx('ul', {
              className: 'list-disc list-inside space-y-1 text-text-secondary',
              children: e.benefits.map((l, i) => a.jsx('li', { children: l }, i)),
            }),
          }),
        e.contactInfo && a.jsx(Um, { contactInfo: e.contactInfo }),
        a.jsx(Om, { job: e }),
        e.comments &&
          a.jsx(At, {
            title: 'Comments',
            children: a.jsx('p', {
              className: 'text-text-secondary leading-relaxed',
              children: e.comments,
            }),
          }),
        e.responses.length > 0 && a.jsx(Im, { responses: e.responses }),
        a.jsx(Dm, { jobId: e.id, notes: e.notes, onAddNote: n }),
        a.jsx(At, {
          title: 'Update Status',
          children: a.jsx('select', {
            value: e.status,
            onChange: l => t(e.id, l.target.value),
            className:
              'w-full px-3 py-2 bg-bg-primary border border-border-primary text-text-primary rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
            children: r.map(l => a.jsx('option', { value: l, children: Fl(l) }, l)),
          }),
        }),
      ],
    });
  },
  Am = () => {
    const {
      prioritizedJobs: e,
      selectedJob: t,
      handleSelectJob: n,
      loading: r,
      error: l,
      handleStatusChange: i,
      handleAddNote: o,
    } = Ul();
    return r
      ? a.jsx(cs, { message: 'Loading...' })
      : l
        ? a.jsx(ds, {
            message: l,
            suggestion: 'Make sure the backend server is running on port 3001',
          })
        : a.jsxs('div', {
            className: 'flex',
            children: [
              a.jsx('div', {
                className: 'w-1/3 border-r border-border-primary overflow-y-auto',
                children: a.jsx(Rm, {
                  jobs: e,
                  onSelectJob: n,
                  selectedJobId: t == null ? void 0 : t.id,
                }),
              }),
              a.jsx('div', {
                className: 'flex-1 p-6 overflow-y-auto',
                children: t
                  ? a.jsx($m, { job: t, onStatusChange: i, onAddNote: o })
                  : a.jsx('div', {
                      className: 'flex items-center justify-center h-full',
                      children: a.jsxs('div', {
                        className: 'text-center',
                        children: [
                          a.jsx(nd, { className: 'w-16 h-16 mx-auto text-border-primary mb-4' }),
                          a.jsx('h2', {
                            className: 'text-xl font-semibold text-text-primary',
                            children: 'Select a Job',
                          }),
                          a.jsx('p', {
                            className: 'text-text-secondary mt-2',
                            children: 'Choose a job from the list to view its details.',
                          }),
                        ],
                      }),
                    }),
              }),
            ],
          });
  },
  Bm = e => {
    const t = () => {
        const c = [];
        return (
          e.technologies.includes('Java') &&
            (c.push('Highlight Java development experience and Spring Framework expertise'),
            c.push('Include specific Java projects with microservices architecture')),
          e.location.includes('Uruguay') &&
            (c.push('Emphasize local presence and Spanish/English fluency'),
            c.push('Mention familiarity with Uruguayan business culture')),
          e.type === 'Remote' &&
            (c.push('Highlight remote work experience and self-management skills'),
            c.push('Include home office setup and communication tools proficiency')),
          c
        );
      },
      n = () => {
        var p, h;
        const c = [];
        return (
          (p = e.contactInfo) != null &&
            p.email &&
            c.push({
              method: 'Direct Email',
              description: 'Send a personalized email with CV and cover letter',
              priority: 'high',
            }),
          (h = e.contactInfo) != null &&
            h.linkedin &&
            c.push({
              method: 'LinkedIn Message',
              description: 'Connect with hiring manager and send a brief, professional message',
              priority: 'medium',
            }),
          c.push({
            method: 'Company Website',
            description: 'Apply through their careers page if available',
            priority: 'medium',
          }),
          c
        );
      },
      r = () => {
        const c = [];
        return (
          e.technologies.includes('Java') &&
            (c.push('Share an article about Java best practices or new features'),
            c.push('Post about a recent Java project or learning experience')),
          e.company.toLowerCase().includes('startup') &&
            (c.push('Share insights about startup development challenges'),
            c.push('Post about agile development methodologies')),
          c.push(`Write about trends in ${e.technologies[0]} development`),
          c
        );
      },
      l = () => [
        'Send application confirmation email within 24 hours',
        'Follow up after 1 week if no response received',
        'Connect with company employees on LinkedIn',
        'Set calendar reminder for application deadline',
        'Research company news for conversation starters',
      ],
      i = t(),
      o = n(),
      s = r(),
      u = l();
    return { cvSuggestions: i, applicationStrategies: o, linkedinSuggestions: s, followUpTips: u };
  },
  Vm = ({ job: e }) => {
    const {
      cvSuggestions: t,
      applicationStrategies: n,
      linkedinSuggestions: r,
      followUpTips: l,
    } = Bm(e);
    return a.jsxs('div', {
      className: 'bg-bg-secondary rounded-lg shadow-lg border border-border-primary p-6 space-y-6',
      children: [
        a.jsx('h2', {
          className: 'text-xl font-bold text-text-primary mb-4',
          children: 'Application Suggestions',
        }),
        a.jsxs('div', {
          className: 'space-y-3',
          children: [
            a.jsxs('div', {
              className: 'flex items-center space-x-2',
              children: [
                a.jsx(ld, { className: 'w-5 h-5 text-accent' }),
                a.jsx('h3', {
                  className: 'text-lg font-semibold text-text-primary',
                  children: 'CV Customization',
                }),
              ],
            }),
            a.jsxs('div', {
              className: 'bg-accent/10 border border-accent/20 rounded-lg p-4',
              children: [
                a.jsx('ul', {
                  className: 'space-y-2',
                  children: t.map((i, o) =>
                    a.jsxs(
                      'li',
                      {
                        className: 'flex items-start space-x-2',
                        children: [
                          a.jsx('div', {
                            className: 'w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0',
                          }),
                          a.jsx('span', { className: 'text-sm text-text-secondary', children: i }),
                        ],
                      },
                      o
                    )
                  ),
                }),
                a.jsx('button', {
                  className:
                    'mt-3 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors text-sm',
                  children: 'Generate Custom CV',
                }),
              ],
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'space-y-3',
          children: [
            a.jsxs('div', {
              className: 'flex items-center space-x-2',
              children: [
                a.jsx(lm, { className: 'w-5 h-5 text-green-400' }),
                a.jsx('h3', {
                  className: 'text-lg font-semibold text-text-primary',
                  children: 'Application Strategy',
                }),
              ],
            }),
            a.jsx('div', {
              className: 'space-y-3',
              children: n.map((i, o) =>
                a.jsxs(
                  'div',
                  {
                    className: 'bg-green-900/20 border border-green-700/50 rounded-lg p-4',
                    children: [
                      a.jsxs('div', {
                        className: 'flex items-center justify-between mb-2',
                        children: [
                          a.jsx('h4', {
                            className: 'font-medium text-text-primary',
                            children: i.method,
                          }),
                          a.jsxs('span', {
                            className: `px-2 py-1 rounded-full text-xs font-medium ${i.priority === 'high' ? 'bg-red-900/50 text-red-300' : 'bg-yellow-900/50 text-yellow-300'}`,
                            children: [i.priority, ' priority'],
                          }),
                        ],
                      }),
                      a.jsx('p', {
                        className: 'text-sm text-text-secondary',
                        children: i.description,
                      }),
                    ],
                  },
                  o
                )
              ),
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'space-y-3',
          children: [
            a.jsxs('div', {
              className: 'flex items-center space-x-2',
              children: [
                a.jsx(nm, { className: 'w-5 h-5 text-purple-400' }),
                a.jsx('h3', {
                  className: 'text-lg font-semibold text-text-primary',
                  children: 'LinkedIn Content Ideas',
                }),
              ],
            }),
            a.jsxs('div', {
              className: 'bg-purple-900/20 border border-purple-700/50 rounded-lg p-4',
              children: [
                a.jsx('p', {
                  className: 'text-sm text-text-secondary mb-3',
                  children: 'Boost your visibility with relevant content before applying:',
                }),
                a.jsx('ul', {
                  className: 'space-y-2',
                  children: r.map((i, o) =>
                    a.jsxs(
                      'li',
                      {
                        className: 'flex items-start space-x-2',
                        children: [
                          a.jsx('div', {
                            className: 'w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0',
                          }),
                          a.jsx('span', { className: 'text-sm text-text-secondary', children: i }),
                        ],
                      },
                      o
                    )
                  ),
                }),
                a.jsxs('button', {
                  className:
                    'mt-3 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-sm',
                  children: [a.jsx(qh, { className: 'w-4 h-4 inline mr-1' }), 'Open LinkedIn'],
                }),
              ],
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'space-y-3',
          children: [
            a.jsxs('div', {
              className: 'flex items-center space-x-2',
              children: [
                a.jsx(vl, { className: 'w-5 h-5 text-orange-400' }),
                a.jsx('h3', {
                  className: 'text-lg font-semibold text-text-primary',
                  children: 'Follow-up Strategy',
                }),
              ],
            }),
            a.jsx('div', {
              className: 'bg-orange-900/20 border border-orange-700/50 rounded-lg p-4',
              children: a.jsx('ul', {
                className: 'space-y-2',
                children: l.map((i, o) =>
                  a.jsxs(
                    'li',
                    {
                      className: 'flex items-start space-x-2',
                      children: [
                        a.jsx('div', {
                          className: 'w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0',
                        }),
                        a.jsx('span', { className: 'text-sm text-text-secondary', children: i }),
                      ],
                    },
                    o
                  )
                ),
              }),
            }),
          ],
        }),
        a.jsxs('div', {
          className: 'flex space-x-3 pt-4 border-t border-border-primary',
          children: [
            a.jsxs('button', {
              className:
                'flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors',
              children: [
                a.jsx(id, { className: 'w-4 h-4' }),
                a.jsx('span', { children: 'Draft Email' }),
              ],
            }),
            a.jsxs('button', {
              className:
                'flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors',
              children: [
                a.jsx(vl, { className: 'w-4 h-4' }),
                a.jsx('span', { children: 'Set Reminders' }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  Wm = () => {
    const { selectedJob: e, loading: t, error: n } = Ul();
    return t
      ? a.jsx(cs, { message: 'Loading...' })
      : n
        ? a.jsx(ds, {
            message: n,
            suggestion: 'Make sure the backend server is running on port 3001',
          })
        : a.jsx('div', {
            className: 'flex-1 p-6 overflow-y-auto',
            children: e && a.jsx(Vm, { job: e }),
          });
  };
class Hm extends $a.Component {
  constructor(t) {
    (super(t), (this.state = { hasError: !1, error: null }));
  }
  static getDerivedStateFromError(t) {
    return { hasError: !0, error: t };
  }
  componentDidCatch(t, n) {
    console.error('ErrorBoundary caught an error', t, n);
  }
  render() {
    return this.state.hasError
      ? a.jsxs('div', {
          className: 'p-6 bg-red-50 border border-red-200 rounded-md',
          children: [
            a.jsx('h2', {
              className: 'text-red-800 font-semibold mb-2',
              children: 'Something went wrong.',
            }),
            a.jsx('p', {
              className: 'text-red-700 mb-4',
              children: 'An unexpected error occurred. Please try again later.',
            }),
            this.props.fallback,
          ],
        })
      : this.props.children;
  }
}
const Jm = [
    { id: 'dashboard', label: 'Dashboard', icon: tm, route: '/' },
    { id: 'jobs', label: 'All Jobs', icon: rm, route: '/jobs' },
    { id: 'suggestions', label: 'Suggestions', icon: ld, route: '/suggestions' },
  ],
  Qm = () => {
    const { refetchJobs: e } = Ul();
    return a.jsx(wm, {
      menuItems: Jm,
      onImportSuccess: e,
      children: a.jsxs(Th, {
        children: [
          a.jsx(On, { path: '/', element: a.jsx(Pm, {}) }),
          a.jsx(On, { path: '/jobs', element: a.jsx(Am, {}) }),
          a.jsx(On, { path: '/suggestions', element: a.jsx(Wm, {}) }),
          a.jsx(On, { path: '*', element: a.jsx(_h, { to: '/' }) }),
        ],
      }),
    });
  };
function Km() {
  return a.jsx(Uh, { children: a.jsx(vm, { children: a.jsx(Hm, { children: a.jsx(Qm, {}) }) }) });
}
Vc(document.getElementById('root')).render(a.jsx(S.StrictMode, { children: a.jsx(Km, {}) }));
