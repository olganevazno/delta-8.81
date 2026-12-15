/*! For license information please see 216.27ac8cb601a692727808.js.LICENSE.txt */
(() => {
var t = {
25335(t, e) {
var r, s, n = (r = new Date, s = 4, {
setLogLevel: function(t) {
s = t == this.debug ? 1 : t == this.info ? 2 : t == this.warn ? 3 : (this.error, 
4);
},
debug: function(t, e) {
void 0 === console.debug && (console.debug = console.log), 1 >= s && console.debug("[" + n.getDurationString(new Date - r, 1e3) + "]", "[" + t + "]", e);
},
log: function(t, e) {
this.debug(t.msg);
},
info: function(t, e) {
2 >= s && console.info("[" + n.getDurationString(new Date - r, 1e3) + "]", "[" + t + "]", e);
},
warn: function(t, e) {
3 >= s && console.warn("[" + n.getDurationString(new Date - r, 1e3) + "]", "[" + t + "]", e);
},
error: function(t, e) {
4 >= s && console.error("[" + n.getDurationString(new Date - r, 1e3) + "]", "[" + t + "]", e);
}
});
n.getDurationString = function(t, e) {
var i;
function r(t, e) {
for (var i = ("" + t).split("."); i[0].length < e; ) i[0] = "0" + i[0];
return i.join(".");
}
t < 0 ? (i = !0, t = -t) : i = !1;
var s = t / (e || 1), n = Math.floor(s / 3600);
s -= 3600 * n;
var a = Math.floor(s / 60), o = 1e3 * (s -= 60 * a);
return o -= 1e3 * (s = Math.floor(s)), o = Math.floor(o), (i ? "-" : "") + n + ":" + r(a, 2) + ":" + r(s, 2) + "." + r(o, 3);
}, n.printRanges = function(t) {
var e = t.length;
if (e > 0) {
for (var i = "", r = 0; r < e; r++) r > 0 && (i += ","), i += "[" + n.getDurationString(t.start(r)) + "," + n.getDurationString(t.end(r)) + "]";
return i;
}
return "(empty)";
}, e.Log = n;
var a = function(t) {
if (!(t instanceof ArrayBuffer)) throw "Needs an array buffer";
this.buffer = t, this.dataview = new DataView(t), this.position = 0;
};
a.prototype.getPosition = function() {
return this.position;
}, a.prototype.getEndPosition = function() {
return this.buffer.byteLength;
}, a.prototype.getLength = function() {
return this.buffer.byteLength;
}, a.prototype.seek = function(t) {
var e = Math.max(0, Math.min(this.buffer.byteLength, t));
return this.position = isNaN(e) || !isFinite(e) ? 0 : e, !0;
}, a.prototype.isEos = function() {
return this.getPosition() >= this.getEndPosition();
}, a.prototype.readAnyInt = function(t, e) {
var i = 0;
if (this.position + t <= this.buffer.byteLength) {
switch (t) {
case 1:
i = e ? this.dataview.getInt8(this.position) : this.dataview.getUint8(this.position);
break;

case 2:
i = e ? this.dataview.getInt16(this.position) : this.dataview.getUint16(this.position);
break;

case 3:
if (e) throw "No method for reading signed 24 bits values";
i = this.dataview.getUint8(this.position) << 16, i |= this.dataview.getUint8(this.position + 1) << 8, 
i |= this.dataview.getUint8(this.position + 2);
break;

case 4:
i = e ? this.dataview.getInt32(this.position) : this.dataview.getUint32(this.position);
break;

case 8:
if (e) throw "No method for reading signed 64 bits values";
i = this.dataview.getUint32(this.position) << 32, i |= this.dataview.getUint32(this.position + 4);
break;

default:
throw "readInt method not implemented for size: " + t;
}
return this.position += t, i;
}
throw "Not enough bytes in buffer";
}, a.prototype.readUint8 = function() {
return this.readAnyInt(1, !1);
}, a.prototype.readUint16 = function() {
return this.readAnyInt(2, !1);
}, a.prototype.readUint24 = function() {
return this.readAnyInt(3, !1);
}, a.prototype.readUint32 = function() {
return this.readAnyInt(4, !1);
}, a.prototype.readUint64 = function() {
return this.readAnyInt(8, !1);
}, a.prototype.readString = function(t) {
if (this.position + t <= this.buffer.byteLength) {
for (var e = "", i = 0; i < t; i++) e += String.fromCharCode(this.readUint8());
return e;
}
throw "Not enough bytes in buffer";
}, a.prototype.readCString = function() {
for (var t = []; ;) {
var e = this.readUint8();
if (0 === e) break;
t.push(e);
}
return String.fromCharCode.apply(null, t);
}, a.prototype.readInt8 = function() {
return this.readAnyInt(1, !0);
}, a.prototype.readInt16 = function() {
return this.readAnyInt(2, !0);
}, a.prototype.readInt32 = function() {
return this.readAnyInt(4, !0);
}, a.prototype.readInt64 = function() {
return this.readAnyInt(8, !1);
}, a.prototype.readUint8Array = function(t) {
for (var e = new Uint8Array(t), i = 0; i < t; i++) e[i] = this.readUint8();
return e;
}, a.prototype.readInt16Array = function(t) {
for (var e = new Int16Array(t), i = 0; i < t; i++) e[i] = this.readInt16();
return e;
}, a.prototype.readUint16Array = function(t) {
for (var e = new Int16Array(t), i = 0; i < t; i++) e[i] = this.readUint16();
return e;
}, a.prototype.readUint32Array = function(t) {
for (var e = new Uint32Array(t), i = 0; i < t; i++) e[i] = this.readUint32();
return e;
}, a.prototype.readInt32Array = function(t) {
for (var e = new Int32Array(t), i = 0; i < t; i++) e[i] = this.readInt32();
return e;
}, e.MP4BoxStream = a;
var o = function(t, e, i) {
this._byteOffset = e || 0, t instanceof ArrayBuffer ? this.buffer = t : "object" == typeof t ? (this.dataView = t, 
e && (this._byteOffset += e)) : this.buffer = new ArrayBuffer(t || 0), this.position = 0, 
this.endianness = i ?? o.LITTLE_ENDIAN;
};
o.prototype = {}, o.prototype.getPosition = function() {
return this.position;
}, o.prototype._realloc = function(t) {
if (this._dynamicSize) {
var e = this._byteOffset + this.position + t, i = this._buffer.byteLength;
if (e <= i) e > this._byteLength && (this._byteLength = e); else {
for (i < 1 && (i = 1); e > i; ) i *= 2;
var r = new ArrayBuffer(i), s = new Uint8Array(this._buffer);
new Uint8Array(r, 0, s.length).set(s), this.buffer = r, this._byteLength = e;
}
}
}, o.prototype._trimAlloc = function() {
if (this._byteLength != this._buffer.byteLength) {
var t = new ArrayBuffer(this._byteLength), e = new Uint8Array(t), i = new Uint8Array(this._buffer, 0, e.length);
e.set(i), this.buffer = t;
}
}, o.BIG_ENDIAN = !1, o.LITTLE_ENDIAN = !0, o.prototype._byteLength = 0, Object.defineProperty(o.prototype, "byteLength", {
get: function() {
return this._byteLength - this._byteOffset;
}
}), Object.defineProperty(o.prototype, "buffer", {
get: function() {
return this._trimAlloc(), this._buffer;
},
set: function(t) {
this._buffer = t, this._dataView = new DataView(this._buffer, this._byteOffset), 
this._byteLength = this._buffer.byteLength;
}
}), Object.defineProperty(o.prototype, "byteOffset", {
get: function() {
return this._byteOffset;
},
set: function(t) {
this._byteOffset = t, this._dataView = new DataView(this._buffer, this._byteOffset), 
this._byteLength = this._buffer.byteLength;
}
}), Object.defineProperty(o.prototype, "dataView", {
get: function() {
return this._dataView;
},
set: function(t) {
this._byteOffset = t.byteOffset, this._buffer = t.buffer, this._dataView = new DataView(this._buffer, this._byteOffset), 
this._byteLength = this._byteOffset + t.byteLength;
}
}), o.prototype.seek = function(t) {
var e = Math.max(0, Math.min(this.byteLength, t));
this.position = isNaN(e) || !isFinite(e) ? 0 : e;
}, o.prototype.isEof = function() {
return this.position >= this._byteLength;
}, o.prototype.mapUint8Array = function(t) {
this._realloc(1 * t);
var e = new Uint8Array(this._buffer, this.byteOffset + this.position, t);
return this.position += 1 * t, e;
}, o.prototype.readInt32Array = function(t, e) {
t = t ?? this.byteLength - this.position / 4;
var i = new Int32Array(t);
return o.memcpy(i.buffer, 0, this.buffer, this.byteOffset + this.position, t * i.BYTES_PER_ELEMENT), 
o.arrayToNative(i, e ?? this.endianness), this.position += i.byteLength, i;
}, o.prototype.readInt16Array = function(t, e) {
t = t ?? this.byteLength - this.position / 2;
var i = new Int16Array(t);
return o.memcpy(i.buffer, 0, this.buffer, this.byteOffset + this.position, t * i.BYTES_PER_ELEMENT), 
o.arrayToNative(i, e ?? this.endianness), this.position += i.byteLength, i;
}, o.prototype.readInt8Array = function(t) {
t = t ?? this.byteLength - this.position;
var e = new Int8Array(t);
return o.memcpy(e.buffer, 0, this.buffer, this.byteOffset + this.position, t * e.BYTES_PER_ELEMENT), 
this.position += e.byteLength, e;
}, o.prototype.readUint32Array = function(t, e) {
t = t ?? this.byteLength - this.position / 4;
var i = new Uint32Array(t);
return o.memcpy(i.buffer, 0, this.buffer, this.byteOffset + this.position, t * i.BYTES_PER_ELEMENT), 
o.arrayToNative(i, e ?? this.endianness), this.position += i.byteLength, i;
}, o.prototype.readUint16Array = function(t, e) {
t = t ?? this.byteLength - this.position / 2;
var i = new Uint16Array(t);
return o.memcpy(i.buffer, 0, this.buffer, this.byteOffset + this.position, t * i.BYTES_PER_ELEMENT), 
o.arrayToNative(i, e ?? this.endianness), this.position += i.byteLength, i;
}, o.prototype.readUint8Array = function(t) {
t = t ?? this.byteLength - this.position;
var e = new Uint8Array(t);
return o.memcpy(e.buffer, 0, this.buffer, this.byteOffset + this.position, t * e.BYTES_PER_ELEMENT), 
this.position += e.byteLength, e;
}, o.prototype.readFloat64Array = function(t, e) {
t = t ?? this.byteLength - this.position / 8;
var i = new Float64Array(t);
return o.memcpy(i.buffer, 0, this.buffer, this.byteOffset + this.position, t * i.BYTES_PER_ELEMENT), 
o.arrayToNative(i, e ?? this.endianness), this.position += i.byteLength, i;
}, o.prototype.readFloat32Array = function(t, e) {
t = t ?? this.byteLength - this.position / 4;
var i = new Float32Array(t);
return o.memcpy(i.buffer, 0, this.buffer, this.byteOffset + this.position, t * i.BYTES_PER_ELEMENT), 
o.arrayToNative(i, e ?? this.endianness), this.position += i.byteLength, i;
}, o.prototype.readInt32 = function(t) {
var e = this._dataView.getInt32(this.position, t ?? this.endianness);
return this.position += 4, e;
}, o.prototype.readInt16 = function(t) {
var e = this._dataView.getInt16(this.position, t ?? this.endianness);
return this.position += 2, e;
}, o.prototype.readInt8 = function() {
var t = this._dataView.getInt8(this.position);
return this.position += 1, t;
}, o.prototype.readUint32 = function(t) {
var e = this._dataView.getUint32(this.position, t ?? this.endianness);
return this.position += 4, e;
}, o.prototype.readUint16 = function(t) {
var e = this._dataView.getUint16(this.position, t ?? this.endianness);
return this.position += 2, e;
}, o.prototype.readUint8 = function() {
var t = this._dataView.getUint8(this.position);
return this.position += 1, t;
}, o.prototype.readFloat32 = function(t) {
var e = this._dataView.getFloat32(this.position, t ?? this.endianness);
return this.position += 4, e;
}, o.prototype.readFloat64 = function(t) {
var e = this._dataView.getFloat64(this.position, t ?? this.endianness);
return this.position += 8, e;
}, o.endianness = new Int8Array(new Int16Array([ 1 ]).buffer)[0] > 0, o.memcpy = function(t, e, i, r, s) {
var n = new Uint8Array(t, e, s), a = new Uint8Array(i, r, s);
n.set(a);
}, o.arrayToNative = function(t, e) {
return e == this.endianness ? t : this.flipArrayEndianness(t);
}, o.nativeToEndian = function(t, e) {
return this.endianness == e ? t : this.flipArrayEndianness(t);
}, o.flipArrayEndianness = function(t) {
for (var e = new Uint8Array(t.buffer, t.byteOffset, t.byteLength), i = 0; i < t.byteLength; i += t.BYTES_PER_ELEMENT) for (var r = i + t.BYTES_PER_ELEMENT - 1, s = i; r > s; r--, 
s++) {
var n = e[s];
e[s] = e[r], e[r] = n;
}
return t;
}, o.prototype.failurePosition = 0, String.fromCharCodeUint8 = function(t) {
for (var e = [], i = 0; i < t.length; i++) e[i] = t[i];
return String.fromCharCode.apply(null, e);
}, o.prototype.readString = function(t, e) {
return null == e || "ASCII" == e ? String.fromCharCodeUint8.apply(null, [ this.mapUint8Array(t ?? this.byteLength - this.position) ]) : new TextDecoder(e).decode(this.mapUint8Array(t));
}, o.prototype.readCString = function(t) {
var e = this.byteLength - this.position, i = new Uint8Array(this._buffer, this._byteOffset + this.position), r = e;
null != t && (r = Math.min(t, e));
for (var s = 0; s < r && 0 !== i[s]; s++) ;
var n = String.fromCharCodeUint8.apply(null, [ this.mapUint8Array(s) ]);
return null != t ? this.position += r - s : s != e && (this.position += 1), n;
};
var h = Math.pow(2, 32);
o.prototype.readInt64 = function() {
return this.readInt32() * h + this.readUint32();
}, o.prototype.readUint64 = function() {
return this.readUint32() * h + this.readUint32();
}, o.prototype.readInt64 = function() {
return this.readUint32() * h + this.readUint32();
}, o.prototype.readUint24 = function() {
return (this.readUint8() << 16) + (this.readUint8() << 8) + this.readUint8();
}, e.DataStream = o, o.prototype.save = function(t) {
var e = new Blob([ this.buffer ]);
if (!window.URL || !URL.createObjectURL) throw "DataStream.save: Can't create object URL.";
var i = window.URL.createObjectURL(e), r = document.createElement("a");
document.body.appendChild(r), r.setAttribute("href", i), r.setAttribute("download", t), 
r.setAttribute("target", "_self"), r.click(), window.URL.revokeObjectURL(i);
}, o.prototype._dynamicSize = !0, Object.defineProperty(o.prototype, "dynamicSize", {
get: function() {
return this._dynamicSize;
},
set: function(t) {
t || this._trimAlloc(), this._dynamicSize = t;
}
}), o.prototype.shift = function(t) {
var e = new ArrayBuffer(this._byteLength - t), i = new Uint8Array(e), r = new Uint8Array(this._buffer, t, i.length);
i.set(r), this.buffer = e, this.position -= t;
}, o.prototype.writeInt32Array = function(t, e) {
if (this._realloc(4 * t.length), t instanceof Int32Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapInt32Array(t.length, e); else for (var i = 0; i < t.length; i++) this.writeInt32(t[i], e);
}, o.prototype.writeInt16Array = function(t, e) {
if (this._realloc(2 * t.length), t instanceof Int16Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapInt16Array(t.length, e); else for (var i = 0; i < t.length; i++) this.writeInt16(t[i], e);
}, o.prototype.writeInt8Array = function(t) {
if (this._realloc(1 * t.length), t instanceof Int8Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapInt8Array(t.length); else for (var e = 0; e < t.length; e++) this.writeInt8(t[e]);
}, o.prototype.writeUint32Array = function(t, e) {
if (this._realloc(4 * t.length), t instanceof Uint32Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapUint32Array(t.length, e); else for (var i = 0; i < t.length; i++) this.writeUint32(t[i], e);
}, o.prototype.writeUint16Array = function(t, e) {
if (this._realloc(2 * t.length), t instanceof Uint16Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapUint16Array(t.length, e); else for (var i = 0; i < t.length; i++) this.writeUint16(t[i], e);
}, o.prototype.writeUint8Array = function(t) {
if (this._realloc(1 * t.length), t instanceof Uint8Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapUint8Array(t.length); else for (var e = 0; e < t.length; e++) this.writeUint8(t[e]);
}, o.prototype.writeFloat64Array = function(t, e) {
if (this._realloc(8 * t.length), t instanceof Float64Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapFloat64Array(t.length, e); else for (var i = 0; i < t.length; i++) this.writeFloat64(t[i], e);
}, o.prototype.writeFloat32Array = function(t, e) {
if (this._realloc(4 * t.length), t instanceof Float32Array && this.byteOffset + this.position % t.BYTES_PER_ELEMENT === 0) o.memcpy(this._buffer, this.byteOffset + this.position, t.buffer, 0, t.byteLength), 
this.mapFloat32Array(t.length, e); else for (var i = 0; i < t.length; i++) this.writeFloat32(t[i], e);
}, o.prototype.writeInt32 = function(t, e) {
this._realloc(4), this._dataView.setInt32(this.position, t, e ?? this.endianness), 
this.position += 4;
}, o.prototype.writeInt16 = function(t, e) {
this._realloc(2), this._dataView.setInt16(this.position, t, e ?? this.endianness), 
this.position += 2;
}, o.prototype.writeInt8 = function(t) {
this._realloc(1), this._dataView.setInt8(this.position, t), this.position += 1;
}, o.prototype.writeUint32 = function(t, e) {
this._realloc(4), this._dataView.setUint32(this.position, t, e ?? this.endianness), 
this.position += 4;
}, o.prototype.writeUint16 = function(t, e) {
this._realloc(2), this._dataView.setUint16(this.position, t, e ?? this.endianness), 
this.position += 2;
}, o.prototype.writeUint8 = function(t) {
this._realloc(1), this._dataView.setUint8(this.position, t), this.position += 1;
}, o.prototype.writeFloat32 = function(t, e) {
this._realloc(4), this._dataView.setFloat32(this.position, t, e ?? this.endianness), 
this.position += 4;
}, o.prototype.writeFloat64 = function(t, e) {
this._realloc(8), this._dataView.setFloat64(this.position, t, e ?? this.endianness), 
this.position += 8;
}, o.prototype.writeUCS2String = function(t, e, i) {
null == i && (i = t.length);
for (var r = 0; r < t.length && r < i; r++) this.writeUint16(t.charCodeAt(r), e);
for (;r < i; r++) this.writeUint16(0);
}, o.prototype.writeString = function(t, e, i) {
var r = 0;
if (null == e || "ASCII" == e) if (null != i) {
var s = Math.min(t.length, i);
for (r = 0; r < s; r++) this.writeUint8(t.charCodeAt(r));
for (;r < i; r++) this.writeUint8(0);
} else for (r = 0; r < t.length; r++) this.writeUint8(t.charCodeAt(r)); else this.writeUint8Array(new TextEncoder(e).encode(t.substring(0, i)));
}, o.prototype.writeCString = function(t, e) {
var i = 0;
if (null != e) {
var r = Math.min(t.length, e);
for (i = 0; i < r; i++) this.writeUint8(t.charCodeAt(i));
for (;i < e; i++) this.writeUint8(0);
} else {
for (i = 0; i < t.length; i++) this.writeUint8(t.charCodeAt(i));
this.writeUint8(0);
}
}, o.prototype.writeStruct = function(t, e) {
for (var i = 0; i < t.length; i += 2) {
var r = t[i + 1];
this.writeType(r, e[t[i]], e);
}
}, o.prototype.writeType = function(t, e, i) {
var r;
if ("function" == typeof t) return t(this, e);
if ("object" == typeof t && !(t instanceof Array)) return t.set(this, e, i);
var s = null, n = "ASCII", a = this.position;
switch ("string" == typeof t && /:/.test(t) && (r = t.split(":"), t = r[0], s = parseInt(r[1])), 
"string" == typeof t && /,/.test(t) && (r = t.split(","), t = r[0], n = parseInt(r[1])), 
t) {
case "uint8":
this.writeUint8(e);
break;

case "int8":
this.writeInt8(e);
break;

case "uint16":
this.writeUint16(e, this.endianness);
break;

case "int16":
this.writeInt16(e, this.endianness);
break;

case "uint32":
this.writeUint32(e, this.endianness);
break;

case "int32":
this.writeInt32(e, this.endianness);
break;

case "float32":
this.writeFloat32(e, this.endianness);
break;

case "float64":
this.writeFloat64(e, this.endianness);
break;

case "uint16be":
this.writeUint16(e, o.BIG_ENDIAN);
break;

case "int16be":
this.writeInt16(e, o.BIG_ENDIAN);
break;

case "uint32be":
this.writeUint32(e, o.BIG_ENDIAN);
break;

case "int32be":
this.writeInt32(e, o.BIG_ENDIAN);
break;

case "float32be":
this.writeFloat32(e, o.BIG_ENDIAN);
break;

case "float64be":
this.writeFloat64(e, o.BIG_ENDIAN);
break;

case "uint16le":
this.writeUint16(e, o.LITTLE_ENDIAN);
break;

case "int16le":
this.writeInt16(e, o.LITTLE_ENDIAN);
break;

case "uint32le":
this.writeUint32(e, o.LITTLE_ENDIAN);
break;

case "int32le":
this.writeInt32(e, o.LITTLE_ENDIAN);
break;

case "float32le":
this.writeFloat32(e, o.LITTLE_ENDIAN);
break;

case "float64le":
this.writeFloat64(e, o.LITTLE_ENDIAN);
break;

case "cstring":
this.writeCString(e, s);
break;

case "string":
this.writeString(e, n, s);
break;

case "u16string":
this.writeUCS2String(e, this.endianness, s);
break;

case "u16stringle":
this.writeUCS2String(e, o.LITTLE_ENDIAN, s);
break;

case "u16stringbe":
this.writeUCS2String(e, o.BIG_ENDIAN, s);
break;

default:
if (3 == t.length) {
for (var h = t[1], l = 0; l < e.length; l++) this.writeType(h, e[l]);
break;
}
this.writeStruct(t, e);
}
null != s && (this.position = a, this._realloc(s), this.position = a + s);
}, o.prototype.writeUint64 = function(t) {
var e = Math.floor(t / h);
this.writeUint32(e), this.writeUint32(4294967295 & t);
}, o.prototype.writeUint24 = function(t) {
this.writeUint8((16711680 & t) >> 16), this.writeUint8((65280 & t) >> 8), this.writeUint8(255 & t);
}, o.prototype.adjustUint32 = function(t, e) {
var i = this.position;
this.seek(t), this.writeUint32(e), this.seek(i);
}, o.prototype.mapInt32Array = function(t, e) {
this._realloc(4 * t);
var i = new Int32Array(this._buffer, this.byteOffset + this.position, t);
return o.arrayToNative(i, e ?? this.endianness), this.position += 4 * t, i;
}, o.prototype.mapInt16Array = function(t, e) {
this._realloc(2 * t);
var i = new Int16Array(this._buffer, this.byteOffset + this.position, t);
return o.arrayToNative(i, e ?? this.endianness), this.position += 2 * t, i;
}, o.prototype.mapInt8Array = function(t) {
this._realloc(1 * t);
var e = new Int8Array(this._buffer, this.byteOffset + this.position, t);
return this.position += 1 * t, e;
}, o.prototype.mapUint32Array = function(t, e) {
this._realloc(4 * t);
var i = new Uint32Array(this._buffer, this.byteOffset + this.position, t);
return o.arrayToNative(i, e ?? this.endianness), this.position += 4 * t, i;
}, o.prototype.mapUint16Array = function(t, e) {
this._realloc(2 * t);
var i = new Uint16Array(this._buffer, this.byteOffset + this.position, t);
return o.arrayToNative(i, e ?? this.endianness), this.position += 2 * t, i;
}, o.prototype.mapFloat64Array = function(t, e) {
this._realloc(8 * t);
var i = new Float64Array(this._buffer, this.byteOffset + this.position, t);
return o.arrayToNative(i, e ?? this.endianness), this.position += 8 * t, i;
}, o.prototype.mapFloat32Array = function(t, e) {
this._realloc(4 * t);
var i = new Float32Array(this._buffer, this.byteOffset + this.position, t);
return o.arrayToNative(i, e ?? this.endianness), this.position += 4 * t, i;
};
var l = function(t) {
this.buffers = [], this.bufferIndex = -1, t && (this.insertBuffer(t), this.bufferIndex = 0);
};
(l.prototype = new o(new ArrayBuffer, 0, o.BIG_ENDIAN)).initialized = function() {
var t;
return this.bufferIndex > -1 || (this.buffers.length > 0 ? 0 === (t = this.buffers[0]).fileStart ? (this.buffer = t, 
this.bufferIndex = 0, n.debug("MultiBufferStream", "Stream ready for parsing"), 
!0) : (n.warn("MultiBufferStream", "The first buffer should have a fileStart of 0"), 
this.logBufferLevel(), !1) : (n.warn("MultiBufferStream", "No buffer to start parsing from"), 
this.logBufferLevel(), !1));
}, ArrayBuffer.concat = function(t, e) {
n.debug("ArrayBuffer", "Trying to create a new buffer of size: " + (t.byteLength + e.byteLength));
var i = new Uint8Array(t.byteLength + e.byteLength);
return i.set(new Uint8Array(t), 0), i.set(new Uint8Array(e), t.byteLength), i.buffer;
}, l.prototype.reduceBuffer = function(t, e, i) {
var r;
return (r = new Uint8Array(i)).set(new Uint8Array(t, e, i)), r.buffer.fileStart = t.fileStart + e, 
r.buffer.usedBytes = 0, r.buffer;
}, l.prototype.insertBuffer = function(t) {
for (var e = !0, i = 0; i < this.buffers.length; i++) {
var r = this.buffers[i];
if (t.fileStart <= r.fileStart) {
if (t.fileStart === r.fileStart) {
if (t.byteLength > r.byteLength) {
this.buffers.splice(i, 1), i--;
continue;
}
n.warn("MultiBufferStream", "Buffer (fileStart: " + t.fileStart + " - Length: " + t.byteLength + ") already appended, ignoring");
} else t.fileStart + t.byteLength <= r.fileStart || (t = this.reduceBuffer(t, 0, r.fileStart - t.fileStart)), 
n.debug("MultiBufferStream", "Appending new buffer (fileStart: " + t.fileStart + " - Length: " + t.byteLength + ")"), 
this.buffers.splice(i, 0, t), 0 === i && (this.buffer = t);
e = !1;
break;
}
if (t.fileStart < r.fileStart + r.byteLength) {
var s = r.fileStart + r.byteLength - t.fileStart, a = t.byteLength - s;
if (!(a > 0)) {
e = !1;
break;
}
t = this.reduceBuffer(t, s, a);
}
}
e && (n.debug("MultiBufferStream", "Appending new buffer (fileStart: " + t.fileStart + " - Length: " + t.byteLength + ")"), 
this.buffers.push(t), 0 === i && (this.buffer = t));
}, l.prototype.logBufferLevel = function(t) {
var e, i, r, s, a, o = [], h = "";
for (r = 0, s = 0, e = 0; e < this.buffers.length; e++) i = this.buffers[e], 0 === e ? (a = {}, 
o.push(a), a.start = i.fileStart, a.end = i.fileStart + i.byteLength, h += "[" + a.start + "-") : a.end === i.fileStart ? a.end = i.fileStart + i.byteLength : ((a = {}).start = i.fileStart, 
h += o[o.length - 1].end - 1 + "], [" + a.start + "-", a.end = i.fileStart + i.byteLength, 
o.push(a)), r += i.usedBytes, s += i.byteLength;
o.length > 0 && (h += a.end - 1 + "]");
var l = t ? n.info : n.debug;
0 === this.buffers.length ? l("MultiBufferStream", "No more buffer in memory") : l("MultiBufferStream", this.buffers.length + " stored buffer(s) (" + r + "/" + s + " bytes), continuous ranges: " + h);
}, l.prototype.cleanBuffers = function() {
var t, e;
for (t = 0; t < this.buffers.length; t++) (e = this.buffers[t]).usedBytes === e.byteLength && (n.debug("MultiBufferStream", "Removing buffer #" + t), 
this.buffers.splice(t, 1), t--);
}, l.prototype.mergeNextBuffer = function() {
var t;
if (this.bufferIndex + 1 < this.buffers.length) {
if ((t = this.buffers[this.bufferIndex + 1]).fileStart === this.buffer.fileStart + this.buffer.byteLength) {
var e = this.buffer.byteLength, i = this.buffer.usedBytes, r = this.buffer.fileStart;
return this.buffers[this.bufferIndex] = ArrayBuffer.concat(this.buffer, t), this.buffer = this.buffers[this.bufferIndex], 
this.buffers.splice(this.bufferIndex + 1, 1), this.buffer.usedBytes = i, this.buffer.fileStart = r, 
n.debug("ISOFile", "Concatenating buffer for box parsing (length: " + e + "->" + this.buffer.byteLength + ")"), 
!0;
}
return !1;
}
return !1;
}, l.prototype.findPosition = function(t, e, i) {
var r, s = null, a = -1;
for (r = !0 === t ? 0 : this.bufferIndex; r < this.buffers.length && (s = this.buffers[r]).fileStart <= e; ) a = r, 
i && (s.fileStart + s.byteLength <= e ? s.usedBytes = s.byteLength : s.usedBytes = e - s.fileStart, 
this.logBufferLevel()), r++;
return -1 !== a && (s = this.buffers[a]).fileStart + s.byteLength >= e ? (n.debug("MultiBufferStream", "Found position in existing buffer #" + a), 
a) : -1;
}, l.prototype.findEndContiguousBuf = function(t) {
var e, i, r, s = void 0 !== t ? t : this.bufferIndex;
if (i = this.buffers[s], this.buffers.length > s + 1) for (e = s + 1; e < this.buffers.length && (r = this.buffers[e]).fileStart === i.fileStart + i.byteLength; e++) i = r;
return i.fileStart + i.byteLength;
}, l.prototype.getEndFilePositionAfter = function(t) {
var e = this.findPosition(!0, t, !1);
return -1 !== e ? this.findEndContiguousBuf(e) : t;
}, l.prototype.addUsedBytes = function(t) {
this.buffer.usedBytes += t, this.logBufferLevel();
}, l.prototype.setAllUsedBytes = function() {
this.buffer.usedBytes = this.buffer.byteLength, this.logBufferLevel();
}, l.prototype.seek = function(t, e, i) {
var r;
return -1 !== (r = this.findPosition(e, t, i)) ? (this.buffer = this.buffers[r], 
this.bufferIndex = r, this.position = t - this.buffer.fileStart, n.debug("MultiBufferStream", "Repositioning parser at buffer position: " + this.position), 
!0) : (n.debug("MultiBufferStream", "Position " + t + " not found in buffered data"), 
!1);
}, l.prototype.getPosition = function() {
if (-1 === this.bufferIndex || null === this.buffers[this.bufferIndex]) throw "Error accessing position in the MultiBufferStream";
return this.buffers[this.bufferIndex].fileStart + this.position;
}, l.prototype.getLength = function() {
return this.byteLength;
}, l.prototype.getEndPosition = function() {
if (-1 === this.bufferIndex || null === this.buffers[this.bufferIndex]) throw "Error accessing position in the MultiBufferStream";
return this.buffers[this.bufferIndex].fileStart + this.byteLength;
}, e.MultiBufferStream = l;
var d = function() {
var t = [];
t[3] = "ES_Descriptor", t[4] = "DecoderConfigDescriptor", t[5] = "DecoderSpecificInfo", 
t[6] = "SLConfigDescriptor", this.getDescriptorName = function(e) {
return t[e];
};
var e = this, i = {};
return this.parseOneDescriptor = function(e) {
var r, s, a, o = 0;
for (r = e.readUint8(), a = e.readUint8(); 128 & a; ) o = (127 & a) << 7, a = e.readUint8();
return o += 127 & a, n.debug("MPEG4DescriptorParser", "Found " + (t[r] || "Descriptor " + r) + ", size " + o + " at position " + e.getPosition()), 
(s = t[r] ? new i[t[r]](o) : new i.Descriptor(o)).parse(e), s;
}, i.Descriptor = function(t, e) {
this.tag = t, this.size = e, this.descs = [];
}, i.Descriptor.prototype.parse = function(t) {
this.data = t.readUint8Array(this.size);
}, i.Descriptor.prototype.findDescriptor = function(t) {
for (var e = 0; e < this.descs.length; e++) if (this.descs[e].tag == t) return this.descs[e];
return null;
}, i.Descriptor.prototype.parseRemainingDescriptors = function(t) {
for (var i = t.position; t.position < i + this.size; ) {
var r = e.parseOneDescriptor(t);
this.descs.push(r);
}
}, i.ES_Descriptor = function(t) {
i.Descriptor.call(this, 3, t);
}, i.ES_Descriptor.prototype = new i.Descriptor, i.ES_Descriptor.prototype.parse = function(t) {
if (this.ES_ID = t.readUint16(), this.flags = t.readUint8(), this.size -= 3, 128 & this.flags ? (this.dependsOn_ES_ID = t.readUint16(), 
this.size -= 2) : this.dependsOn_ES_ID = 0, 64 & this.flags) {
var e = t.readUint8();
this.URL = t.readString(e), this.size -= e + 1;
} else this.URL = "";
32 & this.flags ? (this.OCR_ES_ID = t.readUint16(), this.size -= 2) : this.OCR_ES_ID = 0, 
this.parseRemainingDescriptors(t);
}, i.ES_Descriptor.prototype.getOTI = function(t) {
var e = this.findDescriptor(4);
return e ? e.oti : 0;
}, i.ES_Descriptor.prototype.getAudioConfig = function(t) {
var e = this.findDescriptor(4);
if (!e) return null;
var i = e.findDescriptor(5);
if (i && i.data) {
var r = (248 & i.data[0]) >> 3;
return 31 === r && i.data.length >= 2 && (r = 32 + ((7 & i.data[0]) << 3) + ((224 & i.data[1]) >> 5)), 
r;
}
return null;
}, i.DecoderConfigDescriptor = function(t) {
i.Descriptor.call(this, 4, t);
}, i.DecoderConfigDescriptor.prototype = new i.Descriptor, i.DecoderConfigDescriptor.prototype.parse = function(t) {
this.oti = t.readUint8(), this.streamType = t.readUint8(), this.upStream = !!(this.streamType >> 1 & 1), 
this.streamType = this.streamType >>> 2, this.bufferSize = t.readUint24(), this.maxBitrate = t.readUint32(), 
this.avgBitrate = t.readUint32(), this.size -= 13, this.parseRemainingDescriptors(t);
}, i.DecoderSpecificInfo = function(t) {
i.Descriptor.call(this, 5, t);
}, i.DecoderSpecificInfo.prototype = new i.Descriptor, i.SLConfigDescriptor = function(t) {
i.Descriptor.call(this, 6, t);
}, i.SLConfigDescriptor.prototype = new i.Descriptor, this;
};
e.MPEG4DescriptorParser = d;
var p = {
ERR_INVALID_DATA: -1,
ERR_NOT_ENOUGH_DATA: 0,
OK: 1,
BASIC_BOXES: [ "mdat", "idat", "free", "skip", "meco", "strk" ],
FULL_BOXES: [ "hmhd", "nmhd", "iods", "xml ", "bxml", "ipro", "mere" ],
CONTAINER_BOXES: [ [ "moov", [ "trak", "pssh" ] ], [ "trak" ], [ "edts" ], [ "mdia" ], [ "minf" ], [ "dinf" ], [ "stbl", [ "sgpd", "sbgp" ] ], [ "mvex", [ "trex" ] ], [ "moof", [ "traf" ] ], [ "traf", [ "trun", "sgpd", "sbgp" ] ], [ "vttc" ], [ "tref" ], [ "iref" ], [ "mfra", [ "tfra" ] ], [ "meco" ], [ "hnti" ], [ "hinf" ], [ "strk" ], [ "strd" ], [ "sinf" ], [ "rinf" ], [ "schi" ], [ "trgr" ], [ "udta", [ "kind" ] ], [ "iprp", [ "ipma" ] ], [ "ipco" ], [ "grpl" ], [ "j2kH" ], [ "etyp", [ "tyco" ] ] ],
boxCodes: [],
fullBoxCodes: [],
containerBoxCodes: [],
sampleEntryCodes: {},
sampleGroupEntryCodes: [],
trackGroupTypes: [],
UUIDBoxes: {},
UUIDs: [],
initialize: function() {
p.FullBox.prototype = new p.Box, p.ContainerBox.prototype = new p.Box, p.SampleEntry.prototype = new p.Box, 
p.TrackGroupTypeBox.prototype = new p.FullBox, p.BASIC_BOXES.forEach(function(t) {
p.createBoxCtor(t);
}), p.FULL_BOXES.forEach(function(t) {
p.createFullBoxCtor(t);
}), p.CONTAINER_BOXES.forEach(function(t) {
p.createContainerBoxCtor(t[0], null, t[1]);
});
},
Box: function(t, e, i) {
this.type = t, this.size = e, this.uuid = i;
},
FullBox: function(t, e, i) {
p.Box.call(this, t, e, i), this.flags = 0, this.version = 0;
},
ContainerBox: function(t, e, i) {
p.Box.call(this, t, e, i), this.boxes = [];
},
SampleEntry: function(t, e, i, r) {
p.ContainerBox.call(this, t, e), this.hdr_size = i, this.start = r;
},
SampleGroupEntry: function(t) {
this.grouping_type = t;
},
TrackGroupTypeBox: function(t, e) {
p.FullBox.call(this, t, e);
},
createBoxCtor: function(t, e) {
p.boxCodes.push(t), p[t + "Box"] = function(e) {
p.Box.call(this, t, e);
}, p[t + "Box"].prototype = new p.Box, e && (p[t + "Box"].prototype.parse = e);
},
createFullBoxCtor: function(t, e) {
p[t + "Box"] = function(e) {
p.FullBox.call(this, t, e);
}, p[t + "Box"].prototype = new p.FullBox, p[t + "Box"].prototype.parse = function(t) {
this.parseFullHeader(t), e && e.call(this, t);
};
},
addSubBoxArrays: function(t) {
if (t) {
this.subBoxNames = t;
for (var e = t.length, i = 0; i < e; i++) this[t[i] + "s"] = [];
}
},
createContainerBoxCtor: function(t, e, i) {
p[t + "Box"] = function(e) {
p.ContainerBox.call(this, t, e), p.addSubBoxArrays.call(this, i);
}, p[t + "Box"].prototype = new p.ContainerBox, e && (p[t + "Box"].prototype.parse = e);
},
createMediaSampleEntryCtor: function(t, e, i) {
p.sampleEntryCodes[t] = [], p[t + "SampleEntry"] = function(t, e) {
p.SampleEntry.call(this, t, e), p.addSubBoxArrays.call(this, i);
}, p[t + "SampleEntry"].prototype = new p.SampleEntry, e && (p[t + "SampleEntry"].prototype.parse = e);
},
createSampleEntryCtor: function(t, e, i, r) {
p.sampleEntryCodes[t].push(e), p[e + "SampleEntry"] = function(i) {
p[t + "SampleEntry"].call(this, e, i), p.addSubBoxArrays.call(this, r);
}, p[e + "SampleEntry"].prototype = new p[t + "SampleEntry"], i && (p[e + "SampleEntry"].prototype.parse = i);
},
createEncryptedSampleEntryCtor: function(t, e, i) {
p.createSampleEntryCtor.call(this, t, e, i, [ "sinf" ]);
},
createSampleGroupCtor: function(t, e) {
p[t + "SampleGroupEntry"] = function(e) {
p.SampleGroupEntry.call(this, t, e);
}, p[t + "SampleGroupEntry"].prototype = new p.SampleGroupEntry, e && (p[t + "SampleGroupEntry"].prototype.parse = e);
},
createTrackGroupCtor: function(t, e) {
p[t + "TrackGroupTypeBox"] = function(e) {
p.TrackGroupTypeBox.call(this, t, e);
}, p[t + "TrackGroupTypeBox"].prototype = new p.TrackGroupTypeBox, e && (p[t + "TrackGroupTypeBox"].prototype.parse = e);
},
createUUIDBox: function(t, e, i, r) {
p.UUIDs.push(t), p.UUIDBoxes[t] = function(r) {
e ? p.FullBox.call(this, "uuid", r, t) : i ? p.ContainerBox.call(this, "uuid", r, t) : p.Box.call(this, "uuid", r, t);
}, p.UUIDBoxes[t].prototype = e ? new p.FullBox : i ? new p.ContainerBox : new p.Box, 
r && (p.UUIDBoxes[t].prototype.parse = e ? function(t) {
this.parseFullHeader(t), r && r.call(this, t);
} : r);
}
};
function c(t, e) {
this.x = t, this.y = e;
}
function u(t, e) {
this.bad_pixel_row = t, this.bad_pixel_column = e;
}
p.initialize(), p.TKHD_FLAG_ENABLED = 1, p.TKHD_FLAG_IN_MOVIE = 2, p.TKHD_FLAG_IN_PREVIEW = 4, 
p.TFHD_FLAG_BASE_DATA_OFFSET = 1, p.TFHD_FLAG_SAMPLE_DESC = 2, p.TFHD_FLAG_SAMPLE_DUR = 8, 
p.TFHD_FLAG_SAMPLE_SIZE = 16, p.TFHD_FLAG_SAMPLE_FLAGS = 32, p.TFHD_FLAG_DUR_EMPTY = 65536, 
p.TFHD_FLAG_DEFAULT_BASE_IS_MOOF = 131072, p.TRUN_FLAGS_DATA_OFFSET = 1, p.TRUN_FLAGS_FIRST_FLAG = 4, 
p.TRUN_FLAGS_DURATION = 256, p.TRUN_FLAGS_SIZE = 512, p.TRUN_FLAGS_FLAGS = 1024, 
p.TRUN_FLAGS_CTS_OFFSET = 2048, p.Box.prototype.add = function(t) {
return this.addBox(new p[t + "Box"]);
}, p.Box.prototype.addBox = function(t) {
return this.boxes.push(t), this[t.type + "s"] ? this[t.type + "s"].push(t) : this[t.type] = t, 
t;
}, p.Box.prototype.set = function(t, e) {
return this[t] = e, this;
}, p.Box.prototype.addEntry = function(t, e) {
var i = e || "entries";
return this[i] || (this[i] = []), this[i].push(t), this;
}, e.BoxParser = p, p.parseUUID = function(t) {
return p.parseHex16(t);
}, p.parseHex16 = function(t) {
for (var e = "", i = 0; i < 16; i++) {
var r = t.readUint8().toString(16);
e += 1 === r.length ? "0" + r : r;
}
return e;
}, p.parseOneBox = function(t, e, i) {
var r, s, a, o = t.getPosition(), h = 0;
if (t.getEndPosition() - o < 8) return n.debug("BoxParser", "Not enough data in stream to parse the type and size of the box"), 
{
code: p.ERR_NOT_ENOUGH_DATA
};
if (i && i < 8) return n.debug("BoxParser", "Not enough bytes left in the parent box to parse a new box"), 
{
code: p.ERR_NOT_ENOUGH_DATA
};
var l = t.readUint32(), d = t.readString(4), c = d;
if (n.debug("BoxParser", "Found box of type '" + d + "' and size " + l + " at position " + o), 
h = 8, "uuid" == d) {
if (t.getEndPosition() - t.getPosition() < 16 || i - h < 16) return t.seek(o), n.debug("BoxParser", "Not enough bytes left in the parent box to parse a UUID box"), 
{
code: p.ERR_NOT_ENOUGH_DATA
};
h += 16, c = a = p.parseUUID(t);
}
if (1 == l) {
if (t.getEndPosition() - t.getPosition() < 8 || i && i - h < 8) return t.seek(o), 
n.warn("BoxParser", 'Not enough data in stream to parse the extended size of the "' + d + '" box'), 
{
code: p.ERR_NOT_ENOUGH_DATA
};
l = t.readUint64(), h += 8;
} else if (0 === l) if (i) l = i; else if ("mdat" !== d) return n.error("BoxParser", "Unlimited box size not supported for type: '" + d + "'"), 
r = new p.Box(d, l), {
code: p.OK,
box: r,
size: r.size
};
return 0 !== l && l < h ? (n.error("BoxParser", "Box of type " + d + " has an invalid size " + l + " (too small to be a box)"), 
{
code: p.ERR_NOT_ENOUGH_DATA,
type: d,
size: l,
hdr_size: h,
start: o
}) : 0 !== l && i && l > i ? (n.error("BoxParser", "Box of type '" + d + "' has a size " + l + " greater than its container size " + i), 
{
code: p.ERR_NOT_ENOUGH_DATA,
type: d,
size: l,
hdr_size: h,
start: o
}) : 0 !== l && o + l > t.getEndPosition() ? (t.seek(o), n.info("BoxParser", "Not enough data in stream to parse the entire '" + d + "' box"), 
{
code: p.ERR_NOT_ENOUGH_DATA,
type: d,
size: l,
hdr_size: h,
start: o
}) : e ? {
code: p.OK,
type: d,
size: l,
hdr_size: h,
start: o
} : (p[d + "Box"] ? r = new p[d + "Box"](l) : "uuid" !== d ? (n.warn("BoxParser", "Unknown box type: '" + d + "'"), 
(r = new p.Box(d, l)).has_unparsed_data = !0) : p.UUIDBoxes[a] ? r = new p.UUIDBoxes[a](l) : (n.warn("BoxParser", "Unknown uuid type: '" + a + "'"), 
(r = new p.Box(d, l)).uuid = a, r.has_unparsed_data = !0), r.hdr_size = h, r.start = o, 
r.write === p.Box.prototype.write && "mdat" !== r.type && (n.info("BoxParser", "'" + c + "' box writing not yet implemented, keeping unparsed data in memory for later write"), 
r.parseDataAndRewind(t)), r.parse(t), (s = t.getPosition() - (r.start + r.size)) < 0 ? (n.warn("BoxParser", "Parsing of box '" + c + "' did not read the entire indicated box data size (missing " + -s + " bytes), seeking forward"), 
t.seek(r.start + r.size)) : s > 0 && (n.error("BoxParser", "Parsing of box '" + c + "' read " + s + " more bytes than the indicated box data size, seeking backwards"), 
0 !== r.size && t.seek(r.start + r.size)), {
code: p.OK,
box: r,
size: r.size
});
}, p.Box.prototype.parse = function(t) {
"mdat" != this.type ? this.data = t.readUint8Array(this.size - this.hdr_size) : 0 === this.size ? t.seek(t.getEndPosition()) : t.seek(this.start + this.size);
}, p.Box.prototype.parseDataAndRewind = function(t) {
this.data = t.readUint8Array(this.size - this.hdr_size), t.position -= this.size - this.hdr_size;
}, p.FullBox.prototype.parseDataAndRewind = function(t) {
this.parseFullHeader(t), this.data = t.readUint8Array(this.size - this.hdr_size), 
this.hdr_size -= 4, t.position -= this.size - this.hdr_size;
}, p.FullBox.prototype.parseFullHeader = function(t) {
this.version = t.readUint8(), this.flags = t.readUint24(), this.hdr_size += 4;
}, p.FullBox.prototype.parse = function(t) {
this.parseFullHeader(t), this.data = t.readUint8Array(this.size - this.hdr_size);
}, p.ContainerBox.prototype.parse = function(t) {
for (var e, i; t.getPosition() < this.start + this.size; ) {
if ((e = p.parseOneBox(t, !1, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
if (i = e.box, this.boxes.push(i), this.subBoxNames && -1 != this.subBoxNames.indexOf(i.type)) this[this.subBoxNames[this.subBoxNames.indexOf(i.type)] + "s"].push(i); else {
var r = "uuid" !== i.type ? i.type : i.uuid;
this[r] ? n.warn("Box of type " + r + " already stored in field of this type") : this[r] = i;
}
}
}, p.Box.prototype.parseLanguage = function(t) {
this.language = t.readUint16();
var e = [];
e[0] = this.language >> 10 & 31, e[1] = this.language >> 5 & 31, e[2] = 31 & this.language, 
this.languageString = String.fromCharCode(e[0] + 96, e[1] + 96, e[2] + 96);
}, p.SAMPLE_ENTRY_TYPE_VISUAL = "Visual", p.SAMPLE_ENTRY_TYPE_AUDIO = "Audio", p.SAMPLE_ENTRY_TYPE_HINT = "Hint", 
p.SAMPLE_ENTRY_TYPE_METADATA = "Metadata", p.SAMPLE_ENTRY_TYPE_SUBTITLE = "Subtitle", 
p.SAMPLE_ENTRY_TYPE_SYSTEM = "System", p.SAMPLE_ENTRY_TYPE_TEXT = "Text", p.SampleEntry.prototype.parseHeader = function(t) {
t.readUint8Array(6), this.data_reference_index = t.readUint16(), this.hdr_size += 8;
}, p.SampleEntry.prototype.parse = function(t) {
this.parseHeader(t), this.data = t.readUint8Array(this.size - this.hdr_size);
}, p.SampleEntry.prototype.parseDataAndRewind = function(t) {
this.parseHeader(t), this.data = t.readUint8Array(this.size - this.hdr_size), this.hdr_size -= 8, 
t.position -= this.size - this.hdr_size;
}, p.SampleEntry.prototype.parseFooter = function(t) {
p.ContainerBox.prototype.parse.call(this, t);
}, p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_HINT), p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_METADATA), 
p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SUBTITLE), p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SYSTEM), 
p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_TEXT), p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, function(t) {
var e;
this.parseHeader(t), t.readUint16(), t.readUint16(), t.readUint32Array(3), this.width = t.readUint16(), 
this.height = t.readUint16(), this.horizresolution = t.readUint32(), this.vertresolution = t.readUint32(), 
t.readUint32(), this.frame_count = t.readUint16(), e = Math.min(31, t.readUint8()), 
this.compressorname = t.readString(e), e < 31 && t.readString(31 - e), this.depth = t.readUint16(), 
t.readUint16(), this.parseFooter(t);
}), p.createMediaSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, function(t) {
this.parseHeader(t), t.readUint32Array(2), this.channel_count = t.readUint16(), 
this.samplesize = t.readUint16(), t.readUint16(), t.readUint16(), this.samplerate = t.readUint32() / 65536, 
this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "avc1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "avc2"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "avc3"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "avc4"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "av01"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "dav1"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "hvc1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "hev1"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "hvt1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "lhe1"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "dvh1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "dvhe"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "vvc1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "vvi1"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "vvs1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "vvcN"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "vp08"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "vp09"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "avs3"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "j2ki"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "mjp2"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "mjpg"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "uncv"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "mp4a"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "ac-3"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "ac-4"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "ec-3"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "Opus"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "mha1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "mha2"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "mhm1"), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "mhm2"), 
p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "fLaC"), p.createEncryptedSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_VISUAL, "encv"), 
p.createEncryptedSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_AUDIO, "enca"), p.createEncryptedSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SUBTITLE, "encu"), 
p.createEncryptedSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SYSTEM, "encs"), p.createEncryptedSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_TEXT, "enct"), 
p.createEncryptedSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_METADATA, "encm"), p.createBoxCtor("a1lx", function(t) {
var e = 16 * (1 + (1 & (1 & t.readUint8())));
this.layer_size = [];
for (var i = 0; i < 3; i++) this.layer_size[i] = 16 == e ? t.readUint16() : t.readUint32();
}), p.createBoxCtor("a1op", function(t) {
this.op_index = t.readUint8();
}), p.createFullBoxCtor("auxC", function(t) {
this.aux_type = t.readCString();
var e = this.size - this.hdr_size - (this.aux_type.length + 1);
this.aux_subtype = t.readUint8Array(e);
}), p.createBoxCtor("av1C", function(t) {
var e = t.readUint8();
if (e >> 7 & !1) n.error("av1C marker problem"); else if (this.version = 127 & e, 
1 === this.version) if (e = t.readUint8(), this.seq_profile = e >> 5 & 7, this.seq_level_idx_0 = 31 & e, 
e = t.readUint8(), this.seq_tier_0 = e >> 7 & 1, this.high_bitdepth = e >> 6 & 1, 
this.twelve_bit = e >> 5 & 1, this.monochrome = e >> 4 & 1, this.chroma_subsampling_x = e >> 3 & 1, 
this.chroma_subsampling_y = e >> 2 & 1, this.chroma_sample_position = 3 & e, e = t.readUint8(), 
this.reserved_1 = e >> 5 & 7, 0 === this.reserved_1) {
if (this.initial_presentation_delay_present = e >> 4 & 1, 1 === this.initial_presentation_delay_present) this.initial_presentation_delay_minus_one = 15 & e; else if (this.reserved_2 = 15 & e, 
0 !== this.reserved_2) return void n.error("av1C reserved_2 parsing problem");
var i = this.size - this.hdr_size - 4;
this.configOBUs = t.readUint8Array(i);
} else n.error("av1C reserved_1 parsing problem"); else n.error("av1C version " + this.version + " not supported");
}), p.createBoxCtor("avcC", function(t) {
var e, i;
for (this.configurationVersion = t.readUint8(), this.AVCProfileIndication = t.readUint8(), 
this.profile_compatibility = t.readUint8(), this.AVCLevelIndication = t.readUint8(), 
this.lengthSizeMinusOne = 3 & t.readUint8(), this.nb_SPS_nalus = 31 & t.readUint8(), 
i = this.size - this.hdr_size - 6, this.SPS = [], e = 0; e < this.nb_SPS_nalus; e++) this.SPS[e] = {}, 
this.SPS[e].length = t.readUint16(), this.SPS[e].nalu = t.readUint8Array(this.SPS[e].length), 
i -= 2 + this.SPS[e].length;
for (this.nb_PPS_nalus = t.readUint8(), i--, this.PPS = [], e = 0; e < this.nb_PPS_nalus; e++) this.PPS[e] = {}, 
this.PPS[e].length = t.readUint16(), this.PPS[e].nalu = t.readUint8Array(this.PPS[e].length), 
i -= 2 + this.PPS[e].length;
i > 0 && (this.ext = t.readUint8Array(i));
}), p.createBoxCtor("btrt", function(t) {
this.bufferSizeDB = t.readUint32(), this.maxBitrate = t.readUint32(), this.avgBitrate = t.readUint32();
}), p.createFullBoxCtor("ccst", function(t) {
var e = t.readUint8();
this.all_ref_pics_intra = !(128 & ~e), this.intra_pred_used = !(64 & ~e), this.max_ref_per_pic = (63 & e) >> 2, 
t.readUint24();
}), p.createBoxCtor("cdef", function(t) {
var e;
for (this.channel_count = t.readUint16(), this.channel_indexes = [], this.channel_types = [], 
this.channel_associations = [], e = 0; e < this.channel_count; e++) this.channel_indexes.push(t.readUint16()), 
this.channel_types.push(t.readUint16()), this.channel_associations.push(t.readUint16());
}), p.createBoxCtor("clap", function(t) {
this.cleanApertureWidthN = t.readUint32(), this.cleanApertureWidthD = t.readUint32(), 
this.cleanApertureHeightN = t.readUint32(), this.cleanApertureHeightD = t.readUint32(), 
this.horizOffN = t.readUint32(), this.horizOffD = t.readUint32(), this.vertOffN = t.readUint32(), 
this.vertOffD = t.readUint32();
}), p.createBoxCtor("clli", function(t) {
this.max_content_light_level = t.readUint16(), this.max_pic_average_light_level = t.readUint16();
}), p.createFullBoxCtor("cmex", function(t) {
1 & this.flags && (this.pos_x = t.readInt32()), 2 & this.flags && (this.pos_y = t.readInt32()), 
4 & this.flags && (this.pos_z = t.readInt32()), 8 & this.flags && (0 == this.version ? 16 & this.flags ? (this.quat_x = t.readInt32(), 
this.quat_y = t.readInt32(), this.quat_z = t.readInt32()) : (this.quat_x = t.readInt16(), 
this.quat_y = t.readInt16(), this.quat_z = t.readInt16()) : this.version), 32 & this.flags && (this.id = t.readUint32());
}), p.createFullBoxCtor("cmin", function(t) {
this.focal_length_x = t.readInt32(), this.principal_point_x = t.readInt32(), this.principal_point_y = t.readInt32(), 
1 & this.flags && (this.focal_length_y = t.readInt32(), this.skew_factor = t.readInt32());
}), p.createBoxCtor("cmpd", function(t) {
for (this.component_count = t.readUint32(), this.component_types = [], this.component_type_urls = [], 
i = 0; i < this.component_count; i++) {
var e = t.readUint16();
this.component_types.push(e), e >= 32768 && this.component_type_urls.push(t.readCString());
}
}), p.createFullBoxCtor("co64", function(t) {
var e, i;
if (e = t.readUint32(), this.chunk_offsets = [], 0 === this.version) for (i = 0; i < e; i++) this.chunk_offsets.push(t.readUint64());
}), p.createFullBoxCtor("CoLL", function(t) {
this.maxCLL = t.readUint16(), this.maxFALL = t.readUint16();
}), p.createBoxCtor("colr", function(t) {
if (this.colour_type = t.readString(4), "nclx" === this.colour_type) {
this.colour_primaries = t.readUint16(), this.transfer_characteristics = t.readUint16(), 
this.matrix_coefficients = t.readUint16();
var e = t.readUint8();
this.full_range_flag = e >> 7;
} else ("rICC" === this.colour_type || "prof" === this.colour_type) && (this.ICC_profile = t.readUint8Array(this.size - 4));
}), p.createFullBoxCtor("cprt", function(t) {
this.parseLanguage(t), this.notice = t.readCString();
}), p.createFullBoxCtor("cslg", function(t) {
0 === this.version && (this.compositionToDTSShift = t.readInt32(), this.leastDecodeToDisplayDelta = t.readInt32(), 
this.greatestDecodeToDisplayDelta = t.readInt32(), this.compositionStartTime = t.readInt32(), 
this.compositionEndTime = t.readInt32());
}), p.createFullBoxCtor("ctts", function(t) {
var e, i;
if (e = t.readUint32(), this.sample_counts = [], this.sample_offsets = [], 0 === this.version) for (i = 0; i < e; i++) {
this.sample_counts.push(t.readUint32());
var r = t.readInt32();
r < 0 && n.warn("BoxParser", "ctts box uses negative values without using version 1"), 
this.sample_offsets.push(r);
} else if (1 == this.version) for (i = 0; i < e; i++) this.sample_counts.push(t.readUint32()), 
this.sample_offsets.push(t.readInt32());
}), p.createBoxCtor("dac3", function(t) {
var e = t.readUint8(), i = t.readUint8(), r = t.readUint8();
this.fscod = e >> 6, this.bsid = e >> 1 & 31, this.bsmod = (1 & e) << 2 | i >> 6 & 3, 
this.acmod = i >> 3 & 7, this.lfeon = i >> 2 & 1, this.bit_rate_code = 3 & i | r >> 5 & 7;
}), p.createBoxCtor("dec3", function(t) {
var e = t.readUint16();
this.data_rate = e >> 3, this.num_ind_sub = 7 & e, this.ind_subs = [];
for (var i = 0; i < this.num_ind_sub + 1; i++) {
var r = {};
this.ind_subs.push(r);
var s = t.readUint8(), n = t.readUint8(), a = t.readUint8();
r.fscod = s >> 6, r.bsid = s >> 1 & 31, r.bsmod = (1 & s) << 4 | n >> 4 & 15, r.acmod = n >> 1 & 7, 
r.lfeon = 1 & n, r.num_dep_sub = a >> 1 & 15, r.num_dep_sub > 0 && (r.chan_loc = (1 & a) << 8 | t.readUint8());
}
}), p.createFullBoxCtor("dfLa", function(t) {
for (var e = [], i = [ "STREAMINFO", "PADDING", "APPLICATION", "SEEKTABLE", "VORBIS_COMMENT", "CUESHEET", "PICTURE", "RESERVED" ]; ;) {
var r = t.readUint8(), s = Math.min(127 & r, i.length - 1);
if (s ? t.readUint8Array(t.readUint24()) : (t.readUint8Array(13), this.samplerate = t.readUint32() >> 12, 
t.readUint8Array(20)), e.push(i[s]), 128 & r) break;
}
this.numMetadataBlocks = e.length + " (" + e.join(", ") + ")";
}), p.createBoxCtor("dimm", function(t) {
this.bytessent = t.readUint64();
}), p.createBoxCtor("dmax", function(t) {
this.time = t.readUint32();
}), p.createBoxCtor("dmed", function(t) {
this.bytessent = t.readUint64();
}), p.createBoxCtor("dOps", function(t) {
if (this.Version = t.readUint8(), this.OutputChannelCount = t.readUint8(), this.PreSkip = t.readUint16(), 
this.InputSampleRate = t.readUint32(), this.OutputGain = t.readInt16(), this.ChannelMappingFamily = t.readUint8(), 
0 !== this.ChannelMappingFamily) {
this.StreamCount = t.readUint8(), this.CoupledCount = t.readUint8(), this.ChannelMapping = [];
for (var e = 0; e < this.OutputChannelCount; e++) this.ChannelMapping[e] = t.readUint8();
}
}), p.createFullBoxCtor("dref", function(t) {
var e, i;
this.entries = [];
for (var r = t.readUint32(), s = 0; s < r; s++) {
if ((e = p.parseOneBox(t, !1, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
i = e.box, this.entries.push(i);
}
}), p.createBoxCtor("drep", function(t) {
this.bytessent = t.readUint64();
}), p.createFullBoxCtor("elng", function(t) {
this.extended_language = t.readString(this.size - this.hdr_size);
}), p.createFullBoxCtor("elst", function(t) {
this.entries = [];
for (var e = t.readUint32(), i = 0; i < e; i++) {
var r = {};
this.entries.push(r), 1 === this.version ? (r.segment_duration = t.readUint64(), 
r.media_time = t.readInt64()) : (r.segment_duration = t.readUint32(), r.media_time = t.readInt32()), 
r.media_rate_integer = t.readInt16(), r.media_rate_fraction = t.readInt16();
}
}), p.createFullBoxCtor("emsg", function(t) {
1 == this.version ? (this.timescale = t.readUint32(), this.presentation_time = t.readUint64(), 
this.event_duration = t.readUint32(), this.id = t.readUint32(), this.scheme_id_uri = t.readCString(), 
this.value = t.readCString()) : (this.scheme_id_uri = t.readCString(), this.value = t.readCString(), 
this.timescale = t.readUint32(), this.presentation_time_delta = t.readUint32(), 
this.event_duration = t.readUint32(), this.id = t.readUint32());
var e = this.size - this.hdr_size - (16 + (this.scheme_id_uri.length + 1) + (this.value.length + 1));
1 == this.version && (e -= 4), this.message_data = t.readUint8Array(e);
}), p.createEntityToGroupCtor = function(t, e) {
p[t + "Box"] = function(e) {
p.FullBox.call(this, t, e);
}, p[t + "Box"].prototype = new p.FullBox, p[t + "Box"].prototype.parse = function(t) {
if (this.parseFullHeader(t), e) e.call(this, t); else for (this.group_id = t.readUint32(), 
this.num_entities_in_group = t.readUint32(), this.entity_ids = [], i = 0; i < this.num_entities_in_group; i++) {
var r = t.readUint32();
this.entity_ids.push(r);
}
};
}, p.createEntityToGroupCtor("aebr"), p.createEntityToGroupCtor("afbr"), p.createEntityToGroupCtor("albc"), 
p.createEntityToGroupCtor("altr"), p.createEntityToGroupCtor("brst"), p.createEntityToGroupCtor("dobr"), 
p.createEntityToGroupCtor("eqiv"), p.createEntityToGroupCtor("favc"), p.createEntityToGroupCtor("fobr"), 
p.createEntityToGroupCtor("iaug"), p.createEntityToGroupCtor("pano"), p.createEntityToGroupCtor("slid"), 
p.createEntityToGroupCtor("ster"), p.createEntityToGroupCtor("tsyn"), p.createEntityToGroupCtor("wbbr"), 
p.createEntityToGroupCtor("prgr"), p.createEntityToGroupCtor("pymd", function(t) {
this.group_id = t.readUint32(), this.num_entities_in_group = t.readUint32(), this.entity_ids = [];
for (var e = 0; e < this.num_entities_in_group; e++) {
var i = t.readUint32();
this.entity_ids.push(i);
}
for (this.tile_size_x = t.readUint16(), this.tile_size_y = t.readUint16(), this.layer_binning = [], 
this.tiles_in_layer_column_minus1 = [], this.tiles_in_layer_row_minus1 = [], e = 0; e < this.num_entities_in_group; e++) this.layer_binning[e] = t.readUint16(), 
this.tiles_in_layer_row_minus1[e] = t.readUint16(), this.tiles_in_layer_column_minus1[e] = t.readUint16();
}), p.createFullBoxCtor("esds", function(t) {
var e = t.readUint8Array(this.size - this.hdr_size);
if (this.data = e, void 0 !== d) {
var i = new d;
this.esd = i.parseOneDescriptor(new o(e.buffer, 0, o.BIG_ENDIAN));
}
}), p.createBoxCtor("fiel", function(t) {
this.fieldCount = t.readUint8(), this.fieldOrdering = t.readUint8();
}), p.createBoxCtor("frma", function(t) {
this.data_format = t.readString(4);
}), p.createBoxCtor("ftyp", function(t) {
var e = this.size - this.hdr_size;
this.major_brand = t.readString(4), this.minor_version = t.readUint32(), e -= 8, 
this.compatible_brands = [];
for (var i = 0; e >= 4; ) this.compatible_brands[i] = t.readString(4), e -= 4, i++;
}), p.createFullBoxCtor("hdlr", function(t) {
0 === this.version && (t.readUint32(), this.handler = t.readString(4), t.readUint32Array(3), 
this.name = t.readString(this.size - this.hdr_size - 20), "\0" === this.name[this.name.length - 1] && (this.name = this.name.slice(0, -1)));
}), p.createBoxCtor("hvcC", function(t) {
var e, i, r, s;
this.configurationVersion = t.readUint8(), s = t.readUint8(), this.general_profile_space = s >> 6, 
this.general_tier_flag = (32 & s) >> 5, this.general_profile_idc = 31 & s, this.general_profile_compatibility = t.readUint32(), 
this.general_constraint_indicator = t.readUint8Array(6), this.general_level_idc = t.readUint8(), 
this.min_spatial_segmentation_idc = 4095 & t.readUint16(), this.parallelismType = 3 & t.readUint8(), 
this.chroma_format_idc = 3 & t.readUint8(), this.bit_depth_luma_minus8 = 7 & t.readUint8(), 
this.bit_depth_chroma_minus8 = 7 & t.readUint8(), this.avgFrameRate = t.readUint16(), 
s = t.readUint8(), this.constantFrameRate = s >> 6, this.numTemporalLayers = (13 & s) >> 3, 
this.temporalIdNested = (4 & s) >> 2, this.lengthSizeMinusOne = 3 & s, this.nalu_arrays = [];
var n = t.readUint8();
for (e = 0; e < n; e++) {
var a = [];
this.nalu_arrays.push(a), s = t.readUint8(), a.completeness = (128 & s) >> 7, a.nalu_type = 63 & s;
var o = t.readUint16();
for (i = 0; i < o; i++) {
var h = {};
a.push(h), r = t.readUint16(), h.data = t.readUint8Array(r);
}
}
}), p.createFullBoxCtor("iinf", function(t) {
var e;
0 === this.version ? this.entry_count = t.readUint16() : this.entry_count = t.readUint32(), 
this.item_infos = [];
for (var i = 0; i < this.entry_count; i++) {
if ((e = p.parseOneBox(t, !1, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
"infe" !== e.box.type && n.error("BoxParser", "Expected 'infe' box, got " + e.box.type), 
this.item_infos[i] = e.box;
}
}), p.createFullBoxCtor("iloc", function(t) {
var e;
e = t.readUint8(), this.offset_size = e >> 4 & 15, this.length_size = 15 & e, e = t.readUint8(), 
this.base_offset_size = e >> 4 & 15, 1 === this.version || 2 === this.version ? this.index_size = 15 & e : this.index_size = 0, 
this.items = [];
var i = 0;
if (this.version < 2) i = t.readUint16(); else {
if (2 !== this.version) throw "version of iloc box not supported";
i = t.readUint32();
}
for (var r = 0; r < i; r++) {
var s = {};
if (this.items.push(s), this.version < 2) s.item_ID = t.readUint16(); else {
if (2 !== this.version) throw "version of iloc box not supported";
s.item_ID = t.readUint32();
}
switch (1 === this.version || 2 === this.version ? s.construction_method = 15 & t.readUint16() : s.construction_method = 0, 
s.data_reference_index = t.readUint16(), this.base_offset_size) {
case 0:
s.base_offset = 0;
break;

case 4:
s.base_offset = t.readUint32();
break;

case 8:
s.base_offset = t.readUint64();
break;

default:
throw "Error reading base offset size";
}
var n = t.readUint16();
s.extents = [];
for (var a = 0; a < n; a++) {
var o = {};
if (s.extents.push(o), 1 === this.version || 2 === this.version) switch (this.index_size) {
case 0:
o.extent_index = 0;
break;

case 4:
o.extent_index = t.readUint32();
break;

case 8:
o.extent_index = t.readUint64();
break;

default:
throw "Error reading extent index";
}
switch (this.offset_size) {
case 0:
o.extent_offset = 0;
break;

case 4:
o.extent_offset = t.readUint32();
break;

case 8:
o.extent_offset = t.readUint64();
break;

default:
throw "Error reading extent index";
}
switch (this.length_size) {
case 0:
o.extent_length = 0;
break;

case 4:
o.extent_length = t.readUint32();
break;

case 8:
o.extent_length = t.readUint64();
break;

default:
throw "Error reading extent index";
}
}
}
}), p.createBoxCtor("imir", function(t) {
var e = t.readUint8();
this.reserved = e >> 7, this.axis = 1 & e;
}), p.createFullBoxCtor("infe", function(t) {
if (0 !== this.version && 1 !== this.version || (this.item_ID = t.readUint16(), 
this.item_protection_index = t.readUint16(), this.item_name = t.readCString(), this.content_type = t.readCString(), 
this.content_encoding = t.readCString()), 1 === this.version) return this.extension_type = t.readString(4), 
n.warn("BoxParser", "Cannot parse extension type"), void t.seek(this.start + this.size);
this.version >= 2 && (2 === this.version ? this.item_ID = t.readUint16() : 3 === this.version && (this.item_ID = t.readUint32()), 
this.item_protection_index = t.readUint16(), this.item_type = t.readString(4), this.item_name = t.readCString(), 
"mime" === this.item_type ? (this.content_type = t.readCString(), this.content_encoding = t.readCString()) : "uri " === this.item_type && (this.item_uri_type = t.readCString()));
}), p.createFullBoxCtor("ipma", function(t) {
var e, i;
for (entry_count = t.readUint32(), this.associations = [], e = 0; e < entry_count; e++) {
var r = {};
this.associations.push(r), this.version < 1 ? r.id = t.readUint16() : r.id = t.readUint32();
var s = t.readUint8();
for (r.props = [], i = 0; i < s; i++) {
var n = t.readUint8(), a = {};
r.props.push(a), a.essential = (128 & n) >> 7 == 1, 1 & this.flags ? a.property_index = (127 & n) << 8 | t.readUint8() : a.property_index = 127 & n;
}
}
}), p.createFullBoxCtor("iref", function(t) {
var e, i;
for (this.references = []; t.getPosition() < this.start + this.size; ) {
if ((e = p.parseOneBox(t, !0, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
(i = 0 === this.version ? new p.SingleItemTypeReferenceBox(e.type, e.size, e.hdr_size, e.start) : new p.SingleItemTypeReferenceBoxLarge(e.type, e.size, e.hdr_size, e.start)).write === p.Box.prototype.write && "mdat" !== i.type && (n.warn("BoxParser", i.type + " box writing not yet implemented, keeping unparsed data in memory for later write"), 
i.parseDataAndRewind(t)), i.parse(t), this.references.push(i);
}
}), p.createBoxCtor("irot", function(t) {
this.angle = 3 & t.readUint8();
}), p.createFullBoxCtor("ispe", function(t) {
this.image_width = t.readUint32(), this.image_height = t.readUint32();
}), p.createFullBoxCtor("kind", function(t) {
this.schemeURI = t.readCString(), this.value = t.readCString();
}), p.createFullBoxCtor("leva", function(t) {
var e = t.readUint8();
this.levels = [];
for (var i = 0; i < e; i++) {
var r = {};
this.levels[i] = r, r.track_ID = t.readUint32();
var s = t.readUint8();
switch (r.padding_flag = s >> 7, r.assignment_type = 127 & s, r.assignment_type) {
case 0:
r.grouping_type = t.readString(4);
break;

case 1:
r.grouping_type = t.readString(4), r.grouping_type_parameter = t.readUint32();
break;

case 2:
case 3:
break;

case 4:
r.sub_track_id = t.readUint32();
break;

default:
n.warn("BoxParser", "Unknown leva assignement type");
}
}
}), p.createBoxCtor("lhvC", function(t) {
var e, i, r;
this.configurationVersion = t.readUint8(), this.min_spatial_segmentation_idc = 4095 & t.readUint16(), 
this.parallelismType = 3 & t.readUint8(), r = t.readUint8(), this.numTemporalLayers = (13 & r) >> 3, 
this.temporalIdNested = (4 & r) >> 2, this.lengthSizeMinusOne = 3 & r, this.nalu_arrays = [];
var s = t.readUint8();
for (e = 0; e < s; e++) {
var n = [];
this.nalu_arrays.push(n), r = t.readUint8(), n.completeness = (128 & r) >> 7, n.nalu_type = 63 & r;
var a = t.readUint16();
for (i = 0; i < a; i++) {
var o = {};
n.push(o);
var h = t.readUint16();
o.data = t.readUint8Array(h);
}
}
}), p.createBoxCtor("lsel", function(t) {
this.layer_id = t.readUint16();
}), p.createBoxCtor("maxr", function(t) {
this.period = t.readUint32(), this.bytes = t.readUint32();
}), c.prototype.toString = function() {
return "(" + this.x + "," + this.y + ")";
}, p.createBoxCtor("mdcv", function(t) {
this.display_primaries = [], this.display_primaries[0] = new c(t.readUint16(), t.readUint16()), 
this.display_primaries[1] = new c(t.readUint16(), t.readUint16()), this.display_primaries[2] = new c(t.readUint16(), t.readUint16()), 
this.white_point = new c(t.readUint16(), t.readUint16()), this.max_display_mastering_luminance = t.readUint32(), 
this.min_display_mastering_luminance = t.readUint32();
}), p.createFullBoxCtor("mdhd", function(t) {
1 == this.version ? (this.creation_time = t.readUint64(), this.modification_time = t.readUint64(), 
this.timescale = t.readUint32(), this.duration = t.readUint64()) : (this.creation_time = t.readUint32(), 
this.modification_time = t.readUint32(), this.timescale = t.readUint32(), this.duration = t.readUint32()), 
this.parseLanguage(t), t.readUint16();
}), p.createFullBoxCtor("mehd", function(t) {
1 & this.flags && (n.warn("BoxParser", "mehd box incorrectly uses flags set to 1, converting version to 1"), 
this.version = 1), 1 == this.version ? this.fragment_duration = t.readUint64() : this.fragment_duration = t.readUint32();
}), p.createFullBoxCtor("meta", function(t) {
this.boxes = [], p.ContainerBox.prototype.parse.call(this, t);
}), p.createFullBoxCtor("mfhd", function(t) {
this.sequence_number = t.readUint32();
}), p.createFullBoxCtor("mfro", function(t) {
this._size = t.readUint32();
}), p.createFullBoxCtor("mskC", function(t) {
this.bits_per_pixel = t.readUint8();
}), p.createFullBoxCtor("mvhd", function(t) {
1 == this.version ? (this.creation_time = t.readUint64(), this.modification_time = t.readUint64(), 
this.timescale = t.readUint32(), this.duration = t.readUint64()) : (this.creation_time = t.readUint32(), 
this.modification_time = t.readUint32(), this.timescale = t.readUint32(), this.duration = t.readUint32()), 
this.rate = t.readUint32(), this.volume = t.readUint16() >> 8, t.readUint16(), t.readUint32Array(2), 
this.matrix = t.readUint32Array(9), t.readUint32Array(6), this.next_track_id = t.readUint32();
}), p.createBoxCtor("npck", function(t) {
this.packetssent = t.readUint32();
}), p.createBoxCtor("nump", function(t) {
this.packetssent = t.readUint64();
}), p.createFullBoxCtor("padb", function(t) {
var e = t.readUint32();
this.padbits = [];
for (var i = 0; i < Math.floor((e + 1) / 2); i++) this.padbits = t.readUint8();
}), p.createBoxCtor("pasp", function(t) {
this.hSpacing = t.readUint32(), this.vSpacing = t.readUint32();
}), p.createBoxCtor("payl", function(t) {
this.text = t.readString(this.size - this.hdr_size);
}), p.createBoxCtor("payt", function(t) {
this.payloadID = t.readUint32();
var e = t.readUint8();
this.rtpmap_string = t.readString(e);
}), p.createFullBoxCtor("pdin", function(t) {
var e = (this.size - this.hdr_size) / 8;
this.rate = [], this.initial_delay = [];
for (var i = 0; i < e; i++) this.rate[i] = t.readUint32(), this.initial_delay[i] = t.readUint32();
}), p.createFullBoxCtor("pitm", function(t) {
0 === this.version ? this.item_id = t.readUint16() : this.item_id = t.readUint32();
}), p.createFullBoxCtor("pixi", function(t) {
var e;
for (this.num_channels = t.readUint8(), this.bits_per_channels = [], e = 0; e < this.num_channels; e++) this.bits_per_channels[e] = t.readUint8();
}), p.createBoxCtor("pmax", function(t) {
this.bytes = t.readUint32();
}), p.createFullBoxCtor("prdi", function(t) {
if (this.step_count = t.readUint16(), this.item_count = [], 2 & this.flags) for (var e = 0; e < this.step_count; e++) this.item_count[e] = t.readUint16();
}), p.createFullBoxCtor("prft", function(t) {
this.ref_track_id = t.readUint32(), this.ntp_timestamp = t.readUint64(), 0 === this.version ? this.media_time = t.readUint32() : this.media_time = t.readUint64();
}), p.createFullBoxCtor("pssh", function(t) {
if (this.system_id = p.parseHex16(t), this.version > 0) {
var e = t.readUint32();
this.kid = [];
for (var i = 0; i < e; i++) this.kid[i] = p.parseHex16(t);
}
var r = t.readUint32();
r > 0 && (this.data = t.readUint8Array(r));
}), p.createFullBoxCtor("clef", function(t) {
this.width = t.readUint32(), this.height = t.readUint32();
}), p.createFullBoxCtor("enof", function(t) {
this.width = t.readUint32(), this.height = t.readUint32();
}), p.createFullBoxCtor("prof", function(t) {
this.width = t.readUint32(), this.height = t.readUint32();
}), p.createContainerBoxCtor("tapt", null, [ "clef", "prof", "enof" ]), p.createBoxCtor("rtp ", function(t) {
this.descriptionformat = t.readString(4), this.sdptext = t.readString(this.size - this.hdr_size - 4);
}), p.createFullBoxCtor("saio", function(t) {
1 & this.flags && (this.aux_info_type = t.readUint32(), this.aux_info_type_parameter = t.readUint32());
var e = t.readUint32();
this.offset = [];
for (var i = 0; i < e; i++) 0 === this.version ? this.offset[i] = t.readUint32() : this.offset[i] = t.readUint64();
}), p.createFullBoxCtor("saiz", function(t) {
1 & this.flags && (this.aux_info_type = t.readUint32(), this.aux_info_type_parameter = t.readUint32()), 
this.default_sample_info_size = t.readUint8();
var e = t.readUint32();
if (this.sample_info_size = [], 0 === this.default_sample_info_size) for (var i = 0; i < e; i++) this.sample_info_size[i] = t.readUint8();
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_METADATA, "mett", function(t) {
this.parseHeader(t), this.content_encoding = t.readCString(), this.mime_format = t.readCString(), 
this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_METADATA, "metx", function(t) {
this.parseHeader(t), this.content_encoding = t.readCString(), this.namespace = t.readCString(), 
this.schema_location = t.readCString(), this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SUBTITLE, "sbtt", function(t) {
this.parseHeader(t), this.content_encoding = t.readCString(), this.mime_format = t.readCString(), 
this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SUBTITLE, "stpp", function(t) {
this.parseHeader(t), this.namespace = t.readCString(), this.schema_location = t.readCString(), 
this.auxiliary_mime_types = t.readCString(), this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SUBTITLE, "stxt", function(t) {
this.parseHeader(t), this.content_encoding = t.readCString(), this.mime_format = t.readCString(), 
this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_SUBTITLE, "tx3g", function(t) {
this.parseHeader(t), this.displayFlags = t.readUint32(), this.horizontal_justification = t.readInt8(), 
this.vertical_justification = t.readInt8(), this.bg_color_rgba = t.readUint8Array(4), 
this.box_record = t.readInt16Array(4), this.style_record = t.readUint8Array(12), 
this.parseFooter(t);
}), p.createSampleEntryCtor(p.SAMPLE_ENTRY_TYPE_METADATA, "wvtt", function(t) {
this.parseHeader(t), this.parseFooter(t);
}), p.createSampleGroupCtor("alst", function(t) {
var e, i = t.readUint16();
for (this.first_output_sample = t.readUint16(), this.sample_offset = [], e = 0; e < i; e++) this.sample_offset[e] = t.readUint32();
var r = this.description_length - 4 - 4 * i;
for (this.num_output_samples = [], this.num_total_samples = [], e = 0; e < r / 4; e++) this.num_output_samples[e] = t.readUint16(), 
this.num_total_samples[e] = t.readUint16();
}), p.createSampleGroupCtor("avll", function(t) {
this.layerNumber = t.readUint8(), this.accurateStatisticsFlag = t.readUint8(), this.avgBitRate = t.readUint16(), 
this.avgFrameRate = t.readUint16();
}), p.createSampleGroupCtor("avss", function(t) {
this.subSequenceIdentifier = t.readUint16(), this.layerNumber = t.readUint8();
var e = t.readUint8();
this.durationFlag = e >> 7, this.avgRateFlag = e >> 6 & 1, this.durationFlag && (this.duration = t.readUint32()), 
this.avgRateFlag && (this.accurateStatisticsFlag = t.readUint8(), this.avgBitRate = t.readUint16(), 
this.avgFrameRate = t.readUint16()), this.dependency = [];
for (var i = t.readUint8(), r = 0; r < i; r++) {
var s = {};
this.dependency.push(s), s.subSeqDirectionFlag = t.readUint8(), s.layerNumber = t.readUint8(), 
s.subSequenceIdentifier = t.readUint16();
}
}), p.createSampleGroupCtor("dtrt", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("mvif", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("prol", function(t) {
this.roll_distance = t.readInt16();
}), p.createSampleGroupCtor("rap ", function(t) {
var e = t.readUint8();
this.num_leading_samples_known = e >> 7, this.num_leading_samples = 127 & e;
}), p.createSampleGroupCtor("rash", function(t) {
if (this.operation_point_count = t.readUint16(), this.description_length !== 2 + (1 === this.operation_point_count ? 2 : 6 * this.operation_point_count) + 9) n.warn("BoxParser", "Mismatch in " + this.grouping_type + " sample group length"), 
this.data = t.readUint8Array(this.description_length - 2); else {
if (1 === this.operation_point_count) this.target_rate_share = t.readUint16(); else {
this.target_rate_share = [], this.available_bitrate = [];
for (var e = 0; e < this.operation_point_count; e++) this.available_bitrate[e] = t.readUint32(), 
this.target_rate_share[e] = t.readUint16();
}
this.maximum_bitrate = t.readUint32(), this.minimum_bitrate = t.readUint32(), this.discard_priority = t.readUint8();
}
}), p.createSampleGroupCtor("roll", function(t) {
this.roll_distance = t.readInt16();
}), p.SampleGroupEntry.prototype.parse = function(t) {
n.warn("BoxParser", "Unknown Sample Group type: " + this.grouping_type), this.data = t.readUint8Array(this.description_length);
}, p.createSampleGroupCtor("scif", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("scnm", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("seig", function(t) {
this.reserved = t.readUint8();
var e = t.readUint8();
this.crypt_byte_block = e >> 4, this.skip_byte_block = 15 & e, this.isProtected = t.readUint8(), 
this.Per_Sample_IV_Size = t.readUint8(), this.KID = p.parseHex16(t), this.constant_IV_size = 0, 
this.constant_IV = 0, 1 === this.isProtected && 0 === this.Per_Sample_IV_Size && (this.constant_IV_size = t.readUint8(), 
this.constant_IV = t.readUint8Array(this.constant_IV_size));
}), p.createSampleGroupCtor("stsa", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("sync", function(t) {
var e = t.readUint8();
this.NAL_unit_type = 63 & e;
}), p.createSampleGroupCtor("tele", function(t) {
var e = t.readUint8();
this.level_independently_decodable = e >> 7;
}), p.createSampleGroupCtor("tsas", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("tscl", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createSampleGroupCtor("vipr", function(t) {
n.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
}), p.createFullBoxCtor("sbgp", function(t) {
this.grouping_type = t.readString(4), 1 === this.version ? this.grouping_type_parameter = t.readUint32() : this.grouping_type_parameter = 0, 
this.entries = [];
for (var e = t.readUint32(), i = 0; i < e; i++) {
var r = {};
this.entries.push(r), r.sample_count = t.readInt32(), r.group_description_index = t.readInt32();
}
}), u.prototype.toString = function() {
return "[row: " + this.bad_pixel_row + ", column: " + this.bad_pixel_column + "]";
}, p.createFullBoxCtor("sbpm", function(t) {
var e;
for (this.component_count = t.readUint16(), this.component_index = [], e = 0; e < this.component_count; e++) this.component_index.push(t.readUint16());
var i = t.readUint8();
for (this.correction_applied = !(128 & ~i), this.num_bad_rows = t.readUint32(), 
this.num_bad_cols = t.readUint32(), this.num_bad_pixels = t.readUint32(), this.bad_rows = [], 
this.bad_columns = [], this.bad_pixels = [], e = 0; e < this.num_bad_rows; e++) this.bad_rows.push(t.readUint32());
for (e = 0; e < this.num_bad_cols; e++) this.bad_columns.push(t.readUint32());
for (e = 0; e < this.num_bad_pixels; e++) {
var r = t.readUint32(), s = t.readUint32();
this.bad_pixels.push(new u(r, s));
}
}), p.createFullBoxCtor("schm", function(t) {
this.scheme_type = t.readString(4), this.scheme_version = t.readUint32(), 1 & this.flags && (this.scheme_uri = t.readString(this.size - this.hdr_size - 8));
}), p.createBoxCtor("sdp ", function(t) {
this.sdptext = t.readString(this.size - this.hdr_size);
}), p.createFullBoxCtor("sdtp", function(t) {
var e, i = this.size - this.hdr_size;
this.is_leading = [], this.sample_depends_on = [], this.sample_is_depended_on = [], 
this.sample_has_redundancy = [];
for (var r = 0; r < i; r++) e = t.readUint8(), this.is_leading[r] = e >> 6, this.sample_depends_on[r] = e >> 4 & 3, 
this.sample_is_depended_on[r] = e >> 2 & 3, this.sample_has_redundancy[r] = 3 & e;
}), p.createFullBoxCtor("senc"), p.createFullBoxCtor("sgpd", function(t) {
this.grouping_type = t.readString(4), n.debug("BoxParser", "Found Sample Groups of type " + this.grouping_type), 
1 === this.version ? this.default_length = t.readUint32() : this.default_length = 0, 
this.version >= 2 && (this.default_group_description_index = t.readUint32()), this.entries = [];
for (var e = t.readUint32(), i = 0; i < e; i++) {
var r;
r = p[this.grouping_type + "SampleGroupEntry"] ? new p[this.grouping_type + "SampleGroupEntry"](this.grouping_type) : new p.SampleGroupEntry(this.grouping_type), 
this.entries.push(r), 1 === this.version && 0 === this.default_length ? r.description_length = t.readUint32() : r.description_length = this.default_length, 
r.write === p.SampleGroupEntry.prototype.write && (n.info("BoxParser", "SampleGroup for type " + this.grouping_type + " writing not yet implemented, keeping unparsed data in memory for later write"), 
r.data = t.readUint8Array(r.description_length), t.position -= r.description_length), 
r.parse(t);
}
}), p.createFullBoxCtor("sidx", function(t) {
this.reference_ID = t.readUint32(), this.timescale = t.readUint32(), 0 === this.version ? (this.earliest_presentation_time = t.readUint32(), 
this.first_offset = t.readUint32()) : (this.earliest_presentation_time = t.readUint64(), 
this.first_offset = t.readUint64()), t.readUint16(), this.references = [];
for (var e = t.readUint16(), i = 0; i < e; i++) {
var r = {};
this.references.push(r);
var s = t.readUint32();
r.reference_type = s >> 31 & 1, r.referenced_size = 2147483647 & s, r.subsegment_duration = t.readUint32(), 
s = t.readUint32(), r.starts_with_SAP = s >> 31 & 1, r.SAP_type = s >> 28 & 7, r.SAP_delta_time = 268435455 & s;
}
}), p.SingleItemTypeReferenceBox = function(t, e, i, r) {
p.Box.call(this, t, e), this.hdr_size = i, this.start = r;
}, p.SingleItemTypeReferenceBox.prototype = new p.Box, p.SingleItemTypeReferenceBox.prototype.parse = function(t) {
this.from_item_ID = t.readUint16();
var e = t.readUint16();
this.references = [];
for (var i = 0; i < e; i++) this.references[i] = {}, this.references[i].to_item_ID = t.readUint16();
}, p.SingleItemTypeReferenceBoxLarge = function(t, e, i, r) {
p.Box.call(this, t, e), this.hdr_size = i, this.start = r;
}, p.SingleItemTypeReferenceBoxLarge.prototype = new p.Box, p.SingleItemTypeReferenceBoxLarge.prototype.parse = function(t) {
this.from_item_ID = t.readUint32();
var e = t.readUint16();
this.references = [];
for (var i = 0; i < e; i++) this.references[i] = {}, this.references[i].to_item_ID = t.readUint32();
}, p.createFullBoxCtor("SmDm", function(t) {
this.primaryRChromaticity_x = t.readUint16(), this.primaryRChromaticity_y = t.readUint16(), 
this.primaryGChromaticity_x = t.readUint16(), this.primaryGChromaticity_y = t.readUint16(), 
this.primaryBChromaticity_x = t.readUint16(), this.primaryBChromaticity_y = t.readUint16(), 
this.whitePointChromaticity_x = t.readUint16(), this.whitePointChromaticity_y = t.readUint16(), 
this.luminanceMax = t.readUint32(), this.luminanceMin = t.readUint32();
}), p.createFullBoxCtor("smhd", function(t) {
this.balance = t.readUint16(), t.readUint16();
}), p.createFullBoxCtor("ssix", function(t) {
this.subsegments = [];
for (var e = t.readUint32(), i = 0; i < e; i++) {
var r = {};
this.subsegments.push(r), r.ranges = [];
for (var s = t.readUint32(), n = 0; n < s; n++) {
var a = {};
r.ranges.push(a), a.level = t.readUint8(), a.range_size = t.readUint24();
}
}
}), p.createFullBoxCtor("stco", function(t) {
var e;
if (e = t.readUint32(), this.chunk_offsets = [], 0 === this.version) for (var i = 0; i < e; i++) this.chunk_offsets.push(t.readUint32());
}), p.createFullBoxCtor("stdp", function(t) {
var e = (this.size - this.hdr_size) / 2;
this.priority = [];
for (var i = 0; i < e; i++) this.priority[i] = t.readUint16();
}), p.createFullBoxCtor("sthd"), p.createFullBoxCtor("stri", function(t) {
this.switch_group = t.readUint16(), this.alternate_group = t.readUint16(), this.sub_track_id = t.readUint32();
var e = (this.size - this.hdr_size - 8) / 4;
this.attribute_list = [];
for (var i = 0; i < e; i++) this.attribute_list[i] = t.readUint32();
}), p.createFullBoxCtor("stsc", function(t) {
var e, i;
if (e = t.readUint32(), this.first_chunk = [], this.samples_per_chunk = [], this.sample_description_index = [], 
0 === this.version) for (i = 0; i < e; i++) this.first_chunk.push(t.readUint32()), 
this.samples_per_chunk.push(t.readUint32()), this.sample_description_index.push(t.readUint32());
}), p.createFullBoxCtor("stsd", function(t) {
var e, i, r, s;
for (this.entries = [], r = t.readUint32(), e = 1; e <= r; e++) {
if ((i = p.parseOneBox(t, !0, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
p[i.type + "SampleEntry"] ? ((s = new p[i.type + "SampleEntry"](i.size)).hdr_size = i.hdr_size, 
s.start = i.start) : (n.warn("BoxParser", "Unknown sample entry type: " + i.type), 
s = new p.SampleEntry(i.type, i.size, i.hdr_size, i.start)), s.write === p.SampleEntry.prototype.write && (n.info("BoxParser", "SampleEntry " + s.type + " box writing not yet implemented, keeping unparsed data in memory for later write"), 
s.parseDataAndRewind(t)), s.parse(t), this.entries.push(s);
}
}), p.createFullBoxCtor("stsg", function(t) {
this.grouping_type = t.readUint32();
var e = t.readUint16();
this.group_description_index = [];
for (var i = 0; i < e; i++) this.group_description_index[i] = t.readUint32();
}), p.createFullBoxCtor("stsh", function(t) {
var e, i;
if (e = t.readUint32(), this.shadowed_sample_numbers = [], this.sync_sample_numbers = [], 
0 === this.version) for (i = 0; i < e; i++) this.shadowed_sample_numbers.push(t.readUint32()), 
this.sync_sample_numbers.push(t.readUint32());
}), p.createFullBoxCtor("stss", function(t) {
var e, i;
if (i = t.readUint32(), 0 === this.version) for (this.sample_numbers = [], e = 0; e < i; e++) this.sample_numbers.push(t.readUint32());
}), p.createFullBoxCtor("stsz", function(t) {
var e;
if (this.sample_sizes = [], 0 === this.version) for (this.sample_size = t.readUint32(), 
this.sample_count = t.readUint32(), e = 0; e < this.sample_count; e++) 0 === this.sample_size ? this.sample_sizes.push(t.readUint32()) : this.sample_sizes[e] = this.sample_size;
}), p.createFullBoxCtor("stts", function(t) {
var e, i, r;
if (e = t.readUint32(), this.sample_counts = [], this.sample_deltas = [], 0 === this.version) for (i = 0; i < e; i++) this.sample_counts.push(t.readUint32()), 
(r = t.readInt32()) < 0 && (n.warn("BoxParser", "File uses negative stts sample delta, using value 1 instead, sync may be lost!"), 
r = 1), this.sample_deltas.push(r);
}), p.createFullBoxCtor("stvi", function(t) {
var e = t.readUint32();
this.single_view_allowed = 3 & e, this.stereo_scheme = t.readUint32();
var i, r, s = t.readUint32();
for (this.stereo_indication_type = t.readString(s), this.boxes = []; t.getPosition() < this.start + this.size; ) {
if ((i = p.parseOneBox(t, !1, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
r = i.box, this.boxes.push(r), this[r.type] = r;
}
}), p.createBoxCtor("styp", function(t) {
p.ftypBox.prototype.parse.call(this, t);
}), p.createFullBoxCtor("stz2", function(t) {
var e, i;
if (this.sample_sizes = [], 0 === this.version) if (this.reserved = t.readUint24(), 
this.field_size = t.readUint8(), i = t.readUint32(), 4 === this.field_size) for (e = 0; e < i; e += 2) {
var r = t.readUint8();
this.sample_sizes[e] = r >> 4 & 15, this.sample_sizes[e + 1] = 15 & r;
} else if (8 === this.field_size) for (e = 0; e < i; e++) this.sample_sizes[e] = t.readUint8(); else if (16 === this.field_size) for (e = 0; e < i; e++) this.sample_sizes[e] = t.readUint16(); else n.error("BoxParser", "Error in length field in stz2 box");
}), p.createFullBoxCtor("subs", function(t) {
var e, i, r, s;
for (r = t.readUint32(), this.entries = [], e = 0; e < r; e++) {
var n = {};
if (this.entries[e] = n, n.sample_delta = t.readUint32(), n.subsamples = [], (s = t.readUint16()) > 0) for (i = 0; i < s; i++) {
var a = {};
n.subsamples.push(a), 1 == this.version ? a.size = t.readUint32() : a.size = t.readUint16(), 
a.priority = t.readUint8(), a.discardable = t.readUint8(), a.codec_specific_parameters = t.readUint32();
}
}
}), p.createFullBoxCtor("tenc", function(t) {
if (t.readUint8(), 0 === this.version) t.readUint8(); else {
var e = t.readUint8();
this.default_crypt_byte_block = e >> 4 & 15, this.default_skip_byte_block = 15 & e;
}
this.default_isProtected = t.readUint8(), this.default_Per_Sample_IV_Size = t.readUint8(), 
this.default_KID = p.parseHex16(t), 1 === this.default_isProtected && 0 === this.default_Per_Sample_IV_Size && (this.default_constant_IV_size = t.readUint8(), 
this.default_constant_IV = t.readUint8Array(this.default_constant_IV_size));
}), p.createFullBoxCtor("tfdt", function(t) {
1 == this.version ? this.baseMediaDecodeTime = t.readUint64() : this.baseMediaDecodeTime = t.readUint32();
}), p.createFullBoxCtor("tfhd", function(t) {
var e = 0;
this.track_id = t.readUint32(), this.size - this.hdr_size > e && this.flags & p.TFHD_FLAG_BASE_DATA_OFFSET ? (this.base_data_offset = t.readUint64(), 
e += 8) : this.base_data_offset = 0, this.size - this.hdr_size > e && this.flags & p.TFHD_FLAG_SAMPLE_DESC ? (this.default_sample_description_index = t.readUint32(), 
e += 4) : this.default_sample_description_index = 0, this.size - this.hdr_size > e && this.flags & p.TFHD_FLAG_SAMPLE_DUR ? (this.default_sample_duration = t.readUint32(), 
e += 4) : this.default_sample_duration = 0, this.size - this.hdr_size > e && this.flags & p.TFHD_FLAG_SAMPLE_SIZE ? (this.default_sample_size = t.readUint32(), 
e += 4) : this.default_sample_size = 0, this.size - this.hdr_size > e && this.flags & p.TFHD_FLAG_SAMPLE_FLAGS ? (this.default_sample_flags = t.readUint32(), 
e += 4) : this.default_sample_flags = 0;
}), p.createFullBoxCtor("tfra", function(t) {
this.track_ID = t.readUint32(), t.readUint24();
var e = t.readUint8();
this.length_size_of_traf_num = e >> 4 & 3, this.length_size_of_trun_num = e >> 2 & 3, 
this.length_size_of_sample_num = 3 & e, this.entries = [];
for (var i = t.readUint32(), r = 0; r < i; r++) 1 === this.version ? (this.time = t.readUint64(), 
this.moof_offset = t.readUint64()) : (this.time = t.readUint32(), this.moof_offset = t.readUint32()), 
this.traf_number = t["readUint" + 8 * (this.length_size_of_traf_num + 1)](), this.trun_number = t["readUint" + 8 * (this.length_size_of_trun_num + 1)](), 
this.sample_number = t["readUint" + 8 * (this.length_size_of_sample_num + 1)]();
}), p.createFullBoxCtor("tkhd", function(t) {
1 == this.version ? (this.creation_time = t.readUint64(), this.modification_time = t.readUint64(), 
this.track_id = t.readUint32(), t.readUint32(), this.duration = t.readUint64()) : (this.creation_time = t.readUint32(), 
this.modification_time = t.readUint32(), this.track_id = t.readUint32(), t.readUint32(), 
this.duration = t.readUint32()), t.readUint32Array(2), this.layer = t.readInt16(), 
this.alternate_group = t.readInt16(), this.volume = t.readInt16() >> 8, t.readUint16(), 
this.matrix = t.readInt32Array(9), this.width = t.readUint32(), this.height = t.readUint32();
}), p.createBoxCtor("tmax", function(t) {
this.time = t.readUint32();
}), p.createBoxCtor("tmin", function(t) {
this.time = t.readUint32();
}), p.createBoxCtor("totl", function(t) {
this.bytessent = t.readUint32();
}), p.createBoxCtor("tpay", function(t) {
this.bytessent = t.readUint32();
}), p.createBoxCtor("tpyl", function(t) {
this.bytessent = t.readUint64();
}), p.TrackGroupTypeBox.prototype.parse = function(t) {
this.parseFullHeader(t), this.track_group_id = t.readUint32();
}, p.createTrackGroupCtor("msrc"), p.TrackReferenceTypeBox = function(t, e, i, r) {
p.Box.call(this, t, e), this.hdr_size = i, this.start = r;
}, p.TrackReferenceTypeBox.prototype = new p.Box, p.TrackReferenceTypeBox.prototype.parse = function(t) {
this.track_ids = t.readUint32Array((this.size - this.hdr_size) / 4);
}, p.trefBox.prototype.parse = function(t) {
for (var e, i; t.getPosition() < this.start + this.size; ) {
if ((e = p.parseOneBox(t, !0, this.size - (t.getPosition() - this.start))).code !== p.OK) return;
(i = new p.TrackReferenceTypeBox(e.type, e.size, e.hdr_size, e.start)).write === p.Box.prototype.write && "mdat" !== i.type && (n.info("BoxParser", "TrackReference " + i.type + " box writing not yet implemented, keeping unparsed data in memory for later write"), 
i.parseDataAndRewind(t)), i.parse(t), this.boxes.push(i);
}
}, p.createFullBoxCtor("trep", function(t) {
for (this.track_ID = t.readUint32(), this.boxes = []; t.getPosition() < this.start + this.size; ) {
if (ret = p.parseOneBox(t, !1, this.size - (t.getPosition() - this.start)), ret.code !== p.OK) return;
box = ret.box, this.boxes.push(box);
}
}), p.createFullBoxCtor("trex", function(t) {
this.track_id = t.readUint32(), this.default_sample_description_index = t.readUint32(), 
this.default_sample_duration = t.readUint32(), this.default_sample_size = t.readUint32(), 
this.default_sample_flags = t.readUint32();
}), p.createBoxCtor("trpy", function(t) {
this.bytessent = t.readUint64();
}), p.createFullBoxCtor("trun", function(t) {
var e = 0;
if (this.sample_count = t.readUint32(), e += 4, this.size - this.hdr_size > e && this.flags & p.TRUN_FLAGS_DATA_OFFSET ? (this.data_offset = t.readInt32(), 
e += 4) : this.data_offset = 0, this.size - this.hdr_size > e && this.flags & p.TRUN_FLAGS_FIRST_FLAG ? (this.first_sample_flags = t.readUint32(), 
e += 4) : this.first_sample_flags = 0, this.sample_duration = [], this.sample_size = [], 
this.sample_flags = [], this.sample_composition_time_offset = [], this.size - this.hdr_size > e) for (var i = 0; i < this.sample_count; i++) this.flags & p.TRUN_FLAGS_DURATION && (this.sample_duration[i] = t.readUint32()), 
this.flags & p.TRUN_FLAGS_SIZE && (this.sample_size[i] = t.readUint32()), this.flags & p.TRUN_FLAGS_FLAGS && (this.sample_flags[i] = t.readUint32()), 
this.flags & p.TRUN_FLAGS_CTS_OFFSET && (0 === this.version ? this.sample_composition_time_offset[i] = t.readUint32() : this.sample_composition_time_offset[i] = t.readInt32());
}), p.createFullBoxCtor("tsel", function(t) {
this.switch_group = t.readUint32();
var e = (this.size - this.hdr_size - 4) / 4;
this.attribute_list = [];
for (var i = 0; i < e; i++) this.attribute_list[i] = t.readUint32();
}), p.createFullBoxCtor("txtC", function(t) {
this.config = t.readCString();
}), p.createBoxCtor("tyco", function(t) {
var e = (this.size - this.hdr_size) / 4;
this.compatible_brands = [];
for (var i = 0; i < e; i++) this.compatible_brands[i] = t.readString(4);
}), p.createFullBoxCtor("udes", function(t) {
this.lang = t.readCString(), this.name = t.readCString(), this.description = t.readCString(), 
this.tags = t.readCString();
}), p.createFullBoxCtor("uncC", function(t) {
var e;
if (this.profile = t.readUint32(), 1 == this.version) ; else if (0 == this.version) {
for (this.component_count = t.readUint32(), this.component_index = [], this.component_bit_depth_minus_one = [], 
this.component_format = [], this.component_align_size = [], e = 0; e < this.component_count; e++) this.component_index.push(t.readUint16()), 
this.component_bit_depth_minus_one.push(t.readUint8()), this.component_format.push(t.readUint8()), 
this.component_align_size.push(t.readUint8());
this.sampling_type = t.readUint8(), this.interleave_type = t.readUint8(), this.block_size = t.readUint8();
var i = t.readUint8();
this.component_little_endian = i >> 7 & 1, this.block_pad_lsb = i >> 6 & 1, this.block_little_endian = i >> 5 & 1, 
this.block_reversed = i >> 4 & 1, this.pad_unknown = i >> 3 & 1, this.pixel_size = t.readUint32(), 
this.row_align_size = t.readUint32(), this.tile_align_size = t.readUint32(), this.num_tile_cols_minus_one = t.readUint32(), 
this.num_tile_rows_minus_one = t.readUint32();
}
}), p.createFullBoxCtor("url ", function(t) {
1 !== this.flags && (this.location = t.readCString());
}), p.createFullBoxCtor("urn ", function(t) {
this.name = t.readCString(), this.size - this.hdr_size - this.name.length - 1 > 0 && (this.location = t.readCString());
}), p.createUUIDBox("a5d40b30e81411ddba2f0800200c9a66", !0, !1, function(t) {
this.LiveServerManifest = t.readString(this.size - this.hdr_size).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}), p.createUUIDBox("d08a4f1810f34a82b6c832d8aba183d3", !0, !1, function(t) {
this.system_id = p.parseHex16(t);
var e = t.readUint32();
e > 0 && (this.data = t.readUint8Array(e));
}), p.createUUIDBox("a2394f525a9b4f14a2446c427c648df4", !0, !1), p.createUUIDBox("8974dbce7be74c5184f97148f9882554", !0, !1, function(t) {
this.default_AlgorithmID = t.readUint24(), this.default_IV_size = t.readUint8(), 
this.default_KID = p.parseHex16(t);
}), p.createUUIDBox("d4807ef2ca3946958e5426cb9e46a79f", !0, !1, function(t) {
this.fragment_count = t.readUint8(), this.entries = [];
for (var e = 0; e < this.fragment_count; e++) {
var i = {}, r = 0, s = 0;
1 === this.version ? (r = t.readUint64(), s = t.readUint64()) : (r = t.readUint32(), 
s = t.readUint32()), i.absolute_time = r, i.absolute_duration = s, this.entries.push(i);
}
}), p.createUUIDBox("6d1d9b0542d544e680e2141daff757b2", !0, !1, function(t) {
1 === this.version ? (this.absolute_time = t.readUint64(), this.duration = t.readUint64()) : (this.absolute_time = t.readUint32(), 
this.duration = t.readUint32());
}), p.createFullBoxCtor("vmhd", function(t) {
this.graphicsmode = t.readUint16(), this.opcolor = t.readUint16Array(3);
}), p.createFullBoxCtor("vpcC", function(t) {
var e;
1 === this.version ? (this.profile = t.readUint8(), this.level = t.readUint8(), 
e = t.readUint8(), this.bitDepth = e >> 4, this.chromaSubsampling = e >> 1 & 7, 
this.videoFullRangeFlag = 1 & e, this.colourPrimaries = t.readUint8(), this.transferCharacteristics = t.readUint8(), 
this.matrixCoefficients = t.readUint8(), this.codecIntializationDataSize = t.readUint16(), 
this.codecIntializationData = t.readUint8Array(this.codecIntializationDataSize)) : (this.profile = t.readUint8(), 
this.level = t.readUint8(), e = t.readUint8(), this.bitDepth = e >> 4 & 15, this.colorSpace = 15 & e, 
e = t.readUint8(), this.chromaSubsampling = e >> 4 & 15, this.transferFunction = e >> 1 & 7, 
this.videoFullRangeFlag = 1 & e, this.codecIntializationDataSize = t.readUint16(), 
this.codecIntializationData = t.readUint8Array(this.codecIntializationDataSize));
}), p.createBoxCtor("vttC", function(t) {
this.text = t.readString(this.size - this.hdr_size);
}), p.createFullBoxCtor("vvcC", function(t) {
var e, i, r = {
held_bits: void 0,
num_held_bits: 0,
stream_read_1_bytes: function(t) {
this.held_bits = t.readUint8(), this.num_held_bits = 8;
},
stream_read_2_bytes: function(t) {
this.held_bits = t.readUint16(), this.num_held_bits = 16;
},
extract_bits: function(t) {
var e = this.held_bits >> this.num_held_bits - t & (1 << t) - 1;
return this.num_held_bits -= t, e;
}
};
if (r.stream_read_1_bytes(t), r.extract_bits(5), this.lengthSizeMinusOne = r.extract_bits(2), 
this.ptl_present_flag = r.extract_bits(1), this.ptl_present_flag) {
if (r.stream_read_2_bytes(t), this.ols_idx = r.extract_bits(9), this.num_sublayers = r.extract_bits(3), 
this.constant_frame_rate = r.extract_bits(2), this.chroma_format_idc = r.extract_bits(2), 
r.stream_read_1_bytes(t), this.bit_depth_minus8 = r.extract_bits(3), r.extract_bits(5), 
r.stream_read_2_bytes(t), r.extract_bits(2), this.num_bytes_constraint_info = r.extract_bits(6), 
this.general_profile_idc = r.extract_bits(7), this.general_tier_flag = r.extract_bits(1), 
this.general_level_idc = t.readUint8(), r.stream_read_1_bytes(t), this.ptl_frame_only_constraint_flag = r.extract_bits(1), 
this.ptl_multilayer_enabled_flag = r.extract_bits(1), this.general_constraint_info = new Uint8Array(this.num_bytes_constraint_info), 
this.num_bytes_constraint_info) {
for (e = 0; e < this.num_bytes_constraint_info - 1; e++) {
var s = r.extract_bits(6);
r.stream_read_1_bytes(t);
var n = r.extract_bits(2);
this.general_constraint_info[e] = s << 2 | n;
}
this.general_constraint_info[this.num_bytes_constraint_info - 1] = r.extract_bits(6);
} else r.extract_bits(6);
if (this.num_sublayers > 1) {
for (r.stream_read_1_bytes(t), this.ptl_sublayer_present_mask = 0, i = this.num_sublayers - 2; i >= 0; --i) {
var a = r.extract_bits(1);
this.ptl_sublayer_present_mask |= a << i;
}
for (i = this.num_sublayers; i <= 8 && this.num_sublayers > 1; ++i) r.extract_bits(1);
for (this.sublayer_level_idc = [], i = this.num_sublayers - 2; i >= 0; --i) this.ptl_sublayer_present_mask & 1 << i && (this.sublayer_level_idc[i] = t.readUint8());
}
if (this.ptl_num_sub_profiles = t.readUint8(), this.general_sub_profile_idc = [], 
this.ptl_num_sub_profiles) for (e = 0; e < this.ptl_num_sub_profiles; e++) this.general_sub_profile_idc.push(t.readUint32());
this.max_picture_width = t.readUint16(), this.max_picture_height = t.readUint16(), 
this.avg_frame_rate = t.readUint16();
}
this.nalu_arrays = [];
var o = t.readUint8();
for (e = 0; e < o; e++) {
var h = [];
this.nalu_arrays.push(h), r.stream_read_1_bytes(t), h.completeness = r.extract_bits(1), 
r.extract_bits(2), h.nalu_type = r.extract_bits(5);
var l = 1;
for (13 != h.nalu_type && 12 != h.nalu_type && (l = t.readUint16()), i = 0; i < l; i++) {
var d = t.readUint16();
h.push({
data: t.readUint8Array(d),
length: d
});
}
}
}), p.createFullBoxCtor("vvnC", function(t) {
var e = strm.readUint8();
this.lengthSizeMinusOne = 3 & e;
}), p.SampleEntry.prototype.isVideo = function() {
return !1;
}, p.SampleEntry.prototype.isAudio = function() {
return !1;
}, p.SampleEntry.prototype.isSubtitle = function() {
return !1;
}, p.SampleEntry.prototype.isMetadata = function() {
return !1;
}, p.SampleEntry.prototype.isHint = function() {
return !1;
}, p.SampleEntry.prototype.getCodec = function() {
return this.type.replace(".", "");
}, p.SampleEntry.prototype.getWidth = function() {
return "";
}, p.SampleEntry.prototype.getHeight = function() {
return "";
}, p.SampleEntry.prototype.getChannelCount = function() {
return "";
}, p.SampleEntry.prototype.getSampleRate = function() {
return "";
}, p.SampleEntry.prototype.getSampleSize = function() {
return "";
}, p.VisualSampleEntry.prototype.isVideo = function() {
return !0;
}, p.VisualSampleEntry.prototype.getWidth = function() {
return this.width;
}, p.VisualSampleEntry.prototype.getHeight = function() {
return this.height;
}, p.AudioSampleEntry.prototype.isAudio = function() {
return !0;
}, p.AudioSampleEntry.prototype.getChannelCount = function() {
return this.channel_count;
}, p.AudioSampleEntry.prototype.getSampleRate = function() {
return this.samplerate;
}, p.AudioSampleEntry.prototype.getSampleSize = function() {
return this.samplesize;
}, p.SubtitleSampleEntry.prototype.isSubtitle = function() {
return !0;
}, p.MetadataSampleEntry.prototype.isMetadata = function() {
return !0;
}, p.decimalToHex = function(t, e) {
var i = Number(t).toString(16);
for (e = e ?? (e = 2); i.length < e; ) i = "0" + i;
return i;
}, p.avc1SampleEntry.prototype.getCodec = p.avc2SampleEntry.prototype.getCodec = p.avc3SampleEntry.prototype.getCodec = p.avc4SampleEntry.prototype.getCodec = function() {
var t = p.SampleEntry.prototype.getCodec.call(this);
return this.avcC ? t + "." + p.decimalToHex(this.avcC.AVCProfileIndication) + p.decimalToHex(this.avcC.profile_compatibility) + p.decimalToHex(this.avcC.AVCLevelIndication) : t;
}, p.hev1SampleEntry.prototype.getCodec = p.hvc1SampleEntry.prototype.getCodec = function() {
var t, e = p.SampleEntry.prototype.getCodec.call(this);
if (this.hvcC) {
switch (e += ".", this.hvcC.general_profile_space) {
case 0:
e += "";
break;

case 1:
e += "A";
break;

case 2:
e += "B";
break;

case 3:
e += "C";
}
e += this.hvcC.general_profile_idc, e += ".";
var i = this.hvcC.general_profile_compatibility, r = 0;
for (t = 0; t < 32 && (r |= 1 & i, 31 != t); t++) r <<= 1, i >>= 1;
e += p.decimalToHex(r, 0), e += ".", 0 === this.hvcC.general_tier_flag ? e += "L" : e += "H", 
e += this.hvcC.general_level_idc;
var s = !1, n = "";
for (t = 5; t >= 0; t--) (this.hvcC.general_constraint_indicator[t] || s) && (n = "." + p.decimalToHex(this.hvcC.general_constraint_indicator[t], 0) + n, 
s = !0);
e += n;
}
return e;
}, p.vvc1SampleEntry.prototype.getCodec = p.vvi1SampleEntry.prototype.getCodec = function() {
var t, e = p.SampleEntry.prototype.getCodec.call(this);
if (this.vvcC) {
e += "." + this.vvcC.general_profile_idc, this.vvcC.general_tier_flag ? e += ".H" : e += ".L", 
e += this.vvcC.general_level_idc;
var i = "";
if (this.vvcC.general_constraint_info) {
var r, s = [], n = 0;
for (n |= this.vvcC.ptl_frame_only_constraint << 7, n |= this.vvcC.ptl_multilayer_enabled << 6, 
t = 0; t < this.vvcC.general_constraint_info.length; ++t) n |= this.vvcC.general_constraint_info[t] >> 2 & 63, 
s.push(n), n && (r = t), n = this.vvcC.general_constraint_info[t] >> 2 & 3;
if (void 0 === r) i = ".CA"; else {
i = ".C";
var a = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", o = 0, h = 0;
for (t = 0; t <= r; ++t) for (o = o << 8 | s[t], h += 8; h >= 5; ) {
i += a[o >> h - 5 & 31], o &= (1 << (h -= 5)) - 1;
}
h && (i += a[31 & (o <<= 5 - h)]);
}
}
e += i;
}
return e;
}, p.mp4aSampleEntry.prototype.getCodec = function() {
var t = p.SampleEntry.prototype.getCodec.call(this);
if (this.esds && this.esds.esd) {
var e = this.esds.esd.getOTI(), i = this.esds.esd.getAudioConfig();
return t + "." + p.decimalToHex(e) + (i ? "." + i : "");
}
return t;
}, p.stxtSampleEntry.prototype.getCodec = function() {
var t = p.SampleEntry.prototype.getCodec.call(this);
return this.mime_format ? t + "." + this.mime_format : t;
}, p.vp08SampleEntry.prototype.getCodec = p.vp09SampleEntry.prototype.getCodec = function() {
var t = p.SampleEntry.prototype.getCodec.call(this), e = this.vpcC.level;
0 == e && (e = "00");
var i = this.vpcC.bitDepth;
return 8 == i && (i = "08"), t + ".0" + this.vpcC.profile + "." + e + "." + i;
}, p.av01SampleEntry.prototype.getCodec = function() {
var t, e = p.SampleEntry.prototype.getCodec.call(this), i = this.av1C.seq_level_idx_0;
return i < 10 && (i = "0" + i), 2 === this.av1C.seq_profile && 1 === this.av1C.high_bitdepth ? t = 1 === this.av1C.twelve_bit ? "12" : "10" : this.av1C.seq_profile <= 2 && (t = 1 === this.av1C.high_bitdepth ? "10" : "08"), 
e + "." + this.av1C.seq_profile + "." + i + (this.av1C.seq_tier_0 ? "H" : "M") + "." + t;
}, p.Box.prototype.writeHeader = function(t, e) {
this.size += 8, this.size > h && (this.size += 8), "uuid" === this.type && (this.size += 16), 
n.debug("BoxWriter", "Writing box " + this.type + " of size: " + this.size + " at position " + t.getPosition() + (e || "")), 
this.size > h ? t.writeUint32(1) : (this.sizePosition = t.getPosition(), t.writeUint32(this.size)), 
t.writeString(this.type, null, 4), "uuid" === this.type && t.writeUint8Array(this.uuid), 
this.size > h && t.writeUint64(this.size);
}, p.FullBox.prototype.writeHeader = function(t) {
this.size += 4, p.Box.prototype.writeHeader.call(this, t, " v=" + this.version + " f=" + this.flags), 
t.writeUint8(this.version), t.writeUint24(this.flags);
}, p.Box.prototype.write = function(t) {
"mdat" === this.type ? this.data && (this.size = this.data.length, this.writeHeader(t), 
t.writeUint8Array(this.data)) : (this.size = this.data ? this.data.length : 0, this.writeHeader(t), 
this.data && t.writeUint8Array(this.data));
}, p.ContainerBox.prototype.write = function(t) {
this.size = 0, this.writeHeader(t);
for (var e = 0; e < this.boxes.length; e++) this.boxes[e] && (this.boxes[e].write(t), 
this.size += this.boxes[e].size);
n.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size), 
t.adjustUint32(this.sizePosition, this.size);
}, p.TrackReferenceTypeBox.prototype.write = function(t) {
this.size = 4 * this.track_ids.length, this.writeHeader(t), t.writeUint32Array(this.track_ids);
}, p.avcCBox.prototype.write = function(t) {
var e;
for (this.size = 7, e = 0; e < this.SPS.length; e++) this.size += 2 + this.SPS[e].length;
for (e = 0; e < this.PPS.length; e++) this.size += 2 + this.PPS[e].length;
for (this.ext && (this.size += this.ext.length), this.writeHeader(t), t.writeUint8(this.configurationVersion), 
t.writeUint8(this.AVCProfileIndication), t.writeUint8(this.profile_compatibility), 
t.writeUint8(this.AVCLevelIndication), t.writeUint8(this.lengthSizeMinusOne + 252), 
t.writeUint8(this.SPS.length + 224), e = 0; e < this.SPS.length; e++) t.writeUint16(this.SPS[e].length), 
t.writeUint8Array(this.SPS[e].nalu);
for (t.writeUint8(this.PPS.length), e = 0; e < this.PPS.length; e++) t.writeUint16(this.PPS[e].length), 
t.writeUint8Array(this.PPS[e].nalu);
this.ext && t.writeUint8Array(this.ext);
}, p.co64Box.prototype.write = function(t) {
var e;
for (this.version = 0, this.flags = 0, this.size = 4 + 8 * this.chunk_offsets.length, 
this.writeHeader(t), t.writeUint32(this.chunk_offsets.length), e = 0; e < this.chunk_offsets.length; e++) t.writeUint64(this.chunk_offsets[e]);
}, p.cslgBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 20, this.writeHeader(t), t.writeInt32(this.compositionToDTSShift), 
t.writeInt32(this.leastDecodeToDisplayDelta), t.writeInt32(this.greatestDecodeToDisplayDelta), 
t.writeInt32(this.compositionStartTime), t.writeInt32(this.compositionEndTime);
}, p.cttsBox.prototype.write = function(t) {
var e;
for (this.version = 0, this.flags = 0, this.size = 4 + 8 * this.sample_counts.length, 
this.writeHeader(t), t.writeUint32(this.sample_counts.length), e = 0; e < this.sample_counts.length; e++) t.writeUint32(this.sample_counts[e]), 
1 === this.version ? t.writeInt32(this.sample_offsets[e]) : t.writeUint32(this.sample_offsets[e]);
}, p.drefBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 4, this.writeHeader(t), t.writeUint32(this.entries.length);
for (var e = 0; e < this.entries.length; e++) this.entries[e].write(t), this.size += this.entries[e].size;
n.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size), 
t.adjustUint32(this.sizePosition, this.size);
}, p.elngBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = this.extended_language.length, this.writeHeader(t), 
t.writeString(this.extended_language);
}, p.elstBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 4 + 12 * this.entries.length, this.writeHeader(t), 
t.writeUint32(this.entries.length);
for (var e = 0; e < this.entries.length; e++) {
var i = this.entries[e];
t.writeUint32(i.segment_duration), t.writeInt32(i.media_time), t.writeInt16(i.media_rate_integer), 
t.writeInt16(i.media_rate_fraction);
}
}, p.emsgBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 16 + this.message_data.length + (this.scheme_id_uri.length + 1) + (this.value.length + 1), 
this.writeHeader(t), t.writeCString(this.scheme_id_uri), t.writeCString(this.value), 
t.writeUint32(this.timescale), t.writeUint32(this.presentation_time_delta), t.writeUint32(this.event_duration), 
t.writeUint32(this.id), t.writeUint8Array(this.message_data);
}, p.ftypBox.prototype.write = function(t) {
this.size = 8 + 4 * this.compatible_brands.length, this.writeHeader(t), t.writeString(this.major_brand, null, 4), 
t.writeUint32(this.minor_version);
for (var e = 0; e < this.compatible_brands.length; e++) t.writeString(this.compatible_brands[e], null, 4);
}, p.hdlrBox.prototype.write = function(t) {
this.size = 20 + this.name.length + 1, this.version = 0, this.flags = 0, this.writeHeader(t), 
t.writeUint32(0), t.writeString(this.handler, null, 4), t.writeUint32(0), t.writeUint32(0), 
t.writeUint32(0), t.writeCString(this.name);
}, p.hvcCBox.prototype.write = function(t) {
var e, i;
for (this.size = 23, e = 0; e < this.nalu_arrays.length; e++) for (this.size += 3, 
i = 0; i < this.nalu_arrays[e].length; i++) this.size += 2 + this.nalu_arrays[e][i].data.length;
for (this.writeHeader(t), t.writeUint8(this.configurationVersion), t.writeUint8((this.general_profile_space << 6) + (this.general_tier_flag << 5) + this.general_profile_idc), 
t.writeUint32(this.general_profile_compatibility), t.writeUint8Array(this.general_constraint_indicator), 
t.writeUint8(this.general_level_idc), t.writeUint16(this.min_spatial_segmentation_idc + (15 << 24)), 
t.writeUint8(this.parallelismType + 252), t.writeUint8(this.chroma_format_idc + 252), 
t.writeUint8(this.bit_depth_luma_minus8 + 248), t.writeUint8(this.bit_depth_chroma_minus8 + 248), 
t.writeUint16(this.avgFrameRate), t.writeUint8((this.constantFrameRate << 6) + (this.numTemporalLayers << 3) + (this.temporalIdNested << 2) + this.lengthSizeMinusOne), 
t.writeUint8(this.nalu_arrays.length), e = 0; e < this.nalu_arrays.length; e++) for (t.writeUint8((this.nalu_arrays[e].completeness << 7) + this.nalu_arrays[e].nalu_type), 
t.writeUint16(this.nalu_arrays[e].length), i = 0; i < this.nalu_arrays[e].length; i++) t.writeUint16(this.nalu_arrays[e][i].data.length), 
t.writeUint8Array(this.nalu_arrays[e][i].data);
}, p.kindBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = this.schemeURI.length + 1 + (this.value.length + 1), 
this.writeHeader(t), t.writeCString(this.schemeURI), t.writeCString(this.value);
}, p.mdhdBox.prototype.write = function(t) {
this.size = 20, this.flags = 0, this.version = 0, this.writeHeader(t), t.writeUint32(this.creation_time), 
t.writeUint32(this.modification_time), t.writeUint32(this.timescale), t.writeUint32(this.duration), 
t.writeUint16(this.language), t.writeUint16(0);
}, p.mehdBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 4, this.writeHeader(t), t.writeUint32(this.fragment_duration);
}, p.mfhdBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 4, this.writeHeader(t), t.writeUint32(this.sequence_number);
}, p.mvhdBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 96, this.writeHeader(t), t.writeUint32(this.creation_time), 
t.writeUint32(this.modification_time), t.writeUint32(this.timescale), t.writeUint32(this.duration), 
t.writeUint32(this.rate), t.writeUint16(this.volume << 8), t.writeUint16(0), t.writeUint32(0), 
t.writeUint32(0), t.writeUint32Array(this.matrix), t.writeUint32(0), t.writeUint32(0), 
t.writeUint32(0), t.writeUint32(0), t.writeUint32(0), t.writeUint32(0), t.writeUint32(this.next_track_id);
}, p.SampleEntry.prototype.writeHeader = function(t) {
this.size = 8, p.Box.prototype.writeHeader.call(this, t), t.writeUint8(0), t.writeUint8(0), 
t.writeUint8(0), t.writeUint8(0), t.writeUint8(0), t.writeUint8(0), t.writeUint16(this.data_reference_index);
}, p.SampleEntry.prototype.writeFooter = function(t) {
for (var e = 0; e < this.boxes.length; e++) this.boxes[e].write(t), this.size += this.boxes[e].size;
n.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size), 
t.adjustUint32(this.sizePosition, this.size);
}, p.SampleEntry.prototype.write = function(t) {
this.writeHeader(t), t.writeUint8Array(this.data), this.size += this.data.length, 
n.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size), 
t.adjustUint32(this.sizePosition, this.size);
}, p.VisualSampleEntry.prototype.write = function(t) {
this.writeHeader(t), this.size += 70, t.writeUint16(0), t.writeUint16(0), t.writeUint32(0), 
t.writeUint32(0), t.writeUint32(0), t.writeUint16(this.width), t.writeUint16(this.height), 
t.writeUint32(this.horizresolution), t.writeUint32(this.vertresolution), t.writeUint32(0), 
t.writeUint16(this.frame_count), t.writeUint8(Math.min(31, this.compressorname.length)), 
t.writeString(this.compressorname, null, 31), t.writeUint16(this.depth), t.writeInt16(-1), 
this.writeFooter(t);
}, p.AudioSampleEntry.prototype.write = function(t) {
this.writeHeader(t), this.size += 20, t.writeUint32(0), t.writeUint32(0), t.writeUint16(this.channel_count), 
t.writeUint16(this.samplesize), t.writeUint16(0), t.writeUint16(0), t.writeUint32(this.samplerate << 16), 
this.writeFooter(t);
}, p.stppSampleEntry.prototype.write = function(t) {
this.writeHeader(t), this.size += this.namespace.length + 1 + this.schema_location.length + 1 + this.auxiliary_mime_types.length + 1, 
t.writeCString(this.namespace), t.writeCString(this.schema_location), t.writeCString(this.auxiliary_mime_types), 
this.writeFooter(t);
}, p.SampleGroupEntry.prototype.write = function(t) {
t.writeUint8Array(this.data);
}, p.sbgpBox.prototype.write = function(t) {
this.version = 1, this.flags = 0, this.size = 12 + 8 * this.entries.length, this.writeHeader(t), 
t.writeString(this.grouping_type, null, 4), t.writeUint32(this.grouping_type_parameter), 
t.writeUint32(this.entries.length);
for (var e = 0; e < this.entries.length; e++) {
var i = this.entries[e];
t.writeInt32(i.sample_count), t.writeInt32(i.group_description_index);
}
}, p.sgpdBox.prototype.write = function(t) {
var e, i;
for (this.flags = 0, this.size = 12, e = 0; e < this.entries.length; e++) i = this.entries[e], 
1 === this.version && (0 === this.default_length && (this.size += 4), this.size += i.data.length);
for (this.writeHeader(t), t.writeString(this.grouping_type, null, 4), 1 === this.version && t.writeUint32(this.default_length), 
this.version >= 2 && t.writeUint32(this.default_sample_description_index), t.writeUint32(this.entries.length), 
e = 0; e < this.entries.length; e++) i = this.entries[e], 1 === this.version && 0 === this.default_length && t.writeUint32(i.description_length), 
i.write(t);
}, p.sidxBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 20 + 12 * this.references.length, 
this.writeHeader(t), t.writeUint32(this.reference_ID), t.writeUint32(this.timescale), 
t.writeUint32(this.earliest_presentation_time), t.writeUint32(this.first_offset), 
t.writeUint16(0), t.writeUint16(this.references.length);
for (var e = 0; e < this.references.length; e++) {
var i = this.references[e];
t.writeUint32(i.reference_type << 31 | i.referenced_size), t.writeUint32(i.subsegment_duration), 
t.writeUint32(i.starts_with_SAP << 31 | i.SAP_type << 28 | i.SAP_delta_time);
}
}, p.smhdBox.prototype.write = function(t) {
this.version = 0, this.flags = 1, this.size = 4, this.writeHeader(t), t.writeUint16(this.balance), 
t.writeUint16(0);
}, p.stcoBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 4 + 4 * this.chunk_offsets.length, 
this.writeHeader(t), t.writeUint32(this.chunk_offsets.length), t.writeUint32Array(this.chunk_offsets);
}, p.stscBox.prototype.write = function(t) {
var e;
for (this.version = 0, this.flags = 0, this.size = 4 + 12 * this.first_chunk.length, 
this.writeHeader(t), t.writeUint32(this.first_chunk.length), e = 0; e < this.first_chunk.length; e++) t.writeUint32(this.first_chunk[e]), 
t.writeUint32(this.samples_per_chunk[e]), t.writeUint32(this.sample_description_index[e]);
}, p.stsdBox.prototype.write = function(t) {
var e;
for (this.version = 0, this.flags = 0, this.size = 0, this.writeHeader(t), t.writeUint32(this.entries.length), 
this.size += 4, e = 0; e < this.entries.length; e++) this.entries[e].write(t), this.size += this.entries[e].size;
n.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size), 
t.adjustUint32(this.sizePosition, this.size);
}, p.stshBox.prototype.write = function(t) {
var e;
for (this.version = 0, this.flags = 0, this.size = 4 + 8 * this.shadowed_sample_numbers.length, 
this.writeHeader(t), t.writeUint32(this.shadowed_sample_numbers.length), e = 0; e < this.shadowed_sample_numbers.length; e++) t.writeUint32(this.shadowed_sample_numbers[e]), 
t.writeUint32(this.sync_sample_numbers[e]);
}, p.stssBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 4 + 4 * this.sample_numbers.length, 
this.writeHeader(t), t.writeUint32(this.sample_numbers.length), t.writeUint32Array(this.sample_numbers);
}, p.stszBox.prototype.write = function(t) {
var e, i = !0;
if (this.version = 0, this.flags = 0, this.sample_sizes.length > 0) for (e = 0; e + 1 < this.sample_sizes.length; ) {
if (this.sample_sizes[e + 1] !== this.sample_sizes[0]) {
i = !1;
break;
}
e++;
} else i = !1;
this.size = 8, i || (this.size += 4 * this.sample_sizes.length), this.writeHeader(t), 
i ? t.writeUint32(this.sample_sizes[0]) : t.writeUint32(0), t.writeUint32(this.sample_sizes.length), 
i || t.writeUint32Array(this.sample_sizes);
}, p.sttsBox.prototype.write = function(t) {
var e;
for (this.version = 0, this.flags = 0, this.size = 4 + 8 * this.sample_counts.length, 
this.writeHeader(t), t.writeUint32(this.sample_counts.length), e = 0; e < this.sample_counts.length; e++) t.writeUint32(this.sample_counts[e]), 
t.writeUint32(this.sample_deltas[e]);
}, p.tfdtBox.prototype.write = function(t) {
var e = Math.pow(2, 32) - 1;
this.version = this.baseMediaDecodeTime > e ? 1 : 0, this.flags = 0, this.size = 4, 
1 === this.version && (this.size += 4), this.writeHeader(t), 1 === this.version ? t.writeUint64(this.baseMediaDecodeTime) : t.writeUint32(this.baseMediaDecodeTime);
}, p.tfhdBox.prototype.write = function(t) {
this.version = 0, this.size = 4, this.flags & p.TFHD_FLAG_BASE_DATA_OFFSET && (this.size += 8), 
this.flags & p.TFHD_FLAG_SAMPLE_DESC && (this.size += 4), this.flags & p.TFHD_FLAG_SAMPLE_DUR && (this.size += 4), 
this.flags & p.TFHD_FLAG_SAMPLE_SIZE && (this.size += 4), this.flags & p.TFHD_FLAG_SAMPLE_FLAGS && (this.size += 4), 
this.writeHeader(t), t.writeUint32(this.track_id), this.flags & p.TFHD_FLAG_BASE_DATA_OFFSET && t.writeUint64(this.base_data_offset), 
this.flags & p.TFHD_FLAG_SAMPLE_DESC && t.writeUint32(this.default_sample_description_index), 
this.flags & p.TFHD_FLAG_SAMPLE_DUR && t.writeUint32(this.default_sample_duration), 
this.flags & p.TFHD_FLAG_SAMPLE_SIZE && t.writeUint32(this.default_sample_size), 
this.flags & p.TFHD_FLAG_SAMPLE_FLAGS && t.writeUint32(this.default_sample_flags);
}, p.tkhdBox.prototype.write = function(t) {
this.version = 0, this.size = 80, this.writeHeader(t), t.writeUint32(this.creation_time), 
t.writeUint32(this.modification_time), t.writeUint32(this.track_id), t.writeUint32(0), 
t.writeUint32(this.duration), t.writeUint32(0), t.writeUint32(0), t.writeInt16(this.layer), 
t.writeInt16(this.alternate_group), t.writeInt16(this.volume << 8), t.writeUint16(0), 
t.writeInt32Array(this.matrix), t.writeUint32(this.width), t.writeUint32(this.height);
}, p.trexBox.prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = 20, this.writeHeader(t), t.writeUint32(this.track_id), 
t.writeUint32(this.default_sample_description_index), t.writeUint32(this.default_sample_duration), 
t.writeUint32(this.default_sample_size), t.writeUint32(this.default_sample_flags);
}, p.trunBox.prototype.write = function(t) {
this.version = 0, this.size = 4, this.flags & p.TRUN_FLAGS_DATA_OFFSET && (this.size += 4), 
this.flags & p.TRUN_FLAGS_FIRST_FLAG && (this.size += 4), this.flags & p.TRUN_FLAGS_DURATION && (this.size += 4 * this.sample_duration.length), 
this.flags & p.TRUN_FLAGS_SIZE && (this.size += 4 * this.sample_size.length), this.flags & p.TRUN_FLAGS_FLAGS && (this.size += 4 * this.sample_flags.length), 
this.flags & p.TRUN_FLAGS_CTS_OFFSET && (this.size += 4 * this.sample_composition_time_offset.length), 
this.writeHeader(t), t.writeUint32(this.sample_count), this.flags & p.TRUN_FLAGS_DATA_OFFSET && (this.data_offset_position = t.getPosition(), 
t.writeInt32(this.data_offset)), this.flags & p.TRUN_FLAGS_FIRST_FLAG && t.writeUint32(this.first_sample_flags);
for (var e = 0; e < this.sample_count; e++) this.flags & p.TRUN_FLAGS_DURATION && t.writeUint32(this.sample_duration[e]), 
this.flags & p.TRUN_FLAGS_SIZE && t.writeUint32(this.sample_size[e]), this.flags & p.TRUN_FLAGS_FLAGS && t.writeUint32(this.sample_flags[e]), 
this.flags & p.TRUN_FLAGS_CTS_OFFSET && (0 === this.version ? t.writeUint32(this.sample_composition_time_offset[e]) : t.writeInt32(this.sample_composition_time_offset[e]));
}, p["url Box"].prototype.write = function(t) {
this.version = 0, this.location ? (this.flags = 0, this.size = this.location.length + 1) : (this.flags = 1, 
this.size = 0), this.writeHeader(t), this.location && t.writeCString(this.location);
}, p["urn Box"].prototype.write = function(t) {
this.version = 0, this.flags = 0, this.size = this.name.length + 1 + (this.location ? this.location.length + 1 : 0), 
this.writeHeader(t), t.writeCString(this.name), this.location && t.writeCString(this.location);
}, p.vmhdBox.prototype.write = function(t) {
this.version = 0, this.flags = 1, this.size = 8, this.writeHeader(t), t.writeUint16(this.graphicsmode), 
t.writeUint16Array(this.opcolor);
}, p.vpcCBox.prototype.write = function(t) {
this.version = 1;
const e = 8 + this.codecIntializationDataSize;
this.size = e, this.writeHeader(t), t.writeUint8(this.profile), t.writeUint8(this.level);
let i = this.bitDepth << 4 | (7 & this.chromaSubsampling) << 1 | 1 & this.videoFullRangeFlag;
t.writeUint8(i), t.writeUint8(this.colourPrimaries), t.writeUint8(this.transferCharacteristics), 
t.writeUint8(this.matrixCoefficients), t.writeUint16(this.codecIntializationDataSize), 
this.codecIntializationDataSize > 0 && t.writeUint8Array(this.codecIntializationData);
}, p.cttsBox.prototype.unpack = function(t) {
var e, i, r;
for (r = 0, e = 0; e < this.sample_counts.length; e++) for (i = 0; i < this.sample_counts[e]; i++) t[r].pts = t[r].dts + this.sample_offsets[e], 
r++;
}, p.sttsBox.prototype.unpack = function(t) {
var e, i, r;
for (r = 0, e = 0; e < this.sample_counts.length; e++) for (i = 0; i < this.sample_counts[e]; i++) t[r].dts = 0 === r ? 0 : t[r - 1].dts + this.sample_deltas[e], 
r++;
}, p.stcoBox.prototype.unpack = function(t) {
var e;
for (e = 0; e < this.chunk_offsets.length; e++) t[e].offset = this.chunk_offsets[e];
}, p.stscBox.prototype.unpack = function(t) {
var e, i, r, s, n;
for (s = 0, n = 0, e = 0; e < this.first_chunk.length; e++) for (i = 0; i < (e + 1 < this.first_chunk.length ? this.first_chunk[e + 1] : 1 / 0); i++) for (n++, 
r = 0; r < this.samples_per_chunk[e]; r++) {
if (!t[s]) return;
t[s].description_index = this.sample_description_index[e], t[s].chunk_index = n, 
s++;
}
}, p.stszBox.prototype.unpack = function(t) {
var e;
for (e = 0; e < this.sample_sizes.length; e++) t[e].size = this.sample_sizes[e];
}, p.DIFF_BOXES_PROP_NAMES = [ "boxes", "entries", "references", "subsamples", "items", "item_infos", "extents", "associations", "subsegments", "ranges", "seekLists", "seekPoints", "esd", "levels" ], 
p.DIFF_PRIMITIVE_ARRAY_PROP_NAMES = [ "compatible_brands", "matrix", "opcolor", "sample_counts", "sample_counts", "sample_deltas", "first_chunk", "samples_per_chunk", "sample_sizes", "chunk_offsets", "sample_offsets", "sample_description_index", "sample_duration" ], 
p.boxEqualFields = function(t, e) {
if (t && !e) return !1;
var i;
for (i in t) if (!(p.DIFF_BOXES_PROP_NAMES.indexOf(i) > -1 || t[i] instanceof p.Box || e[i] instanceof p.Box || void 0 === t[i] || void 0 === e[i] || "function" == typeof t[i] || "function" == typeof e[i] || t.subBoxNames && t.subBoxNames.indexOf(i.slice(0, 4)) > -1 || e.subBoxNames && e.subBoxNames.indexOf(i.slice(0, 4)) > -1 || "data" === i || "start" === i || "size" === i || "creation_time" === i || "modification_time" === i || p.DIFF_PRIMITIVE_ARRAY_PROP_NAMES.indexOf(i) > -1 || t[i] === e[i])) return !1;
return !0;
}, p.boxEqual = function(t, e) {
if (!p.boxEqualFields(t, e)) return !1;
for (var i = 0; i < p.DIFF_BOXES_PROP_NAMES.length; i++) {
var r = p.DIFF_BOXES_PROP_NAMES[i];
if (t[r] && e[r] && !p.boxEqual(t[r], e[r])) return !1;
}
return !0;
};
var f = function() {};
f.prototype.parseSample = function(t) {
var e, i, r = new a(t.buffer);
for (e = []; !r.isEos(); ) (i = p.parseOneBox(r, !1)).code === p.OK && "vttc" === i.box.type && e.push(i.box);
return e;
}, f.prototype.getText = function(t, e, i) {
function r(t, e, i) {
return i = i || "0", (t += "").length >= e ? t : new Array(e - t.length + 1).join(i) + t;
}
function s(t) {
var e = Math.floor(t / 3600), i = Math.floor((t - 3600 * e) / 60), s = Math.floor(t - 3600 * e - 60 * i), n = Math.floor(1e3 * (t - 3600 * e - 60 * i - s));
return r(e, 2) + ":" + r(i, 2) + ":" + r(s, 2) + "." + r(n, 3);
}
for (var n = this.parseSample(i), a = "", o = 0; o < n.length; o++) {
var h = n[o];
a += s(t) + " --\x3e " + s(e) + "\r\n", a += h.payl.text;
}
return a;
};
var _ = function() {};
_.prototype.parseSample = function(t) {
var e, i = {};
i.resources = [];
var r = new a(t.data.buffer);
if (t.subsamples && 0 !== t.subsamples.length) {
if (i.documentString = r.readString(t.subsamples[0].size), t.subsamples.length > 1) for (e = 1; e < t.subsamples.length; e++) i.resources[e] = r.readUint8Array(t.subsamples[e].size);
} else i.documentString = r.readString(t.data.length);
return "undefined" != typeof DOMParser && (i.document = (new DOMParser).parseFromString(i.documentString, "application/xml")), 
i;
};
var m = function() {};
m.prototype.parseSample = function(t) {
return new a(t.data.buffer).readString(t.data.length);
}, m.prototype.parseConfig = function(t) {
var e = new a(t.buffer);
return e.readUint32(), e.readCString();
}, e.XMLSubtitlein4Parser = _, e.Textin4Parser = m;
var g = function(t) {
this.stream = t || new l, this.boxes = [], this.mdats = [], this.moofs = [], this.isProgressive = !1, 
this.moovStartFound = !1, this.onMoovStart = null, this.moovStartSent = !1, this.onReady = null, 
this.readySent = !1, this.onSegment = null, this.onSamples = null, this.onError = null, 
this.sampleListBuilt = !1, this.fragmentedTracks = [], this.extractedTracks = [], 
this.isFragmentationInitialized = !1, this.sampleProcessingStarted = !1, this.nextMoofNumber = 0, 
this.itemListBuilt = !1, this.onSidx = null, this.sidxSent = !1;
};
g.prototype.setSegmentOptions = function(t, e, i) {
var r = this.getTrackById(t);
if (r) {
var s = {};
this.fragmentedTracks.push(s), s.id = t, s.user = e, s.trak = r, r.nextSample = 0, 
s.segmentStream = null, s.nb_samples = 1e3, s.rapAlignement = !0, i && (i.nbSamples && (s.nb_samples = i.nbSamples), 
i.rapAlignement && (s.rapAlignement = i.rapAlignement));
}
}, g.prototype.unsetSegmentOptions = function(t) {
for (var e = -1, i = 0; i < this.fragmentedTracks.length; i++) {
this.fragmentedTracks[i].id == t && (e = i);
}
e > -1 && this.fragmentedTracks.splice(e, 1);
}, g.prototype.setExtractionOptions = function(t, e, i) {
var r = this.getTrackById(t);
if (r) {
var s = {};
this.extractedTracks.push(s), s.id = t, s.user = e, s.trak = r, r.nextSample = 0, 
s.nb_samples = 1e3, s.samples = [], i && i.nbSamples && (s.nb_samples = i.nbSamples);
}
}, g.prototype.unsetExtractionOptions = function(t) {
for (var e = -1, i = 0; i < this.extractedTracks.length; i++) {
this.extractedTracks[i].id == t && (e = i);
}
e > -1 && this.extractedTracks.splice(e, 1);
}, g.prototype.parse = function() {
var t, e;
if (!this.restoreParsePosition || this.restoreParsePosition()) for (;;) {
if (this.hasIncompleteMdat && this.hasIncompleteMdat()) {
if (this.processIncompleteMdat()) continue;
return;
}
if (this.saveParsePosition && this.saveParsePosition(), (t = p.parseOneBox(this.stream, false)).code === p.ERR_NOT_ENOUGH_DATA) {
if (this.processIncompleteBox) {
if (this.processIncompleteBox(t)) continue;
return;
}
return;
}
var i;
switch (i = "uuid" !== (e = t.box).type ? e.type : e.uuid, this.boxes.push(e), i) {
case "mdat":
this.mdats.push(e);
break;

case "moof":
this.moofs.push(e);
break;

case "moov":
this.moovStartFound = !0, 0 === this.mdats.length && (this.isProgressive = !0);

default:
void 0 !== this[i] && n.warn("ISOFile", "Duplicate Box of type: " + i + ", overriding previous occurrence"), 
this[i] = e;
}
this.updateUsedBytes && this.updateUsedBytes(e, t);
}
}, g.prototype.checkBuffer = function(t) {
if (null == t) throw "Buffer must be defined and non empty";
if (void 0 === t.fileStart) throw "Buffer must have a fileStart property";
return 0 === t.byteLength ? (n.warn("ISOFile", "Ignoring empty buffer (fileStart: " + t.fileStart + ")"), 
this.stream.logBufferLevel(), !1) : (n.info("ISOFile", "Processing buffer (fileStart: " + t.fileStart + ")"), 
t.usedBytes = 0, this.stream.insertBuffer(t), this.stream.logBufferLevel(), !!this.stream.initialized() || (n.warn("ISOFile", "Not ready to start parsing"), 
!1));
}, g.prototype.appendBuffer = function(t, e) {
var i;
if (this.checkBuffer(t)) return this.parse(), this.moovStartFound && !this.moovStartSent && (this.moovStartSent = !0, 
this.onMoovStart && this.onMoovStart()), this.moov ? (this.sampleListBuilt || (this.buildSampleLists(), 
this.sampleListBuilt = !0), this.updateSampleLists(), this.onReady && !this.readySent && (this.readySent = !0, 
this.onReady(this.getInfo())), this.processSamples(e), this.nextSeekPosition ? (i = this.nextSeekPosition, 
this.nextSeekPosition = void 0) : i = this.nextParsePosition, this.stream.getEndFilePositionAfter && (i = this.stream.getEndFilePositionAfter(i))) : i = this.nextParsePosition ? this.nextParsePosition : 0, 
this.sidx && this.onSidx && !this.sidxSent && (this.onSidx(this.sidx), this.sidxSent = !0), 
this.meta && (this.flattenItemInfo && !this.itemListBuilt && (this.flattenItemInfo(), 
this.itemListBuilt = !0), this.processItems && this.processItems(this.onItem)), 
this.stream.cleanBuffers && (n.info("ISOFile", "Done processing buffer (fileStart: " + t.fileStart + ") - next buffer to fetch should have a fileStart position of " + i), 
this.stream.logBufferLevel(), this.stream.cleanBuffers(), this.stream.logBufferLevel(!0), 
n.info("ISOFile", "Sample data size in memory: " + this.getAllocatedSampleDataSize())), 
i;
}, g.prototype.getInfo = function() {
var t, e, i, r, s, n, a = {}, o = new Date("1904-01-01T00:00:00Z").getTime();
if (this.moov) for (a.hasMoov = !0, a.duration = this.moov.mvhd.duration, a.timescale = this.moov.mvhd.timescale, 
a.isFragmented = null != this.moov.mvex, a.isFragmented && this.moov.mvex.mehd && (a.fragment_duration = this.moov.mvex.mehd.fragment_duration), 
a.isProgressive = this.isProgressive, a.hasIOD = null != this.moov.iods, a.brands = [], 
a.brands.push(this.ftyp.major_brand), a.brands = a.brands.concat(this.ftyp.compatible_brands), 
a.created = new Date(o + 1e3 * this.moov.mvhd.creation_time), a.modified = new Date(o + 1e3 * this.moov.mvhd.modification_time), 
a.tracks = [], a.audioTracks = [], a.videoTracks = [], a.subtitleTracks = [], a.metadataTracks = [], 
a.hintTracks = [], a.otherTracks = [], t = 0; t < this.moov.traks.length; t++) {
if (n = (i = this.moov.traks[t]).mdia.minf.stbl.stsd.entries[0], r = {}, a.tracks.push(r), 
r.id = i.tkhd.track_id, r.name = i.mdia.hdlr.name, r.references = [], i.tref) for (e = 0; e < i.tref.boxes.length; e++) s = {}, 
r.references.push(s), s.type = i.tref.boxes[e].type, s.track_ids = i.tref.boxes[e].track_ids;
i.edts && (r.edits = i.edts.elst.entries), r.created = new Date(o + 1e3 * i.tkhd.creation_time), 
r.modified = new Date(o + 1e3 * i.tkhd.modification_time), r.movie_duration = i.tkhd.duration, 
r.movie_timescale = a.timescale, r.layer = i.tkhd.layer, r.alternate_group = i.tkhd.alternate_group, 
r.volume = i.tkhd.volume, r.matrix = i.tkhd.matrix, r.track_width = i.tkhd.width / 65536, 
r.track_height = i.tkhd.height / 65536, r.timescale = i.mdia.mdhd.timescale, r.cts_shift = i.mdia.minf.stbl.cslg, 
r.duration = i.mdia.mdhd.duration, r.samples_duration = i.samples_duration, r.codec = n.getCodec(), 
r.kind = i.udta && i.udta.kinds.length ? i.udta.kinds[0] : {
schemeURI: "",
value: ""
}, r.language = i.mdia.elng ? i.mdia.elng.extended_language : i.mdia.mdhd.languageString, 
r.nb_samples = i.samples.length, r.size = i.samples_size, r.bitrate = 8 * r.size * r.timescale / r.samples_duration, 
n.isAudio() ? (r.type = "audio", a.audioTracks.push(r), r.audio = {}, r.audio.sample_rate = n.getSampleRate(), 
r.audio.channel_count = n.getChannelCount(), r.audio.sample_size = n.getSampleSize()) : n.isVideo() ? (r.type = "video", 
a.videoTracks.push(r), r.video = {}, r.video.width = n.getWidth(), r.video.height = n.getHeight()) : n.isSubtitle() ? (r.type = "subtitles", 
a.subtitleTracks.push(r)) : n.isHint() ? (r.type = "metadata", a.hintTracks.push(r)) : n.isMetadata() ? (r.type = "metadata", 
a.metadataTracks.push(r)) : (r.type = "metadata", a.otherTracks.push(r));
} else a.hasMoov = !1;
if (a.mime = "", a.hasMoov && a.tracks) {
for (a.videoTracks && a.videoTracks.length > 0 ? a.mime += 'video/mp4; codecs="' : a.audioTracks && a.audioTracks.length > 0 ? a.mime += 'audio/mp4; codecs="' : a.mime += 'application/mp4; codecs="', 
t = 0; t < a.tracks.length; t++) 0 !== t && (a.mime += ","), a.mime += a.tracks[t].codec;
a.mime += '"; profiles="', a.mime += this.ftyp.compatible_brands.join(), a.mime += '"';
}
return a;
}, g.prototype.setNextSeekPositionFromSample = function(t) {
t && (this.nextSeekPosition ? this.nextSeekPosition = Math.min(t.offset + t.alreadyRead, this.nextSeekPosition) : this.nextSeekPosition = t.offset + t.alreadyRead);
}, g.prototype.processSamples = function(t) {
var e, i;
if (this.sampleProcessingStarted) {
if (this.isFragmentationInitialized && null !== this.onSegment) for (e = 0; e < this.fragmentedTracks.length; e++) {
var r = this.fragmentedTracks[e];
for (i = r.trak; i.nextSample < i.samples.length && this.sampleProcessingStarted; ) {
n.debug("ISOFile", "Creating media fragment on track #" + r.id + " for sample " + i.nextSample);
var s = this.createFragment(r.id, i.nextSample, r.segmentStream);
if (!s) break;
if (r.segmentStream = s, i.nextSample++, (i.nextSample % r.nb_samples === 0 || t || i.nextSample >= i.samples.length) && (n.info("ISOFile", "Sending fragmented data on track #" + r.id + " for samples [" + Math.max(0, i.nextSample - r.nb_samples) + "," + (i.nextSample - 1) + "]"), 
n.info("ISOFile", "Sample data size in memory: " + this.getAllocatedSampleDataSize()), 
this.onSegment && this.onSegment(r.id, r.user, r.segmentStream.buffer, i.nextSample, t || i.nextSample >= i.samples.length), 
r.segmentStream = null, r !== this.fragmentedTracks[e])) break;
}
}
if (null !== this.onSamples) for (e = 0; e < this.extractedTracks.length; e++) {
var a = this.extractedTracks[e];
for (i = a.trak; i.nextSample < i.samples.length && this.sampleProcessingStarted; ) {
n.debug("ISOFile", "Exporting on track #" + a.id + " sample #" + i.nextSample);
var o = this.getSample(i, i.nextSample);
if (!o) {
this.setNextSeekPositionFromSample(i.samples[i.nextSample]);
break;
}
if (i.nextSample++, a.samples.push(o), (i.nextSample % a.nb_samples === 0 || i.nextSample >= i.samples.length) && (n.debug("ISOFile", "Sending samples on track #" + a.id + " for sample " + i.nextSample), 
this.onSamples && this.onSamples(a.id, a.user, a.samples), a.samples = [], a !== this.extractedTracks[e])) break;
}
}
}
}, g.prototype.getBox = function(t) {
var e = this.getBoxes(t, !0);
return e.length ? e[0] : null;
}, g.prototype.getBoxes = function(t, e) {
var i = [];
return g._sweep.call(this, t, i, e), i;
}, g._sweep = function(t, e, i) {
for (var r in this.type && this.type == t && e.push(this), this.boxes) {
if (e.length && i) return;
g._sweep.call(this.boxes[r], t, e, i);
}
}, g.prototype.getTrackSamplesInfo = function(t) {
var e = this.getTrackById(t);
return e ? e.samples : void 0;
}, g.prototype.getTrackSample = function(t, e) {
var i = this.getTrackById(t);
return this.getSample(i, e);
}, g.prototype.releaseUsedSamples = function(t, e) {
var i = 0, r = this.getTrackById(t);
r.lastValidSample || (r.lastValidSample = 0);
for (var s = r.lastValidSample; s < e; s++) i += this.releaseSample(r, s);
n.info("ISOFile", "Track #" + t + " released samples up to " + e + " (released size: " + i + ", remaining: " + this.samplesDataSize + ")"), 
r.lastValidSample = e;
}, g.prototype.start = function() {
this.sampleProcessingStarted = !0, this.processSamples(!1);
}, g.prototype.stop = function() {
this.sampleProcessingStarted = !1;
}, g.prototype.flush = function() {
n.info("ISOFile", "Flushing remaining samples"), this.updateSampleLists(), this.processSamples(!0), 
this.stream.cleanBuffers(), this.stream.logBufferLevel(!0);
}, g.prototype.seekTrack = function(t, e, i) {
var r, s, a, o, h = 0, l = 0;
if (0 === i.samples.length) return n.info("ISOFile", "No sample in track, cannot seek! Using time " + n.getDurationString(0, 1) + " and offset: 0"), 
{
offset: 0,
time: 0
};
for (r = 0; r < i.samples.length; r++) {
if (s = i.samples[r], 0 === r) l = 0, o = s.timescale; else if (s.cts > t * s.timescale) {
l = r - 1;
break;
}
e && s.is_sync && (h = r);
}
for (e && (l = h), t = i.samples[l].cts, i.nextSample = l; i.samples[l].alreadyRead === i.samples[l].size && i.samples[l + 1]; ) l++;
return a = i.samples[l].offset + i.samples[l].alreadyRead, n.info("ISOFile", "Seeking to " + (e ? "RAP" : "") + " sample #" + i.nextSample + " on track " + i.tkhd.track_id + ", time " + n.getDurationString(t, o) + " and offset: " + a), 
{
offset: a,
time: t / o
};
}, g.prototype.getTrackDuration = function(t) {
var e;
return t.samples ? ((e = t.samples[t.samples.length - 1]).cts + e.duration) / e.timescale : 1 / 0;
}, g.prototype.seek = function(t, e) {
var i, r, s, a = this.moov, o = {
offset: 1 / 0,
time: 1 / 0
};
if (this.moov) {
for (s = 0; s < a.traks.length; s++) i = a.traks[s], t > this.getTrackDuration(i) || ((r = this.seekTrack(t, e, i)).offset < o.offset && (o.offset = r.offset), 
r.time < o.time && (o.time = r.time));
return n.info("ISOFile", "Seeking at time " + n.getDurationString(o.time, 1) + " needs a buffer with a fileStart position of " + o.offset), 
o.offset === 1 / 0 ? o = {
offset: this.nextParsePosition,
time: 0
} : o.offset = this.stream.getEndFilePositionAfter(o.offset), n.info("ISOFile", "Adjusted seek position (after checking data already in buffer): " + o.offset), 
o;
}
throw "Cannot seek: moov not received!";
}, g.prototype.equal = function(t) {
for (var e = 0; e < this.boxes.length && e < t.boxes.length; ) {
var i = this.boxes[e], r = t.boxes[e];
if (!p.boxEqual(i, r)) return !1;
e++;
}
return !0;
}, e.ISOFile = g, g.prototype.lastBoxStartPosition = 0, g.prototype.parsingMdat = null, 
g.prototype.nextParsePosition = 0, g.prototype.discardMdatData = !1, g.prototype.processIncompleteBox = function(t) {
var e;
return "mdat" === t.type ? (e = new p[t.type + "Box"](t.size), this.parsingMdat = e, 
this.boxes.push(e), this.mdats.push(e), e.start = t.start, e.hdr_size = t.hdr_size, 
this.stream.addUsedBytes(e.hdr_size), this.lastBoxStartPosition = e.start + e.size, 
this.stream.seek(e.start + e.size, !1, this.discardMdatData) ? (this.parsingMdat = null, 
!0) : (this.moovStartFound ? this.nextParsePosition = this.stream.findEndContiguousBuf() : this.nextParsePosition = e.start + e.size, 
!1)) : ("moov" === t.type && (this.moovStartFound = !0, 0 === this.mdats.length && (this.isProgressive = !0)), 
!!this.stream.mergeNextBuffer && this.stream.mergeNextBuffer() ? (this.nextParsePosition = this.stream.getEndPosition(), 
!0) : (t.type ? this.moovStartFound ? this.nextParsePosition = this.stream.getEndPosition() : this.nextParsePosition = this.stream.getPosition() + t.size : this.nextParsePosition = this.stream.getEndPosition(), 
!1));
}, g.prototype.hasIncompleteMdat = function() {
return null !== this.parsingMdat;
}, g.prototype.processIncompleteMdat = function() {
var t;
return t = this.parsingMdat, this.stream.seek(t.start + t.size, !1, this.discardMdatData) ? (n.debug("ISOFile", "Found 'mdat' end in buffered data"), 
this.parsingMdat = null, !0) : (this.nextParsePosition = this.stream.findEndContiguousBuf(), 
!1);
}, g.prototype.restoreParsePosition = function() {
return this.stream.seek(this.lastBoxStartPosition, !0, this.discardMdatData);
}, g.prototype.saveParsePosition = function() {
this.lastBoxStartPosition = this.stream.getPosition();
}, g.prototype.updateUsedBytes = function(t, e) {
this.stream.addUsedBytes && ("mdat" === t.type ? (this.stream.addUsedBytes(t.hdr_size), 
this.discardMdatData && this.stream.addUsedBytes(t.size - t.hdr_size)) : this.stream.addUsedBytes(t.size));
}, g.prototype.add = p.Box.prototype.add, g.prototype.addBox = p.Box.prototype.addBox, 
g.prototype.init = function(t) {
var e = t || {}, i = (this.add("ftyp").set("major_brand", e.brands && e.brands[0] || "iso4").set("minor_version", 0).set("compatible_brands", e.brands || [ "iso4" ]), 
this.add("moov"));
return i.add("mvhd").set("timescale", e.timescale || 600).set("rate", e.rate || 65536).set("creation_time", 0).set("modification_time", 0).set("duration", e.duration || 0).set("volume", e.width ? 0 : 256).set("matrix", [ 65536, 0, 0, 0, 65536, 0, 0, 0, 1073741824 ]).set("next_track_id", 1), 
i.add("mvex"), this;
}, g.prototype.addTrack = function(t) {
this.moov || this.init(t);
var e = t || {};
e.width = e.width || 320, e.height = e.height || 320, e.id = e.id || this.moov.mvhd.next_track_id, 
e.type = e.type || "avc1";
var i = this.moov.add("trak");
this.moov.mvhd.next_track_id = e.id + 1, i.add("tkhd").set("flags", p.TKHD_FLAG_ENABLED | p.TKHD_FLAG_IN_MOVIE | p.TKHD_FLAG_IN_PREVIEW).set("creation_time", 0).set("modification_time", 0).set("track_id", e.id).set("duration", e.duration || 0).set("layer", e.layer || 0).set("alternate_group", 0).set("volume", 1).set("matrix", [ 65536, 0, 0, 0, 65536, 0, 0, 0, 1073741824 ]).set("width", e.width << 16).set("height", e.height << 16);
var r = i.add("mdia");
r.add("mdhd").set("creation_time", 0).set("modification_time", 0).set("timescale", e.timescale || 1).set("duration", e.media_duration || 0).set("language", e.language || "und"), 
r.add("hdlr").set("handler", e.hdlr || "vide").set("name", e.name || "Track created with MP4Box.js"), 
r.add("elng").set("extended_language", e.language || "fr-FR");
var s = r.add("minf");
if (void 0 !== p[e.type + "SampleEntry"]) {
var n = new p[e.type + "SampleEntry"];
n.data_reference_index = 1;
var o = "";
for (var h in p.sampleEntryCodes) for (var l = p.sampleEntryCodes[h], d = 0; d < l.length; d++) if (l.indexOf(e.type) > -1) {
o = h;
break;
}
switch (o) {
case "Visual":
if (s.add("vmhd").set("graphicsmode", 0).set("opcolor", [ 0, 0, 0 ]), n.set("width", e.width).set("height", e.height).set("horizresolution", 72 << 16).set("vertresolution", 72 << 16).set("frame_count", 1).set("compressorname", e.type + " Compressor").set("depth", 24), 
e.avcDecoderConfigRecord) {
var c = new p.avcCBox;
c.parse(new a(e.avcDecoderConfigRecord)), n.addBox(c);
} else if (e.hevcDecoderConfigRecord) {
var u = new p.hvcCBox;
u.parse(new a(e.hevcDecoderConfigRecord)), n.addBox(u);
} else if (e.vpcDecoderConfigRecord) {
var f = new p.vpcCBox;
f.parse(new a(e.vpcDecoderConfigRecord)), n.addBox(f);
}
break;

case "Audio":
s.add("smhd").set("balance", e.balance || 0), n.set("channel_count", e.channel_count || 2).set("samplesize", e.samplesize || 16).set("samplerate", e.samplerate || 65536);
break;

case "Hint":
s.add("hmhd");
break;

case "Subtitle":
if (s.add("sthd"), "stpp" === e.type) n.set("namespace", e.namespace || "nonamespace").set("schema_location", e.schema_location || "").set("auxiliary_mime_types", e.auxiliary_mime_types || "");
break;

default:
s.add("nmhd");
}
e.description && n.addBox(e.description), e.description_boxes && e.description_boxes.forEach(function(t) {
n.addBox(t);
}), s.add("dinf").add("dref").addEntry((new p["url Box"]).set("flags", 1));
var _ = s.add("stbl");
return _.add("stsd").addEntry(n), _.add("stts").set("sample_counts", []).set("sample_deltas", []), 
_.add("stsc").set("first_chunk", []).set("samples_per_chunk", []).set("sample_description_index", []), 
_.add("stco").set("chunk_offsets", []), _.add("stsz").set("sample_sizes", []), this.moov.mvex.add("trex").set("track_id", e.id).set("default_sample_description_index", e.default_sample_description_index || 1).set("default_sample_duration", e.default_sample_duration || 0).set("default_sample_size", e.default_sample_size || 0).set("default_sample_flags", e.default_sample_flags || 0), 
this.buildTrakSampleLists(i), e.id;
}
}, p.Box.prototype.computeSize = function(t) {
var e = t || new o;
e.endianness = o.BIG_ENDIAN, this.write(e);
}, g.prototype.addSample = function(t, e, i) {
var r = i || {}, s = {}, n = this.getTrackById(t);
if (null !== n) {
s.number = n.samples.length, s.track_id = n.tkhd.track_id, s.timescale = n.mdia.mdhd.timescale, 
s.description_index = r.sample_description_index ? r.sample_description_index - 1 : 0, 
s.description = n.mdia.minf.stbl.stsd.entries[s.description_index], s.data = e, 
s.size = e.byteLength, s.alreadyRead = s.size, s.duration = r.duration || 1, s.cts = r.cts || 0, 
s.dts = r.dts || 0, s.is_sync = r.is_sync || !1, s.is_leading = r.is_leading || 0, 
s.depends_on = r.depends_on || 0, s.is_depended_on = r.is_depended_on || 0, s.has_redundancy = r.has_redundancy || 0, 
s.degradation_priority = r.degradation_priority || 0, s.offset = 0, s.subsamples = r.subsamples, 
n.samples.push(s), n.samples_size += s.size, n.samples_duration += s.duration, void 0 === n.first_dts && (n.first_dts = r.dts), 
this.processSamples();
var a = this.createSingleSampleMoof(s);
return this.addBox(a), a.computeSize(), a.trafs[0].truns[0].data_offset = a.size + 8, 
this.add("mdat").data = new Uint8Array(e), s;
}
}, g.prototype.createSingleSampleMoof = function(t) {
var e = 0;
e = t.is_sync ? 1 << 25 : 65536;
var i = new p.moofBox;
i.add("mfhd").set("sequence_number", this.nextMoofNumber), this.nextMoofNumber++;
var r = i.add("traf"), s = this.getTrackById(t.track_id);
return r.add("tfhd").set("track_id", t.track_id).set("flags", p.TFHD_FLAG_DEFAULT_BASE_IS_MOOF), 
r.add("tfdt").set("baseMediaDecodeTime", t.dts - (s.first_dts || 0)), r.add("trun").set("flags", p.TRUN_FLAGS_DATA_OFFSET | p.TRUN_FLAGS_DURATION | p.TRUN_FLAGS_SIZE | p.TRUN_FLAGS_FLAGS | p.TRUN_FLAGS_CTS_OFFSET).set("data_offset", 0).set("first_sample_flags", 0).set("sample_count", 1).set("sample_duration", [ t.duration ]).set("sample_size", [ t.size ]).set("sample_flags", [ e ]).set("sample_composition_time_offset", [ t.cts - t.dts ]), 
i;
}, g.prototype.lastMoofIndex = 0, g.prototype.samplesDataSize = 0, g.prototype.resetTables = function() {
var t, e, i, r, s, n;
for (this.initial_duration = this.moov.mvhd.duration, this.moov.mvhd.duration = 0, 
t = 0; t < this.moov.traks.length; t++) {
(e = this.moov.traks[t]).tkhd.duration = 0, e.mdia.mdhd.duration = 0, (e.mdia.minf.stbl.stco || e.mdia.minf.stbl.co64).chunk_offsets = [], 
(i = e.mdia.minf.stbl.stsc).first_chunk = [], i.samples_per_chunk = [], i.sample_description_index = [], 
(e.mdia.minf.stbl.stsz || e.mdia.minf.stbl.stz2).sample_sizes = [], (r = e.mdia.minf.stbl.stts).sample_counts = [], 
r.sample_deltas = [], (s = e.mdia.minf.stbl.ctts) && (s.sample_counts = [], s.sample_offsets = []), 
n = e.mdia.minf.stbl.stss;
var a = e.mdia.minf.stbl.boxes.indexOf(n);
-1 != a && (e.mdia.minf.stbl.boxes[a] = null);
}
}, g.initSampleGroups = function(t, e, i, r, s) {
var n, a, o, h;
function l(t, e, i) {
this.grouping_type = t, this.grouping_type_parameter = e, this.sbgp = i, this.last_sample_in_run = -1, 
this.entry_index = -1;
}
for (e && (e.sample_groups_info = []), t.sample_groups_info || (t.sample_groups_info = []), 
a = 0; a < i.length; a++) {
for (h = i[a].grouping_type + "/" + i[a].grouping_type_parameter, o = new l(i[a].grouping_type, i[a].grouping_type_parameter, i[a]), 
e && (e.sample_groups_info[h] = o), t.sample_groups_info[h] || (t.sample_groups_info[h] = o), 
n = 0; n < r.length; n++) r[n].grouping_type === i[a].grouping_type && (o.description = r[n], 
o.description.used = !0);
if (s) for (n = 0; n < s.length; n++) s[n].grouping_type === i[a].grouping_type && (o.fragment_description = s[n], 
o.fragment_description.used = !0, o.is_fragment = !0);
}
if (e) {
if (s) for (a = 0; a < s.length; a++) !s[a].used && s[a].version >= 2 && (h = s[a].grouping_type + "/0", 
(o = new l(s[a].grouping_type, 0)).is_fragment = !0, e.sample_groups_info[h] || (e.sample_groups_info[h] = o));
} else for (a = 0; a < r.length; a++) !r[a].used && r[a].version >= 2 && (h = r[a].grouping_type + "/0", 
o = new l(r[a].grouping_type, 0), t.sample_groups_info[h] || (t.sample_groups_info[h] = o));
}, g.setSampleGroupProperties = function(t, e, i, r) {
var s, n;
for (s in e.sample_groups = [], r) {
var a;
if (e.sample_groups[s] = {}, e.sample_groups[s].grouping_type = r[s].grouping_type, 
e.sample_groups[s].grouping_type_parameter = r[s].grouping_type_parameter, i >= r[s].last_sample_in_run && (r[s].last_sample_in_run < 0 && (r[s].last_sample_in_run = 0), 
r[s].entry_index++, r[s].entry_index <= r[s].sbgp.entries.length - 1 && (r[s].last_sample_in_run += r[s].sbgp.entries[r[s].entry_index].sample_count)), 
r[s].entry_index <= r[s].sbgp.entries.length - 1 ? e.sample_groups[s].group_description_index = r[s].sbgp.entries[r[s].entry_index].group_description_index : e.sample_groups[s].group_description_index = -1, 
0 !== e.sample_groups[s].group_description_index) a = r[s].fragment_description ? r[s].fragment_description : r[s].description, 
e.sample_groups[s].group_description_index > 0 ? (n = e.sample_groups[s].group_description_index > 65535 ? (e.sample_groups[s].group_description_index >> 16) - 1 : e.sample_groups[s].group_description_index - 1, 
a && n >= 0 && (e.sample_groups[s].description = a.entries[n])) : a && a.version >= 2 && a.default_group_description_index > 0 && (e.sample_groups[s].description = a.entries[a.default_group_description_index - 1]);
}
}, g.process_sdtp = function(t, e, i) {
e && (t ? (e.is_leading = t.is_leading[i], e.depends_on = t.sample_depends_on[i], 
e.is_depended_on = t.sample_is_depended_on[i], e.has_redundancy = t.sample_has_redundancy[i]) : (e.is_leading = 0, 
e.depends_on = 0, e.is_depended_on = 0, e.has_redundancy = 0));
}, g.prototype.buildSampleLists = function() {
var t, e;
for (t = 0; t < this.moov.traks.length; t++) e = this.moov.traks[t], this.buildTrakSampleLists(e);
}, g.prototype.buildTrakSampleLists = function(t) {
var e, i, r, s, n, a, o, h, l, d, p, c, u, f, _, m, y, b, v, w, S, U, x, E;
if (t.samples = [], t.samples_duration = 0, t.samples_size = 0, i = t.mdia.minf.stbl.stco || t.mdia.minf.stbl.co64, 
r = t.mdia.minf.stbl.stsc, s = t.mdia.minf.stbl.stsz || t.mdia.minf.stbl.stz2, n = t.mdia.minf.stbl.stts, 
a = t.mdia.minf.stbl.ctts, o = t.mdia.minf.stbl.stss, h = t.mdia.minf.stbl.stsd, 
l = t.mdia.minf.stbl.subs, c = t.mdia.minf.stbl.stdp, d = t.mdia.minf.stbl.sbgps, 
p = t.mdia.minf.stbl.sgpds, b = -1, v = -1, w = -1, S = -1, U = 0, x = 0, E = 0, 
g.initSampleGroups(t, null, d, p), void 0 !== s) {
for (e = 0; e < s.sample_sizes.length; e++) {
var A = {};
A.number = e, A.track_id = t.tkhd.track_id, A.timescale = t.mdia.mdhd.timescale, 
A.alreadyRead = 0, t.samples[e] = A, A.size = s.sample_sizes[e], t.samples_size += A.size, 
0 === e ? (f = 1, u = 0, A.chunk_index = f, A.chunk_run_index = u, y = r.samples_per_chunk[u], 
m = 0, _ = u + 1 < r.first_chunk.length ? r.first_chunk[u + 1] - 1 : 1 / 0) : e < y ? (A.chunk_index = f, 
A.chunk_run_index = u) : (f++, A.chunk_index = f, m = 0, f <= _ || (_ = ++u + 1 < r.first_chunk.length ? r.first_chunk[u + 1] - 1 : 1 / 0), 
A.chunk_run_index = u, y += r.samples_per_chunk[u]), A.description_index = r.sample_description_index[A.chunk_run_index] - 1, 
A.description = h.entries[A.description_index], A.offset = i.chunk_offsets[A.chunk_index - 1] + m, 
m += A.size, e > b && (v++, b < 0 && (b = 0), b += n.sample_counts[v]), e > 0 ? (t.samples[e - 1].duration = n.sample_deltas[v], 
t.samples_duration += t.samples[e - 1].duration, A.dts = t.samples[e - 1].dts + t.samples[e - 1].duration) : A.dts = 0, 
a ? (e >= w && (S++, w < 0 && (w = 0), w += a.sample_counts[S]), A.cts = t.samples[e].dts + a.sample_offsets[S]) : A.cts = A.dts, 
o ? (e == o.sample_numbers[U] - 1 ? (A.is_sync = !0, U++) : (A.is_sync = !1, A.degradation_priority = 0), 
l && l.entries[x].sample_delta + E == e + 1 && (A.subsamples = l.entries[x].subsamples, 
E += l.entries[x].sample_delta, x++)) : A.is_sync = !0, g.process_sdtp(t.mdia.minf.stbl.sdtp, A, A.number), 
A.degradation_priority = c ? c.priority[e] : 0, l && l.entries[x].sample_delta + E == e && (A.subsamples = l.entries[x].subsamples, 
E += l.entries[x].sample_delta), (d.length > 0 || p.length > 0) && g.setSampleGroupProperties(t, A, e, t.sample_groups_info);
}
e > 0 && (t.samples[e - 1].duration = Math.max(t.mdia.mdhd.duration - t.samples[e - 1].dts, 0), 
t.samples_duration += t.samples[e - 1].duration);
}
}, g.prototype.updateSampleLists = function() {
var t, e, i, r, s, n, a, o, h, l, d, c, u, f, _;
if (void 0 !== this.moov) for (;this.lastMoofIndex < this.moofs.length; ) if (h = this.moofs[this.lastMoofIndex], 
this.lastMoofIndex++, "moof" == h.type) for (l = h, t = 0; t < l.trafs.length; t++) {
for (d = l.trafs[t], null == (c = this.getTrackById(d.tfhd.track_id)).samples && (c.samples = []), 
u = this.getTrexById(d.tfhd.track_id), r = d.tfhd.flags & p.TFHD_FLAG_SAMPLE_DESC ? d.tfhd.default_sample_description_index : u ? u.default_sample_description_index : 1, 
s = d.tfhd.flags & p.TFHD_FLAG_SAMPLE_DUR ? d.tfhd.default_sample_duration : u ? u.default_sample_duration : 0, 
n = d.tfhd.flags & p.TFHD_FLAG_SAMPLE_SIZE ? d.tfhd.default_sample_size : u ? u.default_sample_size : 0, 
a = d.tfhd.flags & p.TFHD_FLAG_SAMPLE_FLAGS ? d.tfhd.default_sample_flags : u ? u.default_sample_flags : 0, 
d.sample_number = 0, d.sbgps.length > 0 && g.initSampleGroups(c, d, d.sbgps, c.mdia.minf.stbl.sgpds, d.sgpds), 
e = 0; e < d.truns.length; e++) {
var m = d.truns[e];
for (i = 0; i < m.sample_count; i++) {
(f = {}).moof_number = this.lastMoofIndex, f.number_in_traf = d.sample_number, d.sample_number++, 
f.number = c.samples.length, d.first_sample_index = c.samples.length, c.samples.push(f), 
f.track_id = c.tkhd.track_id, f.timescale = c.mdia.mdhd.timescale, f.description_index = r - 1, 
f.description = c.mdia.minf.stbl.stsd.entries[f.description_index], f.size = n, 
m.flags & p.TRUN_FLAGS_SIZE && (f.size = m.sample_size[i]), c.samples_size += f.size, 
f.duration = s, m.flags & p.TRUN_FLAGS_DURATION && (f.duration = m.sample_duration[i]), 
c.samples_duration += f.duration, c.first_traf_merged || i > 0 ? f.dts = c.samples[c.samples.length - 2].dts + c.samples[c.samples.length - 2].duration : (d.tfdt ? f.dts = d.tfdt.baseMediaDecodeTime : f.dts = 0, 
c.first_traf_merged = !0), f.cts = f.dts, m.flags & p.TRUN_FLAGS_CTS_OFFSET && (f.cts = f.dts + m.sample_composition_time_offset[i]), 
_ = a, m.flags & p.TRUN_FLAGS_FLAGS ? _ = m.sample_flags[i] : 0 === i && m.flags & p.TRUN_FLAGS_FIRST_FLAG && (_ = m.first_sample_flags), 
f.is_sync = !(_ >> 16 & 1), f.is_leading = _ >> 26 & 3, f.depends_on = _ >> 24 & 3, 
f.is_depended_on = _ >> 22 & 3, f.has_redundancy = _ >> 20 & 3, f.degradation_priority = 65535 & _;
var y = !!(d.tfhd.flags & p.TFHD_FLAG_BASE_DATA_OFFSET), b = !!(d.tfhd.flags & p.TFHD_FLAG_DEFAULT_BASE_IS_MOOF), v = !!(m.flags & p.TRUN_FLAGS_DATA_OFFSET), w = 0;
w = y ? d.tfhd.base_data_offset : b || 0 === e ? l.start : o, f.offset = 0 === e && 0 === i ? v ? w + m.data_offset : w : o, 
o = f.offset + f.size, (d.sbgps.length > 0 || d.sgpds.length > 0 || c.mdia.minf.stbl.sbgps.length > 0 || c.mdia.minf.stbl.sgpds.length > 0) && g.setSampleGroupProperties(c, f, f.number_in_traf, d.sample_groups_info);
}
}
if (d.subs) {
c.has_fragment_subsamples = !0;
var S = d.first_sample_index;
for (e = 0; e < d.subs.entries.length; e++) S += d.subs.entries[e].sample_delta, 
(f = c.samples[S - 1]).subsamples = d.subs.entries[e].subsamples;
}
}
}, g.prototype.getSample = function(t, e) {
var i, r = t.samples[e];
if (!this.moov) return null;
if (r.data) {
if (r.alreadyRead == r.size) return r;
} else r.data = new Uint8Array(r.size), r.alreadyRead = 0, this.samplesDataSize += r.size, 
n.debug("ISOFile", "Allocating sample #" + e + " on track #" + t.tkhd.track_id + " of size " + r.size + " (total: " + this.samplesDataSize + ")");
for (;;) {
var s = this.stream.findPosition(!0, r.offset + r.alreadyRead, !1);
if (!(s > -1)) return null;
var a = (i = this.stream.buffers[s]).byteLength - (r.offset + r.alreadyRead - i.fileStart);
if (r.size - r.alreadyRead <= a) return n.debug("ISOFile", "Getting sample #" + e + " data (alreadyRead: " + r.alreadyRead + " offset: " + (r.offset + r.alreadyRead - i.fileStart) + " read size: " + (r.size - r.alreadyRead) + " full size: " + r.size + ")"), 
o.memcpy(r.data.buffer, r.alreadyRead, i, r.offset + r.alreadyRead - i.fileStart, r.size - r.alreadyRead), 
i.usedBytes += r.size - r.alreadyRead, this.stream.logBufferLevel(), r.alreadyRead = r.size, 
r;
if (0 === a) return null;
n.debug("ISOFile", "Getting sample #" + e + " partial data (alreadyRead: " + r.alreadyRead + " offset: " + (r.offset + r.alreadyRead - i.fileStart) + " read size: " + a + " full size: " + r.size + ")"), 
o.memcpy(r.data.buffer, r.alreadyRead, i, r.offset + r.alreadyRead - i.fileStart, a), 
r.alreadyRead += a, i.usedBytes += a, this.stream.logBufferLevel();
}
}, g.prototype.releaseSample = function(t, e) {
var i = t.samples[e];
return i.data ? (this.samplesDataSize -= i.size, i.data = null, i.alreadyRead = 0, 
i.size) : 0;
}, g.prototype.getAllocatedSampleDataSize = function() {
return this.samplesDataSize;
}, g.prototype.getCodecs = function() {
var t, e = "";
for (t = 0; t < this.moov.traks.length; t++) {
t > 0 && (e += ","), e += this.moov.traks[t].mdia.minf.stbl.stsd.entries[0].getCodec();
}
return e;
}, g.prototype.getTrexById = function(t) {
var e;
if (!this.moov || !this.moov.mvex) return null;
for (e = 0; e < this.moov.mvex.trexs.length; e++) {
var i = this.moov.mvex.trexs[e];
if (i.track_id == t) return i;
}
return null;
}, g.prototype.getTrackById = function(t) {
if (void 0 === this.moov) return null;
for (var e = 0; e < this.moov.traks.length; e++) {
var i = this.moov.traks[e];
if (i.tkhd.track_id == t) return i;
}
return null;
}, g.prototype.items = [], g.prototype.entity_groups = [], g.prototype.itemsDataSize = 0, 
g.prototype.flattenItemInfo = function() {
var t, e, i, r = this.items, s = this.entity_groups, a = this.meta;
if (null != a && void 0 !== a.hdlr && void 0 !== a.iinf) {
for (t = 0; t < a.iinf.item_infos.length; t++) (i = {}).id = a.iinf.item_infos[t].item_ID, 
r[i.id] = i, i.ref_to = [], i.name = a.iinf.item_infos[t].item_name, a.iinf.item_infos[t].protection_index > 0 && (i.protection = a.ipro.protections[a.iinf.item_infos[t].protection_index - 1]), 
a.iinf.item_infos[t].item_type ? i.type = a.iinf.item_infos[t].item_type : i.type = "mime", 
i.content_type = a.iinf.item_infos[t].content_type, i.content_encoding = a.iinf.item_infos[t].content_encoding;
if (a.grpl) for (t = 0; t < a.grpl.boxes.length; t++) entity_group = {}, entity_group.id = a.grpl.boxes[t].group_id, 
entity_group.entity_ids = a.grpl.boxes[t].entity_ids, entity_group.type = a.grpl.boxes[t].type, 
s[entity_group.id] = entity_group;
if (a.iloc) for (t = 0; t < a.iloc.items.length; t++) {
var o = a.iloc.items[t];
switch (i = r[o.item_ID], 0 !== o.data_reference_index && (n.warn("Item storage with reference to other files: not supported"), 
i.source = a.dinf.boxes[o.data_reference_index - 1]), o.construction_method) {
case 0:
break;

case 1:
case 2:
n.warn("Item storage with construction_method : not supported");
}
for (i.extents = [], i.size = 0, e = 0; e < o.extents.length; e++) i.extents[e] = {}, 
i.extents[e].offset = o.extents[e].extent_offset + o.base_offset, i.extents[e].length = o.extents[e].extent_length, 
i.extents[e].alreadyRead = 0, i.size += i.extents[e].length;
}
if (a.pitm && (r[a.pitm.item_id].primary = !0), a.iref) for (t = 0; t < a.iref.references.length; t++) {
var h = a.iref.references[t];
for (e = 0; e < h.references.length; e++) r[h.from_item_ID].ref_to.push({
type: h.type,
id: h.references[e]
});
}
if (a.iprp) for (var l = 0; l < a.iprp.ipmas.length; l++) {
var d = a.iprp.ipmas[l];
for (t = 0; t < d.associations.length; t++) {
var p = d.associations[t];
if ((i = r[p.id]) || (i = s[p.id]), i) for (void 0 === i.properties && (i.properties = {}, 
i.properties.boxes = []), e = 0; e < p.props.length; e++) {
var c = p.props[e];
if (c.property_index > 0 && c.property_index - 1 < a.iprp.ipco.boxes.length) {
var u = a.iprp.ipco.boxes[c.property_index - 1];
i.properties[u.type] = u, i.properties.boxes.push(u);
}
}
}
}
}
}, g.prototype.getItem = function(t) {
var e, i;
if (!this.meta) return null;
if (!(i = this.items[t]).data && i.size) i.data = new Uint8Array(i.size), i.alreadyRead = 0, 
this.itemsDataSize += i.size, n.debug("ISOFile", "Allocating item #" + t + " of size " + i.size + " (total: " + this.itemsDataSize + ")"); else if (i.alreadyRead === i.size) return i;
for (var r = 0; r < i.extents.length; r++) {
var s = i.extents[r];
if (s.alreadyRead !== s.length) {
var a = this.stream.findPosition(!0, s.offset + s.alreadyRead, !1);
if (!(a > -1)) return null;
var h = (e = this.stream.buffers[a]).byteLength - (s.offset + s.alreadyRead - e.fileStart);
if (!(s.length - s.alreadyRead <= h)) return n.debug("ISOFile", "Getting item #" + t + " extent #" + r + " partial data (alreadyRead: " + s.alreadyRead + " offset: " + (s.offset + s.alreadyRead - e.fileStart) + " read size: " + h + " full extent size: " + s.length + " full item size: " + i.size + ")"), 
o.memcpy(i.data.buffer, i.alreadyRead, e, s.offset + s.alreadyRead - e.fileStart, h), 
s.alreadyRead += h, i.alreadyRead += h, e.usedBytes += h, this.stream.logBufferLevel(), 
null;
n.debug("ISOFile", "Getting item #" + t + " extent #" + r + " data (alreadyRead: " + s.alreadyRead + " offset: " + (s.offset + s.alreadyRead - e.fileStart) + " read size: " + (s.length - s.alreadyRead) + " full extent size: " + s.length + " full item size: " + i.size + ")"), 
o.memcpy(i.data.buffer, i.alreadyRead, e, s.offset + s.alreadyRead - e.fileStart, s.length - s.alreadyRead), 
e.usedBytes += s.length - s.alreadyRead, this.stream.logBufferLevel(), i.alreadyRead += s.length - s.alreadyRead, 
s.alreadyRead = s.length;
}
}
return i.alreadyRead === i.size ? i : null;
}, g.prototype.releaseItem = function(t) {
var e = this.items[t];
if (e.data) {
this.itemsDataSize -= e.size, e.data = null, e.alreadyRead = 0;
for (var i = 0; i < e.extents.length; i++) {
e.extents[i].alreadyRead = 0;
}
return e.size;
}
return 0;
}, g.prototype.processItems = function(t) {
for (var e in this.items) {
var i = this.items[e];
this.getItem(i.id), t && !i.sent && (t(i), i.sent = !0, i.data = null);
}
}, g.prototype.hasItem = function(t) {
for (var e in this.items) {
var i = this.items[e];
if (i.name === t) return i.id;
}
return -1;
}, g.prototype.getMetaHandler = function() {
return this.meta ? this.meta.hdlr.handler : null;
}, g.prototype.getPrimaryItem = function() {
return this.meta && this.meta.pitm ? this.getItem(this.meta.pitm.item_id) : null;
}, g.prototype.itemToFragmentedTrackFile = function(t) {
var e = t || {}, i = null;
if (null == (i = e.itemId ? this.getItem(e.itemId) : this.getPrimaryItem())) return null;
var r = new g;
r.discardMdatData = !1;
var s = {
type: i.type,
description_boxes: i.properties.boxes
};
i.properties.ispe && (s.width = i.properties.ispe.image_width, s.height = i.properties.ispe.image_height);
var n = r.addTrack(s);
return n ? (r.addSample(n, i.data), r) : null;
}, g.prototype.write = function(t) {
for (var e = 0; e < this.boxes.length; e++) this.boxes[e].write(t);
}, g.prototype.createFragment = function(t, e, i) {
var r = this.getTrackById(t), s = this.getSample(r, e);
if (null == s) return this.setNextSeekPositionFromSample(r.samples[e]), null;
var a = i || new o;
a.endianness = o.BIG_ENDIAN;
var h = this.createSingleSampleMoof(s);
h.write(a), h.trafs[0].truns[0].data_offset = h.size + 8, n.debug("MP4Box", "Adjusting data_offset with new value " + h.trafs[0].truns[0].data_offset), 
a.adjustUint32(h.trafs[0].truns[0].data_offset_position, h.trafs[0].truns[0].data_offset);
var l = new p.mdatBox;
return l.data = s.data, l.write(a), a;
}, g.writeInitializationSegment = function(t, e, i, r) {
var s;
n.debug("ISOFile", "Generating initialization segment");
var a = new o;
a.endianness = o.BIG_ENDIAN, t.write(a);
var h = e.add("mvex");
for (i && h.add("mehd").set("fragment_duration", i), s = 0; s < e.traks.length; s++) h.add("trex").set("track_id", e.traks[s].tkhd.track_id).set("default_sample_description_index", 1).set("default_sample_duration", r).set("default_sample_size", 0).set("default_sample_flags", 65536);
return e.write(a), a.buffer;
}, g.prototype.save = function(t) {
var e = new o;
e.endianness = o.BIG_ENDIAN, this.write(e), e.save(t);
}, g.prototype.getBuffer = function() {
var t = new o;
return t.endianness = o.BIG_ENDIAN, this.write(t), t.buffer;
}, g.prototype.initializeSegmentation = function() {
var t, e, i, r;
for (null === this.onSegment && n.warn("MP4Box", "No segmentation callback set!"), 
this.isFragmentationInitialized || (this.isFragmentationInitialized = !0, this.nextMoofNumber = 0, 
this.resetTables()), e = [], t = 0; t < this.fragmentedTracks.length; t++) {
var s = new p.moovBox;
s.mvhd = this.moov.mvhd, s.boxes.push(s.mvhd), i = this.getTrackById(this.fragmentedTracks[t].id), 
s.boxes.push(i), s.traks.push(i), (r = {}).id = i.tkhd.track_id, r.user = this.fragmentedTracks[t].user, 
r.buffer = g.writeInitializationSegment(this.ftyp, s, this.moov.mvex && this.moov.mvex.mehd ? this.moov.mvex.mehd.fragment_duration : void 0, this.moov.traks[t].samples.length > 0 ? this.moov.traks[t].samples[0].duration : 0), 
e.push(r);
}
return e;
}, p.Box.prototype.printHeader = function(t) {
this.size += 8, this.size > h && (this.size += 8), "uuid" === this.type && (this.size += 16), 
t.log(t.indent + "size:" + this.size), t.log(t.indent + "type:" + this.type);
}, p.FullBox.prototype.printHeader = function(t) {
this.size += 4, p.Box.prototype.printHeader.call(this, t), t.log(t.indent + "version:" + this.version), 
t.log(t.indent + "flags:" + this.flags);
}, p.Box.prototype.print = function(t) {
this.printHeader(t);
}, p.ContainerBox.prototype.print = function(t) {
this.printHeader(t);
for (var e = 0; e < this.boxes.length; e++) if (this.boxes[e]) {
var i = t.indent;
t.indent += " ", this.boxes[e].print(t), t.indent = i;
}
}, g.prototype.print = function(t) {
t.indent = "";
for (var e = 0; e < this.boxes.length; e++) this.boxes[e] && this.boxes[e].print(t);
}, p.mvhdBox.prototype.print = function(t) {
p.FullBox.prototype.printHeader.call(this, t), t.log(t.indent + "creation_time: " + this.creation_time), 
t.log(t.indent + "modification_time: " + this.modification_time), t.log(t.indent + "timescale: " + this.timescale), 
t.log(t.indent + "duration: " + this.duration), t.log(t.indent + "rate: " + this.rate), 
t.log(t.indent + "volume: " + (this.volume >> 8)), t.log(t.indent + "matrix: " + this.matrix.join(", ")), 
t.log(t.indent + "next_track_id: " + this.next_track_id);
}, p.tkhdBox.prototype.print = function(t) {
p.FullBox.prototype.printHeader.call(this, t), t.log(t.indent + "creation_time: " + this.creation_time), 
t.log(t.indent + "modification_time: " + this.modification_time), t.log(t.indent + "track_id: " + this.track_id), 
t.log(t.indent + "duration: " + this.duration), t.log(t.indent + "volume: " + (this.volume >> 8)), 
t.log(t.indent + "matrix: " + this.matrix.join(", ")), t.log(t.indent + "layer: " + this.layer), 
t.log(t.indent + "alternate_group: " + this.alternate_group), t.log(t.indent + "width: " + this.width), 
t.log(t.indent + "height: " + this.height);
};
var y = {
createFile: function(t, e) {
var i = void 0 === t || t, r = new g(e);
return r.discardMdatData = !i, r;
}
};
e.createFile = y.createFile;
}
}, e = {};
function r(i) {
var s = e[i];
if (void 0 !== s) return s.exports;
var n = e[i] = {
exports: {}
};
return t[i](n, n.exports, r), n.exports;
}
(() => {
"use strict";
var t = r(25335);
const e = () => {
let t;
self.onmessage = e => {
"start" === e.data.event && (self.clearInterval(t), t = self.setInterval(() => {
self.postMessage({});
}, 16.6)), "stop" === e.data.event && self.clearInterval(t);
};
}, i = new Map;
let s = 1, n = null;
null != globalThis.Worker && (n = (() => {
const t = new Blob([ `(${e.toString()})()` ]), i = URL.createObjectURL(t);
return new Worker(i);
})(), n.onmessage = () => {
s += 1;
for (const [t, e] of i) if (s % t === 0) for (const t of e) t();
});
const a = (t, e) => {
const r = Math.round(e / 16.6), a = i.get(r) ?? new Set;
return a.add(t), i.set(r, a), 1 === i.size && 1 === a.size && n?.postMessage({
event: "start"
}), () => {
a.delete(t), 0 === a.size && i.delete(r), 0 === i.size && (s = 0, n?.postMessage({
event: "stop"
}));
};
};
function o() {
const t = new Date;
return `${t.getHours()}:${t.getMinutes()}:${t.getSeconds()}.${t.getMilliseconds()}`;
}
let h = 1;
const l = [], d = [ "debug", "info", "warn", "error" ].reduce((t, e, i) => Object.assign(t, {
[e]: (...t) => {
h <= i && (console[e](...t), l.push({
lvName: e,
timeStr: o(),
args: t
}));
}
}), {}), p = new Map, c = {
setLogLevel: t => {
h = p.get(t) ?? 1;
},
...d,
create: t => Object.fromEntries(Object.entries(d).map(([e, i]) => [ e, (...e) => i(t, ...e) ])),
dump: async () => l.reduce((t, {lvName: e, timeStr: i, args: r}) => t + `[${e}][${i}]  ${r.map(t => function(t) {
return t instanceof Error ? String(t) : "object" == typeof t ? JSON.stringify(t, (t, e) => e instanceof Error ? String(e) : e) : String(t);
}(t)).join(" ")}\n`, "")
};
p.set(c.debug, 0), p.set(c.info, 1), p.set(c.warn, 2), p.set(c.error, 3), async function() {
if (await Promise.resolve(), null != globalThis.navigator && null != globalThis.document && (c.info(`@webav version: 1.2.8, date: ${(new Date).toLocaleDateString()}`), 
c.info(globalThis.navigator.userAgent), document.addEventListener("visibilitychange", () => {
c.info(`visibilitychange: ${document.visibilityState}`);
}), "PressureObserver" in globalThis)) {
let t = "";
new PressureObserver(e => {
const i = JSON.stringify(e.map(t => t.state));
i !== t && (c.info(`cpu state change: ${i}`), t = i);
}).observe("cpu");
}
}();
class u {
constructor(t, e, i) {
this.length_ = t, this.scaleFactor_ = (t - 1) / e, this.interpolate = this.cubic, 
"point" === i.method ? this.interpolate = this.point : "linear" === i.method ? this.interpolate = this.linear : "sinc" === i.method && (this.interpolate = this.sinc), 
this.tangentFactor_ = 1 - Math.max(0, Math.min(1, i.tension || 0)), this.sincFilterSize_ = i.sincFilterSize || 1, 
this.kernel_ = function(t) {
return function(e) {
return function(t) {
if (0 === t) return 1;
return Math.sin(Math.PI * t) / (Math.PI * t);
}(e) * t(e);
};
}(i.sincWindow || f);
}
point(t, e) {
return this.getClippedInput_(Math.round(this.scaleFactor_ * t), e);
}
linear(t, e) {
t = this.scaleFactor_ * t;
let i = Math.floor(t);
return (1 - (t -= i)) * this.getClippedInput_(i, e) + t * this.getClippedInput_(i + 1, e);
}
cubic(t, e) {
t = this.scaleFactor_ * t;
let i = Math.floor(t), r = [ this.getTangent_(i, e), this.getTangent_(i + 1, e) ], s = [ this.getClippedInput_(i, e), this.getClippedInput_(i + 1, e) ], n = (t -= i) * t, a = t * n;
return (2 * a - 3 * n + 1) * s[0] + (a - 2 * n + t) * r[0] + (-2 * a + 3 * n) * s[1] + (a - n) * r[1];
}
sinc(t, e) {
t = this.scaleFactor_ * t;
let i = Math.floor(t), r = i - this.sincFilterSize_ + 1, s = i + this.sincFilterSize_, n = 0;
for (let i = r; i <= s; i++) n += this.kernel_(t - i) * this.getClippedInput_(i, e);
return n;
}
getTangent_(t, e) {
return this.tangentFactor_ * (this.getClippedInput_(t + 1, e) - this.getClippedInput_(t - 1, e)) / 2;
}
getClippedInput_(t, e) {
return 0 <= t && t < this.length_ ? e[t] : 0;
}
}
function f(t) {
return Math.exp(-t / 2 * t / 2);
}
const _ = {
point: !1,
linear: !1,
cubic: !0,
sinc: !0
}, m = {
IIR: 16,
FIR: 71
}, g = {
IIR: class {
constructor(t, e, i) {
let r = [];
for (let s = 0; s < t; s++) r.push(this.getCoeffs_({
Fs: e,
Fc: i,
Q: .5 / Math.sin(Math.PI / (2 * t) * (s + .5))
}));
this.stages = [];
for (let t = 0; t < r.length; t++) this.stages[t] = {
b0: r[t].b[0],
b1: r[t].b[1],
b2: r[t].b[2],
a1: r[t].a[0],
a2: r[t].a[1],
k: r[t].k,
z: [ 0, 0 ]
};
}
filter(t) {
let e = t;
for (let t = 0, i = this.stages.length; t < i; t++) e = this.runStage_(t, e);
return e;
}
getCoeffs_(t) {
let e = {
z: [ 0, 0 ],
a: [],
b: []
}, i = this.preCalc_(t, e);
return e.k = 1, e.b.push((1 - i.cw) / (2 * i.a0)), e.b.push(2 * e.b[0]), e.b.push(e.b[0]), 
e;
}
preCalc_(t, e) {
let i = {}, r = 2 * Math.PI * t.Fc / t.Fs;
return i.alpha = Math.sin(r) / (2 * t.Q), i.cw = Math.cos(r), i.a0 = 1 + i.alpha, 
e.a0 = i.a0, e.a.push(-2 * i.cw / i.a0), e.k = 1, e.a.push((1 - i.alpha) / i.a0), 
i;
}
runStage_(t, e) {
let i = e * this.stages[t].k - this.stages[t].a1 * this.stages[t].z[0] - this.stages[t].a2 * this.stages[t].z[1], r = this.stages[t].b0 * i + this.stages[t].b1 * this.stages[t].z[0] + this.stages[t].b2 * this.stages[t].z[1];
return this.stages[t].z[1] = this.stages[t].z[0], this.stages[t].z[0] = i, r;
}
reset() {
for (let t = 0; t < this.stages.length; t++) this.stages[t].z = [ 0, 0 ];
}
},
FIR: class {
constructor(t, e, i) {
let r = 2 * Math.PI * i / e, s = 0;
this.filters = [];
for (let e = 0; e <= t; e++) e - t / 2 == 0 ? this.filters[e] = r : (this.filters[e] = Math.sin(r * (e - t / 2)) / (e - t / 2), 
this.filters[e] *= .54 - .46 * Math.cos(2 * Math.PI * e / t)), s += this.filters[e];
for (let e = 0; e <= t; e++) this.filters[e] /= s;
this.z = this.initZ_();
}
filter(t) {
this.z.buf[this.z.pointer] = t;
let e = 0;
for (let t = 0, i = this.z.buf.length; t < i; t++) e += this.filters[t] * this.z.buf[(this.z.pointer + t) % this.z.buf.length];
return this.z.pointer = (this.z.pointer + 1) % this.z.buf.length, e;
}
reset() {
this.z = this.initZ_();
}
initZ_() {
let t = [];
for (let e = 0; e < this.filters.length - 1; e++) t.push(0);
return {
buf: t,
pointer: 0
};
}
}
};
function y(t, e, i, r = {}) {
let s = (i - e) / e + 1, n = new Float64Array(t.length * s);
r.method = r.method || "cubic";
let a = new u(t.length, n.length, {
method: r.method,
tension: r.tension || 0,
sincFilterSize: r.sincFilterSize || 6,
sincWindow: r.sincWindow || void 0
});
if (void 0 === r.LPF && (r.LPF = _[r.method]), r.LPF) {
r.LPFType = r.LPFType || "IIR";
const s = g[r.LPFType];
if (i > e) {
!function(t, e, i, r) {
for (let s = 0, n = e.length; s < n; s++) e[s] = r.filter(i.interpolate(s, t));
r.reset();
for (let t = e.length - 1; t >= 0; t--) e[t] = r.filter(e[t]);
}(t, n, a, new s(r.LPFOrder || m[r.LPFType], i, e / 2));
} else {
!function(t, e, i, r) {
for (let e = 0, i = t.length; e < i; e++) t[e] = r.filter(t[e]);
r.reset();
for (let e = t.length - 1; e >= 0; e--) t[e] = r.filter(t[e]);
b(t, e, i);
}(t, n, a, new s(r.LPFOrder || m[r.LPFType], e, i / 2));
}
} else b(t, n, a);
return n;
}
function b(t, e, i) {
for (let r = 0, s = e.length; r < s; r++) e[r] = i.interpolate(r, t);
}
var v = t => {
throw TypeError(t);
}, w = (t, e, i) => e.has(t) || v("Cannot " + i), S = (t, e, i) => (w(t, e, "read from private field"), 
i ? i.call(t) : e.get(t)), U = (t, e, i) => e.has(t) ? v("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, i), x = (t, e, i, r) => (w(t, e, "write to private field"), 
r ? r.call(t, i) : e.set(t, i), i);
const E = "KGZ1bmN0aW9uKCl7InVzZSBzdHJpY3QiO2Z1bmN0aW9uIHUobil7aWYobj09PSIvIilyZXR1cm57cGFyZW50Om51bGwsbmFtZToiIn07Y29uc3QgZT1uLnNwbGl0KCIvIikuZmlsdGVyKGk9PmkubGVuZ3RoPjApO2lmKGUubGVuZ3RoPT09MCl0aHJvdyBFcnJvcigiSW52YWxpZCBwYXRoIik7Y29uc3QgYT1lW2UubGVuZ3RoLTFdLHI9Ii8iK2Uuc2xpY2UoMCwtMSkuam9pbigiLyIpO3JldHVybntuYW1lOmEscGFyZW50OnJ9fWFzeW5jIGZ1bmN0aW9uIHcobixlKXtjb25zdHtwYXJlbnQ6YSxuYW1lOnJ9PXUobik7aWYoYT09bnVsbClyZXR1cm4gYXdhaXQgbmF2aWdhdG9yLnN0b3JhZ2UuZ2V0RGlyZWN0b3J5KCk7Y29uc3QgaT1hLnNwbGl0KCIvIikuZmlsdGVyKHQ9PnQubGVuZ3RoPjApO3RyeXtsZXQgdD1hd2FpdCBuYXZpZ2F0b3Iuc3RvcmFnZS5nZXREaXJlY3RvcnkoKTtmb3IoY29uc3QgcyBvZiBpKXQ9YXdhaXQgdC5nZXREaXJlY3RvcnlIYW5kbGUocyx7Y3JlYXRlOmUuY3JlYXRlfSk7aWYoZS5pc0ZpbGUpcmV0dXJuIGF3YWl0IHQuZ2V0RmlsZUhhbmRsZShyLHtjcmVhdGU6ZS5jcmVhdGV9KX1jYXRjaCh0KXtpZih0Lm5hbWU9PT0iTm90Rm91bmRFcnJvciIpcmV0dXJuIG51bGw7dGhyb3cgdH19Y29uc3QgZj17fTtzZWxmLm9ubWVzc2FnZT1hc3luYyBuPT57dmFyIGk7Y29uc3R7ZXZ0VHlwZTplLGFyZ3M6YX09bi5kYXRhO2xldCByPWZbYS5maWxlSWRdO3RyeXtsZXQgdDtjb25zdCBzPVtdO2lmKGU9PT0icmVnaXN0ZXIiKXtjb25zdCBsPWF3YWl0IHcoYS5maWxlUGF0aCx7Y3JlYXRlOiEwLGlzRmlsZTohMH0pO2lmKGw9PW51bGwpdGhyb3cgRXJyb3IoYG5vdCBmb3VuZCBmaWxlOiAke2EuZmlsZUlkfWApO3I9YXdhaXQgbC5jcmVhdGVTeW5jQWNjZXNzSGFuZGxlKHttb2RlOmEubW9kZX0pLGZbYS5maWxlSWRdPXJ9ZWxzZSBpZihlPT09ImNsb3NlIilhd2FpdCByLmNsb3NlKCksZGVsZXRlIGZbYS5maWxlSWRdO2Vsc2UgaWYoZT09PSJ0cnVuY2F0ZSIpYXdhaXQgci50cnVuY2F0ZShhLm5ld1NpemUpO2Vsc2UgaWYoZT09PSJ3cml0ZSIpe2NvbnN0e2RhdGE6bCxvcHRzOm99PW4uZGF0YS5hcmdzO3Q9YXdhaXQgci53cml0ZShsLG8pfWVsc2UgaWYoZT09PSJyZWFkIil7Y29uc3R7b2Zmc2V0Omwsc2l6ZTpvfT1uLmRhdGEuYXJncyxnPW5ldyBVaW50OEFycmF5KG8pLGQ9YXdhaXQgci5yZWFkKGcse2F0Omx9KSxjPWcuYnVmZmVyO3Q9ZD09PW8/YzooKGk9Yy50cmFuc2Zlcik9PW51bGw/dm9pZCAwOmkuY2FsbChjLGQpKT8/Yy5zbGljZSgwLGQpLHMucHVzaCh0KX1lbHNlIGU9PT0iZ2V0U2l6ZSI/dD1hd2FpdCByLmdldFNpemUoKTplPT09ImZsdXNoIiYmYXdhaXQgci5mbHVzaCgpO3NlbGYucG9zdE1lc3NhZ2Uoe2V2dFR5cGU6ImNhbGxiYWNrIixjYklkOm4uZGF0YS5jYklkLHJldHVyblZhbDp0fSxzKX1jYXRjaCh0KXtjb25zdCBzPXQ7c2VsZi5wb3N0TWVzc2FnZSh7ZXZ0VHlwZToidGhyb3dFcnJvciIsY2JJZDpuLmRhdGEuY2JJZCxlcnJNc2c6cy5uYW1lKyI6ICIrcy5tZXNzYWdlK2AKYCtKU09OLnN0cmluZ2lmeShuLmRhdGEpfSl9fX0pKCk7Ci8vIyBzb3VyY2VNYXBwaW5nVVJMPW9wZnMtd29ya2VyLUY0UldscWNfLmpzLm1hcAo=", A = typeof self < "u" && self.Blob && new Blob([ (C = E, 
Uint8Array.from(atob(C), t => t.charCodeAt(0))) ], {
type: "text/javascript;charset=utf-8"
});
var C;
function T(t) {
let e;
try {
if (e = A && (self.URL || self.webkitURL).createObjectURL(A), !e) throw "";
const i = new Worker(e, {
name: null == t ? void 0 : t.name
});
return i.addEventListener("error", () => {
(self.URL || self.webkitURL).revokeObjectURL(e);
}), i;
} catch {
return new Worker("data:text/javascript;base64," + E, {
name: null == t ? void 0 : t.name
});
} finally {
e && (self.URL || self.webkitURL).revokeObjectURL(e);
}
}
async function B(t, e, i) {
const r = function() {
if (z.length < 3) {
const e = t();
return z.push(e), e;
}
{
const t = z[I];
return I = (I + 1) % z.length, t;
}
function t() {
const t = new T;
let e = 0, i = {};
return t.onmessage = ({data: t}) => {
var e, r;
"callback" === t.evtType ? null == (e = i[t.cbId]) || e.resolve(t.returnVal) : "throwError" === t.evtType && (null == (r = i[t.cbId]) || r.reject(Error(t.errMsg))), 
delete i[t.cbId];
}, async function(r, s, n = []) {
e += 1;
const a = new Promise((t, r) => {
i[e] = {
resolve: t,
reject: r
};
});
return t.postMessage({
cbId: e,
evtType: r,
args: s
}, n), a;
};
}
}();
return await r("register", {
fileId: t,
filePath: e,
mode: i
}), {
read: async (e, i) => await r("read", {
fileId: t,
offset: e,
size: i
}),
write: async (e, i) => await r("write", {
fileId: t,
data: e,
opts: i
}, [ ArrayBuffer.isView(e) ? e.buffer : e ]),
close: async () => await r("close", {
fileId: t
}),
truncate: async e => await r("truncate", {
fileId: t,
newSize: e
}),
getSize: async () => await r("getSize", {
fileId: t
}),
flush: async () => await r("flush", {
fileId: t
})
};
}
const z = [];
let I = 0;
function F(t) {
if ("/" === t) return {
parent: null,
name: ""
};
const e = t.split("/").filter(t => t.length > 0);
if (0 === e.length) throw Error("Invalid path");
return {
name: e[e.length - 1],
parent: "/" + e.slice(0, -1).join("/")
};
}
async function k(t, e) {
const {parent: i, name: r} = F(t);
if (null == i) return await navigator.storage.getDirectory();
const s = i.split("/").filter(t => t.length > 0);
try {
let t = await navigator.storage.getDirectory();
for (const i of s) t = await t.getDirectoryHandle(i, {
create: e.create
});
return e.isFile ? await t.getFileHandle(r, {
create: e.create
}) : await t.getDirectoryHandle(r, {
create: e.create
});
} catch (t) {
if ("NotFoundError" === t.name) return null;
throw t;
}
}
async function P(t) {
const {parent: e, name: i} = F(t);
if (null == e) {
const t = await navigator.storage.getDirectory();
for await (const e of t.keys()) await t.removeEntry(e, {
recursive: !0
});
return;
}
const r = await k(e, {
create: !1,
isFile: !1
});
if (null != r) try {
await r.removeEntry(i, {
recursive: !0
});
} catch (t) {
if ("NotFoundError" === t.name) return;
throw t;
}
}
function L(t, e) {
return `${t}/${e}`.replace("//", "/");
}
function R(t) {
return new O(t);
}
var D, M, N;
D = new WeakMap, M = new WeakMap, N = new WeakMap;
let O = class t {
constructor(t) {
U(this, D), U(this, M), U(this, N), x(this, D, t);
const {parent: e, name: i} = F(t);
x(this, M, i), x(this, N, e);
}
get kind() {
return "dir";
}
get name() {
return S(this, M);
}
get path() {
return S(this, D);
}
get parent() {
return null == S(this, N) ? null : R(S(this, N));
}
async create() {
return await k(S(this, D), {
create: !0,
isFile: !1
}), R(S(this, D));
}
async exists() {
return await k(S(this, D), {
create: !1,
isFile: !1
}) instanceof FileSystemDirectoryHandle;
}
async remove(t = {}) {
for (const e of await this.children()) try {
await e.remove(t);
} catch (t) {
console.warn(t);
}
try {
await P(S(this, D));
} catch (t) {
console.warn(t);
}
}
async children() {
const t = await k(S(this, D), {
create: !1,
isFile: !1
});
if (null == t) return [];
const e = [];
for await (const i of t.values()) e.push(("file" === i.kind ? Y : R)(L(S(this, D), i.name)));
return e;
}
async copyTo(e) {
if (!await this.exists()) throw Error(`dir ${this.path} not exists`);
if (e instanceof t) {
const t = await e.exists() ? R(L(e.path, this.name)) : e;
return await t.create(), await Promise.all((await this.children()).map(e => e.copyTo(t))), 
t;
}
if (e instanceof FileSystemDirectoryHandle) return await Promise.all((await this.children()).map(async t => {
"file" === t.kind ? await t.copyTo(await e.getFileHandle(t.name, {
create: !0
})) : await t.copyTo(await e.getDirectoryHandle(t.name, {
create: !0
}));
})), null;
throw Error("Illegal target type");
}
async moveTo(t) {
const e = await this.copyTo(t);
return await this.remove(), e;
}
};
const G = new Map;
function Y(t, e = "rw") {
if ("rw" === e) {
const i = G.get(t) ?? new tt(t, e);
return G.set(t, i), i;
}
return new tt(t, e);
}
async function H(t, e, i = {
overwrite: !0
}) {
if (e instanceof tt) return void await H(t, await e.stream(), i);
const r = await (t instanceof tt ? t : Y(t, "rw")).createWriter();
try {
if (i.overwrite && await r.truncate(0), e instanceof ReadableStream) {
const t = e.getReader();
for (;;) {
const {done: e, value: i} = await t.read();
if (e) break;
await r.write(i);
}
} else await r.write(e);
} catch (t) {
throw t;
} finally {
await r.close();
}
}
let V = 0;
var W, Z, j, X, K, J, Q, $, q;
W = new WeakMap, Z = new WeakMap, j = new WeakMap, X = new WeakMap, K = new WeakMap, 
J = new WeakMap, Q = new WeakMap, $ = new WeakMap, q = new WeakMap;
let tt = class t {
constructor(t, e) {
U(this, W), U(this, Z), U(this, j), U(this, X), U(this, K), U(this, J, 0), U(this, Q, async () => {}), 
U(this, $, (() => {
let t = null;
return () => (x(this, J, S(this, J) + 1), null != t || (t = new Promise(async (e, i) => {
try {
const i = await B(S(this, K), S(this, W), S(this, X));
x(this, Q, async () => {
null != t && (t = null, x(this, J, 0), await i.close().catch(console.error));
}), e([ i, async () => {
x(this, J, S(this, J) - 1), !(S(this, J) > 0) && (t = null, await i.close());
} ]);
} catch (t) {
i(t);
}
})), t);
})()), U(this, q, !1), x(this, K, ++V), x(this, W, t), x(this, X, {
r: "read-only",
rw: "readwrite",
"rw-unsafe": "readwrite-unsafe"
}[e]);
const {parent: i, name: r} = F(t);
if (null == i) throw Error("Invalid path");
x(this, j, r), x(this, Z, i);
}
get kind() {
return "file";
}
get path() {
return S(this, W);
}
get name() {
return S(this, j);
}
get parent() {
return null == S(this, Z) ? null : R(S(this, Z));
}
async createWriter() {
if ("read-only" === S(this, X)) throw Error("file is read-only");
if (S(this, q)) throw Error("Other writer have not been closed");
x(this, q, !0);
try {
const t = new TextEncoder, [e, i] = await S(this, $).call(this);
let r = await e.getSize(), s = !1;
return {
write: async (i, n = {}) => {
if (s) throw Error("Writer is closed");
const a = "string" == typeof i ? t.encode(i) : i, o = n.at ?? r, h = a.byteLength;
return r = o + h, await e.write(a, {
at: o
});
},
truncate: async t => {
if (s) throw Error("Writer is closed");
await e.truncate(t), r > t && (r = t);
},
flush: async () => {
if (s) throw Error("Writer is closed");
await e.flush();
},
close: async () => {
if (s) throw Error("Writer is closed");
s = !0, x(this, q, !1), await i();
}
};
} catch (t) {
throw x(this, q, !1), t;
}
}
async createReader() {
const [t, e] = await S(this, $).call(this);
let i = !1, r = 0;
return {
read: async (e, s = {}) => {
if (i) throw Error("Reader is closed");
const n = s.at ?? r, a = await t.read(n, e);
return r = n + a.byteLength, a;
},
getSize: async () => {
if (i) throw Error("Reader is closed");
return await t.getSize();
},
close: async () => {
i || (i = !0, await e());
}
};
}
async text() {
return (new TextDecoder).decode(await this.arrayBuffer());
}
async arrayBuffer() {
const t = await k(S(this, W), {
create: !1,
isFile: !0
});
return null == t ? new ArrayBuffer(0) : (await t.getFile()).arrayBuffer();
}
async stream() {
const t = await this.getOriginFile();
return null == t ? new ReadableStream({
pull: t => {
t.close();
}
}) : t.stream();
}
async getOriginFile() {
var t;
return null == (t = await k(S(this, W), {
create: !1,
isFile: !0
})) ? void 0 : t.getFile();
}
async getSize() {
const t = await k(S(this, W), {
create: !1,
isFile: !0
});
return null == t ? 0 : (await t.getFile()).size;
}
async exists() {
return await k(S(this, W), {
create: !1,
isFile: !0
}) instanceof FileSystemFileHandle;
}
async remove(t = {}) {
if (!0 === t.force) return await S(this, Q).call(this), await P(S(this, W)), void G.delete(S(this, W));
if (S(this, J) > 0) throw Error("exists unclosed reader/writer");
await P(S(this, W));
}
async copyTo(e) {
if (e instanceof t) return e.path === this.path ? this : (await H(e, this), e);
if (e instanceof O) {
if (!await this.exists()) throw Error(`file ${this.path} not exists`);
return await this.copyTo(Y(L(e.path, this.name)));
}
if (e instanceof FileSystemFileHandle) return await (await this.stream()).pipeTo(await e.createWritable()), 
null;
throw Error("Illegal target type");
}
async moveTo(t) {
const e = await this.copyTo(t);
return await this.remove(), e;
}
};
const et = "/.opfs-tools-temp-dir";
async function it(t) {
try {
if ("file" === t.kind) {
if (!await t.exists()) return !0;
const e = await t.createWriter();
await e.truncate(0), await e.close(), await t.remove();
} else await t.remove();
return !0;
} catch (t) {
return console.warn(t), !1;
}
}
const rt = [];
let st = !1;
!async function() {
var t;
!0 !== globalThis.__opfs_tools_tmpfile_init__ && (globalThis.__opfs_tools_tmpfile_init__ = !0, 
null != globalThis.FileSystemDirectoryHandle && null != globalThis.FileSystemFileHandle && null != (null == (t = globalThis.navigator) ? void 0 : t.storage.getDirectory) && (setInterval(async () => {
for (const t of await R(et).children()) {
const e = /^\d+-(\d+)$/.exec(t.name);
(null == e || Date.now() - Number(e[1]) > 2592e5) && await it(t);
}
}, 6e4), await async function() {
if (null == globalThis.localStorage) return;
const t = "OPFS_TOOLS_EXPIRES_TMP_FILES";
st || (st = !0, globalThis.addEventListener("unload", () => {
0 !== rt.length && localStorage.setItem(t, `${localStorage.getItem(t) ?? ""},${rt.join(",")}`);
}));
let e = localStorage.getItem(t) ?? "";
for (const t of e.split(",")) 0 !== t.length && await it(Y(`${et}/${t}`)) && (e = e.replace(t, ""));
localStorage.setItem(t, e.replace(/,{2,}/g, ","));
}()));
}();
function nt(t) {
if ("f32-planar" === t.format) {
const e = [];
for (let i = 0; i < t.numberOfChannels; i += 1) {
const r = t.allocationSize({
planeIndex: i
}), s = new ArrayBuffer(r);
t.copyTo(s, {
planeIndex: i
}), e.push(new Float32Array(s));
}
return e;
}
if ("f32" === t.format) {
const e = new ArrayBuffer(t.allocationSize({
planeIndex: 0
}));
return t.copyTo(e, {
planeIndex: 0
}), function(t, e) {
const i = t.length / e, r = Array.from({
length: e
}, () => new Float32Array(i));
for (let s = 0; s < i; s++) for (let i = 0; i < e; i++) r[i][s] = t[s * e + i];
return r;
}(new Float32Array(e), t.numberOfChannels);
}
if ("s16" === t.format) {
const e = new ArrayBuffer(t.allocationSize({
planeIndex: 0
}));
return t.copyTo(e, {
planeIndex: 0
}), function(t, e) {
const i = t.length / e, r = Array.from({
length: e
}, () => new Float32Array(i));
for (let s = 0; s < i; s++) for (let i = 0; i < e; i++) {
const n = t[s * e + i];
r[i][s] = n / 32768;
}
return r;
}(new Int16Array(e), t.numberOfChannels);
}
throw Error("Unsupported audio data format");
}
function at(t) {
return Array(t.numberOfChannels).fill(0).map((e, i) => t.getChannelData(i));
}
function ot(t) {
return new Promise(e => {
const i = a(() => {
i(), e();
}, t);
});
}
const ht = 48e3, lt = 2, dt = "mp4a.40.2";
function pt(e, i) {
const r = i.videoTracks[0], s = {};
if (null != r) {
const n = function(e) {
for (const i of e.mdia.minf.stbl.stsd.entries) {
const e = i.avcC ?? i.hvcC ?? i.av1C ?? i.vpcC;
if (null != e) {
const i = new t.DataStream(void 0, 0, t.DataStream.BIG_ENDIAN);
return e.write(i), new Uint8Array(i.buffer.slice(8));
}
}
}(e.getTrackById(r.id))?.buffer, {descKey: a, type: o} = r.codec.startsWith("avc1") ? {
descKey: "avcDecoderConfigRecord",
type: "avc1"
} : r.codec.startsWith("hvc1") ? {
descKey: "hevcDecoderConfigRecord",
type: "hvc1"
} : {
descKey: "",
type: ""
};
"" !== a && (s.videoTrackConf = {
timescale: r.timescale,
duration: r.duration,
width: r.video.width,
height: r.video.height,
brands: i.brands,
type: o,
[a]: n
}), s.videoDecoderConf = {
codec: r.codec,
codedHeight: r.video.height,
codedWidth: r.video.width,
description: n
};
}
const n = i.audioTracks[0];
if (null != n) {
const t = function(t, e = "mp4a") {
return t.moov?.traks.map(t => t.mdia.minf.stbl.stsd.entries).flat().find(({type: t}) => t === e)?.esds;
}(e), i = null == t ? {} : function(t) {
let e = "mp4a";
const i = t.esd.descs[0];
if (null == i) return {};
e += "." + i.oti.toString(16);
const r = i.descs[0];
if (null == r) return e.endsWith("40") && (e += ".2"), {
codec: e
};
const s = (248 & r.data[0]) >> 3;
e += "." + s;
const [n, a] = r.data, o = ((7 & n) << 1) + (a >> 7), h = (127 & a) >> 3;
return {
codec: e,
sampleRate: [ 96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350 ][o],
numberOfChannels: h
};
}(t);
s.audioTrackConf = {
timescale: n.timescale,
samplerate: i.sampleRate ?? n.audio.sample_rate,
channel_count: i.numberOfChannels ?? n.audio.channel_count,
hdlr: "soun",
type: n.codec.startsWith("mp4a") ? "mp4a" : n.codec,
description: t
}, s.audioDecoderConf = {
codec: i.codec ?? dt,
numberOfChannels: i.numberOfChannels ?? n.audio.channel_count,
sampleRate: i.sampleRate ?? n.audio.sample_rate
};
}
return s;
}
let ct = 0;
function ut(t) {
return "file" === t.kind && t.createReader instanceof Function;
}
class ft {
#t=ct++;
#e=c.create(`MP4Clip id:${this.#t},`);
ready;
#i=!1;
#r={
duration: 0,
width: 0,
height: 0,
audioSampleRate: 0,
audioChanCount: 0
};
get meta() {
return {
...this.#r
};
}
#s;
#n=[];
async getFileHeaderBinData() {
await this.ready;
const t = await this.#s.getOriginFile();
if (null == t) throw Error("MP4Clip localFile is not origin file");
return await new Blob(this.#n.map(({start: e, size: i}) => t.slice(e, e + i))).arrayBuffer();
}
#a={
perspective: 1,
rotationRad: 0,
rotationDeg: 0,
scaleX: 1,
scaleY: 1,
translateX: 0,
translateY: 0
};
#o=t => t;
#h=1;
#l=[];
#d=[];
#p=null;
#c=null;
#u={
video: null,
audio: null
};
#f={
audio: !0
};
constructor(t, e = {}) {
if (!(t instanceof ReadableStream || ut(t) || Array.isArray(t.videoSamples))) throw Error("Illegal argument");
this.#f = {
audio: !0,
...e
}, this.#h = "object" == typeof e.audio && "volume" in e.audio ? e.audio.volume : 1;
this.#s = ut(t) ? t : "localFile" in t ? t.localFile : function() {
const t = `${Math.random().toString().slice(2)}-${Date.now()}`;
return rt.push(t), Y(`${et}/${t}`);
}(), this.ready = (t instanceof ReadableStream ? (async t => (await H(this.#s, t), 
this.#s))(t).then(t => _t(t, this.#f)) : ut(t) ? _t(t, this.#f) : Promise.resolve(t)).then(async ({videoSamples: t, audioSamples: e, decoderConf: i, headerBoxPos: r, parsedMatrix: s}) => {
this.#l = t, this.#d = e, this.#u = i, this.#n = r, this.#a = s;
const {videoFrameFinder: n, audioFrameFinder: a} = function(t, e, i, r, s) {
return {
audioFrameFinder: 0 === s || null == t.audio || 0 === r.length ? null : new yt(e, r, t.audio, {
volume: s,
targetSampleRate: ht
}),
videoFrameFinder: null == t.video || 0 === i.length ? null : new gt(e, i, t.video)
};
}({
video: null == i.video ? null : {
...i.video,
hardwareAcceleration: this.#f.__unsafe_hardwareAcceleration__
},
audio: i.audio
}, await this.#s.createReader(), t, e, !1 !== this.#f.audio ? this.#h : 0);
this.#p = n, this.#c = a;
const {codedWidth: o, codedHeight: h} = i.video ?? {};
return o && h && (this.#o = function(t, e, i) {
const r = (90 * Math.round(i / 90) + 360) % 360;
if (0 === r) return t => t;
const s = 90 === r || 270 === r ? e : t, n = 90 === r || 270 === r ? t : e, a = new OffscreenCanvas(s, n), o = a.getContext("2d");
return o.translate(s / 2, n / 2), o.rotate(-r * Math.PI / 180), o.translate(-t / 2, -e / 2), 
t => {
if (null == t) return null;
o.drawImage(t, 0, 0);
const e = new VideoFrame(a, {
timestamp: t.timestamp,
duration: t.duration ?? void 0
});
return t.close(), e;
};
}(o, h, s.rotationDeg)), this.#r = function(t, e, i, r) {
const s = {
duration: 0,
width: 0,
height: 0,
audioSampleRate: 0,
audioChanCount: 0
};
if (null != t.video && e.length > 0) {
s.width = t.video.codedWidth ?? 0, s.height = t.video.codedHeight ?? 0;
const e = (90 * Math.round(r / 90) + 360) % 360;
(90 === e || 270 === e) && ([s.width, s.height] = [ s.height, s.width ]);
}
null != t.audio && i.length > 0 && (s.audioSampleRate = ht, s.audioChanCount = lt);
let n = 0, a = 0;
if (e.length > 0) for (let t = e.length - 1; t >= 0; t--) {
const i = e[t];
if (!i.deleted) {
n = i.cts + i.duration;
break;
}
}
if (i.length > 0) {
const t = i.at(-1);
a = t.cts + t.duration;
}
return s.duration = Math.max(n, a), s;
}(i, t, e, s.rotationDeg), this.#e.info("MP4Clip meta:", this.#r), {
...this.#r
};
});
}
tickInterceptor=async (t, e) => e;
async tick(t) {
if (t >= this.#r.duration) return await this.tickInterceptor(t, {
audio: await (this.#c?.find(t)) ?? [],
state: "done"
});
const [e, i] = await Promise.all([ this.#c?.find(t) ?? [], this.#p?.find(t).then(this.#o) ]);
return null == i ? await this.tickInterceptor(t, {
audio: e,
state: "success"
}) : await this.tickInterceptor(t, {
video: i,
audio: e,
state: "success"
});
}
#_=new AbortController;
async thumbnails(t = 100, e) {
this.#_.abort(), this.#_ = new AbortController;
const i = this.#_.signal;
await this.ready;
const r = "generate thumbnails aborted";
if (i.aborted) throw Error(r);
const {width: s, height: n} = this.#r, a = function(t, e, i) {
const r = new OffscreenCanvas(t, e), s = r.getContext("2d");
return async n => (s.drawImage(n, 0, 0, t, e), n.close(), await r.convertToBlob(i));
}(t, Math.round(n * (t / s)), {
quality: .1,
type: "image/png"
});
return new Promise(async (t, s) => {
let n = [];
const o = this.#u.video;
if (null == o || 0 === this.#l.length) return void h();
async function h() {
i.aborted || t(await Promise.all(n.map(async t => ({
ts: t.ts,
img: await t.img
}))));
}
function l(t) {
n.push({
ts: t.timestamp,
img: a(t)
});
}
i.addEventListener("abort", () => {
s(Error(r));
});
const {start: d = 0, end: p = this.#r.duration, step: u} = e ?? {};
if (u) {
let t = d;
const e = new gt(await this.#s.createReader(), this.#l, {
...o,
hardwareAcceleration: this.#f.__unsafe_hardwareAcceleration__
});
for (;t <= p && !i.aborted; ) {
const i = await e.find(t);
i && l(i), t += u;
}
e.destroy(), h();
} else await async function(t, e, i, r, s, n) {
const a = await e.createReader(), o = await vt(t.filter(t => !t.deleted && t.is_sync && t.cts >= s.start && t.cts <= s.end), a);
if (0 === o.length || r.aborted) return void n(null, !0);
let h = 0;
function l(t = !1) {
const e = {
...i,
...t ? {
hardwareAcceleration: "prefer-software"
} : {}
}, s = new VideoDecoder({
output: t => {
h += 1;
const e = h === o.length;
n(t, e), e && (a.close(), "closed" !== s.state && s.close());
},
error: t => {
const i = `thumbnails decoder error: ${t.message}, config: ${JSON.stringify(e)}, state: ${JSON.stringify({
qSize: s.decodeQueueSize,
state: s.state,
outputCnt: h,
inputCnt: o.length
})}`;
throw c.error(i), Error(i);
}
});
return r.addEventListener("abort", () => {
a.close(), "closed" !== s.state && s.close();
}), s.configure(e), s;
}
wt(l(), o, {
onDecodingError: t => {
c.warn("thumbnailsByKeyFrame", t), 0 === h ? wt(l(!0), o, {
onDecodingError: t => {
a.close(), c.error("thumbnailsByKeyFrame retry soft deocde", t);
}
}) : (n(null, !0), a.close());
}
});
}(this.#l, this.#s, o, i, {
start: d,
end: p
}, (t, e) => {
null != t && l(t), e && h();
});
});
}
async split(t) {
if (await this.ready, t <= 0 || t >= this.#r.duration) throw Error('"time" out of bounds');
const [e, i] = function(t, e) {
if (0 === t.length) return [];
let i = 0, r = 0, s = -1;
for (let n = 0; n < t.length; n++) {
const a = t[n];
if (-1 === s && e < a.cts && (s = n - 1), a.is_idr) {
if (-1 !== s) {
r = n;
break;
}
i = n;
}
}
const n = t[s];
if (null == n) throw Error("Not found video sample by time");
const a = t.slice(0, 0 === r ? t.length : r).map(t => ({
...t
}));
for (let t = i; t < a.length; t++) {
const i = a[t];
e < i.cts && (i.deleted = !0, i.cts = -1);
}
St(a);
const o = t.slice(n.is_idr ? s : i).map(t => ({
...t,
cts: t.cts - e
}));
for (const t of o) t.cts < 0 && (t.deleted = !0, t.cts = -1);
return St(o), [ a, o ];
}(this.#l, t), [r, s] = function(t, e) {
if (0 === t.length) return [ void 0, void 0 ];
if (t[0].cts >= e) return [ void 0, t.map(t => ({
...t
})) ];
if (t[t.length - 1].cts < e) return [ t.map(t => ({
...t
})), void 0 ];
let i = -1;
for (let r = 0; r < t.length; r++) {
const s = t[r];
if (!(e > s.cts)) {
i = r;
break;
}
}
if (-1 === i) throw Error("Not found audio sample by time");
const r = t.slice(0, i).map(t => ({
...t
})), s = t.slice(i).map(t => ({
...t,
cts: t.cts - e
}));
return [ r, s ];
}(this.#d, t), n = new ft({
localFile: this.#s,
videoSamples: e ?? [],
audioSamples: r ?? [],
decoderConf: this.#u,
headerBoxPos: this.#n,
parsedMatrix: this.#a
}, this.#f), a = new ft({
localFile: this.#s,
videoSamples: i ?? [],
audioSamples: s ?? [],
decoderConf: this.#u,
headerBoxPos: this.#n,
parsedMatrix: this.#a
}, this.#f);
return await Promise.all([ n.ready, a.ready ]), [ n, a ];
}
async clone() {
await this.ready;
const t = new ft({
localFile: this.#s,
videoSamples: [ ...this.#l ],
audioSamples: [ ...this.#d ],
decoderConf: this.#u,
headerBoxPos: this.#n,
parsedMatrix: this.#a
}, this.#f);
return await t.ready, t.tickInterceptor = this.tickInterceptor, t;
}
async splitTrack() {
await this.ready;
const t = [];
if (this.#l.length > 0) {
const e = new ft({
localFile: this.#s,
videoSamples: [ ...this.#l ],
audioSamples: [],
decoderConf: {
video: this.#u.video,
audio: null
},
headerBoxPos: this.#n,
parsedMatrix: this.#a
}, this.#f);
await e.ready, e.tickInterceptor = this.tickInterceptor, t.push(e);
}
if (this.#d.length > 0) {
const e = new ft({
localFile: this.#s,
videoSamples: [],
audioSamples: [ ...this.#d ],
decoderConf: {
audio: this.#u.audio,
video: null
},
headerBoxPos: this.#n,
parsedMatrix: this.#a
}, this.#f);
await e.ready, e.tickInterceptor = this.tickInterceptor, t.push(e);
}
return t;
}
destroy() {
this.#i || (this.#e.info("MP4Clip destroy"), this.#i = !0, this.#p?.destroy(), this.#c?.destroy());
}
}
async function _t(e, i = {}) {
let r = null;
const s = {
video: null,
audio: null
};
let n = [], a = [], o = [];
const h = {
perspective: 1,
rotationRad: 0,
rotationDeg: 0,
scaleX: 1,
scaleY: 1,
translateX: 0,
translateY: 0
};
let l = -1, d = -1;
const p = await e.createReader();
await async function(e, i, r) {
const s = t.createFile(!1);
s.onReady = t => {
i({
mp4boxFile: s,
info: t
});
const e = t.videoTracks[0]?.id;
null != e && s.setExtractionOptions(e, "video", {
nbSamples: 100
});
const r = t.audioTracks[0]?.id;
null != r && s.setExtractionOptions(r, "audio", {
nbSamples: 100
}), s.start();
}, s.onSamples = r, await async function() {
let t = 0;
for (;;) {
const i = await e.read(31457280, {
at: t
});
if (0 === i.byteLength) break;
i.fileStart = t;
const r = s.appendBuffer(i);
if (null == r) break;
t = r;
}
s.stop();
}();
}(p, async t => {
r = t.info;
const e = t.mp4boxFile.ftyp;
o.push({
start: e.start,
size: e.size
});
const i = t.mp4boxFile.moov;
o.push({
start: i.start,
size: i.size
}), Object.assign(h, function(t) {
if (9 !== t?.length) return {};
const e = new Int32Array(t.buffer), i = e[0] / 65536, r = e[1] / 65536, s = e[3] / 65536, n = e[4] / 65536, a = e[6] / 65536, o = e[7] / 65536, h = e[8] / (1 << 30), l = Math.sqrt(i * i + s * s), d = Math.sqrt(r * r + n * n), p = Math.atan2(s, i);
return {
scaleX: l,
scaleY: d,
rotationRad: p,
rotationDeg: 180 * p / Math.PI,
translateX: a,
translateY: o,
perspective: h
};
}(r.videoTracks[0]?.matrix));
let {videoDecoderConf: n, audioDecoderConf: a} = pt(t.mp4boxFile, t.info);
if (s.video = n ?? null, s.audio = a ?? null, null == n && null == a && c.error("MP4Clip no video and audio track"), 
null != a) {
const {supported: t} = await AudioDecoder.isConfigSupported(a);
t || c.error(`MP4Clip audio codec is not supported: ${a.codec}`);
}
if (null != n) {
const {supported: t} = await VideoDecoder.isConfigSupported(n);
t || c.error(`MP4Clip video codec is not supported: ${n.codec}`);
}
c.info("mp4BoxFile moov ready", {
...t.info,
tracks: null,
videoTracks: null,
audioTracks: null
}, s);
}, (t, e, r) => {
if ("video" === e) {
-1 === l && (l = r[0].dts);
for (const t of r) n.push(mt(t, l, "video"));
} else if ("audio" === e && i.audio) {
-1 === d && (d = r[0].dts);
for (const t of r) a.push(mt(t, d, "audio"));
}
}), await p.close();
const u = n.at(-1) ?? a.at(-1);
if (null == r) throw Error("MP4Clip stream is done, but not emit ready");
if (null == u) throw Error("MP4Clip stream not contain any sample");
return St(n), c.info("mp4 stream parsed"), {
videoSamples: n,
audioSamples: a,
decoderConf: s,
headerBoxPos: o,
parsedMatrix: h
};
}
function mt(t, e = 0, i) {
let r = t.offset;
const s = "video" === i && t.is_sync ? function(t, e) {
if ("avc1" !== e && "hvc1" !== e) return 0;
const i = new DataView(t.buffer);
for (let r = 0; r < t.byteLength - 4; ) {
if ("avc1" === e) {
const t = 31 & i.getUint8(r + 4);
if (5 === t || 7 === t || 8 === t) return r;
} else if ("hvc1" === e) {
const t = i.getUint8(r + 4) >> 1 & 63;
if (19 === t || 20 === t || 32 === t || 33 === t || 34 === t) return r;
}
r += i.getUint32(r) + 4;
}
return -1;
}(t.data, t.description.type) : -1;
let n = t.size;
return s > 0 && (r += s, n -= s), {
...t,
is_idr: s >= 0,
offset: r,
size: n,
cts: (t.cts - e) / t.timescale * 1e6,
dts: (t.dts - e) / t.timescale * 1e6,
duration: t.duration / t.timescale * 1e6,
timescale: 1e6,
data: "video" === i ? null : t.data
};
}
class gt {
constructor(t, e, i) {
this.localFileReader = t, this.samples = e, this.conf = i;
}
#t=null;
#e=0;
#i={
abort: !1,
st: performance.now()
};
find=async t => {
(null == this.#t || "closed" === this.#t.state || t <= this.#e || t - this.#e > 3e6) && this.#f(t), 
this.#i.abort = !0, this.#e = t, this.#i = {
abort: !1,
st: performance.now()
};
const e = await this.#p(t, this.#t, this.#i);
return this.#l = 0, e;
};
#r=0;
#s=!1;
#n=0;
#a=[];
#o=0;
#h=0;
#l=0;
#d=!1;
#p=async (t, e, i) => {
if (null == e || "closed" === e.state || i.abort) return null;
if (this.#a.length > 0) {
const r = this.#a[0];
return t < r.timestamp ? null : (this.#a.shift(), t > r.timestamp + (r.duration ?? 0) ? (r.close(), 
await this.#p(t, e, i)) : (!this.#d && this.#a.length < 10 && this.#u(e).catch(e => {
throw this.#d = !0, this.#f(t), e;
}), r));
}
if (this.#c || this.#o < this.#h && e.decodeQueueSize > 0) {
if (performance.now() - i.st > 6e3) throw Error(`MP4Clip.tick video timeout, ${JSON.stringify(this.#_())}`);
this.#l += 1, await ot(15);
} else {
if (this.#n >= this.samples.length) return null;
try {
await this.#u(e);
} catch (e) {
throw this.#f(t), e;
}
}
return await this.#p(t, e, i);
};
#c=!1;
#u=async t => {
if (this.#c || t.decodeQueueSize > 600) return;
let e = this.#n + 1;
if (e > this.samples.length) return;
this.#c = !0;
let i = !1;
for (;e < this.samples.length; e++) {
const t = this.samples[e];
if (!i && !t.deleted && (i = !0), t.is_idr) break;
}
if (i) {
const i = this.samples.slice(this.#n, e);
if (!0 !== i[0]?.is_idr) c.warn("First sample not idr frame"); else {
const e = performance.now(), r = await vt(i, this.localFileReader), s = performance.now() - e;
if (s > 1e3) {
const t = i[0], e = i.at(-1), r = e.offset + e.size - t.offset;
c.warn(`Read video samples time cost: ${Math.round(s)}ms, file chunk size: ${r}`);
}
if ("closed" === t.state) return;
this.#r = r[0]?.duration ?? 0, wt(t, r, {
onDecodingError: t => {
if (this.#s) throw t;
0 === this.#o && (this.#s = !0, c.warn("Downgrade to software decode"), this.#f());
}
}), this.#h += r.length;
}
}
this.#n = e, this.#c = !1;
};
#f=t => {
if (this.#c = !1, this.#a.forEach(t => t.close()), this.#a = [], null == t || 0 === t) this.#n = 0; else {
let e = 0;
for (let i = 0; i < this.samples.length; i++) {
const r = this.samples[i];
if (r.is_idr && (e = i), !(r.cts < t)) {
this.#n = e;
break;
}
}
}
this.#h = 0, this.#o = 0, "closed" !== this.#t?.state && this.#t?.close();
const e = {
...this.conf,
...this.#s ? {
hardwareAcceleration: "prefer-software"
} : {}
};
this.#t = new VideoDecoder({
output: t => {
if (this.#o += 1, -1 === t.timestamp) return void t.close();
let e = t;
null == t.duration && (e = new VideoFrame(t, {
duration: this.#r
}), t.close()), this.#a.push(e);
},
error: t => {
if (t.message.includes("Codec reclaimed due to inactivity")) return this.#t = null, 
void c.warn(t.message);
const i = `VideoFinder VideoDecoder err: ${t.message}, config: ${JSON.stringify(e)}, state: ${JSON.stringify(this.#_())}`;
throw c.error(i), Error(i);
}
}), this.#t.configure(e);
};
#_=() => ({
time: this.#e,
decState: this.#t?.state,
decQSize: this.#t?.decodeQueueSize,
decCusorIdx: this.#n,
sampleLen: this.samples.length,
inputCnt: this.#h,
outputCnt: this.#o,
cacheFrameLen: this.#a.length,
softDeocde: this.#s,
clipIdCnt: ct,
sleepCnt: this.#l,
memInfo: Ut()
});
destroy=() => {
"closed" !== this.#t?.state && this.#t?.close(), this.#t = null, this.#i.abort = !0, 
this.#a.forEach(t => t.close()), this.#a = [], this.localFileReader.close();
};
}
class yt {
constructor(t, e, i, r) {
this.localFileReader = t, this.samples = e, this.conf = i, this.#t = r.volume, this.#e = r.targetSampleRate;
}
#t=1;
#e;
#i=null;
#r={
abort: !1,
st: performance.now()
};
find=async t => {
const e = t <= this.#s || t - this.#s > 1e5;
(null == this.#i || "closed" === this.#i.state || e) && this.#d(), e && (this.#s = t, 
this.#n = function(t, e) {
for (let i = 0; i < e.length; i++) {
const r = e[i];
if (t >= r.cts && t < r.cts + r.duration) return i;
if (r.cts > t) break;
}
return 0;
}(t, this.samples)), this.#r.abort = !0;
const i = t - this.#s;
this.#s = t, this.#r = {
abort: !1,
st: performance.now()
};
const r = await this.#h(Math.ceil(i * (this.#e / 1e6)), this.#i, this.#r);
return this.#o = 0, r;
};
#s=0;
#n=0;
#a={
frameCnt: 0,
data: []
};
#o=0;
#h=async (t, e = null, i) => {
if (null == e || i.abort || "closed" === e.state || 0 === t) return [];
const r = this.#a.frameCnt - t;
if (r > 0) return r < ht / 10 && this.#l(e), bt(this.#a, t);
if (e.decoding) {
if (performance.now() - i.st > 3e3) throw i.abort = !0, Error(`MP4Clip.tick audio timeout, ${JSON.stringify(this.#p())}`);
this.#o += 1, await ot(15);
} else {
if (this.#n >= this.samples.length - 1) return bt(this.#a, this.#a.frameCnt);
this.#l(e);
}
return this.#h(t, e, i);
};
#l=t => {
if (t.decodeQueueSize > 10) return;
const e = [];
let i = this.#n;
for (;i < this.samples.length; ) {
const t = this.samples[i];
if (i += 1, !t.deleted && (e.push(t), e.length >= 10)) break;
}
this.#n = i, t.decode(e.map(t => new EncodedAudioChunk({
type: "key",
timestamp: t.cts,
duration: t.duration,
data: t.data
})));
};
#d=() => {
this.#s = 0, this.#n = 0, this.#a = {
frameCnt: 0,
data: []
}, this.#i?.close(), this.#i = function(t, e, i) {
let r = 0, s = 0;
const n = t => {
if (s += 1, 0 !== t.length) {
if (1 !== e.volume) for (const i of t) for (let t = 0; t < i.length; t++) i[t] *= e.volume;
1 === t.length && (t = [ t[0], t[0] ]), i(t);
}
}, a = function(t) {
const e = [];
let i = 0;
function r(t, i) {
e[i] = t, s();
}
function s() {
const r = e[i];
null != r && (t(r), i += 1, s());
}
let n = 0;
return t => {
const e = n;
n += 1, t().then(t => r(t, e)).catch(t => r(t, e));
};
}(n), o = e.resampleRate !== t.sampleRate;
let h = new AudioDecoder({
output: t => {
const i = nt(t);
o ? a(() => async function(t, e, i) {
const r = t.length, s = Array(i.chanCount).fill(0).map(() => new Float32Array(0));
if (0 === r) return s;
const n = Math.max(...t.map(t => t.length));
if (0 === n) return s;
if (null == globalThis.OfflineAudioContext) return t.map(t => new Float32Array(y(t, e, i.rate, {
method: "sinc",
LPF: !1
})));
const a = new globalThis.OfflineAudioContext(i.chanCount, n * i.rate / e, i.rate), o = a.createBufferSource(), h = a.createBuffer(r, n, e);
return t.forEach((t, e) => h.copyToChannel(t, e)), o.buffer = h, o.connect(a.destination), 
o.start(), at(await a.startRendering());
}(i, t.sampleRate, {
rate: e.resampleRate,
chanCount: t.numberOfChannels
})) : n(i), t.close();
},
error: t => {
t.message.includes("Codec reclaimed due to inactivity") || l("MP4Clip AudioDecoder err", t);
}
});
function l(t, e) {
const i = `${t}: ${e.message}, state: ${JSON.stringify({
qSize: h.decodeQueueSize,
state: h.state,
inputCnt: r,
outputCnt: s
})}`;
throw c.error(i), Error(i);
}
return h.configure(t), {
decode(t) {
r += t.length;
try {
for (const e of t) h.decode(e);
} catch (t) {
l("decode audio chunk error", t);
}
},
close() {
"closed" !== h.state && h.close();
},
get decoding() {
return r > s && h.decodeQueueSize > 0;
},
get state() {
return h.state;
},
get decodeQueueSize() {
return h.decodeQueueSize;
}
};
}(this.conf, {
resampleRate: ht,
volume: this.#t
}, t => {
this.#a.data.push(t), this.#a.frameCnt += t[0].length;
});
};
#p=() => ({
time: this.#s,
decState: this.#i?.state,
decQSize: this.#i?.decodeQueueSize,
decCusorIdx: this.#n,
sampleLen: this.samples.length,
pcmLen: this.#a.frameCnt,
clipIdCnt: ct,
sleepCnt: this.#o,
memInfo: Ut()
});
destroy=() => {
this.#i = null, this.#r.abort = !0, this.#a = {
frameCnt: 0,
data: []
}, this.localFileReader.close();
};
}
function bt(t, e) {
const i = [ new Float32Array(e), new Float32Array(e) ];
let r = 0, s = 0;
for (;s < t.data.length; ) {
const [n, a] = t.data[s];
if (r + n.length > e) {
const o = e - r;
i[0].set(n.subarray(0, o), r), i[1].set(a.subarray(0, o), r), t.data[s][0] = n.subarray(o, n.length), 
t.data[s][1] = a.subarray(o, a.length);
break;
}
i[0].set(n, r), i[1].set(a, r), r += n.length, s++;
}
return t.data = t.data.slice(s), t.frameCnt -= e, i;
}
async function vt(t, e) {
const i = t[0], r = t.at(-1);
if (null == r) return [];
const s = r.offset + r.size - i.offset;
if (s < 3e7) {
const r = new Uint8Array(await e.read(s, {
at: i.offset
}));
return t.map(t => {
const e = t.offset - i.offset;
return new EncodedVideoChunk({
type: t.is_sync ? "key" : "delta",
timestamp: t.cts,
duration: t.duration,
data: r.subarray(e, e + t.size)
});
});
}
return await Promise.all(t.map(async t => new EncodedVideoChunk({
type: t.is_sync ? "key" : "delta",
timestamp: t.cts,
duration: t.duration,
data: await e.read(t.size, {
at: t.offset
})
})));
}
function wt(t, e, i) {
if ("configured" === t.state) {
for (let i = 0; i < e.length; i++) t.decode(e[i]);
t.flush().catch(t => {
if (!(t instanceof Error)) throw t;
if (t.message.includes("Decoding error") && null != i.onDecodingError) i.onDecodingError(t); else if (!t.message.includes("Aborted due to close")) throw t;
});
}
}
function St(t) {
let e = 0, i = null;
for (const r of t) if (!r.deleted) {
if (r.is_sync && (e += 1), e >= 2) break;
(null == i || r.cts < i.cts) && (i = r);
}
null != i && i.cts < 2e5 && (i.duration += i.cts, i.cts = 0);
}
function Ut() {
try {
const t = performance.memory;
return {
jsHeapSizeLimit: t.jsHeapSizeLimit,
totalJSHeapSize: t.totalJSHeapSize,
usedJSHeapSize: t.usedJSHeapSize,
percentUsed: (t.usedJSHeapSize / t.jsHeapSizeLimit).toFixed(3),
percentTotal: (t.totalJSHeapSize / t.jsHeapSizeLimit).toFixed(3)
};
} catch {
return {};
}
}
const xt = Symbol("Comlink.proxy"), Et = Symbol("Comlink.endpoint"), At = Symbol("Comlink.releaseProxy"), Ct = Symbol("Comlink.finalizer"), Tt = Symbol("Comlink.thrown"), Bt = t => "object" == typeof t && null !== t || "function" == typeof t, zt = {
canHandle: t => Bt(t) && t[xt],
serialize(t) {
const {port1: e, port2: i} = new MessageChannel;
return Ft(t, e), [ i, [ i ] ];
},
deserialize: t => (t.start(), function(t, e) {
const i = new Map;
return t.addEventListener("message", function(t) {
const {data: e} = t;
if (!e || !e.id) return;
const r = i.get(e.id);
if (r) try {
r(e);
} finally {
i.delete(e.id);
}
}), Mt(t, i, [], e);
}(t))
}, It = new Map([ [ "proxy", zt ], [ "throw", {
canHandle: t => Bt(t) && Tt in t,
serialize({value: t}) {
let e;
return e = t instanceof Error ? {
isError: !0,
value: {
message: t.message,
name: t.name,
stack: t.stack
}
} : {
isError: !1,
value: t
}, [ e, [] ];
},
deserialize(t) {
if (t.isError) throw Object.assign(new Error(t.value.message), t.value);
throw t.value;
}
} ] ]);
function Ft(t, e = globalThis, i = [ "*" ]) {
e.addEventListener("message", function r(s) {
if (!s || !s.data) return;
if (!function(t, e) {
for (const i of t) {
if (e === i || "*" === i) return !0;
if (i instanceof RegExp && i.test(e)) return !0;
}
return !1;
}(i, s.origin)) return void console.warn(`Invalid origin '${s.origin}' for comlink proxy`);
const {id: n, type: a, path: o} = Object.assign({
path: []
}, s.data), h = (s.data.argumentList || []).map(Yt);
let l;
try {
const e = o.slice(0, -1).reduce((t, e) => t[e], t), i = o.reduce((t, e) => t[e], t);
switch (a) {
case "GET":
l = i;
break;

case "SET":
e[o.slice(-1)[0]] = Yt(s.data.value), l = !0;
break;

case "APPLY":
l = i.apply(e, h);
break;

case "CONSTRUCT":
l = function(t) {
return Object.assign(t, {
[xt]: !0
});
}(new i(...h));
break;

case "ENDPOINT":
{
const {port1: e, port2: i} = new MessageChannel;
Ft(t, i), l = function(t, e) {
return Ot.set(t, e), t;
}(e, [ e ]);
}
break;

case "RELEASE":
l = void 0;
break;

default:
return;
}
} catch (t) {
l = {
value: t,
[Tt]: 0
};
}
Promise.resolve(l).catch(t => ({
value: t,
[Tt]: 0
})).then(i => {
const [s, o] = Gt(i);
e.postMessage(Object.assign(Object.assign({}, s), {
id: n
}), o), "RELEASE" === a && (e.removeEventListener("message", r), kt(e), Ct in t && "function" == typeof t[Ct] && t[Ct]());
}).catch(t => {
const [i, r] = Gt({
value: new TypeError("Unserializable return value"),
[Tt]: 0
});
e.postMessage(Object.assign(Object.assign({}, i), {
id: n
}), r);
});
}), e.start && e.start();
}
function kt(t) {
(function(t) {
return "MessagePort" === t.constructor.name;
})(t) && t.close();
}
function Pt(t) {
if (t) throw new Error("Proxy has been released and is not useable");
}
function Lt(t) {
return Ht(t, new Map, {
type: "RELEASE"
}).then(() => {
kt(t);
});
}
const Rt = new WeakMap, Dt = "FinalizationRegistry" in globalThis && new FinalizationRegistry(t => {
const e = (Rt.get(t) || 0) - 1;
Rt.set(t, e), 0 === e && Lt(t);
});
function Mt(t, e, i = [], r = function() {}) {
let s = !1;
const n = new Proxy(r, {
get(r, a) {
if (Pt(s), a === At) return () => {
!function(t) {
Dt && Dt.unregister(t);
}(n), Lt(t), e.clear(), s = !0;
};
if ("then" === a) {
if (0 === i.length) return {
then: () => n
};
const r = Ht(t, e, {
type: "GET",
path: i.map(t => t.toString())
}).then(Yt);
return r.then.bind(r);
}
return Mt(t, e, [ ...i, a ]);
},
set(r, n, a) {
Pt(s);
const [o, h] = Gt(a);
return Ht(t, e, {
type: "SET",
path: [ ...i, n ].map(t => t.toString()),
value: o
}, h).then(Yt);
},
apply(r, n, a) {
Pt(s);
const o = i[i.length - 1];
if (o === Et) return Ht(t, e, {
type: "ENDPOINT"
}).then(Yt);
if ("bind" === o) return Mt(t, e, i.slice(0, -1));
const [h, l] = Nt(a);
return Ht(t, e, {
type: "APPLY",
path: i.map(t => t.toString()),
argumentList: h
}, l).then(Yt);
},
construct(r, n) {
Pt(s);
const [a, o] = Nt(n);
return Ht(t, e, {
type: "CONSTRUCT",
path: i.map(t => t.toString()),
argumentList: a
}, o).then(Yt);
}
});
return function(t, e) {
const i = (Rt.get(e) || 0) + 1;
Rt.set(e, i), Dt && Dt.register(t, e, t);
}(n, t), n;
}
function Nt(t) {
const e = t.map(Gt);
return [ e.map(t => t[0]), (i = e.map(t => t[1]), Array.prototype.concat.apply([], i)) ];
var i;
}
const Ot = new WeakMap;
function Gt(t) {
for (const [e, i] of It) if (i.canHandle(t)) {
const [r, s] = i.serialize(t);
return [ {
type: "HANDLER",
name: e,
value: r
}, s ];
}
return [ {
type: "RAW",
value: t
}, Ot.get(t) || [] ];
}
function Yt(t) {
switch (t.type) {
case "HANDLER":
return It.get(t.name).deserialize(t.value);

case "RAW":
return t.value;
}
}
function Ht(t, e, i, r) {
return new Promise(s => {
const n = new Array(4).fill(0).map(() => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(16)).join("-");
e.set(n, s), t.start && t.start(), t.postMessage(Object.assign({
id: n
}, i), r);
});
}
c.setLogLevel(c.warn);
var Vt = new Map;
function Wt(t) {
return new ReadableStream({
start(e) {
e.enqueue(new Uint8Array(t)), e.close();
}
});
}
function Zt(t, e) {
var {ctx: i, canvas: r} = t, s = r.width, n = r.height;
i.save(), i.beginPath(), i.arc(s / 2, n / 2, s / 2, 0, 2 * Math.PI, !1), i.clip(), 
i.drawImage(e, 0, 0, s, n), i.restore();
}
function jt(t) {
return setTimeout(t, 0);
}
var Xt = {
async init(t, e, i, r) {
if (r && e.byteLength > r) return null;
var s = new ft(Wt(e)), n = await s.ready, {width: a, height: o, duration: h} = n;
if (!h || h <= 0) return s.destroy(), null;
var l = i.getContext("2d"), d = {
data: e,
clip: s,
ctx: l,
canvas: i,
duration: h,
currentTime: 0,
busy: !1
};
Vt.set(t, d);
var {video: p} = await s.tick(0);
p && (Zt(d, p), p.close());
for (var c = l.getImageData(0, 0, i.width, i.height).data, u = 0, f = 0, _ = 0, m = 0, g = 0; g < c.length; g += 20) u += c[g], 
f += c[g + 1], _ += c[g + 2], c[g + 3], m++;
return {
duration: h,
width: a,
height: o,
avgR: Math.floor(u / m),
avgG: Math.floor(f / m),
avgB: Math.floor(_ / m),
avgA: 255
};
},
async advance(t, e) {
var i = Vt.get(t);
if (!i || i.busy) return !1;
i.busy = !0;
try {
var r = i.duration / 2e3;
if (i.currentTime += 1e3 * Math.min(e, r), i.currentTime >= i.duration) {
i.currentTime = 0, i.clip.destroy(), await new Promise(jt), i.clip = new ft(Wt(i.data)), 
await i.clip.ready;
var s = await i.clip.tick(0);
return s.video && (Zt(i, s.video), s.video.close()), i.busy = !1, !!s.video;
}
var {video: n} = await i.clip.tick(i.currentTime);
if (n) return Zt(i, n), n.close(), i.busy = !1, !0;
} catch {}
return i.busy = !1, !1;
},
destroy(t) {
var e = Vt.get(t);
e && (e.clip.destroy(), Vt.delete(t));
}
};
Ft(Xt), self.__PREFRESH__ ??= {
register() {}
};
})();
})();