"use strict";

(self.webpackChunk_delta_client = self.webpackChunk_delta_client || []).push([ [ 299 ], {
77210(e, r, t) {
t.d(r, {
a: () => T
});
var i = t(5223), n = t(51091), s = t(46788), a = t(59296), o = t(11495), u = t(2411), f = t(94429), h = t(73299), l = t(7542);
function c(e, r, t) {
return r = (0, a.a)(r), (0, s.a)(e, d() ? Reflect.construct(r, t || [], (0, a.a)(e).constructor) : r.apply(e, t));
}
function d() {
try {
var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
} catch (e) {}
return (d = function() {
return !!e;
})();
}
function v(e, r) {
return Math.floor(e * e / 100) > 183 ? this.virus_color_danger : h.b.raw.virusColor.microcolor;
}
function _(e, r) {
return r ? Math.floor(e * e / 100) / (f.i.selectBiggestCell ? r.maxMass : r.minMass) > .76 ? this.virus_color_normal : r.cellsLengthCached >= r.client.playerMaxCells ? this.virus_color_eatable : this.virus_color_danger : this.virus_color_normal;
}
function m() {}
function g(e, r, t, i) {}
function b() {}
function x() {
this.emit("destroy"), this.unlisten();
}
function p(e) {
return ~~((200 - e) / 14);
}
function y(e) {
return e <= 40 || this.stage.scale < .5 && e < 17 / this.stage.scale;
}
function A(e) {
return e <= 40 || this.stage.scale < .5 && e < 27 / this.stage.scale;
}
function w(e) {
return !1 === h.a.raw.showFood.value || (!(h.a.raw.showFood.value && !(h.a.raw.autoHideFoodOnZoom.value && this.stage.scale < .2)) || !!(h.a.raw.autoHideFood.value && e && e.mass > 1e3));
}
const T = function(e) {
function r(e, t) {
var n;
return (0, i.a)(this, r), (n = c(this, r)).app = e, n.stage = t, n.virus_color_danger = new l.a(200, 0, 0), 
n.virus_color_normal = new l.a(255, 220, 0), n.virus_color_eatable = new l.a(255, 109, 167), 
n.player_color_yellow = new l.a(255, 249, 6), n.minimumSkinAlpha = 232, n.canvas = null, 
n.initialized = !1, n.listenTo(h.b, "virusColor", function() {
n.virus_color_danger.a = h.b.raw.virusColor.microcolor.a, n.virus_color_danger.updVector(), 
n.virus_color_normal.a = h.b.raw.virusColor.microcolor.a, n.virus_color_normal.updVector(), 
n.virus_color_eatable.a = h.b.raw.virusColor.microcolor.a, n.virus_color_eatable.updVector();
})(), n;
}
return (0, o.a)(r, e), (0, n.a)(r, [ {
key: "setVirusColor",
value: v
}, {
key: "setVirusStrokeColor",
value: _
}, {
key: "setCanvas",
value: m
}, {
key: "resizeCanvas",
value: g
}, {
key: "init",
value: b
}, {
key: "destroy",
value: x
}, {
key: "calcVirusShots",
value: p
}, {
key: "setAutoHideCellInfoNick",
value: y
}, {
key: "setAutoHideCellInfoMass",
value: A
}, {
key: "foodIsHidden",
value: w
} ]);
}(u.Eventify);
},
77725(e, r, t) {
t.d(r, {
a: () => E
});
var i = t(5223), n = t(51091);
function s(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return a(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? a(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, o = !0, u = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return o = e.done, e;
},
e: function(e) {
u = !0, s = e;
},
f: function() {
try {
o || null == t.return || t.return();
} finally {
if (u) throw s;
}
}
};
}
function a(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
var o = /\s/gm;
function u() {}
function f() {}
function h(e) {
e > 0 && (this.scale = e);
}
function l(e) {
e > 0 && (this.lineSize = e);
}
function c() {
this.createSheet(), this.addChars(this.characters), this.gl && this.updateTexture();
}
function d() {
var e = this.gl, r = this.texture;
if (!e) return !1;
r || (r = this.gl.createTexture(), e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, r), 
e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), 
e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, this.canvas), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR), e.generateMipmap(e.TEXTURE_2D), 
e.bindTexture(e.TEXTURE_2D, null), this.texture = r, this._resolve());
}
function v() {
this.texture && (this.gl.activeTexture(this.gl.TEXTURE1), this.gl.deleteTexture(this.texture), 
delete this.texture);
}
function _(e) {
this.deleteTexture(), this.gl = e, this.updateTexture();
}
function m() {
if (!this.canvas || !this.ctx) {
var e = new OffscreenCanvas(1, 1);
e.width = this.sheetWidth * this.scale, e.height = this.sheetHeight * this.scale;
var r = e.getContext("2d");
r.font = this.canvasStyles.fontWeight + " " + this.size * this.scale + "px " + this.canvasStyles.fontFamily, 
r.textBaseline = "top", r.strokeStyle = this.canvasStyles.strokeStyle, r.lineWidth = this.canvasStyles.lineWidth, 
r.lineJoin = "round", r.miterLimit = 0, r.fillStyle = this.canvasStyles.fillStyle, 
this.spaceWidth = r.measureText(" ").width, this.canvas = e, this.ctx = r;
var t = {
width: this.spaceWidth,
height: this.size * this.lineSize,
index: this.characterList.length,
textureCoords: null
};
this.characterList.push(t), this.characterMap[" "] = t;
}
}
function g() {
this.canvas && (this.canvas.width = 1, this.canvas.height = 1, delete this.ctx, 
delete this.canvas);
}
function b() {
Object.keys(this.characterMap).join("");
this.sheetHeight *= 2, this.canvas.width = this.sheetWidth * this.scale, this.canvas.height = this.sheetHeight * this.scale, 
this.ctx.font = this.size * this.scale + "px " + this.canvasStyles.fontFamily, this.ctx.strokeStyle = this.canvasStyles.strokeStyle, 
this.ctx.lineWidth = this.canvasStyles.lineWidth, this.ctx.lineJoin = "round", this.ctx.miterLimit = 0, 
this.ctx.fillStyle = this.canvasStyles.fillStyle, this.resetSheet();
}
function x(e) {
if (this.characterMap[e]) return !1;
var r = this.ctx, t = this.scale;
r.textBaseline = "middle", r.strokeStyle = this.canvasStyles.strokeStyle, r.lineWidth = 0, 
r.lineJoin = "round", r.miterLimit = 0, r.fillStyle = this.canvasStyles.fillStyle;
var i = this.ctx.measureText(e), n = this.canvasStyles.lineWidth / 2, s = i.width + this.canvasStyles.lineWidth;
r.lineWidth = this.canvasStyles.lineWidth;
var a = (this.size + n) * t * this.lineSize, o = this.nextSheetX - n, u = this.nextSheetY;
if (o + s > this.canvas.width && (o = 10, (u += a) + a > this.canvas.height)) return this.biggerSheet(), 
this.addCharacter(e);
var f = {
index: this.characterList.length,
width: s / t,
height: a / t,
textureCoords: {
x: o / this.canvas.width,
y: u / this.canvas.height,
width: s / this.canvas.width,
height: a / this.canvas.height
}
};
this.characterList.push(f), this.characterMap[e] = f, this.characters += e, Object.assign(r, this.canvasStyles);
var h = this.scale * this.size * .7;
return this.canvasStyles.lineWidth > 0 && r.strokeText(e, o + n, u + .5 * n + h), 
r.fillText(e, o + n, u + .5 * n + h), o += s + 10, this.nextSheetY = u, this.nextSheetX = o, 
!0;
}
function p(e) {
var r, t = !1, i = s(e.replace(o, "").split(""));
try {
for (i.s(); !(r = i.n()).done; ) {
var n = r.value;
t = this.addCharacter(n);
}
} catch (e) {
i.e(e);
} finally {
i.f();
}
return t;
}
function y(e) {
this.addChars(e) && this.gl && this.updateTexture();
}
function A() {
this.canvas ? this.ctx.clearRect(0, 0, this.sheetWidth, this.sheetHeight) : this.createSheet(), 
this.nextSheetX = 10, this.nextSheetY = 10, this.characterList.length = 0, delete this.characterMap, 
this.characterMap = {
" ": {
width: this.spaceWidth,
height: this.size * this.lineSize,
index: this.characterList.length,
textureCoords: null
}
}, this.characterList.push(this.characterMap[" "]), this.addChars(this.characters), 
this.updateTexture();
}
function w(e) {
return this.addCharacter(e), this.characterMap[e];
}
function T() {
this.deleteTexture(), this.deleteSheet();
}
function R() {
return this.texture;
}
function k(e) {
if (this.canvas && this.ctx) return !1;
var r, t = 0, i = s(e.split(""));
try {
for (i.s(); !(r = i.n()).done; ) {
var n = r.value;
t += this.getCharacter(n).width;
}
} catch (e) {
i.e(e);
} finally {
i.f();
}
return t;
}
function U() {
return this._promise;
}
const E = function() {
return (0, n.a)(function e(r, t) {
var n, s, a = this;
(0, i.a)(this, e), this.size = 30, this.scale = devicePixelRatio ? (n = devicePixelRatio, 
s = 2, Math.pow(s, Math.ceil(Math.log(n) / Math.log(s)))) : 1, this.lineSize = 1.3, 
this.sheetWidth = 512, this.sheetHeight = 256, this.nextSheetX = 0, this.nextSheetY = 0, 
this.characters = "", this.characterMap = {}, this.characterIndex = 0, this.characterList = [], 
this.canvas = null, this.ctx = null, this._resolve = u, this._reject = f, t && (t.gl && (this.gl = t.gl), 
t.scale > 0 && this.setScale(t.scale), t.size > 0 && (this.size = t.size), t.lineSize > 0 && this.setLinesize(t.lineSize), 
t.characters && (this.characters = "" + t.characters)), this.canvasStyles = {
fontWeight: 700,
fontFamily: "Ubuntu"
}, Object.assign(this.canvasStyles, t), this._promise = new Promise(function(e, r) {
a._resolve = e, a._reject = r;
}), this.characterMap = {}, this.characterIndex = 0, this.characterList = [];
}, [ {
key: "setScale",
value: h
}, {
key: "setLinesize",
value: l
}, {
key: "fontLoaded",
value: c
}, {
key: "updateTexture",
value: d
}, {
key: "deleteTexture",
value: v
}, {
key: "setGL",
value: _
}, {
key: "createSheet",
value: m
}, {
key: "deleteSheet",
value: g
}, {
key: "biggerSheet",
value: b
}, {
key: "addCharacter",
value: x
}, {
key: "addChars",
value: p
}, {
key: "addCharacters",
value: y
}, {
key: "resetSheet",
value: A
}, {
key: "getCharacter",
value: w
}, {
key: "destroy",
value: T
}, {
key: "isReady",
value: R
}, {
key: "textWidth",
value: k
}, {
key: "ready",
get: U
} ]);
}();
},
42299(e, r, t) {
t.r(r), t.d(r, {
default: () => Ft
});
var i = t(17939), n = t(5223), s = t(51091), a = t(46788), o = t(59296), u = t(60976), f = t(11495), h = t(73299), l = t(40337), c = t(77210), d = "undefined" != typeof Float32Array ? Float32Array : Array;
Math.random;
Math.PI, Math.PI;
function v() {
var e = new d(3);
return d != Float32Array && (e[0] = 0, e[1] = 0, e[2] = 0), e;
}
var _;
_ = v();
function m() {
var e = new d(16);
return d != Float32Array && (e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[6] = 0, e[7] = 0, 
e[8] = 0, e[9] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0), e[0] = 1, e[5] = 1, 
e[10] = 1, e[15] = 1, e;
}
var g = function(e, r, t, i, n, s, a) {
var o = 1 / (r - t), u = 1 / (i - n), f = 1 / (s - a);
return e[0] = -2 * o, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[5] = -2 * u, e[6] = 0, 
e[7] = 0, e[8] = 0, e[9] = 0, e[10] = 2 * f, e[11] = 0, e[12] = (r + t) * o, e[13] = (n + i) * u, 
e[14] = (a + s) * f, e[15] = 1, e;
};
var b = t(87590);
function x() {
return this.render.stage;
}
function p() {
this.vert = "#version 300 es\nprecision highp float;\nlayout(location=0) in vec2 a_position;\nlayout(location=1) in vec4 b_color;\nout vec4 v_color;\n\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\nuniform mat4 u_proj;\nvoid main() {\n    v_color = b_color;\n    gl_Position = u_proj * vec4(a_position, 0.0f, 1.0f);\n    // uv = u_uvs[gl_VertexID % 6];\n}", 
this.frag = "#version 300 es\nprecision highp float;\nuniform sampler2D u_texture;\nuniform float iTime;\nin vec4 v_color;\nout vec4 color;\n\n\nvoid main() {\n    color = v_color;\n}", 
this.init();
}
function y() {
var e = this, r = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_trans"), 
this.render.loadUniform(this.program, "u_scale"), this.render.loadUniform(this.program, "u_proj"), 
this.render.loadUniform(this.program, "u_texture"), this.render.loadUniform(this.program, "iTime"), 
r.useProgram(this.program), this.generateVAO(), this.render.listenTo(h.a, "showBgSectors", "showMapBorders", function() {
e.generateBuffer();
}), this.render.listenTo(h.b, "sectorsX", "sectorsY", "gridColor", "bordersColor", "sectorsWidth", "bordersWidth", function() {
e.generateBuffer();
}), this.render.listenTo(this.render.app.server, "*", function() {
e.generateBuffer();
})();
}
function A() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("border_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ] ], t = 0, i = 0, n = 0, s = r; n < s.length; n++) {
var a = s[n];
a[4] = i, t += a[0], i += a[0] * a[3];
}
for (var o = 0; r.length > o; o++) {
var u = r[o];
e.vertexAttribPointer(o, u[0], u[1], u[2], i, u[4]), e.enableVertexAttribArray(o);
}
this.vertex_size = t;
}
function w() {
this.index = 0, this.buffer.fill(0);
}
function T() {
if (this.index = 0, h.a.raw.showBgSectors.value) {
for (var e = [], r = 0, t = .5 * h.b.raw.sectorsWidth.value, i = h.b.raw.sectorsX.value, n = h.b.raw.sectorsY.value, s = [], a = 0; i > a; a++) for (var o = 0; n > o; o++) {
var u = this.render.app._server.mapBounds.minX, f = this.render.app._server.mapBounds.minY, l = this.render.app._server.mapSize.x / i, c = this.render.app._server.mapSize.y / n;
s.push(l * a + u + t, c * o + f + t, l * a + l + u - t, c * o + f + t, l * a + l + u - t, c * o + c + f - t, l * a + u + t, c * o + c + f - t), 
r += 4, e.push(r);
}
var d = [ this.render.app._server.mapBounds.minX - t, this.render.app._server.mapBounds.minY - t, this.render.app._server.mapBounds.maxX + t, this.render.app._server.mapBounds.minY - t, this.render.app._server.mapBounds.maxX + t, this.render.app._server.mapBounds.maxY + t, this.render.app._server.mapBounds.minX - t, this.render.app._server.mapBounds.maxY + t, s ].flat();
this.writeEarcutIndexes(d, b.z.earcut(d, e), h.b.raw.gridColor.microcolor.u32);
}
if (h.a.raw.showMapBorders.value) {
var v = h.b.raw.bordersWidth.value, _ = [ this.render.app._server.mapBounds.minX + 0, this.render.app._server.mapBounds.minY + 0, this.render.app._server.mapBounds.maxX - 0, this.render.app._server.mapBounds.minY + 0, this.render.app._server.mapBounds.maxX - 0, this.render.app._server.mapBounds.maxY - 0, this.render.app._server.mapBounds.minX + 0, this.render.app._server.mapBounds.maxY - 0 ], m = [ this.render.app._server.mapBounds.minX - v, this.render.app._server.mapBounds.minY - v, this.render.app._server.mapBounds.maxX + v, this.render.app._server.mapBounds.minY - v, this.render.app._server.mapBounds.maxX + v, this.render.app._server.mapBounds.maxY + v, this.render.app._server.mapBounds.minX - v, this.render.app._server.mapBounds.maxY + v, _ ].flat();
this.writeEarcutIndexes(m, b.z.earcut(m, [ 4 ]), h.b.raw.bordersColor.microcolor.u32);
}
}
function R(e, r, t) {
for (var i = 0, n = r.length; n > i; i++) {
var s = 2 * r[i];
this.buffer[this.index++] = e[s], this.buffer[this.index++] = e[s + 1], this.bufferU32[this.index++] = t;
}
}
function k() {
if (this.program) {
var e = this.render.ctx;
(h.a.raw.showMapBorders || h.a.raw.showBgSectors.value) && (e.useProgram(this.program), 
e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("border_buffer")), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.uniform1f(this.render.getUniform(this.program, "iTime"), l.b.runtimeAdjusted), 
e.drawArrays(e.TRIANGLES, 0, this.index));
}
}
const U = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(4718592)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.vertex_size = 0, 
this.buffer_name = "polygons" + Math.random(), this.vert = "", this.frag = "", this.initShader();
}, [ {
key: "stage",
get: x
}, {
key: "initShader",
value: p
}, {
key: "init",
value: y
}, {
key: "generateVAO",
value: A
}, {
key: "clear",
value: w
}, {
key: "generateBuffer",
value: T
}, {
key: "writeEarcutIndexes",
value: R
}, {
key: "draw",
value: k
} ]);
}();
var E, S, B = t(98654), F = t(94429), C = t(60123), P = t(97920);
function z(e, r) {
return r || (r = e.slice(0)), Object.freeze(Object.defineProperties(e, {
raw: {
value: Object.freeze(r)
}
}));
}
var D = String.raw, I = (String.raw, String.raw, D(E || (E = z([ "\n    vec2 rotate(vec2 p, float a) {\n        return vec2(p.x * cos(a) - p.y * sin(a),\n                    p.x * sin(a) + p.y * cos(a));\n    }\n" ]))), 
D(S || (S = z([ "\n    vec3 shade(in vec2 p) {\n    vec3 background = vec3(.5, .2, .7);\n    vec3 foreground = vec3(.8, .7, .9);\n    float sdf = distanceField(p);\n    if (sdf < 0.0) {\n        return foreground;\n    }\n    vec3 col = background;\n    \n    // Darken around surface\n    col = mix(col, col*1.0-exp(-10.0 * abs(sdf)), 0.4);\n    \n    // repeating lines\n    col *= 0.8 + 0.1*cos(.5*sdf - time);\n    return col;\n    }\n\n" ]))), 
.35), O = "0123456789.k".split(""), M = O.length;
function L() {
return this.render.stage;
}
function N() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, "#version 300 es\nprecision highp float;\nprecision highp int;\n\nuniform mat4 u_proj;\nuniform vec2 u_uvs[48];\n\nlayout(location=0) in vec3 a_position;\n\nout vec2 v_texcoord;\nflat out int character;\n\nvoid main() {\n    gl_PointSize = 10.0;\n    vec4 world_pos = vec4(a_position.xy, 0.0, 1.0);\n    gl_Position = u_proj * world_pos;\n    character = int(a_position.z) >> 2;\n    v_texcoord = u_uvs[int(a_position.z)];\n}\n", "#version 300 es\n\nprecision highp float;\nprecision highp int;\nprecision highp sampler2DArray;\n\nuniform sampler2DArray u_mass_char;\n\nin vec2 v_texcoord;\nflat in int character;\n\nout vec4 color;\n\nvoid main() {\n\n    color = vec4(1.0, 0.0, 1.0, .5);\n    color += texture(u_mass_char, vec3(v_texcoord, character));\n}\n"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "u_uvs"), 
this.render.loadUniform(this.program, "u_mass_char"), e.useProgram(this.program), 
e.uniform1i(this.render.getUniform(this.program, "u_mass_char"), 3), this.generateVAO(), 
this.generateMassTextures();
}
function V() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("masse_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.massBuffer, e.DYNAMIC_DRAW);
var r = e.FLOAT;
e.vertexAttribPointer(0, 3, r, !1, 0, 0), e.enableVertexAttribArray(0);
}
function Y() {
for (var e = 0, r = (h.a.raw.showMass.value, this.massCounts), t = this.massWidths, i = this.massBuffer, n = this.stage.cellsFrame, s = 0; s < n.length; s++) {
var a = n[s], o = a.x, u = a.y, f = a.size, l = f * f * .01, c = l > 1e3 ? (l / 1e3).toFixed(1) + "k" : Math.round(l).toString();
r[s] = c.length;
for (var d = 0 * (c.length - 1) * I, v = 0; v < c.length; v++) d += I * t[c.charCodeAt(v)] + 0;
for (var _ = -d / 2, m = 0; m < c.length; m++) {
var g = c.charCodeAt(m), b = 46 === g ? 10 : 107 === g ? 11 : g - 48, x = t[g], p = _ * f, y = p + I * x * f, A = (.33 - .175) * f, w = .505 * f;
_ += I * x + 0, i[e++] = o + p, i[e++] = u + A, i[e++] = 4 * b + 0, i[e++] = o + y, 
i[e++] = u + A, i[e++] = 4 * b + 1, i[e++] = o + p, i[e++] = u + w, i[e++] = 4 * b + 2, 
i[e++] = o + y, i[e++] = u + A, i[e++] = 4 * b + 1, i[e++] = o + p, i[e++] = u + w, 
i[e++] = 4 * b + 2, i[e++] = o + y, i[e++] = u + w, i[e++] = 4 * b + 3;
}
}
return e;
}
function j() {
var e = this.render.ctx;
e.activeTexture(e.TEXTURE3), e.bindTexture(e.TEXTURE_2D_ARRAY, e.createTexture());
e.texImage3D(e.TEXTURE_2D_ARRAY, 0, e.RGBA, 320, 320, M, 0, e.RGBA, e.UNSIGNED_BYTE, null);
var r = new OffscreenCanvas(320, 320), t = r.getContext("2d");
t.font = 'bold 280px "Ubuntu"', t.fillStyle = "white", t.strokeStyle = "black", 
t.textAlign = "center", t.lineWidth = 20, t.textBaseline = "middle";
for (var i = new Float32Array(4 * M * 2), n = 0; n < M; n++) {
var s = O[n];
t.clearRect(0, 0, r.width, r.height), t.strokeText(s, r.width >> 1, r.height >> 1), 
t.fillText(s, r.width >> 1, r.height >> 1);
var a = (t.measureText(s).width + 20) / r.width;
this.massWidths[s.charCodeAt(0)] = a, e.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, n, 320, 320, 1, e.RGBA, e.UNSIGNED_BYTE, r);
var o = .5 - a / 2, u = .5 + a / 2;
i[8 * n + 0] = o, i[8 * n + 1] = 0, i[8 * n + 2] = u, i[8 * n + 3] = 0, i[8 * n + 4] = o, 
i[8 * n + 5] = 1, i[8 * n + 6] = u, i[8 * n + 7] = 1;
}
e.generateMipmap(e.TEXTURE_2D_ARRAY), e.texParameteri(e.TEXTURE_2D_ARRAY, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), 
e.texParameteri(e.TEXTURE_2D_ARRAY, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D_ARRAY, e.TEXTURE_MAG_FILTER, e.LINEAR), 
e.texParameteri(e.TEXTURE_2D_ARRAY, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR), 
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), i);
}
const X = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(4718592)), 
this.index = 0, this.massWidths = new Float32Array(256), this.massCounts = new Uint8Array(65536), 
this.massBuffer = new Float32Array(new ArrayBuffer(8388608)), this.vert = "", this.frag = "", 
this.init();
}, [ {
key: "stage",
get: L
}, {
key: "init",
value: N
}, {
key: "generateVAO",
value: V
}, {
key: "buildMassVertexBuffer",
value: Y
}, {
key: "generateMassTextures",
value: j
} ]);
}();
function W(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return G(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? G(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, a = !0, o = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return a = e.done, e;
},
e: function(e) {
o = !0, s = e;
},
f: function() {
try {
a || null == t.return || t.return();
} finally {
if (o) throw s;
}
}
};
}
function G(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
function H() {
return this.render.stage;
}
function K() {
this.vert = "#version 300 es\nprecision highp float;\n\nuniform mat4 u_proj;\nuniform vec2 u_uvs[6];\nuniform float flip;\n\nlayout(location=0) in vec3 pos;\n\nout vec2 uv;\nout float alpha;\n\nvoid main() {\n    gl_PointSize = 10.0;\n    gl_Position = u_proj * vec4(pos.xy, 0.0f, 1.0f);\n    uv = u_uvs[gl_VertexID % 6];\n    alpha = pos.z;\n}", 
this.frag = "#version 300 es\nprecision highp float;\n\nuniform sampler2D u_texture;\n\nin vec2 uv;\nin float alpha;\nout vec4 color;\n\nvoid main() {\n    color = texture(u_texture, uv) * alpha;\n}", 
this.init();
}
function $() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_proj"), 
this.render.loadUniform(this.program, "u_uvs");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), 
this.generateVAO();
}
function q() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("name_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
var r = e.FLOAT;
e.vertexAttribPointer(0, 3, r, !1, 0, 0), e.enableVertexAttribArray(0);
}
function J() {
this.index = 0, this.name_flags_index = 0, this.buffer.fill(0), this.name_flags.fill(0);
}
function Z() {
if (!h.a.raw.showNames.value) {
if (0 === this.index) return;
return this.clear();
}
this.index = 0, this.name_flags_index = 0, this.triangles = 0, this.names.length = 0;
var e, r = W(this.stage.removedCellsSet);
try {
for (r.s(); !(e = r.n()).done; ) {
var t = e.value;
this.writeBuffer(t);
}
} catch (e) {
r.e(e);
} finally {
r.f();
}
for (var i = 0, n = this.stage.cellsFrame.length; i < n; i++) {
var s = this.stage.cellsFrame[i];
this.writeBuffer(s);
}
}
function Q(e) {
var r, t, i = C.a.nick(1500, 1, h.b.raw.namesScale.value, (null === (r = e.player) || void 0 === r ? void 0 : r.name) || "");
this.names.push((null === (t = e.player) || void 0 === t ? void 0 : t.name) || "");
var n = this.render.setAutoHideCellInfoNick(e.size) || null !== e.playerOriginUnit && h.a.raw.hideMyName.value;
if (i && !n) {
i.texture || (i.gl = this.render.ctx, i.saveTexture());
var s = e.x, a = e.y, o = (e.size, e.alpha, i.originW * e.size * h.b.raw.namesScale.value / 2), u = i.originH * e.size * h.b.raw.namesScale.value / 2, f = s - o, l = s + o, c = a + u, d = a - u;
this.buffer[this.index++] = f, this.buffer[this.index++] = d, this.buffer[this.index++] = e.alpha, 
this.buffer[this.index++] = l, this.buffer[this.index++] = d, this.buffer[this.index++] = e.alpha, 
this.buffer[this.index++] = f, this.buffer[this.index++] = c, this.buffer[this.index++] = e.alpha, 
this.buffer[this.index++] = l, this.buffer[this.index++] = d, this.buffer[this.index++] = e.alpha, 
this.buffer[this.index++] = f, this.buffer[this.index++] = c, this.buffer[this.index++] = e.alpha, 
this.buffer[this.index++] = l, this.buffer[this.index++] = c, this.buffer[this.index++] = e.alpha, 
this.triangles += 2, this.name_flags[this.name_flags_index] = 1;
} else this.name_flags[this.name_flags_index] = 0;
this.name_flags_index++;
}
function ee() {
this.render.ctx;
}
const re = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.names = [ "" ], this.name_flags = new Uint8Array(new ArrayBuffer(65535)), 
this.buffer = new Float32Array(new ArrayBuffer(393216)), this.index = 0, this.name_flags_index = 0, 
this.triangles = 0, this.vert = "", this.frag = "", this.initShader();
}, [ {
key: "stage",
get: H
}, {
key: "initShader",
value: K
}, {
key: "init",
value: $
}, {
key: "generateVAO",
value: q
}, {
key: "clear",
value: J
}, {
key: "generateBuffer",
value: Z
}, {
key: "writeBuffer",
value: Q
}, {
key: "draw",
value: ee
} ]);
}();
function te(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return ie(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ie(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, a = !0, o = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return a = e.done, e;
},
e: function(e) {
o = !0, s = e;
},
f: function() {
try {
a || null == t.return || t.return();
} finally {
if (o) throw s;
}
}
};
}
function ie(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
function ne() {
return this.render.stage;
}
function se() {
this.vert = "#version 300 es\nprecision highp float;\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\nvec4 float2color(float value, float alpha) {\n\tvec4 color;\n\tcolor.r = mod(value, c_precisionp1) / c_precision;\n\tcolor.b = mod(floor(value / c_precisionp1), c_precisionp1) / c_precision;\n\tcolor.g = floor(value / (c_precisionp1 * c_precisionp1)) / c_precision;\n    color.a = alpha;\n\treturn color;\n}\nvec3 brightnessContrast(vec3 value, float brightness, float contrast){\n    return (value - 0.5) * contrast + 0.5 + brightness;\n}\nuniform mat4 u_proj;\nuniform float flip;\n// uniform vec2 u_uvs[6];\nuniform float u_scale;\nuniform vec4 u_merge_indicator_color;\nlayout(location=0) in vec2 pos;\nlayout(location=1) in vec2 uv;\nlayout(location=2) in float uv_scale;\nlayout(location=3) in vec4 b_cell_color;\nlayout(location=4) in vec4 b_cell_stroke;\nlayout(location=5) in float cell_alpha;\nlayout(location=6) in float b_stroke_alpha;\nlayout(location=7) in float b_stroke_width; // ex 4.0\nlayout(location=8) in float b_skin_id;\nlayout(location=9) in float b_merge_scale;\nlayout(location=10) in float b_cellsize;\nout float skin_id;\nout vec2 tex_uv;\nout vec2 center_uv;\nout vec2 border_uv;\nout vec4 fill;\nout vec2 cell_uv;\nout float v_smoothering ;\nout float v_cellsize ;\nout vec4 v_cell_stroke;\nout vec4 v_merge_indicator_color;\nout float v_merge_scale;\nout float v_stroke_width;\nvoid main() {\n    // обводка со скинами - тоньше в 2 раза\n    v_merge_scale = b_merge_scale;\n    v_stroke_width = (b_stroke_width / 2.0) / uv_scale;\n    if(v_stroke_width != 0.0) v_cell_stroke = vec4(b_cell_stroke.rgb, b_stroke_alpha);\n    if(v_merge_scale != 0.0)  v_merge_indicator_color = u_merge_indicator_color;\n    skin_id = b_skin_id;\n    // vec2 uv = u_uvs[gl_VertexID % 6];\n    cell_uv = uv;\n    float line_width = (v_stroke_width / b_cellsize) ;\n    float u_Thickness = (line_width +  (3.5 / u_scale / b_cellsize));\n    float u_Radius = u_Thickness;\n    float overlap =  b_cellsize * u_Radius;\n    gl_Position = u_proj * vec4(pos.xy + (uv * overlap ), 0.0f, 1.0f);\n    v_smoothering = 1.0 / u_scale / b_cellsize / 4.0;\n    v_cellsize = b_cellsize;\n    // gl_Position = u_proj * vec4(pos.xy , 0.0f, 1.0f);\n    vec2 vecc = (vec2(.5, .5) + (u_Radius * 0.5 / uv_scale));\n    center_uv = uv * vecc + vec2(.5,.5); // zoom 2x + offset\n    border_uv = uv * (vec2(1.0, 1.0) + (u_Radius / uv_scale));\n    tex_uv = uv * vecc * uv_scale + vec2(.5,.5); // zoom 2x + offset\n\n    fill = vec4(b_cell_color.rgb, 1.0);\n}", 
this.frag = "#version 300 es\nprecision highp float;\n\n#define DONUT_THICKNESS 0.037\n#define DONUT_RADIUS 0.5 + DONUT_THICKNESS\n#define PI2 6.28318530718\n#define PI 3.14159265359\n\nfloat dist(vec2 p0, vec2 pf){return sqrt((pf.x-p0.x)*(pf.x-p0.x)+(pf.y-p0.y)*(pf.y-p0.y));}\nfloat AntiAliasedCircle(vec2 uv, vec2 pos, float r, float blur) {\n    float d = length(uv-pos);\n    return smoothstep(r + blur, r - blur, d);\n}\nvec4 ring(vec2 uv, vec2 pos, float rad, vec3 color, float stroke) {\n\tfloat d = length(pos - uv) - rad;\n\tfloat t = clamp(d, 0.0, 1.0) + clamp(-d - stroke, 0.0, .0);\n\treturn vec4(color, 1.0 - t);\n}\nvec3 brightnessContrast(vec3 value, float brightness, float contrast){\n    return (value - 0.5) * contrast + 0.5 + brightness;\n}\nvec4 clampToBorderTexture(sampler2D ts, vec2 uv, vec4 borderColor){\n    vec4 c = texture(ts, uv);\n    if(uv.x>1. || uv.x<0. || uv.y>1. || uv.y<0.){\n        return borderColor;\n    }\n    return c;\n}\nfloat DrawCircle(vec2 uv, vec2 p, float r, float AA) {\n    uv += p;\n    return smoothstep(r+AA, r-AA, length(uv));\n}\nvec2 RotationUV(vec2 uv, float d) {\n    float s = sin(d);\n    float c = cos(d);\n    mat2 rotMatrix = mat2(c, -s, s, c);\n    return uv * rotMatrix;\n}\n\nuniform float u_cells_alpha;\nuniform float u_skins_alpha;\nuniform sampler2D u_texture;\nuniform float u_scale;\n// uniform bool u_stroke_enabled;\nin vec4 v_merge_indicator_color;\nin float v_stroke_width;\nin float skin_id;\nin float v_merge_scale;\nin vec4 v_cell_stroke;\nin vec2 tex_uv;\nin vec2 center_uv;\nin vec2 border_uv;\nin vec2 cell_uv;\nin vec4 fill;\nin float v_smoothering;\nin float v_cellsize;\nout vec4 color;\n\n\nvoid main() {\n    // vec4 outer_color = texture(u_mask, center_uv);\\noext\n    // vec4 inner_color = texture(u_mask, border_uv);\n    // float s = step(.95, inner_color.r);\n    // color = clampToBorderTexture(u_texture, tex_uv, vec4(0.,0.,0.,0.));\n    // color = texture(u_texture, tex_uv);\n    // color = fill*.2;\n    // skin with bg color or color  /////////////////////////////////////////////////////////////\n    if(skin_id >= 1.0) {\n        float circle = AntiAliasedCircle(center_uv,  vec2(.5, .5), 0.5, v_smoothering);\n        vec4 texture = texture(u_texture, tex_uv) ;\n        color = vec4(mix(fill.rgb, texture.rgb, texture.a) * circle, circle ) * u_skins_alpha * fill.a;\n    } else {\n        float circle = AntiAliasedCircle(center_uv,  vec2(.5, .5), 0.5, v_smoothering);\n        color = vec4(fill.rgb  , 1.0 ) * circle * u_cells_alpha * fill.a;\n    }\n    // float d = dist(vec2(0.0), cell_uv.xy)+0.1;\n    // color = vec4(color.r * d,color.g * d,color.b * d, color.a * d);\n    /////////////////////////////////////////////////////////////////////////////////////////////\n    // ГРАДИЕНТ\n    // float grad = 0.9 - abs(0.9 * fract(length(cell_uv)) - 1.0);//length(vec2(0.0) - border_uv);\n    // color.xyz *= grad;\n    // color.a *= grad;\n\n    // color = vec4(fill.xyz, texture(u_texture, center_uv).a); // texture\n    //////////////////////////////////////////////////////////////////////////////////////////////\n    if(v_stroke_width != 0.0){\n        float linewidth = v_stroke_width;\n        float u_Thickness = (1.0 - ((v_cellsize - linewidth) / v_cellsize)); // толщина контура в от 0 до 1\n        float u_Radius = 1.0 - (u_Thickness*0.2); // Крайняя граница круга\n\n        if(skin_id >= 1.0){\n            u_Thickness *= 0.5;\n            u_Radius += u_Thickness;\n        }\n        // vec4 stroke_color = vec4(fill.xyz * 0.925 ,1.0); // цвет контура с использованием затемнения\n        vec4 stroke_color = vec4(brightnessContrast(v_cell_stroke.rgb, -0.09, 0.95) ,1.0) ; // цвет контура с использованием затемнения\n        float l = length(border_uv);\n        float shape_stroke = smoothstep(u_Thickness / u_scale / linewidth , 0.0, (abs(l - u_Radius) - u_Thickness) );       \n        color = mix(color, stroke_color * v_cell_stroke.a, shape_stroke * u_cells_alpha);\n    }\n    if(skin_id == 0.1){ // virus tentsion\n        float radius = ((1.5 * (v_cellsize - 100.0)) / v_cellsize);\n        vec4 stroke_color = vec4(brightnessContrast(v_cell_stroke.rgb, -0.09, 0.95) ,1.0) ; // цвет контура с использованием затемнения\n        float tension = AntiAliasedCircle(tex_uv,  vec2(.5, .5), radius, v_smoothering);\n        color = mix(color, stroke_color * v_cell_stroke.a, tension * u_cells_alpha);\n    }\n\n    if(v_merge_scale > 0.0){\n        float AA = 0.5 / v_cellsize / u_scale;\n        // Thanks to FabriceNeyret2\n        vec2 uv = tex_uv - 0.5;\n        uv.y = -uv.y;\n        float circle = smoothstep(DONUT_RADIUS+AA, DONUT_RADIUS-AA, abs(length(uv) - DONUT_RADIUS) + DONUT_RADIUS - DONUT_THICKNESS);\n        float radial = (atan(uv.x, uv.y) / PI * 0.5);\n        float time = v_merge_scale;\n        radial += time;\n        circle *= step(fract(radial), fract(time));\n        \n        circle = max(circle, DrawCircle(uv, vec2(0,-DONUT_RADIUS), DONUT_THICKNESS, AA));\n        circle = max(circle, DrawCircle(RotationUV(vec2(-uv.x, uv.y), PI2 * time), vec2(0,-DONUT_RADIUS), DONUT_THICKNESS, AA));\n\n        color = mix(color, v_merge_indicator_color * fill.a, circle * u_cells_alpha);\n    }\n\n    // color *= fill.a;\n    // color += vec4(0.33, 0.44, 0.29, 0.55);\n\n//////////////////////////////////////////////////////////////////////////////////////////////////////////////\n    // if(u_stroke_enabled){\n    //     float u_Radius =  1.0 / (v_cellsize / (v_cellsize + (14.0 + 2.0 / u_scale))); // Крайняя граница круга\n    //     float u_Thickness = (1.0 - (v_cellsize - 5.5) / v_cellsize); // толщина контура в от 0 до 1\n    //     // vec4 stroke_color = vec4(fill.xyz * 0.925 ,1.0); // цвет контура с использованием затемнения\n    //     vec4 stroke_color = vec4(0, 0.250980406999588, 1, 1.0); // цвет контура с использованием затемнения\n    //     u_Radius = u_Radius - u_Thickness * 0.05 * u_scale; // у радиуса отняли пол контура\n    //     float l = length(border_uv);\n    //     float stroke_alpha = smoothstep(u_Thickness , 0.0, (abs(l - u_Radius) - u_Thickness) * u_scale * 4.0 );       \n    //     color = mix(color, stroke_color, stroke_alpha * 0.8);/// (12.0 + 1.0 / u_scale)\n    // }\n    \n}", 
this.init();
}
function ae() {
var e = this, r = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_stroke_enabled"), this.render.loadUniform(this.program, "u_proj"), 
this.render.loadUniform(this.program, "u_uvs"), this.render.loadUniform(this.program, "u_cells_alpha"), 
this.render.loadUniform(this.program, "u_skins_alpha"), this.render.loadUniform(this.program, "u_merge_indicator_color"), 
this.render.loadUniform(this.program, "u_texture");
var t = new Float32Array([ 0, 0, -1, -1, 1, -1, 1, 1, -1, 1, -1, -1 ]);
r.useProgram(this.program), r.uniform2fv(this.render.getUniform(this.program, "u_uvs"), t), 
r.uniform1f(this.render.getUniform(this.program, "u_scale"), 2), this.render.listenTo(h.b, "cellsAlpha", function() {
r.useProgram(e.program), r.uniform1f(e.render.getUniform(e.program, "u_cells_alpha"), h.b.raw.cellsAlpha.value);
})(), this.render.listenTo(h.b, "skinsAlpha", function() {
r.useProgram(e.program), r.uniform1f(e.render.getUniform(e.program, "u_skins_alpha"), h.b.raw.skinsAlpha.value);
})(), this.render.listenTo(h.a, "cellStroke", function() {
r.useProgram(e.program), r.uniform1f(e.render.getUniform(e.program, "u_stroke_enabled"), h.a.raw.cellStroke.value ? 1 : 0);
})(), this.render.listenTo(h.b, "mergeIndicatorColor", function() {
r.useProgram(e.program), r.uniform4fv(e.render.getUniform(e.program, "u_merge_indicator_color"), h.b.raw.mergeIndicatorColor.microcolor.vector);
})(), this.generateVAO();
}
function oe() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("cell_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 2, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], o[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function ue() {
this.index = 0, this.buffer.fill(0);
}
function fe() {
this.index = 0, this.cells_index = 0;
var e, r = te(this.stage.removedCellsSet);
try {
for (r.s(); !(e = r.n()).done; ) {
var t = e.value;
this.writeCellBuffer(t), this.cells_index++;
}
} catch (e) {
r.e(e);
} finally {
r.f();
}
for (var i = 0, n = this.stage.cellsFrame.length; i < n; i++) this.writeCellBuffer(this.stage.cellsFrame[i]), 
this.cells_index++;
}
function he(e) {
this.render.app.unitManager.activeUnit;
var r, t = e.c.unitManager.activeUnit;
if (F.i.showAnySkins) {
if (h.a.raw.vanillaSkins.value && e.player) {
var i = e.player;
i.hasVanillaNamedSkin ? r = P.a.getVanillaSkin(i.nameSkin) : i.hasVanillaCustomSkin ? r = P.a.getVanillaCustomSkin(i.skin) : i.hasUrlSkin ? r = P.a.getUrlSkin(i.skin) : i.skin && (r = P.a.getVanillaSkin(i.skin));
}
if (h.a.raw.customSkins.value && e.player) {
var n = P.a.getCustomSkin(e.player.name, e.colorInt);
n && n.type !== P.b.Types.ANIMATION && (r = n);
}
r && r.canvas && !r.texture && (r.gl = this.render.ctx, r.saveTexture(), r.listenTo(this.render, "destroy", function() {
return r.destroyTexture();
}));
}
var s = e.isPlayerCell || null !== e.playerOriginUnit, a = e.x, o = e.y, u = e.size, f = e.type == B.c.Type.virus && 3 === h.a.raw.virMassType.value && e.size < 148 ? .1 : r && r.texture ? r.id : 0, l = e.type == B.c.Type.virus ? h.a.raw.virColors.value && (null == t ? void 0 : t.play) ? this.render.setVirusColor(e.size, t).u32 : h.b.raw.virusColor.microcolor.u32 : 0 == f || r.skinAlpha < this.render.minimumSkinAlpha || (null == t ? void 0 : t.play) && !s && h.a.raw.oppColors.value ? s ? e.shader_color : (null == t ? void 0 : t.play) && h.a.raw.oppColors.value && e.oppColor ? e.oppColor.microcolor.u32 : e.shader_color : r.skinColorU32, c = e.type === B.c.Type.virus ? e.size <= 147 ? h.b.raw.virusColor.microcolor.vector[3] * e.alpha : h.b.raw.mothercellColor.microcolor.vector[3] * e.alpha : e.alpha * h.b.raw.cellsAlpha.value, d = e.type === B.c.Type.virus ? h.a.raw.virColors.value && (null == t ? void 0 : t.play) ? this.render.setVirusStrokeColor(e.size, t).u32 : e.size <= 147 ? h.b.raw.virusStrokeColor.microcolor.u32 : h.b.raw.mothercellStrokeColor.microcolor.u32 : s && h.a.raw.cellStrokePlayer.value ? this.render.player_color_yellow.u32 : l, v = e.type === B.c.Type.virus ? e.size <= 147 ? h.b.raw.virusStrokeColor.microcolor.vector[3] * e.alpha : h.b.raw.mothercellStrokeColor.microcolor.vector[3] * e.alpha : e.alpha, _ = 0, m = e.type === B.c.Type.cell ? h.a.raw.cellStroke.value ? s && h.a.raw.cellStrokePlayer.value ? Math.min(Math.max(e.size / 50, 4), 4) : Math.min(Math.max(e.size / 50, 8), 8) : 0 : e.type === B.c.Type.virus ? h.b.raw.virusStrokeSize.value : 4, g = h.a.raw.mergeIndicator.value && t === e.playerOriginUnit ? (e.calcMerge(), 
(_ = e.mergeTimeLeft / e.cellMergeFull) >= 0 ? _ : 0) : 0, b = a - u, x = a + u, p = o - u, y = o + u;
if (!e.removed && h.a.raw.jellyPhysics.value && e.points && e.points.length) {
this.jellyPointsBuffer[this.cells_index] = e.points.length + 2, this.buffer[this.index++] = a, 
this.buffer[this.index++] = o, this.buffer[this.index++] = 0, this.buffer[this.index++] = 0, 
this.buffer[this.index++] = 1, this.bufferU32[this.index++] = l, this.bufferU32[this.index++] = d, 
this.buffer[this.index++] = c, this.buffer[this.index++] = v, this.buffer[this.index++] = m, 
this.buffer[this.index++] = f, this.buffer[this.index++] = g, this.buffer[this.index++] = u;
for (var A = 0, w = e.points.length; w > A; A++) {
var T = e.points[A];
this.buffer[this.index++] = T.x, this.buffer[this.index++] = T.y, this.buffer[this.index++] = T.u, 
this.buffer[this.index++] = T.v, this.buffer[this.index++] = T.rl / u, this.bufferU32[this.index++] = l, 
this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, this.buffer[this.index++] = v, 
this.buffer[this.index++] = m, this.buffer[this.index++] = f, this.buffer[this.index++] = g, 
this.buffer[this.index++] = u;
}
var R = e.points[0];
this.buffer[this.index++] = R.x, this.buffer[this.index++] = R.y, this.buffer[this.index++] = R.u, 
this.buffer[this.index++] = R.v, this.buffer[this.index++] = R.rl / u, this.bufferU32[this.index++] = l, 
this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, this.buffer[this.index++] = v, 
this.buffer[this.index++] = m, this.buffer[this.index++] = f, this.buffer[this.index++] = g, 
this.buffer[this.index++] = u;
} else if (e.type === B.c.Type.virus && (h.a.raw.spikedViruses.value || h.a.raw.jellyPhysics.value)) {
var k = 2 * Math.PI / 100;
this.jellyPointsBuffer[this.cells_index] = 102;
var U = 0, E = 0, S = 0, C = 0, z = 0, D = 0, I = 0;
for (this.buffer[this.index++] = a, this.buffer[this.index++] = o, this.buffer[this.index++] = 0, 
this.buffer[this.index++] = 0, this.buffer[this.index++] = 1, this.bufferU32[this.index++] = l, 
this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, this.buffer[this.index++] = v, 
this.buffer[this.index++] = m, this.buffer[this.index++] = f, this.buffer[this.index++] = g, 
this.buffer[this.index++] = u; U < 101; U++) E = U * k, D = a + (z = u - 3 + U % 2 * 6) * (S = Math.sin(E)), 
I = o + z * (C = Math.cos(E)), this.buffer[this.index++] = D, this.buffer[this.index++] = I, 
this.buffer[this.index++] = S, this.buffer[this.index++] = C, this.buffer[this.index++] = z / u, 
this.bufferU32[this.index++] = l, this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, 
this.buffer[this.index++] = v, this.buffer[this.index++] = m, this.buffer[this.index++] = f, 
this.buffer[this.index++] = g, this.buffer[this.index++] = u;
} else this.jellyPointsBuffer[this.cells_index] = 6, this.buffer[this.index++] = a, 
this.buffer[this.index++] = o, this.buffer[this.index++] = 0, this.buffer[this.index++] = 0, 
this.buffer[this.index++] = 1, this.bufferU32[this.index++] = l, this.bufferU32[this.index++] = d, 
this.buffer[this.index++] = c, this.buffer[this.index++] = v, this.buffer[this.index++] = m, 
this.buffer[this.index++] = f, this.buffer[this.index++] = g, this.buffer[this.index++] = u, 
this.buffer[this.index++] = b, this.buffer[this.index++] = p, this.buffer[this.index++] = -1, 
this.buffer[this.index++] = -1, this.buffer[this.index++] = 1, this.bufferU32[this.index++] = l, 
this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, this.buffer[this.index++] = v, 
this.buffer[this.index++] = m, this.buffer[this.index++] = f, this.buffer[this.index++] = g, 
this.buffer[this.index++] = u, this.buffer[this.index++] = x, this.buffer[this.index++] = p, 
this.buffer[this.index++] = 1, this.buffer[this.index++] = -1, this.buffer[this.index++] = 1, 
this.bufferU32[this.index++] = l, this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, 
this.buffer[this.index++] = v, this.buffer[this.index++] = m, this.buffer[this.index++] = f, 
this.buffer[this.index++] = g, this.buffer[this.index++] = u, this.buffer[this.index++] = x, 
this.buffer[this.index++] = y, this.buffer[this.index++] = 1, this.buffer[this.index++] = 1, 
this.buffer[this.index++] = 1, this.bufferU32[this.index++] = l, this.bufferU32[this.index++] = d, 
this.buffer[this.index++] = c, this.buffer[this.index++] = v, this.buffer[this.index++] = m, 
this.buffer[this.index++] = f, this.buffer[this.index++] = g, this.buffer[this.index++] = u, 
this.buffer[this.index++] = b, this.buffer[this.index++] = y, this.buffer[this.index++] = -1, 
this.buffer[this.index++] = 1, this.buffer[this.index++] = 1, this.bufferU32[this.index++] = l, 
this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, this.buffer[this.index++] = v, 
this.buffer[this.index++] = m, this.buffer[this.index++] = f, this.buffer[this.index++] = g, 
this.buffer[this.index++] = u, this.buffer[this.index++] = b, this.buffer[this.index++] = p, 
this.buffer[this.index++] = -1, this.buffer[this.index++] = -1, this.buffer[this.index++] = 1, 
this.bufferU32[this.index++] = l, this.bufferU32[this.index++] = d, this.buffer[this.index++] = c, 
this.buffer[this.index++] = v, this.buffer[this.index++] = m, this.buffer[this.index++] = f, 
this.buffer[this.index++] = g, this.buffer[this.index++] = u;
}
function le() {
var e = this.render.ctx;
if (this.textures.program && this.program) {
this.textures.generateBuffer(), e.useProgram(this.textures.program), e.uniformMatrix4fv(this.render.getUniform(this.textures.program, "u_proj"), !1, this.render.proj), 
e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("name_buffer")), e.bufferSubData(e.ARRAY_BUFFER, 0, this.textures.buffer.subarray(0, this.textures.index)), 
this.masses2.buildTrianglesBuffer(), e.useProgram(this.masses2.program), e.uniformMatrix4fv(this.render.getUniform(this.masses2.program, "u_proj"), !1, this.render.proj), 
e.uniform2fv(this.render.getUniform(this.masses2.program, "u_uvs"), this.masses2.texturePosBuffer), 
e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("text_buffer")), e.bufferSubData(e.ARRAY_BUFFER, 0, this.masses2.massBuffer.subarray(0, this.masses2.massBuffer_size)), 
e.useProgram(this.program), e.bindVertexArray(this.VAO), e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("cell_buffer")), e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), 
e.activeTexture(e.TEXTURE0);
var r = 0, t = 0, i = 0;
e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA);
for (var n = 0, s = this.cells_index; n < s; n++) {
var a = this.jellyPointsBuffer[n], o = this.buffer[13 * r + 10];
o >= 1 && e.bindTexture(e.TEXTURE_2D, P.a.cache[o].texture), e.drawArrays(e.TRIANGLE_FAN, r, a), 
r += a, this.textures.name_flags[n] && (e.useProgram(this.textures.program), e.bindVertexArray(this.textures.VAO), 
e.bindTexture(e.TEXTURE_2D, C.a.nick(1500, 1, h.b.raw.namesScale.value, this.textures.names[n]).texture), 
e.drawArrays(e.TRIANGLES, t, 6), t += 6, e.useProgram(this.program), e.bindVertexArray(this.VAO));
var u = this.masses2.massCounts[n];
if (u) {
e.useProgram(this.masses2.program), e.bindVertexArray(this.masses2.VAO);
var f = 6 * u;
e.drawArrays(e.TRIANGLES, i, f), i += f, e.useProgram(this.program), e.bindVertexArray(this.VAO);
}
}
}
}
function ce() {
var e = this.render.ctx, r = 0;
e.useProgram(this.masses.program), e.bindVertexArray(this.masses.VAO), e.uniformMatrix4fv(this.render.getUniform(this.masses.program, "u_proj"), !1, this.render.proj);
var t = this.masses.buildMassVertexBuffer();
e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("masse_buffer")), e.bufferSubData(e.ARRAY_BUFFER, 0, this.masses.massBuffer.subarray(0, t));
for (var i = 0; i < this.stage.cellsFrame.length; i++) {
var n = this.masses.massCounts[i];
if (n) {
e.useProgram(this.masses.program), e.bindVertexArray(this.masses.VAO);
var s = 6 * n;
e.drawArrays(e.TRIANGLES, r, s), r += s;
}
}
}
const de = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(15728640)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.jellyPointsBuffer = new Uint8Array(new ArrayBuffer(65535)), 
this.index = 0, this.cells_index = 0, this.vert = "", this.frag = "", this.index = 0, 
this.cells_index = 0, this.textures = new re(this.render), this.masses = new X(this.render), 
this.masses2 = this.render.masses, this.initShader();
}, [ {
key: "stage",
get: ne
}, {
key: "initShader",
value: se
}, {
key: "init",
value: ae
}, {
key: "generateVAO",
value: oe
}, {
key: "clear",
value: ue
}, {
key: "generateBuffer",
value: fe
}, {
key: "writeCellBuffer",
value: he
}, {
key: "draw",
value: le
}, {
key: "simpleDraw",
value: ce
} ]);
}();
function ve(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return _e(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _e(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, a = !0, o = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return a = e.done, e;
},
e: function(e) {
o = !0, s = e;
},
f: function() {
try {
a || null == t.return || t.return();
} finally {
if (o) throw s;
}
}
};
}
function _e(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
function me() {
return this.render.stage;
}
function ge() {
this.vert = "#version 300 es\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\n\nprecision highp float;\nuniform vec2 u_uvs[6];\nuniform mat4 u_proj;\nlayout(location=0) in vec2 vert_pos;\nlayout(location=1) in vec2 origin;\nlayout(location=2) in vec4 color;\nlayout(location=3) in float alpha;\nlayout(location=4) in float rotation;\nout vec2 uv;\nout vec4 fill;\nvoid main() {\n    vec2 pos = vert_pos - origin;\n    float s = pos.x;\n    pos.x = s*cos(rotation) - pos.y*sin(rotation);\n    pos.y = s*sin(rotation) + pos.y*cos(rotation);\n    pos += origin;\n    gl_Position = u_proj * vec4(vec2(pos.x, pos.y), 0.0f, 1.0f);\n    fill = color;\n    fill.a = alpha;\n    uv = u_uvs[gl_VertexID % 6];\n}\n\n\n// attribute vec2 aPosition;\n// attribute vec2 aTextCoord;\n// attribute vec4 aColor;\n// attribute float aRotation;\n// attribute vec2 aOrigin;\n\n// uniform mat4 model;\n// uniform vec2 viewportSize;\n\n// varying vec2 vTexCoords;\n// varying vec4 vColor;\n\n// void main() {\n\n//     vec2 pos = aPosition - aOrigin;\n//     float s = pos.x;\n//     pos.x = s*cos(aRotation) - pos.y*sin(aRotation);\n//     pos.y = s*sin(aRotation) + pos.y*cos(aRotation);\n//     pos += aOrigin;\n\n\n//     gl_Position = model * vec4(pos, 0.0, 1.0);\n    \n\n//     gl_Position.xy /= viewportSize;\n//     gl_Position.xy *= vec2(2.0,-2.0);\n//     gl_Position.xy -= vec2(1.0,-1.0);\n\n//     vTexCoords = aTextCoord;\n//     vColor = aColor;\n    \n// }", 
this.frag = "#version 300 es\nprecision highp float;\nuniform float u_scale;\n// uniform float u_alpha;\nin vec4 fill;\nin vec2 uv;\nout vec4 color;\nvoid main() {\n    float h = 0.5;\n    float c = 1.0 - smoothstep(h - (0.1 + (0.02 / u_scale)), h, abs(uv.x-0.5));\n    // color = vec4(1.0, 0.0, 1.0, 0.5) *c;\n    color = vec4(fill.rgb * c * fill.a, fill.a  * c * fill.a);// / (1.0 / u_scale / 30.0);\n    // color = mix(color)\n\n    // float h = 0.5;\n    // float c = 1.0 - smoothstep(h-0.5, h, abs(uv.x-0.5));\n    // // color = vec4(1.0, 0.0, 1.0, 0.5) *c;\n    // color = vec4(1.0, 0.0, 1.0, 0.5) *c;\n}", 
this.init();
}
function be() {
this.initialized = !0;
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_alpha"), this.render.loadUniform(this.program, "u_proj"), 
this.render.loadUniform(this.program, "u_uvs");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), 2), this.generateVAO();
}
function xe() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("cursorlines_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 2, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], o[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function pe() {
this.index = 0, this.buffer.fill(0);
}
function ye() {
if (h.a.raw.cursorTracking.value && this.initialized) {
this.index = 0;
var e, r = 0, t = ve(this.render.app.clients.render);
try {
for (t.s(); !(e = t.n()).done; ) for (var i = e.value, n = 0, s = i.unitManager.units.length; s > n; n++) {
var a = i.unitManager.units[n];
a.client.isAgario;
if (this.render.app.unitManager.activeUnit == a || h.a.raw.mbMultiCursorTracking.value) {
var o = 0, u = 0;
a.useAi ? (o = a.target.x, u = a.target.y) : a._cursorContinousMovement ? (o = a.client.targetX, 
u = a.client.targetY) : (o = a.cursor.x, u = a.cursor.y);
for (var f = a.cells, l = 0, c = f.length; l < c; l++) {
var d = f[l], v = d.x, _ = d.y, m = h.b.raw.cursorTrackingColor.microcolor.float, g = h.b.raw.cursorTrackingColor.microcolor.vector[3], b = h.b.raw.cursorTrackingSize.value + 0 + 1.5 / this.stage.scale;
g = d.canNextSplit ? g : .3 * g;
var x = v, p = _, y = u, A = -x - (o - 2 * x), w = -p - (y - 2 * p), T = Math.sqrt(A * A + w * w), R = Math.atan(A / w), k = (p < y ? 0 : Math.PI) - R, U = x + -b / 2, E = x + +b / 2, S = p, B = S + T, F = x, C = p;
this.buffer[this.index++] = U, this.buffer[this.index++] = S, this.buffer[this.index++] = F, 
this.buffer[this.index++] = C, this.buffer[this.index++] = m, this.buffer[this.index++] = g, 
this.buffer[this.index++] = k, this.buffer[this.index++] = E, this.buffer[this.index++] = S, 
this.buffer[this.index++] = F, this.buffer[this.index++] = C, this.buffer[this.index++] = m, 
this.buffer[this.index++] = g, this.buffer[this.index++] = k, this.buffer[this.index++] = U, 
this.buffer[this.index++] = B, this.buffer[this.index++] = F, this.buffer[this.index++] = C, 
this.buffer[this.index++] = m, this.buffer[this.index++] = g, this.buffer[this.index++] = k, 
this.buffer[this.index++] = E, this.buffer[this.index++] = S, this.buffer[this.index++] = F, 
this.buffer[this.index++] = C, this.buffer[this.index++] = m, this.buffer[this.index++] = g, 
this.buffer[this.index++] = k, this.buffer[this.index++] = U, this.buffer[this.index++] = B, 
this.buffer[this.index++] = F, this.buffer[this.index++] = C, this.buffer[this.index++] = m, 
this.buffer[this.index++] = g, this.buffer[this.index++] = k, this.buffer[this.index++] = E, 
this.buffer[this.index++] = B, this.buffer[this.index++] = F, this.buffer[this.index++] = C, 
this.buffer[this.index++] = m, this.buffer[this.index++] = g, this.buffer[this.index++] = k, 
r += 6;
}
}
}
} catch (e) {
t.e(e);
} finally {
t.f();
}
return this.triangles = r, r;
}
}
function Ae() {
if (h.a.raw.cursorTracking.value && this.initialized) {
var e = this.render.ctx;
e.useProgram(this.program), e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.uniform1f(this.render.getUniform(this.program, "u_alpha"), h.b.raw.cursorTrackingColor.microcolor.vector[3]), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("cursorlines_buffer")), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.drawArrays(e.TRIANGLES, 0, this.triangles);
}
}
const we = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(344064)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.triangles = 0, 
this.vert = "", this.frag = "", this.initialized = !1, this.initShader();
}, [ {
key: "stage",
get: me
}, {
key: "initShader",
value: ge
}, {
key: "init",
value: be
}, {
key: "generateVAO",
value: xe
}, {
key: "clear",
value: pe
}, {
key: "generateBuffer",
value: ye
}, {
key: "draw",
value: Ae
} ]);
}();
var Te = t(7542);
function Re() {
return this.render.stage;
}
function ke() {
this.vert = "#version 300 es\nprecision highp float;\nuniform float iTime;\nlayout(location=0) in vec2 a_position;\nlayout(location=1) in vec2 b_uv;\nlayout(location=2) in vec4 b_color;\nlayout(location=3) in float b_alpha;\nuniform vec2 u_uvs[6];\nout vec4 v_color;\nout vec2 uv;\n\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\nuniform mat4 u_proj;\nvoid main() {\n    uv = vec2(a_position );//* u_scale;\n    v_color = vec4(b_color.rgb, b_alpha);\n    v_color.a = b_alpha;\n    gl_Position = u_proj * vec4(a_position, 0.0f, 1.0f);\n    // uv = u_uvs[gl_VertexID % 6];\n    // uv = b_uv+a_position;\n    // uv = b_uv;\n\n    \n}", 
this.frag = "#version 300 es\nprecision highp float;\nuniform sampler2D u_texture;\nuniform float iTime;\nin vec4 v_color;\nin vec2 uv;\nout vec4 color;\n\n#define HEIGHT      0.05   // Height of the Bar\n#define BACKLIGHT   0.6    // Backlight\n#define BRIGHTNESS  0.33   // overall Brightness\n#define GLOW        1.25   // Glow intensity of the Bar\n\nvoid main() {\n    color = v_color;\n    // vec2 uv = uv / 200.0  ;\n\n\t// // vec2 uv = fragCoord.xy / iResolution.xy - 0.5;\n    \n\t// float c = BACKLIGHT;\n\t// float a = abs(uv.y);\n\t// float s = 1.9 - smoothstep(0.0, HEIGHT, a);\n\t// c *= 1.8 - smoothstep(0.0, 0.9, a);\n    // c*=c*c;\n\t\n    // if(abs(uv.y) < HEIGHT) { c += s; }\n\t\n\t// color = vec4(cos(6. * (uv.x + iTime + vec3(0.0,.33,0.66))) + GLOW, 2.0) * c * BRIGHTNESS;\n}", 
this.init();
}
function Ue() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_trans"), 
this.render.loadUniform(this.program, "u_scale"), this.render.loadUniform(this.program, "u_proj"), 
this.render.loadUniform(this.program, "u_texture"), this.render.loadUniform(this.program, "iTime"), 
e.useProgram(this.program);
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), this.generateVAO();
}
function Ee() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer(this.buffer_name)), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 2, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !1, 1 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = 0, s = r; n < s.length; n++) {
var a = s[n];
a[4] = i, t += a[0], i += a[0] * a[3];
}
for (var o = 0; r.length > o; o++) {
var u = r[o];
e.vertexAttribPointer(o, u[0], u[1], r[2], i, u[4]), e.enableVertexAttribArray(o);
}
this.vertex_size = t;
}
function Se() {
this.index = 0, this.buffer.fill(0);
}
function Be() {
this.index = 0;
for (var e = 10, r = 10, t = 0, i = this.render.app.clients.render.length; i > t; t++) {
var n = this.render.app.clients.render[t], s = [ n.bounds.minX + e, n.bounds.minY + e, n.bounds.maxX - e, n.bounds.minY + e, n.bounds.maxX - e, n.bounds.maxY - e, n.bounds.minX + e, n.bounds.maxY - e ];
[ n.bounds.minX - r, n.bounds.minY - r, n.bounds.maxX + r, n.bounds.minY - r, n.bounds.maxX + r, n.bounds.maxY + r, n.bounds.minX - r, n.bounds.maxY + r, s ].flat();
}
}
function Fe() {
this.index = 0;
var e = this.linestyle;
e.width = 20, e.visible = !0;
var r = this.fillstyle;
r.visible = !1;
for (var t = 0, i = this.render.app.clients.render.length; i > t; t++) {
var n = this.render.app.clients.render[t], s = [ n.bounds.minX, n.bounds.minY, n.bounds.maxX, n.bounds.minY, n.bounds.maxX, n.bounds.maxY, n.bounds.minX, n.bounds.maxY ], a = new b.q(s);
a.closeStroke = !0;
var o = this.geometry;
this.geometry.clear(), o.drawShape(a, r, e, new b.n), o.updateBatches(), this.writeEarcutIndexes(o.points, o.indices, o.uvs, 0 == n.renderZindex ? this.color_a.u32 : this.color_b.u32, .7);
}
}
function Ce(e, r, t, i, n) {
for (var s = 0, a = r.length; a > s; s++) {
var o = 2 * r[s];
this.buffer[this.index++] = e[o], this.buffer[this.index++] = e[o + 1], this.buffer[this.index++] = t[o], 
this.buffer[this.index++] = t[o + 1], this.buffer[this.index++] = i, this.buffer[this.index++] = n;
}
}
function Pe() {
if (this.program) {
var e = this.render.ctx;
h.a.raw.debug.value && (this.generateBufferPixi(), e.useProgram(this.program), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get(this.buffer_name)), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.uniform1f(this.render.getUniform(this.program, "iTime"), l.b.data.time / 1e3), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.drawArrays(e.TRIANGLES, 0, this.index / this.vertex_size));
}
}
const ze = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.linestyle = new b.l, this.fillstyle = new b.h, 
this.geometry = new b.k, this.buffer = new Float32Array(new ArrayBuffer(4718592)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.vertex_size = 0, 
this.color_a = new Te.a(22, 0, 255, .7), this.color_b = new Te.a(255, 0, 0, .7), 
this.buffer_name = "debug_" + Math.random(), this.vert = "", this.frag = "", this.initShader();
}, [ {
key: "stage",
get: Re
}, {
key: "initShader",
value: ke
}, {
key: "init",
value: Ue
}, {
key: "generateVAO",
value: Ee
}, {
key: "clear",
value: Se
}, {
key: "generateBuffer",
value: Be
}, {
key: "generateBufferPixi",
value: Fe
}, {
key: "writeEarcutIndexes",
value: Ce
}, {
key: "draw",
value: Pe
} ]);
}();
function De() {
return this.render.stage;
}
function Ie() {
this.vert = "#version 300 es\nprecision highp float;\n\nlayout(location=0) in vec2 a_position;\nout vec4 a_color;\nout vec2 uv;\n\nuniform mat4 u_proj;\nuniform vec2 u_trans;\nuniform vec2 u_size;\nuniform vec2 u_scale;\nuniform float u_stage_scale;\nout float v_aa1;\nout float v_aa2;\nvoid main() {\n    uv = vec2(a_position);\n    uv.y = 1.0 - uv.y;\n    // a_color = vec4(a_position + vec2(1.,1.), 1., 1.);\n    gl_Position = u_proj * vec4(a_position * u_size + u_trans, 0.0, 1.0);\n    v_aa1 =  0.96 - (0.07 / u_stage_scale);\n    v_aa2 =  0.99 + (0.1 / u_stage_scale);\n}", 
this.frag = "#version 300 es\nprecision highp float;\n\nuniform float u_show_grid;\nuniform float u_show_background;\nuniform float u_stage_scale;\nuniform float alpha;\nuniform vec2 offset;\nuniform vec3 gridColor;\n\nuniform vec4 u_color;\nuniform sampler2D u_texture;\n\nfloat miv(vec2 a){return min(a.y,a.x);}//return max domain of vector.\nfloat miv(vec3 a){return min(a.z,miv(a.xy));}\nfloat miv(vec4 a){return min(miv(a.zw),miv(a.xy));}\n#define mav(a) -miv(-a)\n#define grid(u) mav(abs(fract(u)*2.-1.))\n\nin vec2 uv;\nin float v_aa1;\nin float v_aa2;\nin vec4 a_color;\nout vec4 color;\n\nfloat zoom = 10.0;\n\nvoid main() {\n    if(u_show_grid == 1.0){\n        vec2 muv = (offset + gl_FragCoord.xy) / (500.0 * u_stage_scale);\n        float shape = smoothstep(v_aa1, v_aa2, grid(muv * zoom));\n        color = vec4(gridColor * shape , shape) * min(alpha, 1.0);//  сетка\n    }\n\n    if(u_show_background == 1.0){\n\n        color = mix(texture(u_texture, uv), color, 0.0 );\n    }\n    // color += texture(u_texture, uv);\n}", 
this.init();
}
function Oe() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_show_grid"), 
this.render.loadUniform(this.program, "u_show_background"), this.render.loadUniform(this.program, "u_size"), 
this.render.loadUniform(this.program, "u_trans"), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "u_color"), 
this.render.loadUniform(this.program, "u_texture"), this.render.loadUniform(this.program, "u_stage_scale"), 
this.render.loadUniform(this.program, "alpha"), this.render.loadUniform(this.program, "offset"), 
this.render.loadUniform(this.program, "gridColor");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program);
e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), e.uniform4f(this.render.getUniform(this.program, "u_color"), 0, 0, 0, 1), 
this.generateVAO();
}
function Me() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("grid_buffer")), 
e.bufferData(e.ARRAY_BUFFER, new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]), e.STATIC_DRAW);
var r = e.FLOAT;
e.vertexAttribPointer(0, 2, r, !1, 0, 0), e.enableVertexAttribArray(0);
}
function Le() {
this.index = 0, this.buffer.fill(0);
}
function Ne() {
throw new Error("Not implemented");
}
function Ve() {
if (this.program) {
var e = this.render.ctx;
e.useProgram(this.program);
var r = P.a.getTexture(h.b.raw.customMapTexture.value);
if (r ? (e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), e.uniform1f(this.render.getUniform(this.program, "u_show_background"), 1), 
e.bindVertexArray(this.VAO), e.uniform2f(this.render.getUniform(this.program, "u_trans"), this.stage.app._server.mapBounds.minX, this.stage.app._server.mapBounds.minY), 
e.uniform2f(this.render.getUniform(this.program, "u_size"), this.stage.app._server.mapSize.x, this.stage.app._server.mapSize.y), 
e.uniform2f(this.render.getUniform(this.program, "u_scale"), 1, 1), e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.activeTexture(e.TEXTURE0), r.state == P.b.States.LOADED && (r.texture || (r.gl = this.render.ctx, 
r.saveTexture() && r.listenTo(this.render, "destroy", function() {
return r.destroyTexture();
})), e.bindTexture(e.TEXTURE_2D, r.texture)), e.drawArrays(e.TRIANGLES, 0, 6), e.uniform1f(this.render.getUniform(this.program, "u_show_background"), 0)) : e.uniform1f(this.render.getUniform(this.program, "u_show_background"), 0), 
h.a.raw.showGrid.value) {
e.useProgram(this.program), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), e.uniform1f(this.render.getUniform(this.program, "u_show_grid"), 1), 
e.bindVertexArray(this.VAO), e.uniform2f(this.render.getUniform(this.program, "u_size"), 1 * this.render.stage.canvasWidth / this.stage.scale, 1 * this.render.stage.canvasHeight / this.stage.scale), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj);
var t = this.stage.canvasWidth / this.stage.scale, i = -this.stage.canvasHeight / this.stage.scale, n = (-this.stage.camera.x + t / 2) % 50, s = (-this.stage.camera.y + i / 2) % 50;
e.uniform1f(this.render.getUniform(this.program, "u_stage_scale"), this.stage.scale), 
e.uniform1f(this.render.getUniform(this.program, "alpha"), this.stage.scale >= .02 ? 1.4 * this.stage.scale - .1 : 0), 
e.uniform2f(this.render.getUniform(this.program, "u_trans"), this.stage.camera.x - .5 * this.render.stage.canvasWidth / this.stage.scale, this.stage.camera.y - .5 * this.render.stage.canvasHeight / this.stage.scale), 
e.uniform2f(this.render.getUniform(this.program, "offset"), -n * this.stage.scale, s * this.stage.scale), 
e.uniform3f(this.render.getUniform(this.program, "gridColor"), h.b.raw.gridColor.microcolor.vector[0], h.b.raw.gridColor.microcolor.vector[1], h.b.raw.gridColor.microcolor.vector[2]), 
e.drawArrays(e.TRIANGLES, 0, 6), e.uniform1f(this.render.getUniform(this.program, "u_show_grid"), 0);
} else e.uniform1f(this.render.getUniform(this.program, "u_show_grid"), 0);
}
}
const Ye = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(4718592)), 
this.index = 0, this.vert = "", this.frag = "", this.initShader();
}, [ {
key: "stage",
get: De
}, {
key: "initShader",
value: Ie
}, {
key: "init",
value: Oe
}, {
key: "generateVAO",
value: Me
}, {
key: "clear",
value: Le
}, {
key: "generateBuffer",
value: Ne
}, {
key: "draw",
value: Ve
} ]);
}();
var je = t(90940), Xe = t(77725);
var We = "0123456789.k".split(""), Ge = (We.length, 65536);
function He() {
return this.render.stage;
}
function Ke() {
this.vert = "#version 300 es\nprecision highp float;\nuniform mat4 u_proj;\nuniform vec2 u_uvs[80];\nlayout(location=0) in vec2 vertexPos;\nlayout(location=1) in vec2 texturePos;\nlayout(location=2) in float b_alpha;\nout float v_alpha;\nout lowp vec2 texCoord;\nvoid main(void) {\n    v_alpha = b_alpha;\n    // gl_PointSize = 20.0;\n    gl_Position = u_proj * vec4(vertexPos.x, vertexPos.y, 0.0, 1.0);\n    // gl_Position = u_proj * modelView * vec4(vertex.x,vertex.y*-1.0,vertex.z, 1.0);\n    texCoord = texturePos;//u_uvs[ int(vertex.z) * 6 + (gl_VertexID % 6) - 6 ];\n}\n", 
this.frag = "#version 300 es\nprecision highp float;\nuniform sampler2D tex;\nin lowp vec2 texCoord;\nin float v_alpha;\nout lowp vec4 color;\nvoid main(void) {\n    color = texture(tex, texCoord) * v_alpha;\n}", 
this.init();
}
function $e() {
var e = this, r = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), r.useProgram(this.program), 
this.render.loadUniform(this.program, "tex"), this.render.loadUniform(this.program, "alpha"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "vertex"), 
this.render.loadUniform(this.program, "u_uvs"), this.font = new Xe.a("", {
lineSize: 1.2,
size: 100,
strokeStyle: h.b.raw.massStrokeColor.string,
lineWidth: 0 == h.a.raw.massStroke.value ? 0 : 10 * h.b.raw.strokeScale.value,
lineJoin: "round",
miterLimit: 0,
fillStyle: h.b.raw.massColor.string,
characters: We.join(""),
fontWeight: h.b.raw.massfont.fontWeight,
scale: 1
});
var t = (0, je.b)(function() {
e.font.canvasStyles.fontFamily = h.b.raw.massfont.fontFamily, e.font.canvasStyles.fillStyle = h.b.raw.massColor.string, 
e.font.canvasStyles.strokeStyle = h.b.raw.massStrokeColor.string, e.font.canvasStyles.lineWidth = 0 == h.a.raw.massStroke.value ? 0 : 10 * h.b.raw.strokeScale.value, 
e.font.setScale(1), e.font.setLinesize(1.2), e.font.canvasStyles.fontWeight = h.b.raw.massfont.fontWeight, 
r.useProgram(e.program), e.font.deleteSheet(), e.font.deleteTexture(), e.font.destroy(), 
e.font.createSheet(), e.font.resetSheet(), e.font.setGL(r), e.font.fontLoaded(), 
e.buildTexturesPositionsBuffer(), e.buildTrianglesBuffer(), r.activeTexture(r.TEXTURE1), 
r.bindTexture(r.TEXTURE_2D, e.font.texture), r.uniform1i(e.render.getUniform(e.program, "tex"), 1), 
r.activeTexture(r.TEXTURE0);
}, 5);
this.vertex = r.getAttribLocation(this.program, "vertex"), r.enableVertexAttribArray(this.vertex), 
this.render.listenTo(h.a, "massStroke", t), this.render.listenTo(h.a, "canvasScale", t), 
this.render.listenTo(h.b, "massColor", t), this.render.listenTo(h.b, "massStrokeColor", t), 
this.render.listenTo(h.b, "strokeScale", t), this.render.listenTo(h.b, "massfont", t), 
this.generateVAO(), t();
}
function qe() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("text_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.massBuffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4, "vertex" ], [ 2, e.FLOAT, !1, 4, "texturePosition" ], [ 1, e.FLOAT, !1, 4, "b_alpha" ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], r[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function Je() {
for (var e = 0, r = this.font, t = 0, i = 0, n = 0, s = r.characterList.length; n < s; n += 1) {
var a = r.characterList[n], o = a.width, u = a.height, f = a.textureCoords;
f && (t = f.x, i = f.y, o = f.width, u = f.height, this.texturePosBuffer[e++] = t, 
this.texturePosBuffer[e++] = i, this.texturePosBuffer[e++] = t + o, this.texturePosBuffer[e++] = i, 
this.texturePosBuffer[e++] = t, this.texturePosBuffer[e++] = i + u, this.texturePosBuffer[e++] = t + o, 
this.texturePosBuffer[e++] = i, this.texturePosBuffer[e++] = t, this.texturePosBuffer[e++] = i + u, 
this.texturePosBuffer[e++] = t + o, this.texturePosBuffer[e++] = i + u);
}
var h = this.render.ctx;
return h.useProgram(this.program), h.uniform2fv(this.render.getUniform(this.program, "u_uvs"), this.texturePosBuffer), 
e;
}
function Ze() {
for (var e = 0, r = this.font, t = 0, i = 0, n = 0, s = r.characterList.length; n < s; n += 1) {
var a = r.characterList[n], o = a.width, u = a.height, f = a.textureCoords;
f && (t = f.x, i = f.y, o = f.width, u = f.height, this.texturePosBuffer2[e++] = t, 
this.texturePosBuffer2[e++] = i, this.texturePosBuffer2[e++] = t + o, this.texturePosBuffer2[e++] = i, 
this.texturePosBuffer2[e++] = t, this.texturePosBuffer2[e++] = i + u, this.texturePosBuffer2[e++] = t + o, 
this.texturePosBuffer2[e++] = i, this.texturePosBuffer2[e++] = t, this.texturePosBuffer2[e++] = i + u, 
this.texturePosBuffer2[e++] = t + o, this.texturePosBuffer2[e++] = i + u);
}
var h = this.render.ctx;
h.useProgram(this.program);
var l = h.createTexture();
h.bindTexture(h.TEXTURE_2D, l), h.texParameteri(h.TEXTURE_2D, h.TEXTURE_MIN_FILTER, h.NEAREST), 
h.pixelStorei(h.UNPACK_ALIGNMENT, 1);
var c = this.texturePosBuffer2.byteLength;
return h.texImage2D(h.TEXTURE_2D, 0, h.R8, c, 1, 0, h.RED, h.FLOAT, this.texturePosBuffer2), 
e;
}
function Qe() {
var e;
if (null === (e = this.font) || void 0 === e ? void 0 : e.canvas) {
for (var r = 0, t = this.massCounts, i = this.font, n = 0, s = 0, a = this.stage.removedCellsSet.size; a--; ) t[s++] = 0;
for (var o = [ this.stage.cellsFrame ], u = 0, f = o.length; u < f; u++) for (var l = o[u], c = 0, d = l.length; c < d; c++) {
var v = l[c], _ = v.isPlayerCell || null !== v.playerOriginUnit;
if (v.type == B.c.Type.virus) {
if (0 === h.a.raw.virMassType.value || 3 === h.a.raw.virMassType.value && v.size < 148) {
t[c + s] = 0;
continue;
}
} else if (!h.a.raw.showMass.value || this.render.setAutoHideCellInfoMass(v.size) || !this.stage.isInDisplay(v.targetX, v.targetY, v.targetSize) || _ && h.a.raw.hideMyMass.value) {
t[c + s] = 0;
continue;
}
var m = v.x, g = v.y, b = v.size, x = b * b * .01, p = "";
if (v.type === B.c.Type.cell) p = h.a.raw.shortMass.value && x > 1e3 ? (x / 1e3).toFixed(1) + "k" : Math.round(x).toString(); else if (v.type === B.c.Type.virus) {
var y = ~~(v.targetSize * v.targetSize / 100);
p = 2 === h.a.raw.virMassType.value && y < 200 ? String(this.render.calcVirusShots(y)) : String(y);
}
for (var A = 0, w = 0, T = 0, R = .0031 * (v.type === B.c.Type.cell ? h.b.raw.massScale.value / 2 : h.b.raw.virMassScale.value), k = 0; k < p.length; k++) {
var U = i.getCharacter(p[k]).width * b * R;
0;
var E = (!1 === h.a.raw.massStroke.value ? 0 : -10 * h.b.raw.strokeScale.value) * b * R;
T += E, w += U + E;
}
A = (-w + (T /= p.length)) / 2, t[c + s] = p.length;
for (var S = 0, F = p.length; S < F; S += 1) {
var C = i.getCharacter(p[S]), P = C.textureCoords, z = v.type === B.c.Type.virus ? -.15 : v.type !== B.c.Type.cell || !h.a.raw.showNames.value || null !== v.playerOriginUnit && h.a.raw.hideMyName.value ? -.05 : .38, D = (C.index, 
C.width * b * R), I = C.height * b * R, O = g - (h.a.raw.massStroke.value, 0) - .5 * I + b * z, M = A + m;
if (A += D + T, P) {
var L = P.x, N = P.y, V = P.width, Y = P.height;
this.massBuffer[r++] = M, this.massBuffer[r++] = O, this.massBuffer[r++] = L, this.massBuffer[r++] = N, 
this.massBuffer[r++] = v.alpha, this.massBuffer[r++] = M + D, this.massBuffer[r++] = O, 
this.massBuffer[r++] = L + V, this.massBuffer[r++] = N, this.massBuffer[r++] = v.alpha, 
this.massBuffer[r++] = M, this.massBuffer[r++] = O + I, this.massBuffer[r++] = L, 
this.massBuffer[r++] = N + Y, this.massBuffer[r++] = v.alpha, this.massBuffer[r++] = M + D, 
this.massBuffer[r++] = O, this.massBuffer[r++] = L + V, this.massBuffer[r++] = N, 
this.massBuffer[r++] = v.alpha, this.massBuffer[r++] = M, this.massBuffer[r++] = O + I, 
this.massBuffer[r++] = L, this.massBuffer[r++] = N + Y, this.massBuffer[r++] = v.alpha, 
this.massBuffer[r++] = M + D, this.massBuffer[r++] = O + I, this.massBuffer[r++] = L + V, 
this.massBuffer[r++] = N + Y, this.massBuffer[r++] = v.alpha, n += 6;
}
}
}
return this.massBuffer_size = r, this.mass_vertexes_size = n, r;
}
}
function er() {
throw new Error("Method not implemented.");
}
const rr = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(6291456)), 
this.mass_vertexes_size = 0, this.massWidths = new Float32Array(256), this.massCounts = new Uint8Array(Ge), 
this.massBuffer = new Float32Array(new ArrayBuffer(8388608)), this.texturePosBuffer = new Float32Array(new ArrayBuffer(48 * We.length)), 
this.texturePosBuffer2 = new Float32Array(new ArrayBuffer(48 * We.length)), this.massBuffer_size = 0, 
this.vert = "", this.frag = "", this.buffer = new Float32Array(new ArrayBuffer(6291456)), 
this.mass_vertexes_size = 0, this.massWidths = new Float32Array(256), this.massCounts = new Uint8Array(Ge), 
this.massBuffer = new Float32Array(new ArrayBuffer(8388608)), this.texturePosBuffer = new Float32Array(new ArrayBuffer(48 * We.length)), 
this.texturePosBuffer2 = new Float32Array(new ArrayBuffer(48 * We.length)), this.initShader();
}, [ {
key: "stage",
get: He
}, {
key: "initShader",
value: Ke
}, {
key: "init",
value: $e
}, {
key: "generateVAO",
value: qe
}, {
key: "buildTexturesPositionsBuffer",
value: Je
}, {
key: "buildTexturesPositionsBuffer2",
value: Ze
}, {
key: "buildTrianglesBuffer",
value: Qe
}, {
key: "draw",
value: er
} ]);
}();
function tr(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return ir(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ir(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, a = !0, o = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return a = e.done, e;
},
e: function(e) {
o = !0, s = e;
},
f: function() {
try {
a || null == t.return || t.return();
} finally {
if (o) throw s;
}
}
};
}
function ir(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
function nr() {
return this.render.stage;
}
function sr() {
this.vert = "#version 300 es\nprecision highp float;\n#pragma glslify: vert\nuniform mat4 u_proj;\nuniform float u_scale;\nuniform float u_glowscale;\nuniform vec2 u_uvs[6];\n\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\n\nlayout(location=0) in vec2 pos;\nlayout(location=1) in float b_cellsize;\nlayout(location=2) in vec4 b_color;\nlayout(location=3) in float b_alpha;\n\nout float v_cellsize;\nout float v_linewidth_scale;\nout vec2 cell_uv;\nout vec2 center_uv;\nout vec4 fill;\n\nvoid main() {\n    v_cellsize = b_cellsize;\n    float v_linewidth = b_cellsize * u_glowscale;\n    float line_width = v_linewidth / b_cellsize;\n    v_linewidth_scale = line_width;\n    float u_Thickness = line_width +  (1.5 / u_scale / b_cellsize);\n    float u_Radius =  u_Thickness; \n    // float u_Radius =  1.0 / (b_cellsize );\n    vec2 uv = u_uvs[gl_VertexID % 6];\n    vec2 dir = (uv - 0.5) * 2.0;\n    float overlap_cell_scale = 0.0 + u_Radius;\n    // gl_Position = u_proj * vec4(pos , 0.0f, 1.0f);\n    gl_Position = u_proj * vec4(pos + (b_cellsize * overlap_cell_scale / dir) , 0.0, 1.0);\n    cell_uv = uv - (vec2(.5) ) + (overlap_cell_scale/ dir);\n    center_uv = uv + (dir * 0.5 * overlap_cell_scale);\n\n    fill = b_color;\n    fill.a = b_alpha;\n    // fill = u_colors[int(pos.z) % $colors$];\n    \n}", 
this.frag = "#version 300 es\nprecision highp float;\nuniform float u_scale;\nuniform sampler2D u_texture;\n\nfloat AntiAliasedCircle(vec2 uv, vec2 pos, float r, float blur) {\n    float d = length(uv-pos);\n    return smoothstep(r + blur, r - blur, d);\n}\n\nin vec2 center_uv;\nin float v_cellsize;\nin vec2 cell_uv;\nin vec4 fill;\nin float v_linewidth_scale;\n\nout vec4 color;\n\nconst vec2 center = vec2(0.5);\n\nvoid main() {\n\tfloat aa = 0.4 / (v_cellsize * u_scale);\n    float shape = AntiAliasedCircle(center_uv, center, .5, aa);\n\n    if(v_linewidth_scale == 0.0){\n        color = vec4(fill.rgb, shape * fill.a);\n    }else{\n        float shadow = AntiAliasedCircle(center_uv, center, 0.5, v_linewidth_scale*.5 + aa) * 0.5;\n        // float Radius = 0.0;\n        // float shadow = (1.0 - length(cell_uv/v_linewidth_scale)+(Radius/v_linewidth_scale)) * 0.25;\n        color = vec4(fill.rgb, max(shadow,shape) * fill.a);\n    }\n        // color = vec4(vec3(cell_uv.x), fill.a);\n    \n    // color = texture(u_texture, cell_uv); // texture\n    // color += vec4(0.5922, 0.5922, 0.5922, 0.245);\n}", 
this.init();
}
function ar() {
var e = this;
this.initialized = !0;
var r = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_proj"), 
this.render.loadUniform(this.program, "u_glowscale"), this.render.loadUniform(this.program, "u_uvs"), 
this.render.loadUniform(this.program, "u_colors"), this.render.loadUniform(this.program, "u_texture"), 
this.render.loadUniform(this.program, "u_scale");
var t = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
r.useProgram(this.program), r.uniform2fv(this.render.getUniform(this.program, "u_uvs"), t), 
this.render.listenTo(h.b, "foodGlowSize", function() {
r.useProgram(e.program), r.uniform1f(e.render.getUniform(e.program, "u_glowscale"), 10 * h.b.raw.foodGlowSize.value);
})(), this.generateVAO();
}
function or() {
var e = this.render.ctx;
e.useProgram(this.program), e.bindVertexArray(this.VAO = e.createVertexArray()), 
e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("pellet_buffer")), e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4, "pos" ], [ 1, e.FLOAT, !1, 4, "b_cellsize" ], [ 4, e.UNSIGNED_BYTE, !0, 1, "b_color" ], [ 1, e.FLOAT, !1, 4, "b_alpha" ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], o[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function ur() {
this.index = 0, this.buffer.fill(0);
}
function fr() {
if (this.initialized) {
this.index = 0, this.triangles = 0;
var e, r = h.a.raw.rainbowFood.value, t = h.b.raw.foodColor.microcolor.u32, i = h.b.raw.foodSize.value, n = tr(this.stage.removedPelletsSet);
try {
for (n.s(); !(e = n.n()).done; ) {
var s = e.value;
this.writeBuffer(s.x, s.y, s.size + i, r ? s.shader_color : t, s.alpha);
}
} catch (e) {
n.e(e);
} finally {
n.f();
}
for (var a = 0, o = this.stage.app.clients.render.length; a < o; a++) {
var u = this.stage.app.clients.render[a];
if (this.stage.boxInDisplay(u.bounds.minX, u.bounds.minY, u.bounds.maxX - u.bounds.minX, u.bounds.maxY - u.bounds.minY)) for (var f = 0, l = this.stage.app.clients.render[a].foods.length; f < l; f++) {
var c = this.stage.app.clients.render[a].foods[f];
this.writeBuffer(c.x, c.y, c.size + i, r ? c.shader_color : t, c.alpha);
}
}
return this.index;
}
}
function hr(e, r, t, i, n) {
var s = e - t, a = e + t, o = r - t, u = r + t;
this.buffer[this.index++] = s, this.buffer[this.index++] = u, this.buffer[this.index++] = t, 
this.bufferU32[this.index++] = i, this.buffer[this.index++] = n, this.buffer[this.index++] = a, 
this.buffer[this.index++] = u, this.buffer[this.index++] = t, this.bufferU32[this.index++] = i, 
this.buffer[this.index++] = n, this.buffer[this.index++] = s, this.buffer[this.index++] = o, 
this.buffer[this.index++] = t, this.bufferU32[this.index++] = i, this.buffer[this.index++] = n, 
this.buffer[this.index++] = a, this.buffer[this.index++] = u, this.buffer[this.index++] = t, 
this.bufferU32[this.index++] = i, this.buffer[this.index++] = n, this.buffer[this.index++] = s, 
this.buffer[this.index++] = o, this.buffer[this.index++] = t, this.bufferU32[this.index++] = i, 
this.buffer[this.index++] = n, this.buffer[this.index++] = a, this.buffer[this.index++] = o, 
this.buffer[this.index++] = t, this.bufferU32[this.index++] = i, this.buffer[this.index++] = n, 
this.triangles += 2;
}
function lr() {
if (this.initialized) {
var e = this.render.ctx;
e.useProgram(this.program), e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("pellet_buffer")), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.drawArrays(e.TRIANGLES, 0, 3 * this.triangles);
}
}
const cr = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(96e5)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.triangles = 0, 
this.initialized = !1, this.vert = "", this.frag = "", this.initShader();
}, [ {
key: "stage",
get: nr
}, {
key: "initShader",
value: sr
}, {
key: "init",
value: ar
}, {
key: "generateVAO",
value: or
}, {
key: "clear",
value: ur
}, {
key: "generateBuffer",
value: fr
}, {
key: "writeBuffer",
value: hr
}, {
key: "draw",
value: lr
} ]);
}();
function dr() {
return this.render.stage;
}
function vr() {
this.vert = "#version 300 es\nprecision highp float;\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\n\nuniform mat4 u_proj;\nuniform float flip;\nuniform vec2 u_uvs[6];\nuniform float u_scale;\nlayout(location=0) in vec2 pos;\nlayout(location=1) in vec4 packed;\nlayout(location=2) in float b_alpha;\nlayout(location=3) in float b_cellsize;\nlayout(location=4) in float b_linewidth;\nout vec2 center_uv;\nout vec4 fill;\nout vec2 cell_uv;\nout float v_cellsize ;\nout float v_linewidth ;\nvoid main() {\n    v_cellsize = b_cellsize;\n    v_linewidth = b_linewidth;\n    // float lineWidth = 12.0 + 1.0 / u_scale;\n    \n    // float u_Radius =   1.0 - (b_cellsize / (b_cellsize + (38.0 )) - (1.0 - (b_cellsize - 3.5/ u_scale) / b_cellsize));\n    float line_width = (1.0 - ((b_cellsize - v_linewidth) / b_cellsize ));\n    float u_Thickness = line_width +  (1.0 - (b_cellsize - 3.5/ u_scale) / b_cellsize);\n    float u_Radius =  u_Thickness; \n    // float u_Radius =  1.0 / (b_cellsize );\n    vec2 uv = u_uvs[gl_VertexID % 6];\n    vec2 kuda = vec2((uv.x - 0.5) * 2.0, (uv.y - 0.5) *  2.0);\n    vec2 kuda_flip = vec2(kuda.x, -kuda.y);\n    float overlap_cell_scale = 0.0 + u_Radius;\n    // gl_Position = u_proj * vec4(pos , 0.0f, 1.0f);\n    gl_Position = u_proj * vec4(pos + (b_cellsize * overlap_cell_scale / kuda_flip) , 0.0f, 1.0f);\n    cell_uv = uv * vec2(.5, .5) * 2.0;\n    center_uv = uv + (kuda * 0.5 * overlap_cell_scale);\n\n  \n    fill = vec4(packed.rgb,  b_alpha - (1.0 / u_scale / 180.0) );\n}", 
this.frag = "#version 300 es\nprecision highp float;\n\nuniform sampler2D u_texture;\nuniform sampler2D u_mask;\nuniform float u_scale;\nuniform bool u_stroke_enabled;\nin vec2 center_uv;\nin vec2 cell_uv;\nin vec4 fill;\nin float v_cellsize;\nin float v_linewidth;\nout vec4 color;\n\nvoid main() {\n     float lineWidth = v_linewidth;//(12.0 + 1.0 / u_scale);\n    // float u_Radius =  0.5 / (v_cellsize / lineWidth ); // Крайняя граница круг 111111111111111111111111111\n    float u_Thickness =  1.0 - ((v_cellsize - lineWidth / 4.5) / v_cellsize); // <------------\n    float u_Radius =  0.5 + (u_Thickness);// (v_cellsize / ( lineWidth));\n    // vec4 stroke_color = vec4(fill.xyz * 0.925 ,1.0); // цвет контура с использованием затемнения\n    // u_Radius = u_Radius - u_Thickness * 0.05 * u_scale; // у радиуса отняли пол контура\n    float l = length(center_uv - 0.5);\n    // float stroke_alpha = smoothstep(u_Thickness / u_Thickness / v_cellsize  , 0.0, abs(l - u_Radius + u_Thickness * 2.0) - u_Thickness);   \n    float stroke_alpha = smoothstep(0.5 / (v_cellsize * u_scale)  , 0.0, abs(l - u_Radius + u_Thickness * 2.0) - u_Thickness);   \n    // float stroke_alpha = smoothstep(u_Thickness , 0.0, (abs(l - u_Radius) - u_Thickness) * u_scale * 6.0 );      // backup  \n    color = mix(color, fill, stroke_alpha * fill.a);\n    // color += vec4(0.13, 0.44, 0.44, 0.31);\n}\n", 
this.init();
}
function _r() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "u_uvs");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), 2), this.generateVAO();
}
function mr() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("rings_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, s[0], t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], o[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function gr() {
this.index = 0, this.buffer.fill(0);
}
function br() {
this.index = 0;
for (var e = this.stage.cellsFrame, r = h.b.raw.bColor.microcolor.u32, t = 0, i = e.length; t < i; t++) {
var n = e[t], s = n.x, a = n.y, o = n.size + 760 + 2;
this.writeArcBuffer(s, a, o, 4, r, .75);
}
}
function xr() {
var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.render.app.unitManager.activeUnit;
if (this.render.app.unitManager.anyPlay && h.a.raw.splitRange.value) {
for (var r = F.i.selectBiggestCell, t = e.cells, i = [ e.biggerHSTECellsCache, e.biggerDSTECellsCache, e.biggerSTECellsCache ], n = 0; n < i.length; n++) for (var s = i[n], a = 0; s.length > a; a++) {
var o = s[a], u = .4 * o.alpha, f = o.size + 760 + 2;
this.writeArcBuffer(o.x, o.y, f, 4, h.b.raw.bSTEColor.microcolor.u32, u);
}
if (t.length) {
var l = r ? t.length - 1 : 0;
this.writeArcBuffer(t[l].x, t[l].y, t[l].size + 760 + 3, 6, h.b.raw.splitRangeColor.microcolor.u32, h.b.raw.darkTheme.value ? .7 : .35);
}
if (h.a.raw.doubleSplitRange.value) {
for (var c = [ e.biggerHSTECellsCache, e.biggerDSTECellsCache ], d = 0; d < c.length; d++) for (var v = c[d], _ = 0; v.length > _; _++) {
var m = v[_], g = .4 * m.alpha, b = m.size + 1520 + 2;
this.writeArcBuffer(m.x, m.y, b, 4, h.b.raw.bDSTEColor.microcolor.u32, g);
}
if (t.length) {
var x = r ? t.length - 1 : 0;
if (t[x].size * t[x].size / 100 < 666) return;
this.writeArcBuffer(t[x].x, t[x].y, t[x].size + 1520 + 2, 4, h.b.raw.splitRangeColor.microcolor.u32, h.b.raw.darkTheme.value ? .7 : .35);
}
}
if (h.a.raw.tripleSplitRange.value) for (var p = [ e.biggerHSTECellsCache ], y = 0; y < p.length; y++) for (var A = p[y], w = 0; A.length > w; w++) {
var T = A[w], R = .4 * T.alpha, k = T.size + 2280 + 2;
this.writeArcBuffer(T.x, T.y, k, 4, h.b.raw.bHSTEColor.microcolor.u32, R);
}
}
}
function pr() {
for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.render.app.unitManager.activeUnit, r = [ e.biggerHSTECellsCache, h.b.raw.bHSTEColor.microcolor.u32, e.biggerDSTECellsCache, h.b.raw.bDSTEColor.microcolor.u32, e.biggerSTECellsCache, h.b.raw.bSTEColor.microcolor.u32, e.biggerCellsCache, h.b.raw.bColor.microcolor.u32, e.smallerCellsCache, h.b.raw.sColor.microcolor.u32, e.smallerSTECellsCache, h.b.raw.sSTEColor.microcolor.u32, e.smallerDSTECellsCache, h.b.raw.sDSTEColor.microcolor.u32, e.smallerHSTECellsCache, h.b.raw.sHSTEColor.microcolor.u32 ], t = 14 + 2 / this.stage.scale, i = 12 + 1 / this.stage.scale, n = 0; n < r.length; n += 2) for (var s = r[n + 1], a = r[n], o = 0, u = a.length; o < u; o++) {
var f = a[o], l = f.x, c = f.y, d = f.size + t + i / 2;
this.writeArcBuffer(l, c, d, i, s, .75 * f.alpha);
}
}
function yr() {
this.index = 0;
for (var e = 0, r = this.render.app.unitManager.units.length; r > e; e++) {
var t = this.render.app.unitManager.units[e];
t.play && (0 == e || h.a.raw.mbMultiSplitRange.value) && h.a.raw.splitRange.value && this.generateSpiltRange(t), 
t.play && 0 == e && h.a.raw.oppRings.value && this.generateOppRingsBuffer(t);
}
}
function Ar(e, r, t, i, n, s) {
var a = e - t, o = e + t, u = r - t, f = r + t;
this.buffer[this.index++] = a, this.buffer[this.index++] = u, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = u, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = a, this.buffer[this.index++] = f, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = u, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = a, this.buffer[this.index++] = f, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = f, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i;
}
function wr() {
if (this.program) {
var e = this.render.ctx;
e.useProgram(this.program), e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("rings_buffer")), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), 
e.drawArrays(e.TRIANGLES, 0, this.index / 6);
}
}
const Tr = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(9437184)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.vert = "", 
this.frag = "", this.initShader();
}, [ {
key: "stage",
get: dr
}, {
key: "initShader",
value: vr
}, {
key: "init",
value: _r
}, {
key: "generateVAO",
value: mr
}, {
key: "clear",
value: gr
}, {
key: "generateTestBuffer",
value: br
}, {
key: "generateSpiltRange",
value: xr
}, {
key: "generateOppRingsBuffer",
value: pr
}, {
key: "generateBuffer",
value: yr
}, {
key: "writeArcBuffer",
value: Ar
}, {
key: "draw",
value: wr
} ]);
}();
function Rr() {
return this.render.stage;
}
function kr() {
this.vert = "#version 300 es\nprecision highp float;\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\n\nuniform mat4 u_proj;\nuniform float flip;\nuniform vec2 u_uvs[6];\nuniform float u_scale;\nlayout(location=0) in vec2 pos;\nlayout(location=1) in vec4 packed;\nlayout(location=2) in float b_alpha;\nlayout(location=3) in float b_cellsize;\nlayout(location=4) in float b_linewidth;\nout vec2 center_uv;\nout vec4 fill;\nout vec2 cell_uv;\nout float v_cellsize ;\nout float v_linewidth ;\nvoid main() {\n    v_cellsize = b_cellsize;\n    v_linewidth = b_linewidth;\n    \n    float line_width = (1.0 - ((b_cellsize - v_linewidth) / b_cellsize ));\n    float u_Thickness = line_width +  (1.0 - (b_cellsize - 3.5/ u_scale) / b_cellsize);\n    float u_Radius =  u_Thickness; \n    // float u_Radius =  1.0 / (b_cellsize );\n    vec2 uv = u_uvs[gl_VertexID % 6];\n    vec2 kuda = vec2((uv.x - 0.5) * 2.0, (uv.y - 0.5) *  2.0);\n    vec2 kuda_flip = vec2(kuda.x, -kuda.y);\n    float overlap_cell_scale = 0.0 + u_Radius;\n    // gl_Position = u_proj * vec4(pos , 0.0f, 1.0f);\n    gl_Position = u_proj * vec4(pos + (b_cellsize * overlap_cell_scale / kuda_flip) , 0.0f, 1.0f);\n    cell_uv = uv * vec2(.5, .5) * 2.0;\n    center_uv = uv + (kuda * 0.5 * overlap_cell_scale);\n\n    fill = vec4(packed.xyz,  b_alpha - (1.0 / u_scale / 180.0) );\n}", 
this.frag = "#version 300 es\nprecision highp float;\n\nuniform sampler2D u_texture;\nuniform sampler2D u_mask;\nuniform float u_scale;\nuniform bool u_stroke_enabled;\nin vec2 center_uv;\nin vec2 cell_uv;\nin vec4 fill;\nin float v_cellsize;\nin float v_linewidth;\nout vec4 color;\n\nvoid main() {\n     float lineWidth = v_linewidth;\n    float u_Thickness =  (1.0 - ((v_cellsize - v_linewidth) / v_cellsize)) * 0.5; // <------------\n    float u_Radius =  0.5 + (u_Thickness);// (v_cellsize / ( lineWidth));\n    float l = length(center_uv - 0.5);\n    // arg центр градиента\n    float stroke_alpha = smoothstep(0.5 / (v_cellsize * u_scale) + u_Thickness  , 0.0, abs(l - u_Radius + u_Thickness) );   \n    // float stroke_alpha = smoothstep(0.5 / (v_cellsize * u_scale)  , 0.0, abs(l - u_Radius) - u_Thickness);   \n    // float stroke_alpha = smoothstep(u_Thickness , 0.0, (abs(l - u_Radius) - u_Thickness) * u_scale * 6.0 );      // backup  \n    color = mix(color, fill, stroke_alpha * fill.a);\n    // color += vec4(0.13, 0.44, 0.44, 0.31);\n}\n", 
this.init();
}
function Ur() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "u_uvs");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), 2), this.generateVAO();
}
function Er() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("sh_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, s[0], t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], o[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function Sr() {
this.index = 0, this.buffer.fill(0);
}
function Br() {
this.index = 0;
for (var e = this.stage.cellsFrame, r = h.b.raw.bColor.microcolor.u32, t = 0, i = e.length; t < i; t++) {
var n = e[t], s = n.x, a = n.y, o = n.size;
this.writeArcBuffer(s, a, o, .3 * o, r, .75);
}
}
function Fr() {
if (this.index = 0, this.render.app.unitManager.totalPlay > 1 && h.a.raw.mbRings.value) for (var e = .01 * h.b.raw.mbRingWidth.value, r = this.render.app.unitManager.units.length; r--; ) {
var t = this.render.app.unitManager.units[r], i = 0, n = .75;
if (t.play && this.render.app.unitManager.activeUnit == t ? (i = h.b.raw.mboxActiveCellStroke.microcolor.u32, 
n = h.b.raw.mboxActiveCellStroke.microcolor.vector[3] * n) : (i = h.b.raw.mboxUnactiveCellStroke.microcolor.u32, 
n = h.b.raw.mboxUnactiveCellStroke.microcolor.vector[3] * n), 0 != n) for (var s = 0, a = t.cells.length; s < a; s++) {
var o = t.cells[s], u = o.x, f = o.y, l = o.size;
this.writeArcBuffer(u, f, l, l * e, i, n);
}
}
}
function Cr(e, r, t, i, n, s) {
var a = e - t, o = e + t, u = r - t, f = r + t;
this.buffer[this.index++] = a, this.buffer[this.index++] = u, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = u, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = a, this.buffer[this.index++] = f, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = u, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = a, this.buffer[this.index++] = f, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = f, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i;
}
function Pr() {
if (this.program) {
var e = this.render.ctx;
e.useProgram(this.program), e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("sh_buffer")), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), 
e.drawArrays(e.TRIANGLES, 0, this.index / 6);
}
}
const zr = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(9437184)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.vert = "", 
this.frag = "", this.initShader();
}, [ {
key: "stage",
get: Rr
}, {
key: "initShader",
value: kr
}, {
key: "init",
value: Ur
}, {
key: "generateVAO",
value: Er
}, {
key: "clear",
value: Sr
}, {
key: "generateTestBuffer",
value: Br
}, {
key: "generateBuffer",
value: Fr
}, {
key: "writeArcBuffer",
value: Cr
}, {
key: "draw",
value: Pr
} ]);
}();
function Dr() {
return this.render.stage;
}
function Ir() {
this.vert = "#version 300 es\nprecision highp float;\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\nvec4 float2color(float value) {\n\tvec4 color;\n\tcolor.r = mod(value, c_precisionp1) / c_precision;\n\tcolor.b = mod(floor(value / c_precisionp1), c_precisionp1) / c_precision;\n\tcolor.g = floor(value / (c_precisionp1 * c_precisionp1)) / c_precision;\n    color.a = 1.0;\n\treturn color;\n}\nuniform mat4 u_proj;\nuniform float flip;\nuniform vec2 u_uvs[6];\nuniform float u_scale;\nlayout(location=0) in vec2 pos;\nlayout(location=1) in float packed;\nlayout(location=2) in float b_alpha;\nlayout(location=3) in float b_cellsize;\nlayout(location=4) in float b_linewidth;\nout vec2 center_uv;\nout vec4 fill;\nout vec2 cell_uv;\nout float v_cellsize ;\nout float v_linewidth ;\nvoid main() {\n    v_cellsize = b_cellsize;\n    v_linewidth = b_linewidth;\n    float u_Radius =  1.0 / (b_cellsize / ( 5.0 / u_scale));\n    vec2 uv = u_uvs[gl_VertexID % 6];\n    vec2 kuda = vec2((uv.x - 0.5) * 2.0, (uv.y - 0.5) *  2.0);\n    vec2 kuda_flip = vec2(kuda.x, -kuda.y);\n    float overlap_cell_scale = 0.0 + u_Radius;\n    // gl_Position = u_proj * vec4(pos , 0.0f, 1.0f);\n    gl_Position = u_proj * vec4(pos + (b_cellsize * overlap_cell_scale / kuda_flip) , 0.0f, 1.0f);\n    cell_uv = uv * vec2(.5, .5) * 2.0;\n    center_uv = uv + (kuda * 0.5 * overlap_cell_scale);\n\n    vec4 tint = float2color(packed);\n    fill = vec4(tint.xyz,  b_alpha  );\n}", 
this.frag = "#version 300 es\nprecision highp float;\n\nuniform sampler2D u_texture;\nuniform sampler2D u_mask;\nuniform float u_scale;\nuniform bool u_stroke_enabled;\nin vec2 center_uv;\nin vec2 cell_uv;\nin vec4 fill;\nin float v_cellsize;\nin float v_linewidth;\nout vec4 color;\n\nvoid main() {\n    float u_Thickness =  0.5; \n    float u_Radius =  0.5 + (u_Thickness);\n    float l = length(center_uv - 0.5);\n    float stroke_alpha = smoothstep(0.5 / (v_cellsize * u_scale)  , 0.0, abs(l - u_Radius + u_Thickness * 2.0) - u_Thickness);   \n    // color = mix(color, fill, stroke_alpha * fill.a);\n    color = vec4(/*fill * */stroke_alpha);\n}\n", 
this.vert2 = "precision highp float;\n\nattribute vec2 position;\nuniform vec4 u_tint;\nvarying vec4 v_tint;\nvarying vec2 texCoord;\n\nvoid main() {\n    v_tint = u_tint;\n    texCoord = position * vec2(0.5, 0.5) + 0.5;\n    gl_Position = vec4(position, 0.0, 1.0);\n}", 
this.frag2 = "precision highp float;\n\nuniform sampler2D framebufferTexture;\nvarying vec2 texCoord;\nvarying vec4 v_tint;\n\n\nvoid main() {\n  vec4 color = texture2D(framebufferTexture, texCoord);\n  gl_FragColor = color * v_tint;\n}", 
this.init();
}
function Or() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "u_uvs");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), 2), this.initFramebuffer(), 
this.initTintShader(), this.generateVAO();
}
function Mr() {
var e = this.render.ctx;
this.tinterProg = this.render.makeProgram(this.render.ctx, this.vert2, this.frag2), 
this.render.loadUniform(this.tinterProg, "framebufferTexture"), this.render.loadUniform(this.tinterProg, "u_tint");
var r = new Float32Array([ -1, 1, 1, 1, -1, -1, 1, 1, -1, -1, 1, -1 ]);
e.useProgram(this.tinterProg), e.bindVertexArray(this.tinterVAO = e.createVertexArray()), 
e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("framebufferTexture")), e.bufferData(e.ARRAY_BUFFER, r, e.STATIC_DRAW);
var t = e.getAttribLocation(this.tinterProg, "position");
e.vertexAttribPointer(t, 2, e.FLOAT, !1, 0, 0), e.enableVertexAttribArray(t);
}
function Lr() {
var e = this.render.ctx;
e.bindFramebuffer(e.FRAMEBUFFER, this.framebuffer = e.createFramebuffer()), this.updFramebufferTexture(), 
e.bindFramebuffer(e.FRAMEBUFFER, null);
}
function Nr() {
if (this.lastDrawingBufferWidth[0] !== this.render.ctx.drawingBufferWidth || this.lastDrawingBufferWidth[1] !== this.render.ctx.drawingBufferHeight) {
var e = this.render.ctx;
e.bindFramebuffer(e.FRAMEBUFFER, this.framebuffer), this.framebufferTexture && e.deleteTexture(this.framebufferTexture), 
this.framebufferTexture = e.createTexture(), e.bindTexture(e.TEXTURE_2D, this.framebufferTexture), 
e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.drawingBufferWidth, e.drawingBufferHeight, 0, e.RGBA, e.UNSIGNED_BYTE, null), 
e.generateMipmap(e.TEXTURE_2D), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, this.framebufferTexture, 0), 
this.lastDrawingBufferWidth[0] = e.drawingBufferWidth, this.lastDrawingBufferWidth[1] = e.drawingBufferHeight;
var r = e.checkFramebufferStatus(e.FRAMEBUFFER);
r !== e.FRAMEBUFFER_COMPLETE && console.error("Framebuffer error:", r), e.bindFramebuffer(e.FRAMEBUFFER, null);
}
}
function Vr() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer("virusesrange_buffer")), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], r[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function Yr() {
this.index = 0, this.buffer.fill(0);
}
function jr() {
this.index = 0;
for (var e = this.stage.virusesFrame, r = h.b.raw.virusRangeColor.microcolor.float, t = 0, i = e.length; t < i; t++) {
var n = e[t];
if (!n.removed) {
var s = n.x, a = n.y, o = n.size + 820;
this.writeArcBuffer(s, a, o, 0, r, .1 * n.alpha);
}
}
}
function Xr() {
this.index = 0, this.generateTestBuffer();
}
function Wr(e, r, t, i, n, s) {
var a = e - t, o = e + t, u = r - t, f = r + t;
this.buffer[this.index++] = a, this.buffer[this.index++] = u, this.buffer[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = u, this.buffer[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = a, this.buffer[this.index++] = f, this.buffer[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = u, this.buffer[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = a, this.buffer[this.index++] = f, this.buffer[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i, 
this.buffer[this.index++] = o, this.buffer[this.index++] = f, this.buffer[this.index++] = n, 
this.buffer[this.index++] = s, this.buffer[this.index++] = t, this.buffer[this.index++] = i;
}
function Gr() {
if (this.program && h.a.raw.virusesRange.value) {
var e = this.render.ctx;
this.updFramebufferTexture(), e.bindFramebuffer(e.FRAMEBUFFER, this.framebuffer), 
e.viewport(0, 0, e.drawingBufferWidth, e.drawingBufferHeight), e.clearColor(0, 0, 0, 0), 
e.enable(e.BLEND), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT), e.useProgram(this.program), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get("virusesrange_buffer")), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.drawArrays(e.TRIANGLES, 0, this.index / 6), 
e.bindFramebuffer(e.FRAMEBUFFER, null), e.useProgram(this.tinterProg), e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA), 
e.uniform4fv(this.render.getUniform(this.tinterProg, "u_tint"), [ h.b.raw.virusRangeColor.microcolor.vector[0], h.b.raw.virusRangeColor.microcolor.vector[1], h.b.raw.virusRangeColor.microcolor.vector[2], .1 ]), 
e.bindTexture(e.TEXTURE_2D, this.framebufferTexture), e.bindVertexArray(this.tinterVAO), 
e.drawArrays(e.TRIANGLES, 0, 6);
}
}
const Hr = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.render = r, this.buffer = new Float32Array(new ArrayBuffer(9437184)), 
this.index = 0, this.lastDrawingBufferWidth = new Float32Array(2), this.vert = "", 
this.frag = "", this.vert2 = "", this.frag2 = "", this.render = r, this.initShader();
}, [ {
key: "stage",
get: Dr
}, {
key: "initShader",
value: Ir
}, {
key: "init",
value: Or
}, {
key: "initTintShader",
value: Mr
}, {
key: "initFramebuffer",
value: Lr
}, {
key: "updFramebufferTexture",
value: Nr
}, {
key: "generateVAO",
value: Vr
}, {
key: "clear",
value: Yr
}, {
key: "generateTestBuffer",
value: jr
}, {
key: "generateBuffer",
value: Xr
}, {
key: "writeArcBuffer",
value: Wr
}, {
key: "draw",
value: Gr
} ]);
}();
function Kr(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return $r(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? $r(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, a = !0, o = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return a = e.done, e;
},
e: function(e) {
o = !0, s = e;
},
f: function() {
try {
a || null == t.return || t.return();
} finally {
if (o) throw s;
}
}
};
}
function $r(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
function qr() {
return this.render.stage;
}
function Jr() {
this.vert = "#version 300 es\nprecision highp float;\n\nconst float c_precision = 128.0;\nconst float c_precisionp1 = c_precision + 1.0;\n// vec4 float2color(float value, float alpha) {\n// \tvec4 color;\n// \tcolor.r = mod(value, c_precisionp1) / c_precision;\n// \tcolor.b = mod(floor(value / c_precisionp1), c_precisionp1) / c_precision;\n// \tcolor.g = floor(value / (c_precisionp1 * c_precisionp1)) / c_precision;\n//     color.a = alpha;\n// \treturn color;\n// }\nuniform mat4 u_proj;\nuniform vec2 u_uvs[6];\nuniform float flip;\nuniform float u_scale;\n\nlayout(location=0) in vec2 pos;\nlayout(location=1) in float b_cellsize;\nlayout(location=2) in vec4 b_color;\nlayout(location=3) in float b_tex_id;\n\nout vec2 uv;\nout vec4 fill;\nout float v_cellsize;\nout float v_linewidth;\nout vec2 center_uv;\nvoid main() {\n    v_cellsize = b_cellsize;\n    v_linewidth = 12.0 + 1.0 / u_scale;\n    float line_width = (1.0 - ((b_cellsize - v_linewidth) / b_cellsize ));\n    float u_Thickness = line_width +  (1.0 - (b_cellsize - 3.5/ u_scale) / b_cellsize);\n    float u_Radius =  u_Thickness; \n    // float u_Radius =  1.0 / (b_cellsize );\n    vec2 uv = u_uvs[gl_VertexID % 6];\n    vec2 kuda = vec2((uv.x - 0.5) * 2.0, (uv.y - 0.5) *  2.0);\n    vec2 kuda_flip = vec2(kuda.x, -kuda.y);\n    float overlap_cell_scale = 0.0 + u_Radius;\n    // gl_Position = u_proj * vec4(pos , 0.0f, 1.0f);\n    gl_Position = u_proj * vec4(pos + (b_cellsize * overlap_cell_scale / kuda_flip) , 0.0f, 1.0f);\n\n    center_uv = uv + (kuda * 0.5 * overlap_cell_scale);\n\n    // uv = u_uvs[gl_VertexID % 6];\n    fill = b_color;\n}\n", 
this.frag = "#version 300 es\nprecision highp float;\n\nfloat AntiAliasedCircle(vec2 uv, vec2 pos, float r, float blur) {\n    float d = length(uv-pos);\n    return smoothstep(r + blur, r - blur, d);\n}\n\nuniform sampler2D u_texture;\nuniform float u_scale;\n\nin float v_cellsize;\nin float v_linewidth;\nin vec2 center_uv;\nin float alpha;\nin vec4 fill;\nout vec4 color;\n\nvoid main() {\n    float lineWidth = v_linewidth;\n    float u_Thickness =  1.0 - ((v_cellsize - lineWidth / 4.5) / v_cellsize); // <------------\n    float u_Radius =  0.5 + u_Thickness;\n    float l = length(center_uv - 0.5);\n\n    float v_smoothering = 1.0 / u_scale / v_cellsize / 4.0;\n    float radar = smoothstep(0.4 - u_Thickness, .6 + u_Thickness , l) * 2.0 * AntiAliasedCircle(center_uv,  vec2(.5, .5), 0.5, v_smoothering);\n    float a = clamp(radar * fill.a, 0.0, 1.0);\n    color = vec4(fill.rgb, a);\n}\n", 
this.init();
}
function Zr() {
var e = this.render.ctx;
this.program = this.render.makeProgram(this.render.ctx, this.vert, this.frag), this.render.loadUniform(this.program, "u_scale"), 
this.render.loadUniform(this.program, "u_proj"), this.render.loadUniform(this.program, "u_uvs"), 
this.render.loadUniform(this.program, "u_texture");
var r = new Float32Array([ 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0 ]);
e.useProgram(this.program), e.uniform2fv(this.render.getUniform(this.program, "u_uvs"), r), 
e.uniform1f(this.render.getUniform(this.program, "u_scale"), 2), this.generateVAO();
}
function Qr() {
var e = this.render.ctx;
e.bindVertexArray(this.VAO = e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, this.render.allocBuffer(this.buffer_name)), 
e.bufferData(e.ARRAY_BUFFER, this.buffer, e.DYNAMIC_DRAW);
for (var r = [ [ 2, e.FLOAT, !1, 4 ], [ 1, e.FLOAT, !1, 4 ], [ 4, e.UNSIGNED_BYTE, !0, 1 ], [ 1, e.FLOAT, !1, 4 ] ], t = 0, i = 0, n = r; i < n.length; i++) {
var s = n[i];
s[4] = t, t += s[0] * s[3];
}
for (var a = 0; r.length > a; a++) {
var o = r[a];
e.vertexAttribPointer(a, o[0], o[1], o[2], t, o[4]), e.enableVertexAttribArray(a);
}
}
function et() {
this.index = 0, this.buffer.fill(0);
}
function rt() {
this.index = 0, this.object_index = 0;
var e, r = Kr(this.render.stage.waves);
try {
for (r.s(); !(e = r.n()).done; ) {
var t = e.value;
this.writeCellBuffer(t), this.object_index++;
}
} catch (e) {
r.e(e);
} finally {
r.f();
}
}
function tt(e) {
var r = e.x, t = e.y, i = e.animSize, n = Te.a.multiplyAlpha(e.colorInt, e.alpha), s = r - i, a = r + i, o = t - i, u = t + i;
this.buffer[this.index++] = s, this.buffer[this.index++] = o, this.buffer[this.index++] = i, 
this.bufferU32[this.index++] = n, this.buffer[this.index++] = 0, this.buffer[this.index++] = a, 
this.buffer[this.index++] = o, this.buffer[this.index++] = i, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = 0, this.buffer[this.index++] = s, this.buffer[this.index++] = u, 
this.buffer[this.index++] = i, this.bufferU32[this.index++] = n, this.buffer[this.index++] = 0, 
this.buffer[this.index++] = a, this.buffer[this.index++] = o, this.buffer[this.index++] = i, 
this.bufferU32[this.index++] = n, this.buffer[this.index++] = 0, this.buffer[this.index++] = s, 
this.buffer[this.index++] = u, this.buffer[this.index++] = i, this.bufferU32[this.index++] = n, 
this.buffer[this.index++] = 0, this.buffer[this.index++] = a, this.buffer[this.index++] = u, 
this.buffer[this.index++] = i, this.bufferU32[this.index++] = n, this.buffer[this.index++] = 0;
}
function it() {
if (this.program) {
var e = this.render.ctx;
e.useProgram(this.program), e.uniform1f(this.render.getUniform(this.program, "u_scale"), this.stage.scale), 
e.uniformMatrix4fv(this.render.getUniform(this.program, "u_proj"), !1, this.render.proj), 
e.bindVertexArray(this.VAO), e.bindBuffer(e.ARRAY_BUFFER, this.render.buffers.get(this.buffer_name)), 
e.bufferSubData(e.ARRAY_BUFFER, 0, this.buffer.subarray(0, this.index)), e.blendFunc(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA), 
e.drawArrays(e.TRIANGLES, 0, this.index / 5);
}
}
const nt = function() {
return (0, s.a)(function e(r) {
(0, n.a)(this, e), this.buffer_name = "wave_buffer", this.buffer = new Float32Array(new ArrayBuffer(15728640)), 
this.bufferU32 = new Uint32Array(this.buffer.buffer), this.index = 0, this.object_index = 0, 
this.vert = "", this.frag = "", this.render = r, this.initShader();
}, [ {
key: "stage",
get: qr
}, {
key: "initShader",
value: Jr
}, {
key: "init",
value: Zr
}, {
key: "generateVAO",
value: Qr
}, {
key: "clear",
value: et
}, {
key: "generateBuffer",
value: rt
}, {
key: "writeCellBuffer",
value: tt
}, {
key: "draw",
value: it
} ]);
}();
function st(e, r) {
var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
if (!t) {
if (Array.isArray(e) || (t = function(e, r) {
if (e) {
if ("string" == typeof e) return at(e, r);
var t = {}.toString.call(e).slice(8, -1);
return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? at(e, r) : void 0;
}
}(e)) || r && e && "number" == typeof e.length) {
t && (e = t);
var i = 0, n = function() {};
return {
s: n,
n: function() {
return i >= e.length ? {
done: !0
} : {
done: !1,
value: e[i++]
};
},
e: function(e) {
throw e;
},
f: n
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var s, a = !0, o = !1;
return {
s: function() {
t = t.call(e);
},
n: function() {
var e = t.next();
return a = e.done, e;
},
e: function(e) {
o = !0, s = e;
},
f: function() {
try {
a || null == t.return || t.return();
} finally {
if (o) throw s;
}
}
};
}
function at(e, r) {
(null == r || r > e.length) && (r = e.length);
for (var t = 0, i = Array(r); t < r; t++) i[t] = e[t];
return i;
}
function ot(e, r, t) {
return r = (0, o.a)(r), (0, a.a)(e, ut() ? Reflect.construct(r, t || [], (0, o.a)(e).constructor) : r.apply(e, t));
}
function ut() {
try {
var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
} catch (e) {}
return (ut = function() {
return !!e;
})();
}
function ft() {
var e = this;
if (1 != this.initialized) {
this.initialized = !0, this.setCanvas();
var r = null;
this.listenTo(this.stage, "resize", function() {
r && l.b.removeListener(l.a.UPDATE, r), l.b.once(l.a.UPDATE, r = i);
})(), this.listenTo(h.a, "antialiasing", function() {
e.setCanvasAntialiasing(Number(h.a.raw.antialiasing.value));
}), this.listenTo(this.stage, "render", function(r) {
return e.render();
});
var t = this.ctx;
t.enable(t.BLEND), this.shadows = new zr(this), this.virusesRange = new Hr(this), 
this.waves = new nt(this), this.rings = new Tr(this), this.debug = new ze(this), 
this.grid = new Ye(this), this.background = new U(this), this.cursorlines = new we(this), 
this.pellets = new cr(this), this.masses = new rr(this), this.cells = new de(this), 
this.generateCircleTextures();
}
function i() {
e.resizeCanvas(e.stage.canvasWidth, e.stage.canvasHeight, e.stage.canvasStyleWidth, e.stage.canvasStyleHeight), 
e.setCanvasAntialiasing(Number(h.a.raw.antialiasing.value)), e.emit("resize");
}
}
function ht() {}
function lt(e) {
return e.preventDefault();
}
function ct() {
this.canvas = document.createElement("canvas"), this.canvas.addEventListener("contextmenu", lt), 
this.ctx = this.canvas.getContext("webgl2", {
alpha: !1,
depth: !1,
premultipliedAlpha: !0,
powerPreference: "high-performance",
preserveDrawingBuffer: !0,
precision: "lowp"
}), this.canvas.classList.add("canvas"), document.querySelector("#app_canvas").appendChild(this.canvas);
}
function dt() {
var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
this.canvas.style.imageRendering = e ? "" : "pixelated";
}
function vt() {
var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
if (void 0 !== (e = Number(e))) switch (e) {
case 0:
case 4:
this.setCanvasSmoothing(!1);
break;

case 1:
case 2:
case 3:
this.setCanvasSmoothing(!0);
}
}
function _t(e, r, t, i) {
this.canvas.width = e, this.canvas.height = r, this.canvas.style.width = t + "px", 
this.canvas.style.height = i + "px";
}
function mt(e) {
var r = this.ctx;
if (this.buffers.has(e)) throw new Error('Already allocated buffer "'.concat(e, '"'));
var t = r.createBuffer();
if (!t) throw new Error('Failed to create buffer object "'.concat(e, '"'));
return this.buffers.set(e, t), t;
}
function gt(e, r) {
return this.uniforms.get(e).get(r);
}
function bt(e, r) {
var t = this.ctx;
this.uniforms.has(e) || this.uniforms.set(e, new Map), this.uniforms.get(e).set(r, t.getUniformLocation(e, r));
}
function xt() {
var e = this.ctx;
this.circleTextures.length && (this.circleTextures.forEach(function(r) {
return e.deleteTexture(r);
}), this.circleTextures = []);
var r, t = this.CIRCLE_RADIUS, n = new OffscreenCanvas(t << 1, t << 1), s = n.getContext("2d"), a = st(Bt);
try {
for (a.s(); !(r = a.n()).done; ) {
var o = (0, i.a)(r.value, 3), u = o[0], f = o[1], h = o[2], l = e.createTexture();
e.bindTexture(e.TEXTURE_2D, l), this.circleTextures.push(l), s.fillStyle = "rgb(".concat(u, ", ").concat(f, ", ").concat(h, ")"), 
s.clearRect(0, 0, n.width, n.height), s.arc(t, t, t, 0, 2 * Math.PI, !1), s.fill(), 
e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, n), e.generateMipmap(e.TEXTURE_2D), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR);
}
} catch (e) {
a.e(e);
} finally {
a.f();
}
}
function pt() {
var e = this.ctx;
e.bindTexture(e.TEXTURE_2D, this.WHITE = e.createTexture());
var r = new OffscreenCanvas(100, 100), t = r.getContext("2d");
t.fillStyle = "#FFFFFF", t.fillRect(0, 0, 100, 100), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, r), 
e.generateMipmap(e.TEXTURE_2D), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), 
e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR);
}
function yt() {
var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : v(), r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, i = m();
!function(e, r) {
var t = r[0], i = r[1], n = r[2], s = r[3], a = r[4], o = r[5], u = r[6], f = r[7], h = r[8], l = r[9], c = r[10], d = r[11], v = r[12], _ = r[13], m = r[14], g = r[15], b = t * o - i * a, x = t * u - n * a, p = t * f - s * a, y = i * u - n * o, A = i * f - s * o, w = n * f - s * u, T = h * _ - l * v, R = h * m - c * v, k = h * g - d * v, U = l * m - c * _, E = l * g - d * _, S = c * g - d * m, B = b * S - x * E + p * U + y * k - A * R + w * T;
B && (B = 1 / B, e[0] = (o * S - u * E + f * U) * B, e[1] = (n * E - i * S - s * U) * B, 
e[2] = (_ * w - m * A + g * y) * B, e[3] = (c * A - l * w - d * y) * B, e[4] = (u * k - a * S - f * R) * B, 
e[5] = (t * S - n * k + s * R) * B, e[6] = (m * p - v * w - g * x) * B, e[7] = (h * w - c * p + d * x) * B, 
e[8] = (a * E - o * k + f * T) * B, e[9] = (i * k - t * E - s * T) * B, e[10] = (v * A - _ * p + g * b) * B, 
e[11] = (l * p - h * A - d * b) * B, e[12] = (o * R - a * U - u * T) * B, e[13] = (t * U - i * R + n * T) * B, 
e[14] = (_ * x - v * y - m * b) * B, e[15] = (h * y - l * x + c * b) * B);
}(i, this.proj), function(e, r, t) {
var i = r[0], n = r[1], s = r[2], a = t[3] * i + t[7] * n + t[11] * s + t[15];
a = a || 1, e[0] = (t[0] * i + t[4] * n + t[8] * s + t[12]) / a, e[1] = (t[1] * i + t[5] * n + t[9] * s + t[13]) / a, 
e[2] = (t[2] * i + t[6] * n + t[10] * s + t[14]) / a;
}(e, [ r, -t, 0 ], i);
}
function At() {
h.a.raw.showFood.value && this.pellets.generateBuffer(), this.shadows.generateBuffer(), 
this.virusesRange.generateBuffer(), this.cursorlines.generateBuffer(), this.rings.generateBuffer(), 
this.cells.generateBuffer(), this.waves.generateBuffer();
var e = this.stage.camera.x, r = this.stage.camera.y, t = .5 * this.stage.canvasWidth * (1 / this.stage.scale), i = .5 * this.stage.canvasHeight * (1 / this.stage.scale), n = this.viewbox;
g(this.proj, n.l = e - t, n.r = e + t, n.t = r - -i, n.b = r + -i, 0, 1);
var s = this.ctx;
s.viewport(0, 0, s.drawingBufferWidth, s.drawingBufferHeight), this.clearScreen(), 
this.grid.draw(), this.background.draw(), this.virusesRange.draw(), h.a.raw.showFood.value && this.pellets.draw(), 
this.rings.draw(), this.shadows.draw(), this.debug.draw(), this.cursorlines.draw(), 
this.cells.draw(), this.waves.draw();
}
function wt() {
this.ctx.getExtension("WEBGL_lose_context").loseContext();
}
function Tt() {
var e = this.ctx;
e.clearColor(h.b.raw.bgColor.microcolor.vector[0], h.b.raw.bgColor.microcolor.vector[1], h.b.raw.bgColor.microcolor.vector[2], 0), 
e.clear(e.COLOR_BUFFER_BIT);
}
function Rt() {}
function kt(e) {
return ~~((200 - e) / 14);
}
function Ut(e) {
if ((e = ~~e) < 1e3) return e;
var r = (0 | e / 100) / 10;
return "".concat(r % 1 == 0 ? r + ".0" : r, "k");
}
var Et = function(e) {
function r(e, t) {
var i;
return (0, n.a)(this, r), (i = ot(this, r, [ e, t ])).makeProgram = St, i.initialized = !1, 
i.canvas = null, i.ctx = null, i.fbo = new Map, i.buffers = new Map, i.uniforms = new Map, 
i.canvases = [], i.circleTextures = [], i.CIRCLE_RADIUS = 100, i.viewbox = {
t: 0,
b: 0,
l: 0,
r: 0
}, i.cursor = {
position: v()
}, i.target = {
position: v(),
scale: 10
}, i.camera = {
position: v(),
scale: 10,
tp: !1
}, i.proj = m(), i.init(), i;
}
return (0, f.a)(r, e), (0, s.a)(r, [ {
key: "init",
value: ft
}, {
key: "destroy",
value: function() {
var e, t, i, n, s;
(e = r, t = "destroy", i = this, n = 3, s = (0, u.a)((0, o.a)(1 & n ? e.prototype : e), t, i), 
2 & n && "function" == typeof s ? function(e) {
return s.apply(i, e);
} : s)([]), this.initialized = !1, this.unlisten(), this.canvas.parentElement.removeChild(this.canvas);
}
}, {
key: "contextLost",
value: ht
}, {
key: "setCanvas",
value: ct
}, {
key: "setCanvasSmoothing",
value: dt
}, {
key: "setCanvasAntialiasing",
value: vt
}, {
key: "resizeCanvas",
value: _t
}, {
key: "allocBuffer",
value: mt
}, {
key: "getUniform",
value: gt
}, {
key: "loadUniform",
value: bt
}, {
key: "generateCircleTextures",
value: xt
}, {
key: "generateWhiteTexture",
value: pt
}, {
key: "screenToWorld",
value: yt
}, {
key: "render",
value: At
}, {
key: "simulatelostcontext",
value: wt
}, {
key: "clearScreen",
value: Tt
}, {
key: "updateTextures",
value: Rt
}, {
key: "calcVirusShots",
value: kt
}, {
key: "shortMassFormat",
value: Ut
} ]);
}(c.a), St = function(e, r, t) {
var i = e.createShader(e.VERTEX_SHADER), n = e.createShader(e.FRAGMENT_SHADER);
e.shaderSource(i, r), e.shaderSource(n, t), e.compileShader(i), e.compileShader(n);
var s = e.createProgram();
if (e.attachShader(s, i), e.attachShader(s, n), e.linkProgram(s), !e.getProgramParameter(s, e.LINK_STATUS)) throw console.error("vs info-log: ".concat(e.getShaderInfoLog(i), "\n") + "info-log: ".concat(e.getShaderInfoLog(n))), 
new Error("prog link failed: ".concat(e.getProgramInfoLog(s)));
return s;
}, Bt = [ [ 255, 255, 255 ], [ 0, 246, 39 ], [ 255, 68, 67 ], [ 0, 240, 234 ], [ 255, 0, 98 ], [ 0, 169, 255 ], [ 255, 226, 0 ], [ 148, 0, 255 ], [ 196, 4, 78 ], [ 192, 255, 58 ], [ 255, 106, 228 ], [ 255, 142, 0 ] ];
const Ft = Et;
}
} ]);