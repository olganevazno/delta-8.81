module.exports = function(e, t, n) {
"use strict";
n.d(t, {
a: () => ut
});
var r = n(2411), a = n(66526), i = n(33674);
function o(e, t, n, r) {
return new (n || (n = Promise))(function(a, i) {
function o(e) {
try {
c(r.next(e));
} catch (e) {
i(e);
}
}
function s(e) {
try {
c(r.throw(e));
} catch (e) {
i(e);
}
}
function c(e) {
var t;
e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n(function(e) {
e(t);
})).then(o, s);
}
c((r = r.apply(e, t || [])).next());
});
}
function s() {
return this;
}
function c(e, t) {
var n, r, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: c(0),
throw: c(1),
return: c(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = s), i;
function c(s) {
return function(c) {
return function(s) {
if (n) throw new TypeError("Generator is already executing.");
for (;i && (i = 0, s[0] && (o = 0)), o; ) try {
if (n = 1, r && (a = 2 & s[0] ? r.return : s[0] ? r.throw || ((a = r.return) && a.call(r), 
0) : r.next) && !(a = a.call(r, s[1])).done) return a;
switch (r = 0, a && (s = [ 2 & s[0], a.value ]), s[0]) {
case 0:
case 1:
a = s;
break;

case 4:
return o.label++, {
value: s[1],
done: !1
};

case 5:
o.label++, r = s[1], s = [ 0 ];
continue;

case 7:
s = o.ops.pop(), o.trys.pop();
continue;

default:
if (!(a = o.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
o = 0;
continue;
}
if (3 === s[0] && (!a || s[1] > a[0] && s[1] < a[3])) {
o.label = s[1];
break;
}
if (6 === s[0] && o.label < a[1]) {
o.label = a[1], a = s;
break;
}
if (a && o.label < a[2]) {
o.label = a[2], o.ops.push(s);
break;
}
a[2] && o.ops.pop(), o.trys.pop();
continue;
}
s = t.call(e, o);
} catch (e) {
s = [ 6, e ], r = 0;
} finally {
n = a = 0;
}
if (5 & s[0]) throw s[1];
return {
value: s[0] ? s[1] : void 0,
done: !0
};
}([ s, c ]);
};
}
}
function u(e, t, n) {
if (n || 2 === arguments.length) for (var r, a = 0, i = t.length; a < i; a++) !r && a in t || (r || (r = Array.prototype.slice.call(t, 0, a)), 
r[a] = t[a]);
return e.concat(r || Array.prototype.slice.call(t));
}
function l(e) {
for (var t, n = 1, r = arguments.length; n < r; n++) for (var a in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
return e;
}
var d = function() {
return (d = Object.assign || l).apply(this, arguments);
}, f = "4.1.0";
function h(e, t) {
return new Promise(function(n) {
return setTimeout(n, e, t);
});
}
function v() {
return h(0);
}
function p(e) {
return !!e && "function" == typeof e.then;
}
function m(e, t) {
try {
var n = e();
p(n) ? n.then(function(e) {
return t(!0, e);
}, function(e) {
return t(!1, e);
}) : t(!0, n);
} catch (e) {
t(!1, e);
}
}
function g(e, t, n) {
return void 0 === n && (n = 16), o(this, void 0, void 0, function() {
var r, a, i, o;
return c(this, function(s) {
switch (s.label) {
case 0:
r = Array(e.length), a = Date.now(), i = 0, s.label = 1;

case 1:
return i < e.length ? (r[i] = t(e[i], i), (o = Date.now()) >= a + n ? (a = o, [ 4, h(0) ]) : [ 3, 3 ]) : [ 3, 4 ];

case 2:
s.sent(), s.label = 3;

case 3:
return ++i, [ 3, 1 ];

case 4:
return [ 2, r ];
}
});
});
}
function y() {}
function k(e) {
e.then(void 0, y);
}
function W(e) {
return parseInt(e);
}
function w(e) {
return parseFloat(e);
}
function b(e, t) {
return "number" == typeof e && isNaN(e) ? t : e;
}
function C(e, t) {
return e + (t ? 1 : 0);
}
function S(e) {
return e.reduce(C, 0);
}
function x(e, t) {
if (void 0 === t && (t = 1), Math.abs(t) >= 1) return Math.round(e / t) * t;
var n = 1 / t;
return Math.round(e * n) / n;
}
function _(e, t) {
var n = e[0] >>> 16, r = 65535 & e[0], a = e[1] >>> 16, i = 65535 & e[1], o = t[0] >>> 16, s = 65535 & t[0], c = t[1] >>> 16, u = 0, l = 0, d = 0, f = 0;
d += (f += i + (65535 & t[1])) >>> 16, f &= 65535, l += (d += a + c) >>> 16, d &= 65535, 
u += (l += r + s) >>> 16, l &= 65535, u += n + o, u &= 65535, e[0] = u << 16 | l, 
e[1] = d << 16 | f;
}
function I(e, t) {
var n = e[0] >>> 16, r = 65535 & e[0], a = e[1] >>> 16, i = 65535 & e[1], o = t[0] >>> 16, s = 65535 & t[0], c = t[1] >>> 16, u = 65535 & t[1], l = 0, d = 0, f = 0, h = 0;
f += (h += i * u) >>> 16, h &= 65535, d += (f += a * u) >>> 16, f &= 65535, d += (f += i * c) >>> 16, 
f &= 65535, l += (d += r * u) >>> 16, d &= 65535, l += (d += a * c) >>> 16, d &= 65535, 
l += (d += i * s) >>> 16, d &= 65535, l += n * u + r * c + a * s + i * o, l &= 65535, 
e[0] = l << 16 | d, e[1] = f << 16 | h;
}
function T(e, t) {
var n = e[0];
32 == (t %= 64) ? (e[0] = e[1], e[1] = n) : t < 32 ? (e[0] = n << t | e[1] >>> 32 - t, 
e[1] = e[1] << t | n >>> 32 - t) : (t -= 32, e[0] = e[1] << t | n >>> 32 - t, e[1] = n << t | e[1] >>> 32 - t);
}
function P(e, t) {
0 != (t %= 64) && (t < 32 ? (e[0] = e[1] >>> 32 - t, e[1] = e[1] << t) : (e[0] = e[1] << t - 32, 
e[1] = 0));
}
function R(e, t) {
e[0] ^= t[0], e[1] ^= t[1];
}
var M = [ 4283543511, 3981806797 ], L = [ 3301882366, 444984403 ];
function U(e) {
var t = [ 0, e[0] >>> 1 ];
R(e, t), I(e, M), t[1] = e[0] >>> 1, R(e, t), I(e, L), t[1] = e[0] >>> 1, R(e, t);
}
var O = [ 2277735313, 289559509 ], A = [ 1291169091, 658871167 ], E = [ 0, 5 ], D = [ 0, 1390208809 ], N = [ 0, 944331445 ];
function B(e, t) {
var n = function(e) {
for (var t = new Uint8Array(e.length), n = 0; n < e.length; n++) {
var r = e.charCodeAt(n);
if (r < 0 || r > 127) return (new TextEncoder).encode(e);
t[n] = r;
}
return t;
}(e);
t = t || 0;
var r, a = [ 0, n.length ], i = a[1] % 16, o = a[1] - i, s = [ 0, t ], c = [ 0, t ], u = [ 0, 0 ], l = [ 0, 0 ];
for (r = 0; r < o; r += 16) u[0] = n[r + 4] | n[r + 5] << 8 | n[r + 6] << 16 | n[r + 7] << 24, 
u[1] = n[r] | n[r + 1] << 8 | n[r + 2] << 16 | n[r + 3] << 24, l[0] = n[r + 12] | n[r + 13] << 8 | n[r + 14] << 16 | n[r + 15] << 24, 
l[1] = n[r + 8] | n[r + 9] << 8 | n[r + 10] << 16 | n[r + 11] << 24, I(u, O), T(u, 31), 
I(u, A), R(s, u), T(s, 27), _(s, c), I(s, E), _(s, D), I(l, A), T(l, 33), I(l, O), 
R(c, l), T(c, 31), _(c, s), I(c, E), _(c, N);
u[0] = 0, u[1] = 0, l[0] = 0, l[1] = 0;
var d = [ 0, 0 ];
switch (i) {
case 15:
d[1] = n[r + 14], P(d, 48), R(l, d);

case 14:
d[1] = n[r + 13], P(d, 40), R(l, d);

case 13:
d[1] = n[r + 12], P(d, 32), R(l, d);

case 12:
d[1] = n[r + 11], P(d, 24), R(l, d);

case 11:
d[1] = n[r + 10], P(d, 16), R(l, d);

case 10:
d[1] = n[r + 9], P(d, 8), R(l, d);

case 9:
d[1] = n[r + 8], R(l, d), I(l, A), T(l, 33), I(l, O), R(c, l);

case 8:
d[1] = n[r + 7], P(d, 56), R(u, d);

case 7:
d[1] = n[r + 6], P(d, 48), R(u, d);

case 6:
d[1] = n[r + 5], P(d, 40), R(u, d);

case 5:
d[1] = n[r + 4], P(d, 32), R(u, d);

case 4:
d[1] = n[r + 3], P(d, 24), R(u, d);

case 3:
d[1] = n[r + 2], P(d, 16), R(u, d);

case 2:
d[1] = n[r + 1], P(d, 8), R(u, d);

case 1:
d[1] = n[r], R(u, d), I(u, O), T(u, 31), I(u, A), R(s, u);
}
return R(s, a), R(c, a), _(s, c), _(c, s), U(s), U(c), _(s, c), _(c, s), ("00000000" + (s[0] >>> 0).toString(16)).slice(-8) + ("00000000" + (s[1] >>> 0).toString(16)).slice(-8) + ("00000000" + (c[0] >>> 0).toString(16)).slice(-8) + ("00000000" + (c[1] >>> 0).toString(16)).slice(-8);
}
function z(e) {
return "function" != typeof e;
}
function q(e) {
return e();
}
function F(e) {
var t = e();
return k(t), t;
}
function G(e, t, n) {
var r = Object.keys(e).filter(function(e) {
return function(e, t) {
return !function(e, t) {
for (var n = 0, r = e.length; n < r; ++n) if (e[n] === t) return !0;
return !1;
}(e, t);
}(n, e);
}), a = g(r, function(n) {
return function(e, t) {
var n = new Promise(function(n) {
var r = Date.now();
m(e.bind(null, t), function() {
for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
var a = Date.now() - r;
if (!e[0]) return n(function() {
return {
error: e[1],
duration: a
};
});
var i = e[1];
if (z(i)) return n(function() {
return {
value: i,
duration: a
};
});
function o(e) {
var t = Date.now();
m(i, function() {
for (var n = [], r = 0; r < arguments.length; r++) n[r] = arguments[r];
var i = a + Date.now() - t;
if (!n[0]) return e({
error: n[1],
duration: i
});
e({
value: n[1],
duration: i
});
});
}
n(function() {
return new Promise(o);
});
});
});
return k(n), function() {
return n.then(q);
};
}(e[n], t);
});
function i() {
var e, t, n, i;
return c(this, function(o) {
switch (o.label) {
case 0:
return [ 4, a ];

case 1:
return [ 4, g(o.sent(), F) ];

case 2:
return e = o.sent(), [ 4, Promise.all(e) ];

case 3:
for (t = o.sent(), n = {}, i = 0; i < r.length; ++i) n[r[i]] = t[i];
return [ 2, n ];
}
});
}
return k(a), function() {
return o(this, void 0, void 0, i);
};
}
function K() {
var e = window, t = navigator;
return S([ "MSCSSMatrix" in e, "msSetImmediate" in e, "msIndexedDB" in e, "msMaxTouchPoints" in t, "msPointerEnabled" in t ]) >= 4;
}
function j() {
var e = window, t = navigator;
return S([ "webkitPersistentStorage" in t, "webkitTemporaryStorage" in t, 0 === t.vendor.indexOf("Google"), "webkitResolveLocalFileSystemURL" in e, "BatteryManager" in e, "webkitMediaStream" in e, "webkitSpeechGrammar" in e ]) >= 5;
}
function H() {
var e = window, t = navigator;
return S([ "ApplePayError" in e, "CSSPrimitiveValue" in e, "Counter" in e, 0 === t.vendor.indexOf("Apple"), "getStorageUpdates" in t, "WebKitMediaKeys" in e ]) >= 4;
}
function V() {
var e = window, t = e.HTMLElement, n = e.Document;
return S([ "safari" in e, !("ongestureend" in e), !("TouchEvent" in e), !("orientation" in e), t && !("autocapitalize" in t.prototype), n && "pointerLockElement" in n.prototype ]) >= 4;
}
function Q() {
var e = window;
return !!function(e) {
return /^function\s.*?\{\s*\[native code]\s*}$/.test(String(e));
}(e.print) && S([ "[object WebPageNamespace]" === String(e.browser), "MicrodataExtractor" in e ]) >= 1;
}
function J() {
var e, t, n = window;
return S([ "buildID" in navigator, "MozAppearance" in (null !== (t = null === (e = document.documentElement) || void 0 === e ? void 0 : e.style) && void 0 !== t ? t : {}), "onmozfullscreenchange" in n, "mozInnerScreenX" in n, "CSSMozDocumentRule" in n, "CanvasCaptureMediaStream" in n ]) >= 4;
}
function Z() {
var e = window, t = navigator, n = e.CSS, r = e.HTMLButtonElement;
return S([ !("getStorageUpdates" in t), r && "popover" in r.prototype, "CSSCounterStyleRule" in e, n.supports("font-size-adjust: ex-height 0.5"), n.supports("text-transform: full-width") ]) >= 4;
}
function X() {
var e = document;
return (e.exitFullscreen || e.msExitFullscreen || e.mozCancelFullScreen || e.webkitExitFullscreen).call(e);
}
function Y() {
var e = j(), t = J();
if (!e && !t) return !1;
var n = window;
return S([ "onorientationchange" in n, "orientation" in n, e && !("SharedWorker" in n), t && /android/i.test(navigator.appVersion) ]) >= 2;
}
function $(e) {
return function(e) {
for (var t = 0, n = 0; n < e.length; ++n) t += Math.abs(e[n]);
return t;
}(e.getChannelData(0).subarray(4500));
}
function ee(e) {
if ("timeout" === e.name || "suspended" === e.name) return -3;
throw e;
}
function te() {}
function ne(e) {
var t = new Error(e);
return t.name = e, t;
}
function re(e, t, n) {
var r, a, i;
return void 0 === n && (n = 50), o(this, void 0, void 0, function() {
var o, s;
function u(e, n) {
var r = !1, a = function() {
r = !0, e();
};
s.onload = a, s.onerror = function(e) {
r = !0, n(e);
};
var i = s.style;
i.setProperty("display", "block", "important"), i.position = "absolute", i.top = "0", 
i.left = "0", i.visibility = "hidden", t && "srcdoc" in s ? s.srcdoc = t : s.src = "about:blank", 
o.body.appendChild(s);
var c = function() {
var e, t;
r || ("complete" === (null === (t = null === (e = s.contentWindow) || void 0 === e ? void 0 : e.document) || void 0 === t ? void 0 : t.readyState) ? a() : setTimeout(c, 10));
};
c();
}
return c(this, function(t) {
switch (t.label) {
case 0:
o = document, t.label = 1;

case 1:
return o.body ? [ 3, 3 ] : [ 4, h(n) ];

case 2:
return t.sent(), [ 3, 1 ];

case 3:
s = o.createElement("iframe"), t.label = 4;

case 4:
return t.trys.push([ 4, , 10, 11 ]), [ 4, new Promise(u) ];

case 5:
t.sent(), t.label = 6;

case 6:
return (null === (a = null === (r = s.contentWindow) || void 0 === r ? void 0 : r.document) || void 0 === a ? void 0 : a.body) ? [ 3, 8 ] : [ 4, h(n) ];

case 7:
return t.sent(), [ 3, 6 ];

case 8:
return [ 4, e(s, s.contentWindow) ];

case 9:
return [ 2, t.sent() ];

case 10:
return null === (i = s.parentNode) || void 0 === i || i.removeChild(s), [ 7 ];

case 11:
return [ 2 ];
}
});
});
}
function ae(e) {
for (var t = function(e) {
for (var t, n, r = "Unexpected syntax '".concat(e, "'"), a = /^\s*([a-z-]*)(.*)$/i.exec(e), i = a[1] || void 0, o = {}, s = /([.:#][\w-]+|\[.+?\])/gi, c = function(e, t) {
o[e] = o[e] || [], o[e].push(t);
}; ;) {
var u = s.exec(a[2]);
if (!u) break;
var l = u[0];
switch (l[0]) {
case ".":
c("class", l.slice(1));
break;

case "#":
c("id", l.slice(1));
break;

case "[":
var d = /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(l);
if (!d) throw new Error(r);
c(d[1], null !== (n = null !== (t = d[4]) && void 0 !== t ? t : d[5]) && void 0 !== n ? n : "");
break;

default:
throw new Error(r);
}
}
return [ i, o ];
}(e), n = t[0], r = t[1], a = document.createElement(null != n ? n : "div"), i = 0, o = Object.keys(r); i < o.length; i++) {
var s = o[i], c = r[s].join(" ");
"style" === s ? ie(a.style, c) : a.setAttribute(s, c);
}
return a;
}
function ie(e, t) {
for (var n = 0, r = t.split(";"); n < r.length; n++) {
var a = r[n], i = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(a);
if (i) {
var o = i[1], s = i[2], c = i[4];
e.setProperty(o, s, c || "");
}
}
}
var oe = [ "monospace", "sans-serif", "serif" ], se = [ "sans-serif-thin", "ARNO PRO", "Agency FB", "Arabic Typesetting", "Arial Unicode MS", "AvantGarde Bk BT", "BankGothic Md BT", "Batang", "Bitstream Vera Sans Mono", "Calibri", "Century", "Century Gothic", "Clarendon", "EUROSTILE", "Franklin Gothic", "Futura Bk BT", "Futura Md BT", "GOTHAM", "Gill Sans", "HELV", "Haettenschweiler", "Helvetica Neue", "Humanst521 BT", "Leelawadee", "Letter Gothic", "Levenim MT", "Lucida Bright", "Lucida Sans", "Menlo", "MS Mincho", "MS Outlook", "MS Reference Specialty", "MS UI Gothic", "MT Extra", "MYRIAD PRO", "Marlett", "Meiryo UI", "Microsoft Uighur", "Minion Pro", "Monotype Corsiva", "PMingLiU", "Pristina", "SCRIPTINA", "Segoe UI Light", "Serifa", "SimHei", "Small Fonts", "Staccato222 BT", "TRAJAN PRO", "Univers CE 55 Medium", "Vrinda", "ZWAdobeF" ];
function ce(e, t) {
return o(this, void 0, void 0, function() {
var n, r, a;
return c(this, function(i) {
switch (i.label) {
case 0:
return function(e, t) {
e.width = 240, e.height = 60, t.textBaseline = "alphabetic", t.fillStyle = "#f60", 
t.fillRect(100, 1, 62, 20), t.fillStyle = "#069", t.font = '11pt "Times New Roman"';
var n = "Cwm fjordbank gly ".concat(String.fromCharCode(55357, 56835));
t.fillText(n, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.2)", t.font = "18pt Arial", 
t.fillText(n, 4, 45);
}(e, t), [ 4, v() ];

case 1:
return i.sent(), n = ue(e), r = ue(e), n !== r ? [ 2, [ "unstable", "unstable" ] ] : (function(e, t) {
e.width = 122, e.height = 110, t.globalCompositeOperation = "multiply";
for (var n = 0, r = [ [ "#f2f", 40, 40 ], [ "#2ff", 80, 40 ], [ "#ff2", 60, 80 ] ]; n < r.length; n++) {
var a = r[n], i = a[0], o = a[1], s = a[2];
t.fillStyle = i, t.beginPath(), t.arc(o, s, 40, 0, 2 * Math.PI, !0), t.closePath(), 
t.fill();
}
t.fillStyle = "#f9c", t.arc(60, 60, 60, 0, 2 * Math.PI, !0), t.arc(60, 60, 20, 0, 2 * Math.PI, !0), 
t.fill("evenodd");
}(e, t), [ 4, v() ]);

case 2:
return i.sent(), a = ue(e), [ 2, [ n, a ] ];
}
});
});
}
function ue(e) {
return e.toDataURL();
}
function le(e) {
return b(W(e), null);
}
var de, fe;
function he() {
var e;
return c(this, function(t) {
switch (t.label) {
case 0:
return ye(e = ge()) ? de ? [ 2, u([], de, !0) ] : function() {
var e = document;
return e.fullscreenElement || e.msFullscreenElement || e.mozFullScreenElement || e.webkitFullscreenElement || null;
}() ? [ 4, X() ] : [ 3, 2 ] : [ 3, 2 ];

case 1:
t.sent(), e = ge(), t.label = 2;

case 2:
return ye(e) || (de = e), [ 2, e ];
}
});
}
function ve() {
var e = this;
return function() {
if (void 0 === fe) {
var e = function() {
var t = ge();
ye(t) ? fe = setTimeout(e, 2500) : (de = t, fe = void 0);
};
e();
}
}(), function() {
return o(e, void 0, void 0, he);
};
}
function pe() {
return Promise.resolve(void 0);
}
function me(e) {
return null === e ? null : x(e, 10);
}
function ge() {
var e = screen;
return [ b(w(e.availTop), null), b(w(e.width) - w(e.availWidth) - b(w(e.availLeft), 0), null), b(w(e.height) - w(e.availHeight) - b(w(e.availTop), 0), null), b(w(e.availLeft), null) ];
}
function ye(e) {
for (var t = 0; t < 4; ++t) if (e[t]) return !1;
return !0;
}
function ke(e) {
var t;
return o(this, void 0, void 0, function() {
var n, r, a, i, o, s, u;
return c(this, function(c) {
switch (c.label) {
case 0:
for (n = document, r = n.createElement("div"), a = new Array(e.length), i = {}, 
We(r), u = 0; u < e.length; ++u) "DIALOG" === (o = ae(e[u])).tagName && o.show(), 
We(s = n.createElement("div")), s.appendChild(o), r.appendChild(s), a[u] = o;
c.label = 1;

case 1:
return n.body ? [ 3, 3 ] : [ 4, h(50) ];

case 2:
return c.sent(), [ 3, 1 ];

case 3:
return n.body.appendChild(r), [ 4, v() ];

case 4:
c.sent();
try {
for (u = 0; u < e.length; ++u) a[u].offsetParent || (i[e[u]] = !0);
} finally {
null === (t = r.parentNode) || void 0 === t || t.removeChild(r);
}
return [ 2, i ];
}
});
});
}
function We(e) {
e.style.setProperty("visibility", "hidden", "important"), e.style.setProperty("display", "block", "important");
}
function we(e) {
return matchMedia("(inverted-colors: ".concat(e, ")")).matches;
}
function be(e) {
return matchMedia("(forced-colors: ".concat(e, ")")).matches;
}
function Ce(e) {
return matchMedia("(prefers-contrast: ".concat(e, ")")).matches;
}
function Se(e) {
return matchMedia("(prefers-reduced-motion: ".concat(e, ")")).matches;
}
function xe(e) {
return matchMedia("(dynamic-range: ".concat(e, ")")).matches;
}
var _e = Math, Ie = function() {
return 0;
};
function Te(e) {
return _e.log(e + _e.sqrt(e * e + 1));
}
function Pe(e) {
return _e.log((1 + e) / (1 - e)) / 2;
}
function Re(e) {
return _e.exp(e) - 1 / _e.exp(e) / 2;
}
function Me(e) {
return (_e.exp(e) + 1 / _e.exp(e)) / 2;
}
function Le(e) {
return (_e.exp(2 * e) - 1) / (_e.exp(2 * e) + 1);
}
function Ue(e) {
return _e.exp(e) - 1;
}
function Oe(e) {
return _e.log(1 + e);
}
function Ae(e) {
return _e.pow(_e.PI, e);
}
var Ee = {
default: [],
apple: [ {
font: "-apple-system-body"
} ],
serif: [ {
fontFamily: "serif"
} ],
sans: [ {
fontFamily: "sans-serif"
} ],
mono: [ {
fontFamily: "monospace"
} ],
min: [ {
fontSize: "1px"
} ],
system: [ {
fontFamily: "system-ui"
} ]
};
function De(e, t) {
for (var n = {}, r = {}, a = 0, i = Object.keys(Ee); a < i.length; a++) {
var o = i[a], s = Ee[o], c = s[0], u = void 0 === c ? {} : c, l = s[1], d = void 0 === l ? "mmMwWLliI0fiflO&1" : l, f = e.createElement("span");
f.textContent = d, f.style.whiteSpace = "nowrap";
for (var h = 0, v = Object.keys(u); h < v.length; h++) {
var p = v[h], m = u[p];
void 0 !== m && (f.style[p] = m);
}
n[o] = f, t.appendChild(e.createElement("br")), t.appendChild(f);
}
for (var g = 0, y = Object.keys(Ee); g < y.length; g++) r[o = y[g]] = n[o].getBoundingClientRect().width;
return r;
}
function Ne() {
return "word";
}
var Be = new Set([ 10752, 2849, 2884, 2885, 2886, 2928, 2929, 2930, 2931, 2932, 2960, 2961, 2962, 2963, 2964, 2965, 2966, 2967, 2968, 2978, 3024, 3042, 3088, 3089, 3106, 3107, 32773, 32777, 32777, 32823, 32824, 32936, 32937, 32938, 32939, 32968, 32969, 32970, 32971, 3317, 33170, 3333, 3379, 3386, 33901, 33902, 34016, 34024, 34076, 3408, 3410, 3411, 3412, 3413, 3414, 3415, 34467, 34816, 34817, 34818, 34819, 34877, 34921, 34930, 35660, 35661, 35724, 35738, 35739, 36003, 36004, 36005, 36347, 36348, 36349, 37440, 37441, 37443, 7936, 7937, 7938 ]), ze = new Set([ 34047, 35723, 36063, 34852, 34853, 34854, 34229, 36392, 36795, 38449 ]), qe = [ "FRAGMENT_SHADER", "VERTEX_SHADER" ], Fe = [ "LOW_FLOAT", "MEDIUM_FLOAT", "HIGH_FLOAT", "LOW_INT", "MEDIUM_INT", "HIGH_INT" ], Ge = "WEBGL_debug_renderer_info";
function Ke(e) {
if (e.webgl) return e.webgl.context;
var t, n = document.createElement("canvas");
n.addEventListener("webglCreateContextError", function() {
return t = void 0;
});
for (var r = 0, a = [ "webgl", "experimental-webgl" ]; r < a.length; r++) {
var i = a[r];
try {
t = n.getContext(i);
} catch (e) {}
if (t) break;
}
return e.webgl = {
context: t
}, t;
}
function je(e, t, n) {
var r = e.getShaderPrecisionFormat(e[t], e[n]);
return r ? [ r.rangeMin, r.rangeMax, r.precision ] : [];
}
function He(e) {
return Object.keys(e.__proto__).filter(Ve);
}
function Ve(e) {
return "string" == typeof e && !e.match(/[^A-Z0-9_x]/);
}
function Qe() {
return J();
}
function Je(e) {
return "function" == typeof e.getParameter;
}
var Ze = {
fonts: function() {
var e = this;
return re(function(t, n) {
var r = n.document;
return o(e, void 0, void 0, function() {
var e, t, n, a, i, o, s, u, l, d, f;
function h(e) {
var n = r.createElement("span"), a = n.style;
return a.position = "absolute", a.top = "0", a.left = "0", a.fontFamily = e, n.textContent = "mmMwWLliI0O&1", 
t.appendChild(n), n;
}
function p(e, t) {
return i("'".concat(e, "',").concat(t));
}
function m() {
for (var e = {}, t = function(t) {
e[t] = oe.map(function(e) {
return o(t, e);
});
}, n = 0, r = se; n < r.length; n++) t(r[n]);
return e;
}
function g(e) {
return oe.some(function(t, r) {
return e[r].offsetWidth !== n[t] || e[r].offsetHeight !== a[t];
});
}
function y(e) {
return u(d[e]);
}
return c(this, function(c) {
switch (c.label) {
case 0:
return (e = r.body).style.fontSize = "48px", (t = r.createElement("div")).style.setProperty("visibility", "hidden", "important"), 
n = {}, a = {}, i = h, o = p, s = m, u = g, l = oe.map(i), d = s(), e.appendChild(t), 
[ 4, v() ];

case 1:
for (c.sent(), f = 0; f < oe.length; f++) n[oe[f]] = l[f].offsetWidth, a[oe[f]] = l[f].offsetHeight;
return [ 2, se.filter(y) ];
}
});
});
});
},
domBlockers: function(e) {
var t = (void 0 === e ? {} : e).debug;
return o(this, void 0, void 0, function() {
var e, n, r, a, i;
function o(t) {
return e[t];
}
function s(e) {
return r[e];
}
function u(t) {
var n = e[t];
return S(n.map(s)) > .6 * n.length;
}
return c(this, function(s) {
switch (s.label) {
case 0:
return H() || Y() ? (e = function() {
var e = atob;
return {
abpIndo: [ "#Iklan-Melayang", "#Kolom-Iklan-728", "#SidebarIklan-wrapper", '[title="ALIENBOLA" i]', e("I0JveC1CYW5uZXItYWRz") ],
abpvn: [ ".quangcao", "#mobileCatfish", e("LmNsb3NlLWFkcw=="), '[id^="bn_bottom_fixed_"]', "#pmadv" ],
adBlockFinland: [ ".mainostila", e("LnNwb25zb3JpdA=="), ".ylamainos", e("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"), e("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd") ],
adBlockPersian: [ "#navbar_notice_50", ".kadr", 'TABLE[width="140px"]', "#divAgahi", e("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd") ],
adBlockWarningRemoval: [ "#adblock-honeypot", ".adblocker-root", ".wp_adblock_detect", e("LmhlYWRlci1ibG9ja2VkLWFk"), e("I2FkX2Jsb2NrZXI=") ],
adGuardAnnoyances: [ ".hs-sosyal", "#cookieconsentdiv", 'div[class^="app_gdpr"]', ".as-oil", '[data-cypress="soft-push-notification-modal"]' ],
adGuardBase: [ ".BetterJsPopOverlay", e("I2FkXzMwMFgyNTA="), e("I2Jhbm5lcmZsb2F0MjI="), e("I2NhbXBhaWduLWJhbm5lcg=="), e("I0FkLUNvbnRlbnQ=") ],
adGuardChinese: [ e("LlppX2FkX2FfSA=="), e("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"), "#widget-quan", e("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"), e("YVtocmVmKj0iLjE5NTZobC5jb20vIl0=") ],
adGuardFrench: [ "#pavePub", e("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"), ".mobile_adhesion", ".widgetadv", e("LmFkc19iYW4=") ],
adGuardGerman: [ 'aside[data-portal-id="leaderboard"]' ],
adGuardJapanese: [ "#kauli_yad_1", e("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="), e("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="), e("LmFkZ29vZ2xl"), e("Ll9faXNib29zdFJldHVybkFk") ],
adGuardMobile: [ e("YW1wLWF1dG8tYWRz"), e("LmFtcF9hZA=="), 'amp-embed[type="24smi"]', "#mgid_iframe1", e("I2FkX2ludmlld19hcmVh") ],
adGuardRussian: [ e("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="), e("LnJlY2xhbWE="), 'div[id^="smi2adblock"]', e("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"), "#psyduckpockeball" ],
adGuardSocial: [ e("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="), e("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="), ".etsy-tweet", "#inlineShare", ".popup-social" ],
adGuardSpanishPortuguese: [ "#barraPublicidade", "#Publicidade", "#publiEspecial", "#queTooltip", ".cnt-publi" ],
adGuardTrackingProtection: [ "#qoo-counter", e("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="), e("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="), e("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="), "#top100counter" ],
adGuardTurkish: [ "#backkapat", e("I3Jla2xhbWk="), e("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="), e("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"), e("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==") ],
bulgarian: [ e("dGQjZnJlZW5ldF90YWJsZV9hZHM="), "#ea_intext_div", ".lapni-pop-over", "#xenium_hot_offers" ],
easyList: [ ".yb-floorad", e("LndpZGdldF9wb19hZHNfd2lkZ2V0"), e("LnRyYWZmaWNqdW5reS1hZA=="), ".textad_headline", e("LnNwb25zb3JlZC10ZXh0LWxpbmtz") ],
easyListChina: [ e("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="), e("LmZyb250cGFnZUFkdk0="), "#taotaole", "#aafoot.top_box", ".cfa_popup" ],
easyListCookie: [ ".ezmob-footer", ".cc-CookieWarning", "[data-cookie-number]", e("LmF3LWNvb2tpZS1iYW5uZXI="), ".sygnal24-gdpr-modal-wrap" ],
easyListCzechSlovak: [ "#onlajny-stickers", e("I3Jla2xhbW5pLWJveA=="), e("LnJla2xhbWEtbWVnYWJvYXJk"), ".sklik", e("W2lkXj0ic2tsaWtSZWtsYW1hIl0=") ],
easyListDutch: [ e("I2FkdmVydGVudGll"), e("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="), ".adstekst", e("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="), "#semilo-lrectangle" ],
easyListGermany: [ "#SSpotIMPopSlider", e("LnNwb25zb3JsaW5rZ3J1ZW4="), e("I3dlcmJ1bmdza3k="), e("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"), e("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0=") ],
easyListItaly: [ e("LmJveF9hZHZfYW5udW5jaQ=="), ".sb-box-pubbliredazionale", e("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"), e("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"), e("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==") ],
easyListLithuania: [ e("LnJla2xhbW9zX3RhcnBhcw=="), e("LnJla2xhbW9zX251b3JvZG9z"), e("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"), e("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"), e("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd") ],
estonian: [ e("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==") ],
fanboyAnnoyances: [ "#ac-lre-player", ".navigate-to-top", "#subscribe_popup", ".newsletter_holder", "#back-top" ],
fanboyAntiFacebook: [ ".util-bar-module-firefly-visible" ],
fanboyEnhancedTrackers: [ ".open.pushModal", "#issuem-leaky-paywall-articles-zero-remaining-nag", "#sovrn_container", 'div[class$="-hide"][zoompage-fontsize][style="display: block;"]', ".BlockNag__Card" ],
fanboySocial: [ "#FollowUs", "#meteored_share", "#social_follow", ".article-sharer", ".community__social-desc" ],
frellwitSwedish: [ e("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="), e("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="), "article.category-samarbete", e("ZGl2LmhvbGlkQWRz"), "ul.adsmodern" ],
greekAdBlock: [ e("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"), e("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="), e("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"), "DIV.agores300", "TABLE.advright" ],
hungarian: [ "#cemp_doboz", ".optimonk-iframe-container", e("LmFkX19tYWlu"), e("W2NsYXNzKj0iR29vZ2xlQWRzIl0="), "#hirdetesek_box" ],
iDontCareAboutCookies: [ '.alert-info[data-block-track*="CookieNotice"]', ".ModuleTemplateCookieIndicator", ".o--cookies--container", "#cookies-policy-sticky", "#stickyCookieBar" ],
icelandicAbp: [ e("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==") ],
latvian: [ e("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="), e("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==") ],
listKr: [ e("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="), e("I2xpdmVyZUFkV3JhcHBlcg=="), e("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="), e("aW5zLmZhc3R2aWV3LWFk"), ".revenue_unit_item.dable" ],
listeAr: [ e("LmdlbWluaUxCMUFk"), ".right-and-left-sponsers", e("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="), e("YVtocmVmKj0iYm9vcmFxLm9yZyJd"), e("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd") ],
listeFr: [ e("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="), e("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="), e("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="), ".site-pub-interstitiel", 'div[id^="crt-"][data-criteo-id]' ],
officialPolish: [ "#ceneo-placeholder-ceneo-12", e("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"), e("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="), e("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="), e("ZGl2I3NrYXBpZWNfYWQ=") ],
ro: [ e("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"), e("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"), e("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="), e("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"), 'a[href^="/url/"]' ],
ruAd: [ e("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"), e("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="), e("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="), "#pgeldiz", ".yandex-rtb-block" ],
thaiAds: [ "a[href*=macau-uta-popup]", e("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="), e("LmFkczMwMHM="), ".bumq", ".img-kosana" ],
webAnnoyancesUltralist: [ "#mod-social-share-2", "#social-tools", e("LmN0cGwtZnVsbGJhbm5lcg=="), ".zergnet-recommend", ".yt.btn-link.btn-md.btn" ]
};
}(), n = Object.keys(e), [ 4, ke((i = []).concat.apply(i, n.map(o))) ]) : [ 2, void 0 ];

case 1:
return r = s.sent(), t && function(e, t) {
for (var n = "DOM blockers debug:\n```", r = 0, a = Object.keys(e); r < a.length; r++) {
var i = a[r];
n += "\n".concat(i, ":");
for (var o = 0, s = e[i]; o < s.length; o++) {
var c = s[o];
n += "\n  ".concat(t[c] ? "🚫" : "➡️", " ").concat(c);
}
}
console.log("".concat(n, "\n```"));
}(e, r), (a = n.filter(u)).sort(), [ 2, a ];
}
});
});
},
fontPreferences: function() {
return e = De, void 0 === t && (t = 4e3), re(function(n, r) {
var a = r.document, i = a.body, o = i.style;
o.width = "".concat(t, "px"), o.webkitTextSizeAdjust = o.textSizeAdjust = "none", 
j() ? i.style.zoom = "".concat(1 / r.devicePixelRatio) : H() && (i.style.zoom = "reset");
var s = a.createElement("div");
return s.textContent = u([], Array(t / 20 | 0), !0).map(Ne).join(" "), i.appendChild(s), 
e(a, i);
}, '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">');
var e, t;
},
audio: function() {
return H() && Z() && Q() ? -4 : function() {
var e = window, t = e.OfflineAudioContext || e.webkitOfflineAudioContext;
if (!t) return -2;
if (H() && !V() && !function() {
var e = window;
return S([ "DOMRectList" in e, "RTCPeerConnectionIceEvent" in e, "SVGGeometryElement" in e, "ontransitioncancel" in e ]) >= 3;
}()) return -1;
var n = new t(1, 5e3, 44100), r = n.createOscillator();
r.type = "triangle", r.frequency.value = 1e4;
var a = n.createDynamicsCompressor();
a.threshold.value = -50, a.knee.value = 40, a.ratio.value = 12, a.attack.value = 0, 
a.release.value = .25, r.connect(a), a.connect(n.destination), r.start(0);
var i = function(e) {
var t = te;
return [ new Promise(function(n, r) {
var a = !1, i = 0, o = 0;
function s() {
return r(ne("timeout"));
}
e.oncomplete = function(e) {
return n(e.renderedBuffer);
};
var c = function() {
setTimeout(s, Math.min(500, o + 5e3 - Date.now()));
}, u = function() {
try {
var t = e.startRendering();
switch (p(t) && k(t), e.state) {
case "running":
o = Date.now(), a && c();
break;

case "suspended":
document.hidden || i++, a && i >= 3 ? r(ne("suspended")) : setTimeout(u, 500);
}
} catch (e) {
r(e);
}
};
u(), t = function() {
a || (a = !0, o > 0 && c());
};
}), t ];
}(n), o = i[0], s = i[1], c = o.then($, ee);
return k(c), function() {
return s(), c;
};
}();
},
screenFrame: function() {
var e = this;
if (H() && Z() && Q()) return pe;
var t = ve();
function n() {
var e, n;
return c(this, function(r) {
switch (r.label) {
case 0:
return [ 4, t() ];

case 1:
return e = r.sent(), [ 2, [ (n = me)(e[0]), n(e[1]), n(e[2]), n(e[3]) ] ];
}
});
}
return function() {
return o(e, void 0, void 0, n);
};
},
canvas: function() {
return function(e) {
return o(this, void 0, void 0, function() {
var t, n, r, a, i, o, s;
return c(this, function(c) {
switch (c.label) {
case 0:
return t = !1, a = function() {
var e = document.createElement("canvas");
return e.width = 1, e.height = 1, [ e, e.getContext("2d") ];
}(), i = a[0], o = a[1], function(e, t) {
return !(!t || !e.toDataURL);
}(i, o) ? [ 3, 1 ] : (n = r = "unsupported", [ 3, 4 ]);

case 1:
return t = function(e) {
return e.rect(0, 0, 10, 10), e.rect(2, 2, 6, 6), !e.isPointInPath(5, 5, "evenodd");
}(o), e ? (n = r = "skipped", [ 3, 4 ]) : [ 3, 2 ];

case 2:
return [ 4, ce(i, o) ];

case 3:
s = c.sent(), n = s[0], r = s[1], c.label = 4;

case 4:
return [ 2, {
winding: t,
geometry: n,
text: r
} ];
}
});
});
}(H() && Z() && Q());
},
osCpu: function() {
return navigator.oscpu;
},
languages: function() {
var e = navigator, t = [], n = e.language || e.userLanguage || e.browserLanguage || e.systemLanguage;
if (void 0 !== n && t.push([ n ]), Array.isArray(e.languages)) j() && function() {
var e = window;
return S([ !("MediaSettingsRange" in e), "RTCEncodedAudioFrame" in e, "" + e.Intl == "[object Intl]", "" + e.Reflect == "[object Reflect]" ]) >= 3;
}() || t.push(e.languages); else if ("string" == typeof e.languages) {
var r = e.languages;
r && t.push(r.split(","));
}
return t;
},
colorDepth: function() {
return window.screen.colorDepth;
},
deviceMemory: function() {
return b(w(navigator.deviceMemory), void 0);
},
screenResolution: function() {
if (!(H() && Z() && Q())) return e = screen, (n = [ (t = le)(e.width), t(e.height) ]).sort().reverse(), 
n;
var e, t, n;
},
hardwareConcurrency: function() {
return b(W(navigator.hardwareConcurrency), void 0);
},
timezone: function() {
var e, t = null === (e = window.Intl) || void 0 === e ? void 0 : e.DateTimeFormat;
if (t) {
var n = (new t).resolvedOptions().timeZone;
if (n) return n;
}
var r = -function() {
var e = (new Date).getFullYear();
return Math.max(w(new Date(e, 0, 1).getTimezoneOffset()), w(new Date(e, 6, 1).getTimezoneOffset()));
}();
return "UTC".concat(r >= 0 ? "+" : "").concat(Math.abs(r));
},
sessionStorage: function() {
try {
return !!window.sessionStorage;
} catch (e) {
return !0;
}
},
localStorage: function() {
try {
return !!window.localStorage;
} catch (e) {
return !0;
}
},
indexedDB: function() {
if (!K() && (e = window, t = navigator, !(S([ "msWriteProfilerMark" in e, "MSStream" in e, "msLaunchUri" in t, "msSaveBlob" in t ]) >= 3) || K())) try {
return !!window.indexedDB;
} catch (e) {
return !0;
}
var e, t;
},
openDatabase: function() {
return !!window.openDatabase;
},
cpuClass: function() {
return navigator.cpuClass;
},
platform: function() {
var e = navigator.platform;
return "MacIntel" === e && H() && !V() ? function() {
if ("iPad" === navigator.platform) return !0;
var e = screen, t = e.width / e.height;
return S([ "MediaSource" in window, !!Element.prototype.webkitRequestFullscreen, t > .65 && t < 1.53 ]) >= 2;
}() ? "iPad" : "iPhone" : e;
},
plugins: function() {
var e = navigator.plugins;
if (e) {
for (var t = [], n = 0; n < e.length; ++n) {
var r = e[n];
if (r) {
for (var a = [], i = 0; i < r.length; ++i) {
var o = r[i];
a.push({
type: o.type,
suffixes: o.suffixes
});
}
t.push({
name: r.name,
description: r.description,
mimeTypes: a
});
}
}
return t;
}
},
touchSupport: function() {
var e, t = navigator, n = 0;
void 0 !== t.maxTouchPoints ? n = W(t.maxTouchPoints) : void 0 !== t.msMaxTouchPoints && (n = t.msMaxTouchPoints);
try {
document.createEvent("TouchEvent"), e = !0;
} catch (t) {
e = !1;
}
return {
maxTouchPoints: n,
touchEvent: e,
touchStart: "ontouchstart" in window
};
},
vendor: function() {
return navigator.vendor || "";
},
vendorFlavors: function() {
for (var e = [], t = 0, n = [ "chrome", "safari", "__crWeb", "__gCrWeb", "yandex", "__yb", "__ybro", "__firefox__", "__edgeTrackingPreventionStatistics", "webkit", "oprt", "samsungAr", "ucweb", "UCShellJava", "puffinDevice" ]; t < n.length; t++) {
var r = n[t], a = window[r];
a && "object" == (0, i.a)(a) && e.push(r);
}
return e.sort();
},
cookiesEnabled: function() {
var e = document;
try {
e.cookie = "cookietest=1; SameSite=Strict;";
var t = -1 !== e.cookie.indexOf("cookietest=");
return e.cookie = "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT", 
t;
} catch (e) {
return !1;
}
},
colorGamut: function() {
for (var e = 0, t = [ "rec2020", "p3", "srgb" ]; e < t.length; e++) {
var n = t[e];
if (matchMedia("(color-gamut: ".concat(n, ")")).matches) return n;
}
},
invertedColors: function() {
return !!we("inverted") || !we("none") && void 0;
},
forcedColors: function() {
return !!be("active") || !be("none") && void 0;
},
monochrome: function() {
if (matchMedia("(min-monochrome: 0)").matches) {
for (var e = 0; e <= 100; ++e) if (matchMedia("(max-monochrome: ".concat(e, ")")).matches) return e;
throw new Error("Too high value");
}
},
contrast: function() {
return Ce("no-preference") ? 0 : Ce("high") || Ce("more") ? 1 : Ce("low") || Ce("less") ? -1 : Ce("forced") ? 10 : void 0;
},
reducedMotion: function() {
return !!Se("reduce") || !Se("no-preference") && void 0;
},
hdr: function() {
return !!xe("high") || !xe("standard") && void 0;
},
math: function() {
var e, t = _e.acos || Ie, n = _e.acosh || Ie, r = _e.asin || Ie, a = _e.asinh || Ie, i = _e.atanh || Ie, o = _e.atan || Ie, s = _e.sin || Ie, c = _e.sinh || Ie, u = _e.cos || Ie, l = _e.cosh || Ie, d = _e.tan || Ie, f = _e.tanh || Ie, h = _e.exp || Ie, v = _e.expm1 || Ie, p = _e.log1p || Ie;
return {
acos: t(.12312423423423424),
acosh: n(1e308),
acoshPf: (e = 1e154, _e.log(e + _e.sqrt(e * e - 1))),
asin: r(.12312423423423424),
asinh: a(1),
asinhPf: Te(1),
atanh: i(.5),
atanhPf: Pe(.5),
atan: o(.5),
sin: s(-1e300),
sinh: c(1),
sinhPf: Re(1),
cos: u(10.000000000123),
cosh: l(1),
coshPf: Me(1),
tan: d(-1e300),
tanh: f(1),
tanhPf: Le(1),
exp: h(1),
expm1: v(1),
expm1Pf: Ue(1),
log1p: p(10),
log1pPf: Oe(10),
powPI: Ae(-100)
};
},
pdfViewerEnabled: function() {
return navigator.pdfViewerEnabled;
},
architecture: function() {
var e = new Float32Array(1), t = new Uint8Array(e.buffer);
return e[0] = 1 / 0, e[0] = e[0] - e[0], t[3];
},
applePay: function() {
var e = window.ApplePaySession;
if ("function" != typeof (null == e ? void 0 : e.canMakePayments)) return -1;
try {
return e.canMakePayments() ? 1 : 0;
} catch (e) {
return function(e) {
if (e instanceof Error) {
if ("InvalidAccessError" === e.name) {
if (/\bfrom\b.*\binsecure\b/i.test(e.message)) return -2;
if (/\bdifferent\b.*\borigin\b.*top.level\b.*\bframe\b/i.test(e.message)) return -3;
}
if ("SecurityError" === e.name && /\bthird.party iframes?.*\bnot.allowed\b/i.test(e.message)) return -3;
}
throw e;
}(e);
}
},
privateClickMeasurement: function() {
var e, t = document.createElement("a"), n = null !== (e = t.attributionSourceId) && void 0 !== e ? e : t.attributionsourceid;
return void 0 === n ? void 0 : String(n);
},
webGlBasics: function(e) {
var t, n, r, a, i, o, s = Ke(e.cache);
if (!s) return -1;
if (!Je(s)) return -2;
var c = Qe() ? null : s.getExtension(Ge);
return {
version: (null === (t = s.getParameter(s.VERSION)) || void 0 === t ? void 0 : t.toString()) || "",
vendor: (null === (n = s.getParameter(s.VENDOR)) || void 0 === n ? void 0 : n.toString()) || "",
vendorUnmasked: c ? null === (r = s.getParameter(c.UNMASKED_VENDOR_WEBGL)) || void 0 === r ? void 0 : r.toString() : "",
renderer: (null === (a = s.getParameter(s.RENDERER)) || void 0 === a ? void 0 : a.toString()) || "",
rendererUnmasked: c ? null === (i = s.getParameter(c.UNMASKED_RENDERER_WEBGL)) || void 0 === i ? void 0 : i.toString() : "",
shadingLanguageVersion: (null === (o = s.getParameter(s.SHADING_LANGUAGE_VERSION)) || void 0 === o ? void 0 : o.toString()) || ""
};
},
webGlExtensions: function(e) {
var t = Ke(e.cache);
if (!t) return -1;
if (!Je(t)) return -2;
var n = t.getSupportedExtensions(), r = t.getContextAttributes(), a = [], i = [], o = [], s = [];
if (r) for (var c = 0, u = Object.keys(r); c < u.length; c++) {
var l = u[c];
a.push("".concat(l, "=").concat(r[l]));
}
for (var d = 0, f = He(t); d < f.length; d++) {
var h = t[W = f[d]];
i.push("".concat(W, "=").concat(h).concat(Be.has(h) ? "=".concat(t.getParameter(h)) : ""));
}
if (n) for (var v = 0, p = n; v < p.length; v++) {
var m = p[v];
if (m !== Ge || !Qe()) {
var g = t.getExtension(m);
if (g) for (var y = 0, k = He(g); y < k.length; y++) {
var W;
h = g[W = k[y]], o.push("".concat(W, "=").concat(h).concat(ze.has(h) ? "=".concat(t.getParameter(h)) : ""));
}
}
}
for (var w = 0, b = qe; w < b.length; w++) for (var C = b[w], S = 0, x = Fe; S < x.length; S++) {
var _ = x[S], I = je(t, C, _);
s.push("".concat(C, ".").concat(_, "=").concat(I.join(",")));
}
return o.sort(), i.sort(), {
contextAttributes: a,
parameters: i,
shaderPrecisions: s,
extensions: n,
extensionParameters: o
};
}
};
function Xe(e) {
return G(Ze, e, []);
}
function Ye(e) {
var t = function(e) {
if (Y()) return .4;
if (H()) return !V() || Z() && Q() ? .3 : .5;
var t = "value" in e.platform ? e.platform.value : "";
return /^Win/.test(t) ? .6 : /^Mac/.test(t) ? .5 : .7;
}(e), n = function(e) {
return x(.99 + .01 * e, 1e-4);
}(t);
return {
score: t,
comment: "$ if upgrade to Pro: https://fpjs.dev/pro".replace(/\$/g, "".concat(n))
};
}
function $e(e, t) {
return t instanceof Error ? function(e) {
var t;
return d({
name: e.name,
message: e.message,
stack: null === (t = e.stack) || void 0 === t ? void 0 : t.split("\n")
}, e);
}(t) : t;
}
function et(e) {
return JSON.stringify(e, $e, 2);
}
function tt(e) {
return B(function(e) {
for (var t = "", n = 0, r = Object.keys(e).sort(); n < r.length; n++) {
var a = r[n], i = e[a], o = "error" in i ? "error" : JSON.stringify(i.value);
t += "".concat(t ? "|" : "").concat(a.replace(/([:|\\])/g, "\\$1"), ":").concat(o);
}
return t;
}(e));
}
function nt(e) {
return void 0 === e && (e = 50), function(e, t) {
void 0 === t && (t = 1 / 0);
var n = window.requestIdleCallback;
return n ? new Promise(function(e) {
return n.call(window, function() {
return e();
}, {
timeout: t
});
}) : h(Math.min(e, t));
}(e, 2 * e);
}
function rt(e, t) {
var n = Date.now();
return {
get: function(r) {
return o(this, void 0, void 0, function() {
var a, i, o;
return c(this, function(s) {
switch (s.label) {
case 0:
return a = Date.now(), [ 4, e() ];

case 1:
return i = s.sent(), o = function(e) {
var t;
return {
get visitorId() {
return void 0 === t && (t = tt(this.components)), t;
},
set visitorId(e) {
t = e;
},
confidence: Ye(e),
components: e,
version: f
};
}(i), (t || (null == r ? void 0 : r.debug)) && console.log("Copy the text below to get the debug data:\n\n```\nversion: ".concat(o.version, "\nuserAgent: ").concat(navigator.userAgent, "\ntimeBetweenLoadAndGet: ").concat(a - n, "\nvisitorId: ").concat(o.visitorId, "\ncomponents: ").concat(et(i), "\n```")), 
[ 2, o ];
}
});
});
}
};
}
const at = {
load: function(e) {
var t;
return void 0 === e && (e = {}), o(this, void 0, void 0, function() {
var n, r;
return c(this, function(a) {
switch (a.label) {
case 0:
return (null === (t = e.monitoring) || void 0 === t || t) && function() {
if (!(window.__fpjs_d_m || Math.random() >= .001)) try {
var e = new XMLHttpRequest;
e.open("get", "https://m1.openfpcdn.io/fingerprintjs/v".concat(f, "/npm-monitoring"), !0), 
e.send();
} catch (e) {
console.error(e);
}
}(), n = e.delayFallback, r = e.debug, [ 4, nt(n) ];

case 1:
return a.sent(), [ 2, rt(Xe({
cache: {},
debug: r
}), r) ];
}
});
});
},
hashComponents: tt,
componentsToDebugString: et
};
function it(e, t) {
e -= 325;
var n = ct(), r = n[e];
if (void 0 === it.TZrECM) {
it.StlHeD = function(e, t) {
var n, r, a = [], i = 0, o = "";
for (e = function(e) {
for (var t, n, r = "", a = "", i = 0, o = 0; n = e.charAt(o++); ~n && (t = i % 4 ? 64 * t + n : n, 
i++ % 4) ? r += String.fromCharCode(255 & t >> (-2 * i & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
for (var s = 0, c = r.length; s < c; s++) a += "%" + ("00" + r.charCodeAt(s).toString(16)).slice(-2);
return decodeURIComponent(a);
}(e), r = 0; r < 256; r++) a[r] = r;
for (r = 0; r < 256; r++) i = (i + a[r] + t.charCodeAt(r % t.length)) % 256, n = a[r], 
a[r] = a[i], a[i] = n;
r = 0, i = 0;
for (var s = 0; s < e.length; s++) i = (i + a[r = (r + 1) % 256]) % 256, n = a[r], 
a[r] = a[i], a[i] = n, o += String.fromCharCode(e.charCodeAt(s) ^ a[(a[r] + a[i]) % 256]);
return o;
}, it.WpSjoO = {}, it.TZrECM = !0;
}
var a = e + n[0], i = it.WpSjoO[a];
return i ? r = i : (void 0 === it.DuRlIq && (it.DuRlIq = !0), r = it.StlHeD(r, t), 
it.WpSjoO[a] = r), r;
}
function ot(e, t) {
return e -= 325, ct()[e];
}
function st(e, t) {
e -= 325;
var n = ct(), r = n[e];
if (void 0 === st.gxmRzx) {
st.EACySa = function(e) {
for (var t, n, r = "", a = "", i = 0, o = 0; n = e.charAt(o++); ~n && (t = i % 4 ? 64 * t + n : n, 
i++ % 4) ? r += String.fromCharCode(255 & t >> (-2 * i & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
for (var s = 0, c = r.length; s < c; s++) a += "%" + ("00" + r.charCodeAt(s).toString(16)).slice(-2);
return decodeURIComponent(a);
}, st.tSyuWR = {}, st.gxmRzx = !0;
}
var a = e + n[0], i = st.tSyuWR[a];
return i ? r = i : (r = st.EACySa(r), st.tSyuWR[a] = r), r;
}
function ct() {
var e = [ "Reader", "readZTStri", "mta4mNPutKLKsq", "v3jPDgvY", "W4isl8kAW6VcIW", "ng9StKTPuG", "dZ5lDsuhCKXyW6JcGK8", "nctCp", "a1VdIdpcPxFcNmo0vq", "Eg9Y", "nZuWntG1AxjwBMjy", "wCobW5FdQa4", "ddHlC3XWtvr8W6K", "DMLLDW", "BgvUz3rO", "948402fGLfZG", "W6NdPGtcRMi2", "FWjqq", "1246uZULuJ", "W6qCD2K", "B2zMC2v0", "z3DVt2i", "WOCOW7JdUedcSu/dJ8knWQS", "WPBdTCk9BCo+", "BMDAzxjV", "mJe4nduZnhfgveHbCG", "6112hDQLEt", "4olNKiR", "WRNcP0pdSxacmCk8W5tdTW", "2184534qFTHAr", "571413nTauSS", "4676090bgEaIC", "750585irVnbX", "mJuXqunjs1Pp", "11wFxUfh", "W7RdSbBcO2aQ", "WQ/cN2ZcQJlcGYBcRM/dJG", "d0NdNN0EBaq", "otq4ndaYzKDmzLPh" ];
return (ct = function() {
return e;
})();
}
function ut(e) {
var t = 355, n = 345, i = 361, o = 347, s = 358, c = 349, u = "hj)b", l = 351, d = 360, f = "d8p4", h = 342, v = 341, p = 336, m = "z($v", g = 357, y = "vV7t", k = it, W = st, w = ot, b = {};
b[w(345)] = function(e, t) {
return e > t;
}, b[W(359)] = function(e, t) {
return e !== t;
}, b[w(t)] = function(e, t) {
return e - t;
};
var C = b, S = C[w(n)](arguments[W(352)], 1) && C[k(i, "Y16O")](arguments[1], void 0) ? arguments[1] : {};
e[W(o)](e[W(351)], e[W(s)], C[k(c, u)](e[W(l)][k(d, f)], e[k(h, "c^b@")]));
var x = e[w(339) + W(362)]();
try {
var _ = {};
_[k(334, "vV7t")] = e, _[W(v)] = r.Writer, _[w(338)] = r.Reader, _[k(p, m)] = a.c, 
_.fp = at, new Function(x)[k(g, "sG1*")](this, Object[k(354, y)](S, _))();
} catch (e) {}
}
!function(e) {
for (var t = 346, n = 335, r = "LAJW", a = 331, i = 337, o = 356, s = 330, c = ot, u = st, l = it, d = e(); ;) try {
if (151521 === parseInt(l(t, ")aTt")) / 1 * (-parseInt(l(n, r)) / 2) + -parseInt(l(344, "Ztdh")) / 3 * (-parseInt(u(343)) / 4) + -parseInt(c(a)) / 5 + parseInt(u(i)) / 6 + -parseInt(c(o)) / 7 * (parseInt(l(350, "Ztdh")) / 8) + -parseInt(u(363)) / 9 + parseInt(c(s)) / 10 * (parseInt(c(333)) / 11)) break;
d.push(d.shift());
} catch (e) {
d.push(d.shift());
}
}(ct);
}
