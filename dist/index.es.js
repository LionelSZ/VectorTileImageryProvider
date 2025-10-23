var ut = Object.defineProperty;
var ct = (i, t, e) => t in i ? ut(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : i[t] = e;
var U = (i, t, e) => ct(i, typeof t != "symbol" ? t + "" : t, e);
import * as K from "cesium";
function A(i, t) {
  this.x = i, this.y = t;
}
A.prototype = {
  /**
   * Clone this point, returning a new point that can be modified
   * without affecting the old one.
   * @return {Point} the clone
   */
  clone() {
    return new A(this.x, this.y);
  },
  /**
   * Add this point's x & y coordinates to another point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  add(i) {
    return this.clone()._add(i);
  },
  /**
   * Subtract this point's x & y coordinates to from point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  sub(i) {
    return this.clone()._sub(i);
  },
  /**
   * Multiply this point's x & y coordinates by point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  multByPoint(i) {
    return this.clone()._multByPoint(i);
  },
  /**
   * Divide this point's x & y coordinates by point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  divByPoint(i) {
    return this.clone()._divByPoint(i);
  },
  /**
   * Multiply this point's x & y coordinates by a factor,
   * yielding a new point.
   * @param {number} k factor
   * @return {Point} output point
   */
  mult(i) {
    return this.clone()._mult(i);
  },
  /**
   * Divide this point's x & y coordinates by a factor,
   * yielding a new point.
   * @param {number} k factor
   * @return {Point} output point
   */
  div(i) {
    return this.clone()._div(i);
  },
  /**
   * Rotate this point around the 0, 0 origin by an angle a,
   * given in radians
   * @param {number} a angle to rotate around, in radians
   * @return {Point} output point
   */
  rotate(i) {
    return this.clone()._rotate(i);
  },
  /**
   * Rotate this point around p point by an angle a,
   * given in radians
   * @param {number} a angle to rotate around, in radians
   * @param {Point} p Point to rotate around
   * @return {Point} output point
   */
  rotateAround(i, t) {
    return this.clone()._rotateAround(i, t);
  },
  /**
   * Multiply this point by a 4x1 transformation matrix
   * @param {[number, number, number, number]} m transformation matrix
   * @return {Point} output point
   */
  matMult(i) {
    return this.clone()._matMult(i);
  },
  /**
   * Calculate this point but as a unit vector from 0, 0, meaning
   * that the distance from the resulting point to the 0, 0
   * coordinate will be equal to 1 and the angle from the resulting
   * point to the 0, 0 coordinate will be the same as before.
   * @return {Point} unit vector point
   */
  unit() {
    return this.clone()._unit();
  },
  /**
   * Compute a perpendicular point, where the new y coordinate
   * is the old x coordinate and the new x coordinate is the old y
   * coordinate multiplied by -1
   * @return {Point} perpendicular point
   */
  perp() {
    return this.clone()._perp();
  },
  /**
   * Return a version of this point with the x & y coordinates
   * rounded to integers.
   * @return {Point} rounded point
   */
  round() {
    return this.clone()._round();
  },
  /**
   * Return the magnitude of this point: this is the Euclidean
   * distance from the 0, 0 coordinate to this point's x and y
   * coordinates.
   * @return {number} magnitude
   */
  mag() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  },
  /**
   * Judge whether this point is equal to another point, returning
   * true or false.
   * @param {Point} other the other point
   * @return {boolean} whether the points are equal
   */
  equals(i) {
    return this.x === i.x && this.y === i.y;
  },
  /**
   * Calculate the distance from this point to another point
   * @param {Point} p the other point
   * @return {number} distance
   */
  dist(i) {
    return Math.sqrt(this.distSqr(i));
  },
  /**
   * Calculate the distance from this point to another point,
   * without the square root step. Useful if you're comparing
   * relative distances.
   * @param {Point} p the other point
   * @return {number} distance
   */
  distSqr(i) {
    const t = i.x - this.x, e = i.y - this.y;
    return t * t + e * e;
  },
  /**
   * Get the angle from the 0, 0 coordinate to this point, in radians
   * coordinates.
   * @return {number} angle
   */
  angle() {
    return Math.atan2(this.y, this.x);
  },
  /**
   * Get the angle from this point to another point, in radians
   * @param {Point} b the other point
   * @return {number} angle
   */
  angleTo(i) {
    return Math.atan2(this.y - i.y, this.x - i.x);
  },
  /**
   * Get the angle between this point and another point, in radians
   * @param {Point} b the other point
   * @return {number} angle
   */
  angleWith(i) {
    return this.angleWithSep(i.x, i.y);
  },
  /**
   * Find the angle of the two vectors, solving the formula for
   * the cross product a x b = |a||b|sin(θ) for θ.
   * @param {number} x the x-coordinate
   * @param {number} y the y-coordinate
   * @return {number} the angle in radians
   */
  angleWithSep(i, t) {
    return Math.atan2(
      this.x * t - this.y * i,
      this.x * i + this.y * t
    );
  },
  /** @param {[number, number, number, number]} m */
  _matMult(i) {
    const t = i[0] * this.x + i[1] * this.y, e = i[2] * this.x + i[3] * this.y;
    return this.x = t, this.y = e, this;
  },
  /** @param {Point} p */
  _add(i) {
    return this.x += i.x, this.y += i.y, this;
  },
  /** @param {Point} p */
  _sub(i) {
    return this.x -= i.x, this.y -= i.y, this;
  },
  /** @param {number} k */
  _mult(i) {
    return this.x *= i, this.y *= i, this;
  },
  /** @param {number} k */
  _div(i) {
    return this.x /= i, this.y /= i, this;
  },
  /** @param {Point} p */
  _multByPoint(i) {
    return this.x *= i.x, this.y *= i.y, this;
  },
  /** @param {Point} p */
  _divByPoint(i) {
    return this.x /= i.x, this.y /= i.y, this;
  },
  _unit() {
    return this._div(this.mag()), this;
  },
  _perp() {
    const i = this.y;
    return this.y = this.x, this.x = -i, this;
  },
  /** @param {number} angle */
  _rotate(i) {
    const t = Math.cos(i), e = Math.sin(i), s = t * this.x - e * this.y, r = e * this.x + t * this.y;
    return this.x = s, this.y = r, this;
  },
  /**
   * @param {number} angle
   * @param {Point} p
   */
  _rotateAround(i, t) {
    const e = Math.cos(i), s = Math.sin(i), r = t.x + e * (this.x - t.x) - s * (this.y - t.y), n = t.y + s * (this.x - t.x) + e * (this.y - t.y);
    return this.x = r, this.y = n, this;
  },
  _round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  },
  constructor: A
};
A.convert = function(i) {
  if (i instanceof A)
    return (
      /** @type {Point} */
      i
    );
  if (Array.isArray(i))
    return new A(+i[0], +i[1]);
  if (i.x !== void 0 && i.y !== void 0)
    return new A(+i.x, +i.y);
  throw new Error("Expected [x, y] or {x, y} point format");
};
class ht {
  /**
   * @param {Pbf} pbf
   * @param {number} end
   * @param {number} extent
   * @param {string[]} keys
   * @param {(number | string | boolean)[]} values
   */
  constructor(t, e, s, r, n) {
    this.properties = {}, this.extent = s, this.type = 0, this.id = void 0, this._pbf = t, this._geometry = -1, this._keys = r, this._values = n, t.readFields(dt, this, e);
  }
  loadGeometry() {
    const t = this._pbf;
    t.pos = this._geometry;
    const e = t.readVarint() + t.pos, s = [];
    let r, n = 1, o = 0, c = 0, d = 0;
    for (; t.pos < e; ) {
      if (o <= 0) {
        const u = t.readVarint();
        n = u & 7, o = u >> 3;
      }
      if (o--, n === 1 || n === 2)
        c += t.readSVarint(), d += t.readSVarint(), n === 1 && (r && s.push(r), r = []), r && r.push(new A(c, d));
      else if (n === 7)
        r && r.push(r[0].clone());
      else
        throw new Error(`unknown command ${n}`);
    }
    return r && s.push(r), s;
  }
  bbox() {
    const t = this._pbf;
    t.pos = this._geometry;
    const e = t.readVarint() + t.pos;
    let s = 1, r = 0, n = 0, o = 0, c = 1 / 0, d = -1 / 0, u = 1 / 0, h = -1 / 0;
    for (; t.pos < e; ) {
      if (r <= 0) {
        const a = t.readVarint();
        s = a & 7, r = a >> 3;
      }
      if (r--, s === 1 || s === 2)
        n += t.readSVarint(), o += t.readSVarint(), n < c && (c = n), n > d && (d = n), o < u && (u = o), o > h && (h = o);
      else if (s !== 7)
        throw new Error(`unknown command ${s}`);
    }
    return [c, u, d, h];
  }
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} z
   * @return {Feature}
   */
  toGeoJSON(t, e, s) {
    const r = this.extent * Math.pow(2, s), n = this.extent * t, o = this.extent * e, c = this.loadGeometry();
    function d(l) {
      return [
        (l.x + n) * 360 / r - 180,
        360 / Math.PI * Math.atan(Math.exp((1 - (l.y + o) * 2 / r) * Math.PI)) - 90
      ];
    }
    function u(l) {
      return l.map(d);
    }
    let h;
    if (this.type === 1) {
      const l = [];
      for (const y of c)
        l.push(y[0]);
      const f = u(l);
      h = l.length === 1 ? { type: "Point", coordinates: f[0] } : { type: "MultiPoint", coordinates: f };
    } else if (this.type === 2) {
      const l = c.map(u);
      h = l.length === 1 ? { type: "LineString", coordinates: l[0] } : { type: "MultiLineString", coordinates: l };
    } else if (this.type === 3) {
      const l = xt(c), f = [];
      for (const y of l)
        f.push(y.map(u));
      h = f.length === 1 ? { type: "Polygon", coordinates: f[0] } : { type: "MultiPolygon", coordinates: f };
    } else
      throw new Error("unknown feature type");
    const a = {
      type: "Feature",
      geometry: h,
      properties: this.properties
    };
    return this.id != null && (a.id = this.id), a;
  }
}
ht.types = ["Unknown", "Point", "LineString", "Polygon"];
function dt(i, t, e) {
  i === 1 ? t.id = e.readVarint() : i === 2 ? ft(e, t) : i === 3 ? t.type = /** @type {0 | 1 | 2 | 3} */
  e.readVarint() : i === 4 && (t._geometry = e.pos);
}
function ft(i, t) {
  const e = i.readVarint() + i.pos;
  for (; i.pos < e; ) {
    const s = t._keys[i.readVarint()], r = t._values[i.readVarint()];
    t.properties[s] = r;
  }
}
function xt(i) {
  const t = i.length;
  if (t <= 1) return [i];
  const e = [];
  let s, r;
  for (let n = 0; n < t; n++) {
    const o = wt(i[n]);
    o !== 0 && (r === void 0 && (r = o < 0), r === o < 0 ? (s && e.push(s), s = [i[n]]) : s && s.push(i[n]));
  }
  return s && e.push(s), e;
}
function wt(i) {
  let t = 0;
  for (let e = 0, s = i.length, r = s - 1, n, o; e < s; r = e++)
    n = i[e], o = i[r], t += (o.x - n.x) * (n.y + o.y);
  return t;
}
class yt {
  /**
   * @param {Pbf} pbf
   * @param {number} [end]
   */
  constructor(t, e) {
    this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = t, this._keys = [], this._values = [], this._features = [], t.readFields(pt, this, e), this.length = this._features.length;
  }
  /** return feature `i` from this layer as a `VectorTileFeature`
   * @param {number} i
   */
  feature(t) {
    if (t < 0 || t >= this._features.length) throw new Error("feature index out of bounds");
    this._pbf.pos = this._features[t];
    const e = this._pbf.readVarint() + this._pbf.pos;
    return new ht(this._pbf, e, this.extent, this._keys, this._values);
  }
}
function pt(i, t, e) {
  i === 15 ? t.version = e.readVarint() : i === 1 ? t.name = e.readString() : i === 5 ? t.extent = e.readVarint() : i === 2 ? t._features.push(e.pos) : i === 3 ? t._keys.push(e.readString()) : i === 4 && t._values.push(gt(e));
}
function gt(i) {
  let t = null;
  const e = i.readVarint() + i.pos;
  for (; i.pos < e; ) {
    const s = i.readVarint() >> 3;
    t = s === 1 ? i.readString() : s === 2 ? i.readFloat() : s === 3 ? i.readDouble() : s === 4 ? i.readVarint64() : s === 5 ? i.readVarint() : s === 6 ? i.readSVarint() : s === 7 ? i.readBoolean() : null;
  }
  if (t == null)
    throw new Error("unknown feature value");
  return t;
}
class mt {
  /**
   * @param {Pbf} pbf
   * @param {number} [end]
   */
  constructor(t, e) {
    this.layers = t.readFields(Ft, {}, e);
  }
}
function Ft(i, t, e) {
  if (i === 3) {
    const s = new yt(e, e.readVarint() + e.pos);
    s.length && (t[s.name] = s);
  }
}
const J = 65536 * 65536, Z = 1 / J, Pt = 12, tt = typeof TextDecoder > "u" ? null : new TextDecoder("utf-8"), X = 0, j = 1, W = 2, O = 5;
class Vt {
  /**
   * @param {Uint8Array | ArrayBuffer} [buf]
   */
  constructor(t = new Uint8Array(16)) {
    this.buf = ArrayBuffer.isView(t) ? t : new Uint8Array(t), this.dataView = new DataView(this.buf.buffer), this.pos = 0, this.type = 0, this.length = this.buf.length;
  }
  // === READING =================================================================
  /**
   * @template T
   * @param {(tag: number, result: T, pbf: Pbf) => void} readField
   * @param {T} result
   * @param {number} [end]
   */
  readFields(t, e, s = this.length) {
    for (; this.pos < s; ) {
      const r = this.readVarint(), n = r >> 3, o = this.pos;
      this.type = r & 7, t(n, e, this), this.pos === o && this.skip(r);
    }
    return e;
  }
  /**
   * @template T
   * @param {(tag: number, result: T, pbf: Pbf) => void} readField
   * @param {T} result
   */
  readMessage(t, e) {
    return this.readFields(t, e, this.readVarint() + this.pos);
  }
  readFixed32() {
    const t = this.dataView.getUint32(this.pos, !0);
    return this.pos += 4, t;
  }
  readSFixed32() {
    const t = this.dataView.getInt32(this.pos, !0);
    return this.pos += 4, t;
  }
  // 64-bit int handling is based on github.com/dpw/node-buffer-more-ints (MIT-licensed)
  readFixed64() {
    const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * J;
    return this.pos += 8, t;
  }
  readSFixed64() {
    const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * J;
    return this.pos += 8, t;
  }
  readFloat() {
    const t = this.dataView.getFloat32(this.pos, !0);
    return this.pos += 4, t;
  }
  readDouble() {
    const t = this.dataView.getFloat64(this.pos, !0);
    return this.pos += 8, t;
  }
  /**
   * @param {boolean} [isSigned]
   */
  readVarint(t) {
    const e = this.buf;
    let s, r;
    return r = e[this.pos++], s = r & 127, r < 128 || (r = e[this.pos++], s |= (r & 127) << 7, r < 128) || (r = e[this.pos++], s |= (r & 127) << 14, r < 128) || (r = e[this.pos++], s |= (r & 127) << 21, r < 128) ? s : (r = e[this.pos], s |= (r & 15) << 28, St(s, t, this));
  }
  readVarint64() {
    return this.readVarint(!0);
  }
  readSVarint() {
    const t = this.readVarint();
    return t % 2 === 1 ? (t + 1) / -2 : t / 2;
  }
  readBoolean() {
    return !!this.readVarint();
  }
  readString() {
    const t = this.readVarint() + this.pos, e = this.pos;
    return this.pos = t, t - e >= Pt && tt ? tt.decode(this.buf.subarray(e, t)) : It(this.buf, e, t);
  }
  readBytes() {
    const t = this.readVarint() + this.pos, e = this.buf.subarray(this.pos, t);
    return this.pos = t, e;
  }
  // verbose for performance reasons; doesn't affect gzipped size
  /**
   * @param {number[]} [arr]
   * @param {boolean} [isSigned]
   */
  readPackedVarint(t = [], e) {
    const s = this.readPackedEnd();
    for (; this.pos < s; ) t.push(this.readVarint(e));
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedSVarint(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readSVarint());
    return t;
  }
  /** @param {boolean[]} [arr] */
  readPackedBoolean(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readBoolean());
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedFloat(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readFloat());
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedDouble(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readDouble());
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedFixed32(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readFixed32());
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedSFixed32(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readSFixed32());
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedFixed64(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readFixed64());
    return t;
  }
  /** @param {number[]} [arr] */
  readPackedSFixed64(t = []) {
    const e = this.readPackedEnd();
    for (; this.pos < e; ) t.push(this.readSFixed64());
    return t;
  }
  readPackedEnd() {
    return this.type === W ? this.readVarint() + this.pos : this.pos + 1;
  }
  /** @param {number} val */
  skip(t) {
    const e = t & 7;
    if (e === X) for (; this.buf[this.pos++] > 127; )
      ;
    else if (e === W) this.pos = this.readVarint() + this.pos;
    else if (e === O) this.pos += 4;
    else if (e === j) this.pos += 8;
    else throw new Error(`Unimplemented type: ${e}`);
  }
  // === WRITING =================================================================
  /**
   * @param {number} tag
   * @param {number} type
   */
  writeTag(t, e) {
    this.writeVarint(t << 3 | e);
  }
  /** @param {number} min */
  realloc(t) {
    let e = this.length || 16;
    for (; e < this.pos + t; ) e *= 2;
    if (e !== this.length) {
      const s = new Uint8Array(e);
      s.set(this.buf), this.buf = s, this.dataView = new DataView(s.buffer), this.length = e;
    }
  }
  finish() {
    return this.length = this.pos, this.pos = 0, this.buf.subarray(0, this.length);
  }
  /** @param {number} val */
  writeFixed32(t) {
    this.realloc(4), this.dataView.setInt32(this.pos, t, !0), this.pos += 4;
  }
  /** @param {number} val */
  writeSFixed32(t) {
    this.realloc(4), this.dataView.setInt32(this.pos, t, !0), this.pos += 4;
  }
  /** @param {number} val */
  writeFixed64(t) {
    this.realloc(8), this.dataView.setInt32(this.pos, t & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(t * Z), !0), this.pos += 8;
  }
  /** @param {number} val */
  writeSFixed64(t) {
    this.realloc(8), this.dataView.setInt32(this.pos, t & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(t * Z), !0), this.pos += 8;
  }
  /** @param {number} val */
  writeVarint(t) {
    if (t = +t || 0, t > 268435455 || t < 0) {
      _t(t, this);
      return;
    }
    this.realloc(4), this.buf[this.pos++] = t & 127 | (t > 127 ? 128 : 0), !(t <= 127) && (this.buf[this.pos++] = (t >>>= 7) & 127 | (t > 127 ? 128 : 0), !(t <= 127) && (this.buf[this.pos++] = (t >>>= 7) & 127 | (t > 127 ? 128 : 0), !(t <= 127) && (this.buf[this.pos++] = t >>> 7 & 127)));
  }
  /** @param {number} val */
  writeSVarint(t) {
    this.writeVarint(t < 0 ? -t * 2 - 1 : t * 2);
  }
  /** @param {boolean} val */
  writeBoolean(t) {
    this.writeVarint(+t);
  }
  /** @param {string} str */
  writeString(t) {
    t = String(t), this.realloc(t.length * 4), this.pos++;
    const e = this.pos;
    this.pos = $t(this.buf, t, this.pos);
    const s = this.pos - e;
    s >= 128 && et(e, s, this), this.pos = e - 1, this.writeVarint(s), this.pos += s;
  }
  /** @param {number} val */
  writeFloat(t) {
    this.realloc(4), this.dataView.setFloat32(this.pos, t, !0), this.pos += 4;
  }
  /** @param {number} val */
  writeDouble(t) {
    this.realloc(8), this.dataView.setFloat64(this.pos, t, !0), this.pos += 8;
  }
  /** @param {Uint8Array} buffer */
  writeBytes(t) {
    const e = t.length;
    this.writeVarint(e), this.realloc(e);
    for (let s = 0; s < e; s++) this.buf[this.pos++] = t[s];
  }
  /**
   * @template T
   * @param {(obj: T, pbf: Pbf) => void} fn
   * @param {T} obj
   */
  writeRawMessage(t, e) {
    this.pos++;
    const s = this.pos;
    t(e, this);
    const r = this.pos - s;
    r >= 128 && et(s, r, this), this.pos = s - 1, this.writeVarint(r), this.pos += r;
  }
  /**
   * @template T
   * @param {number} tag
   * @param {(obj: T, pbf: Pbf) => void} fn
   * @param {T} obj
   */
  writeMessage(t, e, s) {
    this.writeTag(t, W), this.writeRawMessage(e, s);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedVarint(t, e) {
    e.length && this.writeMessage(t, Mt, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedSVarint(t, e) {
    e.length && this.writeMessage(t, vt, e);
  }
  /**
   * @param {number} tag
   * @param {boolean[]} arr
   */
  writePackedBoolean(t, e) {
    e.length && this.writeMessage(t, bt, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedFloat(t, e) {
    e.length && this.writeMessage(t, Bt, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedDouble(t, e) {
    e.length && this.writeMessage(t, Tt, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedFixed32(t, e) {
    e.length && this.writeMessage(t, Dt, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedSFixed32(t, e) {
    e.length && this.writeMessage(t, Ct, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedFixed64(t, e) {
    e.length && this.writeMessage(t, Lt, e);
  }
  /**
   * @param {number} tag
   * @param {number[]} arr
   */
  writePackedSFixed64(t, e) {
    e.length && this.writeMessage(t, At, e);
  }
  /**
   * @param {number} tag
   * @param {Uint8Array} buffer
   */
  writeBytesField(t, e) {
    this.writeTag(t, W), this.writeBytes(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeFixed32Field(t, e) {
    this.writeTag(t, O), this.writeFixed32(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeSFixed32Field(t, e) {
    this.writeTag(t, O), this.writeSFixed32(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeFixed64Field(t, e) {
    this.writeTag(t, j), this.writeFixed64(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeSFixed64Field(t, e) {
    this.writeTag(t, j), this.writeSFixed64(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeVarintField(t, e) {
    this.writeTag(t, X), this.writeVarint(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeSVarintField(t, e) {
    this.writeTag(t, X), this.writeSVarint(e);
  }
  /**
   * @param {number} tag
   * @param {string} str
   */
  writeStringField(t, e) {
    this.writeTag(t, W), this.writeString(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeFloatField(t, e) {
    this.writeTag(t, O), this.writeFloat(e);
  }
  /**
   * @param {number} tag
   * @param {number} val
   */
  writeDoubleField(t, e) {
    this.writeTag(t, j), this.writeDouble(e);
  }
  /**
   * @param {number} tag
   * @param {boolean} val
   */
  writeBooleanField(t, e) {
    this.writeVarintField(t, +e);
  }
}
function St(i, t, e) {
  const s = e.buf;
  let r, n;
  if (n = s[e.pos++], r = (n & 112) >> 4, n < 128 || (n = s[e.pos++], r |= (n & 127) << 3, n < 128) || (n = s[e.pos++], r |= (n & 127) << 10, n < 128) || (n = s[e.pos++], r |= (n & 127) << 17, n < 128) || (n = s[e.pos++], r |= (n & 127) << 24, n < 128) || (n = s[e.pos++], r |= (n & 1) << 31, n < 128)) return z(i, r, t);
  throw new Error("Expected varint not more than 10 bytes");
}
function z(i, t, e) {
  return e ? t * 4294967296 + (i >>> 0) : (t >>> 0) * 4294967296 + (i >>> 0);
}
function _t(i, t) {
  let e, s;
  if (i >= 0 ? (e = i % 4294967296 | 0, s = i / 4294967296 | 0) : (e = ~(-i % 4294967296), s = ~(-i / 4294967296), e ^ 4294967295 ? e = e + 1 | 0 : (e = 0, s = s + 1 | 0)), i >= 18446744073709552e3 || i < -18446744073709552e3)
    throw new Error("Given varint doesn't fit into 10 bytes");
  t.realloc(10), Et(e, s, t), kt(s, t);
}
function Et(i, t, e) {
  e.buf[e.pos++] = i & 127 | 128, i >>>= 7, e.buf[e.pos++] = i & 127 | 128, i >>>= 7, e.buf[e.pos++] = i & 127 | 128, i >>>= 7, e.buf[e.pos++] = i & 127 | 128, i >>>= 7, e.buf[e.pos] = i & 127;
}
function kt(i, t) {
  const e = (i & 7) << 4;
  t.buf[t.pos++] |= e | ((i >>>= 3) ? 128 : 0), i && (t.buf[t.pos++] = i & 127 | ((i >>>= 7) ? 128 : 0), i && (t.buf[t.pos++] = i & 127 | ((i >>>= 7) ? 128 : 0), i && (t.buf[t.pos++] = i & 127 | ((i >>>= 7) ? 128 : 0), i && (t.buf[t.pos++] = i & 127 | ((i >>>= 7) ? 128 : 0), i && (t.buf[t.pos++] = i & 127)))));
}
function et(i, t, e) {
  const s = t <= 16383 ? 1 : t <= 2097151 ? 2 : t <= 268435455 ? 3 : Math.floor(Math.log(t) / (Math.LN2 * 7));
  e.realloc(s);
  for (let r = e.pos - 1; r >= i; r--) e.buf[r + s] = e.buf[r];
}
function Mt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeVarint(i[e]);
}
function vt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeSVarint(i[e]);
}
function Bt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeFloat(i[e]);
}
function Tt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeDouble(i[e]);
}
function bt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeBoolean(i[e]);
}
function Dt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeFixed32(i[e]);
}
function Ct(i, t) {
  for (let e = 0; e < i.length; e++) t.writeSFixed32(i[e]);
}
function Lt(i, t) {
  for (let e = 0; e < i.length; e++) t.writeFixed64(i[e]);
}
function At(i, t) {
  for (let e = 0; e < i.length; e++) t.writeSFixed64(i[e]);
}
function It(i, t, e) {
  let s = "", r = t;
  for (; r < e; ) {
    const n = i[r];
    let o = null, c = n > 239 ? 4 : n > 223 ? 3 : n > 191 ? 2 : 1;
    if (r + c > e) break;
    let d, u, h;
    c === 1 ? n < 128 && (o = n) : c === 2 ? (d = i[r + 1], (d & 192) === 128 && (o = (n & 31) << 6 | d & 63, o <= 127 && (o = null))) : c === 3 ? (d = i[r + 1], u = i[r + 2], (d & 192) === 128 && (u & 192) === 128 && (o = (n & 15) << 12 | (d & 63) << 6 | u & 63, (o <= 2047 || o >= 55296 && o <= 57343) && (o = null))) : c === 4 && (d = i[r + 1], u = i[r + 2], h = i[r + 3], (d & 192) === 128 && (u & 192) === 128 && (h & 192) === 128 && (o = (n & 15) << 18 | (d & 63) << 12 | (u & 63) << 6 | h & 63, (o <= 65535 || o >= 1114112) && (o = null))), o === null ? (o = 65533, c = 1) : o > 65535 && (o -= 65536, s += String.fromCharCode(o >>> 10 & 1023 | 55296), o = 56320 | o & 1023), s += String.fromCharCode(o), r += c;
  }
  return s;
}
function $t(i, t, e) {
  for (let s = 0, r, n; s < t.length; s++) {
    if (r = t.charCodeAt(s), r > 55295 && r < 57344)
      if (n)
        if (r < 56320) {
          i[e++] = 239, i[e++] = 191, i[e++] = 189, n = r;
          continue;
        } else
          r = n - 55296 << 10 | r - 56320 | 65536, n = null;
      else {
        r > 56319 || s + 1 === t.length ? (i[e++] = 239, i[e++] = 191, i[e++] = 189) : n = r;
        continue;
      }
    else n && (i[e++] = 239, i[e++] = 191, i[e++] = 189, n = null);
    r < 128 ? i[e++] = r : (r < 2048 ? i[e++] = r >> 6 | 192 : (r < 65536 ? i[e++] = r >> 12 | 224 : (i[e++] = r >> 18 | 240, i[e++] = r >> 12 & 63 | 128), i[e++] = r >> 6 & 63 | 128), i[e++] = r & 63 | 128);
  }
  return e;
}
function lt(i, t, e = {}) {
  const s = { type: "Feature" };
  return (e.id === 0 || e.id) && (s.id = e.id), e.bbox && (s.bbox = e.bbox), s.properties = t || {}, s.geometry = i, s;
}
function Rt(i, t, e = {}) {
  if (!i)
    throw new Error("coordinates is required");
  if (!Array.isArray(i))
    throw new Error("coordinates must be an Array");
  if (i.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!it(i[0]) || !it(i[1]))
    throw new Error("coordinates must contain numbers");
  return lt({
    type: "Point",
    coordinates: i
  }, t, e);
}
function Nt(i, t, e = {}) {
  for (const r of i) {
    if (r.length < 4)
      throw new Error(
        "Each LinearRing of a Polygon must have 4 or more Positions."
      );
    if (r[r.length - 1].length !== r[0].length)
      throw new Error("First and last Position are not equivalent.");
    for (let n = 0; n < r[r.length - 1].length; n++)
      if (r[r.length - 1][n] !== r[0][n])
        throw new Error("First and last Position are not equivalent.");
  }
  return lt({
    type: "Polygon",
    coordinates: i
  }, t, e);
}
function it(i) {
  return !isNaN(i) && i !== null && !Array.isArray(i);
}
function Ut(i, t = {}) {
  const e = Number(i[0]), s = Number(i[1]), r = Number(i[2]), n = Number(i[3]);
  if (i.length === 6)
    throw new Error(
      "@turf/bbox-polygon does not support BBox with 6 positions"
    );
  const o = [e, s];
  return Nt(
    [[o, [r, s], [r, n], [e, n], o]],
    t.properties,
    { bbox: i, id: t.id }
  );
}
const C = 11102230246251565e-32, E = 134217729, qt = (3 + 8 * C) * C;
function Q(i, t, e, s, r) {
  let n, o, c, d, u = t[0], h = s[0], a = 0, l = 0;
  h > u == h > -u ? (n = u, u = t[++a]) : (n = h, h = s[++l]);
  let f = 0;
  if (a < i && l < e)
    for (h > u == h > -u ? (o = u + n, c = n - (o - u), u = t[++a]) : (o = h + n, c = n - (o - h), h = s[++l]), n = o, c !== 0 && (r[f++] = c); a < i && l < e; )
      h > u == h > -u ? (o = n + u, d = o - n, c = n - (o - d) + (u - d), u = t[++a]) : (o = n + h, d = o - n, c = n - (o - d) + (h - d), h = s[++l]), n = o, c !== 0 && (r[f++] = c);
  for (; a < i; )
    o = n + u, d = o - n, c = n - (o - d) + (u - d), u = t[++a], n = o, c !== 0 && (r[f++] = c);
  for (; l < e; )
    o = n + h, d = o - n, c = n - (o - d) + (h - d), h = s[++l], n = o, c !== 0 && (r[f++] = c);
  return (n !== 0 || f === 0) && (r[f++] = n), f;
}
function zt(i, t) {
  let e = t[0];
  for (let s = 1; s < i; s++) e += t[s];
  return e;
}
function Y(i) {
  return new Float64Array(i);
}
const Gt = (3 + 16 * C) * C, Wt = (2 + 12 * C) * C, Yt = (9 + 64 * C) * C * C, G = Y(4), st = Y(8), rt = Y(12), nt = Y(16), k = Y(4);
function Ht(i, t, e, s, r, n, o) {
  let c, d, u, h, a, l, f, y, w, p, x, g, F, m, P, S, M, _;
  const v = i - r, B = e - r, T = t - n, b = s - n;
  m = v * b, l = E * v, f = l - (l - v), y = v - f, l = E * b, w = l - (l - b), p = b - w, P = y * p - (m - f * w - y * w - f * p), S = T * B, l = E * T, f = l - (l - T), y = T - f, l = E * B, w = l - (l - B), p = B - w, M = y * p - (S - f * w - y * w - f * p), x = P - M, a = P - x, G[0] = P - (x + a) + (a - M), g = m + x, a = g - m, F = m - (g - a) + (x - a), x = F - S, a = F - x, G[1] = F - (x + a) + (a - S), _ = g + x, a = _ - g, G[2] = g - (_ - a) + (x - a), G[3] = _;
  let D = zt(4, G), I = Wt * o;
  if (D >= I || -D >= I || (a = i - v, c = i - (v + a) + (a - r), a = e - B, u = e - (B + a) + (a - r), a = t - T, d = t - (T + a) + (a - n), a = s - b, h = s - (b + a) + (a - n), c === 0 && d === 0 && u === 0 && h === 0) || (I = Yt * o + qt * Math.abs(D), D += v * h + b * c - (T * u + B * d), D >= I || -D >= I)) return D;
  m = c * b, l = E * c, f = l - (l - c), y = c - f, l = E * b, w = l - (l - b), p = b - w, P = y * p - (m - f * w - y * w - f * p), S = d * B, l = E * d, f = l - (l - d), y = d - f, l = E * B, w = l - (l - B), p = B - w, M = y * p - (S - f * w - y * w - f * p), x = P - M, a = P - x, k[0] = P - (x + a) + (a - M), g = m + x, a = g - m, F = m - (g - a) + (x - a), x = F - S, a = F - x, k[1] = F - (x + a) + (a - S), _ = g + x, a = _ - g, k[2] = g - (_ - a) + (x - a), k[3] = _;
  const V = Q(4, G, 4, k, st);
  m = v * h, l = E * v, f = l - (l - v), y = v - f, l = E * h, w = l - (l - h), p = h - w, P = y * p - (m - f * w - y * w - f * p), S = T * u, l = E * T, f = l - (l - T), y = T - f, l = E * u, w = l - (l - u), p = u - w, M = y * p - (S - f * w - y * w - f * p), x = P - M, a = P - x, k[0] = P - (x + a) + (a - M), g = m + x, a = g - m, F = m - (g - a) + (x - a), x = F - S, a = F - x, k[1] = F - (x + a) + (a - S), _ = g + x, a = _ - g, k[2] = g - (_ - a) + (x - a), k[3] = _;
  const $ = Q(V, st, 4, k, rt);
  m = c * h, l = E * c, f = l - (l - c), y = c - f, l = E * h, w = l - (l - h), p = h - w, P = y * p - (m - f * w - y * w - f * p), S = d * u, l = E * d, f = l - (l - d), y = d - f, l = E * u, w = l - (l - u), p = u - w, M = y * p - (S - f * w - y * w - f * p), x = P - M, a = P - x, k[0] = P - (x + a) + (a - M), g = m + x, a = g - m, F = m - (g - a) + (x - a), x = F - S, a = F - x, k[1] = F - (x + a) + (a - S), _ = g + x, a = _ - g, k[2] = g - (_ - a) + (x - a), k[3] = _;
  const L = Q($, rt, 4, k, nt);
  return nt[L - 1];
}
function jt(i, t, e, s, r, n) {
  const o = (t - n) * (e - r), c = (i - r) * (s - n), d = o - c, u = Math.abs(o + c);
  return Math.abs(d) >= Gt * u ? d : -Ht(i, t, e, s, r, n, u);
}
function Ot(i, t) {
  var e, s, r = 0, n, o, c, d, u, h, a, l = i[0], f = i[1], y = t.length;
  for (e = 0; e < y; e++) {
    s = 0;
    var w = t[e], p = w.length - 1;
    if (h = w[0], h[0] !== w[p][0] && h[1] !== w[p][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = h[0] - l, c = h[1] - f, s; s < p; s++) {
      if (a = w[s + 1], d = a[0] - l, u = a[1] - f, c === 0 && u === 0) {
        if (d <= 0 && o >= 0 || o <= 0 && d >= 0)
          return 0;
      } else if (u >= 0 && c <= 0 || u <= 0 && c >= 0) {
        if (n = jt(o, d, c, u, 0, 0), n === 0)
          return 0;
        (n > 0 && u > 0 && c <= 0 || n < 0 && u <= 0 && c > 0) && r++;
      }
      h = a, c = u, o = d;
    }
  }
  return r % 2 !== 0;
}
function Xt(i) {
  if (!i)
    throw new Error("coord is required");
  if (!Array.isArray(i)) {
    if (i.type === "Feature" && i.geometry !== null && i.geometry.type === "Point")
      return [...i.geometry.coordinates];
    if (i.type === "Point")
      return [...i.coordinates];
  }
  if (Array.isArray(i) && i.length >= 2 && !Array.isArray(i[0]) && !Array.isArray(i[1]))
    return [...i];
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function Qt(i) {
  return i.type === "Feature" ? i.geometry : i;
}
function Jt(i, t, e = {}) {
  if (!i)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = Xt(i), r = Qt(t), n = r.type, o = t.bbox;
  let c = r.coordinates;
  if (o && Kt(s, o) === !1)
    return !1;
  n === "Polygon" && (c = [c]);
  let d = !1;
  for (var u = 0; u < c.length; ++u) {
    const h = Ot(s, c[u]);
    if (h === 0) return !e.ignoreBoundary;
    h && (d = !0);
  }
  return d;
}
function Kt(i, t) {
  return t[0] <= i[0] && t[1] <= i[1] && t[2] >= i[0] && t[3] >= i[1];
}
function ot(i, t) {
  return i / Math.pow(2, t) * 360 - 180;
}
function at(i, t) {
  return Math.atan(Math.sinh(Math.PI * (1 - 2 * i / Math.pow(2, t)))) * 180 / Math.PI;
}
class te extends K.UrlTemplateImageryProvider {
  constructor(e) {
    const s = e.minimumLevel ?? 0, r = e.maximumLevel ?? 20;
    super({
      url: e.url,
      // 瓦片路径模板
      tileWidth: 256,
      // 每张瓦片大小
      tileHeight: 256,
      tilingScheme: new K.WebMercatorTilingScheme(),
      // ✅ Web Mercator 投影（标准）
      minimumLevel: s,
      // 最小缩放级别
      maximumLevel: r
      // 最大缩放级别
    });
    U(this, "style");
    U(this, "templateUrl");
    U(this, "tileScheme");
    U(this, "tileFeatures");
    U(this, "minimumLevel");
    U(this, "maximumLevel");
    this.minimumLevel = s, this.maximumLevel = r, this.style = e.style, this.templateUrl = e.url, this.tileScheme = e.tileScheme ?? "xyz", this.tileFeatures = /* @__PURE__ */ new Map(), console.log("📐 VectorTileImageryProvider 初始化:", {
      url: e.url,
      minLevel: this.minimumLevel,
      maxLevel: this.maximumLevel,
      tilingScheme: "WebMercator",
      tileScheme: this.tileScheme
    });
  }
  async requestImage(e, s, r) {
    const n = document.createElement("canvas");
    try {
      const o = Math.pow(2, r) - 1;
      let c = s;
      this.tileScheme === "tms" && (c = o - s);
      const d = this.templateUrl.replace("{z}", String(r)).replace("{x}", String(e)).replace("{y}", String(c));
      console.log(`🔍 请求瓦片 [${this.tileScheme.toUpperCase()}]:`, {
        level: r,
        x: e,
        Cesium_Y: s,
        Request_Y: c,
        MaxTile: o,
        url: d.replace(this.templateUrl.split("{")[0], "")
      });
      const u = await fetch(d);
      if (!u.ok)
        return console.error(`❌ 404 - ${r}/${e}/${c} | 期望的 Y 坐标范围: 0-${o}`), n;
      const h = await u.arrayBuffer();
      if (h.byteLength === 0)
        return console.warn(`⚠️  瓦片为空: ${r}/${e}/${s}`), n;
      const a = new mt(new Vt(h)), l = Object.keys(a.layers);
      return console.log(`✅ 瓦片加载成功: ${r}/${e}/${s}, 图层: [${l.join(", ")}]`), this.drawTile(a, r, e, s);
    } catch (o) {
      return console.error(`❌ 瓦片加载失败 ${r}/${e}/${s}:`, o), n;
    }
  }
  drawTile(e, s, r, n) {
    const u = document.createElement("canvas");
    u.width = 512, u.height = 512;
    const h = u.getContext("2d", {
      alpha: !0,
      willReadFrequently: !1
      // 性能优化
    });
    if (!h)
      return console.error("❌ 无法获取 Canvas 2D 上下文"), u;
    h.imageSmoothingEnabled = !1, h.scale(2, 2), h.clearRect(0, 0, 256, 256);
    const a = `${s}/${r}/${n}`, l = [];
    for (const f in e.layers) {
      const y = e.layers[f], w = this.style.layers.find((g) => g["source-layer"] === f);
      if (!w) continue;
      const p = y.extent || 4096, x = 256 / p;
      for (let g = 0; g < y.length; g++) {
        const F = y.feature(g), m = F.type;
        if (m !== 1 && m !== 2 && m !== 3)
          continue;
        const P = F.loadGeometry(), [S, M, _, v] = F.bbox(), B = ot(r + S / p, s), T = at(n + M / p, s), b = ot(r + _ / p, s), D = at(n + v / p, s), I = [B, D, b, T];
        if (l.push({
          type: m,
          layerName: f,
          properties: F.properties,
          geometry: P,
          extent: p,
          style: w,
          boundsBox: I
        }), m === 1) {
          const V = w.paint, $ = V && V["circle-radius"] || 3, L = V && V["circle-color"] || "#FF0000";
          h.fillStyle = L, P.forEach((q) => {
            q.forEach((R) => {
              const N = R.x * x, H = R.y * x;
              h.beginPath(), h.arc(N, H, $, 0, Math.PI * 2), h.fill();
            });
          });
        } else if (m === 2) {
          const V = w.paint;
          h.strokeStyle = V && V["line-color"] || "#ff9e3f", h.lineWidth = V && V["line-width"] || 1, h.lineCap = "round", h.lineJoin = "round", P.forEach(($) => {
            h.beginPath(), $.forEach((L, q) => {
              const R = L.x * x, N = L.y * x;
              q === 0 ? h.moveTo(R, N) : h.lineTo(R, N);
            }), h.stroke();
          });
        } else if (m === 3) {
          const V = w.paint;
          h.fillStyle = V && V["fill-color"] || "#999";
          const $ = V && V["fill-opacity"] || 0.5;
          h.globalAlpha = $, h.beginPath(), P.forEach((L) => {
            L.forEach((q, R) => {
              const N = q.x * x, H = q.y * x;
              R === 0 ? h.moveTo(N, H) : h.lineTo(N, H);
            }), h.closePath();
          }), h.fill(), V && V["fill-outline-color"] && (h.globalAlpha = 1, h.strokeStyle = V["fill-outline-color"], h.lineWidth = 1, h.stroke()), h.globalAlpha = 1;
        }
      }
    }
    return l.length > 0 ? (this.tileFeatures.set(a, { features: l, tileSize: 256 }), console.log(`💾 保存瓦片要素: ${a}, 共 ${l.length} 个要素`)) : console.log(`⚠️  瓦片 ${a} 没有要素数据`), u;
  }
  // 使用 turf 查询要素
  turfQueryFeaturesByPosition(e, s, r) {
    const n = Rt([e, s]), o = [];
    console.log("🔍 Turf 查询开始:", {
      coordinate: `[${e.toFixed(6)}, ${s.toFixed(6)}]`,
      loadedTiles: this.tileFeatures.size
    });
    for (const [c, d] of this.tileFeatures.entries()) {
      const [u, h, a] = c.split("/").map(Number);
      u === r && d.features.forEach((l) => {
        const { boundsBox: f } = l, y = Ut(f);
        Jt(n, y) && o.push({ ...l, tile: c });
      });
    }
    return console.log(`
📍 命中要素: ${o.length} 个`), o;
  }
}
export {
  te as VectorTileImageryProvider,
  te as default
};
