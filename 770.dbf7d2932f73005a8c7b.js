"use strict";

(self.webpackChunk_delta_client = self.webpackChunk_delta_client || []).push([ [ 770 ], {
95770(n, t, e) {
e.r(t), e.d(t, {
default: () => M
});
var o = e(5223), i = e(51091), s = e(46788), c = e(59296), r = e(11495), a = e(60854), l = e(32443), u = e(20423), d = e(10591), h = e(52644), f = e(73299), p = e(98372), m = e(44735);
function b(n, t, e) {
return t = (0, c.a)(t), (0, s.a)(n, v() ? Reflect.construct(t, e || [], (0, c.a)(n).constructor) : t.apply(n, e));
}
function v() {
try {
var n = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
} catch (n) {}
return (v = function() {
return !!n;
})();
}
function w() {
var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", t = h.c.keys.raw[n];
t && h.b.emit("".concat(t.t, ":down"), t);
}
function y() {
(0, m.a)();
return window.innerWidth / window.innerHeight > 16 / 9 ? (0, m.b)(27.662517289073307) / 120 : 9 * (0, 
m.c)(27.662517289073307) / 16 / 120;
}
function k() {
var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
return function(t) {
t.stopPropagation(), t.preventDefault(), h.b.emit(n + ":down");
};
}
function g() {
var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
return function(t) {
t.stopPropagation(), t.preventDefault(), h.b.emit(n + ":up");
};
}
function P() {
var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
return function(t) {
t.stopPropagation(), t.preventDefault(), h.b.emit(n + ":down"), h.b.emit(n + ":up");
};
}
function x(n) {
return n.stopPropagation();
}
function C() {
var n = this, t = (0, u.b)(d.a), e = {
x: 0,
y: 0
}, o = null;
function i(n, t) {
e.x = t.position.x, e.y = t.position.y;
}
function s(o, i) {
var s = .5 * window.innerHeight + (i.position.y - e.y) * (window.innerHeight / 100) * (i.force < 1 ? .5 : i.force / 2), c = .5 * window.innerWidth + (i.position.x - e.x) * (window.innerHeight / 100) * (i.force < 1 ? .5 : i.force / 2);
n.cursorRef.current.style.top = s + "px", n.cursorRef.current.style.left = c + "px", 
t.stage.onMousemove(c, s);
}
function c() {
(o = globalThis.nipplejs.create({
color: "#9e9e9e",
zone: n.zoneRef.current
})).on("start", i), o.on("move", s);
}
function r() {
n.cursorRef.current.src = f.b.proxy.customCursor;
}
function l() {
n.buttonsRef.current.style.zoom = n.getZoom().toString(), n.cursorRef.current.style.transform = "scale(".concat(n.getZoom()), 
n.cursorRef.current.style.transformOrigin = "top left";
}
(0, u.g)(function() {
var t;
delete globalThis.module, delete globalThis.define, (0, p.e)("https://cdnjs.cloudflare.com/ajax/libs/nipplejs/0.10.2/nipplejs.js").then(c), 
n.listenTo(f.b, "customCursor", r)();
var e = l;
e(), window.addEventListener("resize", e);
var i = document.querySelector("#app_canvas")[0];
return null === (t = n.zoneRef.current) || void 0 === t || t.addEventListener("pointerdown", n.setVisibility), 
null == i || i.addEventListener("touchstart", n.setVisibility), n.updateVisibility(), 
function() {
var t;
n.unlisten(), o.destroy(), window.removeEventListener("resize", e), null === (t = n.zoneRef.current) || void 0 === t || t.removeEventListener("pointerdown", n.setVisibility), 
null == i || i.removeEventListener("touchstart", n.setVisibility);
};
}, []);
var h = k, m = g, b = P, v = x;
return (0, a.b)(a.a, {
children: [ (0, a.c)("div", {
id: "zone",
ref: this.zoneRef
}), (0, a.c)("img", {
ref: this.cursorRef,
style: "position: absolute",
src: f.b.proxy.customCursor
}), (0, a.b)("div", {
class: "touch-buttons",
ref: this.buttonsRef,
children: [ (0, a.c)("div", {
class: "wpk-button menu flex align-items-center justify-content-center",
onPointerDown: function() {
return t.state.menuShow = !t.state.menuShow;
},
onMouseMove: v,
children: (0, a.c)("i", {
class: "fas fa-bars"
})
}), (0, a.c)("div", {
class: "wpk-button fullscreen flex align-items-center justify-content-center",
onPointerDown: function() {
return t.setFullScreen();
},
onMouseMove: v,
children: (0, a.c)("i", {
class: "fas fa-expand"
})
}), (0, a.b)("div", {
class: "b-l-buttons",
onMouseMove: v,
children: [ (0, a.c)("div", {
onPointerDown: b("hk-hideChat"),
class: "wpk-button hidden-ovh-chat flex align-items-center justify-content-center",
style: "font-size: 10px;",
children: "CHAT"
}), (0, a.c)("div", {
onPointerDown: b("hk-clearChat"),
class: "wpk-button show-ovh-chat flex align-items-center justify-content-center",
style: "font-size: 10px;",
children: "CLEAR"
}), (0, a.c)("div", {
onPointerDown: b("hk-chatMessage"),
class: "wpk-button flex align-items-center justify-content-center",
children: (0, a.c)("i", {
class: "fas fa-paper-plane"
})
}) ]
}), (0, a.b)("div", {
class: "commands-ovh",
onMouseMove: v,
children: [ (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "qw1X"),
children: "1"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "aam4"),
children: "2"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "kH7H"),
children: "3"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "1E8W"),
children: "4"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "WaAz"),
children: "5"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "uaJE"),
children: "6"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "kMhM"),
children: "7"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "H0G6"),
children: "8"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "Ayeb"),
children: "9"
}), (0, a.c)("div", {
class: "wpk-button commands",
onPointerDown: this.chatCommand.bind(this, "qQhB"),
children: "0"
}) ]
}), (0, a.b)("div", {
class: "wpk-gaming-buttons",
onMouseMove: v,
children: [ (0, a.b)("div", {
class: "circle-transform-container",
children: [ (0, a.c)("div", {
onMouseMove: v,
onPointerDown: h("hk-split16"),
onPointerUp: m("hk-split16"),
class: "wpk-button x16-split flex align-items-center justify-content-center",
children: "16x"
}), (0, a.c)("div", {
onMouseMove: v,
onPointerDown: h("hk-doubleSplit"),
onPointerUp: m("hk-doubleSplit"),
class: "wpk-button double-split flex align-items-center justify-content-center",
children: "2x"
}), (0, a.c)("div", {
onMouseMove: v,
onPointerDown: h("hk-pause"),
onPointerUp: m("hk-pause"),
class: "wpk-button stop-circle flex align-items-center justify-content-center",
children: "PAUSE"
}), (0, a.c)("div", {
onMouseMove: v,
onPointerDown: h("hk-switchPlayer"),
onPointerUp: m("hk-switchPlayer"),
class: "wpk-button tab",
children: "Tab"
}) ]
}), (0, a.c)("div", {
onMouseMove: v,
onPointerDown: h("hk-split"),
onPointerUp: m("hk-split"),
class: "wpk-button split flex align-items-center justify-content-center",
children: (0, a.c)("i", {
class: "fas fa-project-diagram"
})
}), (0, a.c)("div", {
onMouseMove: v,
onPointerDown: h("hk-macroFeed"),
onPointerUp: m("hk-macroFeed"),
class: "wpk-button e-feed flex align-items-center justify-content-center",
children: (0, a.c)("i", {
class: "fas fa-meteor"
})
}), (0, a.b)("div", {
onMouseMove: v,
class: "b-r-buttons",
children: [ (0, a.c)("div", {
class: "wpk-button flex align-items-center justify-content-center",
onPointerDown: h("hk-switchCamera"),
onPointerUp: m("hk-switchCamera"),
children: (0, a.c)("i", {
class: "fas fa-camera-retro"
})
}), (0, a.c)("div", {
class: "wpk-button flex align-items-center justify-content-center",
onPointerDown: function() {
return t.stage.setZoomRelative(-1);
},
children: (0, a.c)("i", {
class: "fas fa-plus"
})
}), (0, a.c)("div", {
class: "wpk-button flex align-items-center justify-content-center",
onPointerDown: function() {
return t.stage.setZoomRelative(1);
},
children: (0, a.c)("i", {
class: "fas fa-minus"
})
}) ]
}) ]
}) ]
}) ]
});
}
var M = function(n) {
function t() {
var n;
return (0, o.a)(this, t), (n = b(this, t, arguments)).state = {
touchControlVisible: !0
}, n.setVisibility = function(t) {
var e = "touch" === t.pointerType || "touchstart" === t.type || f.a.raw.touchControls.value;
if (n.state.touchControlVisible === e) return !0;
n.state.touchControlVisible = e, n.updateVisibility();
}, n.updateVisibility = function() {
n.zoneRef.current.style.display = n.state.touchControlVisible ? "" : "none", n.buttonsRef.current.style.display = n.state.touchControlVisible ? "" : "none", 
n.cursorRef.current.style.display = n.state.touchControlVisible ? "" : "none";
}, n.chatCommand = w, n.zoneRef = (0, l.f)(), n.buttonsRef = (0, l.f)(), n.cursorRef = (0, 
l.f)(), n;
}
return (0, r.a)(t, n), (0, i.a)(t, [ {
key: "getZoom",
value: y
}, {
key: "render",
value: C
} ]);
}(e(98048).a);
}
} ]);