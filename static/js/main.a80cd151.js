/*! For license information please see main.a80cd151.js.LICENSE.txt */
(() => {
  var e = {
      4(e, t, n) {
        "use strict";
        var r = n(853),
          a = n(43),
          i = n(950);
        function o(e) {
          var t = "https://react.dev/errors/" + e;
          if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
              t += "&args[]=" + encodeURIComponent(arguments[n]);
          }
          return (
            "Minified React error #" +
            e +
            "; visit " +
            t +
            " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
          );
        }
        function s(e) {
          return !(
            !e ||
            (1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
          );
        }
        function l(e) {
          var t = e,
            n = e;
          if (e.alternate) for (; t.return; ) t = t.return;
          else {
            e = t;
            do {
              0 !== (4098 & (t = e).flags) && (n = t.return), (e = t.return);
            } while (e);
          }
          return 3 === t.tag ? n : null;
        }
        function u(e) {
          if (13 === e.tag) {
            var t = e.memoizedState;
            if (
              (null === t &&
                null !== (e = e.alternate) &&
                (t = e.memoizedState),
              null !== t)
            )
              return t.dehydrated;
          }
          return null;
        }
        function c(e) {
          if (31 === e.tag) {
            var t = e.memoizedState;
            if (
              (null === t &&
                null !== (e = e.alternate) &&
                (t = e.memoizedState),
              null !== t)
            )
              return t.dehydrated;
          }
          return null;
        }
        function d(e) {
          if (l(e) !== e) throw Error(o(188));
        }
        function f(e) {
          var t = e.tag;
          if (5 === t || 26 === t || 27 === t || 6 === t) return e;
          for (e = e.child; null !== e; ) {
            if (null !== (t = f(e))) return t;
            e = e.sibling;
          }
          return null;
        }
        var h = Object.assign,
          p = Symbol.for("react.element"),
          m = Symbol.for("react.transitional.element"),
          g = Symbol.for("react.portal"),
          y = Symbol.for("react.fragment"),
          v = Symbol.for("react.strict_mode"),
          b = Symbol.for("react.profiler"),
          w = Symbol.for("react.consumer"),
          x = Symbol.for("react.context"),
          k = Symbol.for("react.forward_ref"),
          S = Symbol.for("react.suspense"),
          E = Symbol.for("react.suspense_list"),
          T = Symbol.for("react.memo"),
          P = Symbol.for("react.lazy");
        Symbol.for("react.scope");
        var C = Symbol.for("react.activity");
        Symbol.for("react.legacy_hidden"), Symbol.for("react.tracing_marker");
        var A = Symbol.for("react.memo_cache_sentinel");
        Symbol.for("react.view_transition");
        var N = Symbol.iterator;
        function M(e) {
          return null === e || "object" !== typeof e
            ? null
            : "function" === typeof (e = (N && e[N]) || e["@@iterator"])
            ? e
            : null;
        }
        var L = Symbol.for("react.client.reference");
        function D(e) {
          if (null == e) return null;
          if ("function" === typeof e)
            return e.$$typeof === L ? null : e.displayName || e.name || null;
          if ("string" === typeof e) return e;
          switch (e) {
            case y:
              return "Fragment";
            case b:
              return "Profiler";
            case v:
              return "StrictMode";
            case S:
              return "Suspense";
            case E:
              return "SuspenseList";
            case C:
              return "Activity";
          }
          if ("object" === typeof e)
            switch (e.$$typeof) {
              case g:
                return "Portal";
              case x:
                return e.displayName || "Context";
              case w:
                return (e._context.displayName || "Context") + ".Consumer";
              case k:
                var t = e.render;
                return (
                  (e = e.displayName) ||
                    (e =
                      "" !== (e = t.displayName || t.name || "")
                        ? "ForwardRef(" + e + ")"
                        : "ForwardRef"),
                  e
                );
              case T:
                return null !== (t = e.displayName || null)
                  ? t
                  : D(e.type) || "Memo";
              case P:
                (t = e._payload), (e = e._init);
                try {
                  return D(e(t));
                } catch (n) {}
            }
          return null;
        }
        var R = Array.isArray,
          z = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
          j = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
          _ = { pending: !1, data: null, method: null, action: null },
          F = [],
          O = -1;
        function V(e) {
          return { current: e };
        }
        function B(e) {
          0 > O || ((e.current = F[O]), (F[O] = null), O--);
        }
        function I(e, t) {
          O++, (F[O] = e.current), (e.current = t);
        }
        var U,
          $,
          H = V(null),
          W = V(null),
          q = V(null),
          Y = V(null);
        function X(e, t) {
          switch ((I(q, t), I(W, e), I(H, null), t.nodeType)) {
            case 9:
            case 11:
              e = (e = t.documentElement) && (e = e.namespaceURI) ? yd(e) : 0;
              break;
            default:
              if (((e = t.tagName), (t = t.namespaceURI)))
                e = vd((t = yd(t)), e);
              else
                switch (e) {
                  case "svg":
                    e = 1;
                    break;
                  case "math":
                    e = 2;
                    break;
                  default:
                    e = 0;
                }
          }
          B(H), I(H, e);
        }
        function K() {
          B(H), B(W), B(q);
        }
        function Q(e) {
          null !== e.memoizedState && I(Y, e);
          var t = H.current,
            n = vd(t, e.type);
          t !== n && (I(W, e), I(H, n));
        }
        function G(e) {
          W.current === e && (B(H), B(W)),
            Y.current === e && (B(Y), (df._currentValue = _));
        }
        function Z(e) {
          if (void 0 === U)
            try {
              throw Error();
            } catch (n) {
              var t = n.stack.trim().match(/\n( *(at )?)/);
              (U = (t && t[1]) || ""),
                ($ =
                  -1 < n.stack.indexOf("\n    at")
                    ? " (<anonymous>)"
                    : -1 < n.stack.indexOf("@")
                    ? "@unknown:0:0"
                    : "");
            }
          return "\n" + U + e + $;
        }
        var J = !1;
        function ee(e, t) {
          if (!e || J) return "";
          J = !0;
          var n = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          try {
            var r = {
              DetermineComponentFrameRoot: function () {
                try {
                  if (t) {
                    var n = function () {
                      throw Error();
                    };
                    if (
                      (Object.defineProperty(n.prototype, "props", {
                        set: function () {
                          throw Error();
                        },
                      }),
                      "object" === typeof Reflect && Reflect.construct)
                    ) {
                      try {
                        Reflect.construct(n, []);
                      } catch (a) {
                        var r = a;
                      }
                      Reflect.construct(e, [], n);
                    } else {
                      try {
                        n.call();
                      } catch (i) {
                        r = i;
                      }
                      e.call(n.prototype);
                    }
                  } else {
                    try {
                      throw Error();
                    } catch (o) {
                      r = o;
                    }
                    (n = e()) &&
                      "function" === typeof n.catch &&
                      n.catch(function () {});
                  }
                } catch (s) {
                  if (s && r && "string" === typeof s.stack)
                    return [s.stack, r.stack];
                }
                return [null, null];
              },
            };
            r.DetermineComponentFrameRoot.displayName =
              "DetermineComponentFrameRoot";
            var a = Object.getOwnPropertyDescriptor(
              r.DetermineComponentFrameRoot,
              "name"
            );
            a &&
              a.configurable &&
              Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot",
              });
            var i = r.DetermineComponentFrameRoot(),
              o = i[0],
              s = i[1];
            if (o && s) {
              var l = o.split("\n"),
                u = s.split("\n");
              for (
                a = r = 0;
                r < l.length && !l[r].includes("DetermineComponentFrameRoot");

              )
                r++;
              for (
                ;
                a < u.length && !u[a].includes("DetermineComponentFrameRoot");

              )
                a++;
              if (r === l.length || a === u.length)
                for (
                  r = l.length - 1, a = u.length - 1;
                  1 <= r && 0 <= a && l[r] !== u[a];

                )
                  a--;
              for (; 1 <= r && 0 <= a; r--, a--)
                if (l[r] !== u[a]) {
                  if (1 !== r || 1 !== a)
                    do {
                      if ((r--, 0 > --a || l[r] !== u[a])) {
                        var c = "\n" + l[r].replace(" at new ", " at ");
                        return (
                          e.displayName &&
                            c.includes("<anonymous>") &&
                            (c = c.replace("<anonymous>", e.displayName)),
                          c
                        );
                      }
                    } while (1 <= r && 0 <= a);
                  break;
                }
            }
          } finally {
            (J = !1), (Error.prepareStackTrace = n);
          }
          return (n = e ? e.displayName || e.name : "") ? Z(n) : "";
        }
        function te(e, t) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              return Z(e.type);
            case 16:
              return Z("Lazy");
            case 13:
              return e.child !== t && null !== t
                ? Z("Suspense Fallback")
                : Z("Suspense");
            case 19:
              return Z("SuspenseList");
            case 0:
            case 15:
              return ee(e.type, !1);
            case 11:
              return ee(e.type.render, !1);
            case 1:
              return ee(e.type, !0);
            case 31:
              return Z("Activity");
            default:
              return "";
          }
        }
        function ne(e) {
          try {
            var t = "",
              n = null;
            do {
              (t += te(e, n)), (n = e), (e = e.return);
            } while (e);
            return t;
          } catch (r) {
            return "\nError generating stack: " + r.message + "\n" + r.stack;
          }
        }
        var re = Object.prototype.hasOwnProperty,
          ae = r.unstable_scheduleCallback,
          ie = r.unstable_cancelCallback,
          oe = r.unstable_shouldYield,
          se = r.unstable_requestPaint,
          le = r.unstable_now,
          ue = r.unstable_getCurrentPriorityLevel,
          ce = r.unstable_ImmediatePriority,
          de = r.unstable_UserBlockingPriority,
          fe = r.unstable_NormalPriority,
          he = r.unstable_LowPriority,
          pe = r.unstable_IdlePriority,
          me = r.log,
          ge = r.unstable_setDisableYieldValue,
          ye = null,
          ve = null;
        function be(e) {
          if (
            ("function" === typeof me && ge(e),
            ve && "function" === typeof ve.setStrictMode)
          )
            try {
              ve.setStrictMode(ye, e);
            } catch (t) {}
        }
        var we = Math.clz32
            ? Math.clz32
            : function (e) {
                return 0 === (e >>>= 0) ? 32 : (31 - ((xe(e) / ke) | 0)) | 0;
              },
          xe = Math.log,
          ke = Math.LN2;
        var Se = 256,
          Ee = 262144,
          Te = 4194304;
        function Pe(e) {
          var t = 42 & e;
          if (0 !== t) return t;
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
              return 261888 & e;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
              return 3932160 & e;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
              return 62914560 & e;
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
              return e;
          }
        }
        function Ce(e, t, n) {
          var r = e.pendingLanes;
          if (0 === r) return 0;
          var a = 0,
            i = e.suspendedLanes,
            o = e.pingedLanes;
          e = e.warmLanes;
          var s = 134217727 & r;
          return (
            0 !== s
              ? 0 !== (r = s & ~i)
                ? (a = Pe(r))
                : 0 !== (o &= s)
                ? (a = Pe(o))
                : n || (0 !== (n = s & ~e) && (a = Pe(n)))
              : 0 !== (s = r & ~i)
              ? (a = Pe(s))
              : 0 !== o
              ? (a = Pe(o))
              : n || (0 !== (n = r & ~e) && (a = Pe(n))),
            0 === a
              ? 0
              : 0 !== t &&
                t !== a &&
                0 === (t & i) &&
                ((i = a & -a) >= (n = t & -t) ||
                  (32 === i && 0 !== (4194048 & n)))
              ? t
              : a
          );
        }
        function Ae(e, t) {
          return (
            0 === (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t)
          );
        }
        function Ne(e, t) {
          switch (e) {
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
            default:
              return -1;
          }
        }
        function Me() {
          var e = Te;
          return 0 === (62914560 & (Te <<= 1)) && (Te = 4194304), e;
        }
        function Le(e) {
          for (var t = [], n = 0; 31 > n; n++) t.push(e);
          return t;
        }
        function De(e, t) {
          (e.pendingLanes |= t),
            268435456 !== t &&
              ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
        }
        function Re(e, t, n) {
          (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
          var r = 31 - we(t);
          (e.entangledLanes |= t),
            (e.entanglements[r] =
              1073741824 | e.entanglements[r] | (261930 & n));
        }
        function ze(e, t) {
          var n = (e.entangledLanes |= t);
          for (e = e.entanglements; n; ) {
            var r = 31 - we(n),
              a = 1 << r;
            (a & t) | (e[r] & t) && (e[r] |= t), (n &= ~a);
          }
        }
        function je(e, t) {
          var n = t & -t;
          return 0 !==
            ((n = 0 !== (42 & n) ? 1 : _e(n)) & (e.suspendedLanes | t))
            ? 0
            : n;
        }
        function _e(e) {
          switch (e) {
            case 2:
              e = 1;
              break;
            case 8:
              e = 4;
              break;
            case 32:
              e = 16;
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
              e = 128;
              break;
            case 268435456:
              e = 134217728;
              break;
            default:
              e = 0;
          }
          return e;
        }
        function Fe(e) {
          return 2 < (e &= -e)
            ? 8 < e
              ? 0 !== (134217727 & e)
                ? 32
                : 268435456
              : 8
            : 2;
        }
        function Oe() {
          var e = j.p;
          return 0 !== e ? e : void 0 === (e = window.event) ? 32 : Cf(e.type);
        }
        function Ve(e, t) {
          var n = j.p;
          try {
            return (j.p = e), t();
          } finally {
            j.p = n;
          }
        }
        var Be = Math.random().toString(36).slice(2),
          Ie = "__reactFiber$" + Be,
          Ue = "__reactProps$" + Be,
          $e = "__reactContainer$" + Be,
          He = "__reactEvents$" + Be,
          We = "__reactListeners$" + Be,
          qe = "__reactHandles$" + Be,
          Ye = "__reactResources$" + Be,
          Xe = "__reactMarker$" + Be;
        function Ke(e) {
          delete e[Ie], delete e[Ue], delete e[He], delete e[We], delete e[qe];
        }
        function Qe(e) {
          var t = e[Ie];
          if (t) return t;
          for (var n = e.parentNode; n; ) {
            if ((t = n[$e] || n[Ie])) {
              if (
                ((n = t.alternate),
                null !== t.child || (null !== n && null !== n.child))
              )
                for (e = _d(e); null !== e; ) {
                  if ((n = e[Ie])) return n;
                  e = _d(e);
                }
              return t;
            }
            n = (e = n).parentNode;
          }
          return null;
        }
        function Ge(e) {
          if ((e = e[Ie] || e[$e])) {
            var t = e.tag;
            if (
              5 === t ||
              6 === t ||
              13 === t ||
              31 === t ||
              26 === t ||
              27 === t ||
              3 === t
            )
              return e;
          }
          return null;
        }
        function Ze(e) {
          var t = e.tag;
          if (5 === t || 26 === t || 27 === t || 6 === t) return e.stateNode;
          throw Error(o(33));
        }
        function Je(e) {
          var t = e[Ye];
          return (
            t ||
              (t = e[Ye] =
                { hoistableStyles: new Map(), hoistableScripts: new Map() }),
            t
          );
        }
        function et(e) {
          e[Xe] = !0;
        }
        var tt = new Set(),
          nt = {};
        function rt(e, t) {
          at(e, t), at(e + "Capture", t);
        }
        function at(e, t) {
          for (nt[e] = t, e = 0; e < t.length; e++) tt.add(t[e]);
        }
        var it = RegExp(
            "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
          ),
          ot = {},
          st = {};
        function lt(e, t, n) {
          if (
            ((a = t),
            re.call(st, a) ||
              (!re.call(ot, a) &&
                (it.test(a) ? (st[a] = !0) : ((ot[a] = !0), 0))))
          )
            if (null === n) e.removeAttribute(t);
            else {
              switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                  return void e.removeAttribute(t);
                case "boolean":
                  var r = t.toLowerCase().slice(0, 5);
                  if ("data-" !== r && "aria-" !== r)
                    return void e.removeAttribute(t);
              }
              e.setAttribute(t, "" + n);
            }
          var a;
        }
        function ut(e, t, n) {
          if (null === n) e.removeAttribute(t);
          else {
            switch (typeof n) {
              case "undefined":
              case "function":
              case "symbol":
              case "boolean":
                return void e.removeAttribute(t);
            }
            e.setAttribute(t, "" + n);
          }
        }
        function ct(e, t, n, r) {
          if (null === r) e.removeAttribute(n);
          else {
            switch (typeof r) {
              case "undefined":
              case "function":
              case "symbol":
              case "boolean":
                return void e.removeAttribute(n);
            }
            e.setAttributeNS(t, n, "" + r);
          }
        }
        function dt(e) {
          switch (typeof e) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
            case "object":
              return e;
            default:
              return "";
          }
        }
        function ft(e) {
          var t = e.type;
          return (
            (e = e.nodeName) &&
            "input" === e.toLowerCase() &&
            ("checkbox" === t || "radio" === t)
          );
        }
        function ht(e) {
          if (!e._valueTracker) {
            var t = ft(e) ? "checked" : "value";
            e._valueTracker = (function (e, t, n) {
              var r = Object.getOwnPropertyDescriptor(
                e.constructor.prototype,
                t
              );
              if (
                !e.hasOwnProperty(t) &&
                "undefined" !== typeof r &&
                "function" === typeof r.get &&
                "function" === typeof r.set
              ) {
                var a = r.get,
                  i = r.set;
                return (
                  Object.defineProperty(e, t, {
                    configurable: !0,
                    get: function () {
                      return a.call(this);
                    },
                    set: function (e) {
                      (n = "" + e), i.call(this, e);
                    },
                  }),
                  Object.defineProperty(e, t, { enumerable: r.enumerable }),
                  {
                    getValue: function () {
                      return n;
                    },
                    setValue: function (e) {
                      n = "" + e;
                    },
                    stopTracking: function () {
                      (e._valueTracker = null), delete e[t];
                    },
                  }
                );
              }
            })(e, t, "" + e[t]);
          }
        }
        function pt(e) {
          if (!e) return !1;
          var t = e._valueTracker;
          if (!t) return !0;
          var n = t.getValue(),
            r = "";
          return (
            e && (r = ft(e) ? (e.checked ? "true" : "false") : e.value),
            (e = r) !== n && (t.setValue(e), !0)
          );
        }
        function mt(e) {
          if (
            "undefined" ===
            typeof (e =
              e || ("undefined" !== typeof document ? document : void 0))
          )
            return null;
          try {
            return e.activeElement || e.body;
          } catch (t) {
            return e.body;
          }
        }
        var gt = /[\n"\\]/g;
        function yt(e) {
          return e.replace(gt, function (e) {
            return "\\" + e.charCodeAt(0).toString(16) + " ";
          });
        }
        function vt(e, t, n, r, a, i, o, s) {
          (e.name = ""),
            null != o &&
            "function" !== typeof o &&
            "symbol" !== typeof o &&
            "boolean" !== typeof o
              ? (e.type = o)
              : e.removeAttribute("type"),
            null != t
              ? "number" === o
                ? ((0 === t && "" === e.value) || e.value != t) &&
                  (e.value = "" + dt(t))
                : e.value !== "" + dt(t) && (e.value = "" + dt(t))
              : ("submit" !== o && "reset" !== o) || e.removeAttribute("value"),
            null != t
              ? wt(e, o, dt(t))
              : null != n
              ? wt(e, o, dt(n))
              : null != r && e.removeAttribute("value"),
            null == a && null != i && (e.defaultChecked = !!i),
            null != a &&
              (e.checked =
                a && "function" !== typeof a && "symbol" !== typeof a),
            null != s &&
            "function" !== typeof s &&
            "symbol" !== typeof s &&
            "boolean" !== typeof s
              ? (e.name = "" + dt(s))
              : e.removeAttribute("name");
        }
        function bt(e, t, n, r, a, i, o, s) {
          if (
            (null != i &&
              "function" !== typeof i &&
              "symbol" !== typeof i &&
              "boolean" !== typeof i &&
              (e.type = i),
            null != t || null != n)
          ) {
            if (
              !(
                ("submit" !== i && "reset" !== i) ||
                (void 0 !== t && null !== t)
              )
            )
              return void ht(e);
            (n = null != n ? "" + dt(n) : ""),
              (t = null != t ? "" + dt(t) : n),
              s || t === e.value || (e.value = t),
              (e.defaultValue = t);
          }
          (r =
            "function" !== typeof (r = null != r ? r : a) &&
            "symbol" !== typeof r &&
            !!r),
            (e.checked = s ? e.checked : !!r),
            (e.defaultChecked = !!r),
            null != o &&
              "function" !== typeof o &&
              "symbol" !== typeof o &&
              "boolean" !== typeof o &&
              (e.name = o),
            ht(e);
        }
        function wt(e, t, n) {
          ("number" === t && mt(e.ownerDocument) === e) ||
            e.defaultValue === "" + n ||
            (e.defaultValue = "" + n);
        }
        function xt(e, t, n, r) {
          if (((e = e.options), t)) {
            t = {};
            for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
            for (n = 0; n < e.length; n++)
              (a = t.hasOwnProperty("$" + e[n].value)),
                e[n].selected !== a && (e[n].selected = a),
                a && r && (e[n].defaultSelected = !0);
          } else {
            for (n = "" + dt(n), t = null, a = 0; a < e.length; a++) {
              if (e[a].value === n)
                return (
                  (e[a].selected = !0), void (r && (e[a].defaultSelected = !0))
                );
              null !== t || e[a].disabled || (t = e[a]);
            }
            null !== t && (t.selected = !0);
          }
        }
        function kt(e, t, n) {
          null == t ||
          ((t = "" + dt(t)) !== e.value && (e.value = t), null != n)
            ? (e.defaultValue = null != n ? "" + dt(n) : "")
            : e.defaultValue !== t && (e.defaultValue = t);
        }
        function St(e, t, n, r) {
          if (null == t) {
            if (null != r) {
              if (null != n) throw Error(o(92));
              if (R(r)) {
                if (1 < r.length) throw Error(o(93));
                r = r[0];
              }
              n = r;
            }
            null == n && (n = ""), (t = n);
          }
          (n = dt(t)),
            (e.defaultValue = n),
            (r = e.textContent) === n &&
              "" !== r &&
              null !== r &&
              (e.value = r),
            ht(e);
        }
        function Et(e, t) {
          if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && 3 === n.nodeType)
              return void (n.nodeValue = t);
          }
          e.textContent = t;
        }
        var Tt = new Set(
          "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
            " "
          )
        );
        function Pt(e, t, n) {
          var r = 0 === t.indexOf("--");
          null == n || "boolean" === typeof n || "" === n
            ? r
              ? e.setProperty(t, "")
              : "float" === t
              ? (e.cssFloat = "")
              : (e[t] = "")
            : r
            ? e.setProperty(t, n)
            : "number" !== typeof n || 0 === n || Tt.has(t)
            ? "float" === t
              ? (e.cssFloat = n)
              : (e[t] = ("" + n).trim())
            : (e[t] = n + "px");
        }
        function Ct(e, t, n) {
          if (null != t && "object" !== typeof t) throw Error(o(62));
          if (((e = e.style), null != n)) {
            for (var r in n)
              !n.hasOwnProperty(r) ||
                (null != t && t.hasOwnProperty(r)) ||
                (0 === r.indexOf("--")
                  ? e.setProperty(r, "")
                  : "float" === r
                  ? (e.cssFloat = "")
                  : (e[r] = ""));
            for (var a in t)
              (r = t[a]), t.hasOwnProperty(a) && n[a] !== r && Pt(e, a, r);
          } else for (var i in t) t.hasOwnProperty(i) && Pt(e, i, t[i]);
        }
        function At(e) {
          if (-1 === e.indexOf("-")) return !1;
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
              return !0;
          }
        }
        var Nt = new Map([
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
          Mt =
            /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
        function Lt(e) {
          return Mt.test("" + e)
            ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
            : e;
        }
        function Dt() {}
        var Rt = null;
        function zt(e) {
          return (
            (e = e.target || e.srcElement || window).correspondingUseElement &&
              (e = e.correspondingUseElement),
            3 === e.nodeType ? e.parentNode : e
          );
        }
        var jt = null,
          _t = null;
        function Ft(e) {
          var t = Ge(e);
          if (t && (e = t.stateNode)) {
            var n = e[Ue] || null;
            e: switch (((e = t.stateNode), t.type)) {
              case "input":
                if (
                  (vt(
                    e,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name
                  ),
                  (t = n.name),
                  "radio" === n.type && null != t)
                ) {
                  for (n = e; n.parentNode; ) n = n.parentNode;
                  for (
                    n = n.querySelectorAll(
                      'input[name="' + yt("" + t) + '"][type="radio"]'
                    ),
                      t = 0;
                    t < n.length;
                    t++
                  ) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                      var a = r[Ue] || null;
                      if (!a) throw Error(o(90));
                      vt(
                        r,
                        a.value,
                        a.defaultValue,
                        a.defaultValue,
                        a.checked,
                        a.defaultChecked,
                        a.type,
                        a.name
                      );
                    }
                  }
                  for (t = 0; t < n.length; t++)
                    (r = n[t]).form === e.form && pt(r);
                }
                break e;
              case "textarea":
                kt(e, n.value, n.defaultValue);
                break e;
              case "select":
                null != (t = n.value) && xt(e, !!n.multiple, t, !1);
            }
          }
        }
        var Ot = !1;
        function Vt(e, t, n) {
          if (Ot) return e(t, n);
          Ot = !0;
          try {
            return e(t);
          } finally {
            if (
              ((Ot = !1),
              (null !== jt || null !== _t) &&
                (Ju(), jt && ((t = jt), (e = _t), (_t = jt = null), Ft(t), e)))
            )
              for (t = 0; t < e.length; t++) Ft(e[t]);
          }
        }
        function Bt(e, t) {
          var n = e.stateNode;
          if (null === n) return null;
          var r = n[Ue] || null;
          if (null === r) return null;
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
              (r = !r.disabled) ||
                (r = !(
                  "button" === (e = e.type) ||
                  "input" === e ||
                  "select" === e ||
                  "textarea" === e
                )),
                (e = !r);
              break e;
            default:
              e = !1;
          }
          if (e) return null;
          if (n && "function" !== typeof n) throw Error(o(231, t, typeof n));
          return n;
        }
        var It = !(
            "undefined" === typeof window ||
            "undefined" === typeof window.document ||
            "undefined" === typeof window.document.createElement
          ),
          Ut = !1;
        if (It)
          try {
            var $t = {};
            Object.defineProperty($t, "passive", {
              get: function () {
                Ut = !0;
              },
            }),
              window.addEventListener("test", $t, $t),
              window.removeEventListener("test", $t, $t);
          } catch (Zf) {
            Ut = !1;
          }
        var Ht = null,
          Wt = null,
          qt = null;
        function Yt() {
          if (qt) return qt;
          var e,
            t,
            n = Wt,
            r = n.length,
            a = "value" in Ht ? Ht.value : Ht.textContent,
            i = a.length;
          for (e = 0; e < r && n[e] === a[e]; e++);
          var o = r - e;
          for (t = 1; t <= o && n[r - t] === a[i - t]; t++);
          return (qt = a.slice(e, 1 < t ? 1 - t : void 0));
        }
        function Xt(e) {
          var t = e.keyCode;
          return (
            "charCode" in e
              ? 0 === (e = e.charCode) && 13 === t && (e = 13)
              : (e = t),
            10 === e && (e = 13),
            32 <= e || 13 === e ? e : 0
          );
        }
        function Kt() {
          return !0;
        }
        function Qt() {
          return !1;
        }
        function Gt(e) {
          function t(t, n, r, a, i) {
            for (var o in ((this._reactName = t),
            (this._targetInst = r),
            (this.type = n),
            (this.nativeEvent = a),
            (this.target = i),
            (this.currentTarget = null),
            e))
              e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(a) : a[o]));
            return (
              (this.isDefaultPrevented = (
                null != a.defaultPrevented
                  ? a.defaultPrevented
                  : !1 === a.returnValue
              )
                ? Kt
                : Qt),
              (this.isPropagationStopped = Qt),
              this
            );
          }
          return (
            h(t.prototype, {
              preventDefault: function () {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e &&
                  (e.preventDefault
                    ? e.preventDefault()
                    : "unknown" !== typeof e.returnValue &&
                      (e.returnValue = !1),
                  (this.isDefaultPrevented = Kt));
              },
              stopPropagation: function () {
                var e = this.nativeEvent;
                e &&
                  (e.stopPropagation
                    ? e.stopPropagation()
                    : "unknown" !== typeof e.cancelBubble &&
                      (e.cancelBubble = !0),
                  (this.isPropagationStopped = Kt));
              },
              persist: function () {},
              isPersistent: Kt,
            }),
            t
          );
        }
        var Zt,
          Jt,
          en,
          tn = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function (e) {
              return e.timeStamp || Date.now();
            },
            defaultPrevented: 0,
            isTrusted: 0,
          },
          nn = Gt(tn),
          rn = h({}, tn, { view: 0, detail: 0 }),
          an = Gt(rn),
          on = h({}, rn, {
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
            getModifierState: yn,
            button: 0,
            buttons: 0,
            relatedTarget: function (e) {
              return void 0 === e.relatedTarget
                ? e.fromElement === e.srcElement
                  ? e.toElement
                  : e.fromElement
                : e.relatedTarget;
            },
            movementX: function (e) {
              return "movementX" in e
                ? e.movementX
                : (e !== en &&
                    (en && "mousemove" === e.type
                      ? ((Zt = e.screenX - en.screenX),
                        (Jt = e.screenY - en.screenY))
                      : (Jt = Zt = 0),
                    (en = e)),
                  Zt);
            },
            movementY: function (e) {
              return "movementY" in e ? e.movementY : Jt;
            },
          }),
          sn = Gt(on),
          ln = Gt(h({}, on, { dataTransfer: 0 })),
          un = Gt(h({}, rn, { relatedTarget: 0 })),
          cn = Gt(
            h({}, tn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })
          ),
          dn = Gt(
            h({}, tn, {
              clipboardData: function (e) {
                return "clipboardData" in e
                  ? e.clipboardData
                  : window.clipboardData;
              },
            })
          ),
          fn = Gt(h({}, tn, { data: 0 })),
          hn = {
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
          pn = {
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
          mn = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey",
          };
        function gn(e) {
          var t = this.nativeEvent;
          return t.getModifierState
            ? t.getModifierState(e)
            : !!(e = mn[e]) && !!t[e];
        }
        function yn() {
          return gn;
        }
        var vn = Gt(
            h({}, rn, {
              key: function (e) {
                if (e.key) {
                  var t = hn[e.key] || e.key;
                  if ("Unidentified" !== t) return t;
                }
                return "keypress" === e.type
                  ? 13 === (e = Xt(e))
                    ? "Enter"
                    : String.fromCharCode(e)
                  : "keydown" === e.type || "keyup" === e.type
                  ? pn[e.keyCode] || "Unidentified"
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
              getModifierState: yn,
              charCode: function (e) {
                return "keypress" === e.type ? Xt(e) : 0;
              },
              keyCode: function (e) {
                return "keydown" === e.type || "keyup" === e.type
                  ? e.keyCode
                  : 0;
              },
              which: function (e) {
                return "keypress" === e.type
                  ? Xt(e)
                  : "keydown" === e.type || "keyup" === e.type
                  ? e.keyCode
                  : 0;
              },
            })
          ),
          bn = Gt(
            h({}, on, {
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
            })
          ),
          wn = Gt(
            h({}, rn, {
              touches: 0,
              targetTouches: 0,
              changedTouches: 0,
              altKey: 0,
              metaKey: 0,
              ctrlKey: 0,
              shiftKey: 0,
              getModifierState: yn,
            })
          ),
          xn = Gt(
            h({}, tn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })
          ),
          kn = Gt(
            h({}, on, {
              deltaX: function (e) {
                return "deltaX" in e
                  ? e.deltaX
                  : "wheelDeltaX" in e
                  ? -e.wheelDeltaX
                  : 0;
              },
              deltaY: function (e) {
                return "deltaY" in e
                  ? e.deltaY
                  : "wheelDeltaY" in e
                  ? -e.wheelDeltaY
                  : "wheelDelta" in e
                  ? -e.wheelDelta
                  : 0;
              },
              deltaZ: 0,
              deltaMode: 0,
            })
          ),
          Sn = Gt(h({}, tn, { newState: 0, oldState: 0 })),
          En = [9, 13, 27, 32],
          Tn = It && "CompositionEvent" in window,
          Pn = null;
        It && "documentMode" in document && (Pn = document.documentMode);
        var Cn = It && "TextEvent" in window && !Pn,
          An = It && (!Tn || (Pn && 8 < Pn && 11 >= Pn)),
          Nn = String.fromCharCode(32),
          Mn = !1;
        function Ln(e, t) {
          switch (e) {
            case "keyup":
              return -1 !== En.indexOf(t.keyCode);
            case "keydown":
              return 229 !== t.keyCode;
            case "keypress":
            case "mousedown":
            case "focusout":
              return !0;
            default:
              return !1;
          }
        }
        function Dn(e) {
          return "object" === typeof (e = e.detail) && "data" in e
            ? e.data
            : null;
        }
        var Rn = !1;
        var zn = {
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
        function jn(e) {
          var t = e && e.nodeName && e.nodeName.toLowerCase();
          return "input" === t ? !!zn[e.type] : "textarea" === t;
        }
        function _n(e, t, n, r) {
          jt ? (_t ? _t.push(r) : (_t = [r])) : (jt = r),
            0 < (t = rd(t, "onChange")).length &&
              ((n = new nn("onChange", "change", null, n, r)),
              e.push({ event: n, listeners: t }));
        }
        var Fn = null,
          On = null;
        function Vn(e) {
          Kc(e, 0);
        }
        function Bn(e) {
          if (pt(Ze(e))) return e;
        }
        function In(e, t) {
          if ("change" === e) return t;
        }
        var Un = !1;
        if (It) {
          var $n;
          if (It) {
            var Hn = "oninput" in document;
            if (!Hn) {
              var Wn = document.createElement("div");
              Wn.setAttribute("oninput", "return;"),
                (Hn = "function" === typeof Wn.oninput);
            }
            $n = Hn;
          } else $n = !1;
          Un = $n && (!document.documentMode || 9 < document.documentMode);
        }
        function qn() {
          Fn && (Fn.detachEvent("onpropertychange", Yn), (On = Fn = null));
        }
        function Yn(e) {
          if ("value" === e.propertyName && Bn(On)) {
            var t = [];
            _n(t, On, e, zt(e)), Vt(Vn, t);
          }
        }
        function Xn(e, t, n) {
          "focusin" === e
            ? (qn(), (On = n), (Fn = t).attachEvent("onpropertychange", Yn))
            : "focusout" === e && qn();
        }
        function Kn(e) {
          if ("selectionchange" === e || "keyup" === e || "keydown" === e)
            return Bn(On);
        }
        function Qn(e, t) {
          if ("click" === e) return Bn(t);
        }
        function Gn(e, t) {
          if ("input" === e || "change" === e) return Bn(t);
        }
        var Zn =
          "function" === typeof Object.is
            ? Object.is
            : function (e, t) {
                return (
                  (e === t && (0 !== e || 1 / e === 1 / t)) ||
                  (e !== e && t !== t)
                );
              };
        function Jn(e, t) {
          if (Zn(e, t)) return !0;
          if (
            "object" !== typeof e ||
            null === e ||
            "object" !== typeof t ||
            null === t
          )
            return !1;
          var n = Object.keys(e),
            r = Object.keys(t);
          if (n.length !== r.length) return !1;
          for (r = 0; r < n.length; r++) {
            var a = n[r];
            if (!re.call(t, a) || !Zn(e[a], t[a])) return !1;
          }
          return !0;
        }
        function er(e) {
          for (; e && e.firstChild; ) e = e.firstChild;
          return e;
        }
        function tr(e, t) {
          var n,
            r = er(e);
          for (e = 0; r; ) {
            if (3 === r.nodeType) {
              if (((n = e + r.textContent.length), e <= t && n >= t))
                return { node: r, offset: t - e };
              e = n;
            }
            e: {
              for (; r; ) {
                if (r.nextSibling) {
                  r = r.nextSibling;
                  break e;
                }
                r = r.parentNode;
              }
              r = void 0;
            }
            r = er(r);
          }
        }
        function nr(e, t) {
          return (
            !(!e || !t) &&
            (e === t ||
              ((!e || 3 !== e.nodeType) &&
                (t && 3 === t.nodeType
                  ? nr(e, t.parentNode)
                  : "contains" in e
                  ? e.contains(t)
                  : !!e.compareDocumentPosition &&
                    !!(16 & e.compareDocumentPosition(t)))))
          );
        }
        function rr(e) {
          for (
            var t = mt(
              (e =
                null != e &&
                null != e.ownerDocument &&
                null != e.ownerDocument.defaultView
                  ? e.ownerDocument.defaultView
                  : window).document
            );
            t instanceof e.HTMLIFrameElement;

          ) {
            try {
              var n = "string" === typeof t.contentWindow.location.href;
            } catch (r) {
              n = !1;
            }
            if (!n) break;
            t = mt((e = t.contentWindow).document);
          }
          return t;
        }
        function ar(e) {
          var t = e && e.nodeName && e.nodeName.toLowerCase();
          return (
            t &&
            (("input" === t &&
              ("text" === e.type ||
                "search" === e.type ||
                "tel" === e.type ||
                "url" === e.type ||
                "password" === e.type)) ||
              "textarea" === t ||
              "true" === e.contentEditable)
          );
        }
        var ir =
            It && "documentMode" in document && 11 >= document.documentMode,
          or = null,
          sr = null,
          lr = null,
          ur = !1;
        function cr(e, t, n) {
          var r =
            n.window === n
              ? n.document
              : 9 === n.nodeType
              ? n
              : n.ownerDocument;
          ur ||
            null == or ||
            or !== mt(r) ||
            ("selectionStart" in (r = or) && ar(r)
              ? (r = { start: r.selectionStart, end: r.selectionEnd })
              : (r = {
                  anchorNode: (r = (
                    (r.ownerDocument && r.ownerDocument.defaultView) ||
                    window
                  ).getSelection()).anchorNode,
                  anchorOffset: r.anchorOffset,
                  focusNode: r.focusNode,
                  focusOffset: r.focusOffset,
                }),
            (lr && Jn(lr, r)) ||
              ((lr = r),
              0 < (r = rd(sr, "onSelect")).length &&
                ((t = new nn("onSelect", "select", null, t, n)),
                e.push({ event: t, listeners: r }),
                (t.target = or))));
        }
        function dr(e, t) {
          var n = {};
          return (
            (n[e.toLowerCase()] = t.toLowerCase()),
            (n["Webkit" + e] = "webkit" + t),
            (n["Moz" + e] = "moz" + t),
            n
          );
        }
        var fr = {
            animationend: dr("Animation", "AnimationEnd"),
            animationiteration: dr("Animation", "AnimationIteration"),
            animationstart: dr("Animation", "AnimationStart"),
            transitionrun: dr("Transition", "TransitionRun"),
            transitionstart: dr("Transition", "TransitionStart"),
            transitioncancel: dr("Transition", "TransitionCancel"),
            transitionend: dr("Transition", "TransitionEnd"),
          },
          hr = {},
          pr = {};
        function mr(e) {
          if (hr[e]) return hr[e];
          if (!fr[e]) return e;
          var t,
            n = fr[e];
          for (t in n)
            if (n.hasOwnProperty(t) && t in pr) return (hr[e] = n[t]);
          return e;
        }
        It &&
          ((pr = document.createElement("div").style),
          "AnimationEvent" in window ||
            (delete fr.animationend.animation,
            delete fr.animationiteration.animation,
            delete fr.animationstart.animation),
          "TransitionEvent" in window || delete fr.transitionend.transition);
        var gr = mr("animationend"),
          yr = mr("animationiteration"),
          vr = mr("animationstart"),
          br = mr("transitionrun"),
          wr = mr("transitionstart"),
          xr = mr("transitioncancel"),
          kr = mr("transitionend"),
          Sr = new Map(),
          Er =
            "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
              " "
            );
        function Tr(e, t) {
          Sr.set(e, t), rt(t, [e]);
        }
        Er.push("scrollEnd");
        var Pr =
            "function" === typeof reportError
              ? reportError
              : function (e) {
                  if (
                    "object" === typeof window &&
                    "function" === typeof window.ErrorEvent
                  ) {
                    var t = new window.ErrorEvent("error", {
                      bubbles: !0,
                      cancelable: !0,
                      message:
                        "object" === typeof e &&
                        null !== e &&
                        "string" === typeof e.message
                          ? String(e.message)
                          : String(e),
                      error: e,
                    });
                    if (!window.dispatchEvent(t)) return;
                  } else if (
                    "object" === typeof process &&
                    "function" === typeof process.emit
                  )
                    return void process.emit("uncaughtException", e);
                  console.error(e);
                },
          Cr = [],
          Ar = 0,
          Nr = 0;
        function Mr() {
          for (var e = Ar, t = (Nr = Ar = 0); t < e; ) {
            var n = Cr[t];
            Cr[t++] = null;
            var r = Cr[t];
            Cr[t++] = null;
            var a = Cr[t];
            Cr[t++] = null;
            var i = Cr[t];
            if (((Cr[t++] = null), null !== r && null !== a)) {
              var o = r.pending;
              null === o ? (a.next = a) : ((a.next = o.next), (o.next = a)),
                (r.pending = a);
            }
            0 !== i && zr(n, a, i);
          }
        }
        function Lr(e, t, n, r) {
          (Cr[Ar++] = e),
            (Cr[Ar++] = t),
            (Cr[Ar++] = n),
            (Cr[Ar++] = r),
            (Nr |= r),
            (e.lanes |= r),
            null !== (e = e.alternate) && (e.lanes |= r);
        }
        function Dr(e, t, n, r) {
          return Lr(e, t, n, r), jr(e);
        }
        function Rr(e, t) {
          return Lr(e, null, null, t), jr(e);
        }
        function zr(e, t, n) {
          e.lanes |= n;
          var r = e.alternate;
          null !== r && (r.lanes |= n);
          for (var a = !1, i = e.return; null !== i; )
            (i.childLanes |= n),
              null !== (r = i.alternate) && (r.childLanes |= n),
              22 === i.tag &&
                (null === (e = i.stateNode) || 1 & e._visibility || (a = !0)),
              (e = i),
              (i = i.return);
          return 3 === e.tag
            ? ((i = e.stateNode),
              a &&
                null !== t &&
                ((a = 31 - we(n)),
                null === (r = (e = i.hiddenUpdates)[a])
                  ? (e[a] = [t])
                  : r.push(t),
                (t.lane = 536870912 | n)),
              i)
            : null;
        }
        function jr(e) {
          if (50 < Hu) throw ((Hu = 0), (Wu = null), Error(o(185)));
          for (var t = e.return; null !== t; ) t = (e = t).return;
          return 3 === e.tag ? e.stateNode : null;
        }
        var _r = {};
        function Fr(e, t, n, r) {
          (this.tag = e),
            (this.key = n),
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
            (this.mode = r),
            (this.subtreeFlags = this.flags = 0),
            (this.deletions = null),
            (this.childLanes = this.lanes = 0),
            (this.alternate = null);
        }
        function Or(e, t, n, r) {
          return new Fr(e, t, n, r);
        }
        function Vr(e) {
          return !(!(e = e.prototype) || !e.isReactComponent);
        }
        function Br(e, t) {
          var n = e.alternate;
          return (
            null === n
              ? (((n = Or(e.tag, t, e.key, e.mode)).elementType =
                  e.elementType),
                (n.type = e.type),
                (n.stateNode = e.stateNode),
                (n.alternate = e),
                (e.alternate = n))
              : ((n.pendingProps = t),
                (n.type = e.type),
                (n.flags = 0),
                (n.subtreeFlags = 0),
                (n.deletions = null)),
            (n.flags = 65011712 & e.flags),
            (n.childLanes = e.childLanes),
            (n.lanes = e.lanes),
            (n.child = e.child),
            (n.memoizedProps = e.memoizedProps),
            (n.memoizedState = e.memoizedState),
            (n.updateQueue = e.updateQueue),
            (t = e.dependencies),
            (n.dependencies =
              null === t
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext }),
            (n.sibling = e.sibling),
            (n.index = e.index),
            (n.ref = e.ref),
            (n.refCleanup = e.refCleanup),
            n
          );
        }
        function Ir(e, t) {
          e.flags &= 65011714;
          var n = e.alternate;
          return (
            null === n
              ? ((e.childLanes = 0),
                (e.lanes = t),
                (e.child = null),
                (e.subtreeFlags = 0),
                (e.memoizedProps = null),
                (e.memoizedState = null),
                (e.updateQueue = null),
                (e.dependencies = null),
                (e.stateNode = null))
              : ((e.childLanes = n.childLanes),
                (e.lanes = n.lanes),
                (e.child = n.child),
                (e.subtreeFlags = 0),
                (e.deletions = null),
                (e.memoizedProps = n.memoizedProps),
                (e.memoizedState = n.memoizedState),
                (e.updateQueue = n.updateQueue),
                (e.type = n.type),
                (t = n.dependencies),
                (e.dependencies =
                  null === t
                    ? null
                    : { lanes: t.lanes, firstContext: t.firstContext })),
            e
          );
        }
        function Ur(e, t, n, r, a, i) {
          var s = 0;
          if (((r = e), "function" === typeof e)) Vr(e) && (s = 1);
          else if ("string" === typeof e)
            s = (function (e, t, n) {
              if (1 === n || null != t.itemProp) return !1;
              switch (e) {
                case "meta":
                case "title":
                  return !0;
                case "style":
                  if (
                    "string" !== typeof t.precedence ||
                    "string" !== typeof t.href ||
                    "" === t.href
                  )
                    break;
                  return !0;
                case "link":
                  if (
                    "string" !== typeof t.rel ||
                    "string" !== typeof t.href ||
                    "" === t.href ||
                    t.onLoad ||
                    t.onError
                  )
                    break;
                  return (
                    "stylesheet" !== t.rel ||
                    ((e = t.disabled),
                    "string" === typeof t.precedence && null == e)
                  );
                case "script":
                  if (
                    t.async &&
                    "function" !== typeof t.async &&
                    "symbol" !== typeof t.async &&
                    !t.onLoad &&
                    !t.onError &&
                    t.src &&
                    "string" === typeof t.src
                  )
                    return !0;
              }
              return !1;
            })(e, n, H.current)
              ? 26
              : "html" === e || "head" === e || "body" === e
              ? 27
              : 5;
          else
            e: switch (e) {
              case C:
                return (
                  ((e = Or(31, n, t, a)).elementType = C), (e.lanes = i), e
                );
              case y:
                return $r(n.children, a, i, t);
              case v:
                (s = 8), (a |= 24);
                break;
              case b:
                return (
                  ((e = Or(12, n, t, 2 | a)).elementType = b), (e.lanes = i), e
                );
              case S:
                return (
                  ((e = Or(13, n, t, a)).elementType = S), (e.lanes = i), e
                );
              case E:
                return (
                  ((e = Or(19, n, t, a)).elementType = E), (e.lanes = i), e
                );
              default:
                if ("object" === typeof e && null !== e)
                  switch (e.$$typeof) {
                    case x:
                      s = 10;
                      break e;
                    case w:
                      s = 9;
                      break e;
                    case k:
                      s = 11;
                      break e;
                    case T:
                      s = 14;
                      break e;
                    case P:
                      (s = 16), (r = null);
                      break e;
                  }
                (s = 29),
                  (n = Error(o(130, null === e ? "null" : typeof e, ""))),
                  (r = null);
            }
          return (
            ((t = Or(s, n, t, a)).elementType = e),
            (t.type = r),
            (t.lanes = i),
            t
          );
        }
        function $r(e, t, n, r) {
          return ((e = Or(7, e, r, t)).lanes = n), e;
        }
        function Hr(e, t, n) {
          return ((e = Or(6, e, null, t)).lanes = n), e;
        }
        function Wr(e) {
          var t = Or(18, null, null, 0);
          return (t.stateNode = e), t;
        }
        function qr(e, t, n) {
          return (
            ((t = Or(
              4,
              null !== e.children ? e.children : [],
              e.key,
              t
            )).lanes = n),
            (t.stateNode = {
              containerInfo: e.containerInfo,
              pendingChildren: null,
              implementation: e.implementation,
            }),
            t
          );
        }
        var Yr = new WeakMap();
        function Xr(e, t) {
          if ("object" === typeof e && null !== e) {
            var n = Yr.get(e);
            return void 0 !== n
              ? n
              : ((t = { value: e, source: t, stack: ne(t) }), Yr.set(e, t), t);
          }
          return { value: e, source: t, stack: ne(t) };
        }
        var Kr = [],
          Qr = 0,
          Gr = null,
          Zr = 0,
          Jr = [],
          ea = 0,
          ta = null,
          na = 1,
          ra = "";
        function aa(e, t) {
          (Kr[Qr++] = Zr), (Kr[Qr++] = Gr), (Gr = e), (Zr = t);
        }
        function ia(e, t, n) {
          (Jr[ea++] = na), (Jr[ea++] = ra), (Jr[ea++] = ta), (ta = e);
          var r = na;
          e = ra;
          var a = 32 - we(r) - 1;
          (r &= ~(1 << a)), (n += 1);
          var i = 32 - we(t) + a;
          if (30 < i) {
            var o = a - (a % 5);
            (i = (r & ((1 << o) - 1)).toString(32)),
              (r >>= o),
              (a -= o),
              (na = (1 << (32 - we(t) + a)) | (n << a) | r),
              (ra = i + e);
          } else (na = (1 << i) | (n << a) | r), (ra = e);
        }
        function oa(e) {
          null !== e.return && (aa(e, 1), ia(e, 1, 0));
        }
        function sa(e) {
          for (; e === Gr; )
            (Gr = Kr[--Qr]), (Kr[Qr] = null), (Zr = Kr[--Qr]), (Kr[Qr] = null);
          for (; e === ta; )
            (ta = Jr[--ea]),
              (Jr[ea] = null),
              (ra = Jr[--ea]),
              (Jr[ea] = null),
              (na = Jr[--ea]),
              (Jr[ea] = null);
        }
        function la(e, t) {
          (Jr[ea++] = na),
            (Jr[ea++] = ra),
            (Jr[ea++] = ta),
            (na = t.id),
            (ra = t.overflow),
            (ta = e);
        }
        var ua = null,
          ca = null,
          da = !1,
          fa = null,
          ha = !1,
          pa = Error(o(519));
        function ma(e) {
          throw (
            (xa(
              Xr(
                Error(
                  o(
                    418,
                    1 < arguments.length &&
                      void 0 !== arguments[1] &&
                      arguments[1]
                      ? "text"
                      : "HTML",
                    ""
                  )
                ),
                e
              )
            ),
            pa)
          );
        }
        function ga(e) {
          var t = e.stateNode,
            n = e.type,
            r = e.memoizedProps;
          switch (((t[Ie] = e), (t[Ue] = r), n)) {
            case "dialog":
              Qc("cancel", t), Qc("close", t);
              break;
            case "iframe":
            case "object":
            case "embed":
              Qc("load", t);
              break;
            case "video":
            case "audio":
              for (n = 0; n < Yc.length; n++) Qc(Yc[n], t);
              break;
            case "source":
              Qc("error", t);
              break;
            case "img":
            case "image":
            case "link":
              Qc("error", t), Qc("load", t);
              break;
            case "details":
              Qc("toggle", t);
              break;
            case "input":
              Qc("invalid", t),
                bt(
                  t,
                  r.value,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name,
                  !0
                );
              break;
            case "select":
              Qc("invalid", t);
              break;
            case "textarea":
              Qc("invalid", t), St(t, r.value, r.defaultValue, r.children);
          }
          ("string" !== typeof (n = r.children) &&
            "number" !== typeof n &&
            "bigint" !== typeof n) ||
          t.textContent === "" + n ||
          !0 === r.suppressHydrationWarning ||
          ud(t.textContent, n)
            ? (null != r.popover && (Qc("beforetoggle", t), Qc("toggle", t)),
              null != r.onScroll && Qc("scroll", t),
              null != r.onScrollEnd && Qc("scrollend", t),
              null != r.onClick && (t.onclick = Dt),
              (t = !0))
            : (t = !1),
            t || ma(e, !0);
        }
        function ya(e) {
          for (ua = e.return; ua; )
            switch (ua.tag) {
              case 5:
              case 31:
              case 13:
                return void (ha = !1);
              case 27:
              case 3:
                return void (ha = !0);
              default:
                ua = ua.return;
            }
        }
        function va(e) {
          if (e !== ua) return !1;
          if (!da) return ya(e), (da = !0), !1;
          var t,
            n = e.tag;
          if (
            ((t = 3 !== n && 27 !== n) &&
              ((t = 5 === n) &&
                (t =
                  !("form" !== (t = e.type) && "button" !== t) ||
                  bd(e.type, e.memoizedProps)),
              (t = !t)),
            t && ca && ma(e),
            ya(e),
            13 === n)
          ) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
              throw Error(o(317));
            ca = jd(e);
          } else if (31 === n) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
              throw Error(o(317));
            ca = jd(e);
          } else
            27 === n
              ? ((n = ca),
                Pd(e.type) ? ((e = zd), (zd = null), (ca = e)) : (ca = n))
              : (ca = ua ? Rd(e.stateNode.nextSibling) : null);
          return !0;
        }
        function ba() {
          (ca = ua = null), (da = !1);
        }
        function wa() {
          var e = fa;
          return (
            null !== e &&
              (null === Mu ? (Mu = e) : Mu.push.apply(Mu, e), (fa = null)),
            e
          );
        }
        function xa(e) {
          null === fa ? (fa = [e]) : fa.push(e);
        }
        var ka = V(null),
          Sa = null,
          Ea = null;
        function Ta(e, t, n) {
          I(ka, t._currentValue), (t._currentValue = n);
        }
        function Pa(e) {
          (e._currentValue = ka.current), B(ka);
        }
        function Ca(e, t, n) {
          for (; null !== e; ) {
            var r = e.alternate;
            if (
              ((e.childLanes & t) !== t
                ? ((e.childLanes |= t), null !== r && (r.childLanes |= t))
                : null !== r && (r.childLanes & t) !== t && (r.childLanes |= t),
              e === n)
            )
              break;
            e = e.return;
          }
        }
        function Aa(e, t, n, r) {
          var a = e.child;
          for (null !== a && (a.return = e); null !== a; ) {
            var i = a.dependencies;
            if (null !== i) {
              var s = a.child;
              i = i.firstContext;
              e: for (; null !== i; ) {
                var l = i;
                i = a;
                for (var u = 0; u < t.length; u++)
                  if (l.context === t[u]) {
                    (i.lanes |= n),
                      null !== (l = i.alternate) && (l.lanes |= n),
                      Ca(i.return, n, e),
                      r || (s = null);
                    break e;
                  }
                i = l.next;
              }
            } else if (18 === a.tag) {
              if (null === (s = a.return)) throw Error(o(341));
              (s.lanes |= n),
                null !== (i = s.alternate) && (i.lanes |= n),
                Ca(s, n, e),
                (s = null);
            } else s = a.child;
            if (null !== s) s.return = a;
            else
              for (s = a; null !== s; ) {
                if (s === e) {
                  s = null;
                  break;
                }
                if (null !== (a = s.sibling)) {
                  (a.return = s.return), (s = a);
                  break;
                }
                s = s.return;
              }
            a = s;
          }
        }
        function Na(e, t, n, r) {
          e = null;
          for (var a = t, i = !1; null !== a; ) {
            if (!i)
              if (0 !== (524288 & a.flags)) i = !0;
              else if (0 !== (262144 & a.flags)) break;
            if (10 === a.tag) {
              var s = a.alternate;
              if (null === s) throw Error(o(387));
              if (null !== (s = s.memoizedProps)) {
                var l = a.type;
                Zn(a.pendingProps.value, s.value) ||
                  (null !== e ? e.push(l) : (e = [l]));
              }
            } else if (a === Y.current) {
              if (null === (s = a.alternate)) throw Error(o(387));
              s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
                (null !== e ? e.push(df) : (e = [df]));
            }
            a = a.return;
          }
          null !== e && Aa(t, e, n, r), (t.flags |= 262144);
        }
        function Ma(e) {
          for (e = e.firstContext; null !== e; ) {
            if (!Zn(e.context._currentValue, e.memoizedValue)) return !0;
            e = e.next;
          }
          return !1;
        }
        function La(e) {
          (Sa = e),
            (Ea = null),
            null !== (e = e.dependencies) && (e.firstContext = null);
        }
        function Da(e) {
          return za(Sa, e);
        }
        function Ra(e, t) {
          return null === Sa && La(e), za(e, t);
        }
        function za(e, t) {
          var n = t._currentValue;
          if (
            ((t = { context: t, memoizedValue: n, next: null }), null === Ea)
          ) {
            if (null === e) throw Error(o(308));
            (Ea = t),
              (e.dependencies = { lanes: 0, firstContext: t }),
              (e.flags |= 524288);
          } else Ea = Ea.next = t;
          return n;
        }
        var ja =
            "undefined" !== typeof AbortController
              ? AbortController
              : function () {
                  var e = [],
                    t = (this.signal = {
                      aborted: !1,
                      addEventListener: function (t, n) {
                        e.push(n);
                      },
                    });
                  this.abort = function () {
                    (t.aborted = !0),
                      e.forEach(function (e) {
                        return e();
                      });
                  };
                },
          _a = r.unstable_scheduleCallback,
          Fa = r.unstable_NormalPriority,
          Oa = {
            $$typeof: x,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0,
          };
        function Va() {
          return { controller: new ja(), data: new Map(), refCount: 0 };
        }
        function Ba(e) {
          e.refCount--,
            0 === e.refCount &&
              _a(Fa, function () {
                e.controller.abort();
              });
        }
        var Ia = null,
          Ua = 0,
          $a = 0,
          Ha = null;
        function Wa() {
          if (0 === --Ua && null !== Ia) {
            null !== Ha && (Ha.status = "fulfilled");
            var e = Ia;
            (Ia = null), ($a = 0), (Ha = null);
            for (var t = 0; t < e.length; t++) (0, e[t])();
          }
        }
        var qa = z.S;
        z.S = function (e, t) {
          (Ru = le()),
            "object" === typeof t &&
              null !== t &&
              "function" === typeof t.then &&
              (function (e, t) {
                if (null === Ia) {
                  var n = (Ia = []);
                  (Ua = 0),
                    ($a = Uc()),
                    (Ha = {
                      status: "pending",
                      value: void 0,
                      then: function (e) {
                        n.push(e);
                      },
                    });
                }
                Ua++, t.then(Wa, Wa);
              })(0, t),
            null !== qa && qa(e, t);
        };
        var Ya = V(null);
        function Xa() {
          var e = Ya.current;
          return null !== e ? e : pu.pooledCache;
        }
        function Ka(e, t) {
          I(Ya, null === t ? Ya.current : t.pool);
        }
        function Qa() {
          var e = Xa();
          return null === e ? null : { parent: Oa._currentValue, pool: e };
        }
        var Ga = Error(o(460)),
          Za = Error(o(474)),
          Ja = Error(o(542)),
          ei = { then: function () {} };
        function ti(e) {
          return "fulfilled" === (e = e.status) || "rejected" === e;
        }
        function ni(e, t, n) {
          switch (
            (void 0 === (n = e[n])
              ? e.push(t)
              : n !== t && (t.then(Dt, Dt), (t = n)),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw (oi((e = t.reason)), e);
            default:
              if ("string" === typeof t.status) t.then(Dt, Dt);
              else {
                if (null !== (e = pu) && 100 < e.shellSuspendCounter)
                  throw Error(o(482));
                ((e = t).status = "pending"),
                  e.then(
                    function (e) {
                      if ("pending" === t.status) {
                        var n = t;
                        (n.status = "fulfilled"), (n.value = e);
                      }
                    },
                    function (e) {
                      if ("pending" === t.status) {
                        var n = t;
                        (n.status = "rejected"), (n.reason = e);
                      }
                    }
                  );
              }
              switch (t.status) {
                case "fulfilled":
                  return t.value;
                case "rejected":
                  throw (oi((e = t.reason)), e);
              }
              throw ((ai = t), Ga);
          }
        }
        function ri(e) {
          try {
            return (0, e._init)(e._payload);
          } catch (t) {
            if (
              null !== t &&
              "object" === typeof t &&
              "function" === typeof t.then
            )
              throw ((ai = t), Ga);
            throw t;
          }
        }
        var ai = null;
        function ii() {
          if (null === ai) throw Error(o(459));
          var e = ai;
          return (ai = null), e;
        }
        function oi(e) {
          if (e === Ga || e === Ja) throw Error(o(483));
        }
        var si = null,
          li = 0;
        function ui(e) {
          var t = li;
          return (li += 1), null === si && (si = []), ni(si, e, t);
        }
        function ci(e, t) {
          (t = t.props.ref), (e.ref = void 0 !== t ? t : null);
        }
        function di(e, t) {
          if (t.$$typeof === p) throw Error(o(525));
          throw (
            ((e = Object.prototype.toString.call(t)),
            Error(
              o(
                31,
                "[object Object]" === e
                  ? "object with keys {" + Object.keys(t).join(", ") + "}"
                  : e
              )
            ))
          );
        }
        function fi(e) {
          function t(t, n) {
            if (e) {
              var r = t.deletions;
              null === r ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
            }
          }
          function n(n, r) {
            if (!e) return null;
            for (; null !== r; ) t(n, r), (r = r.sibling);
            return null;
          }
          function r(e) {
            for (var t = new Map(); null !== e; )
              null !== e.key ? t.set(e.key, e) : t.set(e.index, e),
                (e = e.sibling);
            return t;
          }
          function a(e, t) {
            return ((e = Br(e, t)).index = 0), (e.sibling = null), e;
          }
          function i(t, n, r) {
            return (
              (t.index = r),
              e
                ? null !== (r = t.alternate)
                  ? (r = r.index) < n
                    ? ((t.flags |= 67108866), n)
                    : r
                  : ((t.flags |= 67108866), n)
                : ((t.flags |= 1048576), n)
            );
          }
          function s(t) {
            return e && null === t.alternate && (t.flags |= 67108866), t;
          }
          function l(e, t, n, r) {
            return null === t || 6 !== t.tag
              ? (((t = Hr(n, e.mode, r)).return = e), t)
              : (((t = a(t, n)).return = e), t);
          }
          function u(e, t, n, r) {
            var i = n.type;
            return i === y
              ? d(e, t, n.props.children, r, n.key)
              : null !== t &&
                (t.elementType === i ||
                  ("object" === typeof i &&
                    null !== i &&
                    i.$$typeof === P &&
                    ri(i) === t.type))
              ? (ci((t = a(t, n.props)), n), (t.return = e), t)
              : (ci((t = Ur(n.type, n.key, n.props, null, e.mode, r)), n),
                (t.return = e),
                t);
          }
          function c(e, t, n, r) {
            return null === t ||
              4 !== t.tag ||
              t.stateNode.containerInfo !== n.containerInfo ||
              t.stateNode.implementation !== n.implementation
              ? (((t = qr(n, e.mode, r)).return = e), t)
              : (((t = a(t, n.children || [])).return = e), t);
          }
          function d(e, t, n, r, i) {
            return null === t || 7 !== t.tag
              ? (((t = $r(n, e.mode, r, i)).return = e), t)
              : (((t = a(t, n)).return = e), t);
          }
          function f(e, t, n) {
            if (
              ("string" === typeof t && "" !== t) ||
              "number" === typeof t ||
              "bigint" === typeof t
            )
              return ((t = Hr("" + t, e.mode, n)).return = e), t;
            if ("object" === typeof t && null !== t) {
              switch (t.$$typeof) {
                case m:
                  return (
                    ci((n = Ur(t.type, t.key, t.props, null, e.mode, n)), t),
                    (n.return = e),
                    n
                  );
                case g:
                  return ((t = qr(t, e.mode, n)).return = e), t;
                case P:
                  return f(e, (t = ri(t)), n);
              }
              if (R(t) || M(t))
                return ((t = $r(t, e.mode, n, null)).return = e), t;
              if ("function" === typeof t.then) return f(e, ui(t), n);
              if (t.$$typeof === x) return f(e, Ra(e, t), n);
              di(e, t);
            }
            return null;
          }
          function h(e, t, n, r) {
            var a = null !== t ? t.key : null;
            if (
              ("string" === typeof n && "" !== n) ||
              "number" === typeof n ||
              "bigint" === typeof n
            )
              return null !== a ? null : l(e, t, "" + n, r);
            if ("object" === typeof n && null !== n) {
              switch (n.$$typeof) {
                case m:
                  return n.key === a ? u(e, t, n, r) : null;
                case g:
                  return n.key === a ? c(e, t, n, r) : null;
                case P:
                  return h(e, t, (n = ri(n)), r);
              }
              if (R(n) || M(n)) return null !== a ? null : d(e, t, n, r, null);
              if ("function" === typeof n.then) return h(e, t, ui(n), r);
              if (n.$$typeof === x) return h(e, t, Ra(e, n), r);
              di(e, n);
            }
            return null;
          }
          function p(e, t, n, r, a) {
            if (
              ("string" === typeof r && "" !== r) ||
              "number" === typeof r ||
              "bigint" === typeof r
            )
              return l(t, (e = e.get(n) || null), "" + r, a);
            if ("object" === typeof r && null !== r) {
              switch (r.$$typeof) {
                case m:
                  return u(
                    t,
                    (e = e.get(null === r.key ? n : r.key) || null),
                    r,
                    a
                  );
                case g:
                  return c(
                    t,
                    (e = e.get(null === r.key ? n : r.key) || null),
                    r,
                    a
                  );
                case P:
                  return p(e, t, n, (r = ri(r)), a);
              }
              if (R(r) || M(r)) return d(t, (e = e.get(n) || null), r, a, null);
              if ("function" === typeof r.then) return p(e, t, n, ui(r), a);
              if (r.$$typeof === x) return p(e, t, n, Ra(t, r), a);
              di(t, r);
            }
            return null;
          }
          function v(l, u, c, d) {
            if (
              ("object" === typeof c &&
                null !== c &&
                c.type === y &&
                null === c.key &&
                (c = c.props.children),
              "object" === typeof c && null !== c)
            ) {
              switch (c.$$typeof) {
                case m:
                  e: {
                    for (var b = c.key; null !== u; ) {
                      if (u.key === b) {
                        if ((b = c.type) === y) {
                          if (7 === u.tag) {
                            n(l, u.sibling),
                              ((d = a(u, c.props.children)).return = l),
                              (l = d);
                            break e;
                          }
                        } else if (
                          u.elementType === b ||
                          ("object" === typeof b &&
                            null !== b &&
                            b.$$typeof === P &&
                            ri(b) === u.type)
                        ) {
                          n(l, u.sibling),
                            ci((d = a(u, c.props)), c),
                            (d.return = l),
                            (l = d);
                          break e;
                        }
                        n(l, u);
                        break;
                      }
                      t(l, u), (u = u.sibling);
                    }
                    c.type === y
                      ? (((d = $r(c.props.children, l.mode, d, c.key)).return =
                          l),
                        (l = d))
                      : (ci(
                          (d = Ur(c.type, c.key, c.props, null, l.mode, d)),
                          c
                        ),
                        (d.return = l),
                        (l = d));
                  }
                  return s(l);
                case g:
                  e: {
                    for (b = c.key; null !== u; ) {
                      if (u.key === b) {
                        if (
                          4 === u.tag &&
                          u.stateNode.containerInfo === c.containerInfo &&
                          u.stateNode.implementation === c.implementation
                        ) {
                          n(l, u.sibling),
                            ((d = a(u, c.children || [])).return = l),
                            (l = d);
                          break e;
                        }
                        n(l, u);
                        break;
                      }
                      t(l, u), (u = u.sibling);
                    }
                    ((d = qr(c, l.mode, d)).return = l), (l = d);
                  }
                  return s(l);
                case P:
                  return v(l, u, (c = ri(c)), d);
              }
              if (R(c))
                return (function (a, o, s, l) {
                  for (
                    var u = null, c = null, d = o, m = (o = 0), g = null;
                    null !== d && m < s.length;
                    m++
                  ) {
                    d.index > m ? ((g = d), (d = null)) : (g = d.sibling);
                    var y = h(a, d, s[m], l);
                    if (null === y) {
                      null === d && (d = g);
                      break;
                    }
                    e && d && null === y.alternate && t(a, d),
                      (o = i(y, o, m)),
                      null === c ? (u = y) : (c.sibling = y),
                      (c = y),
                      (d = g);
                  }
                  if (m === s.length) return n(a, d), da && aa(a, m), u;
                  if (null === d) {
                    for (; m < s.length; m++)
                      null !== (d = f(a, s[m], l)) &&
                        ((o = i(d, o, m)),
                        null === c ? (u = d) : (c.sibling = d),
                        (c = d));
                    return da && aa(a, m), u;
                  }
                  for (d = r(d); m < s.length; m++)
                    null !== (g = p(d, a, m, s[m], l)) &&
                      (e &&
                        null !== g.alternate &&
                        d.delete(null === g.key ? m : g.key),
                      (o = i(g, o, m)),
                      null === c ? (u = g) : (c.sibling = g),
                      (c = g));
                  return (
                    e &&
                      d.forEach(function (e) {
                        return t(a, e);
                      }),
                    da && aa(a, m),
                    u
                  );
                })(l, u, c, d);
              if (M(c)) {
                if ("function" !== typeof (b = M(c))) throw Error(o(150));
                return (function (a, s, l, u) {
                  if (null == l) throw Error(o(151));
                  for (
                    var c = null,
                      d = null,
                      m = s,
                      g = (s = 0),
                      y = null,
                      v = l.next();
                    null !== m && !v.done;
                    g++, v = l.next()
                  ) {
                    m.index > g ? ((y = m), (m = null)) : (y = m.sibling);
                    var b = h(a, m, v.value, u);
                    if (null === b) {
                      null === m && (m = y);
                      break;
                    }
                    e && m && null === b.alternate && t(a, m),
                      (s = i(b, s, g)),
                      null === d ? (c = b) : (d.sibling = b),
                      (d = b),
                      (m = y);
                  }
                  if (v.done) return n(a, m), da && aa(a, g), c;
                  if (null === m) {
                    for (; !v.done; g++, v = l.next())
                      null !== (v = f(a, v.value, u)) &&
                        ((s = i(v, s, g)),
                        null === d ? (c = v) : (d.sibling = v),
                        (d = v));
                    return da && aa(a, g), c;
                  }
                  for (m = r(m); !v.done; g++, v = l.next())
                    null !== (v = p(m, a, g, v.value, u)) &&
                      (e &&
                        null !== v.alternate &&
                        m.delete(null === v.key ? g : v.key),
                      (s = i(v, s, g)),
                      null === d ? (c = v) : (d.sibling = v),
                      (d = v));
                  return (
                    e &&
                      m.forEach(function (e) {
                        return t(a, e);
                      }),
                    da && aa(a, g),
                    c
                  );
                })(l, u, (c = b.call(c)), d);
              }
              if ("function" === typeof c.then) return v(l, u, ui(c), d);
              if (c.$$typeof === x) return v(l, u, Ra(l, c), d);
              di(l, c);
            }
            return ("string" === typeof c && "" !== c) ||
              "number" === typeof c ||
              "bigint" === typeof c
              ? ((c = "" + c),
                null !== u && 6 === u.tag
                  ? (n(l, u.sibling), ((d = a(u, c)).return = l), (l = d))
                  : (n(l, u), ((d = Hr(c, l.mode, d)).return = l), (l = d)),
                s(l))
              : n(l, u);
          }
          return function (e, t, n, r) {
            try {
              li = 0;
              var a = v(e, t, n, r);
              return (si = null), a;
            } catch (o) {
              if (o === Ga || o === Ja) throw o;
              var i = Or(29, o, null, e.mode);
              return (i.lanes = r), (i.return = e), i;
            }
          };
        }
        var hi = fi(!0),
          pi = fi(!1),
          mi = !1;
        function gi(e) {
          e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: { pending: null, lanes: 0, hiddenCallbacks: null },
            callbacks: null,
          };
        }
        function yi(e, t) {
          (e = e.updateQueue),
            t.updateQueue === e &&
              (t.updateQueue = {
                baseState: e.baseState,
                firstBaseUpdate: e.firstBaseUpdate,
                lastBaseUpdate: e.lastBaseUpdate,
                shared: e.shared,
                callbacks: null,
              });
        }
        function vi(e) {
          return { lane: e, tag: 0, payload: null, callback: null, next: null };
        }
        function bi(e, t, n) {
          var r = e.updateQueue;
          if (null === r) return null;
          if (((r = r.shared), 0 !== (2 & hu))) {
            var a = r.pending;
            return (
              null === a ? (t.next = t) : ((t.next = a.next), (a.next = t)),
              (r.pending = t),
              (t = jr(e)),
              zr(e, null, n),
              t
            );
          }
          return Lr(e, r, t, n), jr(e);
        }
        function wi(e, t, n) {
          if (
            null !== (t = t.updateQueue) &&
            ((t = t.shared), 0 !== (4194048 & n))
          ) {
            var r = t.lanes;
            (n |= r &= e.pendingLanes), (t.lanes = n), ze(e, n);
          }
        }
        function xi(e, t) {
          var n = e.updateQueue,
            r = e.alternate;
          if (null !== r && n === (r = r.updateQueue)) {
            var a = null,
              i = null;
            if (null !== (n = n.firstBaseUpdate)) {
              do {
                var o = {
                  lane: n.lane,
                  tag: n.tag,
                  payload: n.payload,
                  callback: null,
                  next: null,
                };
                null === i ? (a = i = o) : (i = i.next = o), (n = n.next);
              } while (null !== n);
              null === i ? (a = i = t) : (i = i.next = t);
            } else a = i = t;
            return (
              (n = {
                baseState: r.baseState,
                firstBaseUpdate: a,
                lastBaseUpdate: i,
                shared: r.shared,
                callbacks: r.callbacks,
              }),
              void (e.updateQueue = n)
            );
          }
          null === (e = n.lastBaseUpdate)
            ? (n.firstBaseUpdate = t)
            : (e.next = t),
            (n.lastBaseUpdate = t);
        }
        var ki = !1;
        function Si() {
          if (ki) {
            if (null !== Ha) throw Ha;
          }
        }
        function Ei(e, t, n, r) {
          ki = !1;
          var a = e.updateQueue;
          mi = !1;
          var i = a.firstBaseUpdate,
            o = a.lastBaseUpdate,
            s = a.shared.pending;
          if (null !== s) {
            a.shared.pending = null;
            var l = s,
              u = l.next;
            (l.next = null), null === o ? (i = u) : (o.next = u), (o = l);
            var c = e.alternate;
            null !== c &&
              (s = (c = c.updateQueue).lastBaseUpdate) !== o &&
              (null === s ? (c.firstBaseUpdate = u) : (s.next = u),
              (c.lastBaseUpdate = l));
          }
          if (null !== i) {
            var d = a.baseState;
            for (o = 0, c = u = l = null, s = i; ; ) {
              var f = -536870913 & s.lane,
                p = f !== s.lane;
              if (p ? (gu & f) === f : (r & f) === f) {
                0 !== f && f === $a && (ki = !0),
                  null !== c &&
                    (c = c.next =
                      {
                        lane: 0,
                        tag: s.tag,
                        payload: s.payload,
                        callback: null,
                        next: null,
                      });
                e: {
                  var m = e,
                    g = s;
                  f = t;
                  var y = n;
                  switch (g.tag) {
                    case 1:
                      if ("function" === typeof (m = g.payload)) {
                        d = m.call(y, d, f);
                        break e;
                      }
                      d = m;
                      break e;
                    case 3:
                      m.flags = (-65537 & m.flags) | 128;
                    case 0:
                      if (
                        null ===
                          (f =
                            "function" === typeof (m = g.payload)
                              ? m.call(y, d, f)
                              : m) ||
                        void 0 === f
                      )
                        break e;
                      d = h({}, d, f);
                      break e;
                    case 2:
                      mi = !0;
                  }
                }
                null !== (f = s.callback) &&
                  ((e.flags |= 64),
                  p && (e.flags |= 8192),
                  null === (p = a.callbacks) ? (a.callbacks = [f]) : p.push(f));
              } else
                (p = {
                  lane: f,
                  tag: s.tag,
                  payload: s.payload,
                  callback: s.callback,
                  next: null,
                }),
                  null === c ? ((u = c = p), (l = d)) : (c = c.next = p),
                  (o |= f);
              if (null === (s = s.next)) {
                if (null === (s = a.shared.pending)) break;
                (s = (p = s).next),
                  (p.next = null),
                  (a.lastBaseUpdate = p),
                  (a.shared.pending = null);
              }
            }
            null === c && (l = d),
              (a.baseState = l),
              (a.firstBaseUpdate = u),
              (a.lastBaseUpdate = c),
              null === i && (a.shared.lanes = 0),
              (Eu |= o),
              (e.lanes = o),
              (e.memoizedState = d);
          }
        }
        function Ti(e, t) {
          if ("function" !== typeof e) throw Error(o(191, e));
          e.call(t);
        }
        function Pi(e, t) {
          var n = e.callbacks;
          if (null !== n)
            for (e.callbacks = null, e = 0; e < n.length; e++) Ti(n[e], t);
        }
        var Ci = V(null),
          Ai = V(0);
        function Ni(e, t) {
          I(Ai, (e = ku)), I(Ci, t), (ku = e | t.baseLanes);
        }
        function Mi() {
          I(Ai, ku), I(Ci, Ci.current);
        }
        function Li() {
          (ku = Ai.current), B(Ci), B(Ai);
        }
        var Di = V(null),
          Ri = null;
        function zi(e) {
          var t = e.alternate;
          I(Vi, 1 & Vi.current),
            I(Di, e),
            null === Ri &&
              (null === t || null !== Ci.current || null !== t.memoizedState) &&
              (Ri = e);
        }
        function ji(e) {
          I(Vi, Vi.current), I(Di, e), null === Ri && (Ri = e);
        }
        function _i(e) {
          22 === e.tag
            ? (I(Vi, Vi.current), I(Di, e), null === Ri && (Ri = e))
            : Fi();
        }
        function Fi() {
          I(Vi, Vi.current), I(Di, Di.current);
        }
        function Oi(e) {
          B(Di), Ri === e && (Ri = null), B(Vi);
        }
        var Vi = V(0);
        function Bi(e) {
          for (var t = e; null !== t; ) {
            if (13 === t.tag) {
              var n = t.memoizedState;
              if (null !== n && (null === (n = n.dehydrated) || Ld(n) || Dd(n)))
                return t;
            } else if (
              19 !== t.tag ||
              ("forwards" !== t.memoizedProps.revealOrder &&
                "backwards" !== t.memoizedProps.revealOrder &&
                "unstable_legacy-backwards" !== t.memoizedProps.revealOrder &&
                "together" !== t.memoizedProps.revealOrder)
            ) {
              if (null !== t.child) {
                (t.child.return = t), (t = t.child);
                continue;
              }
            } else if (0 !== (128 & t.flags)) return t;
            if (t === e) break;
            for (; null === t.sibling; ) {
              if (null === t.return || t.return === e) return null;
              t = t.return;
            }
            (t.sibling.return = t.return), (t = t.sibling);
          }
          return null;
        }
        var Ii = 0,
          Ui = null,
          $i = null,
          Hi = null,
          Wi = !1,
          qi = !1,
          Yi = !1,
          Xi = 0,
          Ki = 0,
          Qi = null,
          Gi = 0;
        function Zi() {
          throw Error(o(321));
        }
        function Ji(e, t) {
          if (null === t) return !1;
          for (var n = 0; n < t.length && n < e.length; n++)
            if (!Zn(e[n], t[n])) return !1;
          return !0;
        }
        function eo(e, t, n, r, a, i) {
          return (
            (Ii = i),
            (Ui = t),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.lanes = 0),
            (z.H = null === e || null === e.memoizedState ? gs : ys),
            (Yi = !1),
            (i = n(r, a)),
            (Yi = !1),
            qi && (i = no(t, n, r, a)),
            to(e),
            i
          );
        }
        function to(e) {
          z.H = ms;
          var t = null !== $i && null !== $i.next;
          if (
            ((Ii = 0),
            (Hi = $i = Ui = null),
            (Wi = !1),
            (Ki = 0),
            (Qi = null),
            t)
          )
            throw Error(o(300));
          null === e ||
            Rs ||
            (null !== (e = e.dependencies) && Ma(e) && (Rs = !0));
        }
        function no(e, t, n, r) {
          Ui = e;
          var a = 0;
          do {
            if ((qi && (Qi = null), (Ki = 0), (qi = !1), 25 <= a))
              throw Error(o(301));
            if (((a += 1), (Hi = $i = null), null != e.updateQueue)) {
              var i = e.updateQueue;
              (i.lastEffect = null),
                (i.events = null),
                (i.stores = null),
                null != i.memoCache && (i.memoCache.index = 0);
            }
            (z.H = vs), (i = t(n, r));
          } while (qi);
          return i;
        }
        function ro() {
          var e = z.H,
            t = e.useState()[0];
          return (
            (t = "function" === typeof t.then ? uo(t) : t),
            (e = e.useState()[0]),
            (null !== $i ? $i.memoizedState : null) !== e && (Ui.flags |= 1024),
            t
          );
        }
        function ao() {
          var e = 0 !== Xi;
          return (Xi = 0), e;
        }
        function io(e, t, n) {
          (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
        }
        function oo(e) {
          if (Wi) {
            for (e = e.memoizedState; null !== e; ) {
              var t = e.queue;
              null !== t && (t.pending = null), (e = e.next);
            }
            Wi = !1;
          }
          (Ii = 0),
            (Hi = $i = Ui = null),
            (qi = !1),
            (Ki = Xi = 0),
            (Qi = null);
        }
        function so() {
          var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null,
          };
          return (
            null === Hi ? (Ui.memoizedState = Hi = e) : (Hi = Hi.next = e), Hi
          );
        }
        function lo() {
          if (null === $i) {
            var e = Ui.alternate;
            e = null !== e ? e.memoizedState : null;
          } else e = $i.next;
          var t = null === Hi ? Ui.memoizedState : Hi.next;
          if (null !== t) (Hi = t), ($i = e);
          else {
            if (null === e) {
              if (null === Ui.alternate) throw Error(o(467));
              throw Error(o(310));
            }
            (e = {
              memoizedState: ($i = e).memoizedState,
              baseState: $i.baseState,
              baseQueue: $i.baseQueue,
              queue: $i.queue,
              next: null,
            }),
              null === Hi ? (Ui.memoizedState = Hi = e) : (Hi = Hi.next = e);
          }
          return Hi;
        }
        function uo(e) {
          var t = Ki;
          return (
            (Ki += 1),
            null === Qi && (Qi = []),
            (e = ni(Qi, e, t)),
            (t = Ui),
            null === (null === Hi ? t.memoizedState : Hi.next) &&
              ((t = t.alternate),
              (z.H = null === t || null === t.memoizedState ? gs : ys)),
            e
          );
        }
        function co(e) {
          if (null !== e && "object" === typeof e) {
            if ("function" === typeof e.then) return uo(e);
            if (e.$$typeof === x) return Da(e);
          }
          throw Error(o(438, String(e)));
        }
        function fo(e) {
          var t = null,
            n = Ui.updateQueue;
          if ((null !== n && (t = n.memoCache), null == t)) {
            var r = Ui.alternate;
            null !== r &&
              null !== (r = r.updateQueue) &&
              null != (r = r.memoCache) &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              });
          }
          if (
            (null == t && (t = { data: [], index: 0 }),
            null === n &&
              ((n = {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null,
              }),
              (Ui.updateQueue = n)),
            (n.memoCache = t),
            void 0 === (n = t.data[t.index]))
          )
            for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = A;
          return t.index++, n;
        }
        function ho(e, t) {
          return "function" === typeof t ? t(e) : t;
        }
        function po(e) {
          return mo(lo(), $i, e);
        }
        function mo(e, t, n) {
          var r = e.queue;
          if (null === r) throw Error(o(311));
          r.lastRenderedReducer = n;
          var a = e.baseQueue,
            i = r.pending;
          if (null !== i) {
            if (null !== a) {
              var s = a.next;
              (a.next = i.next), (i.next = s);
            }
            (t.baseQueue = a = i), (r.pending = null);
          }
          if (((i = e.baseState), null === a)) e.memoizedState = i;
          else {
            var l = (s = null),
              u = null,
              c = (t = a.next),
              d = !1;
            do {
              var f = -536870913 & c.lane;
              if (f !== c.lane ? (gu & f) === f : (Ii & f) === f) {
                var h = c.revertLane;
                if (0 === h)
                  null !== u &&
                    (u = u.next =
                      {
                        lane: 0,
                        revertLane: 0,
                        gesture: null,
                        action: c.action,
                        hasEagerState: c.hasEagerState,
                        eagerState: c.eagerState,
                        next: null,
                      }),
                    f === $a && (d = !0);
                else {
                  if ((Ii & h) === h) {
                    (c = c.next), h === $a && (d = !0);
                    continue;
                  }
                  (f = {
                    lane: 0,
                    revertLane: c.revertLane,
                    gesture: null,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null,
                  }),
                    null === u ? ((l = u = f), (s = i)) : (u = u.next = f),
                    (Ui.lanes |= h),
                    (Eu |= h);
                }
                (f = c.action),
                  Yi && n(i, f),
                  (i = c.hasEagerState ? c.eagerState : n(i, f));
              } else
                (h = {
                  lane: f,
                  revertLane: c.revertLane,
                  gesture: c.gesture,
                  action: c.action,
                  hasEagerState: c.hasEagerState,
                  eagerState: c.eagerState,
                  next: null,
                }),
                  null === u ? ((l = u = h), (s = i)) : (u = u.next = h),
                  (Ui.lanes |= f),
                  (Eu |= f);
              c = c.next;
            } while (null !== c && c !== t);
            if (
              (null === u ? (s = i) : (u.next = l),
              !Zn(i, e.memoizedState) && ((Rs = !0), d && null !== (n = Ha)))
            )
              throw n;
            (e.memoizedState = i),
              (e.baseState = s),
              (e.baseQueue = u),
              (r.lastRenderedState = i);
          }
          return null === a && (r.lanes = 0), [e.memoizedState, r.dispatch];
        }
        function go(e) {
          var t = lo(),
            n = t.queue;
          if (null === n) throw Error(o(311));
          n.lastRenderedReducer = e;
          var r = n.dispatch,
            a = n.pending,
            i = t.memoizedState;
          if (null !== a) {
            n.pending = null;
            var s = (a = a.next);
            do {
              (i = e(i, s.action)), (s = s.next);
            } while (s !== a);
            Zn(i, t.memoizedState) || (Rs = !0),
              (t.memoizedState = i),
              null === t.baseQueue && (t.baseState = i),
              (n.lastRenderedState = i);
          }
          return [i, r];
        }
        function yo(e, t, n) {
          var r = Ui,
            a = lo(),
            i = da;
          if (i) {
            if (void 0 === n) throw Error(o(407));
            n = n();
          } else n = t();
          var s = !Zn(($i || a).memoizedState, n);
          if (
            (s && ((a.memoizedState = n), (Rs = !0)),
            (a = a.queue),
            Uo(wo.bind(null, r, a, e), [e]),
            a.getSnapshot !== t ||
              s ||
              (null !== Hi && 1 & Hi.memoizedState.tag))
          ) {
            if (
              ((r.flags |= 2048),
              Fo(9, { destroy: void 0 }, bo.bind(null, r, a, n, t), null),
              null === pu)
            )
              throw Error(o(349));
            i || 0 !== (127 & Ii) || vo(r, t, n);
          }
          return n;
        }
        function vo(e, t, n) {
          (e.flags |= 16384),
            (e = { getSnapshot: t, value: n }),
            null === (t = Ui.updateQueue)
              ? ((t = {
                  lastEffect: null,
                  events: null,
                  stores: null,
                  memoCache: null,
                }),
                (Ui.updateQueue = t),
                (t.stores = [e]))
              : null === (n = t.stores)
              ? (t.stores = [e])
              : n.push(e);
        }
        function bo(e, t, n, r) {
          (t.value = n), (t.getSnapshot = r), xo(t) && ko(e);
        }
        function wo(e, t, n) {
          return n(function () {
            xo(t) && ko(e);
          });
        }
        function xo(e) {
          var t = e.getSnapshot;
          e = e.value;
          try {
            var n = t();
            return !Zn(e, n);
          } catch (r) {
            return !0;
          }
        }
        function ko(e) {
          var t = Rr(e, 2);
          null !== t && Xu(t, e, 2);
        }
        function So(e) {
          var t = so();
          if ("function" === typeof e) {
            var n = e;
            if (((e = n()), Yi)) {
              be(!0);
              try {
                n();
              } finally {
                be(!1);
              }
            }
          }
          return (
            (t.memoizedState = t.baseState = e),
            (t.queue = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: ho,
              lastRenderedState: e,
            }),
            t
          );
        }
        function Eo(e, t, n, r) {
          return (e.baseState = n), mo(e, $i, "function" === typeof r ? r : ho);
        }
        function To(e, t, n, r, a) {
          if (fs(e)) throw Error(o(485));
          if (null !== (e = t.action)) {
            var i = {
              payload: a,
              action: e,
              next: null,
              isTransition: !0,
              status: "pending",
              value: null,
              reason: null,
              listeners: [],
              then: function (e) {
                i.listeners.push(e);
              },
            };
            null !== z.T ? n(!0) : (i.isTransition = !1),
              r(i),
              null === (n = t.pending)
                ? ((i.next = t.pending = i), Po(t, i))
                : ((i.next = n.next), (t.pending = n.next = i));
          }
        }
        function Po(e, t) {
          var n = t.action,
            r = t.payload,
            a = e.state;
          if (t.isTransition) {
            var i = z.T,
              o = {};
            z.T = o;
            try {
              var s = n(a, r),
                l = z.S;
              null !== l && l(o, s), Co(e, t, s);
            } catch (u) {
              No(e, t, u);
            } finally {
              null !== i && null !== o.types && (i.types = o.types), (z.T = i);
            }
          } else
            try {
              Co(e, t, (i = n(a, r)));
            } catch (c) {
              No(e, t, c);
            }
        }
        function Co(e, t, n) {
          null !== n && "object" === typeof n && "function" === typeof n.then
            ? n.then(
                function (n) {
                  Ao(e, t, n);
                },
                function (n) {
                  return No(e, t, n);
                }
              )
            : Ao(e, t, n);
        }
        function Ao(e, t, n) {
          (t.status = "fulfilled"),
            (t.value = n),
            Mo(t),
            (e.state = n),
            null !== (t = e.pending) &&
              ((n = t.next) === t
                ? (e.pending = null)
                : ((n = n.next), (t.next = n), Po(e, n)));
        }
        function No(e, t, n) {
          var r = e.pending;
          if (((e.pending = null), null !== r)) {
            r = r.next;
            do {
              (t.status = "rejected"), (t.reason = n), Mo(t), (t = t.next);
            } while (t !== r);
          }
          e.action = null;
        }
        function Mo(e) {
          e = e.listeners;
          for (var t = 0; t < e.length; t++) (0, e[t])();
        }
        function Lo(e, t) {
          return t;
        }
        function Do(e, t) {
          if (da) {
            var n = pu.formState;
            if (null !== n) {
              e: {
                var r = Ui;
                if (da) {
                  if (ca) {
                    t: {
                      for (var a = ca, i = ha; 8 !== a.nodeType; ) {
                        if (!i) {
                          a = null;
                          break t;
                        }
                        if (null === (a = Rd(a.nextSibling))) {
                          a = null;
                          break t;
                        }
                      }
                      a = "F!" === (i = a.data) || "F" === i ? a : null;
                    }
                    if (a) {
                      (ca = Rd(a.nextSibling)), (r = "F!" === a.data);
                      break e;
                    }
                  }
                  ma(r);
                }
                r = !1;
              }
              r && (t = n[0]);
            }
          }
          return (
            ((n = so()).memoizedState = n.baseState = t),
            (r = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: Lo,
              lastRenderedState: t,
            }),
            (n.queue = r),
            (n = us.bind(null, Ui, r)),
            (r.dispatch = n),
            (r = So(!1)),
            (i = ds.bind(null, Ui, !1, r.queue)),
            (a = { state: t, dispatch: null, action: e, pending: null }),
            ((r = so()).queue = a),
            (n = To.bind(null, Ui, a, i, n)),
            (a.dispatch = n),
            (r.memoizedState = e),
            [t, n, !1]
          );
        }
        function Ro(e) {
          return zo(lo(), $i, e);
        }
        function zo(e, t, n) {
          if (
            ((t = mo(e, t, Lo)[0]),
            (e = po(ho)[0]),
            "object" === typeof t && null !== t && "function" === typeof t.then)
          )
            try {
              var r = uo(t);
            } catch (o) {
              if (o === Ga) throw Ja;
              throw o;
            }
          else r = t;
          var a = (t = lo()).queue,
            i = a.dispatch;
          return (
            n !== t.memoizedState &&
              ((Ui.flags |= 2048),
              Fo(9, { destroy: void 0 }, jo.bind(null, a, n), null)),
            [r, i, e]
          );
        }
        function jo(e, t) {
          e.action = t;
        }
        function _o(e) {
          var t = lo(),
            n = $i;
          if (null !== n) return zo(t, n, e);
          lo(), (t = t.memoizedState);
          var r = (n = lo()).queue.dispatch;
          return (n.memoizedState = e), [t, r, !1];
        }
        function Fo(e, t, n, r) {
          return (
            (e = { tag: e, create: n, deps: r, inst: t, next: null }),
            null === (t = Ui.updateQueue) &&
              ((t = {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null,
              }),
              (Ui.updateQueue = t)),
            null === (n = t.lastEffect)
              ? (t.lastEffect = e.next = e)
              : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
            e
          );
        }
        function Oo() {
          return lo().memoizedState;
        }
        function Vo(e, t, n, r) {
          var a = so();
          (Ui.flags |= e),
            (a.memoizedState = Fo(
              1 | t,
              { destroy: void 0 },
              n,
              void 0 === r ? null : r
            ));
        }
        function Bo(e, t, n, r) {
          var a = lo();
          r = void 0 === r ? null : r;
          var i = a.memoizedState.inst;
          null !== $i && null !== r && Ji(r, $i.memoizedState.deps)
            ? (a.memoizedState = Fo(t, i, n, r))
            : ((Ui.flags |= e), (a.memoizedState = Fo(1 | t, i, n, r)));
        }
        function Io(e, t) {
          Vo(8390656, 8, e, t);
        }
        function Uo(e, t) {
          Bo(2048, 8, e, t);
        }
        function $o(e) {
          var t = lo().memoizedState;
          return (
            (function (e) {
              Ui.flags |= 4;
              var t = Ui.updateQueue;
              if (null === t)
                (t = {
                  lastEffect: null,
                  events: null,
                  stores: null,
                  memoCache: null,
                }),
                  (Ui.updateQueue = t),
                  (t.events = [e]);
              else {
                var n = t.events;
                null === n ? (t.events = [e]) : n.push(e);
              }
            })({ ref: t, nextImpl: e }),
            function () {
              if (0 !== (2 & hu)) throw Error(o(440));
              return t.impl.apply(void 0, arguments);
            }
          );
        }
        function Ho(e, t) {
          return Bo(4, 2, e, t);
        }
        function Wo(e, t) {
          return Bo(4, 4, e, t);
        }
        function qo(e, t) {
          if ("function" === typeof t) {
            e = e();
            var n = t(e);
            return function () {
              "function" === typeof n ? n() : t(null);
            };
          }
          if (null !== t && void 0 !== t)
            return (
              (e = e()),
              (t.current = e),
              function () {
                t.current = null;
              }
            );
        }
        function Yo(e, t, n) {
          (n = null !== n && void 0 !== n ? n.concat([e]) : null),
            Bo(4, 4, qo.bind(null, t, e), n);
        }
        function Xo() {}
        function Ko(e, t) {
          var n = lo();
          t = void 0 === t ? null : t;
          var r = n.memoizedState;
          return null !== t && Ji(t, r[1])
            ? r[0]
            : ((n.memoizedState = [e, t]), e);
        }
        function Qo(e, t) {
          var n = lo();
          t = void 0 === t ? null : t;
          var r = n.memoizedState;
          if (null !== t && Ji(t, r[1])) return r[0];
          if (((r = e()), Yi)) {
            be(!0);
            try {
              e();
            } finally {
              be(!1);
            }
          }
          return (n.memoizedState = [r, t]), r;
        }
        function Go(e, t, n) {
          return void 0 === n ||
            (0 !== (1073741824 & Ii) && 0 === (261930 & gu))
            ? (e.memoizedState = t)
            : ((e.memoizedState = n),
              (e = Yu()),
              (Ui.lanes |= e),
              (Eu |= e),
              n);
        }
        function Zo(e, t, n, r) {
          return Zn(n, t)
            ? n
            : null !== Ci.current
            ? ((e = Go(e, n, r)), Zn(e, t) || (Rs = !0), e)
            : 0 === (42 & Ii) ||
              (0 !== (1073741824 & Ii) && 0 === (261930 & gu))
            ? ((Rs = !0), (e.memoizedState = n))
            : ((e = Yu()), (Ui.lanes |= e), (Eu |= e), t);
        }
        function Jo(e, t, n, r, a) {
          var i = j.p;
          j.p = 0 !== i && 8 > i ? i : 8;
          var o = z.T,
            s = {};
          (z.T = s), ds(e, !1, t, n);
          try {
            var l = a(),
              u = z.S;
            if (
              (null !== u && u(s, l),
              null !== l &&
                "object" === typeof l &&
                "function" === typeof l.then)
            )
              cs(
                e,
                t,
                (function (e, t) {
                  var n = [],
                    r = {
                      status: "pending",
                      value: null,
                      reason: null,
                      then: function (e) {
                        n.push(e);
                      },
                    };
                  return (
                    e.then(
                      function () {
                        (r.status = "fulfilled"), (r.value = t);
                        for (var e = 0; e < n.length; e++) (0, n[e])(t);
                      },
                      function (e) {
                        for (
                          r.status = "rejected", r.reason = e, e = 0;
                          e < n.length;
                          e++
                        )
                          (0, n[e])(void 0);
                      }
                    ),
                    r
                  );
                })(l, r),
                qu()
              );
            else cs(e, t, r, qu());
          } catch (c) {
            cs(
              e,
              t,
              { then: function () {}, status: "rejected", reason: c },
              qu()
            );
          } finally {
            (j.p = i),
              null !== o && null !== s.types && (o.types = s.types),
              (z.T = o);
          }
        }
        function es() {}
        function ts(e, t, n, r) {
          if (5 !== e.tag) throw Error(o(476));
          var a = ns(e).queue;
          Jo(
            e,
            a,
            t,
            _,
            null === n
              ? es
              : function () {
                  return rs(e), n(r);
                }
          );
        }
        function ns(e) {
          var t = e.memoizedState;
          if (null !== t) return t;
          var n = {};
          return (
            ((t = {
              memoizedState: _,
              baseState: _,
              baseQueue: null,
              queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: ho,
                lastRenderedState: _,
              },
              next: null,
            }).next = {
              memoizedState: n,
              baseState: n,
              baseQueue: null,
              queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: ho,
                lastRenderedState: n,
              },
              next: null,
            }),
            (e.memoizedState = t),
            null !== (e = e.alternate) && (e.memoizedState = t),
            t
          );
        }
        function rs(e) {
          var t = ns(e);
          null === t.next && (t = e.alternate.memoizedState),
            cs(e, t.next.queue, {}, qu());
        }
        function as() {
          return Da(df);
        }
        function is() {
          return lo().memoizedState;
        }
        function os() {
          return lo().memoizedState;
        }
        function ss(e) {
          for (var t = e.return; null !== t; ) {
            switch (t.tag) {
              case 24:
              case 3:
                var n = qu(),
                  r = bi(t, (e = vi(n)), n);
                return (
                  null !== r && (Xu(r, t, n), wi(r, t, n)),
                  (t = { cache: Va() }),
                  void (e.payload = t)
                );
            }
            t = t.return;
          }
        }
        function ls(e, t, n) {
          var r = qu();
          (n = {
            lane: r,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null,
          }),
            fs(e)
              ? hs(t, n)
              : null !== (n = Dr(e, t, n, r)) && (Xu(n, e, r), ps(n, t, r));
        }
        function us(e, t, n) {
          cs(e, t, n, qu());
        }
        function cs(e, t, n, r) {
          var a = {
            lane: r,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null,
          };
          if (fs(e)) hs(t, a);
          else {
            var i = e.alternate;
            if (
              0 === e.lanes &&
              (null === i || 0 === i.lanes) &&
              null !== (i = t.lastRenderedReducer)
            )
              try {
                var o = t.lastRenderedState,
                  s = i(o, n);
                if (((a.hasEagerState = !0), (a.eagerState = s), Zn(s, o)))
                  return Lr(e, t, a, 0), null === pu && Mr(), !1;
              } catch (l) {}
            if (null !== (n = Dr(e, t, a, r)))
              return Xu(n, e, r), ps(n, t, r), !0;
          }
          return !1;
        }
        function ds(e, t, n, r) {
          if (
            ((r = {
              lane: 2,
              revertLane: Uc(),
              gesture: null,
              action: r,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            }),
            fs(e))
          ) {
            if (t) throw Error(o(479));
          } else null !== (t = Dr(e, n, r, 2)) && Xu(t, e, 2);
        }
        function fs(e) {
          var t = e.alternate;
          return e === Ui || (null !== t && t === Ui);
        }
        function hs(e, t) {
          qi = Wi = !0;
          var n = e.pending;
          null === n ? (t.next = t) : ((t.next = n.next), (n.next = t)),
            (e.pending = t);
        }
        function ps(e, t, n) {
          if (0 !== (4194048 & n)) {
            var r = t.lanes;
            (n |= r &= e.pendingLanes), (t.lanes = n), ze(e, n);
          }
        }
        var ms = {
          readContext: Da,
          use: co,
          useCallback: Zi,
          useContext: Zi,
          useEffect: Zi,
          useImperativeHandle: Zi,
          useLayoutEffect: Zi,
          useInsertionEffect: Zi,
          useMemo: Zi,
          useReducer: Zi,
          useRef: Zi,
          useState: Zi,
          useDebugValue: Zi,
          useDeferredValue: Zi,
          useTransition: Zi,
          useSyncExternalStore: Zi,
          useId: Zi,
          useHostTransitionStatus: Zi,
          useFormState: Zi,
          useActionState: Zi,
          useOptimistic: Zi,
          useMemoCache: Zi,
          useCacheRefresh: Zi,
        };
        ms.useEffectEvent = Zi;
        var gs = {
            readContext: Da,
            use: co,
            useCallback: function (e, t) {
              return (so().memoizedState = [e, void 0 === t ? null : t]), e;
            },
            useContext: Da,
            useEffect: Io,
            useImperativeHandle: function (e, t, n) {
              (n = null !== n && void 0 !== n ? n.concat([e]) : null),
                Vo(4194308, 4, qo.bind(null, t, e), n);
            },
            useLayoutEffect: function (e, t) {
              return Vo(4194308, 4, e, t);
            },
            useInsertionEffect: function (e, t) {
              Vo(4, 2, e, t);
            },
            useMemo: function (e, t) {
              var n = so();
              t = void 0 === t ? null : t;
              var r = e();
              if (Yi) {
                be(!0);
                try {
                  e();
                } finally {
                  be(!1);
                }
              }
              return (n.memoizedState = [r, t]), r;
            },
            useReducer: function (e, t, n) {
              var r = so();
              if (void 0 !== n) {
                var a = n(t);
                if (Yi) {
                  be(!0);
                  try {
                    n(t);
                  } finally {
                    be(!1);
                  }
                }
              } else a = t;
              return (
                (r.memoizedState = r.baseState = a),
                (e = {
                  pending: null,
                  lanes: 0,
                  dispatch: null,
                  lastRenderedReducer: e,
                  lastRenderedState: a,
                }),
                (r.queue = e),
                (e = e.dispatch = ls.bind(null, Ui, e)),
                [r.memoizedState, e]
              );
            },
            useRef: function (e) {
              return (e = { current: e }), (so().memoizedState = e);
            },
            useState: function (e) {
              var t = (e = So(e)).queue,
                n = us.bind(null, Ui, t);
              return (t.dispatch = n), [e.memoizedState, n];
            },
            useDebugValue: Xo,
            useDeferredValue: function (e, t) {
              return Go(so(), e, t);
            },
            useTransition: function () {
              var e = So(!1);
              return (
                (e = Jo.bind(null, Ui, e.queue, !0, !1)),
                (so().memoizedState = e),
                [!1, e]
              );
            },
            useSyncExternalStore: function (e, t, n) {
              var r = Ui,
                a = so();
              if (da) {
                if (void 0 === n) throw Error(o(407));
                n = n();
              } else {
                if (((n = t()), null === pu)) throw Error(o(349));
                0 !== (127 & gu) || vo(r, t, n);
              }
              a.memoizedState = n;
              var i = { value: n, getSnapshot: t };
              return (
                (a.queue = i),
                Io(wo.bind(null, r, i, e), [e]),
                (r.flags |= 2048),
                Fo(9, { destroy: void 0 }, bo.bind(null, r, i, n, t), null),
                n
              );
            },
            useId: function () {
              var e = so(),
                t = pu.identifierPrefix;
              if (da) {
                var n = ra;
                (t =
                  "_" +
                  t +
                  "R_" +
                  (n = (na & ~(1 << (32 - we(na) - 1))).toString(32) + n)),
                  0 < (n = Xi++) && (t += "H" + n.toString(32)),
                  (t += "_");
              } else t = "_" + t + "r_" + (n = Gi++).toString(32) + "_";
              return (e.memoizedState = t);
            },
            useHostTransitionStatus: as,
            useFormState: Do,
            useActionState: Do,
            useOptimistic: function (e) {
              var t = so();
              t.memoizedState = t.baseState = e;
              var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null,
              };
              return (
                (t.queue = n),
                (t = ds.bind(null, Ui, !0, n)),
                (n.dispatch = t),
                [e, t]
              );
            },
            useMemoCache: fo,
            useCacheRefresh: function () {
              return (so().memoizedState = ss.bind(null, Ui));
            },
            useEffectEvent: function (e) {
              var t = so(),
                n = { impl: e };
              return (
                (t.memoizedState = n),
                function () {
                  if (0 !== (2 & hu)) throw Error(o(440));
                  return n.impl.apply(void 0, arguments);
                }
              );
            },
          },
          ys = {
            readContext: Da,
            use: co,
            useCallback: Ko,
            useContext: Da,
            useEffect: Uo,
            useImperativeHandle: Yo,
            useInsertionEffect: Ho,
            useLayoutEffect: Wo,
            useMemo: Qo,
            useReducer: po,
            useRef: Oo,
            useState: function () {
              return po(ho);
            },
            useDebugValue: Xo,
            useDeferredValue: function (e, t) {
              return Zo(lo(), $i.memoizedState, e, t);
            },
            useTransition: function () {
              var e = po(ho)[0],
                t = lo().memoizedState;
              return ["boolean" === typeof e ? e : uo(e), t];
            },
            useSyncExternalStore: yo,
            useId: is,
            useHostTransitionStatus: as,
            useFormState: Ro,
            useActionState: Ro,
            useOptimistic: function (e, t) {
              return Eo(lo(), 0, e, t);
            },
            useMemoCache: fo,
            useCacheRefresh: os,
          };
        ys.useEffectEvent = $o;
        var vs = {
          readContext: Da,
          use: co,
          useCallback: Ko,
          useContext: Da,
          useEffect: Uo,
          useImperativeHandle: Yo,
          useInsertionEffect: Ho,
          useLayoutEffect: Wo,
          useMemo: Qo,
          useReducer: go,
          useRef: Oo,
          useState: function () {
            return go(ho);
          },
          useDebugValue: Xo,
          useDeferredValue: function (e, t) {
            var n = lo();
            return null === $i ? Go(n, e, t) : Zo(n, $i.memoizedState, e, t);
          },
          useTransition: function () {
            var e = go(ho)[0],
              t = lo().memoizedState;
            return ["boolean" === typeof e ? e : uo(e), t];
          },
          useSyncExternalStore: yo,
          useId: is,
          useHostTransitionStatus: as,
          useFormState: _o,
          useActionState: _o,
          useOptimistic: function (e, t) {
            var n = lo();
            return null !== $i
              ? Eo(n, 0, e, t)
              : ((n.baseState = e), [e, n.queue.dispatch]);
          },
          useMemoCache: fo,
          useCacheRefresh: os,
        };
        function bs(e, t, n, r) {
          (n =
            null === (n = n(r, (t = e.memoizedState))) || void 0 === n
              ? t
              : h({}, t, n)),
            (e.memoizedState = n),
            0 === e.lanes && (e.updateQueue.baseState = n);
        }
        vs.useEffectEvent = $o;
        var ws = {
          enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var r = qu(),
              a = vi(r);
            (a.payload = t),
              void 0 !== n && null !== n && (a.callback = n),
              null !== (t = bi(e, a, r)) && (Xu(t, e, r), wi(t, e, r));
          },
          enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var r = qu(),
              a = vi(r);
            (a.tag = 1),
              (a.payload = t),
              void 0 !== n && null !== n && (a.callback = n),
              null !== (t = bi(e, a, r)) && (Xu(t, e, r), wi(t, e, r));
          },
          enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = qu(),
              r = vi(n);
            (r.tag = 2),
              void 0 !== t && null !== t && (r.callback = t),
              null !== (t = bi(e, r, n)) && (Xu(t, e, n), wi(t, e, n));
          },
        };
        function xs(e, t, n, r, a, i, o) {
          return "function" === typeof (e = e.stateNode).shouldComponentUpdate
            ? e.shouldComponentUpdate(r, i, o)
            : !t.prototype ||
                !t.prototype.isPureReactComponent ||
                !Jn(n, r) ||
                !Jn(a, i);
        }
        function ks(e, t, n, r) {
          (e = t.state),
            "function" === typeof t.componentWillReceiveProps &&
              t.componentWillReceiveProps(n, r),
            "function" === typeof t.UNSAFE_componentWillReceiveProps &&
              t.UNSAFE_componentWillReceiveProps(n, r),
            t.state !== e && ws.enqueueReplaceState(t, t.state, null);
        }
        function Ss(e, t) {
          var n = t;
          if ("ref" in t)
            for (var r in ((n = {}), t)) "ref" !== r && (n[r] = t[r]);
          if ((e = e.defaultProps))
            for (var a in (n === t && (n = h({}, n)), e))
              void 0 === n[a] && (n[a] = e[a]);
          return n;
        }
        function Es(e) {
          Pr(e);
        }
        function Ts(e) {
          console.error(e);
        }
        function Ps(e) {
          Pr(e);
        }
        function Cs(e, t) {
          try {
            (0, e.onUncaughtError)(t.value, { componentStack: t.stack });
          } catch (n) {
            setTimeout(function () {
              throw n;
            });
          }
        }
        function As(e, t, n) {
          try {
            (0, e.onCaughtError)(n.value, {
              componentStack: n.stack,
              errorBoundary: 1 === t.tag ? t.stateNode : null,
            });
          } catch (r) {
            setTimeout(function () {
              throw r;
            });
          }
        }
        function Ns(e, t, n) {
          return (
            ((n = vi(n)).tag = 3),
            (n.payload = { element: null }),
            (n.callback = function () {
              Cs(e, t);
            }),
            n
          );
        }
        function Ms(e) {
          return ((e = vi(e)).tag = 3), e;
        }
        function Ls(e, t, n, r) {
          var a = n.type.getDerivedStateFromError;
          if ("function" === typeof a) {
            var i = r.value;
            (e.payload = function () {
              return a(i);
            }),
              (e.callback = function () {
                As(t, n, r);
              });
          }
          var o = n.stateNode;
          null !== o &&
            "function" === typeof o.componentDidCatch &&
            (e.callback = function () {
              As(t, n, r),
                "function" !== typeof a &&
                  (null === _u ? (_u = new Set([this])) : _u.add(this));
              var e = r.stack;
              this.componentDidCatch(r.value, {
                componentStack: null !== e ? e : "",
              });
            });
        }
        var Ds = Error(o(461)),
          Rs = !1;
        function zs(e, t, n, r) {
          t.child = null === e ? pi(t, null, n, r) : hi(t, e.child, n, r);
        }
        function js(e, t, n, r, a) {
          n = n.render;
          var i = t.ref;
          if ("ref" in r) {
            var o = {};
            for (var s in r) "ref" !== s && (o[s] = r[s]);
          } else o = r;
          return (
            La(t),
            (r = eo(e, t, n, o, i, a)),
            (s = ao()),
            null === e || Rs
              ? (da && s && oa(t), (t.flags |= 1), zs(e, t, r, a), t.child)
              : (io(e, t, a), al(e, t, a))
          );
        }
        function _s(e, t, n, r, a) {
          if (null === e) {
            var i = n.type;
            return "function" !== typeof i ||
              Vr(i) ||
              void 0 !== i.defaultProps ||
              null !== n.compare
              ? (((e = Ur(n.type, null, r, t, t.mode, a)).ref = t.ref),
                (e.return = t),
                (t.child = e))
              : ((t.tag = 15), (t.type = i), Fs(e, t, i, r, a));
          }
          if (((i = e.child), !il(e, a))) {
            var o = i.memoizedProps;
            if (
              (n = null !== (n = n.compare) ? n : Jn)(o, r) &&
              e.ref === t.ref
            )
              return al(e, t, a);
          }
          return (
            (t.flags |= 1),
            ((e = Br(i, r)).ref = t.ref),
            (e.return = t),
            (t.child = e)
          );
        }
        function Fs(e, t, n, r, a) {
          if (null !== e) {
            var i = e.memoizedProps;
            if (Jn(i, r) && e.ref === t.ref) {
              if (((Rs = !1), (t.pendingProps = r = i), !il(e, a)))
                return (t.lanes = e.lanes), al(e, t, a);
              0 !== (131072 & e.flags) && (Rs = !0);
            }
          }
          return Hs(e, t, n, r, a);
        }
        function Os(e, t, n, r) {
          var a = r.children,
            i = null !== e ? e.memoizedState : null;
          if (
            (null === e &&
              null === t.stateNode &&
              (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null,
              }),
            "hidden" === r.mode)
          ) {
            if (0 !== (128 & t.flags)) {
              if (((i = null !== i ? i.baseLanes | n : n), null !== e)) {
                for (r = t.child = e.child, a = 0; null !== r; )
                  (a = a | r.lanes | r.childLanes), (r = r.sibling);
                r = a & ~i;
              } else (r = 0), (t.child = null);
              return Bs(e, t, i, n, r);
            }
            if (0 === (536870912 & n))
              return (
                (r = t.lanes = 536870912),
                Bs(e, t, null !== i ? i.baseLanes | n : n, n, r)
              );
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
              null !== e && Ka(0, null !== i ? i.cachePool : null),
              null !== i ? Ni(t, i) : Mi(),
              _i(t);
          } else
            null !== i
              ? (Ka(0, i.cachePool), Ni(t, i), Fi(), (t.memoizedState = null))
              : (null !== e && Ka(0, null), Mi(), Fi());
          return zs(e, t, a, n), t.child;
        }
        function Vs(e, t) {
          return (
            (null !== e && 22 === e.tag) ||
              null !== t.stateNode ||
              (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null,
              }),
            t.sibling
          );
        }
        function Bs(e, t, n, r, a) {
          var i = Xa();
          return (
            (i = null === i ? null : { parent: Oa._currentValue, pool: i }),
            (t.memoizedState = { baseLanes: n, cachePool: i }),
            null !== e && Ka(0, null),
            Mi(),
            _i(t),
            null !== e && Na(e, t, r, !0),
            (t.childLanes = a),
            null
          );
        }
        function Is(e, t) {
          return (
            ((t = Js({ mode: t.mode, children: t.children }, e.mode)).ref =
              e.ref),
            (e.child = t),
            (t.return = e),
            t
          );
        }
        function Us(e, t, n) {
          return (
            hi(t, e.child, null, n),
            ((e = Is(t, t.pendingProps)).flags |= 2),
            Oi(t),
            (t.memoizedState = null),
            e
          );
        }
        function $s(e, t) {
          var n = t.ref;
          if (null === n) null !== e && null !== e.ref && (t.flags |= 4194816);
          else {
            if ("function" !== typeof n && "object" !== typeof n)
              throw Error(o(284));
            (null !== e && e.ref === n) || (t.flags |= 4194816);
          }
        }
        function Hs(e, t, n, r, a) {
          return (
            La(t),
            (n = eo(e, t, n, r, void 0, a)),
            (r = ao()),
            null === e || Rs
              ? (da && r && oa(t), (t.flags |= 1), zs(e, t, n, a), t.child)
              : (io(e, t, a), al(e, t, a))
          );
        }
        function Ws(e, t, n, r, a, i) {
          return (
            La(t),
            (t.updateQueue = null),
            (n = no(t, r, n, a)),
            to(e),
            (r = ao()),
            null === e || Rs
              ? (da && r && oa(t), (t.flags |= 1), zs(e, t, n, i), t.child)
              : (io(e, t, i), al(e, t, i))
          );
        }
        function qs(e, t, n, r, a) {
          if ((La(t), null === t.stateNode)) {
            var i = _r,
              o = n.contextType;
            "object" === typeof o && null !== o && (i = Da(o)),
              (i = new n(r, i)),
              (t.memoizedState =
                null !== i.state && void 0 !== i.state ? i.state : null),
              (i.updater = ws),
              (t.stateNode = i),
              (i._reactInternals = t),
              ((i = t.stateNode).props = r),
              (i.state = t.memoizedState),
              (i.refs = {}),
              gi(t),
              (o = n.contextType),
              (i.context = "object" === typeof o && null !== o ? Da(o) : _r),
              (i.state = t.memoizedState),
              "function" === typeof (o = n.getDerivedStateFromProps) &&
                (bs(t, n, o, r), (i.state = t.memoizedState)),
              "function" === typeof n.getDerivedStateFromProps ||
                "function" === typeof i.getSnapshotBeforeUpdate ||
                ("function" !== typeof i.UNSAFE_componentWillMount &&
                  "function" !== typeof i.componentWillMount) ||
                ((o = i.state),
                "function" === typeof i.componentWillMount &&
                  i.componentWillMount(),
                "function" === typeof i.UNSAFE_componentWillMount &&
                  i.UNSAFE_componentWillMount(),
                o !== i.state && ws.enqueueReplaceState(i, i.state, null),
                Ei(t, r, i, a),
                Si(),
                (i.state = t.memoizedState)),
              "function" === typeof i.componentDidMount && (t.flags |= 4194308),
              (r = !0);
          } else if (null === e) {
            i = t.stateNode;
            var s = t.memoizedProps,
              l = Ss(n, s);
            i.props = l;
            var u = i.context,
              c = n.contextType;
            (o = _r), "object" === typeof c && null !== c && (o = Da(c));
            var d = n.getDerivedStateFromProps;
            (c =
              "function" === typeof d ||
              "function" === typeof i.getSnapshotBeforeUpdate),
              (s = t.pendingProps !== s),
              c ||
                ("function" !== typeof i.UNSAFE_componentWillReceiveProps &&
                  "function" !== typeof i.componentWillReceiveProps) ||
                ((s || u !== o) && ks(t, i, r, o)),
              (mi = !1);
            var f = t.memoizedState;
            (i.state = f),
              Ei(t, r, i, a),
              Si(),
              (u = t.memoizedState),
              s || f !== u || mi
                ? ("function" === typeof d &&
                    (bs(t, n, d, r), (u = t.memoizedState)),
                  (l = mi || xs(t, n, l, r, f, u, o))
                    ? (c ||
                        ("function" !== typeof i.UNSAFE_componentWillMount &&
                          "function" !== typeof i.componentWillMount) ||
                        ("function" === typeof i.componentWillMount &&
                          i.componentWillMount(),
                        "function" === typeof i.UNSAFE_componentWillMount &&
                          i.UNSAFE_componentWillMount()),
                      "function" === typeof i.componentDidMount &&
                        (t.flags |= 4194308))
                    : ("function" === typeof i.componentDidMount &&
                        (t.flags |= 4194308),
                      (t.memoizedProps = r),
                      (t.memoizedState = u)),
                  (i.props = r),
                  (i.state = u),
                  (i.context = o),
                  (r = l))
                : ("function" === typeof i.componentDidMount &&
                    (t.flags |= 4194308),
                  (r = !1));
          } else {
            (i = t.stateNode),
              yi(e, t),
              (c = Ss(n, (o = t.memoizedProps))),
              (i.props = c),
              (d = t.pendingProps),
              (f = i.context),
              (u = n.contextType),
              (l = _r),
              "object" === typeof u && null !== u && (l = Da(u)),
              (u =
                "function" === typeof (s = n.getDerivedStateFromProps) ||
                "function" === typeof i.getSnapshotBeforeUpdate) ||
                ("function" !== typeof i.UNSAFE_componentWillReceiveProps &&
                  "function" !== typeof i.componentWillReceiveProps) ||
                ((o !== d || f !== l) && ks(t, i, r, l)),
              (mi = !1),
              (f = t.memoizedState),
              (i.state = f),
              Ei(t, r, i, a),
              Si();
            var h = t.memoizedState;
            o !== d ||
            f !== h ||
            mi ||
            (null !== e && null !== e.dependencies && Ma(e.dependencies))
              ? ("function" === typeof s &&
                  (bs(t, n, s, r), (h = t.memoizedState)),
                (c =
                  mi ||
                  xs(t, n, c, r, f, h, l) ||
                  (null !== e && null !== e.dependencies && Ma(e.dependencies)))
                  ? (u ||
                      ("function" !== typeof i.UNSAFE_componentWillUpdate &&
                        "function" !== typeof i.componentWillUpdate) ||
                      ("function" === typeof i.componentWillUpdate &&
                        i.componentWillUpdate(r, h, l),
                      "function" === typeof i.UNSAFE_componentWillUpdate &&
                        i.UNSAFE_componentWillUpdate(r, h, l)),
                    "function" === typeof i.componentDidUpdate &&
                      (t.flags |= 4),
                    "function" === typeof i.getSnapshotBeforeUpdate &&
                      (t.flags |= 1024))
                  : ("function" !== typeof i.componentDidUpdate ||
                      (o === e.memoizedProps && f === e.memoizedState) ||
                      (t.flags |= 4),
                    "function" !== typeof i.getSnapshotBeforeUpdate ||
                      (o === e.memoizedProps && f === e.memoizedState) ||
                      (t.flags |= 1024),
                    (t.memoizedProps = r),
                    (t.memoizedState = h)),
                (i.props = r),
                (i.state = h),
                (i.context = l),
                (r = c))
              : ("function" !== typeof i.componentDidUpdate ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                "function" !== typeof i.getSnapshotBeforeUpdate ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (r = !1));
          }
          return (
            (i = r),
            $s(e, t),
            (r = 0 !== (128 & t.flags)),
            i || r
              ? ((i = t.stateNode),
                (n =
                  r && "function" !== typeof n.getDerivedStateFromError
                    ? null
                    : i.render()),
                (t.flags |= 1),
                null !== e && r
                  ? ((t.child = hi(t, e.child, null, a)),
                    (t.child = hi(t, null, n, a)))
                  : zs(e, t, n, a),
                (t.memoizedState = i.state),
                (e = t.child))
              : (e = al(e, t, a)),
            e
          );
        }
        function Ys(e, t, n, r) {
          return ba(), (t.flags |= 256), zs(e, t, n, r), t.child;
        }
        var Xs = {
          dehydrated: null,
          treeContext: null,
          retryLane: 0,
          hydrationErrors: null,
        };
        function Ks(e) {
          return { baseLanes: e, cachePool: Qa() };
        }
        function Qs(e, t, n) {
          return (e = null !== e ? e.childLanes & ~n : 0), t && (e |= Cu), e;
        }
        function Gs(e, t, n) {
          var r,
            a = t.pendingProps,
            i = !1,
            s = 0 !== (128 & t.flags);
          if (
            ((r = s) ||
              (r =
                (null === e || null !== e.memoizedState) &&
                0 !== (2 & Vi.current)),
            r && ((i = !0), (t.flags &= -129)),
            (r = 0 !== (32 & t.flags)),
            (t.flags &= -33),
            null === e)
          ) {
            if (da) {
              if (
                (i ? zi(t) : Fi(),
                (e = ca)
                  ? null !==
                      (e =
                        null !== (e = Md(e, ha)) && "&" !== e.data
                          ? e
                          : null) &&
                    ((t.memoizedState = {
                      dehydrated: e,
                      treeContext:
                        null !== ta ? { id: na, overflow: ra } : null,
                      retryLane: 536870912,
                      hydrationErrors: null,
                    }),
                    ((n = Wr(e)).return = t),
                    (t.child = n),
                    (ua = t),
                    (ca = null))
                  : (e = null),
                null === e)
              )
                throw ma(t);
              return Dd(e) ? (t.lanes = 32) : (t.lanes = 536870912), null;
            }
            var l = a.children;
            return (
              (a = a.fallback),
              i
                ? (Fi(),
                  (l = Js({ mode: "hidden", children: l }, (i = t.mode))),
                  (a = $r(a, i, n, null)),
                  (l.return = t),
                  (a.return = t),
                  (l.sibling = a),
                  (t.child = l),
                  ((a = t.child).memoizedState = Ks(n)),
                  (a.childLanes = Qs(e, r, n)),
                  (t.memoizedState = Xs),
                  Vs(null, a))
                : (zi(t), Zs(t, l))
            );
          }
          var u = e.memoizedState;
          if (null !== u && null !== (l = u.dehydrated)) {
            if (s)
              256 & t.flags
                ? (zi(t), (t.flags &= -257), (t = el(e, t, n)))
                : null !== t.memoizedState
                ? (Fi(), (t.child = e.child), (t.flags |= 128), (t = null))
                : (Fi(),
                  (l = a.fallback),
                  (i = t.mode),
                  (a = Js({ mode: "visible", children: a.children }, i)),
                  ((l = $r(l, i, n, null)).flags |= 2),
                  (a.return = t),
                  (l.return = t),
                  (a.sibling = l),
                  (t.child = a),
                  hi(t, e.child, null, n),
                  ((a = t.child).memoizedState = Ks(n)),
                  (a.childLanes = Qs(e, r, n)),
                  (t.memoizedState = Xs),
                  (t = Vs(null, a)));
            else if ((zi(t), Dd(l))) {
              if ((r = l.nextSibling && l.nextSibling.dataset)) var c = r.dgst;
              (r = c),
                ((a = Error(o(419))).stack = ""),
                (a.digest = r),
                xa({ value: a, source: null, stack: null }),
                (t = el(e, t, n));
            } else if (
              (Rs || Na(e, t, n, !1), (r = 0 !== (n & e.childLanes)), Rs || r)
            ) {
              if (
                null !== (r = pu) &&
                0 !== (a = je(r, n)) &&
                a !== u.retryLane
              )
                throw ((u.retryLane = a), Rr(e, a), Xu(r, e, a), Ds);
              Ld(l) || oc(), (t = el(e, t, n));
            } else
              Ld(l)
                ? ((t.flags |= 192), (t.child = e.child), (t = null))
                : ((e = u.treeContext),
                  (ca = Rd(l.nextSibling)),
                  (ua = t),
                  (da = !0),
                  (fa = null),
                  (ha = !1),
                  null !== e && la(t, e),
                  ((t = Zs(t, a.children)).flags |= 4096));
            return t;
          }
          return i
            ? (Fi(),
              (l = a.fallback),
              (i = t.mode),
              (c = (u = e.child).sibling),
              ((a = Br(u, {
                mode: "hidden",
                children: a.children,
              })).subtreeFlags = 65011712 & u.subtreeFlags),
              null !== c
                ? (l = Br(c, l))
                : ((l = $r(l, i, n, null)).flags |= 2),
              (l.return = t),
              (a.return = t),
              (a.sibling = l),
              (t.child = a),
              Vs(null, a),
              (a = t.child),
              null === (l = e.child.memoizedState)
                ? (l = Ks(n))
                : (null !== (i = l.cachePool)
                    ? ((u = Oa._currentValue),
                      (i = i.parent !== u ? { parent: u, pool: u } : i))
                    : (i = Qa()),
                  (l = { baseLanes: l.baseLanes | n, cachePool: i })),
              (a.memoizedState = l),
              (a.childLanes = Qs(e, r, n)),
              (t.memoizedState = Xs),
              Vs(e.child, a))
            : (zi(t),
              (e = (n = e.child).sibling),
              ((n = Br(n, { mode: "visible", children: a.children })).return =
                t),
              (n.sibling = null),
              null !== e &&
                (null === (r = t.deletions)
                  ? ((t.deletions = [e]), (t.flags |= 16))
                  : r.push(e)),
              (t.child = n),
              (t.memoizedState = null),
              n);
        }
        function Zs(e, t) {
          return (
            ((t = Js({ mode: "visible", children: t }, e.mode)).return = e),
            (e.child = t)
          );
        }
        function Js(e, t) {
          return ((e = Or(22, e, null, t)).lanes = 0), e;
        }
        function el(e, t, n) {
          return (
            hi(t, e.child, null, n),
            ((e = Zs(t, t.pendingProps.children)).flags |= 2),
            (t.memoizedState = null),
            e
          );
        }
        function tl(e, t, n) {
          e.lanes |= t;
          var r = e.alternate;
          null !== r && (r.lanes |= t), Ca(e.return, t, n);
        }
        function nl(e, t, n, r, a, i) {
          var o = e.memoizedState;
          null === o
            ? (e.memoizedState = {
                isBackwards: t,
                rendering: null,
                renderingStartTime: 0,
                last: r,
                tail: n,
                tailMode: a,
                treeForkCount: i,
              })
            : ((o.isBackwards = t),
              (o.rendering = null),
              (o.renderingStartTime = 0),
              (o.last = r),
              (o.tail = n),
              (o.tailMode = a),
              (o.treeForkCount = i));
        }
        function rl(e, t, n) {
          var r = t.pendingProps,
            a = r.revealOrder,
            i = r.tail;
          r = r.children;
          var o = Vi.current,
            s = 0 !== (2 & o);
          if (
            (s ? ((o = (1 & o) | 2), (t.flags |= 128)) : (o &= 1),
            I(Vi, o),
            zs(e, t, r, n),
            (r = da ? Zr : 0),
            !s && null !== e && 0 !== (128 & e.flags))
          )
            e: for (e = t.child; null !== e; ) {
              if (13 === e.tag) null !== e.memoizedState && tl(e, n, t);
              else if (19 === e.tag) tl(e, n, t);
              else if (null !== e.child) {
                (e.child.return = e), (e = e.child);
                continue;
              }
              if (e === t) break e;
              for (; null === e.sibling; ) {
                if (null === e.return || e.return === t) break e;
                e = e.return;
              }
              (e.sibling.return = e.return), (e = e.sibling);
            }
          switch (a) {
            case "forwards":
              for (n = t.child, a = null; null !== n; )
                null !== (e = n.alternate) && null === Bi(e) && (a = n),
                  (n = n.sibling);
              null === (n = a)
                ? ((a = t.child), (t.child = null))
                : ((a = n.sibling), (n.sibling = null)),
                nl(t, !1, a, n, i, r);
              break;
            case "backwards":
            case "unstable_legacy-backwards":
              for (n = null, a = t.child, t.child = null; null !== a; ) {
                if (null !== (e = a.alternate) && null === Bi(e)) {
                  t.child = a;
                  break;
                }
                (e = a.sibling), (a.sibling = n), (n = a), (a = e);
              }
              nl(t, !0, n, null, i, r);
              break;
            case "together":
              nl(t, !1, null, null, void 0, r);
              break;
            default:
              t.memoizedState = null;
          }
          return t.child;
        }
        function al(e, t, n) {
          if (
            (null !== e && (t.dependencies = e.dependencies),
            (Eu |= t.lanes),
            0 === (n & t.childLanes))
          ) {
            if (null === e) return null;
            if ((Na(e, t, n, !1), 0 === (n & t.childLanes))) return null;
          }
          if (null !== e && t.child !== e.child) throw Error(o(153));
          if (null !== t.child) {
            for (
              n = Br((e = t.child), e.pendingProps), t.child = n, n.return = t;
              null !== e.sibling;

            )
              (e = e.sibling),
                ((n = n.sibling = Br(e, e.pendingProps)).return = t);
            n.sibling = null;
          }
          return t.child;
        }
        function il(e, t) {
          return (
            0 !== (e.lanes & t) || !(null === (e = e.dependencies) || !Ma(e))
          );
        }
        function ol(e, t, n) {
          if (null !== e)
            if (e.memoizedProps !== t.pendingProps) Rs = !0;
            else {
              if (!il(e, n) && 0 === (128 & t.flags))
                return (
                  (Rs = !1),
                  (function (e, t, n) {
                    switch (t.tag) {
                      case 3:
                        X(t, t.stateNode.containerInfo),
                          Ta(0, Oa, e.memoizedState.cache),
                          ba();
                        break;
                      case 27:
                      case 5:
                        Q(t);
                        break;
                      case 4:
                        X(t, t.stateNode.containerInfo);
                        break;
                      case 10:
                        Ta(0, t.type, t.memoizedProps.value);
                        break;
                      case 31:
                        if (null !== t.memoizedState)
                          return (t.flags |= 128), ji(t), null;
                        break;
                      case 13:
                        var r = t.memoizedState;
                        if (null !== r)
                          return null !== r.dehydrated
                            ? (zi(t), (t.flags |= 128), null)
                            : 0 !== (n & t.child.childLanes)
                            ? Gs(e, t, n)
                            : (zi(t),
                              null !== (e = al(e, t, n)) ? e.sibling : null);
                        zi(t);
                        break;
                      case 19:
                        var a = 0 !== (128 & e.flags);
                        if (
                          ((r = 0 !== (n & t.childLanes)) ||
                            (Na(e, t, n, !1), (r = 0 !== (n & t.childLanes))),
                          a)
                        ) {
                          if (r) return rl(e, t, n);
                          t.flags |= 128;
                        }
                        if (
                          (null !== (a = t.memoizedState) &&
                            ((a.rendering = null),
                            (a.tail = null),
                            (a.lastEffect = null)),
                          I(Vi, Vi.current),
                          r)
                        )
                          break;
                        return null;
                      case 22:
                        return (t.lanes = 0), Os(e, t, n, t.pendingProps);
                      case 24:
                        Ta(0, Oa, e.memoizedState.cache);
                    }
                    return al(e, t, n);
                  })(e, t, n)
                );
              Rs = 0 !== (131072 & e.flags);
            }
          else (Rs = !1), da && 0 !== (1048576 & t.flags) && ia(t, Zr, t.index);
          switch (((t.lanes = 0), t.tag)) {
            case 16:
              e: {
                var r = t.pendingProps;
                if (
                  ((e = ri(t.elementType)),
                  (t.type = e),
                  "function" !== typeof e)
                ) {
                  if (void 0 !== e && null !== e) {
                    var a = e.$$typeof;
                    if (a === k) {
                      (t.tag = 11), (t = js(null, t, e, r, n));
                      break e;
                    }
                    if (a === T) {
                      (t.tag = 14), (t = _s(null, t, e, r, n));
                      break e;
                    }
                  }
                  throw ((t = D(e) || e), Error(o(306, t, "")));
                }
                Vr(e)
                  ? ((r = Ss(e, r)), (t.tag = 1), (t = qs(null, t, e, r, n)))
                  : ((t.tag = 0), (t = Hs(null, t, e, r, n)));
              }
              return t;
            case 0:
              return Hs(e, t, t.type, t.pendingProps, n);
            case 1:
              return qs(e, t, (r = t.type), (a = Ss(r, t.pendingProps)), n);
            case 3:
              e: {
                if ((X(t, t.stateNode.containerInfo), null === e))
                  throw Error(o(387));
                r = t.pendingProps;
                var i = t.memoizedState;
                (a = i.element), yi(e, t), Ei(t, r, null, n);
                var s = t.memoizedState;
                if (
                  ((r = s.cache),
                  Ta(0, Oa, r),
                  r !== i.cache && Aa(t, [Oa], n, !0),
                  Si(),
                  (r = s.element),
                  i.isDehydrated)
                ) {
                  if (
                    ((i = { element: r, isDehydrated: !1, cache: s.cache }),
                    (t.updateQueue.baseState = i),
                    (t.memoizedState = i),
                    256 & t.flags)
                  ) {
                    t = Ys(e, t, r, n);
                    break e;
                  }
                  if (r !== a) {
                    xa((a = Xr(Error(o(424)), t))), (t = Ys(e, t, r, n));
                    break e;
                  }
                  if (9 === (e = t.stateNode.containerInfo).nodeType)
                    e = e.body;
                  else e = "HTML" === e.nodeName ? e.ownerDocument.body : e;
                  for (
                    ca = Rd(e.firstChild),
                      ua = t,
                      da = !0,
                      fa = null,
                      ha = !0,
                      n = pi(t, null, r, n),
                      t.child = n;
                    n;

                  )
                    (n.flags = (-3 & n.flags) | 4096), (n = n.sibling);
                } else {
                  if ((ba(), r === a)) {
                    t = al(e, t, n);
                    break e;
                  }
                  zs(e, t, r, n);
                }
                t = t.child;
              }
              return t;
            case 26:
              return (
                $s(e, t),
                null === e
                  ? (n = Wd(t.type, null, t.pendingProps, null))
                    ? (t.memoizedState = n)
                    : da ||
                      ((n = t.type),
                      (e = t.pendingProps),
                      ((r = gd(q.current).createElement(n))[Ie] = t),
                      (r[Ue] = e),
                      fd(r, n, e),
                      et(r),
                      (t.stateNode = r))
                  : (t.memoizedState = Wd(
                      t.type,
                      e.memoizedProps,
                      t.pendingProps,
                      e.memoizedState
                    )),
                null
              );
            case 27:
              return (
                Q(t),
                null === e &&
                  da &&
                  ((r = t.stateNode = Fd(t.type, t.pendingProps, q.current)),
                  (ua = t),
                  (ha = !0),
                  (a = ca),
                  Pd(t.type) ? ((zd = a), (ca = Rd(r.firstChild))) : (ca = a)),
                zs(e, t, t.pendingProps.children, n),
                $s(e, t),
                null === e && (t.flags |= 4194304),
                t.child
              );
            case 5:
              return (
                null === e &&
                  da &&
                  ((a = r = ca) &&
                    (null !==
                    (r = (function (e, t, n, r) {
                      for (; 1 === e.nodeType; ) {
                        var a = n;
                        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                          if (
                            !r &&
                            ("INPUT" !== e.nodeName || "hidden" !== e.type)
                          )
                            break;
                        } else if (r) {
                          if (!e[Xe])
                            switch (t) {
                              case "meta":
                                if (!e.hasAttribute("itemprop")) break;
                                return e;
                              case "link":
                                if (
                                  "stylesheet" ===
                                    (i = e.getAttribute("rel")) &&
                                  e.hasAttribute("data-precedence")
                                )
                                  break;
                                if (
                                  i !== a.rel ||
                                  e.getAttribute("href") !==
                                    (null == a.href || "" === a.href
                                      ? null
                                      : a.href) ||
                                  e.getAttribute("crossorigin") !==
                                    (null == a.crossOrigin
                                      ? null
                                      : a.crossOrigin) ||
                                  e.getAttribute("title") !==
                                    (null == a.title ? null : a.title)
                                )
                                  break;
                                return e;
                              case "style":
                                if (e.hasAttribute("data-precedence")) break;
                                return e;
                              case "script":
                                if (
                                  ((i = e.getAttribute("src")) !==
                                    (null == a.src ? null : a.src) ||
                                    e.getAttribute("type") !==
                                      (null == a.type ? null : a.type) ||
                                    e.getAttribute("crossorigin") !==
                                      (null == a.crossOrigin
                                        ? null
                                        : a.crossOrigin)) &&
                                  i &&
                                  e.hasAttribute("async") &&
                                  !e.hasAttribute("itemprop")
                                )
                                  break;
                                return e;
                              default:
                                return e;
                            }
                        } else {
                          if ("input" !== t || "hidden" !== e.type) return e;
                          var i = null == a.name ? null : "" + a.name;
                          if (
                            "hidden" === a.type &&
                            e.getAttribute("name") === i
                          )
                            return e;
                        }
                        if (null === (e = Rd(e.nextSibling))) break;
                      }
                      return null;
                    })(r, t.type, t.pendingProps, ha))
                      ? ((t.stateNode = r),
                        (ua = t),
                        (ca = Rd(r.firstChild)),
                        (ha = !1),
                        (a = !0))
                      : (a = !1)),
                  a || ma(t)),
                Q(t),
                (a = t.type),
                (i = t.pendingProps),
                (s = null !== e ? e.memoizedProps : null),
                (r = i.children),
                bd(a, i)
                  ? (r = null)
                  : null !== s && bd(a, s) && (t.flags |= 32),
                null !== t.memoizedState &&
                  ((a = eo(e, t, ro, null, null, n)), (df._currentValue = a)),
                $s(e, t),
                zs(e, t, r, n),
                t.child
              );
            case 6:
              return (
                null === e &&
                  da &&
                  ((e = n = ca) &&
                    (null !==
                    (n = (function (e, t, n) {
                      if ("" === t) return null;
                      for (; 3 !== e.nodeType; ) {
                        if (
                          (1 !== e.nodeType ||
                            "INPUT" !== e.nodeName ||
                            "hidden" !== e.type) &&
                          !n
                        )
                          return null;
                        if (null === (e = Rd(e.nextSibling))) return null;
                      }
                      return e;
                    })(n, t.pendingProps, ha))
                      ? ((t.stateNode = n), (ua = t), (ca = null), (e = !0))
                      : (e = !1)),
                  e || ma(t)),
                null
              );
            case 13:
              return Gs(e, t, n);
            case 4:
              return (
                X(t, t.stateNode.containerInfo),
                (r = t.pendingProps),
                null === e ? (t.child = hi(t, null, r, n)) : zs(e, t, r, n),
                t.child
              );
            case 11:
              return js(e, t, t.type, t.pendingProps, n);
            case 7:
              return zs(e, t, t.pendingProps, n), t.child;
            case 8:
            case 12:
              return zs(e, t, t.pendingProps.children, n), t.child;
            case 10:
              return (
                (r = t.pendingProps),
                Ta(0, t.type, r.value),
                zs(e, t, r.children, n),
                t.child
              );
            case 9:
              return (
                (a = t.type._context),
                (r = t.pendingProps.children),
                La(t),
                (r = r((a = Da(a)))),
                (t.flags |= 1),
                zs(e, t, r, n),
                t.child
              );
            case 14:
              return _s(e, t, t.type, t.pendingProps, n);
            case 15:
              return Fs(e, t, t.type, t.pendingProps, n);
            case 19:
              return rl(e, t, n);
            case 31:
              return (function (e, t, n) {
                var r = t.pendingProps,
                  a = 0 !== (128 & t.flags);
                if (((t.flags &= -129), null === e)) {
                  if (da) {
                    if ("hidden" === r.mode)
                      return (e = Is(t, r)), (t.lanes = 536870912), Vs(null, e);
                    if (
                      (ji(t),
                      (e = ca)
                        ? null !==
                            (e =
                              null !== (e = Md(e, ha)) && "&" === e.data
                                ? e
                                : null) &&
                          ((t.memoizedState = {
                            dehydrated: e,
                            treeContext:
                              null !== ta ? { id: na, overflow: ra } : null,
                            retryLane: 536870912,
                            hydrationErrors: null,
                          }),
                          ((n = Wr(e)).return = t),
                          (t.child = n),
                          (ua = t),
                          (ca = null))
                        : (e = null),
                      null === e)
                    )
                      throw ma(t);
                    return (t.lanes = 536870912), null;
                  }
                  return Is(t, r);
                }
                var i = e.memoizedState;
                if (null !== i) {
                  var s = i.dehydrated;
                  if ((ji(t), a))
                    if (256 & t.flags) (t.flags &= -257), (t = Us(e, t, n));
                    else {
                      if (null === t.memoizedState) throw Error(o(558));
                      (t.child = e.child), (t.flags |= 128), (t = null);
                    }
                  else if (
                    (Rs || Na(e, t, n, !1),
                    (a = 0 !== (n & e.childLanes)),
                    Rs || a)
                  ) {
                    if (
                      null !== (r = pu) &&
                      0 !== (s = je(r, n)) &&
                      s !== i.retryLane
                    )
                      throw ((i.retryLane = s), Rr(e, s), Xu(r, e, s), Ds);
                    oc(), (t = Us(e, t, n));
                  } else
                    (e = i.treeContext),
                      (ca = Rd(s.nextSibling)),
                      (ua = t),
                      (da = !0),
                      (fa = null),
                      (ha = !1),
                      null !== e && la(t, e),
                      ((t = Is(t, r)).flags |= 4096);
                  return t;
                }
                return (
                  ((e = Br(e.child, {
                    mode: r.mode,
                    children: r.children,
                  })).ref = t.ref),
                  (t.child = e),
                  (e.return = t),
                  e
                );
              })(e, t, n);
            case 22:
              return Os(e, t, n, t.pendingProps);
            case 24:
              return (
                La(t),
                (r = Da(Oa)),
                null === e
                  ? (null === (a = Xa()) &&
                      ((a = pu),
                      (i = Va()),
                      (a.pooledCache = i),
                      i.refCount++,
                      null !== i && (a.pooledCacheLanes |= n),
                      (a = i)),
                    (t.memoizedState = { parent: r, cache: a }),
                    gi(t),
                    Ta(0, Oa, a))
                  : (0 !== (e.lanes & n) &&
                      (yi(e, t), Ei(t, null, null, n), Si()),
                    (a = e.memoizedState),
                    (i = t.memoizedState),
                    a.parent !== r
                      ? ((a = { parent: r, cache: r }),
                        (t.memoizedState = a),
                        0 === t.lanes &&
                          (t.memoizedState = t.updateQueue.baseState = a),
                        Ta(0, Oa, r))
                      : ((r = i.cache),
                        Ta(0, Oa, r),
                        r !== a.cache && Aa(t, [Oa], n, !0))),
                zs(e, t, t.pendingProps.children, n),
                t.child
              );
            case 29:
              throw t.pendingProps;
          }
          throw Error(o(156, t.tag));
        }
        function sl(e) {
          e.flags |= 4;
        }
        function ll(e, t, n, r, a) {
          if (((t = 0 !== (32 & e.mode)) && (t = !1), t)) {
            if (((e.flags |= 16777216), (335544128 & a) === a))
              if (e.stateNode.complete) e.flags |= 8192;
              else {
                if (!rc()) throw ((ai = ei), Za);
                e.flags |= 8192;
              }
          } else e.flags &= -16777217;
        }
        function ul(e, t) {
          if ("stylesheet" !== t.type || 0 !== (4 & t.state.loading))
            e.flags &= -16777217;
          else if (((e.flags |= 16777216), !af(t))) {
            if (!rc()) throw ((ai = ei), Za);
            e.flags |= 8192;
          }
        }
        function cl(e, t) {
          null !== t && (e.flags |= 4),
            16384 & e.flags &&
              ((t = 22 !== e.tag ? Me() : 536870912),
              (e.lanes |= t),
              (Au |= t));
        }
        function dl(e, t) {
          if (!da)
            switch (e.tailMode) {
              case "hidden":
                t = e.tail;
                for (var n = null; null !== t; )
                  null !== t.alternate && (n = t), (t = t.sibling);
                null === n ? (e.tail = null) : (n.sibling = null);
                break;
              case "collapsed":
                n = e.tail;
                for (var r = null; null !== n; )
                  null !== n.alternate && (r = n), (n = n.sibling);
                null === r
                  ? t || null === e.tail
                    ? (e.tail = null)
                    : (e.tail.sibling = null)
                  : (r.sibling = null);
            }
        }
        function fl(e) {
          var t = null !== e.alternate && e.alternate.child === e.child,
            n = 0,
            r = 0;
          if (t)
            for (var a = e.child; null !== a; )
              (n |= a.lanes | a.childLanes),
                (r |= 65011712 & a.subtreeFlags),
                (r |= 65011712 & a.flags),
                (a.return = e),
                (a = a.sibling);
          else
            for (a = e.child; null !== a; )
              (n |= a.lanes | a.childLanes),
                (r |= a.subtreeFlags),
                (r |= a.flags),
                (a.return = e),
                (a = a.sibling);
          return (e.subtreeFlags |= r), (e.childLanes = n), t;
        }
        function hl(e, t, n) {
          var r = t.pendingProps;
          switch ((sa(t), t.tag)) {
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
            case 1:
              return fl(t), null;
            case 3:
              return (
                (n = t.stateNode),
                (r = null),
                null !== e && (r = e.memoizedState.cache),
                t.memoizedState.cache !== r && (t.flags |= 2048),
                Pa(Oa),
                K(),
                n.pendingContext &&
                  ((n.context = n.pendingContext), (n.pendingContext = null)),
                (null !== e && null !== e.child) ||
                  (va(t)
                    ? sl(t)
                    : null === e ||
                      (e.memoizedState.isDehydrated && 0 === (256 & t.flags)) ||
                      ((t.flags |= 1024), wa())),
                fl(t),
                null
              );
            case 26:
              var a = t.type,
                i = t.memoizedState;
              return (
                null === e
                  ? (sl(t),
                    null !== i ? (fl(t), ul(t, i)) : (fl(t), ll(t, a, 0, 0, n)))
                  : i
                  ? i !== e.memoizedState
                    ? (sl(t), fl(t), ul(t, i))
                    : (fl(t), (t.flags &= -16777217))
                  : ((e = e.memoizedProps) !== r && sl(t),
                    fl(t),
                    ll(t, a, 0, 0, n)),
                null
              );
            case 27:
              if (
                (G(t),
                (n = q.current),
                (a = t.type),
                null !== e && null != t.stateNode)
              )
                e.memoizedProps !== r && sl(t);
              else {
                if (!r) {
                  if (null === t.stateNode) throw Error(o(166));
                  return fl(t), null;
                }
                (e = H.current),
                  va(t) ? ga(t) : ((e = Fd(a, r, n)), (t.stateNode = e), sl(t));
              }
              return fl(t), null;
            case 5:
              if ((G(t), (a = t.type), null !== e && null != t.stateNode))
                e.memoizedProps !== r && sl(t);
              else {
                if (!r) {
                  if (null === t.stateNode) throw Error(o(166));
                  return fl(t), null;
                }
                if (((i = H.current), va(t))) ga(t);
                else {
                  var s = gd(q.current);
                  switch (i) {
                    case 1:
                      i = s.createElementNS("http://www.w3.org/2000/svg", a);
                      break;
                    case 2:
                      i = s.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        a
                      );
                      break;
                    default:
                      switch (a) {
                        case "svg":
                          i = s.createElementNS(
                            "http://www.w3.org/2000/svg",
                            a
                          );
                          break;
                        case "math":
                          i = s.createElementNS(
                            "http://www.w3.org/1998/Math/MathML",
                            a
                          );
                          break;
                        case "script":
                          ((i = s.createElement("div")).innerHTML =
                            "<script></script>"),
                            (i = i.removeChild(i.firstChild));
                          break;
                        case "select":
                          (i =
                            "string" === typeof r.is
                              ? s.createElement("select", { is: r.is })
                              : s.createElement("select")),
                            r.multiple
                              ? (i.multiple = !0)
                              : r.size && (i.size = r.size);
                          break;
                        default:
                          i =
                            "string" === typeof r.is
                              ? s.createElement(a, { is: r.is })
                              : s.createElement(a);
                      }
                  }
                  (i[Ie] = t), (i[Ue] = r);
                  e: for (s = t.child; null !== s; ) {
                    if (5 === s.tag || 6 === s.tag) i.appendChild(s.stateNode);
                    else if (4 !== s.tag && 27 !== s.tag && null !== s.child) {
                      (s.child.return = s), (s = s.child);
                      continue;
                    }
                    if (s === t) break e;
                    for (; null === s.sibling; ) {
                      if (null === s.return || s.return === t) break e;
                      s = s.return;
                    }
                    (s.sibling.return = s.return), (s = s.sibling);
                  }
                  t.stateNode = i;
                  e: switch ((fd(i, a, r), a)) {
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
                      r = !1;
                  }
                  r && sl(t);
                }
              }
              return (
                fl(t),
                ll(t, t.type, null === e || e.memoizedProps, t.pendingProps, n),
                null
              );
            case 6:
              if (e && null != t.stateNode) e.memoizedProps !== r && sl(t);
              else {
                if ("string" !== typeof r && null === t.stateNode)
                  throw Error(o(166));
                if (((e = q.current), va(t))) {
                  if (
                    ((e = t.stateNode),
                    (n = t.memoizedProps),
                    (r = null),
                    null !== (a = ua))
                  )
                    switch (a.tag) {
                      case 27:
                      case 5:
                        r = a.memoizedProps;
                    }
                  (e[Ie] = t),
                    (e = !!(
                      e.nodeValue === n ||
                      (null !== r && !0 === r.suppressHydrationWarning) ||
                      ud(e.nodeValue, n)
                    )) || ma(t, !0);
                } else
                  ((e = gd(e).createTextNode(r))[Ie] = t), (t.stateNode = e);
              }
              return fl(t), null;
            case 31:
              if (
                ((n = t.memoizedState), null === e || null !== e.memoizedState)
              ) {
                if (((r = va(t)), null !== n)) {
                  if (null === e) {
                    if (!r) throw Error(o(318));
                    if (
                      !(e =
                        null !== (e = t.memoizedState) ? e.dehydrated : null)
                    )
                      throw Error(o(557));
                    e[Ie] = t;
                  } else
                    ba(),
                      0 === (128 & t.flags) && (t.memoizedState = null),
                      (t.flags |= 4);
                  fl(t), (e = !1);
                } else
                  (n = wa()),
                    null !== e &&
                      null !== e.memoizedState &&
                      (e.memoizedState.hydrationErrors = n),
                    (e = !0);
                if (!e) return 256 & t.flags ? (Oi(t), t) : (Oi(t), null);
                if (0 !== (128 & t.flags)) throw Error(o(558));
              }
              return fl(t), null;
            case 13:
              if (
                ((r = t.memoizedState),
                null === e ||
                  (null !== e.memoizedState &&
                    null !== e.memoizedState.dehydrated))
              ) {
                if (((a = va(t)), null !== r && null !== r.dehydrated)) {
                  if (null === e) {
                    if (!a) throw Error(o(318));
                    if (
                      !(a =
                        null !== (a = t.memoizedState) ? a.dehydrated : null)
                    )
                      throw Error(o(317));
                    a[Ie] = t;
                  } else
                    ba(),
                      0 === (128 & t.flags) && (t.memoizedState = null),
                      (t.flags |= 4);
                  fl(t), (a = !1);
                } else
                  (a = wa()),
                    null !== e &&
                      null !== e.memoizedState &&
                      (e.memoizedState.hydrationErrors = a),
                    (a = !0);
                if (!a) return 256 & t.flags ? (Oi(t), t) : (Oi(t), null);
              }
              return (
                Oi(t),
                0 !== (128 & t.flags)
                  ? ((t.lanes = n), t)
                  : ((n = null !== r),
                    (e = null !== e && null !== e.memoizedState),
                    n &&
                      ((a = null),
                      null !== (r = t.child).alternate &&
                        null !== r.alternate.memoizedState &&
                        null !== r.alternate.memoizedState.cachePool &&
                        (a = r.alternate.memoizedState.cachePool.pool),
                      (i = null),
                      null !== r.memoizedState &&
                        null !== r.memoizedState.cachePool &&
                        (i = r.memoizedState.cachePool.pool),
                      i !== a && (r.flags |= 2048)),
                    n !== e && n && (t.child.flags |= 8192),
                    cl(t, t.updateQueue),
                    fl(t),
                    null)
              );
            case 4:
              return (
                K(), null === e && Jc(t.stateNode.containerInfo), fl(t), null
              );
            case 10:
              return Pa(t.type), fl(t), null;
            case 19:
              if ((B(Vi), null === (r = t.memoizedState))) return fl(t), null;
              if (((a = 0 !== (128 & t.flags)), null === (i = r.rendering)))
                if (a) dl(r, !1);
                else {
                  if (0 !== Su || (null !== e && 0 !== (128 & e.flags)))
                    for (e = t.child; null !== e; ) {
                      if (null !== (i = Bi(e))) {
                        for (
                          t.flags |= 128,
                            dl(r, !1),
                            e = i.updateQueue,
                            t.updateQueue = e,
                            cl(t, e),
                            t.subtreeFlags = 0,
                            e = n,
                            n = t.child;
                          null !== n;

                        )
                          Ir(n, e), (n = n.sibling);
                        return (
                          I(Vi, (1 & Vi.current) | 2),
                          da && aa(t, r.treeForkCount),
                          t.child
                        );
                      }
                      e = e.sibling;
                    }
                  null !== r.tail &&
                    le() > zu &&
                    ((t.flags |= 128),
                    (a = !0),
                    dl(r, !1),
                    (t.lanes = 4194304));
                }
              else {
                if (!a)
                  if (null !== (e = Bi(i))) {
                    if (
                      ((t.flags |= 128),
                      (a = !0),
                      (e = e.updateQueue),
                      (t.updateQueue = e),
                      cl(t, e),
                      dl(r, !0),
                      null === r.tail &&
                        "hidden" === r.tailMode &&
                        !i.alternate &&
                        !da)
                    )
                      return fl(t), null;
                  } else
                    2 * le() - r.renderingStartTime > zu &&
                      536870912 !== n &&
                      ((t.flags |= 128),
                      (a = !0),
                      dl(r, !1),
                      (t.lanes = 4194304));
                r.isBackwards
                  ? ((i.sibling = t.child), (t.child = i))
                  : (null !== (e = r.last) ? (e.sibling = i) : (t.child = i),
                    (r.last = i));
              }
              return null !== r.tail
                ? ((e = r.tail),
                  (r.rendering = e),
                  (r.tail = e.sibling),
                  (r.renderingStartTime = le()),
                  (e.sibling = null),
                  (n = Vi.current),
                  I(Vi, a ? (1 & n) | 2 : 1 & n),
                  da && aa(t, r.treeForkCount),
                  e)
                : (fl(t), null);
            case 22:
            case 23:
              return (
                Oi(t),
                Li(),
                (r = null !== t.memoizedState),
                null !== e
                  ? (null !== e.memoizedState) !== r && (t.flags |= 8192)
                  : r && (t.flags |= 8192),
                r
                  ? 0 !== (536870912 & n) &&
                    0 === (128 & t.flags) &&
                    (fl(t), 6 & t.subtreeFlags && (t.flags |= 8192))
                  : fl(t),
                null !== (n = t.updateQueue) && cl(t, n.retryQueue),
                (n = null),
                null !== e &&
                  null !== e.memoizedState &&
                  null !== e.memoizedState.cachePool &&
                  (n = e.memoizedState.cachePool.pool),
                (r = null),
                null !== t.memoizedState &&
                  null !== t.memoizedState.cachePool &&
                  (r = t.memoizedState.cachePool.pool),
                r !== n && (t.flags |= 2048),
                null !== e && B(Ya),
                null
              );
            case 24:
              return (
                (n = null),
                null !== e && (n = e.memoizedState.cache),
                t.memoizedState.cache !== n && (t.flags |= 2048),
                Pa(Oa),
                fl(t),
                null
              );
            case 25:
            case 30:
              return null;
          }
          throw Error(o(156, t.tag));
        }
        function pl(e, t) {
          switch ((sa(t), t.tag)) {
            case 1:
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 3:
              return (
                Pa(Oa),
                K(),
                0 !== (65536 & (e = t.flags)) && 0 === (128 & e)
                  ? ((t.flags = (-65537 & e) | 128), t)
                  : null
              );
            case 26:
            case 27:
            case 5:
              return G(t), null;
            case 31:
              if (null !== t.memoizedState) {
                if ((Oi(t), null === t.alternate)) throw Error(o(340));
                ba();
              }
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 13:
              if (
                (Oi(t), null !== (e = t.memoizedState) && null !== e.dehydrated)
              ) {
                if (null === t.alternate) throw Error(o(340));
                ba();
              }
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 19:
              return B(Vi), null;
            case 4:
              return K(), null;
            case 10:
              return Pa(t.type), null;
            case 22:
            case 23:
              return (
                Oi(t),
                Li(),
                null !== e && B(Ya),
                65536 & (e = t.flags)
                  ? ((t.flags = (-65537 & e) | 128), t)
                  : null
              );
            case 24:
              return Pa(Oa), null;
            default:
              return null;
          }
        }
        function ml(e, t) {
          switch ((sa(t), t.tag)) {
            case 3:
              Pa(Oa), K();
              break;
            case 26:
            case 27:
            case 5:
              G(t);
              break;
            case 4:
              K();
              break;
            case 31:
              null !== t.memoizedState && Oi(t);
              break;
            case 13:
              Oi(t);
              break;
            case 19:
              B(Vi);
              break;
            case 10:
              Pa(t.type);
              break;
            case 22:
            case 23:
              Oi(t), Li(), null !== e && B(Ya);
              break;
            case 24:
              Pa(Oa);
          }
        }
        function gl(e, t) {
          try {
            var n = t.updateQueue,
              r = null !== n ? n.lastEffect : null;
            if (null !== r) {
              var a = r.next;
              n = a;
              do {
                if ((n.tag & e) === e) {
                  r = void 0;
                  var i = n.create,
                    o = n.inst;
                  (r = i()), (o.destroy = r);
                }
                n = n.next;
              } while (n !== a);
            }
          } catch (s) {
            Sc(t, t.return, s);
          }
        }
        function yl(e, t, n) {
          try {
            var r = t.updateQueue,
              a = null !== r ? r.lastEffect : null;
            if (null !== a) {
              var i = a.next;
              r = i;
              do {
                if ((r.tag & e) === e) {
                  var o = r.inst,
                    s = o.destroy;
                  if (void 0 !== s) {
                    (o.destroy = void 0), (a = t);
                    var l = n,
                      u = s;
                    try {
                      u();
                    } catch (c) {
                      Sc(a, l, c);
                    }
                  }
                }
                r = r.next;
              } while (r !== i);
            }
          } catch (c) {
            Sc(t, t.return, c);
          }
        }
        function vl(e) {
          var t = e.updateQueue;
          if (null !== t) {
            var n = e.stateNode;
            try {
              Pi(t, n);
            } catch (r) {
              Sc(e, e.return, r);
            }
          }
        }
        function bl(e, t, n) {
          (n.props = Ss(e.type, e.memoizedProps)), (n.state = e.memoizedState);
          try {
            n.componentWillUnmount();
          } catch (r) {
            Sc(e, t, r);
          }
        }
        function wl(e, t) {
          try {
            var n = e.ref;
            if (null !== n) {
              switch (e.tag) {
                case 26:
                case 27:
                case 5:
                  var r = e.stateNode;
                  break;
                default:
                  r = e.stateNode;
              }
              "function" === typeof n ? (e.refCleanup = n(r)) : (n.current = r);
            }
          } catch (a) {
            Sc(e, t, a);
          }
        }
        function xl(e, t) {
          var n = e.ref,
            r = e.refCleanup;
          if (null !== n)
            if ("function" === typeof r)
              try {
                r();
              } catch (a) {
                Sc(e, t, a);
              } finally {
                (e.refCleanup = null),
                  null != (e = e.alternate) && (e.refCleanup = null);
              }
            else if ("function" === typeof n)
              try {
                n(null);
              } catch (i) {
                Sc(e, t, i);
              }
            else n.current = null;
        }
        function kl(e) {
          var t = e.type,
            n = e.memoizedProps,
            r = e.stateNode;
          try {
            e: switch (t) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n.autoFocus && r.focus();
                break e;
              case "img":
                n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
            }
          } catch (a) {
            Sc(e, e.return, a);
          }
        }
        function Sl(e, t, n) {
          try {
            var r = e.stateNode;
            !(function (e, t, n, r) {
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
                  var a = null,
                    i = null,
                    s = null,
                    l = null,
                    u = null,
                    c = null,
                    d = null;
                  for (p in n) {
                    var f = n[p];
                    if (n.hasOwnProperty(p) && null != f)
                      switch (p) {
                        case "checked":
                        case "value":
                          break;
                        case "defaultValue":
                          u = f;
                        default:
                          r.hasOwnProperty(p) || cd(e, t, p, null, r, f);
                      }
                  }
                  for (var h in r) {
                    var p = r[h];
                    if (
                      ((f = n[h]),
                      r.hasOwnProperty(h) && (null != p || null != f))
                    )
                      switch (h) {
                        case "type":
                          i = p;
                          break;
                        case "name":
                          a = p;
                          break;
                        case "checked":
                          c = p;
                          break;
                        case "defaultChecked":
                          d = p;
                          break;
                        case "value":
                          s = p;
                          break;
                        case "defaultValue":
                          l = p;
                          break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                          if (null != p) throw Error(o(137, t));
                          break;
                        default:
                          p !== f && cd(e, t, h, p, r, f);
                      }
                  }
                  return void vt(e, s, l, u, c, d, i, a);
                case "select":
                  for (i in ((p = s = l = h = null), n))
                    if (((u = n[i]), n.hasOwnProperty(i) && null != u))
                      switch (i) {
                        case "value":
                          break;
                        case "multiple":
                          p = u;
                        default:
                          r.hasOwnProperty(i) || cd(e, t, i, null, r, u);
                      }
                  for (a in r)
                    if (
                      ((i = r[a]),
                      (u = n[a]),
                      r.hasOwnProperty(a) && (null != i || null != u))
                    )
                      switch (a) {
                        case "value":
                          h = i;
                          break;
                        case "defaultValue":
                          l = i;
                          break;
                        case "multiple":
                          s = i;
                        default:
                          i !== u && cd(e, t, a, i, r, u);
                      }
                  return (
                    (t = l),
                    (n = s),
                    (r = p),
                    void (null != h
                      ? xt(e, !!n, h, !1)
                      : !!r !== !!n &&
                        (null != t
                          ? xt(e, !!n, t, !0)
                          : xt(e, !!n, n ? [] : "", !1)))
                  );
                case "textarea":
                  for (l in ((p = h = null), n))
                    if (
                      ((a = n[l]),
                      n.hasOwnProperty(l) && null != a && !r.hasOwnProperty(l))
                    )
                      switch (l) {
                        case "value":
                        case "children":
                          break;
                        default:
                          cd(e, t, l, null, r, a);
                      }
                  for (s in r)
                    if (
                      ((a = r[s]),
                      (i = n[s]),
                      r.hasOwnProperty(s) && (null != a || null != i))
                    )
                      switch (s) {
                        case "value":
                          h = a;
                          break;
                        case "defaultValue":
                          p = a;
                          break;
                        case "children":
                          break;
                        case "dangerouslySetInnerHTML":
                          if (null != a) throw Error(o(91));
                          break;
                        default:
                          a !== i && cd(e, t, s, a, r, i);
                      }
                  return void kt(e, h, p);
                case "option":
                  for (var m in n)
                    if (
                      ((h = n[m]),
                      n.hasOwnProperty(m) && null != h && !r.hasOwnProperty(m))
                    )
                      if ("selected" === m) e.selected = !1;
                      else cd(e, t, m, null, r, h);
                  for (u in r)
                    if (
                      ((h = r[u]),
                      (p = n[u]),
                      r.hasOwnProperty(u) &&
                        h !== p &&
                        (null != h || null != p))
                    )
                      if ("selected" === u)
                        e.selected =
                          h && "function" !== typeof h && "symbol" !== typeof h;
                      else cd(e, t, u, h, r, p);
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
                  for (var g in n)
                    (h = n[g]),
                      n.hasOwnProperty(g) &&
                        null != h &&
                        !r.hasOwnProperty(g) &&
                        cd(e, t, g, null, r, h);
                  for (c in r)
                    if (
                      ((h = r[c]),
                      (p = n[c]),
                      r.hasOwnProperty(c) &&
                        h !== p &&
                        (null != h || null != p))
                    )
                      switch (c) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                          if (null != h) throw Error(o(137, t));
                          break;
                        default:
                          cd(e, t, c, h, r, p);
                      }
                  return;
                default:
                  if (At(t)) {
                    for (var y in n)
                      (h = n[y]),
                        n.hasOwnProperty(y) &&
                          void 0 !== h &&
                          !r.hasOwnProperty(y) &&
                          dd(e, t, y, void 0, r, h);
                    for (d in r)
                      (h = r[d]),
                        (p = n[d]),
                        !r.hasOwnProperty(d) ||
                          h === p ||
                          (void 0 === h && void 0 === p) ||
                          dd(e, t, d, h, r, p);
                    return;
                  }
              }
              for (var v in n)
                (h = n[v]),
                  n.hasOwnProperty(v) &&
                    null != h &&
                    !r.hasOwnProperty(v) &&
                    cd(e, t, v, null, r, h);
              for (f in r)
                (h = r[f]),
                  (p = n[f]),
                  !r.hasOwnProperty(f) ||
                    h === p ||
                    (null == h && null == p) ||
                    cd(e, t, f, h, r, p);
            })(r, e.type, n, t),
              (r[Ue] = t);
          } catch (a) {
            Sc(e, e.return, a);
          }
        }
        function El(e) {
          return (
            5 === e.tag ||
            3 === e.tag ||
            26 === e.tag ||
            (27 === e.tag && Pd(e.type)) ||
            4 === e.tag
          );
        }
        function Tl(e) {
          e: for (;;) {
            for (; null === e.sibling; ) {
              if (null === e.return || El(e.return)) return null;
              e = e.return;
            }
            for (
              e.sibling.return = e.return, e = e.sibling;
              5 !== e.tag && 6 !== e.tag && 18 !== e.tag;

            ) {
              if (27 === e.tag && Pd(e.type)) continue e;
              if (2 & e.flags) continue e;
              if (null === e.child || 4 === e.tag) continue e;
              (e.child.return = e), (e = e.child);
            }
            if (!(2 & e.flags)) return e.stateNode;
          }
        }
        function Pl(e, t, n) {
          var r = e.tag;
          if (5 === r || 6 === r)
            (e = e.stateNode),
              t
                ? (9 === n.nodeType
                    ? n.body
                    : "HTML" === n.nodeName
                    ? n.ownerDocument.body
                    : n
                  ).insertBefore(e, t)
                : ((t =
                    9 === n.nodeType
                      ? n.body
                      : "HTML" === n.nodeName
                      ? n.ownerDocument.body
                      : n).appendChild(e),
                  (null !== (n = n._reactRootContainer) && void 0 !== n) ||
                    null !== t.onclick ||
                    (t.onclick = Dt));
          else if (
            4 !== r &&
            (27 === r && Pd(e.type) && ((n = e.stateNode), (t = null)),
            null !== (e = e.child))
          )
            for (Pl(e, t, n), e = e.sibling; null !== e; )
              Pl(e, t, n), (e = e.sibling);
        }
        function Cl(e, t, n) {
          var r = e.tag;
          if (5 === r || 6 === r)
            (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
          else if (
            4 !== r &&
            (27 === r && Pd(e.type) && (n = e.stateNode),
            null !== (e = e.child))
          )
            for (Cl(e, t, n), e = e.sibling; null !== e; )
              Cl(e, t, n), (e = e.sibling);
        }
        function Al(e) {
          var t = e.stateNode,
            n = e.memoizedProps;
          try {
            for (var r = e.type, a = t.attributes; a.length; )
              t.removeAttributeNode(a[0]);
            fd(t, r, n), (t[Ie] = e), (t[Ue] = n);
          } catch (i) {
            Sc(e, e.return, i);
          }
        }
        var Nl = !1,
          Ml = !1,
          Ll = !1,
          Dl = "function" === typeof WeakSet ? WeakSet : Set,
          Rl = null;
        function zl(e, t, n) {
          var r = n.flags;
          switch (n.tag) {
            case 0:
            case 11:
            case 15:
              Xl(e, n), 4 & r && gl(5, n);
              break;
            case 1:
              if ((Xl(e, n), 4 & r))
                if (((e = n.stateNode), null === t))
                  try {
                    e.componentDidMount();
                  } catch (o) {
                    Sc(n, n.return, o);
                  }
                else {
                  var a = Ss(n.type, t.memoizedProps);
                  t = t.memoizedState;
                  try {
                    e.componentDidUpdate(
                      a,
                      t,
                      e.__reactInternalSnapshotBeforeUpdate
                    );
                  } catch (s) {
                    Sc(n, n.return, s);
                  }
                }
              64 & r && vl(n), 512 & r && wl(n, n.return);
              break;
            case 3:
              if ((Xl(e, n), 64 & r && null !== (e = n.updateQueue))) {
                if (((t = null), null !== n.child))
                  switch (n.child.tag) {
                    case 27:
                    case 5:
                    case 1:
                      t = n.child.stateNode;
                  }
                try {
                  Pi(e, t);
                } catch (o) {
                  Sc(n, n.return, o);
                }
              }
              break;
            case 27:
              null === t && 4 & r && Al(n);
            case 26:
            case 5:
              Xl(e, n),
                null === t && 4 & r && kl(n),
                512 & r && wl(n, n.return);
              break;
            case 12:
              Xl(e, n);
              break;
            case 31:
              Xl(e, n), 4 & r && Bl(e, n);
              break;
            case 13:
              Xl(e, n),
                4 & r && Il(e, n),
                64 & r &&
                  null !== (e = n.memoizedState) &&
                  null !== (e = e.dehydrated) &&
                  (function (e, t) {
                    var n = e.ownerDocument;
                    if ("$~" === e.data) e._reactRetry = t;
                    else if ("$?" !== e.data || "loading" !== n.readyState) t();
                    else {
                      var r = function () {
                        t(), n.removeEventListener("DOMContentLoaded", r);
                      };
                      n.addEventListener("DOMContentLoaded", r),
                        (e._reactRetry = r);
                    }
                  })(e, (n = Cc.bind(null, n)));
              break;
            case 22:
              if (!(r = null !== n.memoizedState || Nl)) {
                (t = (null !== t && null !== t.memoizedState) || Ml), (a = Nl);
                var i = Ml;
                (Nl = r),
                  (Ml = t) && !i
                    ? Ql(e, n, 0 !== (8772 & n.subtreeFlags))
                    : Xl(e, n),
                  (Nl = a),
                  (Ml = i);
              }
              break;
            case 30:
              break;
            default:
              Xl(e, n);
          }
        }
        function jl(e) {
          var t = e.alternate;
          null !== t && ((e.alternate = null), jl(t)),
            (e.child = null),
            (e.deletions = null),
            (e.sibling = null),
            5 === e.tag && null !== (t = e.stateNode) && Ke(t),
            (e.stateNode = null),
            (e.return = null),
            (e.dependencies = null),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.pendingProps = null),
            (e.stateNode = null),
            (e.updateQueue = null);
        }
        var _l = null,
          Fl = !1;
        function Ol(e, t, n) {
          for (n = n.child; null !== n; ) Vl(e, t, n), (n = n.sibling);
        }
        function Vl(e, t, n) {
          if (ve && "function" === typeof ve.onCommitFiberUnmount)
            try {
              ve.onCommitFiberUnmount(ye, n);
            } catch (i) {}
          switch (n.tag) {
            case 26:
              Ml || xl(n, t),
                Ol(e, t, n),
                n.memoizedState
                  ? n.memoizedState.count--
                  : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
              break;
            case 27:
              Ml || xl(n, t);
              var r = _l,
                a = Fl;
              Pd(n.type) && ((_l = n.stateNode), (Fl = !1)),
                Ol(e, t, n),
                Od(n.stateNode),
                (_l = r),
                (Fl = a);
              break;
            case 5:
              Ml || xl(n, t);
            case 6:
              if (
                ((r = _l),
                (a = Fl),
                (_l = null),
                Ol(e, t, n),
                (Fl = a),
                null !== (_l = r))
              )
                if (Fl)
                  try {
                    (9 === _l.nodeType
                      ? _l.body
                      : "HTML" === _l.nodeName
                      ? _l.ownerDocument.body
                      : _l
                    ).removeChild(n.stateNode);
                  } catch (o) {
                    Sc(n, t, o);
                  }
                else
                  try {
                    _l.removeChild(n.stateNode);
                  } catch (o) {
                    Sc(n, t, o);
                  }
              break;
            case 18:
              null !== _l &&
                (Fl
                  ? (Cd(
                      9 === (e = _l).nodeType
                        ? e.body
                        : "HTML" === e.nodeName
                        ? e.ownerDocument.body
                        : e,
                      n.stateNode
                    ),
                    Wf(e))
                  : Cd(_l, n.stateNode));
              break;
            case 4:
              (r = _l),
                (a = Fl),
                (_l = n.stateNode.containerInfo),
                (Fl = !0),
                Ol(e, t, n),
                (_l = r),
                (Fl = a);
              break;
            case 0:
            case 11:
            case 14:
            case 15:
              yl(2, n, t), Ml || yl(4, n, t), Ol(e, t, n);
              break;
            case 1:
              Ml ||
                (xl(n, t),
                "function" === typeof (r = n.stateNode).componentWillUnmount &&
                  bl(n, t, r)),
                Ol(e, t, n);
              break;
            case 21:
              Ol(e, t, n);
              break;
            case 22:
              (Ml = (r = Ml) || null !== n.memoizedState),
                Ol(e, t, n),
                (Ml = r);
              break;
            default:
              Ol(e, t, n);
          }
        }
        function Bl(e, t) {
          if (
            null === t.memoizedState &&
            null !== (e = t.alternate) &&
            null !== (e = e.memoizedState)
          ) {
            e = e.dehydrated;
            try {
              Wf(e);
            } catch (n) {
              Sc(t, t.return, n);
            }
          }
        }
        function Il(e, t) {
          if (
            null === t.memoizedState &&
            null !== (e = t.alternate) &&
            null !== (e = e.memoizedState) &&
            null !== (e = e.dehydrated)
          )
            try {
              Wf(e);
            } catch (n) {
              Sc(t, t.return, n);
            }
        }
        function Ul(e, t) {
          var n = (function (e) {
            switch (e.tag) {
              case 31:
              case 13:
              case 19:
                var t = e.stateNode;
                return null === t && (t = e.stateNode = new Dl()), t;
              case 22:
                return (
                  null === (t = (e = e.stateNode)._retryCache) &&
                    (t = e._retryCache = new Dl()),
                  t
                );
              default:
                throw Error(o(435, e.tag));
            }
          })(e);
          t.forEach(function (t) {
            if (!n.has(t)) {
              n.add(t);
              var r = Ac.bind(null, e, t);
              t.then(r, r);
            }
          });
        }
        function $l(e, t) {
          var n = t.deletions;
          if (null !== n)
            for (var r = 0; r < n.length; r++) {
              var a = n[r],
                i = e,
                s = t,
                l = s;
              e: for (; null !== l; ) {
                switch (l.tag) {
                  case 27:
                    if (Pd(l.type)) {
                      (_l = l.stateNode), (Fl = !1);
                      break e;
                    }
                    break;
                  case 5:
                    (_l = l.stateNode), (Fl = !1);
                    break e;
                  case 3:
                  case 4:
                    (_l = l.stateNode.containerInfo), (Fl = !0);
                    break e;
                }
                l = l.return;
              }
              if (null === _l) throw Error(o(160));
              Vl(i, s, a),
                (_l = null),
                (Fl = !1),
                null !== (i = a.alternate) && (i.return = null),
                (a.return = null);
            }
          if (13886 & t.subtreeFlags)
            for (t = t.child; null !== t; ) Wl(t, e), (t = t.sibling);
        }
        var Hl = null;
        function Wl(e, t) {
          var n = e.alternate,
            r = e.flags;
          switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
              $l(t, e),
                ql(e),
                4 & r && (yl(3, e, e.return), gl(3, e), yl(5, e, e.return));
              break;
            case 1:
              $l(t, e),
                ql(e),
                512 & r && (Ml || null === n || xl(n, n.return)),
                64 & r &&
                  Nl &&
                  null !== (e = e.updateQueue) &&
                  null !== (r = e.callbacks) &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = null === n ? r : n.concat(r)));
              break;
            case 26:
              var a = Hl;
              if (
                ($l(t, e),
                ql(e),
                512 & r && (Ml || null === n || xl(n, n.return)),
                4 & r)
              ) {
                var i = null !== n ? n.memoizedState : null;
                if (((r = e.memoizedState), null === n))
                  if (null === r)
                    if (null === e.stateNode) {
                      e: {
                        (r = e.type),
                          (n = e.memoizedProps),
                          (a = a.ownerDocument || a);
                        t: switch (r) {
                          case "title":
                            (!(i = a.getElementsByTagName("title")[0]) ||
                              i[Xe] ||
                              i[Ie] ||
                              "http://www.w3.org/2000/svg" === i.namespaceURI ||
                              i.hasAttribute("itemprop")) &&
                              ((i = a.createElement(r)),
                              a.head.insertBefore(
                                i,
                                a.querySelector("head > title")
                              )),
                              fd(i, r, n),
                              (i[Ie] = e),
                              et(i),
                              (r = i);
                            break e;
                          case "link":
                            var s = nf("link", "href", a).get(
                              r + (n.href || "")
                            );
                            if (s)
                              for (var l = 0; l < s.length; l++)
                                if (
                                  (i = s[l]).getAttribute("href") ===
                                    (null == n.href || "" === n.href
                                      ? null
                                      : n.href) &&
                                  i.getAttribute("rel") ===
                                    (null == n.rel ? null : n.rel) &&
                                  i.getAttribute("title") ===
                                    (null == n.title ? null : n.title) &&
                                  i.getAttribute("crossorigin") ===
                                    (null == n.crossOrigin
                                      ? null
                                      : n.crossOrigin)
                                ) {
                                  s.splice(l, 1);
                                  break t;
                                }
                            fd((i = a.createElement(r)), r, n),
                              a.head.appendChild(i);
                            break;
                          case "meta":
                            if (
                              (s = nf("meta", "content", a).get(
                                r + (n.content || "")
                              ))
                            )
                              for (l = 0; l < s.length; l++)
                                if (
                                  (i = s[l]).getAttribute("content") ===
                                    (null == n.content
                                      ? null
                                      : "" + n.content) &&
                                  i.getAttribute("name") ===
                                    (null == n.name ? null : n.name) &&
                                  i.getAttribute("property") ===
                                    (null == n.property ? null : n.property) &&
                                  i.getAttribute("http-equiv") ===
                                    (null == n.httpEquiv
                                      ? null
                                      : n.httpEquiv) &&
                                  i.getAttribute("charset") ===
                                    (null == n.charSet ? null : n.charSet)
                                ) {
                                  s.splice(l, 1);
                                  break t;
                                }
                            fd((i = a.createElement(r)), r, n),
                              a.head.appendChild(i);
                            break;
                          default:
                            throw Error(o(468, r));
                        }
                        (i[Ie] = e), et(i), (r = i);
                      }
                      e.stateNode = r;
                    } else rf(a, e.type, e.stateNode);
                  else e.stateNode = Gd(a, r, e.memoizedProps);
                else
                  i !== r
                    ? (null === i
                        ? null !== n.stateNode &&
                          (n = n.stateNode).parentNode.removeChild(n)
                        : i.count--,
                      null === r
                        ? rf(a, e.type, e.stateNode)
                        : Gd(a, r, e.memoizedProps))
                    : null === r &&
                      null !== e.stateNode &&
                      Sl(e, e.memoizedProps, n.memoizedProps);
              }
              break;
            case 27:
              $l(t, e),
                ql(e),
                512 & r && (Ml || null === n || xl(n, n.return)),
                null !== n && 4 & r && Sl(e, e.memoizedProps, n.memoizedProps);
              break;
            case 5:
              if (
                ($l(t, e),
                ql(e),
                512 & r && (Ml || null === n || xl(n, n.return)),
                32 & e.flags)
              ) {
                a = e.stateNode;
                try {
                  Et(a, "");
                } catch (m) {
                  Sc(e, e.return, m);
                }
              }
              4 & r &&
                null != e.stateNode &&
                Sl(e, (a = e.memoizedProps), null !== n ? n.memoizedProps : a),
                1024 & r && (Ll = !0);
              break;
            case 6:
              if (($l(t, e), ql(e), 4 & r)) {
                if (null === e.stateNode) throw Error(o(162));
                (r = e.memoizedProps), (n = e.stateNode);
                try {
                  n.nodeValue = r;
                } catch (m) {
                  Sc(e, e.return, m);
                }
              }
              break;
            case 3:
              if (
                ((tf = null),
                (a = Hl),
                (Hl = Id(t.containerInfo)),
                $l(t, e),
                (Hl = a),
                ql(e),
                4 & r && null !== n && n.memoizedState.isDehydrated)
              )
                try {
                  Wf(t.containerInfo);
                } catch (m) {
                  Sc(e, e.return, m);
                }
              Ll && ((Ll = !1), Yl(e));
              break;
            case 4:
              (r = Hl),
                (Hl = Id(e.stateNode.containerInfo)),
                $l(t, e),
                ql(e),
                (Hl = r);
              break;
            case 12:
            default:
              $l(t, e), ql(e);
              break;
            case 31:
            case 19:
              $l(t, e),
                ql(e),
                4 & r &&
                  null !== (r = e.updateQueue) &&
                  ((e.updateQueue = null), Ul(e, r));
              break;
            case 13:
              $l(t, e),
                ql(e),
                8192 & e.child.flags &&
                  (null !== e.memoizedState) !==
                    (null !== n && null !== n.memoizedState) &&
                  (Du = le()),
                4 & r &&
                  null !== (r = e.updateQueue) &&
                  ((e.updateQueue = null), Ul(e, r));
              break;
            case 22:
              a = null !== e.memoizedState;
              var u = null !== n && null !== n.memoizedState,
                c = Nl,
                d = Ml;
              if (
                ((Nl = c || a),
                (Ml = d || u),
                $l(t, e),
                (Ml = d),
                (Nl = c),
                ql(e),
                8192 & r)
              )
                e: for (
                  t = e.stateNode,
                    t._visibility = a ? -2 & t._visibility : 1 | t._visibility,
                    a && (null === n || u || Nl || Ml || Kl(e)),
                    n = null,
                    t = e;
                  ;

                ) {
                  if (5 === t.tag || 26 === t.tag) {
                    if (null === n) {
                      u = n = t;
                      try {
                        if (((i = u.stateNode), a))
                          "function" === typeof (s = i.style).setProperty
                            ? s.setProperty("display", "none", "important")
                            : (s.display = "none");
                        else {
                          l = u.stateNode;
                          var f = u.memoizedProps.style,
                            h =
                              void 0 !== f &&
                              null !== f &&
                              f.hasOwnProperty("display")
                                ? f.display
                                : null;
                          l.style.display =
                            null == h || "boolean" === typeof h
                              ? ""
                              : ("" + h).trim();
                        }
                      } catch (m) {
                        Sc(u, u.return, m);
                      }
                    }
                  } else if (6 === t.tag) {
                    if (null === n) {
                      u = t;
                      try {
                        u.stateNode.nodeValue = a ? "" : u.memoizedProps;
                      } catch (m) {
                        Sc(u, u.return, m);
                      }
                    }
                  } else if (18 === t.tag) {
                    if (null === n) {
                      u = t;
                      try {
                        var p = u.stateNode;
                        a ? Ad(p, !0) : Ad(u.stateNode, !1);
                      } catch (m) {
                        Sc(u, u.return, m);
                      }
                    }
                  } else if (
                    ((22 !== t.tag && 23 !== t.tag) ||
                      null === t.memoizedState ||
                      t === e) &&
                    null !== t.child
                  ) {
                    (t.child.return = t), (t = t.child);
                    continue;
                  }
                  if (t === e) break e;
                  for (; null === t.sibling; ) {
                    if (null === t.return || t.return === e) break e;
                    n === t && (n = null), (t = t.return);
                  }
                  n === t && (n = null),
                    (t.sibling.return = t.return),
                    (t = t.sibling);
                }
              4 & r &&
                null !== (r = e.updateQueue) &&
                null !== (n = r.retryQueue) &&
                ((r.retryQueue = null), Ul(e, n));
            case 30:
            case 21:
          }
        }
        function ql(e) {
          var t = e.flags;
          if (2 & t) {
            try {
              for (var n, r = e.return; null !== r; ) {
                if (El(r)) {
                  n = r;
                  break;
                }
                r = r.return;
              }
              if (null == n) throw Error(o(160));
              switch (n.tag) {
                case 27:
                  var a = n.stateNode;
                  Cl(e, Tl(e), a);
                  break;
                case 5:
                  var i = n.stateNode;
                  32 & n.flags && (Et(i, ""), (n.flags &= -33)),
                    Cl(e, Tl(e), i);
                  break;
                case 3:
                case 4:
                  var s = n.stateNode.containerInfo;
                  Pl(e, Tl(e), s);
                  break;
                default:
                  throw Error(o(161));
              }
            } catch (l) {
              Sc(e, e.return, l);
            }
            e.flags &= -3;
          }
          4096 & t && (e.flags &= -4097);
        }
        function Yl(e) {
          if (1024 & e.subtreeFlags)
            for (e = e.child; null !== e; ) {
              var t = e;
              Yl(t),
                5 === t.tag && 1024 & t.flags && t.stateNode.reset(),
                (e = e.sibling);
            }
        }
        function Xl(e, t) {
          if (8772 & t.subtreeFlags)
            for (t = t.child; null !== t; )
              zl(e, t.alternate, t), (t = t.sibling);
        }
        function Kl(e) {
          for (e = e.child; null !== e; ) {
            var t = e;
            switch (t.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                yl(4, t, t.return), Kl(t);
                break;
              case 1:
                xl(t, t.return);
                var n = t.stateNode;
                "function" === typeof n.componentWillUnmount &&
                  bl(t, t.return, n),
                  Kl(t);
                break;
              case 27:
                Od(t.stateNode);
              case 26:
              case 5:
                xl(t, t.return), Kl(t);
                break;
              case 22:
                null === t.memoizedState && Kl(t);
                break;
              default:
                Kl(t);
            }
            e = e.sibling;
          }
        }
        function Ql(e, t, n) {
          for (
            n = n && 0 !== (8772 & t.subtreeFlags), t = t.child;
            null !== t;

          ) {
            var r = t.alternate,
              a = e,
              i = t,
              o = i.flags;
            switch (i.tag) {
              case 0:
              case 11:
              case 15:
                Ql(a, i, n), gl(4, i);
                break;
              case 1:
                if (
                  (Ql(a, i, n),
                  "function" ===
                    typeof (a = (r = i).stateNode).componentDidMount)
                )
                  try {
                    a.componentDidMount();
                  } catch (u) {
                    Sc(r, r.return, u);
                  }
                if (null !== (a = (r = i).updateQueue)) {
                  var s = r.stateNode;
                  try {
                    var l = a.shared.hiddenCallbacks;
                    if (null !== l)
                      for (
                        a.shared.hiddenCallbacks = null, a = 0;
                        a < l.length;
                        a++
                      )
                        Ti(l[a], s);
                  } catch (u) {
                    Sc(r, r.return, u);
                  }
                }
                n && 64 & o && vl(i), wl(i, i.return);
                break;
              case 27:
                Al(i);
              case 26:
              case 5:
                Ql(a, i, n), n && null === r && 4 & o && kl(i), wl(i, i.return);
                break;
              case 12:
                Ql(a, i, n);
                break;
              case 31:
                Ql(a, i, n), n && 4 & o && Bl(a, i);
                break;
              case 13:
                Ql(a, i, n), n && 4 & o && Il(a, i);
                break;
              case 22:
                null === i.memoizedState && Ql(a, i, n), wl(i, i.return);
                break;
              case 30:
                break;
              default:
                Ql(a, i, n);
            }
            t = t.sibling;
          }
        }
        function Gl(e, t) {
          var n = null;
          null !== e &&
            null !== e.memoizedState &&
            null !== e.memoizedState.cachePool &&
            (n = e.memoizedState.cachePool.pool),
            (e = null),
            null !== t.memoizedState &&
              null !== t.memoizedState.cachePool &&
              (e = t.memoizedState.cachePool.pool),
            e !== n && (null != e && e.refCount++, null != n && Ba(n));
        }
        function Zl(e, t) {
          (e = null),
            null !== t.alternate && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache) !== e &&
              (t.refCount++, null != e && Ba(e));
        }
        function Jl(e, t, n, r) {
          if (10256 & t.subtreeFlags)
            for (t = t.child; null !== t; ) eu(e, t, n, r), (t = t.sibling);
        }
        function eu(e, t, n, r) {
          var a = t.flags;
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Jl(e, t, n, r), 2048 & a && gl(9, t);
              break;
            case 1:
            case 31:
            case 13:
            default:
              Jl(e, t, n, r);
              break;
            case 3:
              Jl(e, t, n, r),
                2048 & a &&
                  ((e = null),
                  null !== t.alternate && (e = t.alternate.memoizedState.cache),
                  (t = t.memoizedState.cache) !== e &&
                    (t.refCount++, null != e && Ba(e)));
              break;
            case 12:
              if (2048 & a) {
                Jl(e, t, n, r), (e = t.stateNode);
                try {
                  var i = t.memoizedProps,
                    o = i.id,
                    s = i.onPostCommit;
                  "function" === typeof s &&
                    s(
                      o,
                      null === t.alternate ? "mount" : "update",
                      e.passiveEffectDuration,
                      -0
                    );
                } catch (l) {
                  Sc(t, t.return, l);
                }
              } else Jl(e, t, n, r);
              break;
            case 23:
              break;
            case 22:
              (i = t.stateNode),
                (o = t.alternate),
                null !== t.memoizedState
                  ? 2 & i._visibility
                    ? Jl(e, t, n, r)
                    : nu(e, t)
                  : 2 & i._visibility
                  ? Jl(e, t, n, r)
                  : ((i._visibility |= 2),
                    tu(e, t, n, r, 0 !== (10256 & t.subtreeFlags) || !1)),
                2048 & a && Gl(o, t);
              break;
            case 24:
              Jl(e, t, n, r), 2048 & a && Zl(t.alternate, t);
          }
        }
        function tu(e, t, n, r, a) {
          for (
            a = a && (0 !== (10256 & t.subtreeFlags) || !1), t = t.child;
            null !== t;

          ) {
            var i = e,
              o = t,
              s = n,
              l = r,
              u = o.flags;
            switch (o.tag) {
              case 0:
              case 11:
              case 15:
                tu(i, o, s, l, a), gl(8, o);
                break;
              case 23:
                break;
              case 22:
                var c = o.stateNode;
                null !== o.memoizedState
                  ? 2 & c._visibility
                    ? tu(i, o, s, l, a)
                    : nu(i, o)
                  : ((c._visibility |= 2), tu(i, o, s, l, a)),
                  a && 2048 & u && Gl(o.alternate, o);
                break;
              case 24:
                tu(i, o, s, l, a), a && 2048 & u && Zl(o.alternate, o);
                break;
              default:
                tu(i, o, s, l, a);
            }
            t = t.sibling;
          }
        }
        function nu(e, t) {
          if (10256 & t.subtreeFlags)
            for (t = t.child; null !== t; ) {
              var n = e,
                r = t,
                a = r.flags;
              switch (r.tag) {
                case 22:
                  nu(n, r), 2048 & a && Gl(r.alternate, r);
                  break;
                case 24:
                  nu(n, r), 2048 & a && Zl(r.alternate, r);
                  break;
                default:
                  nu(n, r);
              }
              t = t.sibling;
            }
        }
        var ru = 8192;
        function au(e, t, n) {
          if (e.subtreeFlags & ru)
            for (e = e.child; null !== e; ) iu(e, t, n), (e = e.sibling);
        }
        function iu(e, t, n) {
          switch (e.tag) {
            case 26:
              au(e, t, n),
                e.flags & ru &&
                  null !== e.memoizedState &&
                  (function (e, t, n, r) {
                    if (
                      "stylesheet" === n.type &&
                      ("string" !== typeof r.media ||
                        !1 !== matchMedia(r.media).matches) &&
                      0 === (4 & n.state.loading)
                    ) {
                      if (null === n.instance) {
                        var a = qd(r.href),
                          i = t.querySelector(Yd(a));
                        if (i)
                          return (
                            null !== (t = i._p) &&
                              "object" === typeof t &&
                              "function" === typeof t.then &&
                              (e.count++, (e = sf.bind(e)), t.then(e, e)),
                            (n.state.loading |= 4),
                            (n.instance = i),
                            void et(i)
                          );
                        (i = t.ownerDocument || t),
                          (r = Xd(r)),
                          (a = Vd.get(a)) && Jd(r, a),
                          et((i = i.createElement("link")));
                        var o = i;
                        (o._p = new Promise(function (e, t) {
                          (o.onload = e), (o.onerror = t);
                        })),
                          fd(i, "link", r),
                          (n.instance = i);
                      }
                      null === e.stylesheets && (e.stylesheets = new Map()),
                        e.stylesheets.set(n, t),
                        (t = n.state.preload) &&
                          0 === (3 & n.state.loading) &&
                          (e.count++,
                          (n = sf.bind(e)),
                          t.addEventListener("load", n),
                          t.addEventListener("error", n));
                    }
                  })(n, Hl, e.memoizedState, e.memoizedProps);
              break;
            case 5:
            default:
              au(e, t, n);
              break;
            case 3:
            case 4:
              var r = Hl;
              (Hl = Id(e.stateNode.containerInfo)), au(e, t, n), (Hl = r);
              break;
            case 22:
              null === e.memoizedState &&
                (null !== (r = e.alternate) && null !== r.memoizedState
                  ? ((r = ru), (ru = 16777216), au(e, t, n), (ru = r))
                  : au(e, t, n));
          }
        }
        function ou(e) {
          var t = e.alternate;
          if (null !== t && null !== (e = t.child)) {
            t.child = null;
            do {
              (t = e.sibling), (e.sibling = null), (e = t);
            } while (null !== e);
          }
        }
        function su(e) {
          var t = e.deletions;
          if (0 !== (16 & e.flags)) {
            if (null !== t)
              for (var n = 0; n < t.length; n++) {
                var r = t[n];
                (Rl = r), cu(r, e);
              }
            ou(e);
          }
          if (10256 & e.subtreeFlags)
            for (e = e.child; null !== e; ) lu(e), (e = e.sibling);
        }
        function lu(e) {
          switch (e.tag) {
            case 0:
            case 11:
            case 15:
              su(e), 2048 & e.flags && yl(9, e, e.return);
              break;
            case 3:
            case 12:
            default:
              su(e);
              break;
            case 22:
              var t = e.stateNode;
              null !== e.memoizedState &&
              2 & t._visibility &&
              (null === e.return || 13 !== e.return.tag)
                ? ((t._visibility &= -3), uu(e))
                : su(e);
          }
        }
        function uu(e) {
          var t = e.deletions;
          if (0 !== (16 & e.flags)) {
            if (null !== t)
              for (var n = 0; n < t.length; n++) {
                var r = t[n];
                (Rl = r), cu(r, e);
              }
            ou(e);
          }
          for (e = e.child; null !== e; ) {
            switch ((t = e).tag) {
              case 0:
              case 11:
              case 15:
                yl(8, t, t.return), uu(t);
                break;
              case 22:
                2 & (n = t.stateNode)._visibility &&
                  ((n._visibility &= -3), uu(t));
                break;
              default:
                uu(t);
            }
            e = e.sibling;
          }
        }
        function cu(e, t) {
          for (; null !== Rl; ) {
            var n = Rl;
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                yl(8, n, t);
                break;
              case 23:
              case 22:
                if (
                  null !== n.memoizedState &&
                  null !== n.memoizedState.cachePool
                ) {
                  var r = n.memoizedState.cachePool.pool;
                  null != r && r.refCount++;
                }
                break;
              case 24:
                Ba(n.memoizedState.cache);
            }
            if (null !== (r = n.child)) (r.return = n), (Rl = r);
            else
              e: for (n = e; null !== Rl; ) {
                var a = (r = Rl).sibling,
                  i = r.return;
                if ((jl(r), r === n)) {
                  Rl = null;
                  break e;
                }
                if (null !== a) {
                  (a.return = i), (Rl = a);
                  break e;
                }
                Rl = i;
              }
          }
        }
        var du = {
            getCacheForType: function (e) {
              var t = Da(Oa),
                n = t.data.get(e);
              return void 0 === n && ((n = e()), t.data.set(e, n)), n;
            },
            cacheSignal: function () {
              return Da(Oa).controller.signal;
            },
          },
          fu = "function" === typeof WeakMap ? WeakMap : Map,
          hu = 0,
          pu = null,
          mu = null,
          gu = 0,
          yu = 0,
          vu = null,
          bu = !1,
          wu = !1,
          xu = !1,
          ku = 0,
          Su = 0,
          Eu = 0,
          Tu = 0,
          Pu = 0,
          Cu = 0,
          Au = 0,
          Nu = null,
          Mu = null,
          Lu = !1,
          Du = 0,
          Ru = 0,
          zu = 1 / 0,
          ju = null,
          _u = null,
          Fu = 0,
          Ou = null,
          Vu = null,
          Bu = 0,
          Iu = 0,
          Uu = null,
          $u = null,
          Hu = 0,
          Wu = null;
        function qu() {
          return 0 !== (2 & hu) && 0 !== gu
            ? gu & -gu
            : null !== z.T
            ? Uc()
            : Oe();
        }
        function Yu() {
          if (0 === Cu)
            if (0 === (536870912 & gu) || da) {
              var e = Ee;
              0 === (3932160 & (Ee <<= 1)) && (Ee = 262144), (Cu = e);
            } else Cu = 536870912;
          return null !== (e = Di.current) && (e.flags |= 32), Cu;
        }
        function Xu(e, t, n) {
          ((e !== pu || (2 !== yu && 9 !== yu)) &&
            null === e.cancelPendingCommit) ||
            (tc(e, 0), Zu(e, gu, Cu, !1)),
            De(e, n),
            (0 !== (2 & hu) && e === pu) ||
              (e === pu &&
                (0 === (2 & hu) && (Tu |= n), 4 === Su && Zu(e, gu, Cu, !1)),
              jc(e));
        }
        function Ku(e, t, n) {
          if (0 !== (6 & hu)) throw Error(o(327));
          for (
            var r =
                (!n && 0 === (127 & t) && 0 === (t & e.expiredLanes)) ||
                Ae(e, t),
              a = r
                ? (function (e, t) {
                    var n = hu;
                    hu |= 2;
                    var r = ac(),
                      a = ic();
                    pu !== e || gu !== t
                      ? ((ju = null), (zu = le() + 500), tc(e, t))
                      : (wu = Ae(e, t));
                    e: for (;;)
                      try {
                        if (0 !== yu && null !== mu) {
                          t = mu;
                          var i = vu;
                          t: switch (yu) {
                            case 1:
                              (yu = 0), (vu = null), fc(e, t, i, 1);
                              break;
                            case 2:
                            case 9:
                              if (ti(i)) {
                                (yu = 0), (vu = null), dc(t);
                                break;
                              }
                              (t = function () {
                                (2 !== yu && 9 !== yu) || pu !== e || (yu = 7),
                                  jc(e);
                              }),
                                i.then(t, t);
                              break e;
                            case 3:
                              yu = 7;
                              break e;
                            case 4:
                              yu = 5;
                              break e;
                            case 7:
                              ti(i)
                                ? ((yu = 0), (vu = null), dc(t))
                                : ((yu = 0), (vu = null), fc(e, t, i, 7));
                              break;
                            case 5:
                              var s = null;
                              switch (mu.tag) {
                                case 26:
                                  s = mu.memoizedState;
                                case 5:
                                case 27:
                                  var l = mu;
                                  if (s ? af(s) : l.stateNode.complete) {
                                    (yu = 0), (vu = null);
                                    var u = l.sibling;
                                    if (null !== u) mu = u;
                                    else {
                                      var c = l.return;
                                      null !== c
                                        ? ((mu = c), hc(c))
                                        : (mu = null);
                                    }
                                    break t;
                                  }
                              }
                              (yu = 0), (vu = null), fc(e, t, i, 5);
                              break;
                            case 6:
                              (yu = 0), (vu = null), fc(e, t, i, 6);
                              break;
                            case 8:
                              ec(), (Su = 6);
                              break e;
                            default:
                              throw Error(o(462));
                          }
                        }
                        uc();
                        break;
                      } catch (d) {
                        nc(e, d);
                      }
                    return (
                      (Ea = Sa = null),
                      (z.H = r),
                      (z.A = a),
                      (hu = n),
                      null !== mu ? 0 : ((pu = null), (gu = 0), Mr(), Su)
                    );
                  })(e, t)
                : sc(e, t, !0),
              i = r;
            ;

          ) {
            if (0 === a) {
              wu && !r && Zu(e, t, 0, !1);
              break;
            }
            if (((n = e.current.alternate), !i || Gu(n))) {
              if (2 === a) {
                if (((i = t), e.errorRecoveryDisabledLanes & i)) var s = 0;
                else
                  s =
                    0 !== (s = -536870913 & e.pendingLanes)
                      ? s
                      : 536870912 & s
                      ? 536870912
                      : 0;
                if (0 !== s) {
                  t = s;
                  e: {
                    var l = e;
                    a = Nu;
                    var u = l.current.memoizedState.isDehydrated;
                    if (
                      (u && (tc(l, s).flags |= 256), 2 !== (s = sc(l, s, !1)))
                    ) {
                      if (xu && !u) {
                        (l.errorRecoveryDisabledLanes |= i), (Tu |= i), (a = 4);
                        break e;
                      }
                      (i = Mu),
                        (Mu = a),
                        null !== i &&
                          (null === Mu ? (Mu = i) : Mu.push.apply(Mu, i));
                    }
                    a = s;
                  }
                  if (((i = !1), 2 !== a)) continue;
                }
              }
              if (1 === a) {
                tc(e, 0), Zu(e, t, 0, !0);
                break;
              }
              e: {
                switch (((r = e), (i = a))) {
                  case 0:
                  case 1:
                    throw Error(o(345));
                  case 4:
                    if ((4194048 & t) !== t) break;
                  case 6:
                    Zu(r, t, Cu, !bu);
                    break e;
                  case 2:
                    Mu = null;
                    break;
                  case 3:
                  case 5:
                    break;
                  default:
                    throw Error(o(329));
                }
                if ((62914560 & t) === t && 10 < (a = Du + 300 - le())) {
                  if ((Zu(r, t, Cu, !bu), 0 !== Ce(r, 0, !0))) break e;
                  (Bu = t),
                    (r.timeoutHandle = xd(
                      Qu.bind(
                        null,
                        r,
                        n,
                        Mu,
                        ju,
                        Lu,
                        t,
                        Cu,
                        Tu,
                        Au,
                        bu,
                        i,
                        "Throttled",
                        -0,
                        0
                      ),
                      a
                    ));
                } else Qu(r, n, Mu, ju, Lu, t, Cu, Tu, Au, bu, i, null, -0, 0);
              }
              break;
            }
            (a = sc(e, t, !1)), (i = !1);
          }
          jc(e);
        }
        function Qu(e, t, n, r, a, i, o, s, l, u, c, d, f, h) {
          if (
            ((e.timeoutHandle = -1),
            8192 & (d = t.subtreeFlags) || 16785408 === (16785408 & d))
          ) {
            iu(
              t,
              i,
              (d = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Dt,
              })
            );
            var p =
              (62914560 & i) === i
                ? Du - le()
                : (4194048 & i) === i
                ? Ru - le()
                : 0;
            if (
              null !==
              (p = (function (e, t) {
                return (
                  e.stylesheets && 0 === e.count && uf(e, e.stylesheets),
                  0 < e.count || 0 < e.imgCount
                    ? function (n) {
                        var r = setTimeout(function () {
                          if (
                            (e.stylesheets && uf(e, e.stylesheets), e.unsuspend)
                          ) {
                            var t = e.unsuspend;
                            (e.unsuspend = null), t();
                          }
                        }, 6e4 + t);
                        0 < e.imgBytes &&
                          0 === of &&
                          (of =
                            62500 *
                            (function () {
                              if (
                                "function" ===
                                typeof performance.getEntriesByType
                              ) {
                                for (
                                  var e = 0,
                                    t = 0,
                                    n =
                                      performance.getEntriesByType("resource"),
                                    r = 0;
                                  r < n.length;
                                  r++
                                ) {
                                  var a = n[r],
                                    i = a.transferSize,
                                    o = a.initiatorType,
                                    s = a.duration;
                                  if (i && s && hd(o)) {
                                    for (
                                      o = 0, s = a.responseEnd, r += 1;
                                      r < n.length;
                                      r++
                                    ) {
                                      var l = n[r],
                                        u = l.startTime;
                                      if (u > s) break;
                                      var c = l.transferSize,
                                        d = l.initiatorType;
                                      c &&
                                        hd(d) &&
                                        (o +=
                                          c *
                                          ((l = l.responseEnd) < s
                                            ? 1
                                            : (s - u) / (l - u)));
                                    }
                                    if (
                                      (--r,
                                      (t += (8 * (i + o)) / (a.duration / 1e3)),
                                      10 < ++e)
                                    )
                                      break;
                                  }
                                }
                                if (0 < e) return t / e / 1e6;
                              }
                              return navigator.connection &&
                                "number" ===
                                  typeof (e = navigator.connection.downlink)
                                ? e
                                : 5;
                            })());
                        var a = setTimeout(function () {
                          if (
                            ((e.waitingForImages = !1),
                            0 === e.count &&
                              (e.stylesheets && uf(e, e.stylesheets),
                              e.unsuspend))
                          ) {
                            var t = e.unsuspend;
                            (e.unsuspend = null), t();
                          }
                        }, (e.imgBytes > of ? 50 : 800) + t);
                        return (
                          (e.unsuspend = n),
                          function () {
                            (e.unsuspend = null),
                              clearTimeout(r),
                              clearTimeout(a);
                          }
                        );
                      }
                    : null
                );
              })(d, p))
            )
              return (
                (Bu = i),
                (e.cancelPendingCommit = p(
                  mc.bind(null, e, t, i, n, r, a, o, s, l, c, d, null, f, h)
                )),
                void Zu(e, i, o, !u)
              );
          }
          mc(e, t, i, n, r, a, o, s, l);
        }
        function Gu(e) {
          for (var t = e; ; ) {
            var n = t.tag;
            if (
              (0 === n || 11 === n || 15 === n) &&
              16384 & t.flags &&
              null !== (n = t.updateQueue) &&
              null !== (n = n.stores)
            )
              for (var r = 0; r < n.length; r++) {
                var a = n[r],
                  i = a.getSnapshot;
                a = a.value;
                try {
                  if (!Zn(i(), a)) return !1;
                } catch (o) {
                  return !1;
                }
              }
            if (((n = t.child), 16384 & t.subtreeFlags && null !== n))
              (n.return = t), (t = n);
            else {
              if (t === e) break;
              for (; null === t.sibling; ) {
                if (null === t.return || t.return === e) return !0;
                t = t.return;
              }
              (t.sibling.return = t.return), (t = t.sibling);
            }
          }
          return !0;
        }
        function Zu(e, t, n, r) {
          (t &= ~Pu),
            (t &= ~Tu),
            (e.suspendedLanes |= t),
            (e.pingedLanes &= ~t),
            r && (e.warmLanes |= t),
            (r = e.expirationTimes);
          for (var a = t; 0 < a; ) {
            var i = 31 - we(a),
              o = 1 << i;
            (r[i] = -1), (a &= ~o);
          }
          0 !== n && Re(e, n, t);
        }
        function Ju() {
          return 0 !== (6 & hu) || (_c(0, !1), !1);
        }
        function ec() {
          if (null !== mu) {
            if (0 === yu) var e = mu.return;
            else
              (Ea = Sa = null), oo((e = mu)), (si = null), (li = 0), (e = mu);
            for (; null !== e; ) ml(e.alternate, e), (e = e.return);
            mu = null;
          }
        }
        function tc(e, t) {
          var n = e.timeoutHandle;
          -1 !== n && ((e.timeoutHandle = -1), kd(n)),
            null !== (n = e.cancelPendingCommit) &&
              ((e.cancelPendingCommit = null), n()),
            (Bu = 0),
            ec(),
            (pu = e),
            (mu = n = Br(e.current, null)),
            (gu = t),
            (yu = 0),
            (vu = null),
            (bu = !1),
            (wu = Ae(e, t)),
            (xu = !1),
            (Au = Cu = Pu = Tu = Eu = Su = 0),
            (Mu = Nu = null),
            (Lu = !1),
            0 !== (8 & t) && (t |= 32 & t);
          var r = e.entangledLanes;
          if (0 !== r)
            for (e = e.entanglements, r &= t; 0 < r; ) {
              var a = 31 - we(r),
                i = 1 << a;
              (t |= e[a]), (r &= ~i);
            }
          return (ku = t), Mr(), n;
        }
        function nc(e, t) {
          (Ui = null),
            (z.H = ms),
            t === Ga || t === Ja
              ? ((t = ii()), (yu = 3))
              : t === Za
              ? ((t = ii()), (yu = 4))
              : (yu =
                  t === Ds
                    ? 8
                    : null !== t &&
                      "object" === typeof t &&
                      "function" === typeof t.then
                    ? 6
                    : 1),
            (vu = t),
            null === mu && ((Su = 1), Cs(e, Xr(t, e.current)));
        }
        function rc() {
          var e = Di.current;
          return (
            null === e ||
            ((4194048 & gu) === gu
              ? null === Ri
              : ((62914560 & gu) === gu || 0 !== (536870912 & gu)) && e === Ri)
          );
        }
        function ac() {
          var e = z.H;
          return (z.H = ms), null === e ? ms : e;
        }
        function ic() {
          var e = z.A;
          return (z.A = du), e;
        }
        function oc() {
          (Su = 4),
            bu || ((4194048 & gu) !== gu && null !== Di.current) || (wu = !0),
            (0 === (134217727 & Eu) && 0 === (134217727 & Tu)) ||
              null === pu ||
              Zu(pu, gu, Cu, !1);
        }
        function sc(e, t, n) {
          var r = hu;
          hu |= 2;
          var a = ac(),
            i = ic();
          (pu === e && gu === t) || ((ju = null), tc(e, t)), (t = !1);
          var o = Su;
          e: for (;;)
            try {
              if (0 !== yu && null !== mu) {
                var s = mu,
                  l = vu;
                switch (yu) {
                  case 8:
                    ec(), (o = 6);
                    break e;
                  case 3:
                  case 2:
                  case 9:
                  case 6:
                    null === Di.current && (t = !0);
                    var u = yu;
                    if (((yu = 0), (vu = null), fc(e, s, l, u), n && wu)) {
                      o = 0;
                      break e;
                    }
                    break;
                  default:
                    (u = yu), (yu = 0), (vu = null), fc(e, s, l, u);
                }
              }
              lc(), (o = Su);
              break;
            } catch (c) {
              nc(e, c);
            }
          return (
            t && e.shellSuspendCounter++,
            (Ea = Sa = null),
            (hu = r),
            (z.H = a),
            (z.A = i),
            null === mu && ((pu = null), (gu = 0), Mr()),
            o
          );
        }
        function lc() {
          for (; null !== mu; ) cc(mu);
        }
        function uc() {
          for (; null !== mu && !oe(); ) cc(mu);
        }
        function cc(e) {
          var t = ol(e.alternate, e, ku);
          (e.memoizedProps = e.pendingProps), null === t ? hc(e) : (mu = t);
        }
        function dc(e) {
          var t = e,
            n = t.alternate;
          switch (t.tag) {
            case 15:
            case 0:
              t = Ws(n, t, t.pendingProps, t.type, void 0, gu);
              break;
            case 11:
              t = Ws(n, t, t.pendingProps, t.type.render, t.ref, gu);
              break;
            case 5:
              oo(t);
            default:
              ml(n, t), (t = ol(n, (t = mu = Ir(t, ku)), ku));
          }
          (e.memoizedProps = e.pendingProps), null === t ? hc(e) : (mu = t);
        }
        function fc(e, t, n, r) {
          (Ea = Sa = null), oo(t), (si = null), (li = 0);
          var a = t.return;
          try {
            if (
              (function (e, t, n, r, a) {
                if (
                  ((n.flags |= 32768),
                  null !== r &&
                    "object" === typeof r &&
                    "function" === typeof r.then)
                ) {
                  if (
                    (null !== (t = n.alternate) && Na(t, n, a, !0),
                    null !== (n = Di.current))
                  ) {
                    switch (n.tag) {
                      case 31:
                      case 13:
                        return (
                          null === Ri
                            ? oc()
                            : null === n.alternate && 0 === Su && (Su = 3),
                          (n.flags &= -257),
                          (n.flags |= 65536),
                          (n.lanes = a),
                          r === ei
                            ? (n.flags |= 16384)
                            : (null === (t = n.updateQueue)
                                ? (n.updateQueue = new Set([r]))
                                : t.add(r),
                              Ec(e, r, a)),
                          !1
                        );
                      case 22:
                        return (
                          (n.flags |= 65536),
                          r === ei
                            ? (n.flags |= 16384)
                            : (null === (t = n.updateQueue)
                                ? ((t = {
                                    transitions: null,
                                    markerInstances: null,
                                    retryQueue: new Set([r]),
                                  }),
                                  (n.updateQueue = t))
                                : null === (n = t.retryQueue)
                                ? (t.retryQueue = new Set([r]))
                                : n.add(r),
                              Ec(e, r, a)),
                          !1
                        );
                    }
                    throw Error(o(435, n.tag));
                  }
                  return Ec(e, r, a), oc(), !1;
                }
                if (da)
                  return (
                    null !== (t = Di.current)
                      ? (0 === (65536 & t.flags) && (t.flags |= 256),
                        (t.flags |= 65536),
                        (t.lanes = a),
                        r !== pa &&
                          xa(Xr((e = Error(o(422), { cause: r })), n)))
                      : (r !== pa &&
                          xa(Xr((t = Error(o(423), { cause: r })), n)),
                        ((e = e.current.alternate).flags |= 65536),
                        (a &= -a),
                        (e.lanes |= a),
                        (r = Xr(r, n)),
                        xi(e, (a = Ns(e.stateNode, r, a))),
                        4 !== Su && (Su = 2)),
                    !1
                  );
                var i = Error(o(520), { cause: r });
                if (
                  ((i = Xr(i, n)),
                  null === Nu ? (Nu = [i]) : Nu.push(i),
                  4 !== Su && (Su = 2),
                  null === t)
                )
                  return !0;
                (r = Xr(r, n)), (n = t);
                do {
                  switch (n.tag) {
                    case 3:
                      return (
                        (n.flags |= 65536),
                        (e = a & -a),
                        (n.lanes |= e),
                        xi(n, (e = Ns(n.stateNode, r, e))),
                        !1
                      );
                    case 1:
                      if (
                        ((t = n.type),
                        (i = n.stateNode),
                        0 === (128 & n.flags) &&
                          ("function" === typeof t.getDerivedStateFromError ||
                            (null !== i &&
                              "function" === typeof i.componentDidCatch &&
                              (null === _u || !_u.has(i)))))
                      )
                        return (
                          (n.flags |= 65536),
                          (a &= -a),
                          (n.lanes |= a),
                          Ls((a = Ms(a)), e, n, r),
                          xi(n, a),
                          !1
                        );
                  }
                  n = n.return;
                } while (null !== n);
                return !1;
              })(e, a, t, n, gu)
            )
              return (Su = 1), Cs(e, Xr(n, e.current)), void (mu = null);
          } catch (i) {
            if (null !== a) throw ((mu = a), i);
            return (Su = 1), Cs(e, Xr(n, e.current)), void (mu = null);
          }
          32768 & t.flags
            ? (da || 1 === r
                ? (e = !0)
                : wu || 0 !== (536870912 & gu)
                ? (e = !1)
                : ((bu = e = !0),
                  (2 === r || 9 === r || 3 === r || 6 === r) &&
                    null !== (r = Di.current) &&
                    13 === r.tag &&
                    (r.flags |= 16384)),
              pc(t, e))
            : hc(t);
        }
        function hc(e) {
          var t = e;
          do {
            if (0 !== (32768 & t.flags)) return void pc(t, bu);
            e = t.return;
            var n = hl(t.alternate, t, ku);
            if (null !== n) return void (mu = n);
            if (null !== (t = t.sibling)) return void (mu = t);
            mu = t = e;
          } while (null !== t);
          0 === Su && (Su = 5);
        }
        function pc(e, t) {
          do {
            var n = pl(e.alternate, e);
            if (null !== n) return (n.flags &= 32767), void (mu = n);
            if (
              (null !== (n = e.return) &&
                ((n.flags |= 32768),
                (n.subtreeFlags = 0),
                (n.deletions = null)),
              !t && null !== (e = e.sibling))
            )
              return void (mu = e);
            mu = e = n;
          } while (null !== e);
          (Su = 6), (mu = null);
        }
        function mc(e, t, n, r, a, i, s, l, u) {
          e.cancelPendingCommit = null;
          do {
            wc();
          } while (0 !== Fu);
          if (0 !== (6 & hu)) throw Error(o(327));
          if (null !== t) {
            if (t === e.current) throw Error(o(177));
            if (
              ((i = t.lanes | t.childLanes),
              (function (e, t, n, r, a, i) {
                var o = e.pendingLanes;
                (e.pendingLanes = n),
                  (e.suspendedLanes = 0),
                  (e.pingedLanes = 0),
                  (e.warmLanes = 0),
                  (e.expiredLanes &= n),
                  (e.entangledLanes &= n),
                  (e.errorRecoveryDisabledLanes &= n),
                  (e.shellSuspendCounter = 0);
                var s = e.entanglements,
                  l = e.expirationTimes,
                  u = e.hiddenUpdates;
                for (n = o & ~n; 0 < n; ) {
                  var c = 31 - we(n),
                    d = 1 << c;
                  (s[c] = 0), (l[c] = -1);
                  var f = u[c];
                  if (null !== f)
                    for (u[c] = null, c = 0; c < f.length; c++) {
                      var h = f[c];
                      null !== h && (h.lane &= -536870913);
                    }
                  n &= ~d;
                }
                0 !== r && Re(e, r, 0),
                  0 !== i &&
                    0 === a &&
                    0 !== e.tag &&
                    (e.suspendedLanes |= i & ~(o & ~t));
              })(e, n, (i |= Nr), s, l, u),
              e === pu && ((mu = pu = null), (gu = 0)),
              (Vu = t),
              (Ou = e),
              (Bu = n),
              (Iu = i),
              (Uu = a),
              ($u = r),
              0 !== (10256 & t.subtreeFlags) || 0 !== (10256 & t.flags)
                ? ((e.callbackNode = null),
                  (e.callbackPriority = 0),
                  ae(fe, function () {
                    return xc(), null;
                  }))
                : ((e.callbackNode = null), (e.callbackPriority = 0)),
              (r = 0 !== (13878 & t.flags)),
              0 !== (13878 & t.subtreeFlags) || r)
            ) {
              (r = z.T),
                (z.T = null),
                (a = j.p),
                (j.p = 2),
                (s = hu),
                (hu |= 4);
              try {
                !(function (e, t) {
                  if (((e = e.containerInfo), (pd = wf), ar((e = rr(e))))) {
                    if ("selectionStart" in e)
                      var n = { start: e.selectionStart, end: e.selectionEnd };
                    else
                      e: {
                        var r =
                          (n =
                            ((n = e.ownerDocument) && n.defaultView) || window)
                            .getSelection && n.getSelection();
                        if (r && 0 !== r.rangeCount) {
                          n = r.anchorNode;
                          var a = r.anchorOffset,
                            i = r.focusNode;
                          r = r.focusOffset;
                          try {
                            n.nodeType, i.nodeType;
                          } catch (g) {
                            n = null;
                            break e;
                          }
                          var s = 0,
                            l = -1,
                            u = -1,
                            c = 0,
                            d = 0,
                            f = e,
                            h = null;
                          t: for (;;) {
                            for (
                              var p;
                              f !== n ||
                                (0 !== a && 3 !== f.nodeType) ||
                                (l = s + a),
                                f !== i ||
                                  (0 !== r && 3 !== f.nodeType) ||
                                  (u = s + r),
                                3 === f.nodeType && (s += f.nodeValue.length),
                                null !== (p = f.firstChild);

                            )
                              (h = f), (f = p);
                            for (;;) {
                              if (f === e) break t;
                              if (
                                (h === n && ++c === a && (l = s),
                                h === i && ++d === r && (u = s),
                                null !== (p = f.nextSibling))
                              )
                                break;
                              h = (f = h).parentNode;
                            }
                            f = p;
                          }
                          n =
                            -1 === l || -1 === u ? null : { start: l, end: u };
                        } else n = null;
                      }
                    n = n || { start: 0, end: 0 };
                  } else n = null;
                  for (
                    md = { focusedElem: e, selectionRange: n }, wf = !1, Rl = t;
                    null !== Rl;

                  )
                    if (
                      ((e = (t = Rl).child),
                      0 !== (1028 & t.subtreeFlags) && null !== e)
                    )
                      (e.return = t), (Rl = e);
                    else
                      for (; null !== Rl; ) {
                        switch (
                          ((i = (t = Rl).alternate), (e = t.flags), t.tag)
                        ) {
                          case 0:
                            if (
                              0 !== (4 & e) &&
                              null !==
                                (e =
                                  null !== (e = t.updateQueue)
                                    ? e.events
                                    : null)
                            )
                              for (n = 0; n < e.length; n++)
                                (a = e[n]).ref.impl = a.nextImpl;
                            break;
                          case 11:
                          case 15:
                          case 5:
                          case 26:
                          case 27:
                          case 6:
                          case 4:
                          case 17:
                            break;
                          case 1:
                            if (0 !== (1024 & e) && null !== i) {
                              (e = void 0),
                                (n = t),
                                (a = i.memoizedProps),
                                (i = i.memoizedState),
                                (r = n.stateNode);
                              try {
                                var m = Ss(n.type, a);
                                (e = r.getSnapshotBeforeUpdate(m, i)),
                                  (r.__reactInternalSnapshotBeforeUpdate = e);
                              } catch (y) {
                                Sc(n, n.return, y);
                              }
                            }
                            break;
                          case 3:
                            if (0 !== (1024 & e))
                              if (
                                9 ===
                                (n = (e = t.stateNode.containerInfo).nodeType)
                              )
                                Nd(e);
                              else if (1 === n)
                                switch (e.nodeName) {
                                  case "HEAD":
                                  case "HTML":
                                  case "BODY":
                                    Nd(e);
                                    break;
                                  default:
                                    e.textContent = "";
                                }
                            break;
                          default:
                            if (0 !== (1024 & e)) throw Error(o(163));
                        }
                        if (null !== (e = t.sibling)) {
                          (e.return = t.return), (Rl = e);
                          break;
                        }
                        Rl = t.return;
                      }
                })(e, t);
              } finally {
                (hu = s), (j.p = a), (z.T = r);
              }
            }
            (Fu = 1), gc(), yc(), vc();
          }
        }
        function gc() {
          if (1 === Fu) {
            Fu = 0;
            var e = Ou,
              t = Vu,
              n = 0 !== (13878 & t.flags);
            if (0 !== (13878 & t.subtreeFlags) || n) {
              (n = z.T), (z.T = null);
              var r = j.p;
              j.p = 2;
              var a = hu;
              hu |= 4;
              try {
                Wl(t, e);
                var i = md,
                  o = rr(e.containerInfo),
                  s = i.focusedElem,
                  l = i.selectionRange;
                if (
                  o !== s &&
                  s &&
                  s.ownerDocument &&
                  nr(s.ownerDocument.documentElement, s)
                ) {
                  if (null !== l && ar(s)) {
                    var u = l.start,
                      c = l.end;
                    if ((void 0 === c && (c = u), "selectionStart" in s))
                      (s.selectionStart = u),
                        (s.selectionEnd = Math.min(c, s.value.length));
                    else {
                      var d = s.ownerDocument || document,
                        f = (d && d.defaultView) || window;
                      if (f.getSelection) {
                        var h = f.getSelection(),
                          p = s.textContent.length,
                          m = Math.min(l.start, p),
                          g = void 0 === l.end ? m : Math.min(l.end, p);
                        !h.extend && m > g && ((o = g), (g = m), (m = o));
                        var y = tr(s, m),
                          v = tr(s, g);
                        if (
                          y &&
                          v &&
                          (1 !== h.rangeCount ||
                            h.anchorNode !== y.node ||
                            h.anchorOffset !== y.offset ||
                            h.focusNode !== v.node ||
                            h.focusOffset !== v.offset)
                        ) {
                          var b = d.createRange();
                          b.setStart(y.node, y.offset),
                            h.removeAllRanges(),
                            m > g
                              ? (h.addRange(b), h.extend(v.node, v.offset))
                              : (b.setEnd(v.node, v.offset), h.addRange(b));
                        }
                      }
                    }
                  }
                  for (d = [], h = s; (h = h.parentNode); )
                    1 === h.nodeType &&
                      d.push({
                        element: h,
                        left: h.scrollLeft,
                        top: h.scrollTop,
                      });
                  for (
                    "function" === typeof s.focus && s.focus(), s = 0;
                    s < d.length;
                    s++
                  ) {
                    var w = d[s];
                    (w.element.scrollLeft = w.left),
                      (w.element.scrollTop = w.top);
                  }
                }
                (wf = !!pd), (md = pd = null);
              } finally {
                (hu = a), (j.p = r), (z.T = n);
              }
            }
            (e.current = t), (Fu = 2);
          }
        }
        function yc() {
          if (2 === Fu) {
            Fu = 0;
            var e = Ou,
              t = Vu,
              n = 0 !== (8772 & t.flags);
            if (0 !== (8772 & t.subtreeFlags) || n) {
              (n = z.T), (z.T = null);
              var r = j.p;
              j.p = 2;
              var a = hu;
              hu |= 4;
              try {
                zl(e, t.alternate, t);
              } finally {
                (hu = a), (j.p = r), (z.T = n);
              }
            }
            Fu = 3;
          }
        }
        function vc() {
          if (4 === Fu || 3 === Fu) {
            (Fu = 0), se();
            var e = Ou,
              t = Vu,
              n = Bu,
              r = $u;
            0 !== (10256 & t.subtreeFlags) || 0 !== (10256 & t.flags)
              ? (Fu = 5)
              : ((Fu = 0), (Vu = Ou = null), bc(e, e.pendingLanes));
            var a = e.pendingLanes;
            if (
              (0 === a && (_u = null),
              Fe(n),
              (t = t.stateNode),
              ve && "function" === typeof ve.onCommitFiberRoot)
            )
              try {
                ve.onCommitFiberRoot(
                  ye,
                  t,
                  void 0,
                  128 === (128 & t.current.flags)
                );
              } catch (l) {}
            if (null !== r) {
              (t = z.T), (a = j.p), (j.p = 2), (z.T = null);
              try {
                for (var i = e.onRecoverableError, o = 0; o < r.length; o++) {
                  var s = r[o];
                  i(s.value, { componentStack: s.stack });
                }
              } finally {
                (z.T = t), (j.p = a);
              }
            }
            0 !== (3 & Bu) && wc(),
              jc(e),
              (a = e.pendingLanes),
              0 !== (261930 & n) && 0 !== (42 & a)
                ? e === Wu
                  ? Hu++
                  : ((Hu = 0), (Wu = e))
                : (Hu = 0),
              _c(0, !1);
          }
        }
        function bc(e, t) {
          0 === (e.pooledCacheLanes &= t) &&
            null != (t = e.pooledCache) &&
            ((e.pooledCache = null), Ba(t));
        }
        function wc() {
          return gc(), yc(), vc(), xc();
        }
        function xc() {
          if (5 !== Fu) return !1;
          var e = Ou,
            t = Iu;
          Iu = 0;
          var n = Fe(Bu),
            r = z.T,
            a = j.p;
          try {
            (j.p = 32 > n ? 32 : n), (z.T = null), (n = Uu), (Uu = null);
            var i = Ou,
              s = Bu;
            if (((Fu = 0), (Vu = Ou = null), (Bu = 0), 0 !== (6 & hu)))
              throw Error(o(331));
            var l = hu;
            if (
              ((hu |= 4),
              lu(i.current),
              eu(i, i.current, s, n),
              (hu = l),
              _c(0, !1),
              ve && "function" === typeof ve.onPostCommitFiberRoot)
            )
              try {
                ve.onPostCommitFiberRoot(ye, i);
              } catch (u) {}
            return !0;
          } finally {
            (j.p = a), (z.T = r), bc(e, t);
          }
        }
        function kc(e, t, n) {
          (t = Xr(n, t)),
            null !== (e = bi(e, (t = Ns(e.stateNode, t, 2)), 2)) &&
              (De(e, 2), jc(e));
        }
        function Sc(e, t, n) {
          if (3 === e.tag) kc(e, e, n);
          else
            for (; null !== t; ) {
              if (3 === t.tag) {
                kc(t, e, n);
                break;
              }
              if (1 === t.tag) {
                var r = t.stateNode;
                if (
                  "function" === typeof t.type.getDerivedStateFromError ||
                  ("function" === typeof r.componentDidCatch &&
                    (null === _u || !_u.has(r)))
                ) {
                  (e = Xr(n, e)),
                    null !== (r = bi(t, (n = Ms(2)), 2)) &&
                      (Ls(n, r, t, e), De(r, 2), jc(r));
                  break;
                }
              }
              t = t.return;
            }
        }
        function Ec(e, t, n) {
          var r = e.pingCache;
          if (null === r) {
            r = e.pingCache = new fu();
            var a = new Set();
            r.set(t, a);
          } else void 0 === (a = r.get(t)) && ((a = new Set()), r.set(t, a));
          a.has(n) ||
            ((xu = !0), a.add(n), (e = Tc.bind(null, e, t, n)), t.then(e, e));
        }
        function Tc(e, t, n) {
          var r = e.pingCache;
          null !== r && r.delete(t),
            (e.pingedLanes |= e.suspendedLanes & n),
            (e.warmLanes &= ~n),
            pu === e &&
              (gu & n) === n &&
              (4 === Su ||
              (3 === Su && (62914560 & gu) === gu && 300 > le() - Du)
                ? 0 === (2 & hu) && tc(e, 0)
                : (Pu |= n),
              Au === gu && (Au = 0)),
            jc(e);
        }
        function Pc(e, t) {
          0 === t && (t = Me()), null !== (e = Rr(e, t)) && (De(e, t), jc(e));
        }
        function Cc(e) {
          var t = e.memoizedState,
            n = 0;
          null !== t && (n = t.retryLane), Pc(e, n);
        }
        function Ac(e, t) {
          var n = 0;
          switch (e.tag) {
            case 31:
            case 13:
              var r = e.stateNode,
                a = e.memoizedState;
              null !== a && (n = a.retryLane);
              break;
            case 19:
              r = e.stateNode;
              break;
            case 22:
              r = e.stateNode._retryCache;
              break;
            default:
              throw Error(o(314));
          }
          null !== r && r.delete(t), Pc(e, n);
        }
        var Nc = null,
          Mc = null,
          Lc = !1,
          Dc = !1,
          Rc = !1,
          zc = 0;
        function jc(e) {
          e !== Mc &&
            null === e.next &&
            (null === Mc ? (Nc = Mc = e) : (Mc = Mc.next = e)),
            (Dc = !0),
            Lc ||
              ((Lc = !0),
              Ed(function () {
                0 !== (6 & hu) ? ae(ce, Fc) : Oc();
              }));
        }
        function _c(e, t) {
          if (!Rc && Dc) {
            Rc = !0;
            do {
              for (var n = !1, r = Nc; null !== r; ) {
                if (!t)
                  if (0 !== e) {
                    var a = r.pendingLanes;
                    if (0 === a) var i = 0;
                    else {
                      var o = r.suspendedLanes,
                        s = r.pingedLanes;
                      (i = (1 << (31 - we(42 | e) + 1)) - 1),
                        (i =
                          201326741 & (i &= a & ~(o & ~s))
                            ? (201326741 & i) | 1
                            : i
                            ? 2 | i
                            : 0);
                    }
                    0 !== i && ((n = !0), Ic(r, i));
                  } else
                    (i = gu),
                      0 ===
                        (3 &
                          (i = Ce(
                            r,
                            r === pu ? i : 0,
                            null !== r.cancelPendingCommit ||
                              -1 !== r.timeoutHandle
                          ))) ||
                        Ae(r, i) ||
                        ((n = !0), Ic(r, i));
                r = r.next;
              }
            } while (n);
            Rc = !1;
          }
        }
        function Fc() {
          Oc();
        }
        function Oc() {
          Dc = Lc = !1;
          var e = 0;
          0 !== zc &&
            (function () {
              var e = window.event;
              if (e && "popstate" === e.type) return e !== wd && ((wd = e), !0);
              return (wd = null), !1;
            })() &&
            (e = zc);
          for (var t = le(), n = null, r = Nc; null !== r; ) {
            var a = r.next,
              i = Vc(r, t);
            0 === i
              ? ((r.next = null),
                null === n ? (Nc = a) : (n.next = a),
                null === a && (Mc = n))
              : ((n = r), (0 !== e || 0 !== (3 & i)) && (Dc = !0)),
              (r = a);
          }
          (0 !== Fu && 5 !== Fu) || _c(e, !1), 0 !== zc && (zc = 0);
        }
        function Vc(e, t) {
          for (
            var n = e.suspendedLanes,
              r = e.pingedLanes,
              a = e.expirationTimes,
              i = -62914561 & e.pendingLanes;
            0 < i;

          ) {
            var o = 31 - we(i),
              s = 1 << o,
              l = a[o];
            -1 === l
              ? (0 !== (s & n) && 0 === (s & r)) || (a[o] = Ne(s, t))
              : l <= t && (e.expiredLanes |= s),
              (i &= ~s);
          }
          if (
            ((n = gu),
            (n = Ce(
              e,
              e === (t = pu) ? n : 0,
              null !== e.cancelPendingCommit || -1 !== e.timeoutHandle
            )),
            (r = e.callbackNode),
            0 === n ||
              (e === t && (2 === yu || 9 === yu)) ||
              null !== e.cancelPendingCommit)
          )
            return (
              null !== r && null !== r && ie(r),
              (e.callbackNode = null),
              (e.callbackPriority = 0)
            );
          if (0 === (3 & n) || Ae(e, n)) {
            if ((t = n & -n) === e.callbackPriority) return t;
            switch ((null !== r && ie(r), Fe(n))) {
              case 2:
              case 8:
                n = de;
                break;
              case 32:
              default:
                n = fe;
                break;
              case 268435456:
                n = pe;
            }
            return (
              (r = Bc.bind(null, e)),
              (n = ae(n, r)),
              (e.callbackPriority = t),
              (e.callbackNode = n),
              t
            );
          }
          return (
            null !== r && null !== r && ie(r),
            (e.callbackPriority = 2),
            (e.callbackNode = null),
            2
          );
        }
        function Bc(e, t) {
          if (0 !== Fu && 5 !== Fu)
            return (e.callbackNode = null), (e.callbackPriority = 0), null;
          var n = e.callbackNode;
          if (wc() && e.callbackNode !== n) return null;
          var r = gu;
          return 0 ===
            (r = Ce(
              e,
              e === pu ? r : 0,
              null !== e.cancelPendingCommit || -1 !== e.timeoutHandle
            ))
            ? null
            : (Ku(e, r, t),
              Vc(e, le()),
              null != e.callbackNode && e.callbackNode === n
                ? Bc.bind(null, e)
                : null);
        }
        function Ic(e, t) {
          if (wc()) return null;
          Ku(e, t, !0);
        }
        function Uc() {
          if (0 === zc) {
            var e = $a;
            0 === e && ((e = Se), 0 === (261888 & (Se <<= 1)) && (Se = 256)),
              (zc = e);
          }
          return zc;
        }
        function $c(e) {
          return null == e || "symbol" === typeof e || "boolean" === typeof e
            ? null
            : "function" === typeof e
            ? e
            : Lt("" + e);
        }
        function Hc(e, t) {
          var n = t.ownerDocument.createElement("input");
          return (
            (n.name = t.name),
            (n.value = t.value),
            e.id && n.setAttribute("form", e.id),
            t.parentNode.insertBefore(n, t),
            (e = new FormData(e)),
            n.parentNode.removeChild(n),
            e
          );
        }
        for (var Wc = 0; Wc < Er.length; Wc++) {
          var qc = Er[Wc];
          Tr(qc.toLowerCase(), "on" + (qc[0].toUpperCase() + qc.slice(1)));
        }
        Tr(gr, "onAnimationEnd"),
          Tr(yr, "onAnimationIteration"),
          Tr(vr, "onAnimationStart"),
          Tr("dblclick", "onDoubleClick"),
          Tr("focusin", "onFocus"),
          Tr("focusout", "onBlur"),
          Tr(br, "onTransitionRun"),
          Tr(wr, "onTransitionStart"),
          Tr(xr, "onTransitionCancel"),
          Tr(kr, "onTransitionEnd"),
          at("onMouseEnter", ["mouseout", "mouseover"]),
          at("onMouseLeave", ["mouseout", "mouseover"]),
          at("onPointerEnter", ["pointerout", "pointerover"]),
          at("onPointerLeave", ["pointerout", "pointerover"]),
          rt(
            "onChange",
            "change click focusin focusout input keydown keyup selectionchange".split(
              " "
            )
          ),
          rt(
            "onSelect",
            "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
              " "
            )
          ),
          rt("onBeforeInput", [
            "compositionend",
            "keypress",
            "textInput",
            "paste",
          ]),
          rt(
            "onCompositionEnd",
            "compositionend focusout keydown keypress keyup mousedown".split(
              " "
            )
          ),
          rt(
            "onCompositionStart",
            "compositionstart focusout keydown keypress keyup mousedown".split(
              " "
            )
          ),
          rt(
            "onCompositionUpdate",
            "compositionupdate focusout keydown keypress keyup mousedown".split(
              " "
            )
          );
        var Yc =
            "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
              " "
            ),
          Xc = new Set(
            "beforetoggle cancel close invalid load scroll scrollend toggle"
              .split(" ")
              .concat(Yc)
          );
        function Kc(e, t) {
          t = 0 !== (4 & t);
          for (var n = 0; n < e.length; n++) {
            var r = e[n],
              a = r.event;
            r = r.listeners;
            e: {
              var i = void 0;
              if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                  var s = r[o],
                    l = s.instance,
                    u = s.currentTarget;
                  if (((s = s.listener), l !== i && a.isPropagationStopped()))
                    break e;
                  (i = s), (a.currentTarget = u);
                  try {
                    i(a);
                  } catch (c) {
                    Pr(c);
                  }
                  (a.currentTarget = null), (i = l);
                }
              else
                for (o = 0; o < r.length; o++) {
                  if (
                    ((l = (s = r[o]).instance),
                    (u = s.currentTarget),
                    (s = s.listener),
                    l !== i && a.isPropagationStopped())
                  )
                    break e;
                  (i = s), (a.currentTarget = u);
                  try {
                    i(a);
                  } catch (c) {
                    Pr(c);
                  }
                  (a.currentTarget = null), (i = l);
                }
            }
          }
        }
        function Qc(e, t) {
          var n = t[He];
          void 0 === n && (n = t[He] = new Set());
          var r = e + "__bubble";
          n.has(r) || (ed(t, e, 2, !1), n.add(r));
        }
        function Gc(e, t, n) {
          var r = 0;
          t && (r |= 4), ed(n, e, r, t);
        }
        var Zc = "_reactListening" + Math.random().toString(36).slice(2);
        function Jc(e) {
          if (!e[Zc]) {
            (e[Zc] = !0),
              tt.forEach(function (t) {
                "selectionchange" !== t &&
                  (Xc.has(t) || Gc(t, !1, e), Gc(t, !0, e));
              });
            var t = 9 === e.nodeType ? e : e.ownerDocument;
            null === t || t[Zc] || ((t[Zc] = !0), Gc("selectionchange", !1, t));
          }
        }
        function ed(e, t, n, r) {
          switch (Cf(t)) {
            case 2:
              var a = xf;
              break;
            case 8:
              a = kf;
              break;
            default:
              a = Sf;
          }
          (n = a.bind(null, t, n, e)),
            (a = void 0),
            !Ut ||
              ("touchstart" !== t && "touchmove" !== t && "wheel" !== t) ||
              (a = !0),
            r
              ? void 0 !== a
                ? e.addEventListener(t, n, { capture: !0, passive: a })
                : e.addEventListener(t, n, !0)
              : void 0 !== a
              ? e.addEventListener(t, n, { passive: a })
              : e.addEventListener(t, n, !1);
        }
        function td(e, t, n, r, a) {
          var i = r;
          if (0 === (1 & t) && 0 === (2 & t) && null !== r)
            e: for (;;) {
              if (null === r) return;
              var o = r.tag;
              if (3 === o || 4 === o) {
                var s = r.stateNode.containerInfo;
                if (s === a) break;
                if (4 === o)
                  for (o = r.return; null !== o; ) {
                    var u = o.tag;
                    if ((3 === u || 4 === u) && o.stateNode.containerInfo === a)
                      return;
                    o = o.return;
                  }
                for (; null !== s; ) {
                  if (null === (o = Qe(s))) return;
                  if (5 === (u = o.tag) || 6 === u || 26 === u || 27 === u) {
                    r = i = o;
                    continue e;
                  }
                  s = s.parentNode;
                }
              }
              r = r.return;
            }
          Vt(function () {
            var r = i,
              a = zt(n),
              o = [];
            e: {
              var s = Sr.get(e);
              if (void 0 !== s) {
                var u = nn,
                  c = e;
                switch (e) {
                  case "keypress":
                    if (0 === Xt(n)) break e;
                  case "keydown":
                  case "keyup":
                    u = vn;
                    break;
                  case "focusin":
                    (c = "focus"), (u = un);
                    break;
                  case "focusout":
                    (c = "blur"), (u = un);
                    break;
                  case "beforeblur":
                  case "afterblur":
                    u = un;
                    break;
                  case "click":
                    if (2 === n.button) break e;
                  case "auxclick":
                  case "dblclick":
                  case "mousedown":
                  case "mousemove":
                  case "mouseup":
                  case "mouseout":
                  case "mouseover":
                  case "contextmenu":
                    u = sn;
                    break;
                  case "drag":
                  case "dragend":
                  case "dragenter":
                  case "dragexit":
                  case "dragleave":
                  case "dragover":
                  case "dragstart":
                  case "drop":
                    u = ln;
                    break;
                  case "touchcancel":
                  case "touchend":
                  case "touchmove":
                  case "touchstart":
                    u = wn;
                    break;
                  case gr:
                  case yr:
                  case vr:
                    u = cn;
                    break;
                  case kr:
                    u = xn;
                    break;
                  case "scroll":
                  case "scrollend":
                    u = an;
                    break;
                  case "wheel":
                    u = kn;
                    break;
                  case "copy":
                  case "cut":
                  case "paste":
                    u = dn;
                    break;
                  case "gotpointercapture":
                  case "lostpointercapture":
                  case "pointercancel":
                  case "pointerdown":
                  case "pointermove":
                  case "pointerout":
                  case "pointerover":
                  case "pointerup":
                    u = bn;
                    break;
                  case "toggle":
                  case "beforetoggle":
                    u = Sn;
                }
                var d = 0 !== (4 & t),
                  f = !d && ("scroll" === e || "scrollend" === e),
                  h = d ? (null !== s ? s + "Capture" : null) : s;
                d = [];
                for (var p, m = r; null !== m; ) {
                  var g = m;
                  if (
                    ((p = g.stateNode),
                    (5 !== (g = g.tag) && 26 !== g && 27 !== g) ||
                      null === p ||
                      null === h ||
                      (null != (g = Bt(m, h)) && d.push(nd(m, g, p))),
                    f)
                  )
                    break;
                  m = m.return;
                }
                0 < d.length &&
                  ((s = new u(s, c, null, n, a)),
                  o.push({ event: s, listeners: d }));
              }
            }
            if (0 === (7 & t)) {
              if (
                ((u = "mouseout" === e || "pointerout" === e),
                (!(s = "mouseover" === e || "pointerover" === e) ||
                  n === Rt ||
                  !(c = n.relatedTarget || n.fromElement) ||
                  (!Qe(c) && !c[$e])) &&
                  (u || s) &&
                  ((s =
                    a.window === a
                      ? a
                      : (s = a.ownerDocument)
                      ? s.defaultView || s.parentWindow
                      : window),
                  u
                    ? ((u = r),
                      null !==
                        (c = (c = n.relatedTarget || n.toElement)
                          ? Qe(c)
                          : null) &&
                        ((f = l(c)),
                        (d = c.tag),
                        c !== f || (5 !== d && 27 !== d && 6 !== d)) &&
                        (c = null))
                    : ((u = null), (c = r)),
                  u !== c))
              ) {
                if (
                  ((d = sn),
                  (g = "onMouseLeave"),
                  (h = "onMouseEnter"),
                  (m = "mouse"),
                  ("pointerout" !== e && "pointerover" !== e) ||
                    ((d = bn),
                    (g = "onPointerLeave"),
                    (h = "onPointerEnter"),
                    (m = "pointer")),
                  (f = null == u ? s : Ze(u)),
                  (p = null == c ? s : Ze(c)),
                  ((s = new d(g, m + "leave", u, n, a)).target = f),
                  (s.relatedTarget = p),
                  (g = null),
                  Qe(a) === r &&
                    (((d = new d(h, m + "enter", c, n, a)).target = p),
                    (d.relatedTarget = f),
                    (g = d)),
                  (f = g),
                  u && c)
                )
                  e: {
                    for (d = ad, m = c, p = 0, g = h = u; g; g = d(g)) p++;
                    g = 0;
                    for (var y = m; y; y = d(y)) g++;
                    for (; 0 < p - g; ) (h = d(h)), p--;
                    for (; 0 < g - p; ) (m = d(m)), g--;
                    for (; p--; ) {
                      if (h === m || (null !== m && h === m.alternate)) {
                        d = h;
                        break e;
                      }
                      (h = d(h)), (m = d(m));
                    }
                    d = null;
                  }
                else d = null;
                null !== u && id(o, s, u, d, !1),
                  null !== c && null !== f && id(o, f, c, d, !0);
              }
              if (
                "select" ===
                  (u =
                    (s = r ? Ze(r) : window).nodeName &&
                    s.nodeName.toLowerCase()) ||
                ("input" === u && "file" === s.type)
              )
                var v = In;
              else if (jn(s))
                if (Un) v = Gn;
                else {
                  v = Kn;
                  var b = Xn;
                }
              else
                !(u = s.nodeName) ||
                "input" !== u.toLowerCase() ||
                ("checkbox" !== s.type && "radio" !== s.type)
                  ? r && At(r.elementType) && (v = In)
                  : (v = Qn);
              switch (
                (v && (v = v(e, r))
                  ? _n(o, v, n, a)
                  : (b && b(e, s, r),
                    "focusout" === e &&
                      r &&
                      "number" === s.type &&
                      null != r.memoizedProps.value &&
                      wt(s, "number", s.value)),
                (b = r ? Ze(r) : window),
                e)
              ) {
                case "focusin":
                  (jn(b) || "true" === b.contentEditable) &&
                    ((or = b), (sr = r), (lr = null));
                  break;
                case "focusout":
                  lr = sr = or = null;
                  break;
                case "mousedown":
                  ur = !0;
                  break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                  (ur = !1), cr(o, n, a);
                  break;
                case "selectionchange":
                  if (ir) break;
                case "keydown":
                case "keyup":
                  cr(o, n, a);
              }
              var w;
              if (Tn)
                e: {
                  switch (e) {
                    case "compositionstart":
                      var x = "onCompositionStart";
                      break e;
                    case "compositionend":
                      x = "onCompositionEnd";
                      break e;
                    case "compositionupdate":
                      x = "onCompositionUpdate";
                      break e;
                  }
                  x = void 0;
                }
              else
                Rn
                  ? Ln(e, n) && (x = "onCompositionEnd")
                  : "keydown" === e &&
                    229 === n.keyCode &&
                    (x = "onCompositionStart");
              x &&
                (An &&
                  "ko" !== n.locale &&
                  (Rn || "onCompositionStart" !== x
                    ? "onCompositionEnd" === x && Rn && (w = Yt())
                    : ((Wt = "value" in (Ht = a) ? Ht.value : Ht.textContent),
                      (Rn = !0))),
                0 < (b = rd(r, x)).length &&
                  ((x = new fn(x, e, null, n, a)),
                  o.push({ event: x, listeners: b }),
                  w ? (x.data = w) : null !== (w = Dn(n)) && (x.data = w))),
                (w = Cn
                  ? (function (e, t) {
                      switch (e) {
                        case "compositionend":
                          return Dn(t);
                        case "keypress":
                          return 32 !== t.which ? null : ((Mn = !0), Nn);
                        case "textInput":
                          return (e = t.data) === Nn && Mn ? null : e;
                        default:
                          return null;
                      }
                    })(e, n)
                  : (function (e, t) {
                      if (Rn)
                        return "compositionend" === e || (!Tn && Ln(e, t))
                          ? ((e = Yt()), (qt = Wt = Ht = null), (Rn = !1), e)
                          : null;
                      switch (e) {
                        case "paste":
                        default:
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
                          return An && "ko" !== t.locale ? null : t.data;
                      }
                    })(e, n)) &&
                  0 < (x = rd(r, "onBeforeInput")).length &&
                  ((b = new fn("onBeforeInput", "beforeinput", null, n, a)),
                  o.push({ event: b, listeners: x }),
                  (b.data = w)),
                (function (e, t, n, r, a) {
                  if ("submit" === t && n && n.stateNode === a) {
                    var i = $c((a[Ue] || null).action),
                      o = r.submitter;
                    o &&
                      null !==
                        (t = (t = o[Ue] || null)
                          ? $c(t.formAction)
                          : o.getAttribute("formAction")) &&
                      ((i = t), (o = null));
                    var s = new nn("action", "action", null, r, a);
                    e.push({
                      event: s,
                      listeners: [
                        {
                          instance: null,
                          listener: function () {
                            if (r.defaultPrevented) {
                              if (0 !== zc) {
                                var e = o ? Hc(a, o) : new FormData(a);
                                ts(
                                  n,
                                  {
                                    pending: !0,
                                    data: e,
                                    method: a.method,
                                    action: i,
                                  },
                                  null,
                                  e
                                );
                              }
                            } else
                              "function" === typeof i &&
                                (s.preventDefault(),
                                (e = o ? Hc(a, o) : new FormData(a)),
                                ts(
                                  n,
                                  {
                                    pending: !0,
                                    data: e,
                                    method: a.method,
                                    action: i,
                                  },
                                  i,
                                  e
                                ));
                          },
                          currentTarget: a,
                        },
                      ],
                    });
                  }
                })(o, e, r, n, a);
            }
            Kc(o, t);
          });
        }
        function nd(e, t, n) {
          return { instance: e, listener: t, currentTarget: n };
        }
        function rd(e, t) {
          for (var n = t + "Capture", r = []; null !== e; ) {
            var a = e,
              i = a.stateNode;
            if (
              ((5 !== (a = a.tag) && 26 !== a && 27 !== a) ||
                null === i ||
                (null != (a = Bt(e, n)) && r.unshift(nd(e, a, i)),
                null != (a = Bt(e, t)) && r.push(nd(e, a, i))),
              3 === e.tag)
            )
              return r;
            e = e.return;
          }
          return [];
        }
        function ad(e) {
          if (null === e) return null;
          do {
            e = e.return;
          } while (e && 5 !== e.tag && 27 !== e.tag);
          return e || null;
        }
        function id(e, t, n, r, a) {
          for (var i = t._reactName, o = []; null !== n && n !== r; ) {
            var s = n,
              l = s.alternate,
              u = s.stateNode;
            if (((s = s.tag), null !== l && l === r)) break;
            (5 !== s && 26 !== s && 27 !== s) ||
              null === u ||
              ((l = u),
              a
                ? null != (u = Bt(n, i)) && o.unshift(nd(n, u, l))
                : a || (null != (u = Bt(n, i)) && o.push(nd(n, u, l)))),
              (n = n.return);
          }
          0 !== o.length && e.push({ event: t, listeners: o });
        }
        var od = /\r\n?/g,
          sd = /\u0000|\uFFFD/g;
        function ld(e) {
          return ("string" === typeof e ? e : "" + e)
            .replace(od, "\n")
            .replace(sd, "");
        }
        function ud(e, t) {
          return (t = ld(t)), ld(e) === t;
        }
        function cd(e, t, n, r, a, i) {
          switch (n) {
            case "children":
              "string" === typeof r
                ? "body" === t || ("textarea" === t && "" === r) || Et(e, r)
                : ("number" === typeof r || "bigint" === typeof r) &&
                  "body" !== t &&
                  Et(e, "" + r);
              break;
            case "className":
              ut(e, "class", r);
              break;
            case "tabIndex":
              ut(e, "tabindex", r);
              break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
              ut(e, n, r);
              break;
            case "style":
              Ct(e, r, i);
              break;
            case "data":
              if ("object" !== t) {
                ut(e, "data", r);
                break;
              }
            case "src":
            case "href":
              if ("" === r && ("a" !== t || "href" !== n)) {
                e.removeAttribute(n);
                break;
              }
              if (
                null == r ||
                "function" === typeof r ||
                "symbol" === typeof r ||
                "boolean" === typeof r
              ) {
                e.removeAttribute(n);
                break;
              }
              (r = Lt("" + r)), e.setAttribute(n, r);
              break;
            case "action":
            case "formAction":
              if ("function" === typeof r) {
                e.setAttribute(
                  n,
                  "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
                );
                break;
              }
              if (
                ("function" === typeof i &&
                  ("formAction" === n
                    ? ("input" !== t && cd(e, t, "name", a.name, a, null),
                      cd(e, t, "formEncType", a.formEncType, a, null),
                      cd(e, t, "formMethod", a.formMethod, a, null),
                      cd(e, t, "formTarget", a.formTarget, a, null))
                    : (cd(e, t, "encType", a.encType, a, null),
                      cd(e, t, "method", a.method, a, null),
                      cd(e, t, "target", a.target, a, null))),
                null == r || "symbol" === typeof r || "boolean" === typeof r)
              ) {
                e.removeAttribute(n);
                break;
              }
              (r = Lt("" + r)), e.setAttribute(n, r);
              break;
            case "onClick":
              null != r && (e.onclick = Dt);
              break;
            case "onScroll":
              null != r && Qc("scroll", e);
              break;
            case "onScrollEnd":
              null != r && Qc("scrollend", e);
              break;
            case "dangerouslySetInnerHTML":
              if (null != r) {
                if ("object" !== typeof r || !("__html" in r))
                  throw Error(o(61));
                if (null != (n = r.__html)) {
                  if (null != a.children) throw Error(o(60));
                  e.innerHTML = n;
                }
              }
              break;
            case "multiple":
              e.multiple =
                r && "function" !== typeof r && "symbol" !== typeof r;
              break;
            case "muted":
              e.muted = r && "function" !== typeof r && "symbol" !== typeof r;
              break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
            case "autoFocus":
              break;
            case "xlinkHref":
              if (
                null == r ||
                "function" === typeof r ||
                "boolean" === typeof r ||
                "symbol" === typeof r
              ) {
                e.removeAttribute("xlink:href");
                break;
              }
              (n = Lt("" + r)),
                e.setAttributeNS(
                  "http://www.w3.org/1999/xlink",
                  "xlink:href",
                  n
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
              null != r && "function" !== typeof r && "symbol" !== typeof r
                ? e.setAttribute(n, "" + r)
                : e.removeAttribute(n);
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
              r && "function" !== typeof r && "symbol" !== typeof r
                ? e.setAttribute(n, "")
                : e.removeAttribute(n);
              break;
            case "capture":
            case "download":
              !0 === r
                ? e.setAttribute(n, "")
                : !1 !== r &&
                  null != r &&
                  "function" !== typeof r &&
                  "symbol" !== typeof r
                ? e.setAttribute(n, r)
                : e.removeAttribute(n);
              break;
            case "cols":
            case "rows":
            case "size":
            case "span":
              null != r &&
              "function" !== typeof r &&
              "symbol" !== typeof r &&
              !isNaN(r) &&
              1 <= r
                ? e.setAttribute(n, r)
                : e.removeAttribute(n);
              break;
            case "rowSpan":
            case "start":
              null == r ||
              "function" === typeof r ||
              "symbol" === typeof r ||
              isNaN(r)
                ? e.removeAttribute(n)
                : e.setAttribute(n, r);
              break;
            case "popover":
              Qc("beforetoggle", e), Qc("toggle", e), lt(e, "popover", r);
              break;
            case "xlinkActuate":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
              break;
            case "xlinkArcrole":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
              break;
            case "xlinkRole":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
              break;
            case "xlinkShow":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
              break;
            case "xlinkTitle":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
              break;
            case "xlinkType":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
              break;
            case "xmlBase":
              ct(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
              break;
            case "xmlLang":
              ct(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
              break;
            case "xmlSpace":
              ct(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
              break;
            case "is":
              lt(e, "is", r);
              break;
            case "innerText":
            case "textContent":
              break;
            default:
              (!(2 < n.length) ||
                ("o" !== n[0] && "O" !== n[0]) ||
                ("n" !== n[1] && "N" !== n[1])) &&
                lt(e, (n = Nt.get(n) || n), r);
          }
        }
        function dd(e, t, n, r, a, i) {
          switch (n) {
            case "style":
              Ct(e, r, i);
              break;
            case "dangerouslySetInnerHTML":
              if (null != r) {
                if ("object" !== typeof r || !("__html" in r))
                  throw Error(o(61));
                if (null != (n = r.__html)) {
                  if (null != a.children) throw Error(o(60));
                  e.innerHTML = n;
                }
              }
              break;
            case "children":
              "string" === typeof r
                ? Et(e, r)
                : ("number" === typeof r || "bigint" === typeof r) &&
                  Et(e, "" + r);
              break;
            case "onScroll":
              null != r && Qc("scroll", e);
              break;
            case "onScrollEnd":
              null != r && Qc("scrollend", e);
              break;
            case "onClick":
              null != r && (e.onclick = Dt);
              break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
            case "innerText":
            case "textContent":
              break;
            default:
              nt.hasOwnProperty(n) ||
                ("o" !== n[0] ||
                "n" !== n[1] ||
                ((a = n.endsWith("Capture")),
                (t = n.slice(2, a ? n.length - 7 : void 0)),
                "function" ===
                  typeof (i = null != (i = e[Ue] || null) ? i[n] : null) &&
                  e.removeEventListener(t, i, a),
                "function" !== typeof r)
                  ? n in e
                    ? (e[n] = r)
                    : !0 === r
                    ? e.setAttribute(n, "")
                    : lt(e, n, r)
                  : ("function" !== typeof i &&
                      null !== i &&
                      (n in e
                        ? (e[n] = null)
                        : e.hasAttribute(n) && e.removeAttribute(n)),
                    e.addEventListener(t, r, a)));
          }
        }
        function fd(e, t, n) {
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
              Qc("error", e), Qc("load", e);
              var r,
                a = !1,
                i = !1;
              for (r in n)
                if (n.hasOwnProperty(r)) {
                  var s = n[r];
                  if (null != s)
                    switch (r) {
                      case "src":
                        a = !0;
                        break;
                      case "srcSet":
                        i = !0;
                        break;
                      case "children":
                      case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                      default:
                        cd(e, t, r, s, n, null);
                    }
                }
              return (
                i && cd(e, t, "srcSet", n.srcSet, n, null),
                void (a && cd(e, t, "src", n.src, n, null))
              );
            case "input":
              Qc("invalid", e);
              var l = (r = s = i = null),
                u = null,
                c = null;
              for (a in n)
                if (n.hasOwnProperty(a)) {
                  var d = n[a];
                  if (null != d)
                    switch (a) {
                      case "name":
                        i = d;
                        break;
                      case "type":
                        s = d;
                        break;
                      case "checked":
                        u = d;
                        break;
                      case "defaultChecked":
                        c = d;
                        break;
                      case "value":
                        r = d;
                        break;
                      case "defaultValue":
                        l = d;
                        break;
                      case "children":
                      case "dangerouslySetInnerHTML":
                        if (null != d) throw Error(o(137, t));
                        break;
                      default:
                        cd(e, t, a, d, n, null);
                    }
                }
              return void bt(e, r, l, u, c, s, i, !1);
            case "select":
              for (i in (Qc("invalid", e), (a = s = r = null), n))
                if (n.hasOwnProperty(i) && null != (l = n[i]))
                  switch (i) {
                    case "value":
                      r = l;
                      break;
                    case "defaultValue":
                      s = l;
                      break;
                    case "multiple":
                      a = l;
                    default:
                      cd(e, t, i, l, n, null);
                  }
              return (
                (t = r),
                (n = s),
                (e.multiple = !!a),
                void (null != t
                  ? xt(e, !!a, t, !1)
                  : null != n && xt(e, !!a, n, !0))
              );
            case "textarea":
              for (s in (Qc("invalid", e), (r = i = a = null), n))
                if (n.hasOwnProperty(s) && null != (l = n[s]))
                  switch (s) {
                    case "value":
                      a = l;
                      break;
                    case "defaultValue":
                      i = l;
                      break;
                    case "children":
                      r = l;
                      break;
                    case "dangerouslySetInnerHTML":
                      if (null != l) throw Error(o(91));
                      break;
                    default:
                      cd(e, t, s, l, n, null);
                  }
              return void St(e, a, i, r);
            case "option":
              for (u in n)
                if (n.hasOwnProperty(u) && null != (a = n[u]))
                  if ("selected" === u)
                    e.selected =
                      a && "function" !== typeof a && "symbol" !== typeof a;
                  else cd(e, t, u, a, n, null);
              return;
            case "dialog":
              Qc("beforetoggle", e),
                Qc("toggle", e),
                Qc("cancel", e),
                Qc("close", e);
              break;
            case "iframe":
            case "object":
              Qc("load", e);
              break;
            case "video":
            case "audio":
              for (a = 0; a < Yc.length; a++) Qc(Yc[a], e);
              break;
            case "image":
              Qc("error", e), Qc("load", e);
              break;
            case "details":
              Qc("toggle", e);
              break;
            case "embed":
            case "source":
            case "link":
              Qc("error", e), Qc("load", e);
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
              for (c in n)
                if (n.hasOwnProperty(c) && null != (a = n[c]))
                  switch (c) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                      throw Error(o(137, t));
                    default:
                      cd(e, t, c, a, n, null);
                  }
              return;
            default:
              if (At(t)) {
                for (d in n)
                  n.hasOwnProperty(d) &&
                    void 0 !== (a = n[d]) &&
                    dd(e, t, d, a, n, void 0);
                return;
              }
          }
          for (l in n)
            n.hasOwnProperty(l) &&
              null != (a = n[l]) &&
              cd(e, t, l, a, n, null);
        }
        function hd(e) {
          switch (e) {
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
        var pd = null,
          md = null;
        function gd(e) {
          return 9 === e.nodeType ? e : e.ownerDocument;
        }
        function yd(e) {
          switch (e) {
            case "http://www.w3.org/2000/svg":
              return 1;
            case "http://www.w3.org/1998/Math/MathML":
              return 2;
            default:
              return 0;
          }
        }
        function vd(e, t) {
          if (0 === e)
            switch (t) {
              case "svg":
                return 1;
              case "math":
                return 2;
              default:
                return 0;
            }
          return 1 === e && "foreignObject" === t ? 0 : e;
        }
        function bd(e, t) {
          return (
            "textarea" === e ||
            "noscript" === e ||
            "string" === typeof t.children ||
            "number" === typeof t.children ||
            "bigint" === typeof t.children ||
            ("object" === typeof t.dangerouslySetInnerHTML &&
              null !== t.dangerouslySetInnerHTML &&
              null != t.dangerouslySetInnerHTML.__html)
          );
        }
        var wd = null;
        var xd = "function" === typeof setTimeout ? setTimeout : void 0,
          kd = "function" === typeof clearTimeout ? clearTimeout : void 0,
          Sd = "function" === typeof Promise ? Promise : void 0,
          Ed =
            "function" === typeof queueMicrotask
              ? queueMicrotask
              : "undefined" !== typeof Sd
              ? function (e) {
                  return Sd.resolve(null).then(e).catch(Td);
                }
              : xd;
        function Td(e) {
          setTimeout(function () {
            throw e;
          });
        }
        function Pd(e) {
          return "head" === e;
        }
        function Cd(e, t) {
          var n = t,
            r = 0;
          do {
            var a = n.nextSibling;
            if ((e.removeChild(n), a && 8 === a.nodeType))
              if ("/$" === (n = a.data) || "/&" === n) {
                if (0 === r) return e.removeChild(a), void Wf(t);
                r--;
              } else if (
                "$" === n ||
                "$?" === n ||
                "$~" === n ||
                "$!" === n ||
                "&" === n
              )
                r++;
              else if ("html" === n) Od(e.ownerDocument.documentElement);
              else if ("head" === n) {
                Od((n = e.ownerDocument.head));
                for (var i = n.firstChild; i; ) {
                  var o = i.nextSibling,
                    s = i.nodeName;
                  i[Xe] ||
                    "SCRIPT" === s ||
                    "STYLE" === s ||
                    ("LINK" === s && "stylesheet" === i.rel.toLowerCase()) ||
                    n.removeChild(i),
                    (i = o);
                }
              } else "body" === n && Od(e.ownerDocument.body);
            n = a;
          } while (n);
          Wf(t);
        }
        function Ad(e, t) {
          var n = e;
          e = 0;
          do {
            var r = n.nextSibling;
            if (
              (1 === n.nodeType
                ? t
                  ? ((n._stashedDisplay = n.style.display),
                    (n.style.display = "none"))
                  : ((n.style.display = n._stashedDisplay || ""),
                    "" === n.getAttribute("style") &&
                      n.removeAttribute("style"))
                : 3 === n.nodeType &&
                  (t
                    ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
                    : (n.nodeValue = n._stashedText || "")),
              r && 8 === r.nodeType)
            )
              if ("/$" === (n = r.data)) {
                if (0 === e) break;
                e--;
              } else
                ("$" !== n && "$?" !== n && "$~" !== n && "$!" !== n) || e++;
            n = r;
          } while (n);
        }
        function Nd(e) {
          var t = e.firstChild;
          for (t && 10 === t.nodeType && (t = t.nextSibling); t; ) {
            var n = t;
            switch (((t = t.nextSibling), n.nodeName)) {
              case "HTML":
              case "HEAD":
              case "BODY":
                Nd(n), Ke(n);
                continue;
              case "SCRIPT":
              case "STYLE":
                continue;
              case "LINK":
                if ("stylesheet" === n.rel.toLowerCase()) continue;
            }
            e.removeChild(n);
          }
        }
        function Md(e, t) {
          for (; 8 !== e.nodeType; ) {
            if (
              (1 !== e.nodeType ||
                "INPUT" !== e.nodeName ||
                "hidden" !== e.type) &&
              !t
            )
              return null;
            if (null === (e = Rd(e.nextSibling))) return null;
          }
          return e;
        }
        function Ld(e) {
          return "$?" === e.data || "$~" === e.data;
        }
        function Dd(e) {
          return (
            "$!" === e.data ||
            ("$?" === e.data && "loading" !== e.ownerDocument.readyState)
          );
        }
        function Rd(e) {
          for (; null != e; e = e.nextSibling) {
            var t = e.nodeType;
            if (1 === t || 3 === t) break;
            if (8 === t) {
              if (
                "$" === (t = e.data) ||
                "$!" === t ||
                "$?" === t ||
                "$~" === t ||
                "&" === t ||
                "F!" === t ||
                "F" === t
              )
                break;
              if ("/$" === t || "/&" === t) return null;
            }
          }
          return e;
        }
        var zd = null;
        function jd(e) {
          e = e.nextSibling;
          for (var t = 0; e; ) {
            if (8 === e.nodeType) {
              var n = e.data;
              if ("/$" === n || "/&" === n) {
                if (0 === t) return Rd(e.nextSibling);
                t--;
              } else
                ("$" !== n &&
                  "$!" !== n &&
                  "$?" !== n &&
                  "$~" !== n &&
                  "&" !== n) ||
                  t++;
            }
            e = e.nextSibling;
          }
          return null;
        }
        function _d(e) {
          e = e.previousSibling;
          for (var t = 0; e; ) {
            if (8 === e.nodeType) {
              var n = e.data;
              if (
                "$" === n ||
                "$!" === n ||
                "$?" === n ||
                "$~" === n ||
                "&" === n
              ) {
                if (0 === t) return e;
                t--;
              } else ("/$" !== n && "/&" !== n) || t++;
            }
            e = e.previousSibling;
          }
          return null;
        }
        function Fd(e, t, n) {
          switch (((t = gd(n)), e)) {
            case "html":
              if (!(e = t.documentElement)) throw Error(o(452));
              return e;
            case "head":
              if (!(e = t.head)) throw Error(o(453));
              return e;
            case "body":
              if (!(e = t.body)) throw Error(o(454));
              return e;
            default:
              throw Error(o(451));
          }
        }
        function Od(e) {
          for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
          Ke(e);
        }
        var Vd = new Map(),
          Bd = new Set();
        function Id(e) {
          return "function" === typeof e.getRootNode
            ? e.getRootNode()
            : 9 === e.nodeType
            ? e
            : e.ownerDocument;
        }
        var Ud = j.d;
        j.d = {
          f: function () {
            var e = Ud.f(),
              t = Ju();
            return e || t;
          },
          r: function (e) {
            var t = Ge(e);
            null !== t && 5 === t.tag && "form" === t.type ? rs(t) : Ud.r(e);
          },
          D: function (e) {
            Ud.D(e), Hd("dns-prefetch", e, null);
          },
          C: function (e, t) {
            Ud.C(e, t), Hd("preconnect", e, t);
          },
          L: function (e, t, n) {
            Ud.L(e, t, n);
            var r = $d;
            if (r && e && t) {
              var a = 'link[rel="preload"][as="' + yt(t) + '"]';
              "image" === t && n && n.imageSrcSet
                ? ((a += '[imagesrcset="' + yt(n.imageSrcSet) + '"]'),
                  "string" === typeof n.imageSizes &&
                    (a += '[imagesizes="' + yt(n.imageSizes) + '"]'))
                : (a += '[href="' + yt(e) + '"]');
              var i = a;
              switch (t) {
                case "style":
                  i = qd(e);
                  break;
                case "script":
                  i = Kd(e);
              }
              Vd.has(i) ||
                ((e = h(
                  {
                    rel: "preload",
                    href: "image" === t && n && n.imageSrcSet ? void 0 : e,
                    as: t,
                  },
                  n
                )),
                Vd.set(i, e),
                null !== r.querySelector(a) ||
                  ("style" === t && r.querySelector(Yd(i))) ||
                  ("script" === t && r.querySelector(Qd(i))) ||
                  (fd((t = r.createElement("link")), "link", e),
                  et(t),
                  r.head.appendChild(t)));
            }
          },
          m: function (e, t) {
            Ud.m(e, t);
            var n = $d;
            if (n && e) {
              var r = t && "string" === typeof t.as ? t.as : "script",
                a =
                  'link[rel="modulepreload"][as="' +
                  yt(r) +
                  '"][href="' +
                  yt(e) +
                  '"]',
                i = a;
              switch (r) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                  i = Kd(e);
              }
              if (
                !Vd.has(i) &&
                ((e = h({ rel: "modulepreload", href: e }, t)),
                Vd.set(i, e),
                null === n.querySelector(a))
              ) {
                switch (r) {
                  case "audioworklet":
                  case "paintworklet":
                  case "serviceworker":
                  case "sharedworker":
                  case "worker":
                  case "script":
                    if (n.querySelector(Qd(i))) return;
                }
                fd((r = n.createElement("link")), "link", e),
                  et(r),
                  n.head.appendChild(r);
              }
            }
          },
          X: function (e, t) {
            Ud.X(e, t);
            var n = $d;
            if (n && e) {
              var r = Je(n).hoistableScripts,
                a = Kd(e),
                i = r.get(a);
              i ||
                ((i = n.querySelector(Qd(a))) ||
                  ((e = h({ src: e, async: !0 }, t)),
                  (t = Vd.get(a)) && ef(e, t),
                  et((i = n.createElement("script"))),
                  fd(i, "link", e),
                  n.head.appendChild(i)),
                (i = { type: "script", instance: i, count: 1, state: null }),
                r.set(a, i));
            }
          },
          S: function (e, t, n) {
            Ud.S(e, t, n);
            var r = $d;
            if (r && e) {
              var a = Je(r).hoistableStyles,
                i = qd(e);
              t = t || "default";
              var o = a.get(i);
              if (!o) {
                var s = { loading: 0, preload: null };
                if ((o = r.querySelector(Yd(i)))) s.loading = 5;
                else {
                  (e = h(
                    { rel: "stylesheet", href: e, "data-precedence": t },
                    n
                  )),
                    (n = Vd.get(i)) && Jd(e, n);
                  var l = (o = r.createElement("link"));
                  et(l),
                    fd(l, "link", e),
                    (l._p = new Promise(function (e, t) {
                      (l.onload = e), (l.onerror = t);
                    })),
                    l.addEventListener("load", function () {
                      s.loading |= 1;
                    }),
                    l.addEventListener("error", function () {
                      s.loading |= 2;
                    }),
                    (s.loading |= 4),
                    Zd(o, t, r);
                }
                (o = { type: "stylesheet", instance: o, count: 1, state: s }),
                  a.set(i, o);
              }
            }
          },
          M: function (e, t) {
            Ud.M(e, t);
            var n = $d;
            if (n && e) {
              var r = Je(n).hoistableScripts,
                a = Kd(e),
                i = r.get(a);
              i ||
                ((i = n.querySelector(Qd(a))) ||
                  ((e = h({ src: e, async: !0, type: "module" }, t)),
                  (t = Vd.get(a)) && ef(e, t),
                  et((i = n.createElement("script"))),
                  fd(i, "link", e),
                  n.head.appendChild(i)),
                (i = { type: "script", instance: i, count: 1, state: null }),
                r.set(a, i));
            }
          },
        };
        var $d = "undefined" === typeof document ? null : document;
        function Hd(e, t, n) {
          var r = $d;
          if (r && "string" === typeof t && t) {
            var a = yt(t);
            (a = 'link[rel="' + e + '"][href="' + a + '"]'),
              "string" === typeof n && (a += '[crossorigin="' + n + '"]'),
              Bd.has(a) ||
                (Bd.add(a),
                (e = { rel: e, crossOrigin: n, href: t }),
                null === r.querySelector(a) &&
                  (fd((t = r.createElement("link")), "link", e),
                  et(t),
                  r.head.appendChild(t)));
          }
        }
        function Wd(e, t, n, r) {
          var a,
            i,
            s,
            l,
            u = (u = q.current) ? Id(u) : null;
          if (!u) throw Error(o(446));
          switch (e) {
            case "meta":
            case "title":
              return null;
            case "style":
              return "string" === typeof n.precedence &&
                "string" === typeof n.href
                ? ((t = qd(n.href)),
                  (r = (n = Je(u).hoistableStyles).get(t)) ||
                    ((r = {
                      type: "style",
                      instance: null,
                      count: 0,
                      state: null,
                    }),
                    n.set(t, r)),
                  r)
                : { type: "void", instance: null, count: 0, state: null };
            case "link":
              if (
                "stylesheet" === n.rel &&
                "string" === typeof n.href &&
                "string" === typeof n.precedence
              ) {
                e = qd(n.href);
                var c = Je(u).hoistableStyles,
                  d = c.get(e);
                if (
                  (d ||
                    ((u = u.ownerDocument || u),
                    (d = {
                      type: "stylesheet",
                      instance: null,
                      count: 0,
                      state: { loading: 0, preload: null },
                    }),
                    c.set(e, d),
                    (c = u.querySelector(Yd(e))) &&
                      !c._p &&
                      ((d.instance = c), (d.state.loading = 5)),
                    Vd.has(e) ||
                      ((n = {
                        rel: "preload",
                        as: "style",
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      Vd.set(e, n),
                      c ||
                        ((a = u),
                        (i = e),
                        (s = n),
                        (l = d.state),
                        a.querySelector(
                          'link[rel="preload"][as="style"][' + i + "]"
                        )
                          ? (l.loading = 1)
                          : ((i = a.createElement("link")),
                            (l.preload = i),
                            i.addEventListener("load", function () {
                              return (l.loading |= 1);
                            }),
                            i.addEventListener("error", function () {
                              return (l.loading |= 2);
                            }),
                            fd(i, "link", s),
                            et(i),
                            a.head.appendChild(i))))),
                  t && null === r)
                )
                  throw Error(o(528, ""));
                return d;
              }
              if (t && null !== r) throw Error(o(529, ""));
              return null;
            case "script":
              return (
                (t = n.async),
                "string" === typeof (n = n.src) &&
                t &&
                "function" !== typeof t &&
                "symbol" !== typeof t
                  ? ((t = Kd(n)),
                    (r = (n = Je(u).hoistableScripts).get(t)) ||
                      ((r = {
                        type: "script",
                        instance: null,
                        count: 0,
                        state: null,
                      }),
                      n.set(t, r)),
                    r)
                  : { type: "void", instance: null, count: 0, state: null }
              );
            default:
              throw Error(o(444, e));
          }
        }
        function qd(e) {
          return 'href="' + yt(e) + '"';
        }
        function Yd(e) {
          return 'link[rel="stylesheet"][' + e + "]";
        }
        function Xd(e) {
          return h({}, e, {
            "data-precedence": e.precedence,
            precedence: null,
          });
        }
        function Kd(e) {
          return '[src="' + yt(e) + '"]';
        }
        function Qd(e) {
          return "script[async]" + e;
        }
        function Gd(e, t, n) {
          if ((t.count++, null === t.instance))
            switch (t.type) {
              case "style":
                var r = e.querySelector(
                  'style[data-href~="' + yt(n.href) + '"]'
                );
                if (r) return (t.instance = r), et(r), r;
                var a = h({}, n, {
                  "data-href": n.href,
                  "data-precedence": n.precedence,
                  href: null,
                  precedence: null,
                });
                return (
                  et((r = (e.ownerDocument || e).createElement("style"))),
                  fd(r, "style", a),
                  Zd(r, n.precedence, e),
                  (t.instance = r)
                );
              case "stylesheet":
                a = qd(n.href);
                var i = e.querySelector(Yd(a));
                if (i)
                  return (t.state.loading |= 4), (t.instance = i), et(i), i;
                (r = Xd(n)),
                  (a = Vd.get(a)) && Jd(r, a),
                  et((i = (e.ownerDocument || e).createElement("link")));
                var s = i;
                return (
                  (s._p = new Promise(function (e, t) {
                    (s.onload = e), (s.onerror = t);
                  })),
                  fd(i, "link", r),
                  (t.state.loading |= 4),
                  Zd(i, n.precedence, e),
                  (t.instance = i)
                );
              case "script":
                return (
                  (i = Kd(n.src)),
                  (a = e.querySelector(Qd(i)))
                    ? ((t.instance = a), et(a), a)
                    : ((r = n),
                      (a = Vd.get(i)) && ef((r = h({}, n)), a),
                      et(
                        (a = (e = e.ownerDocument || e).createElement("script"))
                      ),
                      fd(a, "link", r),
                      e.head.appendChild(a),
                      (t.instance = a))
                );
              case "void":
                return null;
              default:
                throw Error(o(443, t.type));
            }
          else
            "stylesheet" === t.type &&
              0 === (4 & t.state.loading) &&
              ((r = t.instance),
              (t.state.loading |= 4),
              Zd(r, n.precedence, e));
          return t.instance;
        }
        function Zd(e, t, n) {
          for (
            var r = n.querySelectorAll(
                'link[rel="stylesheet"][data-precedence],style[data-precedence]'
              ),
              a = r.length ? r[r.length - 1] : null,
              i = a,
              o = 0;
            o < r.length;
            o++
          ) {
            var s = r[o];
            if (s.dataset.precedence === t) i = s;
            else if (i !== a) break;
          }
          i
            ? i.parentNode.insertBefore(e, i.nextSibling)
            : (t = 9 === n.nodeType ? n.head : n).insertBefore(e, t.firstChild);
        }
        function Jd(e, t) {
          null == e.crossOrigin && (e.crossOrigin = t.crossOrigin),
            null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
            null == e.title && (e.title = t.title);
        }
        function ef(e, t) {
          null == e.crossOrigin && (e.crossOrigin = t.crossOrigin),
            null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
            null == e.integrity && (e.integrity = t.integrity);
        }
        var tf = null;
        function nf(e, t, n) {
          if (null === tf) {
            var r = new Map(),
              a = (tf = new Map());
            a.set(n, r);
          } else (r = (a = tf).get(n)) || ((r = new Map()), a.set(n, r));
          if (r.has(e)) return r;
          for (
            r.set(e, null), n = n.getElementsByTagName(e), a = 0;
            a < n.length;
            a++
          ) {
            var i = n[a];
            if (
              !(
                i[Xe] ||
                i[Ie] ||
                ("link" === e && "stylesheet" === i.getAttribute("rel"))
              ) &&
              "http://www.w3.org/2000/svg" !== i.namespaceURI
            ) {
              var o = i.getAttribute(t) || "";
              o = e + o;
              var s = r.get(o);
              s ? s.push(i) : r.set(o, [i]);
            }
          }
          return r;
        }
        function rf(e, t, n) {
          (e = e.ownerDocument || e).head.insertBefore(
            n,
            "title" === t ? e.querySelector("head > title") : null
          );
        }
        function af(e) {
          return "stylesheet" !== e.type || 0 !== (3 & e.state.loading);
        }
        var of = 0;
        function sf() {
          if (
            (this.count--,
            0 === this.count && (0 === this.imgCount || !this.waitingForImages))
          )
            if (this.stylesheets) uf(this, this.stylesheets);
            else if (this.unsuspend) {
              var e = this.unsuspend;
              (this.unsuspend = null), e();
            }
        }
        var lf = null;
        function uf(e, t) {
          (e.stylesheets = null),
            null !== e.unsuspend &&
              (e.count++,
              (lf = new Map()),
              t.forEach(cf, e),
              (lf = null),
              sf.call(e));
        }
        function cf(e, t) {
          if (!(4 & t.state.loading)) {
            var n = lf.get(e);
            if (n) var r = n.get(null);
            else {
              (n = new Map()), lf.set(e, n);
              for (
                var a = e.querySelectorAll(
                    "link[data-precedence],style[data-precedence]"
                  ),
                  i = 0;
                i < a.length;
                i++
              ) {
                var o = a[i];
                ("LINK" !== o.nodeName &&
                  "not all" === o.getAttribute("media")) ||
                  (n.set(o.dataset.precedence, o), (r = o));
              }
              r && n.set(null, r);
            }
            (o = (a = t.instance).getAttribute("data-precedence")),
              (i = n.get(o) || r) === r && n.set(null, a),
              n.set(o, a),
              this.count++,
              (r = sf.bind(this)),
              a.addEventListener("load", r),
              a.addEventListener("error", r),
              i
                ? i.parentNode.insertBefore(a, i.nextSibling)
                : (e = 9 === e.nodeType ? e.head : e).insertBefore(
                    a,
                    e.firstChild
                  ),
              (t.state.loading |= 4);
          }
        }
        var df = {
          $$typeof: x,
          Provider: null,
          Consumer: null,
          _currentValue: _,
          _currentValue2: _,
          _threadCount: 0,
        };
        function ff(e, t, n, r, a, i, o, s, l) {
          (this.tag = 1),
            (this.containerInfo = e),
            (this.pingCache = this.current = this.pendingChildren = null),
            (this.timeoutHandle = -1),
            (this.callbackNode =
              this.next =
              this.pendingContext =
              this.context =
              this.cancelPendingCommit =
                null),
            (this.callbackPriority = 0),
            (this.expirationTimes = Le(-1)),
            (this.entangledLanes =
              this.shellSuspendCounter =
              this.errorRecoveryDisabledLanes =
              this.expiredLanes =
              this.warmLanes =
              this.pingedLanes =
              this.suspendedLanes =
              this.pendingLanes =
                0),
            (this.entanglements = Le(0)),
            (this.hiddenUpdates = Le(null)),
            (this.identifierPrefix = r),
            (this.onUncaughtError = a),
            (this.onCaughtError = i),
            (this.onRecoverableError = o),
            (this.pooledCache = null),
            (this.pooledCacheLanes = 0),
            (this.formState = l),
            (this.incompleteTransitions = new Map());
        }
        function hf(e, t, n, r, a, i, o, s, l, u, c, d) {
          return (
            (e = new ff(e, t, n, o, l, u, c, d, s)),
            (t = 1),
            !0 === i && (t |= 24),
            (i = Or(3, null, null, t)),
            (e.current = i),
            (i.stateNode = e),
            (t = Va()).refCount++,
            (e.pooledCache = t),
            t.refCount++,
            (i.memoizedState = { element: r, isDehydrated: n, cache: t }),
            gi(i),
            e
          );
        }
        function pf(e) {
          return e ? (e = _r) : _r;
        }
        function mf(e, t, n, r, a, i) {
          (a = pf(a)),
            null === r.context ? (r.context = a) : (r.pendingContext = a),
            ((r = vi(t)).payload = { element: n }),
            null !== (i = void 0 === i ? null : i) && (r.callback = i),
            null !== (n = bi(e, r, t)) && (Xu(n, 0, t), wi(n, e, t));
        }
        function gf(e, t) {
          if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
            var n = e.retryLane;
            e.retryLane = 0 !== n && n < t ? n : t;
          }
        }
        function yf(e, t) {
          gf(e, t), (e = e.alternate) && gf(e, t);
        }
        function vf(e) {
          if (13 === e.tag || 31 === e.tag) {
            var t = Rr(e, 67108864);
            null !== t && Xu(t, 0, 67108864), yf(e, 67108864);
          }
        }
        function bf(e) {
          if (13 === e.tag || 31 === e.tag) {
            var t = qu(),
              n = Rr(e, (t = _e(t)));
            null !== n && Xu(n, 0, t), yf(e, t);
          }
        }
        var wf = !0;
        function xf(e, t, n, r) {
          var a = z.T;
          z.T = null;
          var i = j.p;
          try {
            (j.p = 2), Sf(e, t, n, r);
          } finally {
            (j.p = i), (z.T = a);
          }
        }
        function kf(e, t, n, r) {
          var a = z.T;
          z.T = null;
          var i = j.p;
          try {
            (j.p = 8), Sf(e, t, n, r);
          } finally {
            (j.p = i), (z.T = a);
          }
        }
        function Sf(e, t, n, r) {
          if (wf) {
            var a = Ef(r);
            if (null === a) td(e, t, r, Tf, n), _f(e, r);
            else if (
              (function (e, t, n, r, a) {
                switch (t) {
                  case "focusin":
                    return (Nf = Ff(Nf, e, t, n, r, a)), !0;
                  case "dragenter":
                    return (Mf = Ff(Mf, e, t, n, r, a)), !0;
                  case "mouseover":
                    return (Lf = Ff(Lf, e, t, n, r, a)), !0;
                  case "pointerover":
                    var i = a.pointerId;
                    return Df.set(i, Ff(Df.get(i) || null, e, t, n, r, a)), !0;
                  case "gotpointercapture":
                    return (
                      (i = a.pointerId),
                      Rf.set(i, Ff(Rf.get(i) || null, e, t, n, r, a)),
                      !0
                    );
                }
                return !1;
              })(a, e, t, n, r)
            )
              r.stopPropagation();
            else if ((_f(e, r), 4 & t && -1 < jf.indexOf(e))) {
              for (; null !== a; ) {
                var i = Ge(a);
                if (null !== i)
                  switch (i.tag) {
                    case 3:
                      if (
                        (i = i.stateNode).current.memoizedState.isDehydrated
                      ) {
                        var o = Pe(i.pendingLanes);
                        if (0 !== o) {
                          var s = i;
                          for (
                            s.pendingLanes |= 2, s.entangledLanes |= 2;
                            o;

                          ) {
                            var l = 1 << (31 - we(o));
                            (s.entanglements[1] |= l), (o &= ~l);
                          }
                          jc(i),
                            0 === (6 & hu) && ((zu = le() + 500), _c(0, !1));
                        }
                      }
                      break;
                    case 31:
                    case 13:
                      null !== (s = Rr(i, 2)) && Xu(s, 0, 2), Ju(), yf(i, 2);
                  }
                if ((null === (i = Ef(r)) && td(e, t, r, Tf, n), i === a))
                  break;
                a = i;
              }
              null !== a && r.stopPropagation();
            } else td(e, t, r, null, n);
          }
        }
        function Ef(e) {
          return Pf((e = zt(e)));
        }
        var Tf = null;
        function Pf(e) {
          if (((Tf = null), null !== (e = Qe(e)))) {
            var t = l(e);
            if (null === t) e = null;
            else {
              var n = t.tag;
              if (13 === n) {
                if (null !== (e = u(t))) return e;
                e = null;
              } else if (31 === n) {
                if (null !== (e = c(t))) return e;
                e = null;
              } else if (3 === n) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                  return 3 === t.tag ? t.stateNode.containerInfo : null;
                e = null;
              } else t !== e && (e = null);
            }
          }
          return (Tf = e), null;
        }
        function Cf(e) {
          switch (e) {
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
              switch (ue()) {
                case ce:
                  return 2;
                case de:
                  return 8;
                case fe:
                case he:
                  return 32;
                case pe:
                  return 268435456;
                default:
                  return 32;
              }
            default:
              return 32;
          }
        }
        var Af = !1,
          Nf = null,
          Mf = null,
          Lf = null,
          Df = new Map(),
          Rf = new Map(),
          zf = [],
          jf =
            "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
              " "
            );
        function _f(e, t) {
          switch (e) {
            case "focusin":
            case "focusout":
              Nf = null;
              break;
            case "dragenter":
            case "dragleave":
              Mf = null;
              break;
            case "mouseover":
            case "mouseout":
              Lf = null;
              break;
            case "pointerover":
            case "pointerout":
              Df.delete(t.pointerId);
              break;
            case "gotpointercapture":
            case "lostpointercapture":
              Rf.delete(t.pointerId);
          }
        }
        function Ff(e, t, n, r, a, i) {
          return null === e || e.nativeEvent !== i
            ? ((e = {
                blockedOn: t,
                domEventName: n,
                eventSystemFlags: r,
                nativeEvent: i,
                targetContainers: [a],
              }),
              null !== t && null !== (t = Ge(t)) && vf(t),
              e)
            : ((e.eventSystemFlags |= r),
              (t = e.targetContainers),
              null !== a && -1 === t.indexOf(a) && t.push(a),
              e);
        }
        function Of(e) {
          var t = Qe(e.target);
          if (null !== t) {
            var n = l(t);
            if (null !== n)
              if (13 === (t = n.tag)) {
                if (null !== (t = u(n)))
                  return (
                    (e.blockedOn = t),
                    void Ve(e.priority, function () {
                      bf(n);
                    })
                  );
              } else if (31 === t) {
                if (null !== (t = c(n)))
                  return (
                    (e.blockedOn = t),
                    void Ve(e.priority, function () {
                      bf(n);
                    })
                  );
              } else if (
                3 === t &&
                n.stateNode.current.memoizedState.isDehydrated
              )
                return void (e.blockedOn =
                  3 === n.tag ? n.stateNode.containerInfo : null);
          }
          e.blockedOn = null;
        }
        function Vf(e) {
          if (null !== e.blockedOn) return !1;
          for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Ef(e.nativeEvent);
            if (null !== n)
              return null !== (t = Ge(n)) && vf(t), (e.blockedOn = n), !1;
            var r = new (n = e.nativeEvent).constructor(n.type, n);
            (Rt = r), n.target.dispatchEvent(r), (Rt = null), t.shift();
          }
          return !0;
        }
        function Bf(e, t, n) {
          Vf(e) && n.delete(t);
        }
        function If() {
          (Af = !1),
            null !== Nf && Vf(Nf) && (Nf = null),
            null !== Mf && Vf(Mf) && (Mf = null),
            null !== Lf && Vf(Lf) && (Lf = null),
            Df.forEach(Bf),
            Rf.forEach(Bf);
        }
        function Uf(e, t) {
          e.blockedOn === t &&
            ((e.blockedOn = null),
            Af ||
              ((Af = !0),
              r.unstable_scheduleCallback(r.unstable_NormalPriority, If)));
        }
        var $f = null;
        function Hf(e) {
          $f !== e &&
            (($f = e),
            r.unstable_scheduleCallback(r.unstable_NormalPriority, function () {
              $f === e && ($f = null);
              for (var t = 0; t < e.length; t += 3) {
                var n = e[t],
                  r = e[t + 1],
                  a = e[t + 2];
                if ("function" !== typeof r) {
                  if (null === Pf(r || n)) continue;
                  break;
                }
                var i = Ge(n);
                null !== i &&
                  (e.splice(t, 3),
                  (t -= 3),
                  ts(
                    i,
                    { pending: !0, data: a, method: n.method, action: r },
                    r,
                    a
                  ));
              }
            }));
        }
        function Wf(e) {
          function t(t) {
            return Uf(t, e);
          }
          null !== Nf && Uf(Nf, e),
            null !== Mf && Uf(Mf, e),
            null !== Lf && Uf(Lf, e),
            Df.forEach(t),
            Rf.forEach(t);
          for (var n = 0; n < zf.length; n++) {
            var r = zf[n];
            r.blockedOn === e && (r.blockedOn = null);
          }
          for (; 0 < zf.length && null === (n = zf[0]).blockedOn; )
            Of(n), null === n.blockedOn && zf.shift();
          if (null != (n = (e.ownerDocument || e).$$reactFormReplay))
            for (r = 0; r < n.length; r += 3) {
              var a = n[r],
                i = n[r + 1],
                o = a[Ue] || null;
              if ("function" === typeof i) o || Hf(n);
              else if (o) {
                var s = null;
                if (i && i.hasAttribute("formAction")) {
                  if (((a = i), (o = i[Ue] || null))) s = o.formAction;
                  else if (null !== Pf(a)) continue;
                } else s = o.action;
                "function" === typeof s
                  ? (n[r + 1] = s)
                  : (n.splice(r, 3), (r -= 3)),
                  Hf(n);
              }
            }
        }
        function qf() {
          function e(e) {
            e.canIntercept &&
              "react-transition" === e.info &&
              e.intercept({
                handler: function () {
                  return new Promise(function (e) {
                    return (a = e);
                  });
                },
                focusReset: "manual",
                scroll: "manual",
              });
          }
          function t() {
            null !== a && (a(), (a = null)), r || setTimeout(n, 20);
          }
          function n() {
            if (!r && !navigation.transition) {
              var e = navigation.currentEntry;
              e &&
                null != e.url &&
                navigation.navigate(e.url, {
                  state: e.getState(),
                  info: "react-transition",
                  history: "replace",
                });
            }
          }
          if ("object" === typeof navigation) {
            var r = !1,
              a = null;
            return (
              navigation.addEventListener("navigate", e),
              navigation.addEventListener("navigatesuccess", t),
              navigation.addEventListener("navigateerror", t),
              setTimeout(n, 100),
              function () {
                (r = !0),
                  navigation.removeEventListener("navigate", e),
                  navigation.removeEventListener("navigatesuccess", t),
                  navigation.removeEventListener("navigateerror", t),
                  null !== a && (a(), (a = null));
              }
            );
          }
        }
        function Yf(e) {
          this._internalRoot = e;
        }
        function Xf(e) {
          this._internalRoot = e;
        }
        (Xf.prototype.render = Yf.prototype.render =
          function (e) {
            var t = this._internalRoot;
            if (null === t) throw Error(o(409));
            mf(t.current, qu(), e, t, null, null);
          }),
          (Xf.prototype.unmount = Yf.prototype.unmount =
            function () {
              var e = this._internalRoot;
              if (null !== e) {
                this._internalRoot = null;
                var t = e.containerInfo;
                mf(e.current, 2, null, e, null, null), Ju(), (t[$e] = null);
              }
            }),
          (Xf.prototype.unstable_scheduleHydration = function (e) {
            if (e) {
              var t = Oe();
              e = { blockedOn: null, target: e, priority: t };
              for (
                var n = 0;
                n < zf.length && 0 !== t && t < zf[n].priority;
                n++
              );
              zf.splice(n, 0, e), 0 === n && Of(e);
            }
          });
        var Kf = a.version;
        if ("19.2.4" !== Kf) throw Error(o(527, Kf, "19.2.4"));
        j.findDOMNode = function (e) {
          var t = e._reactInternals;
          if (void 0 === t) {
            if ("function" === typeof e.render) throw Error(o(188));
            throw ((e = Object.keys(e).join(",")), Error(o(268, e)));
          }
          return (
            (e = (function (e) {
              var t = e.alternate;
              if (!t) {
                if (null === (t = l(e))) throw Error(o(188));
                return t !== e ? null : e;
              }
              for (var n = e, r = t; ; ) {
                var a = n.return;
                if (null === a) break;
                var i = a.alternate;
                if (null === i) {
                  if (null !== (r = a.return)) {
                    n = r;
                    continue;
                  }
                  break;
                }
                if (a.child === i.child) {
                  for (i = a.child; i; ) {
                    if (i === n) return d(a), e;
                    if (i === r) return d(a), t;
                    i = i.sibling;
                  }
                  throw Error(o(188));
                }
                if (n.return !== r.return) (n = a), (r = i);
                else {
                  for (var s = !1, u = a.child; u; ) {
                    if (u === n) {
                      (s = !0), (n = a), (r = i);
                      break;
                    }
                    if (u === r) {
                      (s = !0), (r = a), (n = i);
                      break;
                    }
                    u = u.sibling;
                  }
                  if (!s) {
                    for (u = i.child; u; ) {
                      if (u === n) {
                        (s = !0), (n = i), (r = a);
                        break;
                      }
                      if (u === r) {
                        (s = !0), (r = i), (n = a);
                        break;
                      }
                      u = u.sibling;
                    }
                    if (!s) throw Error(o(189));
                  }
                }
                if (n.alternate !== r) throw Error(o(190));
              }
              if (3 !== n.tag) throw Error(o(188));
              return n.stateNode.current === n ? e : t;
            })(t)),
            (e = null === (e = null !== e ? f(e) : null) ? null : e.stateNode)
          );
        };
        var Qf = {
          bundleType: 0,
          version: "19.2.4",
          rendererPackageName: "react-dom",
          currentDispatcherRef: z,
          reconcilerVersion: "19.2.4",
        };
        if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
          var Gf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (!Gf.isDisabled && Gf.supportsFiber)
            try {
              (ye = Gf.inject(Qf)), (ve = Gf);
            } catch (Jf) {}
        }
        (t.createRoot = function (e, t) {
          if (!s(e)) throw Error(o(299));
          var n = !1,
            r = "",
            a = Es,
            i = Ts,
            l = Ps;
          return (
            null !== t &&
              void 0 !== t &&
              (!0 === t.unstable_strictMode && (n = !0),
              void 0 !== t.identifierPrefix && (r = t.identifierPrefix),
              void 0 !== t.onUncaughtError && (a = t.onUncaughtError),
              void 0 !== t.onCaughtError && (i = t.onCaughtError),
              void 0 !== t.onRecoverableError && (l = t.onRecoverableError)),
            (t = hf(e, 1, !1, null, 0, n, r, null, a, i, l, qf)),
            (e[$e] = t.current),
            Jc(e),
            new Yf(t)
          );
        }),
          (t.hydrateRoot = function (e, t, n) {
            if (!s(e)) throw Error(o(299));
            var r = !1,
              a = "",
              i = Es,
              l = Ts,
              u = Ps,
              c = null;
            return (
              null !== n &&
                void 0 !== n &&
                (!0 === n.unstable_strictMode && (r = !0),
                void 0 !== n.identifierPrefix && (a = n.identifierPrefix),
                void 0 !== n.onUncaughtError && (i = n.onUncaughtError),
                void 0 !== n.onCaughtError && (l = n.onCaughtError),
                void 0 !== n.onRecoverableError && (u = n.onRecoverableError),
                void 0 !== n.formState && (c = n.formState)),
              ((t = hf(e, 1, !0, t, 0, r, a, c, i, l, u, qf)).context =
                pf(null)),
              (n = t.current),
              ((a = vi((r = _e((r = qu()))))).callback = null),
              bi(n, a, r),
              (n = r),
              (t.current.lanes = n),
              De(t, n),
              jc(t),
              (e[$e] = t.current),
              Jc(e),
              new Xf(t)
            );
          }),
          (t.version = "19.2.4");
      },
      672(e, t, n) {
        "use strict";
        var r = n(43);
        function a(e) {
          var t = "https://react.dev/errors/" + e;
          if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
              t += "&args[]=" + encodeURIComponent(arguments[n]);
          }
          return (
            "Minified React error #" +
            e +
            "; visit " +
            t +
            " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
          );
        }
        function i() {}
        var o = {
            d: {
              f: i,
              r: function () {
                throw Error(a(522));
              },
              D: i,
              C: i,
              L: i,
              m: i,
              X: i,
              S: i,
              M: i,
            },
            p: 0,
            findDOMNode: null,
          },
          s = Symbol.for("react.portal");
        var l =
          r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        function u(e, t) {
          return "font" === e
            ? ""
            : "string" === typeof t
            ? "use-credentials" === t
              ? t
              : ""
            : void 0;
        }
        (t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
          (t.createPortal = function (e, t) {
            var n =
              2 < arguments.length && void 0 !== arguments[2]
                ? arguments[2]
                : null;
            if (
              !t ||
              (1 !== t.nodeType && 9 !== t.nodeType && 11 !== t.nodeType)
            )
              throw Error(a(299));
            return (function (e, t, n) {
              var r =
                3 < arguments.length && void 0 !== arguments[3]
                  ? arguments[3]
                  : null;
              return {
                $$typeof: s,
                key: null == r ? null : "" + r,
                children: e,
                containerInfo: t,
                implementation: n,
              };
            })(e, t, null, n);
          }),
          (t.flushSync = function (e) {
            var t = l.T,
              n = o.p;
            try {
              if (((l.T = null), (o.p = 2), e)) return e();
            } finally {
              (l.T = t), (o.p = n), o.d.f();
            }
          }),
          (t.preconnect = function (e, t) {
            "string" === typeof e &&
              (t
                ? (t =
                    "string" === typeof (t = t.crossOrigin)
                      ? "use-credentials" === t
                        ? t
                        : ""
                      : void 0)
                : (t = null),
              o.d.C(e, t));
          }),
          (t.prefetchDNS = function (e) {
            "string" === typeof e && o.d.D(e);
          }),
          (t.preinit = function (e, t) {
            if ("string" === typeof e && t && "string" === typeof t.as) {
              var n = t.as,
                r = u(n, t.crossOrigin),
                a = "string" === typeof t.integrity ? t.integrity : void 0,
                i =
                  "string" === typeof t.fetchPriority
                    ? t.fetchPriority
                    : void 0;
              "style" === n
                ? o.d.S(
                    e,
                    "string" === typeof t.precedence ? t.precedence : void 0,
                    { crossOrigin: r, integrity: a, fetchPriority: i }
                  )
                : "script" === n &&
                  o.d.X(e, {
                    crossOrigin: r,
                    integrity: a,
                    fetchPriority: i,
                    nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                  });
            }
          }),
          (t.preinitModule = function (e, t) {
            if ("string" === typeof e)
              if ("object" === typeof t && null !== t) {
                if (null == t.as || "script" === t.as) {
                  var n = u(t.as, t.crossOrigin);
                  o.d.M(e, {
                    crossOrigin: n,
                    integrity:
                      "string" === typeof t.integrity ? t.integrity : void 0,
                    nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                  });
                }
              } else null == t && o.d.M(e);
          }),
          (t.preload = function (e, t) {
            if (
              "string" === typeof e &&
              "object" === typeof t &&
              null !== t &&
              "string" === typeof t.as
            ) {
              var n = t.as,
                r = u(n, t.crossOrigin);
              o.d.L(e, n, {
                crossOrigin: r,
                integrity:
                  "string" === typeof t.integrity ? t.integrity : void 0,
                nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                type: "string" === typeof t.type ? t.type : void 0,
                fetchPriority:
                  "string" === typeof t.fetchPriority
                    ? t.fetchPriority
                    : void 0,
                referrerPolicy:
                  "string" === typeof t.referrerPolicy
                    ? t.referrerPolicy
                    : void 0,
                imageSrcSet:
                  "string" === typeof t.imageSrcSet ? t.imageSrcSet : void 0,
                imageSizes:
                  "string" === typeof t.imageSizes ? t.imageSizes : void 0,
                media: "string" === typeof t.media ? t.media : void 0,
              });
            }
          }),
          (t.preloadModule = function (e, t) {
            if ("string" === typeof e)
              if (t) {
                var n = u(t.as, t.crossOrigin);
                o.d.m(e, {
                  as:
                    "string" === typeof t.as && "script" !== t.as
                      ? t.as
                      : void 0,
                  crossOrigin: n,
                  integrity:
                    "string" === typeof t.integrity ? t.integrity : void 0,
                });
              } else o.d.m(e);
          }),
          (t.requestFormReset = function (e) {
            o.d.r(e);
          }),
          (t.unstable_batchedUpdates = function (e, t) {
            return e(t);
          }),
          (t.useFormState = function (e, t, n) {
            return l.H.useFormState(e, t, n);
          }),
          (t.useFormStatus = function () {
            return l.H.useHostTransitionStatus();
          }),
          (t.version = "19.2.4");
      },
      391(e, t, n) {
        "use strict";
        !(function e() {
          if (
            "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
            "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
          )
            try {
              __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
            } catch (t) {
              console.error(t);
            }
        })(),
          (e.exports = n(4));
      },
      950(e, t, n) {
        "use strict";
        !(function e() {
          if (
            "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
            "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
          )
            try {
              __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
            } catch (t) {
              console.error(t);
            }
        })(),
          (e.exports = n(672));
      },
      818(e, t, n) {
        var r = n(43);
        function a(e) {
          return e && "object" === typeof e && "default" in e
            ? e
            : { default: e };
        }
        var i = a(r);
        !(function (e) {
          if (!e || "undefined" === typeof window) return;
          const t = document.createElement("style");
          t.setAttribute("type", "text/css"),
            (t.innerHTML = e),
            document.head.appendChild(t);
        })(
          '.rfm-marquee-container {\n  overflow-x: hidden;\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  width: var(--width);\n  transform: var(--transform);\n}\n.rfm-marquee-container:hover div {\n  animation-play-state: var(--pause-on-hover);\n}\n.rfm-marquee-container:active div {\n  animation-play-state: var(--pause-on-click);\n}\n\n.rfm-overlay {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.rfm-overlay::before, .rfm-overlay::after {\n  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));\n  content: "";\n  height: 100%;\n  position: absolute;\n  width: var(--gradient-width);\n  z-index: 2;\n  pointer-events: none;\n  touch-action: none;\n}\n.rfm-overlay::after {\n  right: 0;\n  top: 0;\n  transform: rotateZ(180deg);\n}\n.rfm-overlay::before {\n  left: 0;\n  top: 0;\n}\n\n.rfm-marquee {\n  flex: 0 0 auto;\n  min-width: var(--min-width);\n  z-index: 1;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);\n  animation-play-state: var(--play);\n  animation-delay: var(--delay);\n  animation-direction: var(--direction);\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0%);\n  }\n  100% {\n    transform: translateX(-100%);\n  }\n}\n\n.rfm-initial-child-container {\n  flex: 0 0 auto;\n  display: flex;\n  min-width: auto;\n  flex-direction: row;\n  align-items: center;\n}\n\n.rfm-child {\n  transform: var(--transform);\n}'
        );
        const o = r.forwardRef(function (e, t) {
          let {
            style: n = {},
            className: a = "",
            autoFill: o = !1,
            play: s = !0,
            pauseOnHover: l = !1,
            pauseOnClick: u = !1,
            direction: c = "left",
            speed: d = 50,
            delay: f = 0,
            loop: h = 0,
            gradient: p = !1,
            gradientColor: m = "white",
            gradientWidth: g = 200,
            onFinish: y,
            onCycleComplete: v,
            onMount: b,
            children: w,
          } = e;
          const [x, k] = r.useState(0),
            [S, E] = r.useState(0),
            [T, P] = r.useState(1),
            [C, A] = r.useState(!1),
            N = r.useRef(null),
            M = t || N,
            L = r.useRef(null),
            D = r.useCallback(() => {
              if (L.current && M.current) {
                const e = M.current.getBoundingClientRect(),
                  t = L.current.getBoundingClientRect();
                let n = e.width,
                  r = t.width;
                ("up" !== c && "down" !== c) ||
                  ((n = e.height), (r = t.height)),
                  P(o && n && r && r < n ? Math.ceil(n / r) : 1),
                  k(n),
                  E(r);
              }
            }, [o, M, c]);
          r.useEffect(() => {
            if (C && (D(), L.current && M.current)) {
              const e = new ResizeObserver(() => D());
              return (
                e.observe(M.current),
                e.observe(L.current),
                () => {
                  e && e.disconnect();
                }
              );
            }
          }, [D, M, C]),
            r.useEffect(() => {
              D();
            }, [D, w]),
            r.useEffect(() => {
              A(!0);
            }, []),
            r.useEffect(() => {
              "function" === typeof b && b();
            }, []);
          const R = r.useMemo(
              () => (o ? (S * T) / d : S < x ? x / d : S / d),
              [o, x, S, T, d]
            ),
            z = r.useMemo(
              () =>
                Object.assign(Object.assign({}, n), {
                  "--pause-on-hover": !s || l ? "paused" : "running",
                  "--pause-on-click":
                    !s || (l && !u) || u ? "paused" : "running",
                  "--width": "up" === c || "down" === c ? "100vh" : "100%",
                  "--transform":
                    "up" === c
                      ? "rotate(-90deg)"
                      : "down" === c
                      ? "rotate(90deg)"
                      : "none",
                }),
              [n, s, l, u, c]
            ),
            j = r.useMemo(
              () => ({
                "--gradient-color": m,
                "--gradient-width": "number" === typeof g ? `${g}px` : g,
              }),
              [m, g]
            ),
            _ = r.useMemo(
              () => ({
                "--play": s ? "running" : "paused",
                "--direction": "left" === c ? "normal" : "reverse",
                "--duration": `${R}s`,
                "--delay": `${f}s`,
                "--iteration-count": h ? `${h}` : "infinite",
                "--min-width": o ? "auto" : "100%",
              }),
              [s, c, R, f, h, o]
            ),
            F = r.useMemo(
              () => ({
                "--transform":
                  "up" === c
                    ? "rotate(90deg)"
                    : "down" === c
                    ? "rotate(-90deg)"
                    : "none",
              }),
              [c]
            ),
            O = r.useCallback(
              (e) =>
                [...Array(Number.isFinite(e) && e >= 0 ? e : 0)].map((e, t) =>
                  i.default.createElement(
                    r.Fragment,
                    { key: t },
                    r.Children.map(w, (e) =>
                      i.default.createElement(
                        "div",
                        { style: F, className: "rfm-child" },
                        e
                      )
                    )
                  )
                ),
              [F, w]
            );
          return C
            ? i.default.createElement(
                "div",
                { ref: M, style: z, className: "rfm-marquee-container " + a },
                p &&
                  i.default.createElement("div", {
                    style: j,
                    className: "rfm-overlay",
                  }),
                i.default.createElement(
                  "div",
                  {
                    className: "rfm-marquee",
                    style: _,
                    onAnimationIteration: v,
                    onAnimationEnd: y,
                  },
                  i.default.createElement(
                    "div",
                    { className: "rfm-initial-child-container", ref: L },
                    r.Children.map(w, (e) =>
                      i.default.createElement(
                        "div",
                        { style: F, className: "rfm-child" },
                        e
                      )
                    )
                  ),
                  O(T - 1)
                ),
                i.default.createElement(
                  "div",
                  { className: "rfm-marquee", style: _ },
                  O(T)
                )
              )
            : null;
        });
        t.A = o;
      },
      799(e, t) {
        "use strict";
        var n = Symbol.for("react.transitional.element"),
          r = Symbol.for("react.fragment");
        function a(e, t, r) {
          var a = null;
          if (
            (void 0 !== r && (a = "" + r),
            void 0 !== t.key && (a = "" + t.key),
            "key" in t)
          )
            for (var i in ((r = {}), t)) "key" !== i && (r[i] = t[i]);
          else r = t;
          return (
            (t = r.ref),
            {
              $$typeof: n,
              type: e,
              key: a,
              ref: void 0 !== t ? t : null,
              props: r,
            }
          );
        }
        (t.Fragment = r), (t.jsx = a), (t.jsxs = a);
      },
      288(e, t) {
        "use strict";
        var n = Symbol.for("react.transitional.element"),
          r = Symbol.for("react.portal"),
          a = Symbol.for("react.fragment"),
          i = Symbol.for("react.strict_mode"),
          o = Symbol.for("react.profiler"),
          s = Symbol.for("react.consumer"),
          l = Symbol.for("react.context"),
          u = Symbol.for("react.forward_ref"),
          c = Symbol.for("react.suspense"),
          d = Symbol.for("react.memo"),
          f = Symbol.for("react.lazy"),
          h = Symbol.for("react.activity"),
          p = Symbol.iterator;
        var m = {
            isMounted: function () {
              return !1;
            },
            enqueueForceUpdate: function () {},
            enqueueReplaceState: function () {},
            enqueueSetState: function () {},
          },
          g = Object.assign,
          y = {};
        function v(e, t, n) {
          (this.props = e),
            (this.context = t),
            (this.refs = y),
            (this.updater = n || m);
        }
        function b() {}
        function w(e, t, n) {
          (this.props = e),
            (this.context = t),
            (this.refs = y),
            (this.updater = n || m);
        }
        (v.prototype.isReactComponent = {}),
          (v.prototype.setState = function (e, t) {
            if ("object" !== typeof e && "function" !== typeof e && null != e)
              throw Error(
                "takes an object of state variables to update or a function which returns an object of state variables."
              );
            this.updater.enqueueSetState(this, e, t, "setState");
          }),
          (v.prototype.forceUpdate = function (e) {
            this.updater.enqueueForceUpdate(this, e, "forceUpdate");
          }),
          (b.prototype = v.prototype);
        var x = (w.prototype = new b());
        (x.constructor = w), g(x, v.prototype), (x.isPureReactComponent = !0);
        var k = Array.isArray;
        function S() {}
        var E = { H: null, A: null, T: null, S: null },
          T = Object.prototype.hasOwnProperty;
        function P(e, t, r) {
          var a = r.ref;
          return {
            $$typeof: n,
            type: e,
            key: t,
            ref: void 0 !== a ? a : null,
            props: r,
          };
        }
        function C(e) {
          return "object" === typeof e && null !== e && e.$$typeof === n;
        }
        var A = /\/+/g;
        function N(e, t) {
          return "object" === typeof e && null !== e && null != e.key
            ? (function (e) {
                var t = { "=": "=0", ":": "=2" };
                return (
                  "$" +
                  e.replace(/[=:]/g, function (e) {
                    return t[e];
                  })
                );
              })("" + e.key)
            : t.toString(36);
        }
        function M(e, t, a, i, o) {
          var s = typeof e;
          ("undefined" !== s && "boolean" !== s) || (e = null);
          var l,
            u,
            c = !1;
          if (null === e) c = !0;
          else
            switch (s) {
              case "bigint":
              case "string":
              case "number":
                c = !0;
                break;
              case "object":
                switch (e.$$typeof) {
                  case n:
                  case r:
                    c = !0;
                    break;
                  case f:
                    return M((c = e._init)(e._payload), t, a, i, o);
                }
            }
          if (c)
            return (
              (o = o(e)),
              (c = "" === i ? "." + N(e, 0) : i),
              k(o)
                ? ((a = ""),
                  null != c && (a = c.replace(A, "$&/") + "/"),
                  M(o, t, a, "", function (e) {
                    return e;
                  }))
                : null != o &&
                  (C(o) &&
                    ((l = o),
                    (u =
                      a +
                      (null == o.key || (e && e.key === o.key)
                        ? ""
                        : ("" + o.key).replace(A, "$&/") + "/") +
                      c),
                    (o = P(l.type, u, l.props))),
                  t.push(o)),
              1
            );
          c = 0;
          var d,
            h = "" === i ? "." : i + ":";
          if (k(e))
            for (var m = 0; m < e.length; m++)
              c += M((i = e[m]), t, a, (s = h + N(i, m)), o);
          else if (
            "function" ===
            typeof (m =
              null === (d = e) || "object" !== typeof d
                ? null
                : "function" === typeof (d = (p && d[p]) || d["@@iterator"])
                ? d
                : null)
          )
            for (e = m.call(e), m = 0; !(i = e.next()).done; )
              c += M((i = i.value), t, a, (s = h + N(i, m++)), o);
          else if ("object" === s) {
            if ("function" === typeof e.then)
              return M(
                (function (e) {
                  switch (e.status) {
                    case "fulfilled":
                      return e.value;
                    case "rejected":
                      throw e.reason;
                    default:
                      switch (
                        ("string" === typeof e.status
                          ? e.then(S, S)
                          : ((e.status = "pending"),
                            e.then(
                              function (t) {
                                "pending" === e.status &&
                                  ((e.status = "fulfilled"), (e.value = t));
                              },
                              function (t) {
                                "pending" === e.status &&
                                  ((e.status = "rejected"), (e.reason = t));
                              }
                            )),
                        e.status)
                      ) {
                        case "fulfilled":
                          return e.value;
                        case "rejected":
                          throw e.reason;
                      }
                  }
                  throw e;
                })(e),
                t,
                a,
                i,
                o
              );
            throw (
              ((t = String(e)),
              Error(
                "Objects are not valid as a React child (found: " +
                  ("[object Object]" === t
                    ? "object with keys {" + Object.keys(e).join(", ") + "}"
                    : t) +
                  "). If you meant to render a collection of children, use an array instead."
              ))
            );
          }
          return c;
        }
        function L(e, t, n) {
          if (null == e) return e;
          var r = [],
            a = 0;
          return (
            M(e, r, "", "", function (e) {
              return t.call(n, e, a++);
            }),
            r
          );
        }
        function D(e) {
          if (-1 === e._status) {
            var t = e._result;
            (t = t()).then(
              function (t) {
                (0 !== e._status && -1 !== e._status) ||
                  ((e._status = 1), (e._result = t));
              },
              function (t) {
                (0 !== e._status && -1 !== e._status) ||
                  ((e._status = 2), (e._result = t));
              }
            ),
              -1 === e._status && ((e._status = 0), (e._result = t));
          }
          if (1 === e._status) return e._result.default;
          throw e._result;
        }
        var R =
            "function" === typeof reportError
              ? reportError
              : function (e) {
                  if (
                    "object" === typeof window &&
                    "function" === typeof window.ErrorEvent
                  ) {
                    var t = new window.ErrorEvent("error", {
                      bubbles: !0,
                      cancelable: !0,
                      message:
                        "object" === typeof e &&
                        null !== e &&
                        "string" === typeof e.message
                          ? String(e.message)
                          : String(e),
                      error: e,
                    });
                    if (!window.dispatchEvent(t)) return;
                  } else if (
                    "object" === typeof process &&
                    "function" === typeof process.emit
                  )
                    return void process.emit("uncaughtException", e);
                  console.error(e);
                },
          z = {
            map: L,
            forEach: function (e, t, n) {
              L(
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
                L(e, function () {
                  t++;
                }),
                t
              );
            },
            toArray: function (e) {
              return (
                L(e, function (e) {
                  return e;
                }) || []
              );
            },
            only: function (e) {
              if (!C(e))
                throw Error(
                  "React.Children.only expected to receive a single React element child."
                );
              return e;
            },
          };
        (t.Activity = h),
          (t.Children = z),
          (t.Component = v),
          (t.Fragment = a),
          (t.Profiler = o),
          (t.PureComponent = w),
          (t.StrictMode = i),
          (t.Suspense = c),
          (t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
            E),
          (t.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function (e) {
              return E.H.useMemoCache(e);
            },
          }),
          (t.cache = function (e) {
            return function () {
              return e.apply(null, arguments);
            };
          }),
          (t.cacheSignal = function () {
            return null;
          }),
          (t.cloneElement = function (e, t, n) {
            if (null === e || void 0 === e)
              throw Error(
                "The argument must be a React element, but you passed " +
                  e +
                  "."
              );
            var r = g({}, e.props),
              a = e.key;
            if (null != t)
              for (i in (void 0 !== t.key && (a = "" + t.key), t))
                !T.call(t, i) ||
                  "key" === i ||
                  "__self" === i ||
                  "__source" === i ||
                  ("ref" === i && void 0 === t.ref) ||
                  (r[i] = t[i]);
            var i = arguments.length - 2;
            if (1 === i) r.children = n;
            else if (1 < i) {
              for (var o = Array(i), s = 0; s < i; s++) o[s] = arguments[s + 2];
              r.children = o;
            }
            return P(e.type, a, r);
          }),
          (t.createContext = function (e) {
            return (
              ((e = {
                $$typeof: l,
                _currentValue: e,
                _currentValue2: e,
                _threadCount: 0,
                Provider: null,
                Consumer: null,
              }).Provider = e),
              (e.Consumer = { $$typeof: s, _context: e }),
              e
            );
          }),
          (t.createElement = function (e, t, n) {
            var r,
              a = {},
              i = null;
            if (null != t)
              for (r in (void 0 !== t.key && (i = "" + t.key), t))
                T.call(t, r) &&
                  "key" !== r &&
                  "__self" !== r &&
                  "__source" !== r &&
                  (a[r] = t[r]);
            var o = arguments.length - 2;
            if (1 === o) a.children = n;
            else if (1 < o) {
              for (var s = Array(o), l = 0; l < o; l++) s[l] = arguments[l + 2];
              a.children = s;
            }
            if (e && e.defaultProps)
              for (r in (o = e.defaultProps)) void 0 === a[r] && (a[r] = o[r]);
            return P(e, i, a);
          }),
          (t.createRef = function () {
            return { current: null };
          }),
          (t.forwardRef = function (e) {
            return { $$typeof: u, render: e };
          }),
          (t.isValidElement = C),
          (t.lazy = function (e) {
            return {
              $$typeof: f,
              _payload: { _status: -1, _result: e },
              _init: D,
            };
          }),
          (t.memo = function (e, t) {
            return { $$typeof: d, type: e, compare: void 0 === t ? null : t };
          }),
          (t.startTransition = function (e) {
            var t = E.T,
              n = {};
            E.T = n;
            try {
              var r = e(),
                a = E.S;
              null !== a && a(n, r),
                "object" === typeof r &&
                  null !== r &&
                  "function" === typeof r.then &&
                  r.then(S, R);
            } catch (i) {
              R(i);
            } finally {
              null !== t && null !== n.types && (t.types = n.types), (E.T = t);
            }
          }),
          (t.unstable_useCacheRefresh = function () {
            return E.H.useCacheRefresh();
          }),
          (t.use = function (e) {
            return E.H.use(e);
          }),
          (t.useActionState = function (e, t, n) {
            return E.H.useActionState(e, t, n);
          }),
          (t.useCallback = function (e, t) {
            return E.H.useCallback(e, t);
          }),
          (t.useContext = function (e) {
            return E.H.useContext(e);
          }),
          (t.useDebugValue = function () {}),
          (t.useDeferredValue = function (e, t) {
            return E.H.useDeferredValue(e, t);
          }),
          (t.useEffect = function (e, t) {
            return E.H.useEffect(e, t);
          }),
          (t.useEffectEvent = function (e) {
            return E.H.useEffectEvent(e);
          }),
          (t.useId = function () {
            return E.H.useId();
          }),
          (t.useImperativeHandle = function (e, t, n) {
            return E.H.useImperativeHandle(e, t, n);
          }),
          (t.useInsertionEffect = function (e, t) {
            return E.H.useInsertionEffect(e, t);
          }),
          (t.useLayoutEffect = function (e, t) {
            return E.H.useLayoutEffect(e, t);
          }),
          (t.useMemo = function (e, t) {
            return E.H.useMemo(e, t);
          }),
          (t.useOptimistic = function (e, t) {
            return E.H.useOptimistic(e, t);
          }),
          (t.useReducer = function (e, t, n) {
            return E.H.useReducer(e, t, n);
          }),
          (t.useRef = function (e) {
            return E.H.useRef(e);
          }),
          (t.useState = function (e) {
            return E.H.useState(e);
          }),
          (t.useSyncExternalStore = function (e, t, n) {
            return E.H.useSyncExternalStore(e, t, n);
          }),
          (t.useTransition = function () {
            return E.H.useTransition();
          }),
          (t.version = "19.2.4");
      },
      43(e, t, n) {
        "use strict";
        e.exports = n(288);
      },
      579(e, t, n) {
        "use strict";
        e.exports = n(799);
      },
      896(e, t) {
        "use strict";
        function n(e, t) {
          var n = e.length;
          e.push(t);
          e: for (; 0 < n; ) {
            var r = (n - 1) >>> 1,
              a = e[r];
            if (!(0 < i(a, t))) break e;
            (e[r] = t), (e[n] = a), (n = r);
          }
        }
        function r(e) {
          return 0 === e.length ? null : e[0];
        }
        function a(e) {
          if (0 === e.length) return null;
          var t = e[0],
            n = e.pop();
          if (n !== t) {
            e[0] = n;
            e: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
              var s = 2 * (r + 1) - 1,
                l = e[s],
                u = s + 1,
                c = e[u];
              if (0 > i(l, n))
                u < a && 0 > i(c, l)
                  ? ((e[r] = c), (e[u] = n), (r = u))
                  : ((e[r] = l), (e[s] = n), (r = s));
              else {
                if (!(u < a && 0 > i(c, n))) break e;
                (e[r] = c), (e[u] = n), (r = u);
              }
            }
          }
          return t;
        }
        function i(e, t) {
          var n = e.sortIndex - t.sortIndex;
          return 0 !== n ? n : e.id - t.id;
        }
        if (
          ((t.unstable_now = void 0),
          "object" === typeof performance &&
            "function" === typeof performance.now)
        ) {
          var o = performance;
          t.unstable_now = function () {
            return o.now();
          };
        } else {
          var s = Date,
            l = s.now();
          t.unstable_now = function () {
            return s.now() - l;
          };
        }
        var u = [],
          c = [],
          d = 1,
          f = null,
          h = 3,
          p = !1,
          m = !1,
          g = !1,
          y = !1,
          v = "function" === typeof setTimeout ? setTimeout : null,
          b = "function" === typeof clearTimeout ? clearTimeout : null,
          w = "undefined" !== typeof setImmediate ? setImmediate : null;
        function x(e) {
          for (var t = r(c); null !== t; ) {
            if (null === t.callback) a(c);
            else {
              if (!(t.startTime <= e)) break;
              a(c), (t.sortIndex = t.expirationTime), n(u, t);
            }
            t = r(c);
          }
        }
        function k(e) {
          if (((g = !1), x(e), !m))
            if (null !== r(u)) (m = !0), E || ((E = !0), S());
            else {
              var t = r(c);
              null !== t && D(k, t.startTime - e);
            }
        }
        var S,
          E = !1,
          T = -1,
          P = 5,
          C = -1;
        function A() {
          return !!y || !(t.unstable_now() - C < P);
        }
        function N() {
          if (((y = !1), E)) {
            var e = t.unstable_now();
            C = e;
            var n = !0;
            try {
              e: {
                (m = !1), g && ((g = !1), b(T), (T = -1)), (p = !0);
                var i = h;
                try {
                  t: {
                    for (
                      x(e), f = r(u);
                      null !== f && !(f.expirationTime > e && A());

                    ) {
                      var o = f.callback;
                      if ("function" === typeof o) {
                        (f.callback = null), (h = f.priorityLevel);
                        var s = o(f.expirationTime <= e);
                        if (((e = t.unstable_now()), "function" === typeof s)) {
                          (f.callback = s), x(e), (n = !0);
                          break t;
                        }
                        f === r(u) && a(u), x(e);
                      } else a(u);
                      f = r(u);
                    }
                    if (null !== f) n = !0;
                    else {
                      var l = r(c);
                      null !== l && D(k, l.startTime - e), (n = !1);
                    }
                  }
                  break e;
                } finally {
                  (f = null), (h = i), (p = !1);
                }
                n = void 0;
              }
            } finally {
              n ? S() : (E = !1);
            }
          }
        }
        if ("function" === typeof w)
          S = function () {
            w(N);
          };
        else if ("undefined" !== typeof MessageChannel) {
          var M = new MessageChannel(),
            L = M.port2;
          (M.port1.onmessage = N),
            (S = function () {
              L.postMessage(null);
            });
        } else
          S = function () {
            v(N, 0);
          };
        function D(e, n) {
          T = v(function () {
            e(t.unstable_now());
          }, n);
        }
        (t.unstable_IdlePriority = 5),
          (t.unstable_ImmediatePriority = 1),
          (t.unstable_LowPriority = 4),
          (t.unstable_NormalPriority = 3),
          (t.unstable_Profiling = null),
          (t.unstable_UserBlockingPriority = 2),
          (t.unstable_cancelCallback = function (e) {
            e.callback = null;
          }),
          (t.unstable_forceFrameRate = function (e) {
            0 > e || 125 < e
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (P = 0 < e ? Math.floor(1e3 / e) : 5);
          }),
          (t.unstable_getCurrentPriorityLevel = function () {
            return h;
          }),
          (t.unstable_next = function (e) {
            switch (h) {
              case 1:
              case 2:
              case 3:
                var t = 3;
                break;
              default:
                t = h;
            }
            var n = h;
            h = t;
            try {
              return e();
            } finally {
              h = n;
            }
          }),
          (t.unstable_requestPaint = function () {
            y = !0;
          }),
          (t.unstable_runWithPriority = function (e, t) {
            switch (e) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                e = 3;
            }
            var n = h;
            h = e;
            try {
              return t();
            } finally {
              h = n;
            }
          }),
          (t.unstable_scheduleCallback = function (e, a, i) {
            var o = t.unstable_now();
            switch (
              ("object" === typeof i && null !== i
                ? (i = "number" === typeof (i = i.delay) && 0 < i ? o + i : o)
                : (i = o),
              e)
            ) {
              case 1:
                var s = -1;
                break;
              case 2:
                s = 250;
                break;
              case 5:
                s = 1073741823;
                break;
              case 4:
                s = 1e4;
                break;
              default:
                s = 5e3;
            }
            return (
              (e = {
                id: d++,
                callback: a,
                priorityLevel: e,
                startTime: i,
                expirationTime: (s = i + s),
                sortIndex: -1,
              }),
              i > o
                ? ((e.sortIndex = i),
                  n(c, e),
                  null === r(u) &&
                    e === r(c) &&
                    (g ? (b(T), (T = -1)) : (g = !0), D(k, i - o)))
                : ((e.sortIndex = s),
                  n(u, e),
                  m || p || ((m = !0), E || ((E = !0), S()))),
              e
            );
          }),
          (t.unstable_shouldYield = A),
          (t.unstable_wrapCallback = function (e) {
            var t = h;
            return function () {
              var n = h;
              h = t;
              try {
                return e.apply(this, arguments);
              } finally {
                h = n;
              }
            };
          });
      },
      853(e, t, n) {
        "use strict";
        e.exports = n(896);
      },
    },
    t = {};
  function n(r) {
    var a = t[r];
    if (void 0 !== a) return a.exports;
    var i = (t[r] = { exports: {} });
    return e[r](i, i.exports, n), i.exports;
  }
  (() => {
    "use strict";
    var e = n(43),
      t = n(391);
    const r = [
        "transformPerspective",
        "x",
        "y",
        "z",
        "translateX",
        "translateY",
        "translateZ",
        "scale",
        "scaleX",
        "scaleY",
        "rotate",
        "rotateX",
        "rotateY",
        "rotateZ",
        "skew",
        "skewX",
        "skewY",
      ],
      a = (() => new Set(r))(),
      i = (e, t, n) => (n > t ? t : n < e ? e : n),
      o = {
        test: (e) => "number" === typeof e,
        parse: parseFloat,
        transform: (e) => e,
      },
      s = { ...o, transform: (e) => i(0, 1, e) },
      l = { ...o, default: 1 },
      u = (e) => Math.round(1e5 * e) / 1e5,
      c = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
    const d =
        /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
      f = (e, t) => (n) =>
        Boolean(
          ("string" === typeof n && d.test(n) && n.startsWith(e)) ||
            (t &&
              !(function (e) {
                return null == e;
              })(n) &&
              Object.prototype.hasOwnProperty.call(n, t))
        ),
      h = (e, t, n) => (r) => {
        if ("string" !== typeof r) return r;
        const [a, i, o, s] = r.match(c);
        return {
          [e]: parseFloat(a),
          [t]: parseFloat(i),
          [n]: parseFloat(o),
          alpha: void 0 !== s ? parseFloat(s) : 1,
        };
      },
      p = { ...o, transform: (e) => Math.round(((e) => i(0, 255, e))(e)) },
      m = {
        test: f("rgb", "red"),
        parse: h("red", "green", "blue"),
        transform: (e) => {
          let { red: t, green: n, blue: r, alpha: a = 1 } = e;
          return (
            "rgba(" +
            p.transform(t) +
            ", " +
            p.transform(n) +
            ", " +
            p.transform(r) +
            ", " +
            u(s.transform(a)) +
            ")"
          );
        },
      };
    const g = {
        test: f("#"),
        parse: function (e) {
          let t = "",
            n = "",
            r = "",
            a = "";
          return (
            e.length > 5
              ? ((t = e.substring(1, 3)),
                (n = e.substring(3, 5)),
                (r = e.substring(5, 7)),
                (a = e.substring(7, 9)))
              : ((t = e.substring(1, 2)),
                (n = e.substring(2, 3)),
                (r = e.substring(3, 4)),
                (a = e.substring(4, 5)),
                (t += t),
                (n += n),
                (r += r),
                (a += a)),
            {
              red: parseInt(t, 16),
              green: parseInt(n, 16),
              blue: parseInt(r, 16),
              alpha: a ? parseInt(a, 16) / 255 : 1,
            }
          );
        },
        transform: m.transform,
      },
      y = (e) => ({
        test: (t) =>
          "string" === typeof t && t.endsWith(e) && 1 === t.split(" ").length,
        parse: parseFloat,
        transform: (t) => `${t}${e}`,
      }),
      v = y("deg"),
      b = y("%"),
      w = y("px"),
      x = y("vh"),
      k = y("vw"),
      S = (() => ({
        ...b,
        parse: (e) => b.parse(e) / 100,
        transform: (e) => b.transform(100 * e),
      }))(),
      E = {
        test: f("hsl", "hue"),
        parse: h("hue", "saturation", "lightness"),
        transform: (e) => {
          let { hue: t, saturation: n, lightness: r, alpha: a = 1 } = e;
          return (
            "hsla(" +
            Math.round(t) +
            ", " +
            b.transform(u(n)) +
            ", " +
            b.transform(u(r)) +
            ", " +
            u(s.transform(a)) +
            ")"
          );
        },
      },
      T = {
        test: (e) => m.test(e) || g.test(e) || E.test(e),
        parse: (e) =>
          m.test(e) ? m.parse(e) : E.test(e) ? E.parse(e) : g.parse(e),
        transform: (e) =>
          "string" === typeof e
            ? e
            : e.hasOwnProperty("red")
            ? m.transform(e)
            : E.transform(e),
        getAnimatableNone: (e) => {
          const t = T.parse(e);
          return (t.alpha = 0), T.transform(t);
        },
      },
      P =
        /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
    const C = "number",
      A = "color",
      N =
        /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
    function M(e) {
      const t = e.toString(),
        n = [],
        r = { color: [], number: [], var: [] },
        a = [];
      let i = 0;
      const o = t
        .replace(
          N,
          (e) => (
            T.test(e)
              ? (r.color.push(i), a.push(A), n.push(T.parse(e)))
              : e.startsWith("var(")
              ? (r.var.push(i), a.push("var"), n.push(e))
              : (r.number.push(i), a.push(C), n.push(parseFloat(e))),
            ++i,
            "${}"
          )
        )
        .split("${}");
      return { values: n, split: o, indexes: r, types: a };
    }
    function L(e) {
      let { split: t, types: n } = e;
      const r = t.length;
      return (e) => {
        let a = "";
        for (let i = 0; i < r; i++)
          if (((a += t[i]), void 0 !== e[i])) {
            const t = n[i];
            a += t === C ? u(e[i]) : t === A ? T.transform(e[i]) : e[i];
          }
        return a;
      };
    }
    const D = (e, t) => {
      return "number" === typeof e
        ? t?.trim().endsWith("/")
          ? e
          : 0
        : "number" === typeof (n = e)
        ? 0
        : T.test(n)
        ? T.getAnimatableNone(n)
        : n;
      var n;
    };
    const R = {
        test: function (e) {
          return (
            isNaN(e) &&
            "string" === typeof e &&
            (e.match(c)?.length || 0) + (e.match(P)?.length || 0) > 0
          );
        },
        parse: function (e) {
          return M(e).values;
        },
        createTransformer: function (e) {
          return L(M(e));
        },
        getAnimatableNone: function (e) {
          const t = M(e);
          return L(t)(t.values.map((e, n) => D(e, t.split[n])));
        },
      },
      z = new Set(["brightness", "contrast", "saturate", "opacity"]);
    function j(e) {
      const [t, n] = e.slice(0, -1).split("(");
      if ("drop-shadow" === t) return e;
      const [r] = n.match(c) || [];
      if (!r) return e;
      const a = n.replace(r, "");
      let i = z.has(t) ? 1 : 0;
      return r !== n && (i *= 100), t + "(" + i + a + ")";
    }
    const _ = /\b([a-z-]*)\(.*?\)/gu,
      F = {
        ...R,
        getAnimatableNone: (e) => {
          const t = e.match(_);
          return t ? t.map(j).join(" ") : e;
        },
      },
      O = {
        ...R,
        getAnimatableNone: (e) => {
          const t = R.parse(e);
          return R.createTransformer(e)(
            t.map((e) =>
              "number" === typeof e
                ? 0
                : "object" === typeof e
                ? { ...e, alpha: 1 }
                : e
            )
          );
        },
      },
      V = { ...o, transform: Math.round },
      B = {
        borderWidth: w,
        borderTopWidth: w,
        borderRightWidth: w,
        borderBottomWidth: w,
        borderLeftWidth: w,
        borderRadius: w,
        borderTopLeftRadius: w,
        borderTopRightRadius: w,
        borderBottomRightRadius: w,
        borderBottomLeftRadius: w,
        width: w,
        maxWidth: w,
        height: w,
        maxHeight: w,
        top: w,
        right: w,
        bottom: w,
        left: w,
        inset: w,
        insetBlock: w,
        insetBlockStart: w,
        insetBlockEnd: w,
        insetInline: w,
        insetInlineStart: w,
        insetInlineEnd: w,
        padding: w,
        paddingTop: w,
        paddingRight: w,
        paddingBottom: w,
        paddingLeft: w,
        paddingBlock: w,
        paddingBlockStart: w,
        paddingBlockEnd: w,
        paddingInline: w,
        paddingInlineStart: w,
        paddingInlineEnd: w,
        margin: w,
        marginTop: w,
        marginRight: w,
        marginBottom: w,
        marginLeft: w,
        marginBlock: w,
        marginBlockStart: w,
        marginBlockEnd: w,
        marginInline: w,
        marginInlineStart: w,
        marginInlineEnd: w,
        fontSize: w,
        backgroundPositionX: w,
        backgroundPositionY: w,
        ...{
          rotate: v,
          rotateX: v,
          rotateY: v,
          rotateZ: v,
          scale: l,
          scaleX: l,
          scaleY: l,
          scaleZ: l,
          skew: v,
          skewX: v,
          skewY: v,
          distance: w,
          translateX: w,
          translateY: w,
          translateZ: w,
          x: w,
          y: w,
          z: w,
          perspective: w,
          transformPerspective: w,
          opacity: s,
          originX: S,
          originY: S,
          originZ: w,
        },
        zIndex: V,
        fillOpacity: s,
        strokeOpacity: s,
        numOctaves: V,
      },
      I = {
        ...B,
        color: T,
        backgroundColor: T,
        outlineColor: T,
        fill: T,
        stroke: T,
        borderColor: T,
        borderTopColor: T,
        borderRightColor: T,
        borderBottomColor: T,
        borderLeftColor: T,
        filter: F,
        WebkitFilter: F,
        mask: O,
        WebkitMask: O,
      },
      U = (e) => I[e],
      $ = () => ({ x: { min: 0, max: 0 }, y: { min: 0, max: 0 } }),
      H = (e) => Boolean(e && e.getVelocity),
      W = new Set(["width", "height", "top", "left", "right", "bottom", ...r]),
      q = (e) => (t) => t.test(e),
      Y = [o, w, b, v, k, x, { test: (e) => "auto" === e, parse: (e) => e }],
      X = (e) => Y.find(q(e));
    const K = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
      Q = (e) => (t) => "string" === typeof t && t.startsWith(e),
      G = Q("--"),
      Z = Q("var(--"),
      J = (e) => !!Z(e) && ee.test(e.split("/*")[0].trim()),
      ee =
        /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
    function te(e) {
      return "string" === typeof e && e.split("/*")[0].includes("var(--");
    }
    const ne = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
    function re(e, t) {
      let n =
        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const [r, a] = (function (e) {
        const t = ne.exec(e);
        if (!t) return [,];
        const [, n, r, a] = t;
        return [`--${n ?? r}`, a];
      })(e);
      if (!r) return;
      const i = window.getComputedStyle(t).getPropertyValue(r);
      if (i) {
        const e = i.trim();
        return K(e) ? parseFloat(e) : e;
      }
      return J(a) ? re(a, t, n + 1) : a;
    }
    const ae = (e) => (180 * e) / Math.PI,
      ie = (e) => {
        const t = ae(Math.atan2(e[1], e[0]));
        return se(t);
      },
      oe = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: ie,
        rotateZ: ie,
        skewX: (e) => ae(Math.atan(e[1])),
        skewY: (e) => ae(Math.atan(e[2])),
        skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
      },
      se = (e) => ((e %= 360) < 0 && (e += 360), e),
      le = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
      ue = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
      ce = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: le,
        scaleY: ue,
        scale: (e) => (le(e) + ue(e)) / 2,
        rotateX: (e) => se(ae(Math.atan2(e[6], e[5]))),
        rotateY: (e) => se(ae(Math.atan2(-e[2], e[0]))),
        rotateZ: ie,
        rotate: ie,
        skewX: (e) => ae(Math.atan(e[4])),
        skewY: (e) => ae(Math.atan(e[1])),
        skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
      };
    function de(e) {
      return e.includes("scale") ? 1 : 0;
    }
    function fe(e, t) {
      if (!e || "none" === e) return de(t);
      const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
      let r, a;
      if (n) (r = ce), (a = n);
      else {
        const t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        (r = oe), (a = t);
      }
      if (!a) return de(t);
      const i = r[t],
        o = a[1].split(",").map(he);
      return "function" === typeof i ? i(o) : o[i];
    }
    function he(e) {
      return parseFloat(e.trim());
    }
    const pe = (e) => e === o || e === w,
      me = new Set(["x", "y", "z"]),
      ge = r.filter((e) => !me.has(e));
    const ye = {
      width: (e, t) => {
        let { x: n } = e,
          { paddingLeft: r = "0", paddingRight: a = "0", boxSizing: i } = t;
        const o = n.max - n.min;
        return "border-box" === i ? o : o - parseFloat(r) - parseFloat(a);
      },
      height: (e, t) => {
        let { y: n } = e,
          { paddingTop: r = "0", paddingBottom: a = "0", boxSizing: i } = t;
        const o = n.max - n.min;
        return "border-box" === i ? o : o - parseFloat(r) - parseFloat(a);
      },
      top: (e, t) => {
        let { top: n } = t;
        return parseFloat(n);
      },
      left: (e, t) => {
        let { left: n } = t;
        return parseFloat(n);
      },
      bottom: (e, t) => {
        let { y: n } = e,
          { top: r } = t;
        return parseFloat(r) + (n.max - n.min);
      },
      right: (e, t) => {
        let { x: n } = e,
          { left: r } = t;
        return parseFloat(r) + (n.max - n.min);
      },
      x: (e, t) => {
        let { transform: n } = t;
        return fe(n, "x");
      },
      y: (e, t) => {
        let { transform: n } = t;
        return fe(n, "y");
      },
    };
    (ye.translateX = ye.x), (ye.translateY = ye.y);
    const ve = (e) => e,
      be = {},
      we = [
        "setup",
        "read",
        "resolveKeyframes",
        "preUpdate",
        "update",
        "preRender",
        "render",
        "postRender",
      ],
      xe = { value: null, addProjectionMetrics: null };
    function ke(e, t) {
      let n = !1,
        r = !0;
      const a = { delta: 0, timestamp: 0, isProcessing: !1 },
        i = () => (n = !0),
        o = we.reduce(
          (e, n) => (
            (e[n] = (function (e, t) {
              let n = new Set(),
                r = new Set(),
                a = !1,
                i = !1;
              const o = new WeakSet();
              let s = { delta: 0, timestamp: 0, isProcessing: !1 },
                l = 0;
              function u(t) {
                o.has(t) && (c.schedule(t), e()), l++, t(s);
              }
              const c = {
                schedule: function (e) {
                  const t =
                    arguments.length > 2 &&
                    void 0 !== arguments[2] &&
                    arguments[2] &&
                    a
                      ? n
                      : r;
                  return (
                    arguments.length > 1 &&
                      void 0 !== arguments[1] &&
                      arguments[1] &&
                      o.add(e),
                    t.add(e),
                    e
                  );
                },
                cancel: (e) => {
                  r.delete(e), o.delete(e);
                },
                process: (e) => {
                  if (((s = e), a)) return void (i = !0);
                  a = !0;
                  const o = n;
                  (n = r),
                    (r = o),
                    n.forEach(u),
                    t && xe.value && xe.value.frameloop[t].push(l),
                    (l = 0),
                    n.clear(),
                    (a = !1),
                    i && ((i = !1), c.process(e));
                },
              };
              return c;
            })(i, t ? n : void 0)),
            e
          ),
          {}
        ),
        {
          setup: s,
          read: l,
          resolveKeyframes: u,
          preUpdate: c,
          update: d,
          preRender: f,
          render: h,
          postRender: p,
        } = o,
        m = () => {
          const i = be.useManualTiming,
            o = i ? a.timestamp : performance.now();
          (n = !1),
            i ||
              (a.delta = r
                ? 1e3 / 60
                : Math.max(Math.min(o - a.timestamp, 40), 1)),
            (a.timestamp = o),
            (a.isProcessing = !0),
            s.process(a),
            l.process(a),
            u.process(a),
            c.process(a),
            d.process(a),
            f.process(a),
            h.process(a),
            p.process(a),
            (a.isProcessing = !1),
            n && t && ((r = !1), e(m));
        },
        g = we.reduce((t, i) => {
          const s = o[i];
          return (
            (t[i] = function (t) {
              let i =
                  arguments.length > 1 &&
                  void 0 !== arguments[1] &&
                  arguments[1],
                o =
                  arguments.length > 2 &&
                  void 0 !== arguments[2] &&
                  arguments[2];
              return (
                n || ((n = !0), (r = !0), a.isProcessing || e(m)),
                s.schedule(t, i, o)
              );
            }),
            t
          );
        }, {});
      return {
        schedule: g,
        cancel: (e) => {
          for (let t = 0; t < we.length; t++) o[we[t]].cancel(e);
        },
        state: a,
        steps: o,
      };
    }
    const {
        schedule: Se,
        cancel: Ee,
        state: Te,
        steps: Pe,
      } = ke(
        "undefined" !== typeof requestAnimationFrame
          ? requestAnimationFrame
          : ve,
        !0
      ),
      Ce = new Set();
    let Ae = !1,
      Ne = !1,
      Me = !1;
    function Le() {
      if (Ne) {
        const e = Array.from(Ce).filter((e) => e.needsMeasurement),
          t = new Set(e.map((e) => e.element)),
          n = new Map();
        t.forEach((e) => {
          const t = (function (e) {
            const t = [];
            return (
              ge.forEach((n) => {
                const r = e.getValue(n);
                void 0 !== r &&
                  (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
              }),
              t
            );
          })(e);
          t.length && (n.set(e, t), e.render());
        }),
          e.forEach((e) => e.measureInitialState()),
          t.forEach((e) => {
            e.render();
            const t = n.get(e);
            t &&
              t.forEach((t) => {
                let [n, r] = t;
                e.getValue(n)?.set(r);
              });
          }),
          e.forEach((e) => e.measureEndState()),
          e.forEach((e) => {
            void 0 !== e.suspendedScrollY &&
              window.scrollTo(0, e.suspendedScrollY);
          });
      }
      (Ne = !1), (Ae = !1), Ce.forEach((e) => e.complete(Me)), Ce.clear();
    }
    function De() {
      Ce.forEach((e) => {
        e.readKeyframes(), e.needsMeasurement && (Ne = !0);
      });
    }
    class Re {
      constructor(e, t, n, r, a) {
        let i = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        (this.state = "pending"),
          (this.isAsync = !1),
          (this.needsMeasurement = !1),
          (this.unresolvedKeyframes = [...e]),
          (this.onComplete = t),
          (this.name = n),
          (this.motionValue = r),
          (this.element = a),
          (this.isAsync = i);
      }
      scheduleResolve() {
        (this.state = "scheduled"),
          this.isAsync
            ? (Ce.add(this),
              Ae || ((Ae = !0), Se.read(De), Se.resolveKeyframes(Le)))
            : (this.readKeyframes(), this.complete());
      }
      readKeyframes() {
        const {
          unresolvedKeyframes: e,
          name: t,
          element: n,
          motionValue: r,
        } = this;
        if (null === e[0]) {
          const a = r?.get(),
            i = e[e.length - 1];
          if (void 0 !== a) e[0] = a;
          else if (n && t) {
            const r = n.readValue(t, i);
            void 0 !== r && null !== r && (e[0] = r);
          }
          void 0 === e[0] && (e[0] = i), r && void 0 === a && r.set(e[0]);
        }
        !(function (e) {
          for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
        })(e);
      }
      setFinalKeyframe() {}
      measureInitialState() {}
      renderEndStyles() {}
      measureEndState() {}
      complete() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (this.state = "complete"),
          this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
          Ce.delete(this);
      }
      cancel() {
        "scheduled" === this.state &&
          (Ce.delete(this), (this.state = "pending"));
      }
      resume() {
        "pending" === this.state && this.scheduleResolve();
      }
    }
    const ze = (e) => /^0[^.\s]+$/u.test(e);
    function je(e) {
      return "number" === typeof e
        ? 0 === e
        : null === e || "none" === e || "0" === e || ze(e);
    }
    const _e = new Set([F, O]);
    function Fe(e, t) {
      let n = U(e);
      return (
        _e.has(n) || (n = R),
        n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
      );
    }
    const Oe = new Set(["auto", "none", "0"]);
    class Ve extends Re {
      constructor(e, t, n, r, a) {
        super(e, t, n, r, a, !0);
      }
      readKeyframes() {
        const { unresolvedKeyframes: e, element: t, name: n } = this;
        if (!t || !t.current) return;
        super.readKeyframes();
        for (let s = 0; s < e.length; s++) {
          let n = e[s];
          if ("string" === typeof n && ((n = n.trim()), J(n))) {
            const r = re(n, t.current);
            void 0 !== r && (e[s] = r),
              s === e.length - 1 && (this.finalKeyframe = n);
          }
        }
        if ((this.resolveNoneKeyframes(), !W.has(n) || 2 !== e.length)) return;
        const [r, a] = e,
          i = X(r),
          o = X(a);
        if (te(r) !== te(a) && ye[n]) this.needsMeasurement = !0;
        else if (i !== o)
          if (pe(i) && pe(o))
            for (let s = 0; s < e.length; s++) {
              const t = e[s];
              "string" === typeof t && (e[s] = parseFloat(t));
            }
          else ye[n] && (this.needsMeasurement = !0);
      }
      resolveNoneKeyframes() {
        const { unresolvedKeyframes: e, name: t } = this,
          n = [];
        for (let r = 0; r < e.length; r++)
          (null === e[r] || je(e[r])) && n.push(r);
        n.length &&
          (function (e, t, n) {
            let r,
              a = 0;
            for (; a < e.length && !r; ) {
              const t = e[a];
              "string" === typeof t &&
                !Oe.has(t) &&
                M(t).values.length &&
                (r = e[a]),
                a++;
            }
            if (r && n) for (const i of t) e[i] = Fe(n, r);
          })(e, n, t);
      }
      measureInitialState() {
        const { element: e, unresolvedKeyframes: t, name: n } = this;
        if (!e || !e.current) return;
        "height" === n && (this.suspendedScrollY = window.pageYOffset),
          (this.measuredOrigin = ye[n](
            e.measureViewportBox(),
            window.getComputedStyle(e.current)
          )),
          (t[0] = this.measuredOrigin);
        const r = t[t.length - 1];
        void 0 !== r && e.getValue(n, r).jump(r, !1);
      }
      measureEndState() {
        const { element: e, name: t, unresolvedKeyframes: n } = this;
        if (!e || !e.current) return;
        const r = e.getValue(t);
        r && r.jump(this.measuredOrigin, !1);
        const a = n.length - 1,
          i = n[a];
        (n[a] = ye[t](
          e.measureViewportBox(),
          window.getComputedStyle(e.current)
        )),
          null !== i &&
            void 0 === this.finalKeyframe &&
            (this.finalKeyframe = i),
          this.removedTransforms?.length &&
            this.removedTransforms.forEach((t) => {
              let [n, r] = t;
              e.getValue(n).set(r);
            }),
          this.resolveNoneKeyframes();
      }
    }
    const Be = (e) => 1e3 * e,
      Ie = (e) => e / 1e3;
    function Ue(e, t) {
      -1 === e.indexOf(t) && e.push(t);
    }
    function $e(e, t) {
      const n = e.indexOf(t);
      n > -1 && e.splice(n, 1);
    }
    class He {
      constructor() {
        this.subscriptions = [];
      }
      add(e) {
        return Ue(this.subscriptions, e), () => $e(this.subscriptions, e);
      }
      notify(e, t, n) {
        const r = this.subscriptions.length;
        if (r)
          if (1 === r) this.subscriptions[0](e, t, n);
          else
            for (let a = 0; a < r; a++) {
              const r = this.subscriptions[a];
              r && r(e, t, n);
            }
      }
      getSize() {
        return this.subscriptions.length;
      }
      clear() {
        this.subscriptions.length = 0;
      }
    }
    function We(e, t, n) {
      ((e) => e.startsWith("--"))(t)
        ? e.style.setProperty(t, n)
        : (e.style[t] = n);
    }
    function qe(e) {
      let t;
      return () => (void 0 === t && (t = e()), t);
    }
    const Ye = {};
    function Xe(e, t) {
      const n = qe(e);
      return () => Ye[t] ?? n();
    }
    const Ke = Xe(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
      Qe = (e) => null !== e;
    function Ge(e, t, n) {
      let { repeat: r, repeatType: a = "loop" } = t,
        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
      const o = e.filter(Qe),
        s = i < 0 || (r && "loop" !== a && r % 2 === 1) ? 0 : o.length - 1;
      return s && void 0 !== n ? n : o[s];
    }
    class Ze {
      constructor() {
        this.updateFinished();
      }
      get finished() {
        return this._finished;
      }
      updateFinished() {
        this._finished = new Promise((e) => {
          this.resolve = e;
        });
      }
      notifyFinished() {
        this.resolve();
      }
      then(e, t) {
        return this.finished.then(e, t);
      }
    }
    const Je = { layout: 0, mainThread: 0, waapi: 0 },
      et = (e) => Array.isArray(e) && "number" === typeof e[0],
      tt = Xe(() => {
        try {
          document
            .createElement("div")
            .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
        } catch (e) {
          return !1;
        }
        return !0;
      }, "linearEasing"),
      nt = function (e, t) {
        let n =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10,
          r = "";
        const a = Math.max(Math.round(t / n), 2);
        for (let i = 0; i < a; i++)
          r += Math.round(1e4 * e(i / (a - 1))) / 1e4 + ", ";
        return `linear(${r.substring(0, r.length - 2)})`;
      },
      rt = (e) => {
        let [t, n, r, a] = e;
        return `cubic-bezier(${t}, ${n}, ${r}, ${a})`;
      },
      at = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: rt([0, 0.65, 0.55, 1]),
        circOut: rt([0.55, 0, 1, 0.45]),
        backIn: rt([0.31, 0.01, 0.66, -0.59]),
        backOut: rt([0.33, 1.53, 0.69, 0.99]),
      };
    function it(e, t) {
      return e
        ? "function" === typeof e
          ? tt()
            ? nt(e, t)
            : "ease-out"
          : et(e)
          ? rt(e)
          : Array.isArray(e)
          ? e.map((e) => it(e, t) || at.easeOut)
          : at[e]
        : void 0;
    }
    function ot(e, t, n) {
      let {
          delay: r = 0,
          duration: a = 300,
          repeat: i = 0,
          repeatType: o = "loop",
          ease: s = "easeOut",
          times: l,
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        u =
          arguments.length > 4 && void 0 !== arguments[4]
            ? arguments[4]
            : void 0;
      const c = { [t]: n };
      l && (c.offset = l);
      const d = it(s, a);
      Array.isArray(d) && (c.easing = d), xe.value && Je.waapi++;
      const f = {
        delay: r,
        duration: a,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: i + 1,
        direction: "reverse" === o ? "alternate" : "normal",
      };
      u && (f.pseudoElement = u);
      const h = e.animate(c, f);
      return (
        xe.value &&
          h.finished.finally(() => {
            Je.waapi--;
          }),
        h
      );
    }
    function st(e) {
      return "function" === typeof e && "applyToOptions" in e;
    }
    class lt extends Ze {
      constructor(e) {
        if (
          (super(),
          (this.finishedTime = null),
          (this.isStopped = !1),
          (this.manualStartTime = null),
          !e)
        )
          return;
        const {
          element: t,
          name: n,
          keyframes: r,
          pseudoElement: a,
          allowFlatten: i = !1,
          finalKeyframe: o,
          onComplete: s,
        } = e;
        (this.isPseudoElement = Boolean(a)),
          (this.allowFlatten = i),
          (this.options = e),
          e.type;
        const l = (function (e) {
          let { type: t, ...n } = e;
          return st(t) && tt()
            ? t.applyToOptions(n)
            : (n.duration ?? (n.duration = 300),
              n.ease ?? (n.ease = "easeOut"),
              n);
        })(e);
        (this.animation = ot(t, n, r, l, a)),
          !1 === l.autoplay && this.animation.pause(),
          (this.animation.onfinish = () => {
            if (((this.finishedTime = this.time), !a)) {
              const e = Ge(r, this.options, o, this.speed);
              this.updateMotionValue && this.updateMotionValue(e),
                We(t, n, e),
                this.animation.cancel();
            }
            s?.(), this.notifyFinished();
          });
      }
      play() {
        this.isStopped ||
          ((this.manualStartTime = null),
          this.animation.play(),
          "finished" === this.state && this.updateFinished());
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.finish?.();
      }
      cancel() {
        try {
          this.animation.cancel();
        } catch (e) {}
      }
      stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const { state: e } = this;
        "idle" !== e &&
          "finished" !== e &&
          (this.updateMotionValue
            ? this.updateMotionValue()
            : this.commitStyles(),
          this.isPseudoElement || this.cancel());
      }
      commitStyles() {
        const e = this.options?.element;
        !this.isPseudoElement &&
          e?.isConnected &&
          this.animation.commitStyles?.();
      }
      get duration() {
        const e = this.animation.effect?.getComputedTiming?.().duration || 0;
        return Ie(Number(e));
      }
      get iterationDuration() {
        const { delay: e = 0 } = this.options || {};
        return this.duration + Ie(e);
      }
      get time() {
        return Ie(Number(this.animation.currentTime) || 0);
      }
      set time(e) {
        const t = null !== this.finishedTime;
        (this.manualStartTime = null),
          (this.finishedTime = null),
          (this.animation.currentTime = Be(e)),
          t && this.animation.pause();
      }
      get speed() {
        return this.animation.playbackRate;
      }
      set speed(e) {
        e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e);
      }
      get state() {
        return null !== this.finishedTime
          ? "finished"
          : this.animation.playState;
      }
      get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime);
      }
      set startTime(e) {
        this.manualStartTime = this.animation.startTime = e;
      }
      attachTimeline(e) {
        let { timeline: t, rangeStart: n, rangeEnd: r, observe: a } = e;
        return (
          this.allowFlatten &&
            this.animation.effect?.updateTiming({ easing: "linear" }),
          (this.animation.onfinish = null),
          t && Ke()
            ? ((this.animation.timeline = t),
              n && (this.animation.rangeStart = n),
              r && (this.animation.rangeEnd = r),
              ve)
            : a(this)
        );
      }
    }
    const ut = new Set(["opacity", "clipPath", "filter", "transform"]),
      { schedule: ct, cancel: dt } = ke(queueMicrotask, !1);
    let ft;
    function ht() {
      ft = void 0;
    }
    const pt = {
      now: () => (
        void 0 === ft &&
          pt.set(
            Te.isProcessing || be.useManualTiming
              ? Te.timestamp
              : performance.now()
          ),
        ft
      ),
      set: (e) => {
        (ft = e), queueMicrotask(ht);
      },
    };
    function mt(e, t) {
      return t ? e * (1e3 / t) : 0;
    }
    const gt = { current: void 0 };
    class yt {
      constructor(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        (this.canTrackVelocity = null),
          (this.events = {}),
          (this.updateAndNotify = (e) => {
            const t = pt.now();
            if (
              (this.updatedAt !== t && this.setPrevFrameValue(),
              (this.prev = this.current),
              this.setCurrent(e),
              this.current !== this.prev &&
                (this.events.change?.notify(this.current), this.dependents))
            )
              for (const n of this.dependents) n.dirty();
          }),
          (this.hasAnimated = !1),
          this.setCurrent(e),
          (this.owner = t.owner);
      }
      setCurrent(e) {
        var t;
        (this.current = e),
          (this.updatedAt = pt.now()),
          null === this.canTrackVelocity &&
            void 0 !== e &&
            (this.canTrackVelocity =
              ((t = this.current), !isNaN(parseFloat(t))));
      }
      setPrevFrameValue() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : this.current;
        (this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt);
      }
      onChange(e) {
        return this.on("change", e);
      }
      on(e, t) {
        this.events[e] || (this.events[e] = new He());
        const n = this.events[e].add(t);
        return "change" === e
          ? () => {
              n(),
                Se.read(() => {
                  this.events.change.getSize() || this.stop();
                });
            }
          : n;
      }
      clearListeners() {
        for (const e in this.events) this.events[e].clear();
      }
      attach(e, t) {
        (this.passiveEffect = e), (this.stopPassiveEffect = t);
      }
      set(e) {
        this.passiveEffect
          ? this.passiveEffect(e, this.updateAndNotify)
          : this.updateAndNotify(e);
      }
      setWithVelocity(e, t, n) {
        this.set(t),
          (this.prev = void 0),
          (this.prevFrameValue = e),
          (this.prevUpdatedAt = this.updatedAt - n);
      }
      jump(e) {
        let t =
          !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.updateAndNotify(e),
          (this.prev = e),
          (this.prevUpdatedAt = this.prevFrameValue = void 0),
          t && this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect();
      }
      dirty() {
        this.events.change?.notify(this.current);
      }
      addDependent(e) {
        this.dependents || (this.dependents = new Set()),
          this.dependents.add(e);
      }
      removeDependent(e) {
        this.dependents && this.dependents.delete(e);
      }
      get() {
        return gt.current && gt.current.push(this), this.current;
      }
      getPrevious() {
        return this.prev;
      }
      getVelocity() {
        const e = pt.now();
        if (
          !this.canTrackVelocity ||
          void 0 === this.prevFrameValue ||
          e - this.updatedAt > 30
        )
          return 0;
        const t = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
        return mt(
          parseFloat(this.current) - parseFloat(this.prevFrameValue),
          t
        );
      }
      start(e) {
        return (
          this.stop(),
          new Promise((t) => {
            (this.hasAnimated = !0),
              (this.animation = e(t)),
              this.events.animationStart && this.events.animationStart.notify();
          }).then(() => {
            this.events.animationComplete &&
              this.events.animationComplete.notify(),
              this.clearAnimation();
          })
        );
      }
      stop() {
        this.animation &&
          (this.animation.stop(),
          this.events.animationCancel && this.events.animationCancel.notify()),
          this.clearAnimation();
      }
      isAnimating() {
        return !!this.animation;
      }
      clearAnimation() {
        delete this.animation;
      }
      destroy() {
        this.dependents?.clear(),
          this.events.destroy?.notify(),
          this.clearListeners(),
          this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect();
      }
    }
    function vt(e, t) {
      return new yt(e, t);
    }
    const bt = [...Y, T, R],
      wt = new WeakMap();
    function xt(e) {
      return (
        null !== e && "object" === typeof e && "function" === typeof e.start
      );
    }
    function kt(e) {
      return "string" === typeof e || Array.isArray(e);
    }
    const St = [
        "animate",
        "whileInView",
        "whileFocus",
        "whileHover",
        "whileTap",
        "whileDrag",
        "exit",
      ],
      Et = ["initial", ...St];
    function Tt(e) {
      return xt(e.animate) || Et.some((t) => kt(e[t]));
    }
    function Pt(e) {
      return Boolean(Tt(e) || e.variants);
    }
    const Ct = { current: null },
      At = { current: !1 },
      Nt = "undefined" !== typeof window;
    function Mt(e) {
      const t = [{}, {}];
      return (
        e?.values.forEach((e, n) => {
          (t[0][n] = e.get()), (t[1][n] = e.getVelocity());
        }),
        t
      );
    }
    function Lt(e, t, n, r) {
      if ("function" === typeof t) {
        const [a, i] = Mt(r);
        t = t(void 0 !== n ? n : e.custom, a, i);
      }
      if (
        ("string" === typeof t && (t = e.variants && e.variants[t]),
        "function" === typeof t)
      ) {
        const [a, i] = Mt(r);
        t = t(void 0 !== n ? n : e.custom, a, i);
      }
      return t;
    }
    const Dt = [
      "AnimationStart",
      "AnimationComplete",
      "Update",
      "BeforeLayoutMeasure",
      "LayoutMeasure",
      "LayoutAnimationStart",
      "LayoutAnimationComplete",
    ];
    let Rt = {};
    function zt(e) {
      Rt = e;
    }
    class jt {
      scrapeMotionValuesFromProps(e, t, n) {
        return {};
      }
      constructor(e) {
        let {
            parent: t,
            props: n,
            presenceContext: r,
            reducedMotionConfig: a,
            skipAnimations: i,
            blockInitialAnimation: o,
            visualState: s,
          } = e,
          l =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        (this.current = null),
          (this.children = new Set()),
          (this.isVariantNode = !1),
          (this.isControllingVariants = !1),
          (this.shouldReduceMotion = null),
          (this.shouldSkipAnimations = !1),
          (this.values = new Map()),
          (this.KeyframeResolver = Re),
          (this.features = {}),
          (this.valueSubscriptions = new Map()),
          (this.prevMotionValues = {}),
          (this.hasBeenMounted = !1),
          (this.events = {}),
          (this.propEventSubscriptions = {}),
          (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
          (this.render = () => {
            this.current &&
              (this.triggerBuild(),
              this.renderInstance(
                this.current,
                this.renderState,
                this.props.style,
                this.projection
              ));
          }),
          (this.renderScheduledAt = 0),
          (this.scheduleRender = () => {
            const e = pt.now();
            this.renderScheduledAt < e &&
              ((this.renderScheduledAt = e), Se.render(this.render, !1, !0));
          });
        const { latestValues: u, renderState: c } = s;
        (this.latestValues = u),
          (this.baseTarget = { ...u }),
          (this.initialValues = n.initial ? { ...u } : {}),
          (this.renderState = c),
          (this.parent = t),
          (this.props = n),
          (this.presenceContext = r),
          (this.depth = t ? t.depth + 1 : 0),
          (this.reducedMotionConfig = a),
          (this.skipAnimationsConfig = i),
          (this.options = l),
          (this.blockInitialAnimation = Boolean(o)),
          (this.isControllingVariants = Tt(n)),
          (this.isVariantNode = Pt(n)),
          this.isVariantNode && (this.variantChildren = new Set()),
          (this.manuallyAnimateOnMount = Boolean(t && t.current));
        const { willChange: d, ...f } = this.scrapeMotionValuesFromProps(
          n,
          {},
          this
        );
        for (const h in f) {
          const e = f[h];
          void 0 !== u[h] && H(e) && e.set(u[h]);
        }
      }
      mount(e) {
        if (this.hasBeenMounted)
          for (const t in this.initialValues)
            this.values.get(t)?.jump(this.initialValues[t]),
              (this.latestValues[t] = this.initialValues[t]);
        (this.current = e),
          wt.set(e, this),
          this.projection &&
            !this.projection.instance &&
            this.projection.mount(e),
          this.parent &&
            this.isVariantNode &&
            !this.isControllingVariants &&
            (this.removeFromVariantTree = this.parent.addVariantChild(this)),
          this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
          "never" === this.reducedMotionConfig
            ? (this.shouldReduceMotion = !1)
            : "always" === this.reducedMotionConfig
            ? (this.shouldReduceMotion = !0)
            : (At.current ||
                (function () {
                  if (((At.current = !0), Nt))
                    if (window.matchMedia) {
                      const e = window.matchMedia("(prefers-reduced-motion)"),
                        t = () => (Ct.current = e.matches);
                      e.addEventListener("change", t), t();
                    } else Ct.current = !1;
                })(),
              (this.shouldReduceMotion = Ct.current)),
          (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
          this.parent?.addChild(this),
          this.update(this.props, this.presenceContext),
          (this.hasBeenMounted = !0);
      }
      unmount() {
        this.projection && this.projection.unmount(),
          Ee(this.notifyUpdate),
          Ee(this.render),
          this.valueSubscriptions.forEach((e) => e()),
          this.valueSubscriptions.clear(),
          this.removeFromVariantTree && this.removeFromVariantTree(),
          this.parent?.removeChild(this);
        for (const e in this.events) this.events[e].clear();
        for (const e in this.features) {
          const t = this.features[e];
          t && (t.unmount(), (t.isMounted = !1));
        }
        this.current = null;
      }
      addChild(e) {
        this.children.add(e),
          this.enteringChildren ?? (this.enteringChildren = new Set()),
          this.enteringChildren.add(e);
      }
      removeChild(e) {
        this.children.delete(e),
          this.enteringChildren && this.enteringChildren.delete(e);
      }
      bindToMotionValue(e, t) {
        if (
          (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
          t.accelerate && ut.has(e) && this.current instanceof HTMLElement)
        ) {
          const {
              factory: n,
              keyframes: r,
              times: a,
              ease: i,
              duration: o,
            } = t.accelerate,
            s = new lt({
              element: this.current,
              name: e,
              keyframes: r,
              times: a,
              ease: i,
              duration: Be(o),
            }),
            l = n(s);
          return void this.valueSubscriptions.set(e, () => {
            l(), s.cancel();
          });
        }
        const n = a.has(e);
        n && this.onBindTransform && this.onBindTransform();
        const r = t.on("change", (t) => {
          (this.latestValues[e] = t),
            this.props.onUpdate && Se.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender();
        });
        let i;
        "undefined" !== typeof window &&
          window.MotionCheckAppearSync &&
          (i = window.MotionCheckAppearSync(this, e, t)),
          this.valueSubscriptions.set(e, () => {
            r(), i && i(), t.owner && t.stop();
          });
      }
      sortNodePosition(e) {
        return this.current &&
          this.sortInstanceNodePosition &&
          this.type === e.type
          ? this.sortInstanceNodePosition(this.current, e.current)
          : 0;
      }
      updateFeatures() {
        let e = "animation";
        for (e in Rt) {
          const t = Rt[e];
          if (!t) continue;
          const { isEnabled: n, Feature: r } = t;
          if (
            (!this.features[e] &&
              r &&
              n(this.props) &&
              (this.features[e] = new r(this)),
            this.features[e])
          ) {
            const t = this.features[e];
            t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
          }
        }
      }
      triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props);
      }
      measureViewportBox() {
        return this.current
          ? this.measureInstanceViewportBox(this.current, this.props)
          : { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
      }
      getStaticValue(e) {
        return this.latestValues[e];
      }
      setStaticValue(e, t) {
        this.latestValues[e] = t;
      }
      update(e, t) {
        (e.transformTemplate || this.props.transformTemplate) &&
          this.scheduleRender(),
          (this.prevProps = this.props),
          (this.props = e),
          (this.prevPresenceContext = this.presenceContext),
          (this.presenceContext = t);
        for (let n = 0; n < Dt.length; n++) {
          const t = Dt[n];
          this.propEventSubscriptions[t] &&
            (this.propEventSubscriptions[t](),
            delete this.propEventSubscriptions[t]);
          const r = e["on" + t];
          r && (this.propEventSubscriptions[t] = this.on(t, r));
        }
        (this.prevMotionValues = (function (e, t, n) {
          for (const r in t) {
            const a = t[r],
              i = n[r];
            if (H(a)) e.addValue(r, a);
            else if (H(i)) e.addValue(r, vt(a, { owner: e }));
            else if (i !== a)
              if (e.hasValue(r)) {
                const t = e.getValue(r);
                !0 === t.liveStyle ? t.jump(a) : t.hasAnimated || t.set(a);
              } else {
                const t = e.getStaticValue(r);
                e.addValue(r, vt(void 0 !== t ? t : a, { owner: e }));
              }
          }
          for (const r in n) void 0 === t[r] && e.removeValue(r);
          return t;
        })(
          this,
          this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
          this.prevMotionValues
        )),
          this.handleChildMotionValue && this.handleChildMotionValue();
      }
      getProps() {
        return this.props;
      }
      getVariant(e) {
        return this.props.variants ? this.props.variants[e] : void 0;
      }
      getDefaultTransition() {
        return this.props.transition;
      }
      getTransformPagePoint() {
        return this.props.transformPagePoint;
      }
      getClosestVariantNode() {
        return this.isVariantNode
          ? this
          : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
      }
      addVariantChild(e) {
        const t = this.getClosestVariantNode();
        if (t)
          return (
            t.variantChildren && t.variantChildren.add(e),
            () => t.variantChildren.delete(e)
          );
      }
      addValue(e, t) {
        const n = this.values.get(e);
        t !== n &&
          (n && this.removeValue(e),
          this.bindToMotionValue(e, t),
          this.values.set(e, t),
          (this.latestValues[e] = t.get()));
      }
      removeValue(e) {
        this.values.delete(e);
        const t = this.valueSubscriptions.get(e);
        t && (t(), this.valueSubscriptions.delete(e)),
          delete this.latestValues[e],
          this.removeValueFromRenderState(e, this.renderState);
      }
      hasValue(e) {
        return this.values.has(e);
      }
      getValue(e, t) {
        if (this.props.values && this.props.values[e])
          return this.props.values[e];
        let n = this.values.get(e);
        return (
          void 0 === n &&
            void 0 !== t &&
            ((n = vt(null === t ? void 0 : t, { owner: this })),
            this.addValue(e, n)),
          n
        );
      }
      readValue(e, t) {
        let n =
          void 0 === this.latestValues[e] && this.current
            ? this.getBaseTargetFromProps(this.props, e) ??
              this.readValueFromInstance(this.current, e, this.options)
            : this.latestValues[e];
        var r;
        return (
          void 0 !== n &&
            null !== n &&
            ("string" === typeof n && (K(n) || ze(n))
              ? (n = parseFloat(n))
              : ((r = n), !bt.find(q(r)) && R.test(t) && (n = Fe(e, t))),
            this.setBaseTarget(e, H(n) ? n.get() : n)),
          H(n) ? n.get() : n
        );
      }
      setBaseTarget(e, t) {
        this.baseTarget[e] = t;
      }
      getBaseTarget(e) {
        const { initial: t } = this.props;
        let n;
        if ("string" === typeof t || "object" === typeof t) {
          const r = Lt(this.props, t, this.presenceContext?.custom);
          r && (n = r[e]);
        }
        if (t && void 0 !== n) return n;
        const r = this.getBaseTargetFromProps(this.props, e);
        return void 0 === r || H(r)
          ? void 0 !== this.initialValues[e] && void 0 === n
            ? void 0
            : this.baseTarget[e]
          : r;
      }
      on(e, t) {
        return (
          this.events[e] || (this.events[e] = new He()), this.events[e].add(t)
        );
      }
      notify(e) {
        if (this.events[e]) {
          for (
            var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
            r < t;
            r++
          )
            n[r - 1] = arguments[r];
          this.events[e].notify(...n);
        }
      }
      scheduleRenderMicrotask() {
        ct.render(this.render);
      }
    }
    class _t extends jt {
      constructor() {
        super(...arguments), (this.KeyframeResolver = Ve);
      }
      sortInstanceNodePosition(e, t) {
        return 2 & e.compareDocumentPosition(t) ? 1 : -1;
      }
      getBaseTargetFromProps(e, t) {
        const n = e.style;
        return n ? n[t] : void 0;
      }
      removeValueFromRenderState(e, t) {
        let { vars: n, style: r } = t;
        delete n[e], delete r[e];
      }
      handleChildMotionValue() {
        this.childSubscription &&
          (this.childSubscription(), delete this.childSubscription);
        const { children: e } = this.props;
        H(e) &&
          (this.childSubscription = e.on("change", (e) => {
            this.current && (this.current.textContent = `${e}`);
          }));
      }
    }
    function Ft(e) {
      return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
    }
    const Ot = (e, t) => (t && "number" === typeof e ? t.transform(e) : e),
      Vt = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective",
      },
      Bt = r.length;
    function It(e, t, n) {
      const { style: i, vars: o, transformOrigin: s } = e;
      let l = !1,
        u = !1;
      for (const r in t) {
        const e = t[r];
        if (a.has(r)) l = !0;
        else if (G(r)) o[r] = e;
        else {
          const t = Ot(e, B[r]);
          r.startsWith("origin") ? ((u = !0), (s[r] = t)) : (i[r] = t);
        }
      }
      if (
        (t.transform ||
          (l || n
            ? (i.transform = (function (e, t, n) {
                let a = "",
                  i = !0;
                for (let o = 0; o < Bt; o++) {
                  const s = r[o],
                    l = e[s];
                  if (void 0 === l) continue;
                  let u = !0;
                  if ("number" === typeof l)
                    u = l === (s.startsWith("scale") ? 1 : 0);
                  else {
                    const e = parseFloat(l);
                    u = s.startsWith("scale") ? 1 === e : 0 === e;
                  }
                  if (!u || n) {
                    const e = Ot(l, B[s]);
                    u || ((i = !1), (a += `${Vt[s] || s}(${e}) `)),
                      n && (t[s] = e);
                  }
                }
                return (
                  (a = a.trim()),
                  n ? (a = n(t, i ? "" : a)) : i && (a = "none"),
                  a
                );
              })(t, e.transform, n))
            : i.transform && (i.transform = "none")),
        u)
      ) {
        const { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = s;
        i.transformOrigin = `${e} ${t} ${n}`;
      }
    }
    const Ut = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
      $t = { offset: "strokeDashoffset", array: "strokeDasharray" };
    const Ht = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
    function Wt(e, t, n, r, a) {
      let {
        attrX: i,
        attrY: o,
        attrScale: s,
        pathLength: l,
        pathSpacing: u = 1,
        pathOffset: c = 0,
        ...d
      } = t;
      if ((It(e, d, r), n))
        return void (e.style.viewBox && (e.attrs.viewBox = e.style.viewBox));
      (e.attrs = e.style), (e.style = {});
      const { attrs: f, style: h } = e;
      f.transform && ((h.transform = f.transform), delete f.transform),
        (h.transform || f.transformOrigin) &&
          ((h.transformOrigin = f.transformOrigin ?? "50% 50%"),
          delete f.transformOrigin),
        h.transform &&
          ((h.transformBox = a?.transformBox ?? "fill-box"),
          delete f.transformBox);
      for (const p of Ht) void 0 !== f[p] && ((h[p] = f[p]), delete f[p]);
      void 0 !== i && (f.x = i),
        void 0 !== o && (f.y = o),
        void 0 !== s && (f.scale = s),
        void 0 !== l &&
          (function (e, t) {
            let n =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : 1,
              r =
                arguments.length > 3 && void 0 !== arguments[3]
                  ? arguments[3]
                  : 0,
              a =
                !(arguments.length > 4 && void 0 !== arguments[4]) ||
                arguments[4];
            e.pathLength = 1;
            const i = a ? Ut : $t;
            (e[i.offset] = "" + -r), (e[i.array] = `${t} ${n}`);
          })(f, l, u, c, !1);
    }
    const qt = new Set([
        "baseFrequency",
        "diffuseConstant",
        "kernelMatrix",
        "kernelUnitLength",
        "keySplines",
        "keyTimes",
        "limitingConeAngle",
        "markerHeight",
        "markerWidth",
        "numOctaves",
        "targetX",
        "targetY",
        "surfaceScale",
        "specularConstant",
        "specularExponent",
        "stdDeviation",
        "tableValues",
        "viewBox",
        "gradientTransform",
        "pathLength",
        "startOffset",
        "textLength",
        "lengthAdjust",
      ]),
      Yt = (e) => "string" === typeof e && "svg" === e.toLowerCase();
    function Xt(e, t, n, r) {
      let { style: a, vars: i } = t;
      const o = e.style;
      let s;
      for (s in a) o[s] = a[s];
      for (s in (r?.applyProjectionStyles(o, n), i)) o.setProperty(s, i[s]);
    }
    function Kt(e, t) {
      return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
    }
    const Qt = {
        correct: (e, t) => {
          if (!t.target) return e;
          if ("string" === typeof e) {
            if (!w.test(e)) return e;
            e = parseFloat(e);
          }
          return `${Kt(e, t.target.x)}% ${Kt(e, t.target.y)}%`;
        },
      },
      Gt = (e, t, n) => e + (t - e) * n,
      Zt = {
        correct: (e, t) => {
          let { treeScale: n, projectionDelta: r } = t;
          const a = e,
            i = R.parse(e);
          if (i.length > 5) return a;
          const o = R.createTransformer(e),
            s = "number" !== typeof i[0] ? 1 : 0,
            l = r.x.scale * n.x,
            u = r.y.scale * n.y;
          (i[0 + s] /= l), (i[1 + s] /= u);
          const c = Gt(l, u, 0.5);
          return (
            "number" === typeof i[2 + s] && (i[2 + s] /= c),
            "number" === typeof i[3 + s] && (i[3 + s] /= c),
            o(i)
          );
        },
      };
    const Jt = {
      borderRadius: {
        ...Qt,
        applyTo: [
          "borderTopLeftRadius",
          "borderTopRightRadius",
          "borderBottomLeftRadius",
          "borderBottomRightRadius",
        ],
      },
      borderTopLeftRadius: Qt,
      borderTopRightRadius: Qt,
      borderBottomLeftRadius: Qt,
      borderBottomRightRadius: Qt,
      boxShadow: Zt,
    };
    function en(e, t) {
      let { layout: n, layoutId: r } = t;
      return (
        a.has(e) ||
        e.startsWith("origin") ||
        ((n || void 0 !== r) && (!!Jt[e] || "opacity" === e))
      );
    }
    function tn(e, t, n) {
      const r = e.style,
        a = t?.style,
        i = {};
      if (!r) return i;
      for (const o in r)
        (H(r[o]) ||
          (a && H(a[o])) ||
          en(o, e) ||
          void 0 !== n?.getValue(o)?.liveStyle) &&
          (i[o] = r[o]);
      return i;
    }
    function nn(e, t, n) {
      const a = tn(e, t, n);
      for (const i in e)
        if (H(e[i]) || H(t[i])) {
          a[
            -1 !== r.indexOf(i)
              ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
              : i
          ] = e[i];
        }
      return a;
    }
    class rn extends _t {
      constructor() {
        super(...arguments),
          (this.type = "svg"),
          (this.isSVGTag = !1),
          (this.measureInstanceViewportBox = $);
      }
      getBaseTargetFromProps(e, t) {
        return e[t];
      }
      readValueFromInstance(e, t) {
        if (a.has(t)) {
          const e = U(t);
          return (e && e.default) || 0;
        }
        return (t = qt.has(t) ? t : Ft(t)), e.getAttribute(t);
      }
      scrapeMotionValuesFromProps(e, t, n) {
        return nn(e, t, n);
      }
      build(e, t, n) {
        Wt(e, t, this.isSVGTag, n.transformTemplate, n.style);
      }
      renderInstance(e, t, n, r) {
        !(function (e, t, n, r) {
          Xt(e, t, void 0, r);
          for (const a in t.attrs)
            e.setAttribute(qt.has(a) ? a : Ft(a), t.attrs[a]);
        })(e, t, 0, r);
      }
      mount(e) {
        (this.isSVGTag = Yt(e.tagName)), super.mount(e);
      }
    }
    function an(e) {
      let { top: t, left: n, right: r, bottom: a } = e;
      return { x: { min: n, max: r }, y: { min: t, max: a } };
    }
    function on(e) {
      return void 0 === e || 1 === e;
    }
    function sn(e) {
      let { scale: t, scaleX: n, scaleY: r } = e;
      return !on(t) || !on(n) || !on(r);
    }
    function ln(e) {
      return (
        sn(e) ||
        un(e) ||
        e.z ||
        e.rotate ||
        e.rotateX ||
        e.rotateY ||
        e.skewX ||
        e.skewY
      );
    }
    function un(e) {
      return cn(e.x) || cn(e.y);
    }
    function cn(e) {
      return e && "0%" !== e;
    }
    function dn(e, t, n) {
      return n + t * (e - n);
    }
    function fn(e, t, n, r, a) {
      return void 0 !== a && (e = dn(e, a, r)), dn(e, n, r) + t;
    }
    function hn(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        r = arguments.length > 3 ? arguments[3] : void 0,
        a = arguments.length > 4 ? arguments[4] : void 0;
      (e.min = fn(e.min, t, n, r, a)), (e.max = fn(e.max, t, n, r, a));
    }
    function pn(e, t) {
      let { x: n, y: r } = t;
      hn(e.x, n.translate, n.scale, n.originPoint),
        hn(e.y, r.translate, r.scale, r.originPoint);
    }
    const mn = 0.999999999999,
      gn = 1.0000000000001;
    function yn(e, t) {
      (e.min += t), (e.max += t);
    }
    function vn(e, t, n, r) {
      let a =
        arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0.5;
      hn(e, t, n, Gt(e.min, e.max, a), r);
    }
    function bn(e, t) {
      return "string" === typeof e
        ? (parseFloat(e) / 100) * (t.max - t.min)
        : e;
    }
    function wn(e, t, n) {
      const r = n ?? e;
      vn(e.x, bn(t.x, r.x), t.scaleX, t.scale, t.originX),
        vn(e.y, bn(t.y, r.y), t.scaleY, t.scale, t.originY);
    }
    function xn(e, t) {
      return an(
        (function (e, t) {
          if (!t) return e;
          const n = t({ x: e.left, y: e.top }),
            r = t({ x: e.right, y: e.bottom });
          return { top: n.y, left: n.x, bottom: r.y, right: r.x };
        })(e.getBoundingClientRect(), t)
      );
    }
    class kn extends _t {
      constructor() {
        super(...arguments), (this.type = "html"), (this.renderInstance = Xt);
      }
      readValueFromInstance(e, t) {
        if (a.has(t))
          return this.projection?.isProjecting
            ? de(t)
            : ((e, t) => {
                const { transform: n = "none" } = getComputedStyle(e);
                return fe(n, t);
              })(e, t);
        {
          const r = ((n = e), window.getComputedStyle(n)),
            a = (G(t) ? r.getPropertyValue(t) : r[t]) || 0;
          return "string" === typeof a ? a.trim() : a;
        }
        var n;
      }
      measureInstanceViewportBox(e, t) {
        let { transformPagePoint: n } = t;
        return xn(e, n);
      }
      build(e, t, n) {
        It(e, t, n.transformTemplate);
      }
      scrapeMotionValuesFromProps(e, t, n) {
        return tn(e, t, n);
      }
    }
    const Sn = [
      "animate",
      "circle",
      "defs",
      "desc",
      "ellipse",
      "g",
      "image",
      "line",
      "filter",
      "marker",
      "mask",
      "metadata",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "rect",
      "stop",
      "switch",
      "symbol",
      "svg",
      "text",
      "tspan",
      "use",
      "view",
    ];
    function En(e) {
      return (
        "string" === typeof e &&
        !e.includes("-") &&
        !!(Sn.indexOf(e) > -1 || /[A-Z]/u.test(e))
      );
    }
    const Tn = (t, n) =>
      n.isSVG ?? En(t)
        ? new rn(n)
        : new kn(n, { allowProjection: t !== e.Fragment });
    var Pn = n(579);
    const Cn = (0, e.createContext)({}),
      An = (0, e.createContext)({ strict: !1 }),
      Nn = (0, e.createContext)({
        transformPagePoint: (e) => e,
        isStatic: !1,
        reducedMotion: "never",
      }),
      Mn = (0, e.createContext)({});
    function Ln(t) {
      const { initial: n, animate: r } = (function (e, t) {
        if (Tt(e)) {
          const { initial: t, animate: n } = e;
          return {
            initial: !1 === t || kt(t) ? t : void 0,
            animate: kt(n) ? n : void 0,
          };
        }
        return !1 !== e.inherit ? t : {};
      })(t, (0, e.useContext)(Mn));
      return (0, e.useMemo)(() => ({ initial: n, animate: r }), [Dn(n), Dn(r)]);
    }
    function Dn(e) {
      return Array.isArray(e) ? e.join(" ") : e;
    }
    const Rn = () => ({
      style: {},
      transform: {},
      transformOrigin: {},
      vars: {},
    });
    function zn(e, t, n) {
      for (const r in t) H(t[r]) || en(r, n) || (e[r] = t[r]);
    }
    function jn(t, n) {
      const r = {};
      return (
        zn(r, t.style || {}, t),
        Object.assign(
          r,
          (function (t, n) {
            let { transformTemplate: r } = t;
            return (0, e.useMemo)(() => {
              const e = {
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {},
              };
              return It(e, n, r), Object.assign({}, e.vars, e.style);
            }, [n]);
          })(t, n)
        ),
        r
      );
    }
    function _n(e, t) {
      const n = {},
        r = jn(e, t);
      return (
        e.drag &&
          !1 !== e.dragListener &&
          ((n.draggable = !1),
          (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
          (r.touchAction =
            !0 === e.drag ? "none" : "pan-" + ("x" === e.drag ? "y" : "x"))),
        void 0 === e.tabIndex &&
          (e.onTap || e.onTapStart || e.whileTap) &&
          (n.tabIndex = 0),
        (n.style = r),
        n
      );
    }
    const Fn = () => ({
      style: {},
      transform: {},
      transformOrigin: {},
      vars: {},
      attrs: {},
    });
    function On(t, n, r, a) {
      const i = (0, e.useMemo)(() => {
        const e = {
          style: {},
          transform: {},
          transformOrigin: {},
          vars: {},
          attrs: {},
        };
        return (
          Wt(e, n, Yt(a), t.transformTemplate, t.style),
          { ...e.attrs, style: { ...e.style } }
        );
      }, [n]);
      if (t.style) {
        const e = {};
        zn(e, t.style, t), (i.style = { ...e, ...i.style });
      }
      return i;
    }
    const Vn = new Set([
      "animate",
      "exit",
      "variants",
      "initial",
      "style",
      "values",
      "variants",
      "transition",
      "transformTemplate",
      "custom",
      "inherit",
      "onBeforeLayoutMeasure",
      "onAnimationStart",
      "onAnimationComplete",
      "onUpdate",
      "onDragStart",
      "onDrag",
      "onDragEnd",
      "onMeasureDragConstraints",
      "onDirectionLock",
      "onDragTransitionEnd",
      "_dragX",
      "_dragY",
      "onHoverStart",
      "onHoverEnd",
      "onViewportEnter",
      "onViewportLeave",
      "globalTapTarget",
      "propagate",
      "ignoreStrict",
      "viewport",
    ]);
    function Bn(e) {
      return (
        e.startsWith("while") ||
        (e.startsWith("drag") && "draggable" !== e) ||
        e.startsWith("layout") ||
        e.startsWith("onTap") ||
        e.startsWith("onPan") ||
        e.startsWith("onLayout") ||
        Vn.has(e)
      );
    }
    let In = (e) => !Bn(e);
    try {
      "function" === typeof (Un = require("@emotion/is-prop-valid").default) &&
        (In = (e) => (e.startsWith("on") ? !Bn(e) : Un(e)));
    } catch {}
    var Un;
    function $n(t, n, r, a, i) {
      let { latestValues: o } = a,
        s = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const l = (
          (arguments.length > 6 ? arguments[6] : void 0) ?? En(t) ? On : _n
        )(n, o, i, t),
        u = (function (e, t, n) {
          const r = {};
          for (const a in e)
            ("values" === a && "object" === typeof e.values) ||
              H(e[a]) ||
              ((In(a) ||
                (!0 === n && Bn(a)) ||
                (!t && !Bn(a)) ||
                (e.draggable && a.startsWith("onDrag"))) &&
                (r[a] = e[a]));
          return r;
        })(n, "string" === typeof t, s),
        c = t !== e.Fragment ? { ...u, ...l, ref: r } : {},
        { children: d } = n,
        f = (0, e.useMemo)(() => (H(d) ? d.get() : d), [d]);
      return (0, e.createElement)(t, { ...c, children: f });
    }
    function Hn(e) {
      return H(e) ? e.get() : e;
    }
    const Wn = (0, e.createContext)(null);
    function qn(t) {
      const n = (0, e.useRef)(null);
      return null === n.current && (n.current = t()), n.current;
    }
    function Yn(e, t, n, r) {
      const a = {},
        i = r(e, {});
      for (const f in i) a[f] = Hn(i[f]);
      let { initial: o, animate: s } = e;
      const l = Tt(e),
        u = Pt(e);
      t &&
        u &&
        !l &&
        !1 !== e.inherit &&
        (void 0 === o && (o = t.initial), void 0 === s && (s = t.animate));
      let c = !!n && !1 === n.initial;
      c = c || !1 === o;
      const d = c ? s : o;
      if (d && "boolean" !== typeof d && !xt(d)) {
        const t = Array.isArray(d) ? d : [d];
        for (let n = 0; n < t.length; n++) {
          const r = Lt(e, t[n]);
          if (r) {
            const { transitionEnd: e, transition: t, ...n } = r;
            for (const r in n) {
              let e = n[r];
              if (Array.isArray(e)) {
                e = e[c ? e.length - 1 : 0];
              }
              null !== e && (a[r] = e);
            }
            for (const r in e) a[r] = e[r];
          }
        }
      }
      return a;
    }
    const Xn = (t) => (n, r) => {
        const a = (0, e.useContext)(Mn),
          i = (0, e.useContext)(Wn),
          o = () =>
            (function (e, t, n, r) {
              let { scrapeMotionValuesFromProps: a, createRenderState: i } = e;
              return { latestValues: Yn(t, n, r, a), renderState: i() };
            })(t, n, a, i);
        return r ? o() : qn(o);
      },
      Kn = Xn({ scrapeMotionValuesFromProps: tn, createRenderState: Rn }),
      Qn = Xn({ scrapeMotionValuesFromProps: nn, createRenderState: Fn }),
      Gn = {
        animation: [
          "animate",
          "variants",
          "whileHover",
          "whileTap",
          "exit",
          "whileInView",
          "whileFocus",
          "whileDrag",
        ],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"],
      };
    let Zn = !1;
    function Jn() {
      return (
        (function () {
          if (Zn) return;
          const e = {};
          for (const t in Gn)
            e[t] = { isEnabled: (e) => Gn[t].some((t) => !!e[t]) };
          zt(e), (Zn = !0);
        })(),
        Rt
      );
    }
    const er = Symbol.for("motionComponentSymbol");
    function tr(t, n, r) {
      const a = (0, e.useRef)(r);
      (0, e.useInsertionEffect)(() => {
        a.current = r;
      });
      const i = (0, e.useRef)(null);
      return (0, e.useCallback)(
        (e) => {
          e && t.onMount?.(e);
          const r = a.current;
          if ("function" === typeof r)
            if (e) {
              const t = r(e);
              "function" === typeof t && (i.current = t);
            } else i.current ? (i.current(), (i.current = null)) : r(e);
          else r && (r.current = e);
          n && (e ? n.mount(e) : n.unmount());
        },
        [n]
      );
    }
    const nr = "data-" + Ft("framerAppearId"),
      rr = (0, e.createContext)({});
    function ar(e) {
      return (
        e &&
        "object" === typeof e &&
        Object.prototype.hasOwnProperty.call(e, "current")
      );
    }
    const ir = "undefined" !== typeof window ? e.useLayoutEffect : e.useEffect;
    function or(t, n, r, a, i, o) {
      const { visualElement: s } = (0, e.useContext)(Mn),
        l = (0, e.useContext)(An),
        u = (0, e.useContext)(Wn),
        c = (0, e.useContext)(Nn),
        d = c.reducedMotion,
        f = c.skipAnimations,
        h = (0, e.useRef)(null),
        p = (0, e.useRef)(!1);
      (a = a || l.renderer),
        !h.current &&
          a &&
          ((h.current = a(t, {
            visualState: n,
            parent: s,
            props: r,
            presenceContext: u,
            blockInitialAnimation: !!u && !1 === u.initial,
            reducedMotionConfig: d,
            skipAnimations: f,
            isSVG: o,
          })),
          p.current && h.current && (h.current.manuallyAnimateOnMount = !0));
      const m = h.current,
        g = (0, e.useContext)(rr);
      !m ||
        m.projection ||
        !i ||
        ("html" !== m.type && "svg" !== m.type) ||
        (function (e, t, n, r) {
          const {
            layoutId: a,
            layout: i,
            drag: o,
            dragConstraints: s,
            layoutScroll: l,
            layoutRoot: u,
            layoutAnchor: c,
            layoutCrossfade: d,
          } = t;
          (e.projection = new n(
            e.latestValues,
            t["data-framer-portal-id"] ? void 0 : sr(e.parent)
          )),
            e.projection.setOptions({
              layoutId: a,
              layout: i,
              alwaysMeasureLayout: Boolean(o) || (s && ar(s)),
              visualElement: e,
              animationType: "string" === typeof i ? i : "both",
              initialPromotionConfig: r,
              crossfade: d,
              layoutScroll: l,
              layoutRoot: u,
              layoutAnchor: c,
            });
        })(h.current, r, i, g);
      const y = (0, e.useRef)(!1);
      (0, e.useInsertionEffect)(() => {
        m && y.current && m.update(r, u);
      });
      const v = r[nr],
        b = (0, e.useRef)(
          Boolean(v) &&
            "undefined" !== typeof window &&
            !window.MotionHandoffIsComplete?.(v) &&
            window.MotionHasOptimisedAnimation?.(v)
        );
      return (
        ir(() => {
          (p.current = !0),
            m &&
              ((y.current = !0),
              (window.MotionIsMounted = !0),
              m.updateFeatures(),
              m.scheduleRenderMicrotask(),
              b.current &&
                m.animationState &&
                m.animationState.animateChanges());
        }),
        (0, e.useEffect)(() => {
          m &&
            (!b.current &&
              m.animationState &&
              m.animationState.animateChanges(),
            b.current &&
              (queueMicrotask(() => {
                window.MotionHandoffMarkAsComplete?.(v);
              }),
              (b.current = !1)),
            (m.enteringChildren = void 0));
        }),
        m
      );
    }
    function sr(e) {
      if (e)
        return !1 !== e.options.allowProjection ? e.projection : sr(e.parent);
    }
    function lr(t) {
      let { forwardMotionProps: n = !1, type: r } =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = arguments.length > 2 ? arguments[2] : void 0,
        i = arguments.length > 3 ? arguments[3] : void 0;
      a &&
        (function (e) {
          const t = Jn();
          for (const n in e) t[n] = { ...t[n], ...e[n] };
          zt(t);
        })(a);
      const o = r ? "svg" === r : En(t),
        s = o ? Qn : Kn;
      function l(r, a) {
        let l;
        const u = { ...(0, e.useContext)(Nn), ...r, layoutId: ur(r) },
          { isStatic: c } = u,
          d = Ln(r),
          f = s(r, c);
        if (!c && "undefined" !== typeof window) {
          !(function () {
            (0, e.useContext)(An).strict;
            0;
          })();
          const n = (function (e) {
            const t = Jn(),
              { drag: n, layout: r } = t;
            if (!n && !r) return {};
            const a = { ...n, ...r };
            return {
              MeasureLayout:
                n?.isEnabled(e) || r?.isEnabled(e) ? a.MeasureLayout : void 0,
              ProjectionNode: a.ProjectionNode,
            };
          })(u);
          (l = n.MeasureLayout),
            (d.visualElement = or(t, f, u, i, n.ProjectionNode, o));
        }
        return (0, Pn.jsxs)(Mn.Provider, {
          value: d,
          children: [
            l && d.visualElement
              ? (0, Pn.jsx)(l, { visualElement: d.visualElement, ...u })
              : null,
            $n(t, r, tr(f, d.visualElement, a), f, c, n, o),
          ],
        });
      }
      l.displayName = `motion.${
        "string" === typeof t ? t : `create(${t.displayName ?? t.name ?? ""})`
      }`;
      const u = (0, e.forwardRef)(l);
      return (u[er] = t), u;
    }
    function ur(t) {
      let { layoutId: n } = t;
      const r = (0, e.useContext)(Cn).id;
      return r && void 0 !== n ? r + "-" + n : n;
    }
    function cr(e, t) {
      if ("undefined" === typeof Proxy) return lr;
      const n = new Map(),
        r = (n, r) => lr(n, r, e, t);
      return new Proxy((e, t) => r(e, t), {
        get: (a, i) =>
          "create" === i
            ? r
            : (n.has(i) || n.set(i, lr(i, void 0, e, t)), n.get(i)),
      });
    }
    class dr {
      constructor(e) {
        (this.isMounted = !1), (this.node = e);
      }
      update() {}
    }
    function fr(e, t, n) {
      const r = e.getProps();
      return Lt(r, t, void 0 !== n ? n : r.custom, e);
    }
    function hr(e, t) {
      if (e?.inherit && t) {
        const { inherit: n, ...r } = e;
        return { ...t, ...r };
      }
      return e;
    }
    function pr(e, t) {
      const n = e?.[t] ?? e?.default ?? e;
      return n !== e ? hr(n, e) : n;
    }
    const mr = (e) => Array.isArray(e);
    function gr(e, t, n) {
      e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, vt(n));
    }
    function yr(e) {
      return mr(e) ? e[e.length - 1] || 0 : e;
    }
    function vr(e, t) {
      const n = e.getValue("willChange");
      if (((r = n), Boolean(H(r) && r.add))) return n.add(t);
      if (!n && be.WillChange) {
        const n = new be.WillChange("auto");
        e.addValue("willChange", n), n.add(t);
      }
      var r;
    }
    function br(e) {
      return e.props[nr];
    }
    const wr = (e, t) => (n) => t(e(n)),
      xr = function () {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
          t[n] = arguments[n];
        return t.reduce(wr);
      };
    function kr(e, t, n) {
      return (
        n < 0 && (n += 1),
        n > 1 && (n -= 1),
        n < 1 / 6
          ? e + 6 * (t - e) * n
          : n < 0.5
          ? t
          : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
      );
    }
    function Sr(e, t) {
      return (n) => (n > 0 ? t : e);
    }
    const Er = (e, t, n) => {
        const r = e * e,
          a = n * (t * t - r) + r;
        return a < 0 ? 0 : Math.sqrt(a);
      },
      Tr = [g, m, E];
    function Pr(e) {
      const t = ((n = e), Tr.find((e) => e.test(n)));
      var n;
      if ((Boolean(t), !Boolean(t))) return !1;
      let r = t.parse(e);
      return (
        t === E &&
          (r = (function (e) {
            let { hue: t, saturation: n, lightness: r, alpha: a } = e;
            (t /= 360), (n /= 100), (r /= 100);
            let i = 0,
              o = 0,
              s = 0;
            if (n) {
              const e = r < 0.5 ? r * (1 + n) : r + n - r * n,
                a = 2 * r - e;
              (i = kr(a, e, t + 1 / 3)),
                (o = kr(a, e, t)),
                (s = kr(a, e, t - 1 / 3));
            } else i = o = s = r;
            return {
              red: Math.round(255 * i),
              green: Math.round(255 * o),
              blue: Math.round(255 * s),
              alpha: a,
            };
          })(r)),
        r
      );
    }
    const Cr = (e, t) => {
        const n = Pr(e),
          r = Pr(t);
        if (!n || !r) return Sr(e, t);
        const a = { ...n };
        return (e) => (
          (a.red = Er(n.red, r.red, e)),
          (a.green = Er(n.green, r.green, e)),
          (a.blue = Er(n.blue, r.blue, e)),
          (a.alpha = Gt(n.alpha, r.alpha, e)),
          m.transform(a)
        );
      },
      Ar = new Set(["none", "hidden"]);
    function Nr(e, t) {
      return (n) => Gt(e, t, n);
    }
    function Mr(e) {
      return "number" === typeof e
        ? Nr
        : "string" === typeof e
        ? J(e)
          ? Sr
          : T.test(e)
          ? Cr
          : Rr
        : Array.isArray(e)
        ? Lr
        : "object" === typeof e
        ? T.test(e)
          ? Cr
          : Dr
        : Sr;
    }
    function Lr(e, t) {
      const n = [...e],
        r = n.length,
        a = e.map((e, n) => Mr(e)(e, t[n]));
      return (e) => {
        for (let t = 0; t < r; t++) n[t] = a[t](e);
        return n;
      };
    }
    function Dr(e, t) {
      const n = { ...e, ...t },
        r = {};
      for (const a in n)
        void 0 !== e[a] && void 0 !== t[a] && (r[a] = Mr(e[a])(e[a], t[a]));
      return (e) => {
        for (const t in r) n[t] = r[t](e);
        return n;
      };
    }
    const Rr = (e, t) => {
      const n = R.createTransformer(t),
        r = M(e),
        a = M(t);
      return r.indexes.var.length === a.indexes.var.length &&
        r.indexes.color.length === a.indexes.color.length &&
        r.indexes.number.length >= a.indexes.number.length
        ? (Ar.has(e) && !a.values.length) || (Ar.has(t) && !r.values.length)
          ? (function (e, t) {
              return Ar.has(e)
                ? (n) => (n <= 0 ? e : t)
                : (n) => (n >= 1 ? t : e);
            })(e, t)
          : xr(
              Lr(
                (function (e, t) {
                  const n = [],
                    r = { color: 0, var: 0, number: 0 };
                  for (let a = 0; a < t.values.length; a++) {
                    const i = t.types[a],
                      o = e.indexes[i][r[i]],
                      s = e.values[o] ?? 0;
                    (n[a] = s), r[i]++;
                  }
                  return n;
                })(r, a),
                a.values
              ),
              n
            )
        : Sr(e, t);
    };
    function zr(e, t, n) {
      if (
        "number" === typeof e &&
        "number" === typeof t &&
        "number" === typeof n
      )
        return Gt(e, t, n);
      return Mr(e)(e, t);
    }
    const jr = (e) => {
        const t = (t) => {
          let { timestamp: n } = t;
          return e(n);
        };
        return {
          start: function () {
            let e =
              !(arguments.length > 0 && void 0 !== arguments[0]) ||
              arguments[0];
            return Se.update(t, e);
          },
          stop: () => Ee(t),
          now: () => (Te.isProcessing ? Te.timestamp : pt.now()),
        };
      },
      _r = 2e4;
    function Fr(e) {
      let t = 0;
      let n = e.next(t);
      for (; !n.done && t < _r; ) (t += 50), (n = e.next(t));
      return t >= _r ? 1 / 0 : t;
    }
    const Or = {
      stiffness: 100,
      damping: 10,
      mass: 1,
      velocity: 0,
      duration: 800,
      bounce: 0.3,
      visualDuration: 0.3,
      restSpeed: { granular: 0.01, default: 2 },
      restDelta: { granular: 0.005, default: 0.5 },
      minDuration: 0.01,
      maxDuration: 10,
      minDamping: 0.05,
      maxDamping: 1,
    };
    function Vr(e, t) {
      return e * Math.sqrt(1 - t * t);
    }
    const Br = 0.001;
    const Ir = ["duration", "bounce"],
      Ur = ["stiffness", "damping", "mass"];
    function $r(e, t) {
      return t.some((t) => void 0 !== e[t]);
    }
    function Hr(e) {
      let t = {
        velocity: Or.velocity,
        stiffness: Or.stiffness,
        damping: Or.damping,
        mass: Or.mass,
        isResolvedFromDuration: !1,
        ...e,
      };
      if (!$r(e, Ur) && $r(e, Ir))
        if (((t.velocity = 0), e.visualDuration)) {
          const n = e.visualDuration,
            r = (2 * Math.PI) / (1.2 * n),
            a = r * r,
            o = 2 * i(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(a);
          t = { ...t, mass: Or.mass, stiffness: a, damping: o };
        } else {
          const n = (function (e) {
            let t,
              n,
              {
                duration: r = Or.duration,
                bounce: a = Or.bounce,
                velocity: o = Or.velocity,
                mass: s = Or.mass,
              } = e;
            Be(Or.maxDuration);
            let l = 1 - a;
            (l = i(Or.minDamping, Or.maxDamping, l)),
              (r = i(Or.minDuration, Or.maxDuration, Ie(r))),
              l < 1
                ? ((t = (e) => {
                    const t = e * l,
                      n = t * r,
                      a = t - o,
                      i = Vr(e, l),
                      s = Math.exp(-n);
                    return Br - (a / i) * s;
                  }),
                  (n = (e) => {
                    const n = e * l * r,
                      a = n * o + o,
                      i = Math.pow(l, 2) * Math.pow(e, 2) * r,
                      s = Math.exp(-n),
                      u = Vr(Math.pow(e, 2), l);
                    return ((-t(e) + Br > 0 ? -1 : 1) * ((a - i) * s)) / u;
                  }))
                : ((t = (e) => Math.exp(-e * r) * ((e - o) * r + 1) - 0.001),
                  (n = (e) => Math.exp(-e * r) * (r * r * (o - e))));
            const u = (function (e, t, n) {
              let r = n;
              for (let a = 1; a < 12; a++) r -= e(r) / t(r);
              return r;
            })(t, n, 5 / r);
            if (((r = Be(r)), isNaN(u)))
              return {
                stiffness: Or.stiffness,
                damping: Or.damping,
                duration: r,
              };
            {
              const e = Math.pow(u, 2) * s;
              return {
                stiffness: e,
                damping: 2 * l * Math.sqrt(s * e),
                duration: r,
              };
            }
          })({ ...e, velocity: 0 });
          (t = { ...t, ...n, mass: Or.mass }), (t.isResolvedFromDuration = !0);
        }
      return t;
    }
    function Wr() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : Or.visualDuration,
        t =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : Or.bounce;
      const n =
        "object" !== typeof e
          ? { visualDuration: e, keyframes: [0, 1], bounce: t }
          : e;
      let { restSpeed: r, restDelta: a } = n;
      const i = n.keyframes[0],
        o = n.keyframes[n.keyframes.length - 1],
        s = { done: !1, value: i },
        {
          stiffness: l,
          damping: u,
          mass: c,
          duration: d,
          velocity: f,
          isResolvedFromDuration: h,
        } = Hr({ ...n, velocity: -Ie(n.velocity || 0) }),
        p = f || 0,
        m = u / (2 * Math.sqrt(l * c)),
        g = o - i,
        y = Ie(Math.sqrt(l / c)),
        v = Math.abs(g) < 5;
      let b, w, x, k, S, E;
      if (
        (r || (r = v ? Or.restSpeed.granular : Or.restSpeed.default),
        a || (a = v ? Or.restDelta.granular : Or.restDelta.default),
        m < 1)
      )
        (x = Vr(y, m)),
          (k = (p + m * y * g) / x),
          (b = (e) => {
            const t = Math.exp(-m * y * e);
            return o - t * (k * Math.sin(x * e) + g * Math.cos(x * e));
          }),
          (S = m * y * k + g * x),
          (E = m * y * g - k * x),
          (w = (e) =>
            Math.exp(-m * y * e) * (S * Math.sin(x * e) + E * Math.cos(x * e)));
      else if (1 === m) {
        b = (e) => o - Math.exp(-y * e) * (g + (p + y * g) * e);
        const e = p + y * g;
        w = (t) => Math.exp(-y * t) * (y * e * t - p);
      } else {
        const e = y * Math.sqrt(m * m - 1);
        b = (t) => {
          const n = Math.exp(-m * y * t),
            r = Math.min(e * t, 300);
          return (
            o -
            (n * ((p + m * y * g) * Math.sinh(r) + e * g * Math.cosh(r))) / e
          );
        };
        const t = (p + m * y * g) / e,
          n = m * y * t - g * e,
          r = m * y * g - t * e;
        w = (t) => {
          const a = Math.exp(-m * y * t),
            i = Math.min(e * t, 300);
          return a * (n * Math.sinh(i) + r * Math.cosh(i));
        };
      }
      const T = {
        calculatedDuration: (h && d) || null,
        velocity: (e) => Be(w(e)),
        next: (e) => {
          if (!h && m < 1) {
            const t = Math.exp(-m * y * e),
              n = Math.sin(x * e),
              i = Math.cos(x * e),
              l = o - t * (k * n + g * i),
              u = Be(t * (S * n + E * i));
            return (
              (s.done = Math.abs(u) <= r && Math.abs(o - l) <= a),
              (s.value = s.done ? o : l),
              s
            );
          }
          const t = b(e);
          if (h) s.done = e >= d;
          else {
            const n = Be(w(e));
            s.done = Math.abs(n) <= r && Math.abs(o - t) <= a;
          }
          return (s.value = s.done ? o : t), s;
        },
        toString: () => {
          const e = Math.min(Fr(T), _r),
            t = nt((t) => T.next(e * t).value, e, 30);
          return e + "ms " + t;
        },
        toTransition: () => {},
      };
      return T;
    }
    Wr.applyToOptions = (e) => {
      const t = (function (e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100;
        const n = (arguments.length > 2 ? arguments[2] : void 0)({
            ...e,
            keyframes: [0, t],
          }),
          r = Math.min(Fr(n), _r);
        return {
          type: "keyframes",
          ease: (e) => n.next(r * e).value / t,
          duration: Ie(r),
        };
      })(e, 100, Wr);
      return (
        (e.ease = t.ease),
        (e.duration = Be(t.duration)),
        (e.type = "keyframes"),
        e
      );
    };
    function qr(e, t, n) {
      const r = Math.max(t - 5, 0);
      return mt(n - e(r), t - r);
    }
    function Yr(e) {
      let {
        keyframes: t,
        velocity: n = 0,
        power: r = 0.8,
        timeConstant: a = 325,
        bounceDamping: i = 10,
        bounceStiffness: o = 500,
        modifyTarget: s,
        min: l,
        max: u,
        restDelta: c = 0.5,
        restSpeed: d,
      } = e;
      const f = t[0],
        h = { done: !1, value: f },
        p = (e) =>
          void 0 === l
            ? u
            : void 0 === u || Math.abs(l - e) < Math.abs(u - e)
            ? l
            : u;
      let m = r * n;
      const g = f + m,
        y = void 0 === s ? g : s(g);
      y !== g && (m = y - f);
      const v = (e) => -m * Math.exp(-e / a),
        b = (e) => y + v(e),
        w = (e) => {
          const t = v(e),
            n = b(e);
          (h.done = Math.abs(t) <= c), (h.value = h.done ? y : n);
        };
      let x, k;
      const S = (e) => {
        var t;
        ((t = h.value), (void 0 !== l && t < l) || (void 0 !== u && t > u)) &&
          ((x = e),
          (k = Wr({
            keyframes: [h.value, p(h.value)],
            velocity: qr(b, e, h.value),
            damping: i,
            stiffness: o,
            restDelta: c,
            restSpeed: d,
          })));
      };
      return (
        S(0),
        {
          calculatedDuration: null,
          next: (e) => {
            let t = !1;
            return (
              k || void 0 !== x || ((t = !0), w(e), S(e)),
              void 0 !== x && e >= x ? k.next(e - x) : (!t && w(e), h)
            );
          },
        }
      );
    }
    const Xr = (e, t, n) =>
      (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e;
    function Kr(e, t, n, r) {
      if (e === t && n === r) return ve;
      const a = (t) =>
        (function (e, t, n, r, a) {
          let i,
            o,
            s = 0;
          do {
            (o = t + (n - t) / 2),
              (i = Xr(o, r, a) - e),
              i > 0 ? (n = o) : (t = o);
          } while (Math.abs(i) > 1e-7 && ++s < 12);
          return o;
        })(t, 0, 1, e, n);
      return (e) => (0 === e || 1 === e ? e : Xr(a(e), t, r));
    }
    const Qr = Kr(0.42, 0, 1, 1),
      Gr = Kr(0, 0, 0.58, 1),
      Zr = Kr(0.42, 0, 0.58, 1),
      Jr = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
      ea = (e) => (t) => 1 - e(1 - t),
      ta = Kr(0.33, 1.53, 0.69, 0.99),
      na = ea(ta),
      ra = Jr(na),
      aa = (e) =>
        e >= 1
          ? 1
          : (e *= 2) < 1
          ? 0.5 * na(e)
          : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
      ia = (e) => 1 - Math.sin(Math.acos(e)),
      oa = ea(ia),
      sa = Jr(ia),
      la = {
        linear: ve,
        easeIn: Qr,
        easeInOut: Zr,
        easeOut: Gr,
        circIn: ia,
        circInOut: sa,
        circOut: oa,
        backIn: na,
        backInOut: ra,
        backOut: ta,
        anticipate: aa,
      },
      ua = (e) => {
        if (et(e)) {
          e.length;
          const [t, n, r, a] = e;
          return Kr(t, n, r, a);
        }
        return "string" === typeof e ? la[e] : e;
      },
      ca = (e, t, n) => {
        const r = t - e;
        return 0 === r ? 1 : (n - e) / r;
      };
    function da(e, t) {
      let {
        clamp: n = !0,
        ease: r,
        mixer: a,
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const o = e.length;
      if ((t.length, 1 === o)) return () => t[0];
      if (2 === o && t[0] === t[1]) return () => t[1];
      const s = e[0] === e[1];
      e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
      const l = (function (e, t, n) {
          const r = [],
            a = n || be.mix || zr,
            i = e.length - 1;
          for (let o = 0; o < i; o++) {
            let n = a(e[o], e[o + 1]);
            if (t) {
              const e = Array.isArray(t) ? t[o] || ve : t;
              n = xr(e, n);
            }
            r.push(n);
          }
          return r;
        })(t, r, a),
        u = l.length,
        c = (n) => {
          if (s && n < e[0]) return t[0];
          let r = 0;
          if (u > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
          const a = ca(e[r], e[r + 1], n);
          return l[r](a);
        };
      return n ? (t) => c(i(e[0], e[o - 1], t)) : c;
    }
    function fa(e) {
      const t = [0];
      return (
        (function (e, t) {
          const n = e[e.length - 1];
          for (let r = 1; r <= t; r++) {
            const a = ca(0, t, r);
            e.push(Gt(n, 1, a));
          }
        })(t, e.length - 1),
        t
      );
    }
    function ha(e) {
      let {
        duration: t = 300,
        keyframes: n,
        times: r,
        ease: a = "easeInOut",
      } = e;
      const i = ((e) => Array.isArray(e) && "number" !== typeof e[0])(a)
          ? a.map(ua)
          : ua(a),
        o = { done: !1, value: n[0] },
        s = (function (e, t) {
          return e.map((e) => e * t);
        })(r && r.length === n.length ? r : fa(n), t),
        l = da(s, n, {
          ease: Array.isArray(i)
            ? i
            : ((u = n), (c = i), u.map(() => c || Zr).splice(0, u.length - 1)),
        });
      var u, c;
      return {
        calculatedDuration: t,
        next: (e) => ((o.value = l(e)), (o.done = e >= t), o),
      };
    }
    const pa = { decay: Yr, inertia: Yr, tween: ha, keyframes: ha, spring: Wr };
    function ma(e) {
      "string" === typeof e.type && (e.type = pa[e.type]);
    }
    const ga = (e) => e / 100;
    class ya extends Ze {
      constructor(e) {
        super(),
          (this.state = "idle"),
          (this.startTime = null),
          (this.isStopped = !1),
          (this.currentTime = 0),
          (this.holdTime = null),
          (this.playbackSpeed = 1),
          (this.delayState = { done: !1, value: void 0 }),
          (this.stop = () => {
            const { motionValue: e } = this.options;
            e && e.updatedAt !== pt.now() && this.tick(pt.now()),
              (this.isStopped = !0),
              "idle" !== this.state &&
                (this.teardown(), this.options.onStop?.());
          }),
          Je.mainThread++,
          (this.options = e),
          this.initAnimation(),
          this.play(),
          !1 === e.autoplay && this.pause();
      }
      initAnimation() {
        const { options: e } = this;
        ma(e);
        const {
          type: t = ha,
          repeat: n = 0,
          repeatDelay: r = 0,
          repeatType: a,
          velocity: i = 0,
        } = e;
        let { keyframes: o } = e;
        const s = t || ha;
        s !== ha &&
          "number" !== typeof o[0] &&
          ((this.mixKeyframes = xr(ga, zr(o[0], o[1]))), (o = [0, 100]));
        const l = s({ ...e, keyframes: o });
        "mirror" === a &&
          (this.mirroredGenerator = s({
            ...e,
            keyframes: [...o].reverse(),
            velocity: -i,
          })),
          null === l.calculatedDuration && (l.calculatedDuration = Fr(l));
        const { calculatedDuration: u } = l;
        (this.calculatedDuration = u),
          (this.resolvedDuration = u + r),
          (this.totalDuration = this.resolvedDuration * (n + 1) - r),
          (this.generator = l);
      }
      updateTime(e) {
        const t = Math.round(e - this.startTime) * this.playbackSpeed;
        null !== this.holdTime
          ? (this.currentTime = this.holdTime)
          : (this.currentTime = t);
      }
      tick(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const {
          generator: n,
          totalDuration: r,
          mixKeyframes: a,
          mirroredGenerator: o,
          resolvedDuration: s,
          calculatedDuration: l,
        } = this;
        if (null === this.startTime) return n.next(0);
        const {
          delay: u = 0,
          keyframes: c,
          repeat: d,
          repeatType: f,
          repeatDelay: h,
          type: p,
          onUpdate: m,
          finalKeyframe: g,
        } = this.options;
        this.speed > 0
          ? (this.startTime = Math.min(this.startTime, e))
          : this.speed < 0 &&
            (this.startTime = Math.min(e - r / this.speed, this.startTime)),
          t ? (this.currentTime = e) : this.updateTime(e);
        const y = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
          v = this.playbackSpeed >= 0 ? y < 0 : y > r;
        (this.currentTime = Math.max(y, 0)),
          "finished" === this.state &&
            null === this.holdTime &&
            (this.currentTime = r);
        let b,
          w = this.currentTime,
          x = n;
        if (d) {
          const e = Math.min(this.currentTime, r) / s;
          let t = Math.floor(e),
            n = e % 1;
          !n && e >= 1 && (n = 1), 1 === n && t--, (t = Math.min(t, d + 1));
          Boolean(t % 2) &&
            ("reverse" === f
              ? ((n = 1 - n), h && (n -= h / s))
              : "mirror" === f && (x = o)),
            (w = i(0, 1, n) * s);
        }
        v
          ? ((this.delayState.value = c[0]), (b = this.delayState))
          : (b = x.next(w)),
          a && !v && (b.value = a(b.value));
        let { done: k } = b;
        v ||
          null === l ||
          (k =
            this.playbackSpeed >= 0
              ? this.currentTime >= r
              : this.currentTime <= 0);
        const S =
          null === this.holdTime &&
          ("finished" === this.state || ("running" === this.state && k));
        return (
          S && p !== Yr && (b.value = Ge(c, this.options, g, this.speed)),
          m && m(b.value),
          S && this.finish(),
          b
        );
      }
      then(e, t) {
        return this.finished.then(e, t);
      }
      get duration() {
        return Ie(this.calculatedDuration);
      }
      get iterationDuration() {
        const { delay: e = 0 } = this.options || {};
        return this.duration + Ie(e);
      }
      get time() {
        return Ie(this.currentTime);
      }
      set time(e) {
        (e = Be(e)),
          (this.currentTime = e),
          null === this.startTime ||
          null !== this.holdTime ||
          0 === this.playbackSpeed
            ? (this.holdTime = e)
            : this.driver &&
              (this.startTime = this.driver.now() - e / this.playbackSpeed),
          this.driver
            ? this.driver.start(!1)
            : ((this.startTime = 0),
              (this.state = "paused"),
              (this.holdTime = e),
              this.tick(e));
      }
      getGeneratorVelocity() {
        const e = this.currentTime;
        if (e <= 0) return this.options.velocity || 0;
        if (this.generator.velocity) return this.generator.velocity(e);
        return qr(
          (e) => this.generator.next(e).value,
          e,
          this.generator.next(e).value
        );
      }
      get speed() {
        return this.playbackSpeed;
      }
      set speed(e) {
        const t = this.playbackSpeed !== e;
        t && this.driver && this.updateTime(pt.now()),
          (this.playbackSpeed = e),
          t && this.driver && (this.time = Ie(this.currentTime));
      }
      play() {
        if (this.isStopped) return;
        const { driver: e = jr, startTime: t } = this.options;
        this.driver || (this.driver = e((e) => this.tick(e))),
          this.options.onPlay?.();
        const n = this.driver.now();
        "finished" === this.state
          ? (this.updateFinished(), (this.startTime = n))
          : null !== this.holdTime
          ? (this.startTime = n - this.holdTime)
          : this.startTime || (this.startTime = t ?? n),
          "finished" === this.state &&
            this.speed < 0 &&
            (this.startTime += this.calculatedDuration),
          (this.holdTime = null),
          (this.state = "running"),
          this.driver.start();
      }
      pause() {
        (this.state = "paused"),
          this.updateTime(pt.now()),
          (this.holdTime = this.currentTime);
      }
      complete() {
        "running" !== this.state && this.play(),
          (this.state = "finished"),
          (this.holdTime = null);
      }
      finish() {
        this.notifyFinished(),
          this.teardown(),
          (this.state = "finished"),
          this.options.onComplete?.();
      }
      cancel() {
        (this.holdTime = null),
          (this.startTime = 0),
          this.tick(0),
          this.teardown(),
          this.options.onCancel?.();
      }
      teardown() {
        (this.state = "idle"),
          this.stopDriver(),
          (this.startTime = this.holdTime = null),
          Je.mainThread--;
      }
      stopDriver() {
        this.driver && (this.driver.stop(), (this.driver = void 0));
      }
      sample(e) {
        return (this.startTime = 0), this.tick(e, !0);
      }
      attachTimeline(e) {
        return (
          this.options.allowFlatten &&
            ((this.options.type = "keyframes"),
            (this.options.ease = "linear"),
            this.initAnimation()),
          this.driver?.stop(),
          e.observe(this)
        );
      }
    }
    const va = { anticipate: aa, backInOut: ra, circInOut: sa };
    function ba(e) {
      "string" === typeof e.ease && e.ease in va && (e.ease = va[e.ease]);
    }
    class wa extends lt {
      constructor(e) {
        ba(e),
          ma(e),
          super(e),
          void 0 !== e.startTime &&
            !1 !== e.autoplay &&
            (this.startTime = e.startTime),
          (this.options = e);
      }
      updateMotionValue(e) {
        const {
          motionValue: t,
          onUpdate: n,
          onComplete: r,
          element: a,
          ...o
        } = this.options;
        if (!t) return;
        if (void 0 !== e) return void t.set(e);
        const s = new ya({ ...o, autoplay: !1 }),
          l = Math.max(10, pt.now() - this.startTime),
          u = i(0, 10, l - 10),
          c = s.sample(l).value,
          { name: d } = this.options;
        a && d && We(a, d, c),
          t.setWithVelocity(s.sample(Math.max(0, l - u)).value, c, u),
          s.stop();
      }
    }
    const xa = (e, t) =>
      "zIndex" !== t &&
      (!("number" !== typeof e && !Array.isArray(e)) ||
        !(
          "string" !== typeof e ||
          (!R.test(e) && "0" !== e) ||
          e.startsWith("url(")
        ));
    function ka(e) {
      (e.duration = 0), (e.type = "keyframes");
    }
    const Sa = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
    const Ea = new Set([
        "color",
        "backgroundColor",
        "outlineColor",
        "fill",
        "stroke",
        "borderColor",
        "borderTopColor",
        "borderRightColor",
        "borderBottomColor",
        "borderLeftColor",
      ]),
      Ta = qe(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    function Pa(e) {
      const {
          motionValue: t,
          name: n,
          repeatDelay: r,
          repeatType: a,
          damping: i,
          type: o,
          keyframes: s,
        } = e,
        l = t?.owner?.current;
      if (!(l instanceof HTMLElement)) return !1;
      const { onUpdate: u, transformTemplate: c } = t.owner.getProps();
      return (
        Ta() &&
        n &&
        (ut.has(n) ||
          (Ea.has(n) &&
            (function (e) {
              for (let t = 0; t < e.length; t++)
                if ("string" === typeof e[t] && Sa.test(e[t])) return !0;
              return !1;
            })(s))) &&
        ("transform" !== n || !c) &&
        !u &&
        !r &&
        "mirror" !== a &&
        0 !== i &&
        "inertia" !== o
      );
    }
    class Ca extends Ze {
      constructor(e) {
        let {
          autoplay: t = !0,
          delay: n = 0,
          type: r = "keyframes",
          repeat: a = 0,
          repeatDelay: i = 0,
          repeatType: o = "loop",
          keyframes: s,
          name: l,
          motionValue: u,
          element: c,
          ...d
        } = e;
        super(),
          (this.stop = () => {
            this._animation && (this._animation.stop(), this.stopTimeline?.()),
              this.keyframeResolver?.cancel();
          }),
          (this.createdAt = pt.now());
        const f = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: a,
            repeatDelay: i,
            repeatType: o,
            name: l,
            motionValue: u,
            element: c,
            ...d,
          },
          h = c?.KeyframeResolver || Re;
        (this.keyframeResolver = new h(
          s,
          (e, t, n) => this.onKeyframesResolved(e, t, f, !n),
          l,
          u,
          c
        )),
          this.keyframeResolver?.scheduleResolve();
      }
      onKeyframesResolved(e, t, n, r) {
        this.keyframeResolver = void 0;
        const {
          name: a,
          type: i,
          velocity: o,
          delay: s,
          isHandoff: l,
          onUpdate: u,
        } = n;
        this.resolvedAt = pt.now();
        let c = !0;
        (function (e, t, n, r) {
          const a = e[0];
          if (null === a) return !1;
          if ("display" === t || "visibility" === t) return !0;
          const i = e[e.length - 1],
            o = xa(a, t),
            s = xa(i, t);
          return (
            !(!o || !s) &&
            ((function (e) {
              const t = e[0];
              if (1 === e.length) return !0;
              for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
            })(e) ||
              (("spring" === n || st(n)) && r))
          );
        })(e, a, i, o) ||
          ((c = !1),
          (!be.instantAnimations && s) || u?.(Ge(e, n, t)),
          (e[0] = e[e.length - 1]),
          ka(n),
          (n.repeat = 0));
        const d = {
            startTime: r
              ? this.resolvedAt && this.resolvedAt - this.createdAt > 40
                ? this.resolvedAt
                : this.createdAt
              : void 0,
            finalKeyframe: t,
            ...n,
            keyframes: e,
          },
          f = c && !l && Pa(d),
          h = d.motionValue?.owner?.current;
        let p;
        if (f)
          try {
            p = new wa({ ...d, element: h });
          } catch {
            p = new ya(d);
          }
        else p = new ya(d);
        p.finished
          .then(() => {
            this.notifyFinished();
          })
          .catch(ve),
          this.pendingTimeline &&
            ((this.stopTimeline = p.attachTimeline(this.pendingTimeline)),
            (this.pendingTimeline = void 0)),
          (this._animation = p);
      }
      get finished() {
        return this._animation ? this.animation.finished : this._finished;
      }
      then(e, t) {
        return this.finished.finally(e).then(() => {});
      }
      get animation() {
        return (
          this._animation ||
            (this.keyframeResolver?.resume(), (Me = !0), De(), Le(), (Me = !1)),
          this._animation
        );
      }
      get duration() {
        return this.animation.duration;
      }
      get iterationDuration() {
        return this.animation.iterationDuration;
      }
      get time() {
        return this.animation.time;
      }
      set time(e) {
        this.animation.time = e;
      }
      get speed() {
        return this.animation.speed;
      }
      get state() {
        return this.animation.state;
      }
      set speed(e) {
        this.animation.speed = e;
      }
      get startTime() {
        return this.animation.startTime;
      }
      attachTimeline(e) {
        return (
          this._animation
            ? (this.stopTimeline = this.animation.attachTimeline(e))
            : (this.pendingTimeline = e),
          () => this.stop()
        );
      }
      play() {
        this.animation.play();
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.complete();
      }
      cancel() {
        this._animation && this.animation.cancel(),
          this.keyframeResolver?.cancel();
      }
    }
    const Aa = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
      Na = { type: "keyframes", duration: 0.8 },
      Ma = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
      La = (e, t) => {
        let { keyframes: n } = t;
        return n.length > 2
          ? Na
          : a.has(e)
          ? e.startsWith("scale")
            ? {
                type: "spring",
                stiffness: 550,
                damping: 0 === n[1] ? 2 * Math.sqrt(550) : 30,
                restSpeed: 10,
              }
            : Aa
          : Ma;
      },
      Da = new Set([
        "when",
        "delay",
        "delayChildren",
        "staggerChildren",
        "staggerDirection",
        "repeat",
        "repeatType",
        "repeatDelay",
        "from",
        "elapsed",
      ]);
    const Ra = function (e, t, n) {
      let r =
          arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        a = arguments.length > 4 ? arguments[4] : void 0,
        i = arguments.length > 5 ? arguments[5] : void 0;
      return (o) => {
        const s = pr(r, e) || {},
          l = s.delay || r.delay || 0;
        let { elapsed: u = 0 } = r;
        u -= Be(l);
        const c = {
          keyframes: Array.isArray(n) ? n : [null, n],
          ease: "easeOut",
          velocity: t.getVelocity(),
          ...s,
          delay: -u,
          onUpdate: (e) => {
            t.set(e), s.onUpdate && s.onUpdate(e);
          },
          onComplete: () => {
            o(), s.onComplete && s.onComplete();
          },
          name: e,
          motionValue: t,
          element: i ? void 0 : a,
        };
        (function (e) {
          for (const t in e) if (!Da.has(t)) return !0;
          return !1;
        })(s) || Object.assign(c, La(e, c)),
          c.duration && (c.duration = Be(c.duration)),
          c.repeatDelay && (c.repeatDelay = Be(c.repeatDelay)),
          void 0 !== c.from && (c.keyframes[0] = c.from);
        let d = !1;
        if (
          ((!1 === c.type || (0 === c.duration && !c.repeatDelay)) &&
            (ka(c), 0 === c.delay && (d = !0)),
          (be.instantAnimations ||
            be.skipAnimations ||
            a?.shouldSkipAnimations) &&
            ((d = !0), ka(c), (c.delay = 0)),
          (c.allowFlatten = !s.type && !s.ease),
          d && !i && void 0 !== t.get())
        ) {
          const e = Ge(c.keyframes, s);
          if (void 0 !== e)
            return void Se.update(() => {
              c.onUpdate(e), c.onComplete();
            });
        }
        return s.isSync ? new ya(c) : new Ca(c);
      };
    };
    function za(e, t) {
      let { protectedKeys: n, needsAnimating: r } = e;
      const a = n.hasOwnProperty(t) && !0 !== r[t];
      return (r[t] = !1), a;
    }
    function ja(e, t) {
      let {
          delay: n = 0,
          transitionOverride: r,
          type: a,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        { transition: i, transitionEnd: o, ...s } = t;
      const l = e.getDefaultTransition();
      i = i ? hr(i, l) : l;
      const u = i?.reduceMotion;
      r && (i = r);
      const c = [],
        d = a && e.animationState && e.animationState.getState()[a];
      for (const f in s) {
        const t = e.getValue(f, e.latestValues[f] ?? null),
          r = s[f];
        if (void 0 === r || (d && za(d, f))) continue;
        const a = { delay: n, ...pr(i || {}, f) },
          o = t.get();
        if (
          void 0 !== o &&
          !t.isAnimating() &&
          !Array.isArray(r) &&
          r === o &&
          !a.velocity
        ) {
          Se.update(() => t.set(r));
          continue;
        }
        let l = !1;
        if (window.MotionHandoffAnimation) {
          const t = br(e);
          if (t) {
            const e = window.MotionHandoffAnimation(t, f, Se);
            null !== e && ((a.startTime = e), (l = !0));
          }
        }
        vr(e, f);
        const h = u ?? e.shouldReduceMotion;
        t.start(Ra(f, t, r, h && W.has(f) ? { type: !1 } : a, e, l));
        const p = t.animation;
        p && c.push(p);
      }
      if (o) {
        const t = () =>
          Se.update(() => {
            o &&
              (function (e, t) {
                const n = fr(e, t);
                let {
                  transitionEnd: r = {},
                  transition: a = {},
                  ...i
                } = n || {};
                i = { ...i, ...r };
                for (const o in i) gr(e, o, yr(i[o]));
              })(e, o);
          });
        c.length ? Promise.all(c).then(t) : t();
      }
      return c;
    }
    function _a(e, t, n) {
      let r =
          arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const i = Array.from(e)
          .sort((e, t) => e.sortNodePosition(t))
          .indexOf(t),
        o = e.size,
        s = (o - 1) * r;
      return "function" === typeof n ? n(i, o) : 1 === a ? i * r : s - i * r;
    }
    function Fa(e, t) {
      let n =
        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const r = fr(
        e,
        t,
        "exit" === n.type ? e.presenceContext?.custom : void 0
      );
      let { transition: a = e.getDefaultTransition() || {} } = r || {};
      n.transitionOverride && (a = n.transitionOverride);
      const i = r ? () => Promise.all(ja(e, r, n)) : () => Promise.resolve(),
        o =
          e.variantChildren && e.variantChildren.size
            ? function () {
                let r =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : 0;
                const {
                  delayChildren: i = 0,
                  staggerChildren: o,
                  staggerDirection: s,
                } = a;
                return (function (e, t) {
                  let n =
                      arguments.length > 2 && void 0 !== arguments[2]
                        ? arguments[2]
                        : 0,
                    r =
                      arguments.length > 3 && void 0 !== arguments[3]
                        ? arguments[3]
                        : 0,
                    a =
                      arguments.length > 4 && void 0 !== arguments[4]
                        ? arguments[4]
                        : 0,
                    i =
                      arguments.length > 5 && void 0 !== arguments[5]
                        ? arguments[5]
                        : 1,
                    o = arguments.length > 6 ? arguments[6] : void 0;
                  const s = [];
                  for (const l of e.variantChildren)
                    l.notify("AnimationStart", t),
                      s.push(
                        Fa(l, t, {
                          ...o,
                          delay:
                            n +
                            ("function" === typeof r ? 0 : r) +
                            _a(e.variantChildren, l, r, a, i),
                        }).then(() => l.notify("AnimationComplete", t))
                      );
                  return Promise.all(s);
                })(e, t, r, i, o, s, n);
              }
            : () => Promise.resolve(),
        { when: s } = a;
      if (s) {
        const [e, t] = "beforeChildren" === s ? [i, o] : [o, i];
        return e().then(() => t());
      }
      return Promise.all([i(), o(n.delay)]);
    }
    const Oa = Et.length;
    function Va(e) {
      if (!e) return;
      if (!e.isControllingVariants) {
        const t = (e.parent && Va(e.parent)) || {};
        return void 0 !== e.props.initial && (t.initial = e.props.initial), t;
      }
      const t = {};
      for (let n = 0; n < Oa; n++) {
        const r = Et[n],
          a = e.props[r];
        (kt(a) || !1 === a) && (t[r] = a);
      }
      return t;
    }
    function Ba(e, t) {
      if (!Array.isArray(t)) return !1;
      const n = t.length;
      if (n !== e.length) return !1;
      for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
      return !0;
    }
    const Ia = [...St].reverse(),
      Ua = St.length;
    function $a(e) {
      return (t) =>
        Promise.all(
          t.map((t) => {
            let { animation: n, options: r } = t;
            return (function (e, t) {
              let n,
                r =
                  arguments.length > 2 && void 0 !== arguments[2]
                    ? arguments[2]
                    : {};
              if ((e.notify("AnimationStart", t), Array.isArray(t))) {
                const a = t.map((t) => Fa(e, t, r));
                n = Promise.all(a);
              } else if ("string" === typeof t) n = Fa(e, t, r);
              else {
                const a = "function" === typeof t ? fr(e, t, r.custom) : t;
                n = Promise.all(ja(e, a, r));
              }
              return n.then(() => {
                e.notify("AnimationComplete", t);
              });
            })(e, n, r);
          })
        );
    }
    function Ha(e) {
      let t = $a(e),
        n = Ya(),
        r = !0,
        a = !1;
      const i = (t) => (n, r) => {
        const a = fr(e, r, "exit" === t ? e.presenceContext?.custom : void 0);
        if (a) {
          const { transition: e, transitionEnd: t, ...r } = a;
          n = { ...n, ...r, ...t };
        }
        return n;
      };
      function o(o) {
        const { props: s } = e,
          l = Va(e.parent) || {},
          u = [],
          c = new Set();
        let d = {},
          f = 1 / 0;
        for (let t = 0; t < Ua; t++) {
          const h = Ia[t],
            p = n[h],
            m = void 0 !== s[h] ? s[h] : l[h],
            g = kt(m),
            y = h === o ? p.isActive : null;
          !1 === y && (f = t);
          let v = m === l[h] && m !== s[h] && g;
          if (
            (v && (r || a) && e.manuallyAnimateOnMount && (v = !1),
            (p.protectedKeys = { ...d }),
            (!p.isActive && null === y) ||
              (!m && !p.prevProp) ||
              xt(m) ||
              "boolean" === typeof m)
          )
            continue;
          if ("exit" === h && p.isActive && !0 !== y) {
            p.prevResolvedValues && (d = { ...d, ...p.prevResolvedValues });
            continue;
          }
          const b = Wa(p.prevProp, m);
          let w = b || (h === o && p.isActive && !v && g) || (t > f && g),
            x = !1;
          const k = Array.isArray(m) ? m : [m];
          let S = k.reduce(i(h), {});
          !1 === y && (S = {});
          const { prevResolvedValues: E = {} } = p,
            T = { ...E, ...S },
            P = (t) => {
              (w = !0),
                c.has(t) && ((x = !0), c.delete(t)),
                (p.needsAnimating[t] = !0);
              const n = e.getValue(t);
              n && (n.liveStyle = !1);
            };
          for (const e in T) {
            const t = S[e],
              n = E[e];
            if (d.hasOwnProperty(e)) continue;
            let r = !1;
            (r = mr(t) && mr(n) ? !Ba(t, n) : t !== n),
              r
                ? void 0 !== t && null !== t
                  ? P(e)
                  : c.add(e)
                : void 0 !== t && c.has(e)
                ? P(e)
                : (p.protectedKeys[e] = !0);
          }
          (p.prevProp = m),
            (p.prevResolvedValues = S),
            p.isActive && (d = { ...d, ...S }),
            (r || a) && e.blockInitialAnimation && (w = !1);
          const C = v && b;
          w &&
            (!C || x) &&
            u.push(
              ...k.map((t) => {
                const n = { type: h };
                if (
                  "string" === typeof t &&
                  (r || a) &&
                  !C &&
                  e.manuallyAnimateOnMount &&
                  e.parent
                ) {
                  const { parent: r } = e,
                    a = fr(r, t);
                  if (r.enteringChildren && a) {
                    const { delayChildren: t } = a.transition || {};
                    n.delay = _a(r.enteringChildren, e, t);
                  }
                }
                return { animation: t, options: n };
              })
            );
        }
        if (c.size) {
          const t = {};
          if ("boolean" !== typeof s.initial) {
            const n = fr(
              e,
              Array.isArray(s.initial) ? s.initial[0] : s.initial
            );
            n && n.transition && (t.transition = n.transition);
          }
          c.forEach((n) => {
            const r = e.getBaseTarget(n),
              a = e.getValue(n);
            a && (a.liveStyle = !0), (t[n] = r ?? null);
          }),
            u.push({ animation: t });
        }
        let h = Boolean(u.length);
        return (
          !r ||
            (!1 !== s.initial && s.initial !== s.animate) ||
            e.manuallyAnimateOnMount ||
            (h = !1),
          (r = !1),
          (a = !1),
          h ? t(u) : Promise.resolve()
        );
      }
      return {
        animateChanges: o,
        setActive: function (t, r) {
          if (n[t].isActive === r) return Promise.resolve();
          e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)),
            (n[t].isActive = r);
          const a = o(t);
          for (const e in n) n[e].protectedKeys = {};
          return a;
        },
        setAnimateFunction: function (n) {
          t = n(e);
        },
        getState: () => n,
        reset: () => {
          (n = Ya()), (a = !0);
        },
      };
    }
    function Wa(e, t) {
      return "string" === typeof t ? t !== e : !!Array.isArray(t) && !Ba(t, e);
    }
    function qa() {
      return {
        isActive:
          arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {},
      };
    }
    function Ya() {
      return {
        animate: qa(!0),
        whileInView: qa(),
        whileHover: qa(),
        whileTap: qa(),
        whileDrag: qa(),
        whileFocus: qa(),
        exit: qa(),
      };
    }
    let Xa = 0;
    const Ka = {
        animation: {
          Feature: class extends dr {
            constructor(e) {
              super(e), e.animationState || (e.animationState = Ha(e));
            }
            updateAnimationControlsSubscription() {
              const { animate: e } = this.node.getProps();
              xt(e) && (this.unmountControls = e.subscribe(this.node));
            }
            mount() {
              this.updateAnimationControlsSubscription();
            }
            update() {
              const { animate: e } = this.node.getProps(),
                { animate: t } = this.node.prevProps || {};
              e !== t && this.updateAnimationControlsSubscription();
            }
            unmount() {
              this.node.animationState.reset(), this.unmountControls?.();
            }
          },
        },
        exit: {
          Feature: class extends dr {
            constructor() {
              super(...arguments), (this.id = Xa++), (this.isExitComplete = !1);
            }
            update() {
              if (!this.node.presenceContext) return;
              const { isPresent: e, onExitComplete: t } =
                  this.node.presenceContext,
                { isPresent: n } = this.node.prevPresenceContext || {};
              if (!this.node.animationState || e === n) return;
              if (e && !1 === n) {
                if (this.isExitComplete) {
                  const { initial: e, custom: t } = this.node.getProps();
                  if ("string" === typeof e) {
                    const n = fr(this.node, e, t);
                    if (n) {
                      const { transition: e, transitionEnd: t, ...r } = n;
                      for (const n in r) this.node.getValue(n)?.jump(r[n]);
                    }
                  }
                  this.node.animationState.reset(),
                    this.node.animationState.animateChanges();
                } else this.node.animationState.setActive("exit", !1);
                return void (this.isExitComplete = !1);
              }
              const r = this.node.animationState.setActive("exit", !e);
              t &&
                !e &&
                r.then(() => {
                  (this.isExitComplete = !0), t(this.id);
                });
            }
            mount() {
              const { register: e, onExitComplete: t } =
                this.node.presenceContext || {};
              t && t(this.id), e && (this.unmount = e(this.id));
            }
            unmount() {}
          },
        },
      },
      Qa = { x: !1, y: !1 };
    function Ga() {
      return Qa.x || Qa.y;
    }
    function Za(e) {
      return [e("x"), e("y")];
    }
    function Ja(e) {
      return e.max - e.min;
    }
    function ei(e, t, n) {
      let r =
        arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0.5;
      (e.origin = r),
        (e.originPoint = Gt(t.min, t.max, e.origin)),
        (e.scale = Ja(n) / Ja(t)),
        (e.translate = Gt(n.min, n.max, e.origin) - e.originPoint),
        ((e.scale >= 0.9999 && e.scale <= 1.0001) || isNaN(e.scale)) &&
          (e.scale = 1),
        ((e.translate >= -0.01 && e.translate <= 0.01) || isNaN(e.translate)) &&
          (e.translate = 0);
    }
    function ti(e, t, n, r) {
      ei(e.x, t.x, n.x, r ? r.originX : void 0),
        ei(e.y, t.y, n.y, r ? r.originY : void 0);
    }
    function ni(e, t, n) {
      let r =
        arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const a = r ? Gt(n.min, n.max, r) : n.min;
      (e.min = a + t.min), (e.max = e.min + Ja(t));
    }
    function ri(e, t, n) {
      let r =
        arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const a = r ? Gt(n.min, n.max, r) : n.min;
      (e.min = t.min - a), (e.max = e.min + Ja(t));
    }
    function ai(e, t, n, r) {
      ri(e.x, t.x, n.x, r?.x), ri(e.y, t.y, n.y, r?.y);
    }
    const ii = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
    const oi = new Set(["INPUT", "SELECT", "TEXTAREA"]);
    function si(e, t, n) {
      let r =
        arguments.length > 3 && void 0 !== arguments[3]
          ? arguments[3]
          : { passive: !0 };
      return e.addEventListener(t, n, r), () => e.removeEventListener(t, n);
    }
    function li(e) {
      return "object" === typeof e && null !== e;
    }
    function ui(e) {
      return li(e) && "ownerSVGElement" in e;
    }
    function ci(e, t, n) {
      if (null == e) return [];
      if (e instanceof EventTarget) return [e];
      if ("string" === typeof e) {
        let r = document;
        t && (r = t.current);
        const a = n?.[e] ?? r.querySelectorAll(e);
        return a ? Array.from(a) : [];
      }
      return Array.from(e).filter((e) => null != e);
    }
    const di = new WeakMap();
    let fi;
    const hi = (e, t, n) => (r, a) =>
        a && a[0]
          ? a[0][e + "Size"]
          : ui(r) && "getBBox" in r
          ? r.getBBox()[t]
          : r[n],
      pi = hi("inline", "width", "offsetWidth"),
      mi = hi("block", "height", "offsetHeight");
    function gi(e) {
      let { target: t, borderBoxSize: n } = e;
      di.get(t)?.forEach((e) => {
        e(t, {
          get width() {
            return pi(t, n);
          },
          get height() {
            return mi(t, n);
          },
        });
      });
    }
    function yi(e) {
      e.forEach(gi);
    }
    function vi(e, t) {
      fi ||
        ("undefined" !== typeof ResizeObserver &&
          (fi = new ResizeObserver(yi)));
      const n = ci(e);
      return (
        n.forEach((e) => {
          let n = di.get(e);
          n || ((n = new Set()), di.set(e, n)), n.add(t), fi?.observe(e);
        }),
        () => {
          n.forEach((e) => {
            const n = di.get(e);
            n?.delete(t), n?.size || fi?.unobserve(e);
          });
        }
      );
    }
    const bi = new Set();
    let wi;
    function xi(e) {
      return (
        bi.add(e),
        wi ||
          ((wi = () => {
            const e = {
              get width() {
                return window.innerWidth;
              },
              get height() {
                return window.innerHeight;
              },
            };
            bi.forEach((t) => t(e));
          }),
          window.addEventListener("resize", wi)),
        () => {
          bi.delete(e),
            bi.size ||
              "function" !== typeof wi ||
              (window.removeEventListener("resize", wi), (wi = void 0));
        }
      );
    }
    function ki(e, t) {
      return "function" === typeof e ? xi(e) : vi(e, t);
    }
    const Si = (e) =>
      "mouse" === e.pointerType
        ? "number" !== typeof e.button || e.button <= 0
        : !1 !== e.isPrimary;
    function Ei(e) {
      return { point: { x: e.pageX, y: e.pageY } };
    }
    function Ti(e, t, n, r) {
      return si(
        e,
        t,
        (
          (e) => (t) =>
            Si(t) && e(t, Ei(t))
        )(n),
        r
      );
    }
    const Pi = (e) => {
        let { current: t } = e;
        return t ? t.ownerDocument.defaultView : null;
      },
      Ci = (e, t) => Math.abs(e - t);
    const Ai = new Set(["auto", "scroll"]);
    class Ni {
      constructor(e, t) {
        let {
          transformPagePoint: n,
          contextWindow: r = window,
          dragSnapToOrigin: a = !1,
          distanceThreshold: i = 3,
          element: o,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (
          ((this.startEvent = null),
          (this.lastMoveEvent = null),
          (this.lastMoveEventInfo = null),
          (this.lastRawMoveEventInfo = null),
          (this.handlers = {}),
          (this.contextWindow = window),
          (this.scrollPositions = new Map()),
          (this.removeScrollListeners = null),
          (this.onElementScroll = (e) => {
            this.handleScroll(e.target);
          }),
          (this.onWindowScroll = () => {
            this.handleScroll(window);
          }),
          (this.updatePoint = () => {
            if (!this.lastMoveEvent || !this.lastMoveEventInfo) return;
            this.lastRawMoveEventInfo &&
              (this.lastMoveEventInfo = Mi(
                this.lastRawMoveEventInfo,
                this.transformPagePoint
              ));
            const e = Di(this.lastMoveEventInfo, this.history),
              t = null !== this.startEvent,
              n =
                (function (e, t) {
                  const n = Ci(e.x, t.x),
                    r = Ci(e.y, t.y);
                  return Math.sqrt(n ** 2 + r ** 2);
                })(e.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
            if (!t && !n) return;
            const { point: r } = e,
              { timestamp: a } = Te;
            this.history.push({ ...r, timestamp: a });
            const { onStart: i, onMove: o } = this.handlers;
            t ||
              (i && i(this.lastMoveEvent, e),
              (this.startEvent = this.lastMoveEvent)),
              o && o(this.lastMoveEvent, e);
          }),
          (this.handlePointerMove = (e, t) => {
            (this.lastMoveEvent = e),
              (this.lastRawMoveEventInfo = t),
              (this.lastMoveEventInfo = Mi(t, this.transformPagePoint)),
              Se.update(this.updatePoint, !0);
          }),
          (this.handlePointerUp = (e, t) => {
            this.end();
            const {
              onEnd: n,
              onSessionEnd: r,
              resumeAnimation: a,
            } = this.handlers;
            if (
              ((!this.dragSnapToOrigin && this.startEvent) || (a && a()),
              !this.lastMoveEvent || !this.lastMoveEventInfo)
            )
              return;
            const i = Di(
              "pointercancel" === e.type
                ? this.lastMoveEventInfo
                : Mi(t, this.transformPagePoint),
              this.history
            );
            this.startEvent && n && n(e, i), r && r(e, i);
          }),
          !Si(e))
        )
          return;
        (this.dragSnapToOrigin = a),
          (this.handlers = t),
          (this.transformPagePoint = n),
          (this.distanceThreshold = i),
          (this.contextWindow = r || window);
        const s = Mi(Ei(e), this.transformPagePoint),
          { point: l } = s,
          { timestamp: u } = Te;
        this.history = [{ ...l, timestamp: u }];
        const { onSessionStart: c } = t;
        c && c(e, Di(s, this.history)),
          (this.removeListeners = xr(
            Ti(this.contextWindow, "pointermove", this.handlePointerMove),
            Ti(this.contextWindow, "pointerup", this.handlePointerUp),
            Ti(this.contextWindow, "pointercancel", this.handlePointerUp)
          )),
          o && this.startScrollTracking(o);
      }
      startScrollTracking(e) {
        let t = e.parentElement;
        for (; t; ) {
          const e = getComputedStyle(t);
          (Ai.has(e.overflowX) || Ai.has(e.overflowY)) &&
            this.scrollPositions.set(t, { x: t.scrollLeft, y: t.scrollTop }),
            (t = t.parentElement);
        }
        this.scrollPositions.set(window, {
          x: window.scrollX,
          y: window.scrollY,
        }),
          window.addEventListener("scroll", this.onElementScroll, {
            capture: !0,
          }),
          window.addEventListener("scroll", this.onWindowScroll),
          (this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
              capture: !0,
            }),
              window.removeEventListener("scroll", this.onWindowScroll);
          });
      }
      handleScroll(e) {
        const t = this.scrollPositions.get(e);
        if (!t) return;
        const n = e === window,
          r = n
            ? { x: window.scrollX, y: window.scrollY }
            : { x: e.scrollLeft, y: e.scrollTop },
          a = r.x - t.x,
          i = r.y - t.y;
        (0 === a && 0 === i) ||
          (n
            ? this.lastMoveEventInfo &&
              ((this.lastMoveEventInfo.point.x += a),
              (this.lastMoveEventInfo.point.y += i))
            : this.history.length > 0 &&
              ((this.history[0].x -= a), (this.history[0].y -= i)),
          this.scrollPositions.set(e, r),
          Se.update(this.updatePoint, !0));
      }
      updateHandlers(e) {
        this.handlers = e;
      }
      end() {
        this.removeListeners && this.removeListeners(),
          this.removeScrollListeners && this.removeScrollListeners(),
          this.scrollPositions.clear(),
          Ee(this.updatePoint);
      }
    }
    function Mi(e, t) {
      return t ? { point: t(e.point) } : e;
    }
    function Li(e, t) {
      return { x: e.x - t.x, y: e.y - t.y };
    }
    function Di(e, t) {
      let { point: n } = e;
      return {
        point: n,
        delta: Li(n, zi(t)),
        offset: Li(n, Ri(t)),
        velocity: ji(t, 0.1),
      };
    }
    function Ri(e) {
      return e[0];
    }
    function zi(e) {
      return e[e.length - 1];
    }
    function ji(e, t) {
      if (e.length < 2) return { x: 0, y: 0 };
      let n = e.length - 1,
        r = null;
      const a = zi(e);
      for (; n >= 0 && ((r = e[n]), !(a.timestamp - r.timestamp > Be(t))); )
        n--;
      if (!r) return { x: 0, y: 0 };
      r === e[0] &&
        e.length > 2 &&
        a.timestamp - r.timestamp > 2 * Be(t) &&
        (r = e[1]);
      const i = Ie(a.timestamp - r.timestamp);
      if (0 === i) return { x: 0, y: 0 };
      const o = { x: (a.x - r.x) / i, y: (a.y - r.y) / i };
      return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
    }
    function _i(e, t, n) {
      return {
        min: void 0 !== t ? e.min + t : void 0,
        max: void 0 !== n ? e.max + n - (e.max - e.min) : void 0,
      };
    }
    function Fi(e, t) {
      let n = t.min - e.min,
        r = t.max - e.max;
      return (
        t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r }
      );
    }
    const Oi = 0.35;
    function Vi(e, t, n) {
      return { min: Bi(e, t), max: Bi(e, n) };
    }
    function Bi(e, t) {
      return "number" === typeof e ? e : e[t] || 0;
    }
    const Ii = new WeakMap();
    class Ui {
      constructor(e) {
        (this.openDragLock = null),
          (this.isDragging = !1),
          (this.currentDirection = null),
          (this.originPoint = { x: 0, y: 0 }),
          (this.constraints = !1),
          (this.hasMutatedConstraints = !1),
          (this.elastic = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } }),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null),
          (this.visualElement = e);
      }
      start(e) {
        let { snapToCursor: t = !1, distanceThreshold: n } =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const { presenceContext: r } = this.visualElement;
        if (r && !1 === r.isPresent) return;
        const { dragSnapToOrigin: a } = this.getProps();
        this.panSession = new Ni(
          e,
          {
            onSessionStart: (e) => {
              t && this.snapToCursor(Ei(e).point), this.stopAnimation();
            },
            onStart: (e, t) => {
              const {
                drag: n,
                dragPropagation: r,
                onDragStart: a,
              } = this.getProps();
              if (
                n &&
                !r &&
                (this.openDragLock && this.openDragLock(),
                (this.openDragLock =
                  "x" === (i = n) || "y" === i
                    ? Qa[i]
                      ? null
                      : ((Qa[i] = !0),
                        () => {
                          Qa[i] = !1;
                        })
                    : Qa.x || Qa.y
                    ? null
                    : ((Qa.x = Qa.y = !0),
                      () => {
                        Qa.x = Qa.y = !1;
                      })),
                !this.openDragLock)
              )
                return;
              var i;
              (this.latestPointerEvent = e),
                (this.latestPanInfo = t),
                (this.isDragging = !0),
                (this.currentDirection = null),
                this.resolveConstraints(),
                this.visualElement.projection &&
                  ((this.visualElement.projection.isAnimationBlocked = !0),
                  (this.visualElement.projection.target = void 0)),
                Za((e) => {
                  let t = this.getAxisMotionValue(e).get() || 0;
                  if (b.test(t)) {
                    const { projection: n } = this.visualElement;
                    if (n && n.layout) {
                      const r = n.layout.layoutBox[e];
                      if (r) {
                        t = Ja(r) * (parseFloat(t) / 100);
                      }
                    }
                  }
                  this.originPoint[e] = t;
                }),
                a && Se.update(() => a(e, t), !1, !0),
                vr(this.visualElement, "transform");
              const { animationState: o } = this.visualElement;
              o && o.setActive("whileDrag", !0);
            },
            onMove: (e, t) => {
              (this.latestPointerEvent = e), (this.latestPanInfo = t);
              const {
                dragPropagation: n,
                dragDirectionLock: r,
                onDirectionLock: a,
                onDrag: i,
              } = this.getProps();
              if (!n && !this.openDragLock) return;
              const { offset: o } = t;
              if (r && null === this.currentDirection)
                return (
                  (this.currentDirection = (function (e) {
                    let t =
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : 10,
                      n = null;
                    Math.abs(e.y) > t
                      ? (n = "y")
                      : Math.abs(e.x) > t && (n = "x");
                    return n;
                  })(o)),
                  void (
                    null !== this.currentDirection &&
                    a &&
                    a(this.currentDirection)
                  )
                );
              this.updateAxis("x", t.point, o),
                this.updateAxis("y", t.point, o),
                this.visualElement.render(),
                i && Se.update(() => i(e, t), !1, !0);
            },
            onSessionEnd: (e, t) => {
              (this.latestPointerEvent = e),
                (this.latestPanInfo = t),
                this.stop(e, t),
                (this.latestPointerEvent = null),
                (this.latestPanInfo = null);
            },
            resumeAnimation: () => {
              const { dragSnapToOrigin: e } = this.getProps();
              (e || this.constraints) && this.startAnimation({ x: 0, y: 0 });
            },
          },
          {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: a,
            distanceThreshold: n,
            contextWindow: Pi(this.visualElement),
            element: this.visualElement.current,
          }
        );
      }
      stop(e, t) {
        const n = e || this.latestPointerEvent,
          r = t || this.latestPanInfo,
          a = this.isDragging;
        if ((this.cancel(), !a || !r || !n)) return;
        const { velocity: i } = r;
        this.startAnimation(i);
        const { onDragEnd: o } = this.getProps();
        o && Se.postRender(() => o(n, r));
      }
      cancel() {
        this.isDragging = !1;
        const { projection: e, animationState: t } = this.visualElement;
        e && (e.isAnimationBlocked = !1), this.endPanSession();
        const { dragPropagation: n } = this.getProps();
        !n &&
          this.openDragLock &&
          (this.openDragLock(), (this.openDragLock = null)),
          t && t.setActive("whileDrag", !1);
      }
      endPanSession() {
        this.panSession && this.panSession.end(), (this.panSession = void 0);
      }
      updateAxis(e, t, n) {
        const { drag: r } = this.getProps();
        if (!n || !Hi(e, r, this.currentDirection)) return;
        const a = this.getAxisMotionValue(e);
        let i = this.originPoint[e] + n[e];
        this.constraints &&
          this.constraints[e] &&
          (i = (function (e, t, n) {
            let { min: r, max: a } = t;
            return (
              void 0 !== r && e < r
                ? (e = n ? Gt(r, e, n.min) : Math.max(e, r))
                : void 0 !== a &&
                  e > a &&
                  (e = n ? Gt(a, e, n.max) : Math.min(e, a)),
              e
            );
          })(i, this.constraints[e], this.elastic[e])),
          a.set(i);
      }
      resolveConstraints() {
        const { dragConstraints: e, dragElastic: t } = this.getProps(),
          n =
            this.visualElement.projection &&
            !this.visualElement.projection.layout
              ? this.visualElement.projection.measure(!1)
              : this.visualElement.projection?.layout,
          r = this.constraints;
        e && ar(e)
          ? this.constraints ||
            (this.constraints = this.resolveRefConstraints())
          : (this.constraints =
              !(!e || !n) &&
              (function (e, t) {
                let { top: n, left: r, bottom: a, right: i } = t;
                return { x: _i(e.x, r, i), y: _i(e.y, n, a) };
              })(n.layoutBox, e)),
          (this.elastic = (function () {
            let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : Oi;
            return (
              !1 === e ? (e = 0) : !0 === e && (e = Oi),
              { x: Vi(e, "left", "right"), y: Vi(e, "top", "bottom") }
            );
          })(t)),
          r !== this.constraints &&
            !ar(e) &&
            n &&
            this.constraints &&
            !this.hasMutatedConstraints &&
            Za((e) => {
              !1 !== this.constraints &&
                this.getAxisMotionValue(e) &&
                (this.constraints[e] = (function (e, t) {
                  const n = {};
                  return (
                    void 0 !== t.min && (n.min = t.min - e.min),
                    void 0 !== t.max && (n.max = t.max - e.min),
                    n
                  );
                })(n.layoutBox[e], this.constraints[e]));
            });
      }
      resolveRefConstraints() {
        const { dragConstraints: e, onMeasureDragConstraints: t } =
          this.getProps();
        if (!e || !ar(e)) return !1;
        const n = e.current,
          { projection: r } = this.visualElement;
        if (!r || !r.layout) return !1;
        const a = (function (e, t, n) {
          const r = xn(e, n),
            { scroll: a } = t;
          return a && (yn(r.x, a.offset.x), yn(r.y, a.offset.y)), r;
        })(n, r.root, this.visualElement.getTransformPagePoint());
        let i = (function (e, t) {
          return { x: Fi(e.x, t.x), y: Fi(e.y, t.y) };
        })(r.layout.layoutBox, a);
        if (t) {
          const e = t(
            (function (e) {
              let { x: t, y: n } = e;
              return { top: n.min, right: t.max, bottom: n.max, left: t.min };
            })(i)
          );
          (this.hasMutatedConstraints = !!e), e && (i = an(e));
        }
        return i;
      }
      startAnimation(e) {
        const {
            drag: t,
            dragMomentum: n,
            dragElastic: r,
            dragTransition: a,
            dragSnapToOrigin: i,
            onDragTransitionEnd: o,
          } = this.getProps(),
          s = this.constraints || {},
          l = Za((o) => {
            if (!Hi(o, t, this.currentDirection)) return;
            let l = (s && s[o]) || {};
            (!0 !== i && i !== o) || (l = { min: 0, max: 0 });
            const u = r ? 200 : 1e6,
              c = r ? 40 : 1e7,
              d = {
                type: "inertia",
                velocity: n ? e[o] : 0,
                bounceStiffness: u,
                bounceDamping: c,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...a,
                ...l,
              };
            return this.startAxisValueAnimation(o, d);
          });
        return Promise.all(l).then(o);
      }
      startAxisValueAnimation(e, t) {
        const n = this.getAxisMotionValue(e);
        return (
          vr(this.visualElement, e),
          n.start(Ra(e, n, 0, t, this.visualElement, !1))
        );
      }
      stopAnimation() {
        Za((e) => this.getAxisMotionValue(e).stop());
      }
      getAxisMotionValue(e) {
        const t = `_drag${e.toUpperCase()}`,
          n = this.visualElement.getProps(),
          r = n[t];
        return (
          r ||
          this.visualElement.getValue(
            e,
            (n.initial ? n.initial[e] : void 0) || 0
          )
        );
      }
      snapToCursor(e) {
        Za((t) => {
          const { drag: n } = this.getProps();
          if (!Hi(t, n, this.currentDirection)) return;
          const { projection: r } = this.visualElement,
            a = this.getAxisMotionValue(t);
          if (r && r.layout) {
            const { min: n, max: i } = r.layout.layoutBox[t],
              o = a.get() || 0;
            a.set(e[t] - Gt(n, i, 0.5) + o);
          }
        });
      }
      scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const { drag: e, dragConstraints: t } = this.getProps(),
          { projection: n } = this.visualElement;
        if (!ar(t) || !n || !this.constraints) return;
        this.stopAnimation();
        const r = { x: 0, y: 0 };
        Za((e) => {
          const t = this.getAxisMotionValue(e);
          if (t && !1 !== this.constraints) {
            const n = t.get();
            r[e] = (function (e, t) {
              let n = 0.5;
              const r = Ja(e),
                a = Ja(t);
              return (
                a > r
                  ? (n = ca(t.min, t.max - r, e.min))
                  : r > a && (n = ca(e.min, e.max - a, t.min)),
                i(0, 1, n)
              );
            })({ min: n, max: n }, this.constraints[e]);
          }
        });
        const { transformTemplate: a } = this.visualElement.getProps();
        (this.visualElement.current.style.transform = a ? a({}, "") : "none"),
          n.root && n.root.updateScroll(),
          n.updateLayout(),
          (this.constraints = !1),
          this.resolveConstraints(),
          Za((t) => {
            if (!Hi(t, e, null)) return;
            const n = this.getAxisMotionValue(t),
              { min: a, max: i } = this.constraints[t];
            n.set(Gt(a, i, r[t]));
          }),
          this.visualElement.render();
      }
      addListeners() {
        if (!this.visualElement.current) return;
        Ii.set(this.visualElement, this);
        const e = this.visualElement.current,
          t = Ti(e, "pointerdown", (t) => {
            const { drag: n, dragListener: r = !0 } = this.getProps(),
              a = t.target,
              i =
                a !== e &&
                (function (e) {
                  return oi.has(e.tagName) || !0 === e.isContentEditable;
                })(a);
            n && r && !i && this.start(t);
          });
        let n;
        const r = () => {
            const { dragConstraints: t } = this.getProps();
            ar(t) &&
              t.current &&
              ((this.constraints = this.resolveRefConstraints()),
              n ||
                (n = (function (e, t, n) {
                  const r = ki(e, $i(n)),
                    a = ki(t, $i(n));
                  return () => {
                    r(), a();
                  };
                })(e, t.current, () => this.scalePositionWithinConstraints())));
          },
          { projection: a } = this.visualElement,
          i = a.addEventListener("measure", r);
        a && !a.layout && (a.root && a.root.updateScroll(), a.updateLayout()),
          Se.read(r);
        const o = si(window, "resize", () =>
            this.scalePositionWithinConstraints()
          ),
          s = a.addEventListener("didUpdate", (e) => {
            let { delta: t, hasLayoutChanged: n } = e;
            this.isDragging &&
              n &&
              (Za((e) => {
                const n = this.getAxisMotionValue(e);
                n &&
                  ((this.originPoint[e] += t[e].translate),
                  n.set(n.get() + t[e].translate));
              }),
              this.visualElement.render());
          });
        return () => {
          o(), t(), i(), s && s(), n && n();
        };
      }
      getProps() {
        const e = this.visualElement.getProps(),
          {
            drag: t = !1,
            dragDirectionLock: n = !1,
            dragPropagation: r = !1,
            dragConstraints: a = !1,
            dragElastic: i = Oi,
            dragMomentum: o = !0,
          } = e;
        return {
          ...e,
          drag: t,
          dragDirectionLock: n,
          dragPropagation: r,
          dragConstraints: a,
          dragElastic: i,
          dragMomentum: o,
        };
      }
    }
    function $i(e) {
      let t = !0;
      return () => {
        t ? (t = !1) : e();
      };
    }
    function Hi(e, t, n) {
      return (!0 === t || t === e) && (null === n || n === e);
    }
    const Wi = (e) => (t, n) => {
      e && Se.update(() => e(t, n), !1, !0);
    };
    const qi = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
    function Yi() {
      let t =
        !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const n = (0, e.useContext)(Wn);
      if (null === n) return [!0, null];
      const { isPresent: r, onExitComplete: a, register: i } = n,
        o = (0, e.useId)();
      (0, e.useEffect)(() => {
        if (t) return i(o);
      }, [t]);
      const s = (0, e.useCallback)(() => t && a && a(o), [o, a, t]);
      return !r && a ? [!1, s] : [!0];
    }
    let Xi = !1;
    class Ki extends e.Component {
      componentDidMount() {
        const {
            visualElement: e,
            layoutGroup: t,
            switchLayoutGroup: n,
            layoutId: r,
          } = this.props,
          { projection: a } = e;
        a &&
          (t.group && t.group.add(a),
          n && n.register && r && n.register(a),
          Xi && a.root.didUpdate(),
          a.addEventListener("animationComplete", () => {
            this.safeToRemove();
          }),
          a.setOptions({
            ...a.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove(),
          })),
          (qi.hasEverUpdated = !0);
      }
      getSnapshotBeforeUpdate(e) {
        const {
            layoutDependency: t,
            visualElement: n,
            drag: r,
            isPresent: a,
          } = this.props,
          { projection: i } = n;
        return i
          ? ((i.isPresent = a),
            e.layoutDependency !== t &&
              i.setOptions({ ...i.options, layoutDependency: t }),
            (Xi = !0),
            r || e.layoutDependency !== t || void 0 === t || e.isPresent !== a
              ? i.willUpdate()
              : this.safeToRemove(),
            e.isPresent !== a &&
              (a
                ? i.promote()
                : i.relegate() ||
                  Se.postRender(() => {
                    const e = i.getStack();
                    (e && e.members.length) || this.safeToRemove();
                  })),
            null)
          : null;
      }
      componentDidUpdate() {
        const { visualElement: e, layoutAnchor: t } = this.props,
          { projection: n } = e;
        n &&
          ((n.options.layoutAnchor = t),
          n.root.didUpdate(),
          ct.postRender(() => {
            !n.currentAnimation && n.isLead() && this.safeToRemove();
          }));
      }
      componentWillUnmount() {
        const {
            visualElement: e,
            layoutGroup: t,
            switchLayoutGroup: n,
          } = this.props,
          { projection: r } = e;
        (Xi = !0),
          r &&
            (r.scheduleCheckAfterUnmount(),
            t && t.group && t.group.remove(r),
            n && n.deregister && n.deregister(r));
      }
      safeToRemove() {
        const { safeToRemove: e } = this.props;
        e && e();
      }
      render() {
        return null;
      }
    }
    function Qi(t) {
      const [n, r] = Yi(),
        a = (0, e.useContext)(Cn);
      return (0, Pn.jsx)(Ki, {
        ...t,
        layoutGroup: a,
        switchLayoutGroup: (0, e.useContext)(rr),
        isPresent: n,
        safeToRemove: r,
      });
    }
    function Gi(e, t) {
      const n = pt.now(),
        r = (a) => {
          let { timestamp: i } = a;
          const o = i - n;
          o >= t && (Ee(r), e(o - t));
        };
      return Se.setup(r, !0), () => Ee(r);
    }
    const Zi = [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
      Ji = Zi.length,
      eo = (e) => ("string" === typeof e ? parseFloat(e) : e),
      to = (e) => "number" === typeof e || w.test(e);
    function no(e, t) {
      return void 0 !== e[t] ? e[t] : e.borderRadius;
    }
    const ro = io(0, 0.5, oa),
      ao = io(0.5, 0.95, ve);
    function io(e, t, n) {
      return (r) => (r < e ? 0 : r > t ? 1 : n(ca(e, t, r)));
    }
    function oo(e, t) {
      (e.min = t.min), (e.max = t.max);
    }
    function so(e, t) {
      oo(e.x, t.x), oo(e.y, t.y);
    }
    function lo(e, t) {
      (e.translate = t.translate),
        (e.scale = t.scale),
        (e.originPoint = t.originPoint),
        (e.origin = t.origin);
    }
    function uo(e, t, n, r, a) {
      return (
        (e = dn((e -= t), 1 / n, r)), void 0 !== a && (e = dn(e, 1 / a, r)), e
      );
    }
    function co(e, t, n, r, a) {
      let [i, o, s] = n;
      !(function (e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          n =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          r =
            arguments.length > 3 && void 0 !== arguments[3]
              ? arguments[3]
              : 0.5,
          a = arguments.length > 4 ? arguments[4] : void 0,
          i =
            arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : e,
          o =
            arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : e;
        b.test(t) &&
          ((t = parseFloat(t)), (t = Gt(o.min, o.max, t / 100) - o.min));
        if ("number" !== typeof t) return;
        let s = Gt(i.min, i.max, r);
        e === i && (s -= t),
          (e.min = uo(e.min, t, n, s, a)),
          (e.max = uo(e.max, t, n, s, a));
      })(e, t[i], t[o], t[s], t.scale, r, a);
    }
    const fo = ["x", "scaleX", "originX"],
      ho = ["y", "scaleY", "originY"];
    function po(e, t, n, r) {
      co(e.x, t, fo, n ? n.x : void 0, r ? r.x : void 0),
        co(e.y, t, ho, n ? n.y : void 0, r ? r.y : void 0);
    }
    function mo(e) {
      return 0 === e.translate && 1 === e.scale;
    }
    function go(e) {
      return mo(e.x) && mo(e.y);
    }
    function yo(e, t) {
      return e.min === t.min && e.max === t.max;
    }
    function vo(e, t) {
      return (
        Math.round(e.min) === Math.round(t.min) &&
        Math.round(e.max) === Math.round(t.max)
      );
    }
    function bo(e, t) {
      return vo(e.x, t.x) && vo(e.y, t.y);
    }
    function wo(e) {
      return Ja(e.x) / Ja(e.y);
    }
    function xo(e, t) {
      return (
        e.translate === t.translate &&
        e.scale === t.scale &&
        e.originPoint === t.originPoint
      );
    }
    class ko {
      constructor() {
        this.members = [];
      }
      add(e) {
        Ue(this.members, e);
        for (let t = this.members.length - 1; t >= 0; t--) {
          const n = this.members[t];
          if (n === e || n === this.lead || n === this.prevLead) continue;
          const r = n.instance;
          (r && !1 !== r.isConnected) ||
            n.snapshot ||
            ($e(this.members, n), n.unmount());
        }
        e.scheduleRender();
      }
      remove(e) {
        if (
          ($e(this.members, e),
          e === this.prevLead && (this.prevLead = void 0),
          e === this.lead)
        ) {
          const e = this.members[this.members.length - 1];
          e && this.promote(e);
        }
      }
      relegate(e) {
        for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
          const e = this.members[t];
          if (!1 !== e.isPresent && !1 !== e.instance?.isConnected)
            return this.promote(e), !0;
        }
        return !1;
      }
      promote(e, t) {
        const n = this.lead;
        if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
          n.updateSnapshot(), e.scheduleRender();
          const { layoutDependency: r } = n.options,
            { layoutDependency: a } = e.options;
          (void 0 !== r && r === a) ||
            ((e.resumeFrom = n),
            t && (n.preserveOpacity = !0),
            n.snapshot &&
              ((e.snapshot = n.snapshot),
              (e.snapshot.latestValues = n.animationValues || n.latestValues)),
            e.root?.isUpdating && (e.isLayoutDirty = !0)),
            !1 === e.options.crossfade && n.hide();
        }
      }
      exitAnimationComplete() {
        this.members.forEach((e) => {
          e.options.onExitComplete?.(),
            e.resumingFrom?.options.onExitComplete?.();
        });
      }
      scheduleRender() {
        this.members.forEach((e) => e.instance && e.scheduleRender(!1));
      }
      removeLeadSnapshot() {
        this.lead?.snapshot && (this.lead.snapshot = void 0);
      }
    }
    const So = (e, t) => e.depth - t.depth;
    class Eo {
      constructor() {
        (this.children = []), (this.isDirty = !1);
      }
      add(e) {
        Ue(this.children, e), (this.isDirty = !0);
      }
      remove(e) {
        $e(this.children, e), (this.isDirty = !0);
      }
      forEach(e) {
        this.isDirty && this.children.sort(So),
          (this.isDirty = !1),
          this.children.forEach(e);
      }
    }
    const To = {
        nodes: 0,
        calculatedTargetDeltas: 0,
        calculatedProjections: 0,
      },
      Po = ["", "X", "Y", "Z"];
    let Co = 0;
    function Ao(e, t, n, r) {
      const { latestValues: a } = t;
      a[e] && ((n[e] = a[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
    }
    function No(e) {
      if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
      const { visualElement: t } = e.options;
      if (!t) return;
      const n = br(t);
      if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const { layout: t, layoutId: r } = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", Se, !(t || r));
      }
      const { parent: r } = e;
      r && !r.hasCheckedOptimisedAppear && No(r);
    }
    function Mo(e) {
      let {
        attachResizeListener: t,
        defaultParent: n,
        measureScroll: r,
        checkIsScrollRoot: a,
        resetTransform: o,
      } = e;
      return class {
        constructor() {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : n?.();
          (this.id = Co++),
            (this.animationId = 0),
            (this.animationCommitId = 0),
            (this.children = new Set()),
            (this.options = {}),
            (this.isTreeAnimating = !1),
            (this.isAnimationBlocked = !1),
            (this.isLayoutDirty = !1),
            (this.isProjectionDirty = !1),
            (this.isSharedProjectionDirty = !1),
            (this.isTransformDirty = !1),
            (this.updateManuallyBlocked = !1),
            (this.updateBlockedByResize = !1),
            (this.isUpdating = !1),
            (this.isSVG = !1),
            (this.needsReset = !1),
            (this.shouldResetTransform = !1),
            (this.hasCheckedOptimisedAppear = !1),
            (this.treeScale = { x: 1, y: 1 }),
            (this.eventHandlers = new Map()),
            (this.hasTreeAnimated = !1),
            (this.layoutVersion = 0),
            (this.updateScheduled = !1),
            (this.scheduleUpdate = () => this.update()),
            (this.projectionUpdateScheduled = !1),
            (this.checkUpdateFailed = () => {
              this.isUpdating &&
                ((this.isUpdating = !1), this.clearAllSnapshots());
            }),
            (this.updateProjection = () => {
              (this.projectionUpdateScheduled = !1),
                xe.value &&
                  (To.nodes =
                    To.calculatedTargetDeltas =
                    To.calculatedProjections =
                      0),
                this.nodes.forEach(Ro),
                this.nodes.forEach(Uo),
                this.nodes.forEach($o),
                this.nodes.forEach(zo),
                xe.addProjectionMetrics && xe.addProjectionMetrics(To);
            }),
            (this.resolvedRelativeTargetAt = 0),
            (this.linkedParentVersion = 0),
            (this.hasProjected = !1),
            (this.isVisible = !0),
            (this.animationProgress = 0),
            (this.sharedNodes = new Map()),
            (this.latestValues = e),
            (this.root = t ? t.root || t : this),
            (this.path = t ? [...t.path, t] : []),
            (this.parent = t),
            (this.depth = t ? t.depth + 1 : 0);
          for (let n = 0; n < this.path.length; n++)
            this.path[n].shouldResetTransform = !0;
          this.root === this && (this.nodes = new Eo());
        }
        addEventListener(e, t) {
          return (
            this.eventHandlers.has(e) || this.eventHandlers.set(e, new He()),
            this.eventHandlers.get(e).add(t)
          );
        }
        notifyListeners(e) {
          const t = this.eventHandlers.get(e);
          for (
            var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1;
            a < n;
            a++
          )
            r[a - 1] = arguments[a];
          t && t.notify(...r);
        }
        hasListeners(e) {
          return this.eventHandlers.has(e);
        }
        mount(e) {
          if (this.instance) return;
          var n;
          (this.isSVG = ui(e) && !(ui((n = e)) && "svg" === n.tagName)),
            (this.instance = e);
          const { layoutId: r, layout: a, visualElement: i } = this.options;
          if (
            (i && !i.current && i.mount(e),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (a || r) && (this.isLayoutDirty = !0),
            t)
          ) {
            let n,
              r = 0;
            const a = () => (this.root.updateBlockedByResize = !1);
            Se.read(() => {
              r = window.innerWidth;
            }),
              t(e, () => {
                const e = window.innerWidth;
                e !== r &&
                  ((r = e),
                  (this.root.updateBlockedByResize = !0),
                  n && n(),
                  (n = Gi(a, 250)),
                  qi.hasAnimatedSinceResize &&
                    ((qi.hasAnimatedSinceResize = !1), this.nodes.forEach(Io)));
              });
          }
          r && this.root.registerSharedNode(r, this),
            !1 !== this.options.animate &&
              i &&
              (r || a) &&
              this.addEventListener("didUpdate", (e) => {
                let {
                  delta: t,
                  hasLayoutChanged: n,
                  hasRelativeLayoutChanged: r,
                  layout: a,
                } = e;
                if (this.isTreeAnimationBlocked())
                  return (
                    (this.target = void 0), void (this.relativeTarget = void 0)
                  );
                const o =
                    this.options.transition || i.getDefaultTransition() || Ko,
                  { onLayoutAnimationStart: s, onLayoutAnimationComplete: l } =
                    i.getProps(),
                  u = !this.targetLayout || !bo(this.targetLayout, a),
                  c = !n && r;
                if (
                  this.options.layoutRoot ||
                  this.resumeFrom ||
                  c ||
                  (n && (u || !this.currentAnimation))
                ) {
                  this.resumeFrom &&
                    ((this.resumingFrom = this.resumeFrom),
                    (this.resumingFrom.resumingFrom = void 0));
                  const e = { ...pr(o, "layout"), onPlay: s, onComplete: l };
                  (i.shouldReduceMotion || this.options.layoutRoot) &&
                    ((e.delay = 0), (e.type = !1)),
                    this.startAnimation(e),
                    this.setAnimationOrigin(t, c);
                } else
                  n || Io(this),
                    this.isLead() &&
                      this.options.onExitComplete &&
                      this.options.onExitComplete();
                this.targetLayout = a;
              });
        }
        unmount() {
          this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
          const e = this.getStack();
          e && e.remove(this),
            this.parent && this.parent.children.delete(this),
            (this.instance = void 0),
            this.eventHandlers.clear(),
            Ee(this.updateProjection);
        }
        blockUpdate() {
          this.updateManuallyBlocked = !0;
        }
        unblockUpdate() {
          this.updateManuallyBlocked = !1;
        }
        isUpdateBlocked() {
          return this.updateManuallyBlocked || this.updateBlockedByResize;
        }
        isTreeAnimationBlocked() {
          return (
            this.isAnimationBlocked ||
            (this.parent && this.parent.isTreeAnimationBlocked()) ||
            !1
          );
        }
        startUpdate() {
          this.isUpdateBlocked() ||
            ((this.isUpdating = !0),
            this.nodes && this.nodes.forEach(Ho),
            this.animationId++);
        }
        getTransformTemplate() {
          const { visualElement: e } = this.options;
          return e && e.getProps().transformTemplate;
        }
        willUpdate() {
          let e =
            !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked()))
            return void (
              this.options.onExitComplete && this.options.onExitComplete()
            );
          if (
            (window.MotionCancelOptimisedAnimation &&
              !this.hasCheckedOptimisedAppear &&
              No(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
          )
            return;
          this.isLayoutDirty = !0;
          for (let a = 0; a < this.path.length; a++) {
            const e = this.path[a];
            (e.shouldResetTransform = !0),
              ("string" !== typeof e.latestValues.x &&
                "string" !== typeof e.latestValues.y) ||
                (e.isLayoutDirty = !0),
              e.updateScroll("snapshot"),
              e.options.layoutRoot && e.willUpdate(!1);
          }
          const { layoutId: t, layout: n } = this.options;
          if (void 0 === t && !n) return;
          const r = this.getTransformTemplate();
          (this.prevTransformTemplateValue = r
            ? r(this.latestValues, "")
            : void 0),
            this.updateSnapshot(),
            e && this.notifyListeners("willUpdate");
        }
        update() {
          this.updateScheduled = !1;
          if (this.isUpdateBlocked()) {
            const e = this.updateBlockedByResize;
            return (
              this.unblockUpdate(),
              (this.updateBlockedByResize = !1),
              this.clearAllSnapshots(),
              e && this.nodes.forEach(Fo),
              void this.nodes.forEach(_o)
            );
          }
          if (this.animationId <= this.animationCommitId)
            return void this.nodes.forEach(Oo);
          (this.animationCommitId = this.animationId),
            this.isUpdating
              ? ((this.isUpdating = !1),
                this.nodes.forEach(Vo),
                this.nodes.forEach(Bo),
                this.nodes.forEach(Lo),
                this.nodes.forEach(Do))
              : this.nodes.forEach(Oo),
            this.clearAllSnapshots();
          const e = pt.now();
          (Te.delta = i(0, 1e3 / 60, e - Te.timestamp)),
            (Te.timestamp = e),
            (Te.isProcessing = !0),
            Pe.update.process(Te),
            Pe.preRender.process(Te),
            Pe.render.process(Te),
            (Te.isProcessing = !1);
        }
        didUpdate() {
          this.updateScheduled ||
            ((this.updateScheduled = !0), ct.read(this.scheduleUpdate));
        }
        clearAllSnapshots() {
          this.nodes.forEach(jo), this.sharedNodes.forEach(Wo);
        }
        scheduleUpdateProjection() {
          this.projectionUpdateScheduled ||
            ((this.projectionUpdateScheduled = !0),
            Se.preRender(this.updateProjection, !1, !0));
        }
        scheduleCheckAfterUnmount() {
          Se.postRender(() => {
            this.isLayoutDirty
              ? this.root.didUpdate()
              : this.root.checkUpdateFailed();
          });
        }
        updateSnapshot() {
          !this.snapshot &&
            this.instance &&
            ((this.snapshot = this.measure()),
            !this.snapshot ||
              Ja(this.snapshot.measuredBox.x) ||
              Ja(this.snapshot.measuredBox.y) ||
              (this.snapshot = void 0));
        }
        updateLayout() {
          if (!this.instance) return;
          if (
            (this.updateScroll(),
            (!this.options.alwaysMeasureLayout || !this.isLead()) &&
              !this.isLayoutDirty)
          )
            return;
          if (this.resumeFrom && !this.resumeFrom.instance)
            for (let n = 0; n < this.path.length; n++) {
              this.path[n].updateScroll();
            }
          const e = this.layout;
          (this.layout = this.measure(!1)),
            this.layoutVersion++,
            this.layoutCorrected ||
              (this.layoutCorrected = {
                x: { min: 0, max: 0 },
                y: { min: 0, max: 0 },
              }),
            (this.isLayoutDirty = !1),
            (this.projectionDelta = void 0),
            this.notifyListeners("measure", this.layout.layoutBox);
          const { visualElement: t } = this.options;
          t &&
            t.notify(
              "LayoutMeasure",
              this.layout.layoutBox,
              e ? e.layoutBox : void 0
            );
        }
        updateScroll() {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "measure",
            t = Boolean(this.options.layoutScroll && this.instance);
          if (
            (this.scroll &&
              this.scroll.animationId === this.root.animationId &&
              this.scroll.phase === e &&
              (t = !1),
            t && this.instance)
          ) {
            const t = a(this.instance);
            this.scroll = {
              animationId: this.root.animationId,
              phase: e,
              isRoot: t,
              offset: r(this.instance),
              wasRoot: this.scroll ? this.scroll.isRoot : t,
            };
          }
        }
        resetTransform() {
          if (!o) return;
          const e =
              this.isLayoutDirty ||
              this.shouldResetTransform ||
              this.options.alwaysMeasureLayout,
            t = this.projectionDelta && !go(this.projectionDelta),
            n = this.getTransformTemplate(),
            r = n ? n(this.latestValues, "") : void 0,
            a = r !== this.prevTransformTemplateValue;
          e &&
            this.instance &&
            (t || ln(this.latestValues) || a) &&
            (o(this.instance, r),
            (this.shouldResetTransform = !1),
            this.scheduleRender());
        }
        measure() {
          let e =
            !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          const t = this.measurePageBox();
          let n = this.removeElementScroll(t);
          var r;
          return (
            e && (n = this.removeTransform(n)),
            Zo((r = n).x),
            Zo(r.y),
            {
              animationId: this.root.animationId,
              measuredBox: t,
              layoutBox: n,
              latestValues: {},
              source: this.id,
            }
          );
        }
        measurePageBox() {
          const { visualElement: e } = this.options;
          if (!e) return { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
          const t = e.measureViewportBox();
          if (!(this.scroll?.wasRoot || this.path.some(es))) {
            const { scroll: e } = this.root;
            e && (yn(t.x, e.offset.x), yn(t.y, e.offset.y));
          }
          return t;
        }
        removeElementScroll(e) {
          const t = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
          if ((so(t, e), this.scroll?.wasRoot)) return t;
          for (let n = 0; n < this.path.length; n++) {
            const r = this.path[n],
              { scroll: a, options: i } = r;
            r !== this.root &&
              a &&
              i.layoutScroll &&
              (a.wasRoot && so(t, e), yn(t.x, a.offset.x), yn(t.y, a.offset.y));
          }
          return t;
        }
        applyTransform(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const n = (arguments.length > 2 ? arguments[2] : void 0) || {
            x: { min: 0, max: 0 },
            y: { min: 0, max: 0 },
          };
          so(n, e);
          for (let r = 0; r < this.path.length; r++) {
            const e = this.path[r];
            !t &&
              e.options.layoutScroll &&
              e.scroll &&
              e !== e.root &&
              (yn(n.x, -e.scroll.offset.x), yn(n.y, -e.scroll.offset.y)),
              ln(e.latestValues) && wn(n, e.latestValues, e.layout?.layoutBox);
          }
          return (
            ln(this.latestValues) &&
              wn(n, this.latestValues, this.layout?.layoutBox),
            n
          );
        }
        removeTransform(e) {
          const t = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
          so(t, e);
          for (let n = 0; n < this.path.length; n++) {
            const e = this.path[n];
            if (!ln(e.latestValues)) continue;
            let r;
            e.instance &&
              (sn(e.latestValues) && e.updateSnapshot(),
              (r = $()),
              so(r, e.measurePageBox())),
              po(t, e.latestValues, e.snapshot?.layoutBox, r);
          }
          return ln(this.latestValues) && po(t, this.latestValues), t;
        }
        setTargetDelta(e) {
          (this.targetDelta = e),
            this.root.scheduleUpdateProjection(),
            (this.isProjectionDirty = !0);
        }
        setOptions(e) {
          this.options = {
            ...this.options,
            ...e,
            crossfade: void 0 === e.crossfade || e.crossfade,
          };
        }
        clearMeasurements() {
          (this.scroll = void 0),
            (this.layout = void 0),
            (this.snapshot = void 0),
            (this.prevTransformTemplateValue = void 0),
            (this.targetDelta = void 0),
            (this.target = void 0),
            (this.isLayoutDirty = !1);
        }
        forceRelativeParentToResolveTarget() {
          this.relativeParent &&
            this.relativeParent.resolvedRelativeTargetAt !== Te.timestamp &&
            this.relativeParent.resolveTargetDelta(!0);
        }
        resolveTargetDelta() {
          let e =
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const t = this.getLead();
          this.isProjectionDirty ||
            (this.isProjectionDirty = t.isProjectionDirty),
            this.isTransformDirty ||
              (this.isTransformDirty = t.isTransformDirty),
            this.isSharedProjectionDirty ||
              (this.isSharedProjectionDirty = t.isSharedProjectionDirty);
          const n = Boolean(this.resumingFrom) || this !== t;
          if (
            !(
              e ||
              (n && this.isSharedProjectionDirty) ||
              this.isProjectionDirty ||
              this.parent?.isProjectionDirty ||
              this.attemptToResolveRelativeTarget ||
              this.root.updateBlockedByResize
            )
          )
            return;
          const { layout: r, layoutId: a } = this.options;
          if (!this.layout || (!r && !a)) return;
          this.resolvedRelativeTargetAt = Te.timestamp;
          const i = this.getClosestProjectingParent();
          var o, s, l, u;
          (i &&
            this.linkedParentVersion !== i.layoutVersion &&
            !i.options.layoutRoot &&
            this.removeRelativeTarget(),
          this.targetDelta ||
            this.relativeTarget ||
            (!1 !== this.options.layoutAnchor && i && i.layout
              ? this.createRelativeTarget(
                  i,
                  this.layout.layoutBox,
                  i.layout.layoutBox
                )
              : this.removeRelativeTarget()),
          this.relativeTarget || this.targetDelta) &&
            (this.target ||
              ((this.target = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } }),
              (this.targetWithTransforms = {
                x: { min: 0, max: 0 },
                y: { min: 0, max: 0 },
              })),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                (o = this.target),
                (s = this.relativeTarget),
                (l = this.relativeParent.target),
                (u = this.options.layoutAnchor || void 0),
                ni(o.x, s.x, l.x, u?.x),
                ni(o.y, s.y, l.y, u?.y))
              : this.targetDelta
              ? (Boolean(this.resumingFrom)
                  ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                  : so(this.target, this.layout.layoutBox),
                pn(this.target, this.targetDelta))
              : so(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget &&
              ((this.attemptToResolveRelativeTarget = !1),
              !1 !== this.options.layoutAnchor &&
              i &&
              Boolean(i.resumingFrom) === Boolean(this.resumingFrom) &&
              !i.options.layoutScroll &&
              i.target &&
              1 !== this.animationProgress
                ? this.createRelativeTarget(i, this.target, i.target)
                : (this.relativeParent = this.relativeTarget = void 0)),
            xe.value && To.calculatedTargetDeltas++);
        }
        getClosestProjectingParent() {
          if (
            this.parent &&
            !sn(this.parent.latestValues) &&
            !un(this.parent.latestValues)
          )
            return this.parent.isProjecting()
              ? this.parent
              : this.parent.getClosestProjectingParent();
        }
        isProjecting() {
          return Boolean(
            (this.relativeTarget ||
              this.targetDelta ||
              this.options.layoutRoot) &&
              this.layout
          );
        }
        createRelativeTarget(e, t, n) {
          (this.relativeParent = e),
            (this.linkedParentVersion = e.layoutVersion),
            this.forceRelativeParentToResolveTarget(),
            (this.relativeTarget = {
              x: { min: 0, max: 0 },
              y: { min: 0, max: 0 },
            }),
            (this.relativeTargetOrigin = {
              x: { min: 0, max: 0 },
              y: { min: 0, max: 0 },
            }),
            ai(
              this.relativeTargetOrigin,
              t,
              n,
              this.options.layoutAnchor || void 0
            ),
            so(this.relativeTarget, this.relativeTargetOrigin);
        }
        removeRelativeTarget() {
          this.relativeParent = this.relativeTarget = void 0;
        }
        calcProjection() {
          const e = this.getLead(),
            t = Boolean(this.resumingFrom) || this !== e;
          let n = !0;
          if (
            ((this.isProjectionDirty || this.parent?.isProjectionDirty) &&
              (n = !1),
            t &&
              (this.isSharedProjectionDirty || this.isTransformDirty) &&
              (n = !1),
            this.resolvedRelativeTargetAt === Te.timestamp && (n = !1),
            n)
          )
            return;
          const { layout: r, layoutId: a } = this.options;
          if (
            ((this.isTreeAnimating = Boolean(
              (this.parent && this.parent.isTreeAnimating) ||
                this.currentAnimation ||
                this.pendingAnimation
            )),
            this.isTreeAnimating ||
              (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || (!r && !a))
          )
            return;
          so(this.layoutCorrected, this.layout.layoutBox);
          const i = this.treeScale.x,
            o = this.treeScale.y;
          !(function (e, t, n) {
            let r =
              arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const a = n.length;
            if (!a) return;
            let i, o;
            t.x = t.y = 1;
            for (let s = 0; s < a; s++) {
              (i = n[s]), (o = i.projectionDelta);
              const { visualElement: a } = i.options;
              (a && a.props.style && "contents" === a.props.style.display) ||
                (r &&
                  i.options.layoutScroll &&
                  i.scroll &&
                  i !== i.root &&
                  (yn(e.x, -i.scroll.offset.x), yn(e.y, -i.scroll.offset.y)),
                o && ((t.x *= o.x.scale), (t.y *= o.y.scale), pn(e, o)),
                r &&
                  ln(i.latestValues) &&
                  wn(e, i.latestValues, i.layout?.layoutBox));
            }
            t.x < gn && t.x > mn && (t.x = 1),
              t.y < gn && t.y > mn && (t.y = 1);
          })(this.layoutCorrected, this.treeScale, this.path, t),
            !e.layout ||
              e.target ||
              (1 === this.treeScale.x && 1 === this.treeScale.y) ||
              ((e.target = e.layout.layoutBox),
              (e.targetWithTransforms = {
                x: { min: 0, max: 0 },
                y: { min: 0, max: 0 },
              }));
          const { target: s } = e;
          s
            ? (this.projectionDelta && this.prevProjectionDelta
                ? (lo(this.prevProjectionDelta.x, this.projectionDelta.x),
                  lo(this.prevProjectionDelta.y, this.projectionDelta.y))
                : this.createProjectionDeltas(),
              ti(
                this.projectionDelta,
                this.layoutCorrected,
                s,
                this.latestValues
              ),
              (this.treeScale.x === i &&
                this.treeScale.y === o &&
                xo(this.projectionDelta.x, this.prevProjectionDelta.x) &&
                xo(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
                ((this.hasProjected = !0),
                this.scheduleRender(),
                this.notifyListeners("projectionUpdate", s)),
              xe.value && To.calculatedProjections++)
            : this.prevProjectionDelta &&
              (this.createProjectionDeltas(), this.scheduleRender());
        }
        hide() {
          this.isVisible = !1;
        }
        show() {
          this.isVisible = !0;
        }
        scheduleRender() {
          let e =
            !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if ((this.options.visualElement?.scheduleRender(), e)) {
            const e = this.getStack();
            e && e.scheduleRender();
          }
          this.resumingFrom &&
            !this.resumingFrom.instance &&
            (this.resumingFrom = void 0);
        }
        createProjectionDeltas() {
          (this.prevProjectionDelta = {
            x: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
            y: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
          }),
            (this.projectionDelta = {
              x: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
              y: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
            }),
            (this.projectionDeltaWithTransform = {
              x: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
              y: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
            });
        }
        setAnimationOrigin(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const n = this.snapshot,
            r = n ? n.latestValues : {},
            a = { ...this.latestValues },
            i = {
              x: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
              y: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
            };
          (this.relativeParent && this.relativeParent.options.layoutRoot) ||
            (this.relativeTarget = this.relativeTargetOrigin = void 0),
            (this.attemptToResolveRelativeTarget = !t);
          const o = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } },
            s =
              (n ? n.source : void 0) !==
              (this.layout ? this.layout.source : void 0),
            l = this.getStack(),
            u = !l || l.members.length <= 1,
            c = Boolean(
              s && !u && !0 === this.options.crossfade && !this.path.some(Xo)
            );
          let d;
          (this.animationProgress = 0),
            (this.mixTargetDelta = (t) => {
              const n = t / 1e3;
              var l, f, h, p, m, g;
              qo(i.x, e.x, n),
                qo(i.y, e.y, n),
                this.setTargetDelta(i),
                this.relativeTarget &&
                  this.relativeTargetOrigin &&
                  this.layout &&
                  this.relativeParent &&
                  this.relativeParent.layout &&
                  (ai(
                    o,
                    this.layout.layoutBox,
                    this.relativeParent.layout.layoutBox,
                    this.options.layoutAnchor || void 0
                  ),
                  (h = this.relativeTarget),
                  (p = this.relativeTargetOrigin),
                  (m = o),
                  (g = n),
                  Yo(h.x, p.x, m.x, g),
                  Yo(h.y, p.y, m.y, g),
                  d &&
                    ((l = this.relativeTarget),
                    (f = d),
                    yo(l.x, f.x) && yo(l.y, f.y)) &&
                    (this.isProjectionDirty = !1),
                  d || (d = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } }),
                  so(d, this.relativeTarget)),
                s &&
                  ((this.animationValues = a),
                  (function (e, t, n, r, a, i) {
                    a
                      ? ((e.opacity = Gt(0, n.opacity ?? 1, ro(r))),
                        (e.opacityExit = Gt(t.opacity ?? 1, 0, ao(r))))
                      : i &&
                        (e.opacity = Gt(t.opacity ?? 1, n.opacity ?? 1, r));
                    for (let o = 0; o < Ji; o++) {
                      const a = Zi[o];
                      let i = no(t, a),
                        s = no(n, a);
                      (void 0 === i && void 0 === s) ||
                        (i || (i = 0),
                        s || (s = 0),
                        0 === i || 0 === s || to(i) === to(s)
                          ? ((e[a] = Math.max(Gt(eo(i), eo(s), r), 0)),
                            (b.test(s) || b.test(i)) && (e[a] += "%"))
                          : (e[a] = s));
                    }
                    (t.rotate || n.rotate) &&
                      (e.rotate = Gt(t.rotate || 0, n.rotate || 0, r));
                  })(a, r, this.latestValues, n, c, u)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                (this.animationProgress = n);
            }),
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
        }
        startAnimation(e) {
          this.notifyListeners("animationStart"),
            this.currentAnimation?.stop(),
            this.resumingFrom?.currentAnimation?.stop(),
            this.pendingAnimation &&
              (Ee(this.pendingAnimation), (this.pendingAnimation = void 0)),
            (this.pendingAnimation = Se.update(() => {
              (qi.hasAnimatedSinceResize = !0),
                Je.layout++,
                this.motionValue || (this.motionValue = vt(0)),
                this.motionValue.jump(0, !1),
                (this.currentAnimation = (function (e, t, n) {
                  const r = H(e) ? e : vt(e);
                  return r.start(Ra("", r, t, n)), r.animation;
                })(this.motionValue, [0, 1e3], {
                  ...e,
                  velocity: 0,
                  isSync: !0,
                  onUpdate: (t) => {
                    this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
                  },
                  onStop: () => {
                    Je.layout--;
                  },
                  onComplete: () => {
                    Je.layout--,
                      e.onComplete && e.onComplete(),
                      this.completeAnimation();
                  },
                })),
                this.resumingFrom &&
                  (this.resumingFrom.currentAnimation = this.currentAnimation),
                (this.pendingAnimation = void 0);
            }));
        }
        completeAnimation() {
          this.resumingFrom &&
            ((this.resumingFrom.currentAnimation = void 0),
            (this.resumingFrom.preserveOpacity = void 0));
          const e = this.getStack();
          e && e.exitAnimationComplete(),
            (this.resumingFrom =
              this.currentAnimation =
              this.animationValues =
                void 0),
            this.notifyListeners("animationComplete");
        }
        finishAnimation() {
          this.currentAnimation &&
            (this.mixTargetDelta && this.mixTargetDelta(1e3),
            this.currentAnimation.stop()),
            this.completeAnimation();
        }
        applyTransformsToTarget() {
          const e = this.getLead();
          let {
            targetWithTransforms: t,
            target: n,
            layout: r,
            latestValues: a,
          } = e;
          if (t && n && r) {
            if (
              this !== e &&
              this.layout &&
              r &&
              Jo(this.options.animationType, this.layout.layoutBox, r.layoutBox)
            ) {
              n = this.target || {
                x: { min: 0, max: 0 },
                y: { min: 0, max: 0 },
              };
              const t = Ja(this.layout.layoutBox.x);
              (n.x.min = e.target.x.min), (n.x.max = n.x.min + t);
              const r = Ja(this.layout.layoutBox.y);
              (n.y.min = e.target.y.min), (n.y.max = n.y.min + r);
            }
            so(t, n),
              wn(t, a),
              ti(this.projectionDeltaWithTransform, this.layoutCorrected, t, a);
          }
        }
        registerSharedNode(e, t) {
          this.sharedNodes.has(e) || this.sharedNodes.set(e, new ko());
          this.sharedNodes.get(e).add(t);
          const n = t.options.initialPromotionConfig;
          t.promote({
            transition: n ? n.transition : void 0,
            preserveFollowOpacity:
              n && n.shouldPreserveFollowOpacity
                ? n.shouldPreserveFollowOpacity(t)
                : void 0,
          });
        }
        isLead() {
          const e = this.getStack();
          return !e || e.lead === this;
        }
        getLead() {
          const { layoutId: e } = this.options;
          return (e && this.getStack()?.lead) || this;
        }
        getPrevLead() {
          const { layoutId: e } = this.options;
          return e ? this.getStack()?.prevLead : void 0;
        }
        getStack() {
          const { layoutId: e } = this.options;
          if (e) return this.root.sharedNodes.get(e);
        }
        promote() {
          let {
            needsReset: e,
            transition: t,
            preserveFollowOpacity: n,
          } = arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : {};
          const r = this.getStack();
          r && r.promote(this, n),
            e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
            t && this.setOptions({ transition: t });
        }
        relegate() {
          const e = this.getStack();
          return !!e && e.relegate(this);
        }
        resetSkewAndRotation() {
          const { visualElement: e } = this.options;
          if (!e) return;
          let t = !1;
          const { latestValues: n } = e;
          if (
            ((n.z ||
              n.rotate ||
              n.rotateX ||
              n.rotateY ||
              n.rotateZ ||
              n.skewX ||
              n.skewY) &&
              (t = !0),
            !t)
          )
            return;
          const r = {};
          n.z && Ao("z", e, r, this.animationValues);
          for (let a = 0; a < Po.length; a++)
            Ao(`rotate${Po[a]}`, e, r, this.animationValues),
              Ao(`skew${Po[a]}`, e, r, this.animationValues);
          e.render();
          for (const a in r)
            e.setStaticValue(a, r[a]),
              this.animationValues && (this.animationValues[a] = r[a]);
          e.scheduleRender();
        }
        applyProjectionStyles(e, t) {
          if (!this.instance || this.isSVG) return;
          if (!this.isVisible) return void (e.visibility = "hidden");
          const n = this.getTransformTemplate();
          if (this.needsReset)
            return (
              (this.needsReset = !1),
              (e.visibility = ""),
              (e.opacity = ""),
              (e.pointerEvents = Hn(t?.pointerEvents) || ""),
              void (e.transform = n ? n(this.latestValues, "") : "none")
            );
          const r = this.getLead();
          if (!this.projectionDelta || !this.layout || !r.target)
            return (
              this.options.layoutId &&
                ((e.opacity =
                  void 0 !== this.latestValues.opacity
                    ? this.latestValues.opacity
                    : 1),
                (e.pointerEvents = Hn(t?.pointerEvents) || "")),
              void (
                this.hasProjected &&
                !ln(this.latestValues) &&
                ((e.transform = n ? n({}, "") : "none"),
                (this.hasProjected = !1))
              )
            );
          e.visibility = "";
          const a = r.animationValues || r.latestValues;
          this.applyTransformsToTarget();
          let i = (function (e, t, n) {
            let r = "";
            const a = e.x.translate / t.x,
              i = e.y.translate / t.y,
              o = n?.z || 0;
            if (
              ((a || i || o) && (r = `translate3d(${a}px, ${i}px, ${o}px) `),
              (1 === t.x && 1 === t.y) ||
                (r += `scale(${1 / t.x}, ${1 / t.y}) `),
              n)
            ) {
              const {
                transformPerspective: e,
                rotate: t,
                rotateX: a,
                rotateY: i,
                skewX: o,
                skewY: s,
              } = n;
              e && (r = `perspective(${e}px) ${r}`),
                t && (r += `rotate(${t}deg) `),
                a && (r += `rotateX(${a}deg) `),
                i && (r += `rotateY(${i}deg) `),
                o && (r += `skewX(${o}deg) `),
                s && (r += `skewY(${s}deg) `);
            }
            const s = e.x.scale * t.x,
              l = e.y.scale * t.y;
            return (
              (1 === s && 1 === l) || (r += `scale(${s}, ${l})`), r || "none"
            );
          })(this.projectionDeltaWithTransform, this.treeScale, a);
          n && (i = n(a, i)), (e.transform = i);
          const { x: o, y: s } = this.projectionDelta;
          (e.transformOrigin = `${100 * o.origin}% ${100 * s.origin}% 0`),
            r.animationValues
              ? (e.opacity =
                  r === this
                    ? a.opacity ?? this.latestValues.opacity ?? 1
                    : this.preserveOpacity
                    ? this.latestValues.opacity
                    : a.opacityExit)
              : (e.opacity =
                  r === this
                    ? void 0 !== a.opacity
                      ? a.opacity
                      : ""
                    : void 0 !== a.opacityExit
                    ? a.opacityExit
                    : 0);
          for (const l in Jt) {
            if (void 0 === a[l]) continue;
            const { correct: t, applyTo: n, isCSSVariable: o } = Jt[l],
              s = "none" === i ? a[l] : t(a[l], r);
            if (n) {
              const t = n.length;
              for (let r = 0; r < t; r++) e[n[r]] = s;
            } else
              o
                ? (this.options.visualElement.renderState.vars[l] = s)
                : (e[l] = s);
          }
          this.options.layoutId &&
            (e.pointerEvents =
              r === this ? Hn(t?.pointerEvents) || "" : "none");
        }
        clearSnapshot() {
          this.resumeFrom = this.snapshot = void 0;
        }
        resetTree() {
          this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
            this.root.nodes.forEach(_o),
            this.root.sharedNodes.clear();
        }
      };
    }
    function Lo(e) {
      e.updateLayout();
    }
    function Do(e) {
      const t = e.resumeFrom?.snapshot || e.snapshot;
      if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const { layoutBox: n, measuredBox: r } = e.layout,
          { animationType: a } = e.options,
          i = t.source !== e.layout.source;
        if ("size" === a)
          Za((e) => {
            const r = i ? t.measuredBox[e] : t.layoutBox[e],
              a = Ja(r);
            (r.min = n[e].min), (r.max = r.min + a);
          });
        else if ("x" === a || "y" === a) {
          const e = "x" === a ? "y" : "x";
          oo(i ? t.measuredBox[e] : t.layoutBox[e], n[e]);
        } else
          Jo(a, t.layoutBox, n) &&
            Za((r) => {
              const a = i ? t.measuredBox[r] : t.layoutBox[r],
                o = Ja(n[r]);
              (a.max = a.min + o),
                e.relativeTarget &&
                  !e.currentAnimation &&
                  ((e.isProjectionDirty = !0),
                  (e.relativeTarget[r].max = e.relativeTarget[r].min + o));
            });
        const o = {
          x: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
          y: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
        };
        ti(o, n, t.layoutBox);
        const s = {
          x: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
          y: { translate: 0, scale: 1, origin: 0, originPoint: 0 },
        };
        i
          ? ti(s, e.applyTransform(r, !0), t.measuredBox)
          : ti(s, n, t.layoutBox);
        const l = !go(o);
        let u = !1;
        if (!e.resumeFrom) {
          const r = e.getClosestProjectingParent();
          if (r && !r.resumeFrom) {
            const { snapshot: a, layout: i } = r;
            if (a && i) {
              const o = e.options.layoutAnchor || void 0,
                s = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
              ai(s, t.layoutBox, a.layoutBox, o);
              const l = { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
              ai(l, n, i.layoutBox, o),
                bo(s, l) || (u = !0),
                r.options.layoutRoot &&
                  ((e.relativeTarget = l),
                  (e.relativeTargetOrigin = s),
                  (e.relativeParent = r));
            }
          }
        }
        e.notifyListeners("didUpdate", {
          layout: n,
          snapshot: t,
          delta: s,
          layoutDelta: o,
          hasLayoutChanged: l,
          hasRelativeLayoutChanged: u,
        });
      } else if (e.isLead()) {
        const { onExitComplete: t } = e.options;
        t && t();
      }
      e.options.transition = void 0;
    }
    function Ro(e) {
      xe.value && To.nodes++,
        e.parent &&
          (e.isProjecting() ||
            (e.isProjectionDirty = e.parent.isProjectionDirty),
          e.isSharedProjectionDirty ||
            (e.isSharedProjectionDirty = Boolean(
              e.isProjectionDirty ||
                e.parent.isProjectionDirty ||
                e.parent.isSharedProjectionDirty
            )),
          e.isTransformDirty ||
            (e.isTransformDirty = e.parent.isTransformDirty));
    }
    function zo(e) {
      e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
    }
    function jo(e) {
      e.clearSnapshot();
    }
    function _o(e) {
      e.clearMeasurements();
    }
    function Fo(e) {
      (e.isLayoutDirty = !0), e.updateLayout();
    }
    function Oo(e) {
      e.isLayoutDirty = !1;
    }
    function Vo(e) {
      e.isAnimationBlocked &&
        e.layout &&
        !e.isLayoutDirty &&
        ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
    }
    function Bo(e) {
      const { visualElement: t } = e.options;
      t &&
        t.getProps().onBeforeLayoutMeasure &&
        t.notify("BeforeLayoutMeasure"),
        e.resetTransform();
    }
    function Io(e) {
      e.finishAnimation(),
        (e.targetDelta = e.relativeTarget = e.target = void 0),
        (e.isProjectionDirty = !0);
    }
    function Uo(e) {
      e.resolveTargetDelta();
    }
    function $o(e) {
      e.calcProjection();
    }
    function Ho(e) {
      e.resetSkewAndRotation();
    }
    function Wo(e) {
      e.removeLeadSnapshot();
    }
    function qo(e, t, n) {
      (e.translate = Gt(t.translate, 0, n)),
        (e.scale = Gt(t.scale, 1, n)),
        (e.origin = t.origin),
        (e.originPoint = t.originPoint);
    }
    function Yo(e, t, n, r) {
      (e.min = Gt(t.min, n.min, r)), (e.max = Gt(t.max, n.max, r));
    }
    function Xo(e) {
      return e.animationValues && void 0 !== e.animationValues.opacityExit;
    }
    const Ko = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
      Qo = (e) =>
        "undefined" !== typeof navigator &&
        navigator.userAgent &&
        navigator.userAgent.toLowerCase().includes(e),
      Go = Qo("applewebkit/") && !Qo("chrome/") ? Math.round : ve;
    function Zo(e) {
      (e.min = Go(e.min)), (e.max = Go(e.max));
    }
    function Jo(e, t, n) {
      return (
        "position" === e ||
        ("preserve-aspect" === e &&
          ((r = wo(t)), (a = wo(n)), (i = 0.2), !(Math.abs(r - a) <= i)))
      );
      var r, a, i;
    }
    function es(e) {
      return e !== e.root && e.scroll?.wasRoot;
    }
    const ts = Mo({
        attachResizeListener: (e, t) => si(e, "resize", t),
        measureScroll: () => ({
          x:
            document.documentElement.scrollLeft ||
            document.body?.scrollLeft ||
            0,
          y:
            document.documentElement.scrollTop || document.body?.scrollTop || 0,
        }),
        checkIsScrollRoot: () => !0,
      }),
      ns = { current: void 0 },
      rs = Mo({
        measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
        defaultParent: () => {
          if (!ns.current) {
            const e = new ts({});
            e.mount(window),
              e.setOptions({ layoutScroll: !0 }),
              (ns.current = e);
          }
          return ns.current;
        },
        resetTransform: (e, t) => {
          e.style.transform = void 0 !== t ? t : "none";
        },
        checkIsScrollRoot: (e) =>
          Boolean("fixed" === window.getComputedStyle(e).position),
      }),
      as = {
        pan: {
          Feature: class extends dr {
            constructor() {
              super(...arguments), (this.removePointerDownListener = ve);
            }
            onPointerDown(e) {
              this.session = new Ni(e, this.createPanHandlers(), {
                transformPagePoint: this.node.getTransformPagePoint(),
                contextWindow: Pi(this.node),
              });
            }
            createPanHandlers() {
              const {
                onPanSessionStart: e,
                onPanStart: t,
                onPan: n,
                onPanEnd: r,
              } = this.node.getProps();
              return {
                onSessionStart: Wi(e),
                onStart: Wi(t),
                onMove: Wi(n),
                onEnd: (e, t) => {
                  delete this.session, r && Se.postRender(() => r(e, t));
                },
              };
            }
            mount() {
              this.removePointerDownListener = Ti(
                this.node.current,
                "pointerdown",
                (e) => this.onPointerDown(e)
              );
            }
            update() {
              this.session &&
                this.session.updateHandlers(this.createPanHandlers());
            }
            unmount() {
              this.removePointerDownListener(),
                this.session && this.session.end();
            }
          },
        },
        drag: {
          Feature: class extends dr {
            constructor(e) {
              super(e),
                (this.removeGroupControls = ve),
                (this.removeListeners = ve),
                (this.controls = new Ui(e));
            }
            mount() {
              const { dragControls: e } = this.node.getProps();
              e && (this.removeGroupControls = e.subscribe(this.controls)),
                (this.removeListeners = this.controls.addListeners() || ve);
            }
            update() {
              const { dragControls: e } = this.node.getProps(),
                { dragControls: t } = this.node.prevProps || {};
              e !== t &&
                (this.removeGroupControls(),
                e && (this.removeGroupControls = e.subscribe(this.controls)));
            }
            unmount() {
              this.removeGroupControls(),
                this.removeListeners(),
                this.controls.isDragging || this.controls.endPanSession();
            }
          },
          ProjectionNode: rs,
          MeasureLayout: Qi,
        },
      };
    function is(e, t) {
      const n = ci(e),
        r = new AbortController();
      return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
    }
    function os(e, t) {
      let n =
        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [r, a, i] = is(e, n);
      return (
        r.forEach((e) => {
          let n,
            r = !1,
            i = !1;
          const o = (t) => {
              n && (n(t), (n = void 0)),
                e.removeEventListener("pointerleave", l);
            },
            s = (e) => {
              (r = !1),
                window.removeEventListener("pointerup", s),
                window.removeEventListener("pointercancel", s),
                i && ((i = !1), o(e));
            },
            l = (e) => {
              "touch" !== e.pointerType && (r ? (i = !0) : o(e));
            };
          e.addEventListener(
            "pointerenter",
            (r) => {
              if ("touch" === r.pointerType || Ga()) return;
              i = !1;
              const o = t(e, r);
              "function" === typeof o &&
                ((n = o), e.addEventListener("pointerleave", l, a));
            },
            a
          ),
            e.addEventListener(
              "pointerdown",
              () => {
                (r = !0),
                  window.addEventListener("pointerup", s, a),
                  window.addEventListener("pointercancel", s, a);
              },
              a
            );
        }),
        i
      );
    }
    function ss(e, t, n) {
      const { props: r } = e;
      e.animationState &&
        r.whileHover &&
        e.animationState.setActive("whileHover", "Start" === n);
      const a = r["onHover" + n];
      a && Se.postRender(() => a(t, Ei(t)));
    }
    function ls(e) {
      return li(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
    }
    const us = (e, t) => !!t && (e === t || us(e, t.parentElement)),
      cs = new WeakSet();
    function ds(e) {
      return (t) => {
        "Enter" === t.key && e(t);
      };
    }
    function fs(e, t) {
      e.dispatchEvent(
        new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 })
      );
    }
    function hs(e) {
      return Si(e) && !Ga();
    }
    const ps = new WeakSet();
    function ms(e, t) {
      let n =
        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [r, a, i] = is(e, n),
        o = (e) => {
          const r = e.currentTarget;
          if (!hs(e)) return;
          if (ps.has(e)) return;
          cs.add(r), n.stopPropagation && ps.add(e);
          const i = t(r, e),
            o = (e, t) => {
              window.removeEventListener("pointerup", s),
                window.removeEventListener("pointercancel", l),
                cs.has(r) && cs.delete(r),
                hs(e) && "function" === typeof i && i(e, { success: t });
            },
            s = (e) => {
              o(
                e,
                r === window ||
                  r === document ||
                  n.useGlobalTarget ||
                  us(r, e.target)
              );
            },
            l = (e) => {
              o(e, !1);
            };
          window.addEventListener("pointerup", s, a),
            window.addEventListener("pointercancel", l, a);
        };
      return (
        r.forEach((e) => {
          var t;
          (n.useGlobalTarget ? window : e).addEventListener(
            "pointerdown",
            o,
            a
          ),
            ls(e) &&
              (e.addEventListener("focus", (e) =>
                ((e, t) => {
                  const n = e.currentTarget;
                  if (!n) return;
                  const r = ds(() => {
                    if (cs.has(n)) return;
                    fs(n, "down");
                    const e = ds(() => {
                      fs(n, "up");
                    });
                    n.addEventListener("keyup", e, t),
                      n.addEventListener("blur", () => fs(n, "cancel"), t);
                  });
                  n.addEventListener("keydown", r, t),
                    n.addEventListener(
                      "blur",
                      () => n.removeEventListener("keydown", r),
                      t
                    );
                })(e, a)
              ),
              (t = e),
              ii.has(t.tagName) ||
                !0 === t.isContentEditable ||
                e.hasAttribute("tabindex") ||
                (e.tabIndex = 0));
        }),
        i
      );
    }
    function gs(e, t, n) {
      const { props: r } = e;
      if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
      e.animationState &&
        r.whileTap &&
        e.animationState.setActive("whileTap", "Start" === n);
      const a = r["onTap" + ("End" === n ? "" : n)];
      a && Se.postRender(() => a(t, Ei(t)));
    }
    const ys = new WeakMap(),
      vs = new WeakMap(),
      bs = (e) => {
        const t = ys.get(e.target);
        t && t(e);
      },
      ws = (e) => {
        e.forEach(bs);
      };
    function xs(e, t, n) {
      const r = (function (e) {
        let { root: t, ...n } = e;
        const r = t || document;
        vs.has(r) || vs.set(r, {});
        const a = vs.get(r),
          i = JSON.stringify(n);
        return (
          a[i] || (a[i] = new IntersectionObserver(ws, { root: t, ...n })), a[i]
        );
      })(t);
      return (
        ys.set(e, n),
        r.observe(e),
        () => {
          ys.delete(e), r.unobserve(e);
        }
      );
    }
    const ks = { some: 0, all: 1 };
    const Ss = {
        inView: {
          Feature: class extends dr {
            constructor() {
              super(...arguments),
                (this.hasEnteredView = !1),
                (this.isInView = !1);
            }
            startObserver() {
              this.stopObserver?.();
              const { viewport: e = {} } = this.node.getProps(),
                { root: t, margin: n, amount: r = "some", once: a } = e,
                i = {
                  root: t ? t.current : void 0,
                  rootMargin: n,
                  threshold: "number" === typeof r ? r : ks[r],
                };
              this.stopObserver = xs(this.node.current, i, (e) => {
                const { isIntersecting: t } = e;
                if (this.isInView === t) return;
                if (((this.isInView = t), a && !t && this.hasEnteredView))
                  return;
                t && (this.hasEnteredView = !0),
                  this.node.animationState &&
                    this.node.animationState.setActive("whileInView", t);
                const { onViewportEnter: n, onViewportLeave: r } =
                    this.node.getProps(),
                  i = t ? n : r;
                i && i(e);
              });
            }
            mount() {
              this.startObserver();
            }
            update() {
              if ("undefined" === typeof IntersectionObserver) return;
              const { props: e, prevProps: t } = this.node,
                n = ["amount", "margin", "root"].some(
                  (function (e) {
                    let { viewport: t = {} } = e,
                      { viewport: n = {} } =
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : {};
                    return (e) => t[e] !== n[e];
                  })(e, t)
                );
              n && this.startObserver();
            }
            unmount() {
              this.stopObserver?.(),
                (this.hasEnteredView = !1),
                (this.isInView = !1);
            }
          },
        },
        tap: {
          Feature: class extends dr {
            mount() {
              const { current: e } = this.node;
              if (!e) return;
              const { globalTapTarget: t, propagate: n } = this.node.props;
              this.unmount = ms(
                e,
                (e, t) => (
                  gs(this.node, t, "Start"),
                  (e, t) => {
                    let { success: n } = t;
                    return gs(this.node, e, n ? "End" : "Cancel");
                  }
                ),
                { useGlobalTarget: t, stopPropagation: !1 === n?.tap }
              );
            }
            unmount() {}
          },
        },
        focus: {
          Feature: class extends dr {
            constructor() {
              super(...arguments), (this.isActive = !1);
            }
            onFocus() {
              let e = !1;
              try {
                e = this.node.current.matches(":focus-visible");
              } catch (t) {
                e = !0;
              }
              e &&
                this.node.animationState &&
                (this.node.animationState.setActive("whileFocus", !0),
                (this.isActive = !0));
            }
            onBlur() {
              this.isActive &&
                this.node.animationState &&
                (this.node.animationState.setActive("whileFocus", !1),
                (this.isActive = !1));
            }
            mount() {
              this.unmount = xr(
                si(this.node.current, "focus", () => this.onFocus()),
                si(this.node.current, "blur", () => this.onBlur())
              );
            }
            unmount() {}
          },
        },
        hover: {
          Feature: class extends dr {
            mount() {
              const { current: e } = this.node;
              e &&
                (this.unmount = os(
                  e,
                  (e, t) => (
                    ss(this.node, t, "Start"), (e) => ss(this.node, e, "End")
                  )
                ));
            }
            unmount() {}
          },
        },
      },
      Es = cr(
        {
          ...Ka,
          ...Ss,
          ...as,
          ...{ layout: { ProjectionNode: rs, MeasureLayout: Qi } },
        },
        Tn
      );
    function Ts(e, t) {
      if ("function" === typeof e) return e(t);
      null !== e && void 0 !== e && (e.current = t);
    }
    function Ps() {
      for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
        n[r] = arguments[r];
      return e.useCallback(
        (function () {
          for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
            t[n] = arguments[n];
          return (e) => {
            let n = !1;
            const r = t.map((t) => {
              const r = Ts(t, e);
              return n || "function" !== typeof r || (n = !0), r;
            });
            if (n)
              return () => {
                for (let e = 0; e < r.length; e++) {
                  const n = r[e];
                  "function" === typeof n ? n() : Ts(t[e], null);
                }
              };
          };
        })(...n),
        n
      );
    }
    class Cs extends e.Component {
      getSnapshotBeforeUpdate(e) {
        const t = this.props.childRef.current;
        if (
          ls(t) &&
          e.isPresent &&
          !this.props.isPresent &&
          !1 !== this.props.pop
        ) {
          const e = t.offsetParent,
            n = (ls(e) && e.offsetWidth) || 0,
            r = (ls(e) && e.offsetHeight) || 0,
            a = getComputedStyle(t),
            i = this.props.sizeRef.current;
          (i.height = parseFloat(a.height)),
            (i.width = parseFloat(a.width)),
            (i.top = t.offsetTop),
            (i.left = t.offsetLeft),
            (i.right = n - i.width - i.left),
            (i.bottom = r - i.height - i.top);
        }
        return null;
      }
      componentDidUpdate() {}
      render() {
        return this.props.children;
      }
    }
    function As(t) {
      let {
        children: n,
        isPresent: r,
        anchorX: a,
        anchorY: i,
        root: o,
        pop: s,
      } = t;
      const l = (0, e.useId)(),
        u = (0, e.useRef)(null),
        c = (0, e.useRef)({
          width: 0,
          height: 0,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }),
        { nonce: d } = (0, e.useContext)(Nn),
        f = n.props?.ref ?? n?.ref,
        h = Ps(u, f);
      return (
        (0, e.useInsertionEffect)(() => {
          const {
            width: e,
            height: t,
            top: n,
            left: f,
            right: h,
            bottom: p,
          } = c.current;
          if (r || !1 === s || !u.current || !e || !t) return;
          const m = "left" === a ? `left: ${f}` : `right: ${h}`,
            g = "bottom" === i ? `bottom: ${p}` : `top: ${n}`;
          u.current.dataset.motionPopId = l;
          const y = document.createElement("style");
          d && (y.nonce = d);
          const v = o ?? document.head;
          return (
            v.appendChild(y),
            y.sheet &&
              y.sheet.insertRule(
                `\n          [data-motion-pop-id="${l}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${m}px !important;\n            ${g}px !important;\n          }\n        `
              ),
            () => {
              u.current?.removeAttribute("data-motion-pop-id"),
                v.contains(y) && v.removeChild(y);
            }
          );
        }, [r]),
        (0, Pn.jsx)(Cs, {
          isPresent: r,
          childRef: u,
          sizeRef: c,
          pop: s,
          children: !1 === s ? n : e.cloneElement(n, { ref: h }),
        })
      );
    }
    const Ns = (t) => {
      let {
        children: n,
        initial: r,
        isPresent: a,
        onExitComplete: i,
        custom: o,
        presenceAffectsLayout: s,
        mode: l,
        anchorX: u,
        anchorY: c,
        root: d,
      } = t;
      const f = qn(Ms),
        h = (0, e.useId)();
      let p = !0,
        m = (0, e.useMemo)(
          () => (
            (p = !1),
            {
              id: h,
              initial: r,
              isPresent: a,
              custom: o,
              onExitComplete: (e) => {
                f.set(e, !0);
                for (const t of f.values()) if (!t) return;
                i && i();
              },
              register: (e) => (f.set(e, !1), () => f.delete(e)),
            }
          ),
          [a, f, i]
        );
      return (
        s && p && (m = { ...m }),
        (0, e.useMemo)(() => {
          f.forEach((e, t) => f.set(t, !1));
        }, [a]),
        e.useEffect(() => {
          !a && !f.size && i && i();
        }, [a]),
        (n = (0, Pn.jsx)(As, {
          pop: "popLayout" === l,
          isPresent: a,
          anchorX: u,
          anchorY: c,
          root: d,
          children: n,
        })),
        (0, Pn.jsx)(Wn.Provider, { value: m, children: n })
      );
    };
    function Ms() {
      return new Map();
    }
    const Ls = (e) => e.key || "";
    function Ds(t) {
      const n = [];
      return (
        e.Children.forEach(t, (t) => {
          (0, e.isValidElement)(t) && n.push(t);
        }),
        n
      );
    }
    const Rs = (t) => {
      let {
        children: n,
        custom: r,
        initial: a = !0,
        onExitComplete: i,
        presenceAffectsLayout: o = !0,
        mode: s = "sync",
        propagate: l = !1,
        anchorX: u = "left",
        anchorY: c = "top",
        root: d,
      } = t;
      const [f, h] = Yi(l),
        p = (0, e.useMemo)(() => Ds(n), [n]),
        m = l && !f ? [] : p.map(Ls),
        g = (0, e.useRef)(!0),
        y = (0, e.useRef)(p),
        v = qn(() => new Map()),
        b = (0, e.useRef)(new Set()),
        [w, x] = (0, e.useState)(p),
        [k, S] = (0, e.useState)(p);
      ir(() => {
        (g.current = !1), (y.current = p);
        for (let e = 0; e < k.length; e++) {
          const t = Ls(k[e]);
          m.includes(t)
            ? (v.delete(t), b.current.delete(t))
            : !0 !== v.get(t) && v.set(t, !1);
        }
      }, [k, m.length, m.join("-")]);
      const E = [];
      if (p !== w) {
        let e = [...p];
        for (let t = 0; t < k.length; t++) {
          const n = k[t],
            r = Ls(n);
          m.includes(r) || (e.splice(t, 0, n), E.push(n));
        }
        return "wait" === s && E.length && (e = E), S(Ds(e)), x(p), null;
      }
      const { forceRender: T } = (0, e.useContext)(Cn);
      return (0, Pn.jsx)(Pn.Fragment, {
        children: k.map((e) => {
          const t = Ls(e),
            n = !(l && !f) && (p === k || m.includes(t));
          return (0, Pn.jsx)(
            Ns,
            {
              isPresent: n,
              initial: !(g.current && !a) && void 0,
              custom: r,
              presenceAffectsLayout: o,
              mode: s,
              root: d,
              onExitComplete: n
                ? void 0
                : () => {
                    if (b.current.has(t)) return;
                    if (!v.has(t)) return;
                    b.current.add(t), v.set(t, !0);
                    let e = !0;
                    v.forEach((t) => {
                      t || (e = !1);
                    }),
                      e && (T?.(), S(y.current), l && h?.(), i && i());
                  },
              anchorX: u,
              anchorY: c,
              children: e,
            },
            t
          );
        }),
      });
    };
    var zs = n(818);
    const js = (e) => {
        const t = ((e) =>
          e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) =>
            n ? n.toUpperCase() : t.toLowerCase()
          ))(e);
        return t.charAt(0).toUpperCase() + t.slice(1);
      },
      _s = function () {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
          t[n] = arguments[n];
        return t
          .filter(
            (e, t, n) => Boolean(e) && "" !== e.trim() && n.indexOf(e) === t
          )
          .join(" ")
          .trim();
      },
      Fs = (e) => {
        for (const t in e)
          if (t.startsWith("aria-") || "role" === t || "title" === t) return !0;
      };
    var Os = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    const Vs = (0, e.forwardRef)((t, n) => {
        let {
          color: r = "currentColor",
          size: a = 24,
          strokeWidth: i = 2,
          absoluteStrokeWidth: o,
          className: s = "",
          children: l,
          iconNode: u,
          ...c
        } = t;
        return (0, e.createElement)(
          "svg",
          {
            ref: n,
            ...Os,
            width: a,
            height: a,
            stroke: r,
            strokeWidth: o ? (24 * Number(i)) / Number(a) : i,
            className: _s("lucide", s),
            ...(!l && !Fs(c) && { "aria-hidden": "true" }),
            ...c,
          },
          [
            ...u.map((t) => {
              let [n, r] = t;
              return (0, e.createElement)(n, r);
            }),
            ...(Array.isArray(l) ? l : [l]),
          ]
        );
      }),
      Bs = (t, n) => {
        const r = (0, e.forwardRef)((r, a) => {
          let { className: i, ...o } = r;
          return (0, e.createElement)(Vs, {
            ref: a,
            iconNode: n,
            className: _s(
              `lucide-${
                ((s = js(t)),
                s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase())
              }`,
              `lucide-${t}`,
              i
            ),
            ...o,
          });
          var s;
        });
        return (r.displayName = js(t)), r;
      },
      Is = Bs("chevron-down", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]),
      Us = Bs("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]),
      $s = Bs("copy", [
        [
          "rect",
          {
            width: "14",
            height: "14",
            x: "8",
            y: "8",
            rx: "2",
            ry: "2",
            key: "17jyea",
          },
        ],
        [
          "path",
          {
            d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            key: "zix9uf",
          },
        ],
      ]),
      Hs = Bs("external-link", [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        [
          "path",
          {
            d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
            key: "a6xqqp",
          },
        ],
      ]);
    var Ws = n(950);
    const qs = Array(12).fill(0),
      Ys = (t) => {
        let { visible: n, className: r } = t;
        return e.createElement(
          "div",
          {
            className: ["sonner-loading-wrapper", r].filter(Boolean).join(" "),
            "data-visible": n,
          },
          e.createElement(
            "div",
            { className: "sonner-spinner" },
            qs.map((t, n) =>
              e.createElement("div", {
                className: "sonner-loading-bar",
                key: `spinner-bar-${n}`,
              })
            )
          )
        );
      },
      Xs = e.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          height: "20",
          width: "20",
        },
        e.createElement("path", {
          fillRule: "evenodd",
          d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
          clipRule: "evenodd",
        })
      ),
      Ks = e.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          height: "20",
          width: "20",
        },
        e.createElement("path", {
          fillRule: "evenodd",
          d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
          clipRule: "evenodd",
        })
      ),
      Qs = e.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          height: "20",
          width: "20",
        },
        e.createElement("path", {
          fillRule: "evenodd",
          d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
          clipRule: "evenodd",
        })
      ),
      Gs = e.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          height: "20",
          width: "20",
        },
        e.createElement("path", {
          fillRule: "evenodd",
          d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
          clipRule: "evenodd",
        })
      ),
      Zs = e.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: "12",
          height: "12",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        e.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
        e.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
      );
    let Js = 1;
    const el = new (class {
        constructor() {
          (this.subscribe = (e) => (
            this.subscribers.push(e),
            () => {
              const t = this.subscribers.indexOf(e);
              this.subscribers.splice(t, 1);
            }
          )),
            (this.publish = (e) => {
              this.subscribers.forEach((t) => t(e));
            }),
            (this.addToast = (e) => {
              this.publish(e), (this.toasts = [...this.toasts, e]);
            }),
            (this.create = (e) => {
              var t;
              const { message: n, ...r } = e,
                a =
                  "number" === typeof (null == e ? void 0 : e.id) ||
                  (null == (t = e.id) ? void 0 : t.length) > 0
                    ? e.id
                    : Js++,
                i = this.toasts.find((e) => e.id === a),
                o = void 0 === e.dismissible || e.dismissible;
              return (
                this.dismissedToasts.has(a) && this.dismissedToasts.delete(a),
                i
                  ? (this.toasts = this.toasts.map((t) =>
                      t.id === a
                        ? (this.publish({ ...t, ...e, id: a, title: n }),
                          { ...t, ...e, id: a, dismissible: o, title: n })
                        : t
                    ))
                  : this.addToast({ title: n, ...r, dismissible: o, id: a }),
                a
              );
            }),
            (this.dismiss = (e) => (
              e
                ? (this.dismissedToasts.add(e),
                  requestAnimationFrame(() =>
                    this.subscribers.forEach((t) => t({ id: e, dismiss: !0 }))
                  ))
                : this.toasts.forEach((e) => {
                    this.subscribers.forEach((t) =>
                      t({ id: e.id, dismiss: !0 })
                    );
                  }),
              e
            )),
            (this.message = (e, t) => this.create({ ...t, message: e })),
            (this.error = (e, t) =>
              this.create({ ...t, message: e, type: "error" })),
            (this.success = (e, t) =>
              this.create({ ...t, type: "success", message: e })),
            (this.info = (e, t) =>
              this.create({ ...t, type: "info", message: e })),
            (this.warning = (e, t) =>
              this.create({ ...t, type: "warning", message: e })),
            (this.loading = (e, t) =>
              this.create({ ...t, type: "loading", message: e })),
            (this.promise = (t, n) => {
              if (!n) return;
              let r;
              void 0 !== n.loading &&
                (r = this.create({
                  ...n,
                  promise: t,
                  type: "loading",
                  message: n.loading,
                  description:
                    "function" !== typeof n.description
                      ? n.description
                      : void 0,
                }));
              const a = Promise.resolve(t instanceof Function ? t() : t);
              let i,
                o = void 0 !== r;
              const s = a
                  .then(async (t) => {
                    i = ["resolve", t];
                    if (e.isValidElement(t))
                      (o = !1),
                        this.create({ id: r, type: "default", message: t });
                    else if (tl(t) && !t.ok) {
                      o = !1;
                      const a =
                          "function" === typeof n.error
                            ? await n.error(`HTTP error! status: ${t.status}`)
                            : n.error,
                        i =
                          "function" === typeof n.description
                            ? await n.description(
                                `HTTP error! status: ${t.status}`
                              )
                            : n.description,
                        s =
                          "object" === typeof a && !e.isValidElement(a)
                            ? a
                            : { message: a };
                      this.create({
                        id: r,
                        type: "error",
                        description: i,
                        ...s,
                      });
                    } else if (t instanceof Error) {
                      o = !1;
                      const a =
                          "function" === typeof n.error
                            ? await n.error(t)
                            : n.error,
                        i =
                          "function" === typeof n.description
                            ? await n.description(t)
                            : n.description,
                        s =
                          "object" === typeof a && !e.isValidElement(a)
                            ? a
                            : { message: a };
                      this.create({
                        id: r,
                        type: "error",
                        description: i,
                        ...s,
                      });
                    } else if (void 0 !== n.success) {
                      o = !1;
                      const a =
                          "function" === typeof n.success
                            ? await n.success(t)
                            : n.success,
                        i =
                          "function" === typeof n.description
                            ? await n.description(t)
                            : n.description,
                        s =
                          "object" === typeof a && !e.isValidElement(a)
                            ? a
                            : { message: a };
                      this.create({
                        id: r,
                        type: "success",
                        description: i,
                        ...s,
                      });
                    }
                  })
                  .catch(async (t) => {
                    if (((i = ["reject", t]), void 0 !== n.error)) {
                      o = !1;
                      const a =
                          "function" === typeof n.error
                            ? await n.error(t)
                            : n.error,
                        i =
                          "function" === typeof n.description
                            ? await n.description(t)
                            : n.description,
                        s =
                          "object" === typeof a && !e.isValidElement(a)
                            ? a
                            : { message: a };
                      this.create({
                        id: r,
                        type: "error",
                        description: i,
                        ...s,
                      });
                    }
                  })
                  .finally(() => {
                    o && (this.dismiss(r), (r = void 0)),
                      null == n.finally || n.finally.call(n);
                  }),
                l = () =>
                  new Promise((e, t) =>
                    s
                      .then(() => ("reject" === i[0] ? t(i[1]) : e(i[1])))
                      .catch(t)
                  );
              return "string" !== typeof r && "number" !== typeof r
                ? { unwrap: l }
                : Object.assign(r, { unwrap: l });
            }),
            (this.custom = (e, t) => {
              const n = (null == t ? void 0 : t.id) || Js++;
              return this.create({ jsx: e(n), id: n, ...t }), n;
            }),
            (this.getActiveToasts = () =>
              this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
            (this.subscribers = []),
            (this.toasts = []),
            (this.dismissedToasts = new Set());
        }
      })(),
      tl = (e) =>
        e &&
        "object" === typeof e &&
        "ok" in e &&
        "boolean" === typeof e.ok &&
        "status" in e &&
        "number" === typeof e.status,
      nl = (e, t) => {
        const n = (null == t ? void 0 : t.id) || Js++;
        return el.addToast({ title: e, ...t, id: n }), n;
      },
      rl = Object.assign(
        nl,
        {
          success: el.success,
          info: el.info,
          warning: el.warning,
          error: el.error,
          custom: el.custom,
          message: el.message,
          promise: el.promise,
          dismiss: el.dismiss,
          loading: el.loading,
        },
        { getHistory: () => el.toasts, getToasts: () => el.getActiveToasts() }
      );
    function al(e) {
      return void 0 !== e.label;
    }
    !(function (e) {
      if (!e || "undefined" == typeof document) return;
      let t = document.head || document.getElementsByTagName("head")[0],
        n = document.createElement("style");
      (n.type = "text/css"),
        t.appendChild(n),
        n.styleSheet
          ? (n.styleSheet.cssText = e)
          : n.appendChild(document.createTextNode(e));
    })(
      "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}"
    );
    const il = 3,
      ol = 14;
    function sl() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      return t.filter(Boolean).join(" ");
    }
    const ll = (t) => {
      var n, r, a, i, o, s, l, u, c;
      const {
          invert: d,
          toast: f,
          unstyled: h,
          interacting: p,
          setHeights: m,
          visibleToasts: g,
          heights: y,
          index: v,
          toasts: b,
          expanded: w,
          removeToast: x,
          defaultRichColors: k,
          closeButton: S,
          style: E,
          cancelButtonStyle: T,
          actionButtonStyle: P,
          className: C = "",
          descriptionClassName: A = "",
          duration: N,
          position: M,
          gap: L,
          expandByDefault: D,
          classNames: R,
          icons: z,
          closeButtonAriaLabel: j = "Close toast",
        } = t,
        [_, F] = e.useState(null),
        [O, V] = e.useState(null),
        [B, I] = e.useState(!1),
        [U, $] = e.useState(!1),
        [H, W] = e.useState(!1),
        [q, Y] = e.useState(!1),
        [X, K] = e.useState(!1),
        [Q, G] = e.useState(0),
        [Z, J] = e.useState(0),
        ee = e.useRef(f.duration || N || 4e3),
        te = e.useRef(null),
        ne = e.useRef(null),
        re = 0 === v,
        ae = v + 1 <= g,
        ie = f.type,
        oe = !1 !== f.dismissible,
        se = f.className || "",
        le = f.descriptionClassName || "",
        ue = e.useMemo(
          () => y.findIndex((e) => e.toastId === f.id) || 0,
          [y, f.id]
        ),
        ce = e.useMemo(() => {
          var e;
          return null != (e = f.closeButton) ? e : S;
        }, [f.closeButton, S]),
        de = e.useMemo(() => f.duration || N || 4e3, [f.duration, N]),
        fe = e.useRef(0),
        he = e.useRef(0),
        pe = e.useRef(0),
        me = e.useRef(null),
        [ge, ye] = M.split("-"),
        ve = e.useMemo(
          () => y.reduce((e, t, n) => (n >= ue ? e : e + t.height), 0),
          [y, ue]
        ),
        be = (() => {
          const [t, n] = e.useState(document.hidden);
          return (
            e.useEffect(() => {
              const e = () => {
                n(document.hidden);
              };
              return (
                document.addEventListener("visibilitychange", e),
                () => window.removeEventListener("visibilitychange", e)
              );
            }, []),
            t
          );
        })(),
        we = f.invert || d,
        xe = "loading" === ie;
      (he.current = e.useMemo(() => ue * L + ve, [ue, ve])),
        e.useEffect(() => {
          ee.current = de;
        }, [de]),
        e.useEffect(() => {
          I(!0);
        }, []),
        e.useEffect(() => {
          const e = ne.current;
          if (e) {
            const t = e.getBoundingClientRect().height;
            return (
              J(t),
              m((e) => [
                { toastId: f.id, height: t, position: f.position },
                ...e,
              ]),
              () => m((e) => e.filter((e) => e.toastId !== f.id))
            );
          }
        }, [m, f.id]),
        e.useLayoutEffect(() => {
          if (!B) return;
          const e = ne.current,
            t = e.style.height;
          e.style.height = "auto";
          const n = e.getBoundingClientRect().height;
          (e.style.height = t),
            J(n),
            m((e) =>
              e.find((e) => e.toastId === f.id)
                ? e.map((e) => (e.toastId === f.id ? { ...e, height: n } : e))
                : [{ toastId: f.id, height: n, position: f.position }, ...e]
            );
        }, [B, f.title, f.description, m, f.id, f.jsx, f.action, f.cancel]);
      const ke = e.useCallback(() => {
        $(!0),
          G(he.current),
          m((e) => e.filter((e) => e.toastId !== f.id)),
          setTimeout(() => {
            x(f);
          }, 200);
      }, [f, x, m, he]);
      e.useEffect(() => {
        if (
          (f.promise && "loading" === ie) ||
          f.duration === 1 / 0 ||
          "loading" === f.type
        )
          return;
        let e;
        return (
          w || p || be
            ? (() => {
                if (pe.current < fe.current) {
                  const e = new Date().getTime() - fe.current;
                  ee.current = ee.current - e;
                }
                pe.current = new Date().getTime();
              })()
            : ee.current !== 1 / 0 &&
              ((fe.current = new Date().getTime()),
              (e = setTimeout(() => {
                null == f.onAutoClose || f.onAutoClose.call(f, f), ke();
              }, ee.current))),
          () => clearTimeout(e)
        );
      }, [w, p, f, ie, be, ke]),
        e.useEffect(() => {
          f.delete && (ke(), null == f.onDismiss || f.onDismiss.call(f, f));
        }, [ke, f.delete]);
      const Se =
        f.icon ||
        (null == z ? void 0 : z[ie]) ||
        ((e) => {
          switch (e) {
            case "success":
              return Xs;
            case "info":
              return Qs;
            case "warning":
              return Ks;
            case "error":
              return Gs;
            default:
              return null;
          }
        })(ie);
      var Ee, Te;
      return e.createElement(
        "li",
        {
          tabIndex: 0,
          ref: ne,
          className: sl(
            C,
            se,
            null == R ? void 0 : R.toast,
            null == f || null == (n = f.classNames) ? void 0 : n.toast,
            null == R ? void 0 : R.default,
            null == R ? void 0 : R[ie],
            null == f || null == (r = f.classNames) ? void 0 : r[ie]
          ),
          "data-sonner-toast": "",
          "data-rich-colors": null != (Ee = f.richColors) ? Ee : k,
          "data-styled": !Boolean(f.jsx || f.unstyled || h),
          "data-mounted": B,
          "data-promise": Boolean(f.promise),
          "data-swiped": X,
          "data-removed": U,
          "data-visible": ae,
          "data-y-position": ge,
          "data-x-position": ye,
          "data-index": v,
          "data-front": re,
          "data-swiping": H,
          "data-dismissible": oe,
          "data-type": ie,
          "data-invert": we,
          "data-swipe-out": q,
          "data-swipe-direction": O,
          "data-expanded": Boolean(w || (D && B)),
          "data-testid": f.testId,
          style: {
            "--index": v,
            "--toasts-before": v,
            "--z-index": b.length - v,
            "--offset": `${U ? Q : he.current}px`,
            "--initial-height": D ? "auto" : `${Z}px`,
            ...E,
            ...f.style,
          },
          onDragEnd: () => {
            W(!1), F(null), (me.current = null);
          },
          onPointerDown: (e) => {
            2 !== e.button &&
              !xe &&
              oe &&
              ((te.current = new Date()),
              G(he.current),
              e.target.setPointerCapture(e.pointerId),
              "BUTTON" !== e.target.tagName &&
                (W(!0), (me.current = { x: e.clientX, y: e.clientY })));
          },
          onPointerUp: () => {
            var e, t, n;
            if (q || !oe) return;
            me.current = null;
            const r = Number(
                (null == (e = ne.current)
                  ? void 0
                  : e.style
                      .getPropertyValue("--swipe-amount-x")
                      .replace("px", "")) || 0
              ),
              a = Number(
                (null == (t = ne.current)
                  ? void 0
                  : t.style
                      .getPropertyValue("--swipe-amount-y")
                      .replace("px", "")) || 0
              ),
              i =
                new Date().getTime() -
                (null == (n = te.current) ? void 0 : n.getTime()),
              o = "x" === _ ? r : a,
              s = Math.abs(o) / i;
            if (Math.abs(o) >= 45 || s > 0.11)
              return (
                G(he.current),
                null == f.onDismiss || f.onDismiss.call(f, f),
                V(
                  "x" === _ ? (r > 0 ? "right" : "left") : a > 0 ? "down" : "up"
                ),
                ke(),
                void Y(!0)
              );
            var l, u;
            null == (l = ne.current) ||
              l.style.setProperty("--swipe-amount-x", "0px"),
              null == (u = ne.current) ||
                u.style.setProperty("--swipe-amount-y", "0px"),
              K(!1),
              W(!1),
              F(null);
          },
          onPointerMove: (e) => {
            var n, r, a;
            if (!me.current || !oe) return;
            if (
              (null == (n = window.getSelection())
                ? void 0
                : n.toString().length) > 0
            )
              return;
            const i = e.clientY - me.current.y,
              o = e.clientX - me.current.x;
            var s;
            const l =
              null != (s = t.swipeDirections)
                ? s
                : (function (e) {
                    const [t, n] = e.split("-"),
                      r = [];
                    return t && r.push(t), n && r.push(n), r;
                  })(M);
            !_ &&
              (Math.abs(o) > 1 || Math.abs(i) > 1) &&
              F(Math.abs(o) > Math.abs(i) ? "x" : "y");
            let u = { x: 0, y: 0 };
            const c = (e) => 1 / (1.5 + Math.abs(e) / 20);
            if ("y" === _) {
              if (l.includes("top") || l.includes("bottom"))
                if (
                  (l.includes("top") && i < 0) ||
                  (l.includes("bottom") && i > 0)
                )
                  u.y = i;
                else {
                  const e = i * c(i);
                  u.y = Math.abs(e) < Math.abs(i) ? e : i;
                }
            } else if ("x" === _ && (l.includes("left") || l.includes("right")))
              if (
                (l.includes("left") && o < 0) ||
                (l.includes("right") && o > 0)
              )
                u.x = o;
              else {
                const e = o * c(o);
                u.x = Math.abs(e) < Math.abs(o) ? e : o;
              }
            (Math.abs(u.x) > 0 || Math.abs(u.y) > 0) && K(!0),
              null == (r = ne.current) ||
                r.style.setProperty("--swipe-amount-x", `${u.x}px`),
              null == (a = ne.current) ||
                a.style.setProperty("--swipe-amount-y", `${u.y}px`);
          },
        },
        ce && !f.jsx && "loading" !== ie
          ? e.createElement(
              "button",
              {
                "aria-label": j,
                "data-disabled": xe,
                "data-close-button": !0,
                onClick:
                  xe || !oe
                    ? () => {}
                    : () => {
                        ke(), null == f.onDismiss || f.onDismiss.call(f, f);
                      },
                className: sl(
                  null == R ? void 0 : R.closeButton,
                  null == f || null == (a = f.classNames)
                    ? void 0
                    : a.closeButton
                ),
              },
              null != (Te = null == z ? void 0 : z.close) ? Te : Zs
            )
          : null,
        (ie || f.icon || f.promise) &&
          null !== f.icon &&
          (null !== (null == z ? void 0 : z[ie]) || f.icon)
          ? e.createElement(
              "div",
              {
                "data-icon": "",
                className: sl(
                  null == R ? void 0 : R.icon,
                  null == f || null == (i = f.classNames) ? void 0 : i.icon
                ),
              },
              f.promise || ("loading" === f.type && !f.icon)
                ? f.icon ||
                    (function () {
                      var t, n;
                      return (null == z ? void 0 : z.loading)
                        ? e.createElement(
                            "div",
                            {
                              className: sl(
                                null == R ? void 0 : R.loader,
                                null == f || null == (n = f.classNames)
                                  ? void 0
                                  : n.loader,
                                "sonner-loader"
                              ),
                              "data-visible": "loading" === ie,
                            },
                            z.loading
                          )
                        : e.createElement(Ys, {
                            className: sl(
                              null == R ? void 0 : R.loader,
                              null == f || null == (t = f.classNames)
                                ? void 0
                                : t.loader
                            ),
                            visible: "loading" === ie,
                          });
                    })()
                : null,
              "loading" !== f.type ? Se : null
            )
          : null,
        e.createElement(
          "div",
          {
            "data-content": "",
            className: sl(
              null == R ? void 0 : R.content,
              null == f || null == (o = f.classNames) ? void 0 : o.content
            ),
          },
          e.createElement(
            "div",
            {
              "data-title": "",
              className: sl(
                null == R ? void 0 : R.title,
                null == f || null == (s = f.classNames) ? void 0 : s.title
              ),
            },
            f.jsx ? f.jsx : "function" === typeof f.title ? f.title() : f.title
          ),
          f.description
            ? e.createElement(
                "div",
                {
                  "data-description": "",
                  className: sl(
                    A,
                    le,
                    null == R ? void 0 : R.description,
                    null == f || null == (l = f.classNames)
                      ? void 0
                      : l.description
                  ),
                },
                "function" === typeof f.description
                  ? f.description()
                  : f.description
              )
            : null
        ),
        e.isValidElement(f.cancel)
          ? f.cancel
          : f.cancel && al(f.cancel)
          ? e.createElement(
              "button",
              {
                "data-button": !0,
                "data-cancel": !0,
                style: f.cancelButtonStyle || T,
                onClick: (e) => {
                  al(f.cancel) &&
                    oe &&
                    (null == f.cancel.onClick ||
                      f.cancel.onClick.call(f.cancel, e),
                    ke());
                },
                className: sl(
                  null == R ? void 0 : R.cancelButton,
                  null == f || null == (u = f.classNames)
                    ? void 0
                    : u.cancelButton
                ),
              },
              f.cancel.label
            )
          : null,
        e.isValidElement(f.action)
          ? f.action
          : f.action && al(f.action)
          ? e.createElement(
              "button",
              {
                "data-button": !0,
                "data-action": !0,
                style: f.actionButtonStyle || P,
                onClick: (e) => {
                  al(f.action) &&
                    (null == f.action.onClick ||
                      f.action.onClick.call(f.action, e),
                    e.defaultPrevented || ke());
                },
                className: sl(
                  null == R ? void 0 : R.actionButton,
                  null == f || null == (c = f.classNames)
                    ? void 0
                    : c.actionButton
                ),
              },
              f.action.label
            )
          : null
      );
    };
    function ul() {
      if ("undefined" === typeof window) return "ltr";
      if ("undefined" === typeof document) return "ltr";
      const e = document.documentElement.getAttribute("dir");
      return "auto" !== e && e
        ? e
        : window.getComputedStyle(document.documentElement).direction;
    }
    function cl(e, t) {
      const n = {};
      return (
        [e, t].forEach((e, t) => {
          const r = 1 === t,
            a = r ? "--mobile-offset" : "--offset",
            i = r ? "16px" : "24px";
          function o(e) {
            ["top", "right", "bottom", "left"].forEach((t) => {
              n[`${a}-${t}`] = "number" === typeof e ? `${e}px` : e;
            });
          }
          "number" === typeof e || "string" === typeof e
            ? o(e)
            : "object" === typeof e
            ? ["top", "right", "bottom", "left"].forEach((t) => {
                void 0 === e[t]
                  ? (n[`${a}-${t}`] = i)
                  : (n[`${a}-${t}`] =
                      "number" === typeof e[t] ? `${e[t]}px` : e[t]);
              })
            : o(i);
        }),
        n
      );
    }
    const dl = e.forwardRef(function (t, n) {
        const {
            id: r,
            invert: a,
            position: i = "bottom-right",
            hotkey: o = ["altKey", "KeyT"],
            expand: s,
            closeButton: l,
            className: u,
            offset: c,
            mobileOffset: d,
            theme: f = "light",
            richColors: h,
            duration: p,
            style: m,
            visibleToasts: g = il,
            toastOptions: y,
            dir: v = ul(),
            gap: b = ol,
            icons: w,
            containerAriaLabel: x = "Notifications",
          } = t,
          [k, S] = e.useState([]),
          E = e.useMemo(
            () =>
              r
                ? k.filter((e) => e.toasterId === r)
                : k.filter((e) => !e.toasterId),
            [k, r]
          ),
          T = e.useMemo(
            () =>
              Array.from(
                new Set(
                  [i].concat(E.filter((e) => e.position).map((e) => e.position))
                )
              ),
            [E, i]
          ),
          [P, C] = e.useState([]),
          [A, N] = e.useState(!1),
          [M, L] = e.useState(!1),
          [D, R] = e.useState(
            "system" !== f
              ? f
              : "undefined" !== typeof window &&
                window.matchMedia &&
                window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light"
          ),
          z = e.useRef(null),
          j = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
          _ = e.useRef(null),
          F = e.useRef(!1),
          O = e.useCallback((e) => {
            S((t) => {
              var n;
              return (
                (null == (n = t.find((t) => t.id === e.id))
                  ? void 0
                  : n.delete) || el.dismiss(e.id),
                t.filter((t) => {
                  let { id: n } = t;
                  return n !== e.id;
                })
              );
            });
          }, []);
        return (
          e.useEffect(
            () =>
              el.subscribe((e) => {
                e.dismiss
                  ? requestAnimationFrame(() => {
                      S((t) =>
                        t.map((t) => (t.id === e.id ? { ...t, delete: !0 } : t))
                      );
                    })
                  : setTimeout(() => {
                      Ws.flushSync(() => {
                        S((t) => {
                          const n = t.findIndex((t) => t.id === e.id);
                          return -1 !== n
                            ? [
                                ...t.slice(0, n),
                                { ...t[n], ...e },
                                ...t.slice(n + 1),
                              ]
                            : [e, ...t];
                        });
                      });
                    });
              }),
            [k]
          ),
          e.useEffect(() => {
            if ("system" !== f) return void R(f);
            if (
              ("system" === f &&
                (window.matchMedia &&
                window.matchMedia("(prefers-color-scheme: dark)").matches
                  ? R("dark")
                  : R("light")),
              "undefined" === typeof window)
            )
              return;
            const e = window.matchMedia("(prefers-color-scheme: dark)");
            try {
              e.addEventListener("change", (e) => {
                let { matches: t } = e;
                R(t ? "dark" : "light");
              });
            } catch (t) {
              e.addListener((e) => {
                let { matches: t } = e;
                try {
                  R(t ? "dark" : "light");
                } catch (n) {
                  console.error(n);
                }
              });
            }
          }, [f]),
          e.useEffect(() => {
            k.length <= 1 && N(!1);
          }, [k]),
          e.useEffect(() => {
            const e = (e) => {
              var t;
              var n;
              o.every((t) => e[t] || e.code === t) &&
                (N(!0), null == (n = z.current) || n.focus());
              "Escape" !== e.code ||
                (document.activeElement !== z.current &&
                  !(null == (t = z.current)
                    ? void 0
                    : t.contains(document.activeElement))) ||
                N(!1);
            };
            return (
              document.addEventListener("keydown", e),
              () => document.removeEventListener("keydown", e)
            );
          }, [o]),
          e.useEffect(() => {
            if (z.current)
              return () => {
                _.current &&
                  (_.current.focus({ preventScroll: !0 }),
                  (_.current = null),
                  (F.current = !1));
              };
          }, [z.current]),
          e.createElement(
            "section",
            {
              ref: n,
              "aria-label": `${x} ${j}`,
              tabIndex: -1,
              "aria-live": "polite",
              "aria-relevant": "additions text",
              "aria-atomic": "false",
              suppressHydrationWarning: !0,
            },
            T.map((n, r) => {
              var i;
              const [o, f] = n.split("-");
              return E.length
                ? e.createElement(
                    "ol",
                    {
                      key: n,
                      dir: "auto" === v ? ul() : v,
                      tabIndex: -1,
                      ref: z,
                      className: u,
                      "data-sonner-toaster": !0,
                      "data-sonner-theme": D,
                      "data-y-position": o,
                      "data-x-position": f,
                      style: {
                        "--front-toast-height": `${
                          (null == (i = P[0]) ? void 0 : i.height) || 0
                        }px`,
                        "--width": "356px",
                        "--gap": `${b}px`,
                        ...m,
                        ...cl(c, d),
                      },
                      onBlur: (e) => {
                        F.current &&
                          !e.currentTarget.contains(e.relatedTarget) &&
                          ((F.current = !1),
                          _.current &&
                            (_.current.focus({ preventScroll: !0 }),
                            (_.current = null)));
                      },
                      onFocus: (e) => {
                        (e.target instanceof HTMLElement &&
                          "false" === e.target.dataset.dismissible) ||
                          F.current ||
                          ((F.current = !0), (_.current = e.relatedTarget));
                      },
                      onMouseEnter: () => N(!0),
                      onMouseMove: () => N(!0),
                      onMouseLeave: () => {
                        M || N(!1);
                      },
                      onDragEnd: () => N(!1),
                      onPointerDown: (e) => {
                        (e.target instanceof HTMLElement &&
                          "false" === e.target.dataset.dismissible) ||
                          L(!0);
                      },
                      onPointerUp: () => L(!1),
                    },
                    E.filter(
                      (e) => (!e.position && 0 === r) || e.position === n
                    ).map((r, i) => {
                      var o, u;
                      return e.createElement(ll, {
                        key: r.id,
                        icons: w,
                        index: i,
                        toast: r,
                        defaultRichColors: h,
                        duration:
                          null != (o = null == y ? void 0 : y.duration) ? o : p,
                        className: null == y ? void 0 : y.className,
                        descriptionClassName:
                          null == y ? void 0 : y.descriptionClassName,
                        invert: a,
                        visibleToasts: g,
                        closeButton:
                          null != (u = null == y ? void 0 : y.closeButton)
                            ? u
                            : l,
                        interacting: M,
                        position: n,
                        style: null == y ? void 0 : y.style,
                        unstyled: null == y ? void 0 : y.unstyled,
                        classNames: null == y ? void 0 : y.classNames,
                        cancelButtonStyle:
                          null == y ? void 0 : y.cancelButtonStyle,
                        actionButtonStyle:
                          null == y ? void 0 : y.actionButtonStyle,
                        closeButtonAriaLabel:
                          null == y ? void 0 : y.closeButtonAriaLabel,
                        removeToast: O,
                        toasts: E.filter((e) => e.position == r.position),
                        heights: P.filter((e) => e.position == r.position),
                        setHeights: C,
                        expandByDefault: s,
                        gap: b,
                        expanded: A,
                        swipeDirections: t.swipeDirections,
                      });
                    })
                  )
                : null;
            })
          )
        );
      }),
      fl = "J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump",
      hl = "https://pump.fun/coin/J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump",
      pl = "https://x.com/i/communities/2026209182526149110",
      ml = "https://www.tiktok.com/search?q=triple%20t&t=1771921358673",
      gl =
        "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/126fyov5_image.png",
      yl = (e) => {
        let { onEnter: t } = e;
        return (0, Pn.jsxs)(Es.div, {
          className:
            "fixed inset-0 z-50 bg-[#1A1A1A] flex flex-col items-center justify-center",
          exit: { opacity: 0 },
          transition: { duration: 0.5 },
          children: [
            (0, Pn.jsx)("div", {
              className: "absolute inset-0 overflow-hidden pointer-events-none",
              children: (0, Pn.jsx)("div", {
                className:
                  "absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#3F2B1E]/30 to-[#1A1A1A]",
              }),
            }),
            (0, Pn.jsx)(Es.img, {
              src: gl,
              alt: "Triple T",
              className:
                "w-48 h-48 md:w-64 md:h-64 object-contain mb-8 relative z-10",
              initial: { scale: 0, rotate: -180 },
              animate: { scale: 1, rotate: 0 },
              transition: { type: "spring", duration: 1.5 },
            }),
            (0, Pn.jsx)(Es.h1, {
              className:
                "font-bangers text-5xl md:text-7xl text-[#E5BA7F] text-shadow text-center mb-4 relative z-10",
              initial: { y: 50, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.5 },
              children: "$TRIPLET",
            }),
            (0, Pn.jsx)(Es.p, {
              className:
                "font-bangers text-xl md:text-2xl text-[#EFEFEF] text-shadow-sm mb-12 text-center relative z-10",
              initial: { y: 30, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.7 },
              children: "TUNG TUNG TUNG SAHUR",
            }),
            (0, Pn.jsx)(Es.button, {
              onClick: t,
              className:
                "btn-primary px-12 py-5 text-3xl animate-pulse-glow relative z-10",
              initial: { scale: 0 },
              animate: { scale: 1 },
              transition: { delay: 1, type: "spring" },
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.95 },
              "data-testid": "enter-button",
              children: "ENTER TRIPLET",
            }),
            (0, Pn.jsx)(Es.p, {
              className: "font-mono text-sm text-[#C2956A] mt-8 relative z-10",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.5 },
              children: "Click to enter and play music",
            }),
          ],
        });
      },
      vl = (e) => {
        let { className: t } = e;
        return (0, Pn.jsx)("svg", {
          viewBox: "0 0 24 24",
          className: t,
          fill: "currentColor",
          children: (0, Pn.jsx)("path", {
            d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
          }),
        });
      },
      bl = (e) => {
        let { className: t } = e;
        return (0, Pn.jsx)("svg", {
          viewBox: "0 0 24 24",
          className: t,
          fill: "currentColor",
          children: (0, Pn.jsx)("path", {
            d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
          }),
        });
      },
      wl = (e) => {
        let { className: t } = e;
        return (0, Pn.jsx)("svg", {
          viewBox: "0 0 24 24",
          className: t,
          fill: "currentColor",
          children: (0, Pn.jsx)("path", {
            d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
          }),
        });
      },
      xl = () =>
        (0, Pn.jsx)("div", {
          className: "flex justify-center py-8",
          children: (0, Pn.jsx)(Es.div, {
            animate: { y: [0, 10, 0] },
            transition: { repeat: 1 / 0, duration: 1.5 },
            className: "text-[#E5BA7F]",
            children: (0, Pn.jsx)(Is, { size: 40 }),
          }),
        }),
      kl = () => {
        const [t, n] = (0, e.useState)(!1);
        return (0, Pn.jsxs)("section", {
          className:
            "min-h-screen relative flex flex-col items-center justify-center px-4 py-20 overflow-hidden bg-[#1A1A1A]",
          children: [
            (0, Pn.jsxs)("div", {
              className: "absolute inset-0 z-0",
              children: [
                (0, Pn.jsx)("video", {
                  autoPlay: !0,
                  loop: !0,
                  muted: !0,
                  playsInline: !0,
                  className: "w-full h-full object-cover",
                  "data-testid": "video-background",
                  children: (0, Pn.jsx)("source", {
                    src: "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/1m6eqk18_animate_this_202604041231.mov",
                    type: "video/mp4",
                  }),
                }),
                (0, Pn.jsx)("div", {
                  className: "absolute inset-0 bg-[#1A1A1A]/60",
                }),
              ],
            }),
            (0, Pn.jsx)(Es.div, {
              className: "mb-8 z-10",
              initial: { scale: 0, rotate: -180 },
              animate: { scale: 1, rotate: 0 },
              transition: { type: "spring", duration: 1 },
              children: (0, Pn.jsx)("img", {
                src: gl,
                alt: "Triple T - Tung Tung Tung Sahur",
                className:
                  "w-64 h-64 md:w-80 md:h-80 object-contain animate-float",
                "data-testid": "hero-logo",
              }),
            }),
            (0, Pn.jsx)(Es.h1, {
              className:
                "font-bangers text-6xl md:text-8xl lg:text-9xl text-[#E5BA7F] text-shadow text-center z-10",
              initial: { y: 50, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.3 },
              "data-testid": "hero-title",
              children: "TRIPLE T",
            }),
            (0, Pn.jsx)(Es.p, {
              className:
                "font-bangers text-2xl md:text-4xl text-[#EFEFEF] text-shadow-sm mt-4 text-center z-10",
              initial: { y: 30, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.5 },
              "data-testid": "hero-subtitle",
              children: "TUNG TUNG TUNG SAHUR",
            }),
            (0, Pn.jsx)(Es.p, {
              className:
                "font-mono text-lg md:text-xl text-[#C2956A] mt-6 text-center max-w-xl z-10",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.7 },
              children: "THE KING OF BRAIN ROTS DESERVES THE CROWN",
            }),
            (0, Pn.jsx)(Es.div, {
              className: "flex flex-col sm:flex-row gap-4 mt-10 z-10",
              initial: { y: 30, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.9 },
              children: (0, Pn.jsx)("a", {
                href: hl,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "btn-primary px-10 py-4 text-2xl flex items-center gap-3 hover:rotate-0 transition-transform",
                "data-testid": "buy-button",
                children: "BUY $TRIPLET",
              }),
            }),
            (0, Pn.jsxs)(Es.div, {
              className: "flex gap-6 mt-8 z-10",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.1 },
              children: [
                (0, Pn.jsx)("a", {
                  href: pl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className:
                    "social-btn border-[#E5BA7F] text-[#E5BA7F] hover:border-[#E5BA7F]",
                  "data-testid": "x-link",
                  title: "X Community",
                  children: (0, Pn.jsx)(vl, { className: "w-7 h-7" }),
                }),
                (0, Pn.jsx)("a", {
                  href: ml,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className:
                    "social-btn border-[#ff0050] text-[#00f2ea] hover:border-[#00f2ea]",
                  "data-testid": "tiktok-link",
                  title: "TikTok",
                  children: (0, Pn.jsx)(bl, { className: "w-7 h-7" }),
                }),
                (0, Pn.jsx)("a", {
                  href: "https://t.me/TripleTCommunity",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className:
                    "social-btn border-[#0088cc] text-[#0088cc] hover:border-[#0088cc]",
                  "data-testid": "telegram-link",
                  title: "Telegram",
                  children: (0, Pn.jsx)(wl, { className: "w-7 h-7" }),
                }),
              ],
            }),
            (0, Pn.jsx)(Es.div, {
              className: "mt-12 w-full max-w-2xl px-4 z-10",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.3 },
              children: (0, Pn.jsx)("div", {
                className:
                  "ca-box p-4 cursor-pointer transition-all " +
                  (t ? "copy-success" : ""),
                onClick: () => {
                  navigator.clipboard.writeText(fl),
                    n(!0),
                    rl.success("Contract Address Copied!"),
                    setTimeout(() => n(!1), 2e3);
                },
                "data-testid": "contract-address",
                children: (0, Pn.jsxs)("div", {
                  className: "flex items-center justify-between gap-4",
                  children: [
                    (0, Pn.jsx)("p", {
                      className:
                        "font-mono text-xs md:text-sm text-[#C2956A] break-all",
                      children: fl,
                    }),
                    (0, Pn.jsx)("button", {
                      className:
                        "flex-shrink-0 text-[#E5BA7F] hover:text-[#DDB88C] transition-colors",
                      children: t
                        ? (0, Pn.jsx)(Us, { size: 24 })
                        : (0, Pn.jsx)($s, { size: 24 }),
                    }),
                  ],
                }),
              }),
            }),
            (0, Pn.jsx)("div", {
              className: "absolute bottom-4 left-1/2 -translate-x-1/2 z-10",
              children: (0, Pn.jsx)(Es.div, {
                animate: { y: [0, 10, 0] },
                transition: { repeat: 1 / 0, duration: 1.5 },
                className: "text-[#E5BA7F]",
                children: (0, Pn.jsx)(Is, { size: 40 }),
              }),
            }),
          ],
        });
      },
      Sl = () =>
        (0, Pn.jsx)("div", {
          className: "marquee-container py-3",
          "data-testid": "marquee-section",
          children: (0, Pn.jsxs)(zs.A, {
            gradient: !1,
            speed: 60,
            children: [
              (0, Pn.jsx)("span", {
                className:
                  "font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8",
                children: "TUNG TUNG TUNG SAHUR",
              }),
              (0, Pn.jsx)("span", {
                className:
                  "font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8",
                children: "BRAIN ROT KING",
              }),
              (0, Pn.jsx)("span", {
                className:
                  "font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8",
                children: "BUY $TRIPLET",
              }),
              (0, Pn.jsx)("span", {
                className:
                  "font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8",
                children: "PUMP IT",
              }),
              (0, Pn.jsx)("span", {
                className:
                  "font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8",
                children: "TRIPLE T",
              }),
            ],
          }),
        }),
      El = () =>
        (0, Pn.jsxs)("section", {
          className: "py-24 px-4 relative overflow-hidden",
          "data-testid": "lore-section",
          children: [
            (0, Pn.jsxs)("div", {
              className: "absolute inset-0 z-0",
              children: [
                (0, Pn.jsx)("img", {
                  src: "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/4ceiliw9_image.png",
                  alt: "",
                  className: "w-full h-full object-cover",
                }),
                (0, Pn.jsx)("div", {
                  className: "absolute inset-0 bg-[#1A1A1A]/70",
                }),
              ],
            }),
            (0, Pn.jsxs)("div", {
              className: "relative z-10 max-w-4xl mx-auto",
              children: [
                (0, Pn.jsxs)(Es.div, {
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6 },
                  children: [
                    (0, Pn.jsx)("h2", {
                      className:
                        "font-bangers text-5xl md:text-7xl text-[#E5BA7F] text-shadow mb-12 text-left",
                      children: "THE LORE",
                    }),
                    (0, Pn.jsx)("div", {
                      className: "card-wood p-8 md:p-12",
                      children: (0, Pn.jsxs)("div", {
                        className: "flex flex-col gap-6",
                        children: [
                          (0, Pn.jsx)("p", {
                            className:
                              "font-mono text-lg md:text-xl text-[#DDB88C] leading-relaxed",
                            children:
                              "Memes come and go. That's the nature of internet.",
                          }),
                          (0, Pn.jsx)("p", {
                            className:
                              "font-mono text-base md:text-lg text-[#C2956A] leading-relaxed",
                            children:
                              "A character blows up on TikTok, floods every timeline for a week, and then disappears like it never existed. I've watched this cycle play out hundreds of times.",
                          }),
                          (0, Pn.jsx)("p", {
                            className:
                              "font-mono text-base md:text-lg text-[#C2956A] leading-relaxed",
                            children:
                              "But every now and then, something different happens. A character breaks through and stays.",
                          }),
                          (0, Pn.jsxs)("p", {
                            className:
                              "font-mono text-lg md:text-xl text-[#EFEFEF] leading-relaxed",
                            children: [
                              (0, Pn.jsx)("span", {
                                className: "text-[#E5BA7F] font-bold",
                                children: "Tung Tung Tung Sahur",
                              }),
                              ", or ",
                              (0, Pn.jsx)("span", {
                                className: "text-[#DDB88C] font-bold",
                                children: "Triple T",
                              }),
                              " as most of us call him, is that character.",
                            ],
                          }),
                          (0, Pn.jsx)("p", {
                            className:
                              "font-mono text-xl md:text-2xl text-[#E5BA7F] leading-relaxed font-bold",
                            children:
                              "And I believe he deserves a token into multi-millions.",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, Pn.jsx)(xl, {}),
              ],
            }),
          ],
        }),
      Tl = () =>
        (0, Pn.jsxs)("section", {
          className: "py-24 px-4 relative overflow-hidden",
          "data-testid": "how-to-buy-section",
          children: [
            (0, Pn.jsxs)("div", {
              className: "absolute inset-0 z-0",
              children: [
                (0, Pn.jsx)("img", {
                  src: "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/syplgzwt_image.png",
                  alt: "",
                  className: "w-full h-full object-cover",
                }),
                (0, Pn.jsx)("div", {
                  className: "absolute inset-0 bg-[#1A1A1A]/75",
                }),
              ],
            }),
            (0, Pn.jsxs)("div", {
              className: "relative z-10 max-w-5xl mx-auto",
              children: [
                (0, Pn.jsx)(Es.h2, {
                  className:
                    "font-bangers text-5xl md:text-7xl text-[#E5BA7F] text-shadow mb-16 text-left",
                  initial: { opacity: 0, x: -30 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: !0 },
                  children: "HOW TO BUY",
                }),
                (0, Pn.jsx)("div", {
                  className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                  children: [
                    {
                      number: "1",
                      title: "Create a Wallet",
                      description:
                        "Download Phantom or Solflare wallet and create a new wallet. Save your seed phrase safely.",
                    },
                    {
                      number: "2",
                      title: "Get SOL",
                      description:
                        "Buy SOL from an exchange like Coinbase or Binance and send it to your wallet address.",
                    },
                    {
                      number: "3",
                      title: "Go to PumpFun",
                      description:
                        "Visit pump.fun and connect your wallet. Search for $TripleT or use our direct link.",
                    },
                    {
                      number: "4",
                      title: "Swap for $TripleT",
                      description:
                        "Enter the amount of SOL you want to swap and confirm the transaction. Welcome aboard!",
                    },
                  ].map((e, t) =>
                    (0, Pn.jsxs)(
                      Es.div,
                      {
                        className: "step-card card-wood p-6 pl-20",
                        initial: { opacity: 0, y: 30 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: !0 },
                        transition: { delay: 0.1 * t },
                        "data-testid": `step-${e.number}`,
                        children: [
                          (0, Pn.jsx)("div", {
                            className: "step-number",
                            children: e.number,
                          }),
                          (0, Pn.jsx)("h3", {
                            className:
                              "font-bangers text-2xl text-[#E5BA7F] mb-3",
                            children: e.title,
                          }),
                          (0, Pn.jsx)("p", {
                            className: "font-mono text-sm text-[#C2956A]",
                            children: e.description,
                          }),
                        ],
                      },
                      e.number
                    )
                  ),
                }),
                (0, Pn.jsx)(Es.div, {
                  className: "mt-12 text-center",
                  initial: { opacity: 0 },
                  whileInView: { opacity: 1 },
                  viewport: { once: !0 },
                  transition: { delay: 0.5 },
                  children: (0, Pn.jsxs)("a", {
                    href: hl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "btn-primary inline-flex items-center gap-3 px-12 py-5 text-2xl",
                    "data-testid": "buy-button-secondary",
                    children: [(0, Pn.jsx)(Hs, { size: 24 }), "BUY ON PUMPFUN"],
                  }),
                }),
                (0, Pn.jsx)(xl, {}),
              ],
            }),
          ],
        }),
      Pl = () =>
        (0, Pn.jsxs)("footer", {
          className: "py-16 px-4 relative overflow-hidden",
          "data-testid": "footer-section",
          children: [
            (0, Pn.jsxs)("div", {
              className: "absolute inset-0 z-0",
              children: [
                (0, Pn.jsx)("img", {
                  src: "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/4t1r7twe_IMG_5660.jpeg",
                  alt: "",
                  className: "w-full h-full object-cover",
                }),
                (0, Pn.jsx)("div", {
                  className: "absolute inset-0 bg-[#1A1A1A]/70",
                }),
              ],
            }),
            (0, Pn.jsxs)("div", {
              className: "relative z-10 max-w-5xl mx-auto",
              children: [
                (0, Pn.jsxs)("div", {
                  className:
                    "flex flex-col md:flex-row items-center justify-between gap-8",
                  children: [
                    (0, Pn.jsxs)("div", {
                      className: "flex items-center gap-4",
                      children: [
                        (0, Pn.jsx)("img", {
                          src: gl,
                          alt: "Triple T",
                          className: "w-16 h-16 object-contain",
                        }),
                        (0, Pn.jsxs)("div", {
                          children: [
                            (0, Pn.jsx)("h3", {
                              className: "font-bangers text-3xl text-[#E5BA7F]",
                              children: "TRIPLE T",
                            }),
                            (0, Pn.jsx)("p", {
                              className: "font-mono text-sm text-[#C2956A]",
                              children: "$TripleT",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, Pn.jsxs)("div", {
                      className: "flex gap-4",
                      children: [
                        (0, Pn.jsxs)("a", {
                          href: pl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "btn-secondary px-6 py-3 flex items-center gap-2",
                          children: [
                            (0, Pn.jsx)(vl, { className: "w-5 h-5" }),
                            "X",
                          ],
                        }),
                        (0, Pn.jsxs)("a", {
                          href: ml,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "btn-secondary px-6 py-3 flex items-center gap-2 border-[#ff0050] text-[#00f2ea] hover:bg-[#ff0050] hover:text-white",
                          children: [
                            (0, Pn.jsx)(bl, { className: "w-5 h-5" }),
                            "TikTok",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, Pn.jsx)("div", {
                  className: "mt-12 pt-8 border-t border-[#7F4E2C]/30",
                  children: (0, Pn.jsx)("p", {
                    className:
                      "font-mono text-xs text-[#966B44]/70 text-center max-w-2xl mx-auto",
                    children:
                      "$TRIPLET is a meme coin with no intrinsic value or expectation of financial return. There is no formal team or roadmap. The coin is completely useless and for entertainment purposes only.",
                  }),
                }),
                (0, Pn.jsx)("div", {
                  className: "mt-8 text-center",
                  children: (0, Pn.jsx)("p", {
                    className: "font-mono text-sm text-[#C2956A]",
                    children: "TUNG TUNG TUNG SAHUR - 2026",
                  }),
                }),
              ],
            }),
          ],
        });
    const Cl = function () {
      const [t, n] = (0, e.useState)(!1),
        r = (0, e.useRef)(null);
      return (0, Pn.jsxs)("div", {
        className: "App min-h-screen bg-[#1A1A1A]",
        children: [
          (0, Pn.jsx)("audio", {
            ref: r,
            src: "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/8j10t19y_Tung%20Tung%20Tung%20Tung%20Sahur%20Amapiano.mp3",
            loop: !0,
            preload: "auto",
          }),
          (0, Pn.jsx)(dl, {
            position: "top-center",
            toastOptions: {
              style: {
                background: "#3F2B1E",
                color: "#E5BA7F",
                border: "2px solid #E5BA7F",
                fontFamily: '"JetBrains Mono", monospace',
              },
            },
          }),
          (0, Pn.jsx)(Rs, {
            mode: "wait",
            children: t
              ? (0, Pn.jsxs)(
                  Es.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.5 },
                    children: [
                      (0, Pn.jsx)(kl, {}),
                      (0, Pn.jsx)(Sl, {}),
                      (0, Pn.jsx)(El, {}),
                      (0, Pn.jsx)(Tl, {}),
                      (0, Pn.jsx)(Sl, {}),
                      (0, Pn.jsx)(Pl, {}),
                    ],
                  },
                  "main"
                )
              : (0, Pn.jsx)(
                  yl,
                  {
                    onEnter: () => {
                      r.current &&
                        r.current
                          .play()
                          .catch((e) => console.log("Audio play error:", e)),
                        n(!0);
                    },
                  },
                  "intro"
                ),
          }),
        ],
      });
    };
    t.createRoot(document.getElementById("root")).render(
      (0, Pn.jsx)(e.StrictMode, { children: (0, Pn.jsx)(Cl, {}) })
    );
  })();
})();
//# sourceMappingURL=main.a80cd151.js.map
