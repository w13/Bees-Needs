var ul = Object.defineProperty;
var dl = (i, t, e) => t in i ? ul(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : i[t] = e;
var J = (i, t, e) => dl(i, typeof t != "symbol" ? t + "" : t, e);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const mi = { ROTATE: 0, DOLLY: 1, PAN: 2 }, di = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, fl = 0, Qo = 1, pl = 2, Tc = 1, ml = 2, dn = 3, Rn = 0, Ie = 1, pn = 2, wn = 0, gi = 1, ta = 2, ea = 3, na = 4, gl = 5, zn = 100, _l = 101, vl = 102, xl = 103, Ml = 104, Sl = 200, yl = 201, El = 202, bl = 203, Br = 204, kr = 205, Tl = 206, wl = 207, Al = 208, Rl = 209, Cl = 210, Pl = 211, Dl = 212, Ll = 213, Il = 214, zr = 0, Hr = 1, Gr = 2, Mi = 3, Vr = 4, Wr = 5, Xr = 6, qr = 7, wc = 0, Ul = 1, Nl = 2, An = 0, Fl = 1, Ol = 2, Bl = 3, kl = 4, zl = 5, Hl = 6, Gl = 7, Ac = 300, Si = 301, yi = 302, Yr = 303, Zr = 304, Ws = 306, jr = 1e3, Gn = 1001, Kr = 1002, Be = 1003, Vl = 1004, Ji = 1005, en = 1006, $s = 1007, Vn = 1008, sn = 1009, Rc = 1010, Cc = 1011, Gi = 1012, Io = 1013, Wn = 1014, nn = 1015, Zi = 1016, Uo = 1017, No = 1018, Vi = 1020, Pc = 35902, Dc = 1021, Lc = 1022, Ke = 1023, Wi = 1026, Xi = 1027, Fo = 1028, Oo = 1029, Ic = 1030, Bo = 1031, ko = 1033, Is = 33776, Us = 33777, Ns = 33778, Fs = 33779, $r = 35840, Jr = 35841, Qr = 35842, to = 35843, eo = 36196, no = 37492, io = 37496, so = 37808, ro = 37809, oo = 37810, ao = 37811, co = 37812, lo = 37813, ho = 37814, uo = 37815, fo = 37816, po = 37817, mo = 37818, go = 37819, _o = 37820, vo = 37821, Os = 36492, xo = 36494, Mo = 36495, Uc = 36283, So = 36284, yo = 36285, Eo = 36286, Wl = 3200, Xl = 3201, Nc = 0, ql = 1, Tn = "", Ge = "srgb", Ei = "srgb-linear", ks = "linear", oe = "srgb", jn = 7680, ia = 519, Yl = 512, Zl = 513, jl = 514, Fc = 515, Kl = 516, $l = 517, Jl = 518, Ql = 519, sa = 35044, ra = "300 es", mn = 2e3, zs = 2001;
class qn {
  /**
   * Adds the given event listener to the given event type.
   *
   * @param {string} type - The type of event to listen to.
   * @param {Function} listener - The function that gets called when the event is fired.
   */
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  /**
   * Returns `true` if the given event listener has been added to the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to check.
   * @return {boolean} Whether the given event listener has been added to the given event type.
   */
  hasEventListener(t, e) {
    const n = this._listeners;
    return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  /**
   * Removes the given event listener from the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to remove.
   */
  removeEventListener(t, e) {
    const n = this._listeners;
    if (n === void 0) return;
    const s = n[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  /**
   * Dispatches an event object.
   *
   * @param {Object} event - The event that gets fired.
   */
  dispatchEvent(t) {
    const e = this._listeners;
    if (e === void 0) return;
    const n = e[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const Ee = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Hi = Math.PI / 180, bo = 180 / Math.PI;
function ji() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Ee[i & 255] + Ee[i >> 8 & 255] + Ee[i >> 16 & 255] + Ee[i >> 24 & 255] + "-" + Ee[t & 255] + Ee[t >> 8 & 255] + "-" + Ee[t >> 16 & 15 | 64] + Ee[t >> 24 & 255] + "-" + Ee[e & 63 | 128] + Ee[e >> 8 & 255] + "-" + Ee[e >> 16 & 255] + Ee[e >> 24 & 255] + Ee[n & 255] + Ee[n >> 8 & 255] + Ee[n >> 16 & 255] + Ee[n >> 24 & 255]).toLowerCase();
}
function Xt(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function th(i, t) {
  return (i % t + t) % t;
}
function Js(i, t, e) {
  return (1 - e) * i + e * t;
}
function Ci(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function De(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const eh = {
  DEG2RAD: Hi
};
class kt {
  /**
   * Constructs a new 2D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   */
  constructor(t = 0, e = 0) {
    kt.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  /**
   * Alias for {@link Vector2#x}.
   *
   * @type {number}
   */
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  /**
   * Alias for {@link Vector2#y}.
   *
   * @type {number}
   */
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @return {Vector2} A reference to this vector.
   */
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector2} A reference to this vector.
   */
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setX(t) {
    return this.x = t, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setY(t) {
    return this.y = t, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @param {number} value - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @return {number} A vector component value.
   */
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector2} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector2} v - The vector to copy.
   * @return {Vector2} A reference to this vector.
   */
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector2} v - The vector to add.
   * @return {Vector2} A reference to this vector.
   */
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector2} A reference to this vector.
   */
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector2} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector2} A reference to this vector.
   */
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector2} v - The vector to subtract.
   * @return {Vector2} A reference to this vector.
   */
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector2} A reference to this vector.
   */
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector2} v - The vector to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector2} v - The vector to divide.
   * @return {Vector2} A reference to this vector.
   */
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector2} A reference to this vector.
   */
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  /**
   * Multiplies this vector (with an implicit 1 as the 3rd component) by
   * the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {Vector2} A reference to this vector.
   */
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  /**
   * If this vector's x or y value is greater than the given vector's x or y
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  /**
   * If this vector's x or y value is less than the given vector's x or y
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  /**
   * If this vector's x or y value is greater than the max vector's x or y
   * value, it is replaced by the corresponding value.
   * If this vector's x or y value is less than the min vector's x or y value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector2} min - The minimum x and y values.
   * @param {Vector2} max - The maximum x and y values in the desired range.
   * @return {Vector2} A reference to this vector.
   */
  clamp(t, e) {
    return this.x = Xt(this.x, t.x, e.x), this.y = Xt(this.y, t.y, e.y), this;
  }
  /**
   * If this vector's x or y values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x or y values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampScalar(t, e) {
    return this.x = Xt(this.x, t, e), this.y = Xt(this.y, t, e), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xt(n, t, e));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector2} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x and y = -y.
   *
   * @return {Vector2} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the cross product with.
   * @return {number} The result of the cross product.
   */
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Computes the angle in radians of this vector with respect to the positive x-axis.
   *
   * @return {number} The angle in radians.
   */
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector2} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Xt(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector2} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector2} A reference to this vector.
   */
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector2} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector2} v1 - The first vector.
   * @param {Vector2} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector2} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]` and y
   * value to be `array[ offset + 1 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector2} A reference to this vector.
   */
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector2} A reference to this vector.
   */
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  /**
   * Rotates this vector around the given center by the given angle.
   *
   * @param {Vector2} center - The point around which to rotate.
   * @param {number} angle - The angle to rotate, in radians.
   * @return {Vector2} A reference to this vector.
   */
  rotateAround(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * s + t.x, this.y = r * s + o * n + t.y, this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Cn {
  /**
   * Constructs a new quaternion.
   *
   * @param {number} [x=0] - The x value of this quaternion.
   * @param {number} [y=0] - The y value of this quaternion.
   * @param {number} [z=0] - The z value of this quaternion.
   * @param {number} [w=1] - The w value of this quaternion.
   */
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  /**
   * Interpolates between two quaternions via SLERP. This implementation assumes the
   * quaternion data are managed  in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @param {number} t - The interpolation factor in the range `[0,1]`.
   * @see {@link Quaternion#slerp}
   */
  static slerpFlat(t, e, n, s, r, o, a) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], p = n[s + 3];
    const f = r[o + 0], m = r[o + 1], d = r[o + 2], _ = r[o + 3];
    if (a === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = p;
      return;
    }
    if (a === 1) {
      t[e + 0] = f, t[e + 1] = m, t[e + 2] = d, t[e + 3] = _;
      return;
    }
    if (p !== _ || l !== f || c !== m || h !== d) {
      let g = 1 - a;
      const u = l * f + c * m + h * d + p * _, b = u >= 0 ? 1 : -1, E = 1 - u * u;
      if (E > Number.EPSILON) {
        const R = Math.sqrt(E), w = Math.atan2(R, u * b);
        g = Math.sin(g * w) / R, a = Math.sin(a * w) / R;
      }
      const y = a * b;
      if (l = l * g + f * y, c = c * g + m * y, h = h * g + d * y, p = p * g + _ * y, g === 1 - a) {
        const R = 1 / Math.sqrt(l * l + c * c + h * h + p * p);
        l *= R, c *= R, h *= R, p *= R;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = p;
  }
  /**
   * Multiplies two quaternions. This implementation assumes the quaternion data are managed
   * in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @return {Array<number>} The destination array.
   * @see {@link Quaternion#multiplyQuaternions}.
   */
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    const a = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], p = r[o], f = r[o + 1], m = r[o + 2], d = r[o + 3];
    return t[e] = a * d + h * p + l * m - c * f, t[e + 1] = l * d + h * f + c * p - a * m, t[e + 2] = c * d + h * m + a * f - l * p, t[e + 3] = h * d - a * p - l * f - c * m, t;
  }
  /**
   * The x value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  /**
   * The y value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  /**
   * The z value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  /**
   * The w value of this quaternion.
   *
   * @type {number}
   * @default 1
   */
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  /**
   * Sets the quaternion components.
   *
   * @param {number} x - The x value of this quaternion.
   * @param {number} y - The y value of this quaternion.
   * @param {number} z - The z value of this quaternion.
   * @param {number} w - The w value of this quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  /**
   * Returns a new quaternion with copied values from this instance.
   *
   * @return {Quaternion} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  /**
   * Copies the values of the given quaternion to this instance.
   *
   * @param {Quaternion} quaternion - The quaternion to copy.
   * @return {Quaternion} A reference to this quaternion.
   */
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the rotation specified by the given
   * Euler angles.
   *
   * @param {Euler} euler - The Euler angles.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromEuler(t, e = !0) {
    const n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(s / 2), p = a(r / 2), f = l(n / 2), m = l(s / 2), d = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = f * h * p + c * m * d, this._y = c * m * p - f * h * d, this._z = c * h * d + f * m * p, this._w = c * h * p - f * m * d;
        break;
      case "YXZ":
        this._x = f * h * p + c * m * d, this._y = c * m * p - f * h * d, this._z = c * h * d - f * m * p, this._w = c * h * p + f * m * d;
        break;
      case "ZXY":
        this._x = f * h * p - c * m * d, this._y = c * m * p + f * h * d, this._z = c * h * d + f * m * p, this._w = c * h * p - f * m * d;
        break;
      case "ZYX":
        this._x = f * h * p - c * m * d, this._y = c * m * p + f * h * d, this._z = c * h * d - f * m * p, this._w = c * h * p + f * m * d;
        break;
      case "YZX":
        this._x = f * h * p + c * m * d, this._y = c * m * p + f * h * d, this._z = c * h * d - f * m * p, this._w = c * h * p - f * m * d;
        break;
      case "XZY":
        this._x = f * h * p - c * m * d, this._y = c * m * p - f * h * d, this._z = c * h * d + f * m * p, this._w = c * h * p + f * m * d;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given axis and angle.
   *
   * @param {Vector3} axis - The normalized axis.
   * @param {number} angle - The angle in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], o = e[1], a = e[5], l = e[9], c = e[2], h = e[6], p = e[10], f = n + a + p;
    if (f > 0) {
      const m = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / m, this._x = (h - l) * m, this._y = (r - c) * m, this._z = (o - s) * m;
    } else if (n > a && n > p) {
      const m = 2 * Math.sqrt(1 + n - a - p);
      this._w = (h - l) / m, this._x = 0.25 * m, this._y = (s + o) / m, this._z = (r + c) / m;
    } else if (a > p) {
      const m = 2 * Math.sqrt(1 + a - n - p);
      this._w = (r - c) / m, this._x = (s + o) / m, this._y = 0.25 * m, this._z = (l + h) / m;
    } else {
      const m = 2 * Math.sqrt(1 + p - n - a);
      this._w = (o - s) / m, this._x = (r + c) / m, this._y = (l + h) / m, this._z = 0.25 * m;
    }
    return this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion to the rotation required to rotate the direction vector
   * `vFrom` to the direction vector `vTo`.
   *
   * @param {Vector3} vFrom - The first (normalized) direction vector.
   * @param {Vector3} vTo - The second (normalized) direction vector.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  /**
   * Returns the angle between this quaternion and the given one in radians.
   *
   * @param {Quaternion} q - The quaternion to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Xt(this.dot(t), -1, 1)));
  }
  /**
   * Rotates this quaternion by a given angular step to the given quaternion.
   * The method ensures that the final quaternion will not overshoot `q`.
   *
   * @param {Quaternion} q - The target quaternion.
   * @param {number} step - The angular step in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return this.slerp(t, s), this;
  }
  /**
   * Sets this quaternion to the identity quaternion; that is, to the
   * quaternion that represents "no rotation".
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  identity() {
    return this.set(0, 0, 0, 1);
  }
  /**
   * Inverts this quaternion via {@link Quaternion#conjugate}. The
   * quaternion is assumed to have unit length.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  invert() {
    return this.conjugate();
  }
  /**
   * Returns the rotational conjugate of this quaternion. The conjugate of a
   * quaternion represents the same rotation in the opposite direction about
   * the rotational axis.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  /**
   * Calculates the dot product of this quaternion and the given one.
   *
   * @param {Quaternion} v - The quaternion to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  /**
   * Computes the squared Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector. This can be useful if you are comparing the
   * lengths of two quaternions, as this is a slightly more efficient calculation than
   * {@link Quaternion#length}.
   *
   * @return {number} The squared Euclidean length.
   */
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  /**
   * Computes the Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector.
   *
   * @return {number} The Euclidean length.
   */
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  /**
   * Normalizes this quaternion - that is, calculated the quaternion that performs
   * the same rotation as this one, but has a length equal to `1`.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  /**
   * Multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  /**
   * Pre-multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  /**
   * Multiplies the given quaternions and stores the result in this instance.
   *
   * @param {Quaternion} a - The first quaternion.
   * @param {Quaternion} b - The second quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiplyQuaternions(t, e) {
    const n = t._x, s = t._y, r = t._z, o = t._w, a = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + o * a + s * c - r * l, this._y = s * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - s * a, this._w = o * h - n * a - s * l - r * c, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between quaternions.
   *
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, o = this._w;
    let a = o * t._w + n * t._x + s * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = n, this._y = s, this._z = r, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const m = 1 - e;
      return this._w = m * o + e * this._w, this._x = m * n + e * this._x, this._y = m * s + e * this._y, this._z = m * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, a), p = Math.sin((1 - e) * h) / c, f = Math.sin(e * h) / c;
    return this._w = o * p + this._w * f, this._x = n * p + this._x * f, this._y = s * p + this._y * f, this._z = r * p + this._z * f, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between the given quaternions
   * and stores the result in this quaternion.
   *
   * @param {Quaternion} qa - The source quaternion.
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  /**
   * Sets this quaternion to a uniformly random, normalized quaternion.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
      r * Math.sin(e),
      r * Math.cos(e)
    );
  }
  /**
   * Returns `true` if this quaternion is equal with the given one.
   *
   * @param {Quaternion} quaternion - The quaternion to test for equality.
   * @return {boolean} Whether this quaternion is equal with the given one.
   */
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  /**
   * Sets this quaternion's components from the given array.
   *
   * @param {Array<number>} array - An array holding the quaternion component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this quaternion to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The quaternion components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  /**
   * Sets the components of this quaternion from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
   * @param {number} index - The index into the attribute.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the
   * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
   *
   * @return {Array<number>} The serialized quaternion.
   */
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class L {
  /**
   * Constructs a new 3D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   */
  constructor(t = 0, e = 0, n = 0) {
    L.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @return {Vector3} A reference to this vector.
   */
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector3} A reference to this vector.
   */
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setX(t) {
    return this.x = t, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setY(t) {
    return this.y = t, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setZ(t) {
    return this.z = t, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @param {number} value - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @return {number} A vector component value.
   */
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector3} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3} v - The vector to copy.
   * @return {Vector3} A reference to this vector.
   */
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector3} v - The vector to add.
   * @return {Vector3} A reference to this vector.
   */
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector3} A reference to this vector.
   */
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector3|Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector3} A reference to this vector.
   */
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector3} v - The vector to subtract.
   * @return {Vector3} A reference to this vector.
   */
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector3} A reference to this vector.
   */
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector3} v - The vector to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  /**
   * Multiplies the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  /**
   * Applies the given Euler rotation to this vector.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Vector3} A reference to this vector.
   */
  applyEuler(t) {
    return this.applyQuaternion(oa.setFromEuler(t));
  }
  /**
   * Applies a rotation specified by an axis and an angle to this vector.
   *
   * @param {Vector3} axis - A normalized vector representing the rotation axis.
   * @param {number} angle - The angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  applyAxisAngle(t, e) {
    return this.applyQuaternion(oa.setFromAxisAngle(t, e));
  }
  /**
   * Multiplies this vector with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  /**
   * Multiplies this vector by the given normal matrix and normalizes
   * the result.
   *
   * @param {Matrix3} m - The normal matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  /**
   * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
   * divides by perspective.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o, this;
  }
  /**
   * Applies the given Quaternion to this vector.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Vector3} A reference to this vector.
   */
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, o = t.y, a = t.z, l = t.w, c = 2 * (o * s - a * n), h = 2 * (a * e - r * s), p = 2 * (r * n - o * e);
    return this.x = e + l * c + o * p - a * h, this.y = n + l * h + a * c - r * p, this.z = s + l * p + r * h - o * c, this;
  }
  /**
   * Projects this vector from world space into the camera's normalized
   * device coordinate (NDC) space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  /**
   * Unprojects this vector from the camera's normalized device coordinate (NDC)
   * space into world space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  /**
   * Transforms the direction of this vector by a matrix (the upper left 3 x 3
   * subset of the given 4x4 matrix and then normalizes the result.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Vector3} A reference to this vector.
   */
  transformDirection(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector3} v - The vector to divide.
   * @return {Vector3} A reference to this vector.
   */
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector3} A reference to this vector.
   */
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  /**
   * If this vector's x, y or z value is greater than the given vector's x, y or z
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  /**
   * If this vector's x, y or z value is less than the given vector's x, y or z
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  /**
   * If this vector's x, y or z value is greater than the max vector's x, y or z
   * value, it is replaced by the corresponding value.
   * If this vector's x, y or z value is less than the min vector's x, y or z value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector3} min - The minimum x, y and z values.
   * @param {Vector3} max - The maximum x, y and z values in the desired range.
   * @return {Vector3} A reference to this vector.
   */
  clamp(t, e) {
    return this.x = Xt(this.x, t.x, e.x), this.y = Xt(this.y, t.y, e.y), this.z = Xt(this.z, t.z, e.z), this;
  }
  /**
   * If this vector's x, y or z values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y or z values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampScalar(t, e) {
    return this.x = Xt(this.x, t, e), this.y = Xt(this.y, t, e), this.z = Xt(this.z, t, e), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xt(n, t, e));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector3} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
   *
   * @return {Vector3} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector3} A reference to this vector.
   */
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector3} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector3} v1 - The first vector.
   * @param {Vector3} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the cross product with.
   * @return {Vector3} The result of the cross product.
   */
  cross(t) {
    return this.crossVectors(this, t);
  }
  /**
   * Calculates the cross product of the given vectors and stores the result
   * in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  crossVectors(t, e) {
    const n = t.x, s = t.y, r = t.z, o = e.x, a = e.y, l = e.z;
    return this.x = s * l - r * a, this.y = r * o - n * l, this.z = n * a - s * o, this;
  }
  /**
   * Projects this vector onto the given one.
   *
   * @param {Vector3} v - The vector to project to.
   * @return {Vector3} A reference to this vector.
   */
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  /**
   * Projects this vector onto a plane by subtracting this
   * vector projected onto the plane's normal from this vector.
   *
   * @param {Vector3} planeNormal - The plane normal.
   * @return {Vector3} A reference to this vector.
   */
  projectOnPlane(t) {
    return Qs.copy(this).projectOnVector(t), this.sub(Qs);
  }
  /**
   * Reflects this vector off a plane orthogonal to the given normal vector.
   *
   * @param {Vector3} normal - The (normalized) normal vector.
   * @return {Vector3} A reference to this vector.
   */
  reflect(t) {
    return this.sub(Qs.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector3} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Xt(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector3} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {Spherical} s - The spherical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The phi angle in radians.
   * @param {number} theta - The theta angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {Cylindrical} c - The cylindrical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} theta - The theta angle in radians.
   * @param {number} y - The y value.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  /**
   * Sets the vector components to the scale elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  /**
   * Sets the vector components from the given Euler angles.
   *
   * @param {Euler} e - The Euler angles to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  /**
   * Sets the vector components from the RGB components of the
   * given color.
   *
   * @param {Color} c - The color to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector3} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
   * and z value to be `array[ offset + 2 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector3} A reference to this vector.
   */
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector3} A reference to this vector.
   */
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  /**
   * Sets this vector to a uniformly random point on a unit sphere.
   *
   * @return {Vector3} A reference to this vector.
   */
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const Qs = /* @__PURE__ */ new L(), oa = /* @__PURE__ */ new Cn();
class Gt {
  /**
   * Constructs a new 3x3 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   */
  constructor(t, e, n, s, r, o, a, l, c) {
    Gt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @return {Matrix3} A reference to this matrix.
   */
  set(t, e, n, s, r, o, a, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
  }
  /**
   * Sets this matrix to the 3x3 identity matrix.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix3} m - The matrix to copy.
   * @return {Matrix3} A reference to this matrix.
   */
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix3} A reference to this matrix.
   */
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  /**
   * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  /**
   * Post-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  /**
   * Pre-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  /**
   * Multiples the given 3x3 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix3} a - The first matrix.
   * @param {Matrix3} b - The second matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], p = n[7], f = n[2], m = n[5], d = n[8], _ = s[0], g = s[3], u = s[6], b = s[1], E = s[4], y = s[7], R = s[2], w = s[5], A = s[8];
    return r[0] = o * _ + a * b + l * R, r[3] = o * g + a * E + l * w, r[6] = o * u + a * y + l * A, r[1] = c * _ + h * b + p * R, r[4] = c * g + h * E + p * w, r[7] = c * u + h * y + p * A, r[2] = f * _ + m * b + d * R, r[5] = f * g + m * E + d * w, r[8] = f * u + m * y + d * A, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8];
    return e * o * h - e * a * c - n * r * h + n * a * l + s * r * c - s * o * l;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], p = h * o - a * c, f = a * l - h * r, m = c * r - o * l, d = e * p + n * f + s * m;
    if (d === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const _ = 1 / d;
    return t[0] = p * _, t[1] = (s * c - h * n) * _, t[2] = (a * n - s * o) * _, t[3] = f * _, t[4] = (h * e - s * l) * _, t[5] = (s * r - a * e) * _, t[6] = m * _, t[7] = (n * l - c * e) * _, t[8] = (o * e - n * r) * _, this;
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  /**
   * Computes the normal matrix which is the inverse transpose of the upper
   * left 3x3 portion of the given 4x4 matrix.
   *
   * @param {Matrix4} matrix4 - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  /**
   * Transposes this matrix into the supplied array, and returns itself unchanged.
   *
   * @param {Array<number>} r - An array to store the transposed matrix elements.
   * @return {Matrix3} A reference to this matrix.
   */
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  /**
   * Sets the UV transform matrix from offset, repeat, rotation, and center.
   *
   * @param {number} tx - Offset x.
   * @param {number} ty - Offset y.
   * @param {number} sx - Repeat x.
   * @param {number} sy - Repeat y.
   * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
   * @param {number} cx - Center x of rotation.
   * @param {number} cy - Center y of rotation
   * @return {Matrix3} A reference to this matrix.
   */
  setUvTransform(t, e, n, s, r, o, a) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * o + c * a) + o + t,
      -s * c,
      s * l,
      -s * (-c * o + l * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  /**
   * Scales this matrix with the given scalar values.
   *
   * @param {number} sx - The amount to scale in the X axis.
   * @param {number} sy - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  scale(t, e) {
    return this.premultiply(tr.makeScale(t, e)), this;
  }
  /**
   * Rotates this matrix by the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  rotate(t) {
    return this.premultiply(tr.makeRotation(-t)), this;
  }
  /**
   * Translates this matrix by the given scalar values.
   *
   * @param {number} tx - The amount to translate in the X axis.
   * @param {number} ty - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  translate(t, e) {
    return this.premultiply(tr.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  /**
   * Sets this matrix as a 2D translation transform.
   *
   * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D rotational transformation.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D scale transform.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix3} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 9; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix3} A reference to this matrix.
   */
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix3} A clone of this instance.
   */
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const tr = /* @__PURE__ */ new Gt();
function Oc(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function Hs(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function nh() {
  const i = Hs("canvas");
  return i.style.display = "block", i;
}
const aa = {};
function _i(i) {
  i in aa || (aa[i] = !0, console.warn(i));
}
function ih(i, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function sh(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function rh(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const ca = /* @__PURE__ */ new Gt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), la = /* @__PURE__ */ new Gt().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function oh() {
  const i = {
    enabled: !0,
    workingColorSpace: Ei,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(s, r, o) {
      return this.enabled === !1 || r === o || !r || !o || (this.spaces[r].transfer === oe && (s.r = gn(s.r), s.g = gn(s.g), s.b = gn(s.b)), this.spaces[r].primaries !== this.spaces[o].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === oe && (s.r = vi(s.r), s.g = vi(s.g), s.b = vi(s.b))), s;
    },
    workingToColorSpace: function(s, r) {
      return this.convert(s, this.workingColorSpace, r);
    },
    colorSpaceToWorking: function(s, r) {
      return this.convert(s, r, this.workingColorSpace);
    },
    getPrimaries: function(s) {
      return this.spaces[s].primaries;
    },
    getTransfer: function(s) {
      return s === Tn ? ks : this.spaces[s].transfer;
    },
    getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
      return s.fromArray(this.spaces[r].luminanceCoefficients);
    },
    define: function(s) {
      Object.assign(this.spaces, s);
    },
    // Internal APIs
    _getMatrix: function(s, r, o) {
      return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(s) {
      return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(s = this.workingColorSpace) {
      return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
    },
    // Deprecated
    fromWorkingColorSpace: function(s, r) {
      return _i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(s, r);
    },
    toWorkingColorSpace: function(s, r) {
      return _i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(s, r);
    }
  }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({
    [Ei]: {
      primaries: t,
      whitePoint: n,
      transfer: ks,
      toXYZ: ca,
      fromXYZ: la,
      luminanceCoefficients: e,
      workingColorSpaceConfig: { unpackColorSpace: Ge },
      outputColorSpaceConfig: { drawingBufferColorSpace: Ge }
    },
    [Ge]: {
      primaries: t,
      whitePoint: n,
      transfer: oe,
      toXYZ: ca,
      fromXYZ: la,
      luminanceCoefficients: e,
      outputColorSpaceConfig: { drawingBufferColorSpace: Ge }
    }
  }), i;
}
const te = /* @__PURE__ */ oh();
function gn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function vi(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let Kn;
class ah {
  /**
   * Returns a data URI containing a representation of the given image.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
   * @param {string} [type='image/png'] - Indicates the image format.
   * @return {string} The data URI.
   */
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let n;
    if (t instanceof HTMLCanvasElement)
      n = t;
    else {
      Kn === void 0 && (Kn = Hs("canvas")), Kn.width = t.width, Kn.height = t.height;
      const s = Kn.getContext("2d");
      t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), n = Kn;
    }
    return n.toDataURL(e);
  }
  /**
   * Converts the given sRGB image data to linear color space.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
   * @return {HTMLCanvasElement|Object} The converted image.
   */
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Hs("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let o = 0; o < r.length; o++)
        r[o] = gn(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(gn(e[n] / 255) * 255) : e[n] = gn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let ch = 0;
class zo {
  /**
   * Constructs a new video texture.
   *
   * @param {any} [data=null] - The data definition of a texture.
   */
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: ch++ }), this.uuid = ji(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  getSize(t) {
    const e = this.data;
    return e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t;
  }
  /**
   * When the property is set to `true`, the engine allocates the memory
   * for the texture (if necessary) and triggers the actual texture upload
   * to the GPU next time the source is used.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  /**
   * Serializes the source into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized source.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++)
          s[o].isDataTexture ? r.push(er(s[o].image)) : r.push(er(s[o]));
      } else
        r = er(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function er(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? ah.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let lh = 0;
const nr = /* @__PURE__ */ new L();
class Ce extends qn {
  /**
   * Constructs a new texture.
   *
   * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(t = Ce.DEFAULT_IMAGE, e = Ce.DEFAULT_MAPPING, n = Gn, s = Gn, r = en, o = Vn, a = Ke, l = sn, c = Ce.DEFAULT_ANISOTROPY, h = Tn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: lh++ }), this.uuid = ji(), this.name = "", this.source = new zo(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new kt(0, 0), this.repeat = new kt(1, 1), this.center = new kt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Gt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0;
  }
  /**
   * The width of the texture in pixels.
   */
  get width() {
    return this.source.getSize(nr).x;
  }
  /**
   * The height of the texture in pixels.
   */
  get height() {
    return this.source.getSize(nr).y;
  }
  /**
   * The depth of the texture in pixels.
   */
  get depth() {
    return this.source.getSize(nr).z;
  }
  /**
   * The image object holding the texture data.
   *
   * @type {?Object}
   */
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  /**
   * Updates the texture transformation matrix from the from the properties {@link Texture#offset},
   * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
   */
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  /**
   * Adds a range of data in the data texture to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Returns a new texture with copied values from this instance.
   *
   * @return {Texture} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Texture} source - The texture to copy.
   * @return {Texture} A reference to this instance.
   */
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  /**
   * Sets this texture's properties based on `values`.
   * @param {Object} values - A container with texture parameters.
   */
  setValues(t) {
    for (const e in t) {
      const n = t[e];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
        continue;
      }
      const s = this[e];
      if (s === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
        continue;
      }
      s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[e] = n;
    }
  }
  /**
   * Serializes the texture into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized texture.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.7,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Texture#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Transforms the given uv vector with the textures uv transformation matrix.
   *
   * @param {Vector2} uv - The uv vector.
   * @return {Vector2} The transformed uv vector.
   */
  transformUv(t) {
    if (this.mapping !== Ac) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case jr:
          t.x = t.x - Math.floor(t.x);
          break;
        case Gn:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case Kr:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case jr:
          t.y = t.y - Math.floor(t.y);
          break;
        case Gn:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case Kr:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  /**
   * Setting this property to `true` indicates the engine the texture
   * must be updated in the next render. This triggers a texture upload
   * to the GPU and ensures correct texture parameter configuration.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  /**
   * Setting this property to `true` indicates the engine the PMREM
   * must be regenerated.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
Ce.DEFAULT_IMAGE = null;
Ce.DEFAULT_MAPPING = Ac;
Ce.DEFAULT_ANISOTROPY = 1;
class ce {
  /**
   * Constructs a new 4D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   * @param {number} [w=1] - The w value of this vector.
   */
  constructor(t = 0, e = 0, n = 0, s = 1) {
    ce.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
  }
  /**
   * Alias for {@link Vector4#z}.
   *
   * @type {number}
   */
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  /**
   * Alias for {@link Vector4#w}.
   *
   * @type {number}
   */
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @param {number} w - The value of the w component.
   * @return {Vector4} A reference to this vector.
   */
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector4} A reference to this vector.
   */
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setX(t) {
    return this.x = t, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setY(t) {
    return this.y = t, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setZ(t) {
    return this.z = t, this;
  }
  /**
   * Sets the vector's w component to the given value
   *
   * @param {number} w - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setW(t) {
    return this.w = t, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @param {number} value - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @return {number} A vector component value.
   */
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector4} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3|Vector4} v - The vector to copy.
   * @return {Vector4} A reference to this vector.
   */
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector4} v - The vector to add.
   * @return {Vector4} A reference to this vector.
   */
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector4} A reference to this vector.
   */
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector4} A reference to this vector.
   */
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector4} v - The vector to subtract.
   * @return {Vector4} A reference to this vector.
   */
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector4} A reference to this vector.
   */
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector4} v - The vector to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  /**
   * Multiplies this vector with the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector4} v - The vector to divide.
   * @return {Vector4} A reference to this vector.
   */
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector4} A reference to this vector.
   */
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  /**
   * Sets the x, y and z components of this
   * vector to the quaternion's axis and w to the angle.
   *
   * @param {Quaternion} q - The Quaternion to set.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  /**
   * Sets the x, y and z components of this
   * vector to the axis of rotation and w to the angle.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r;
    const l = t.elements, c = l[0], h = l[4], p = l[8], f = l[1], m = l[5], d = l[9], _ = l[2], g = l[6], u = l[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(p - _) < 0.01 && Math.abs(d - g) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(p + _) < 0.1 && Math.abs(d + g) < 0.1 && Math.abs(c + m + u - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const E = (c + 1) / 2, y = (m + 1) / 2, R = (u + 1) / 2, w = (h + f) / 4, A = (p + _) / 4, P = (d + g) / 4;
      return E > y && E > R ? E < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(E), s = w / n, r = A / n) : y > R ? y < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(y), n = w / s, r = P / s) : R < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(R), n = A / r, s = P / r), this.set(n, s, r, e), this;
    }
    let b = Math.sqrt((g - d) * (g - d) + (p - _) * (p - _) + (f - h) * (f - h));
    return Math.abs(b) < 1e-3 && (b = 1), this.x = (g - d) / b, this.y = (p - _) / b, this.z = (f - h) / b, this.w = Math.acos((c + m + u - 1) / 2), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
   * value, it is replaced by the corresponding value.
   * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector4} min - The minimum x, y and z values.
   * @param {Vector4} max - The maximum x, y and z values in the desired range.
   * @return {Vector4} A reference to this vector.
   */
  clamp(t, e) {
    return this.x = Xt(this.x, t.x, e.x), this.y = Xt(this.y, t.y, e.y), this.z = Xt(this.z, t.z, e.z), this.w = Xt(this.w, t.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y, z or w values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampScalar(t, e) {
    return this.x = Xt(this.x, t, e), this.y = Xt(this.y, t, e), this.z = Xt(this.z, t, e), this.w = Xt(this.w, t, e), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xt(n, t, e));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector4} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
   *
   * @return {Vector4} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector4} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector4} A reference to this vector.
   */
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector4} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector4} v1 - The first vector.
   * @param {Vector4} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector4} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
   * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector4} A reference to this vector.
   */
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector4} A reference to this vector.
   */
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class hh extends qn {
  /**
   * Render target options.
   *
   * @typedef {Object} RenderTarget~Options
   * @property {boolean} [generateMipmaps=false] - Whether to generate mipmaps or not.
   * @property {number} [magFilter=LinearFilter] - The mag filter.
   * @property {number} [minFilter=LinearFilter] - The min filter.
   * @property {number} [format=RGBAFormat] - The texture format.
   * @property {number} [type=UnsignedByteType] - The texture type.
   * @property {?string} [internalFormat=null] - The texture's internal format.
   * @property {number} [wrapS=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [wrapT=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [anisotropy=1] - The texture's anisotropy value.
   * @property {string} [colorSpace=NoColorSpace] - The texture's color space.
   * @property {boolean} [depthBuffer=true] - Whether to allocate a depth buffer or not.
   * @property {boolean} [stencilBuffer=false] - Whether to allocate a stencil buffer or not.
   * @property {boolean} [resolveDepthBuffer=true] - Whether to resolve the depth buffer or not.
   * @property {boolean} [resolveStencilBuffer=true] - Whether  to resolve the stencil buffer or not.
   * @property {?Texture} [depthTexture=null] - Reference to a depth texture.
   * @property {number} [samples=0] - The MSAA samples count.
   * @property {number} [count=1] - Defines the number of color attachments . Must be at least `1`.
   * @property {number} [depth=1] - The texture depth.
   * @property {boolean} [multiview=false] - Whether this target is used for multiview rendering.
   */
  /**
   * Constructs a new render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(t = 1, e = 1, n = {}) {
    super(), n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: en,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1,
      depth: 1,
      multiview: !1
    }, n), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = n.depth, this.scissor = new ce(0, 0, t, e), this.scissorTest = !1, this.viewport = new ce(0, 0, t, e);
    const s = { width: t, height: e, depth: n.depth }, r = new Ce(s);
    this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview;
  }
  _setTextureOptions(t = {}) {
    const e = {
      minFilter: en,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null
    };
    t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
    for (let n = 0; n < this.textures.length; n++)
      this.textures[n].setValues(e);
  }
  /**
   * The texture representing the default color attachment.
   *
   * @type {Texture}
   */
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
  }
  /**
   * Instead of saving the depth in a renderbuffer, a texture
   * can be used instead which is useful for further processing
   * e.g. in context of post-processing.
   *
   * @type {?DepthTexture}
   * @default null
   */
  get depthTexture() {
    return this._depthTexture;
  }
  /**
   * Sets the size of this render target.
   *
   * @param {number} width - The width.
   * @param {number} height - The height.
   * @param {number} [depth=1] - The depth.
   */
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++)
        this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n, this.textures[s].isArrayTexture = this.textures[s].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  /**
   * Returns a new render target with copied values from this instance.
   *
   * @return {RenderTarget} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the settings of the given render target. This is a structural copy so
   * no resources are shared between render targets after the copy. That includes
   * all MRT textures and the depth texture.
   *
   * @param {RenderTarget} source - The render target to copy.
   * @return {RenderTarget} A reference to this instance.
   */
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let e = 0, n = t.textures.length; e < n; e++) {
      this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
      const s = Object.assign({}, t.textures[e].image);
      this.textures[e].source = new zo(s);
    }
    return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires RenderTarget#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Xn extends hh {
  /**
   * Constructs a new 3D render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class Bc extends Ce {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Be, this.minFilter = Be, this.wrapR = Gn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  /**
   * Describes that a specific layer of the texture needs to be updated.
   * Normally when {@link Texture#needsUpdate} is set to `true`, the
   * entire data texture array is sent to the GPU. Marking specific
   * layers will only transmit subsets of all mipmaps associated with a
   * specific depth in the array which is often much more performant.
   *
   * @param {number} layerIndex - The layer index that should be updated.
   */
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  /**
   * Resets the layer updates registry.
   */
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class uh extends Ce {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Be, this.minFilter = Be, this.wrapR = Gn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Yn {
  /**
   * Constructs a new bounding box.
   *
   * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
   * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
   */
  constructor(t = new L(1 / 0, 1 / 0, 1 / 0), e = new L(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  /**
   * Sets the lower and upper boundaries of this box.
   * Please note that this method only copies the values from the given objects.
   *
   * @param {Vector3} min - The lower boundary of the box.
   * @param {Vector3} max - The upper boundary of the box.
   * @return {Box3} A reference to this bounding box.
   */
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<number>} array - An array holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Ye.fromArray(t, e));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Ye.fromBufferAttribute(t, e));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
   * @return {Box3} A reference to this bounding box.
   */
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  /**
   * Centers this box on the given center vector and sets this box's width, height and
   * depth to the given size values.
   *
   * @param {Vector3} center - The center of the box.
   * @param {Vector3} size - The x, y and z dimensions of the box.
   * @return {Box3} A reference to this bounding box.
   */
  setFromCenterAndSize(t, e) {
    const n = Ye.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  /**
   * Computes the world-axis-aligned bounding box for the given 3D object
   * (including its children), accounting for the object's, and children's,
   * world transforms. The function may result in a larger box than strictly necessary.
   *
   * @param {Object3D} object - The 3D object to compute the bounding box for.
   * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
   * world-axis-aligned bounding box at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  /**
   * Returns a new box with copied values from this instance.
   *
   * @return {Box3} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given box to this instance.
   *
   * @param {Box3} box - The box to copy.
   * @return {Box3} A reference to this bounding box.
   */
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  /**
   * Makes this box empty which means in encloses a zero space in 3D.
   *
   * @return {Box3} A reference to this bounding box.
   */
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  /**
   * Returns true if this box includes zero points within its bounds.
   * Note that a box with equal lower and upper bounds still includes one
   * point, the one both bounds share.
   *
   * @return {boolean} Whether this box is empty or not.
   */
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  /**
   * Returns the center point of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The center point.
   */
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  /**
   * Returns the dimensions of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The size.
   */
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  /**
   * Expands the boundaries of this box to include the given point.
   *
   * @param {Vector3} point - The point that should be included by the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  /**
   * Expands this box equilaterally by the given vector. The width of this
   * box will be expanded by the x component of the vector in both
   * directions. The height of this box will be expanded by the y component of
   * the vector in both directions. The depth of this box will be
   * expanded by the z component of the vector in both directions.
   *
   * @param {Vector3} vector - The vector that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  /**
   * Expands each dimension of the box by the given scalar. If negative, the
   * dimensions of the box will be contracted.
   *
   * @param {number} scalar - The scalar value that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  /**
   * Expands the boundaries of this box to include the given 3D object and
   * its children, accounting for the object's, and children's, world
   * transforms. The function may result in a larger box than strictly
   * necessary (unless the precise parameter is set to true).
   *
   * @param {Object3D} object - The 3D object that should expand the bounding box.
   * @param {boolean} precise - If set to `true`, the method expands the bounding box
   * as little as necessary at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let o = 0, a = r.count; o < a; o++)
          t.isMesh === !0 ? t.getVertexPosition(o, Ye) : Ye.fromBufferAttribute(r, o), Ye.applyMatrix4(t.matrixWorld), this.expandByPoint(Ye);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Qi.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Qi.copy(n.boundingBox)), Qi.applyMatrix4(t.matrixWorld), this.union(Qi);
    }
    const s = t.children;
    for (let r = 0, o = s.length; r < o; r++)
      this.expandByObject(s[r], e);
    return this;
  }
  /**
   * Returns `true` if the given point lies within or on the boundaries of this box.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the bounding box contains the given point or not.
   */
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  /**
   * Returns `true` if this bounding box includes the entirety of the given bounding box.
   * If this box and the given one are identical, this function also returns `true`.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box contains the given bounding box or not.
   */
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  /**
   * Returns a point as a proportion of this box's width, height and depth.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A point as a proportion of this box's width, height and depth.
   */
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  /**
   * Returns `true` if the given bounding box intersects with this bounding box.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with this bounding box.
   */
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  /**
   * Returns `true` if the given bounding sphere intersects with this bounding box.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
   */
  intersectsSphere(t) {
    return this.clampPoint(t.center, Ye), Ye.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  /**
   * Returns `true` if the given plane intersects with this bounding box.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether the given plane intersects with this bounding box.
   */
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  /**
   * Returns `true` if the given triangle intersects with this bounding box.
   *
   * @param {Triangle} triangle - The triangle to test.
   * @return {boolean} Whether the given triangle intersects with this bounding box.
   */
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Pi), ts.subVectors(this.max, Pi), $n.subVectors(t.a, Pi), Jn.subVectors(t.b, Pi), Qn.subVectors(t.c, Pi), _n.subVectors(Jn, $n), vn.subVectors(Qn, Jn), In.subVectors($n, Qn);
    let e = [
      0,
      -_n.z,
      _n.y,
      0,
      -vn.z,
      vn.y,
      0,
      -In.z,
      In.y,
      _n.z,
      0,
      -_n.x,
      vn.z,
      0,
      -vn.x,
      In.z,
      0,
      -In.x,
      -_n.y,
      _n.x,
      0,
      -vn.y,
      vn.x,
      0,
      -In.y,
      In.x,
      0
    ];
    return !ir(e, $n, Jn, Qn, ts) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ir(e, $n, Jn, Qn, ts)) ? !1 : (es.crossVectors(_n, vn), e = [es.x, es.y, es.z], ir(e, $n, Jn, Qn, ts));
  }
  /**
   * Clamps the given point within the bounds of this box.
   *
   * @param {Vector3} point - The point to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  /**
   * Returns the euclidean distance from any edge of this box to the specified point. If
   * the given point lies inside of this box, the distance will be `0`.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The euclidean distance.
   */
  distanceToPoint(t) {
    return this.clampPoint(t, Ye).distanceTo(t);
  }
  /**
   * Returns a bounding sphere that encloses this bounding box.
   *
   * @param {Sphere} target - The target sphere that is used to store the method's result.
   * @return {Sphere} The bounding sphere that encloses this bounding box.
   */
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Ye).length() * 0.5), t;
  }
  /**
   * Computes the intersection of this bounding box and the given one, setting the upper
   * bound of this box to the lesser of the two boxes' upper bounds and the
   * lower bound of this box to the greater of the two boxes' lower bounds. If
   * there's no overlap, makes this box empty.
   *
   * @param {Box3} box - The bounding box to intersect with.
   * @return {Box3} A reference to this bounding box.
   */
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  /**
   * Computes the union of this box and another and the given one, setting the upper
   * bound of this box to the greater of the two boxes' upper bounds and the
   * lower bound of this box to the lesser of the two boxes' lower bounds.
   *
   * @param {Box3} box - The bounding box that will be unioned with this instance.
   * @return {Box3} A reference to this bounding box.
   */
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  /**
   * Transforms this bounding box by the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Box3} A reference to this bounding box.
   */
  applyMatrix4(t) {
    return this.isEmpty() ? this : (an[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), an[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), an[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), an[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), an[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), an[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), an[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), an[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(an), this);
  }
  /**
   * Adds the given offset to both the upper and lower bounds of this bounding box,
   * effectively moving it in 3D space.
   *
   * @param {Vector3} offset - The offset that should be used to translate the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  /**
   * Returns `true` if this bounding box is equal with the given one.
   *
   * @param {Box3} box - The box to test for equality.
   * @return {boolean} Whether this bounding box is equal with the given one.
   */
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      min: this.min.toArray(),
      max: this.max.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @param {Object} json - The serialized json to set the box from.
   * @return {Box3} A reference to this bounding box.
   */
  fromJSON(t) {
    return this.min.fromArray(t.min), this.max.fromArray(t.max), this;
  }
}
const an = [
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L()
], Ye = /* @__PURE__ */ new L(), Qi = /* @__PURE__ */ new Yn(), $n = /* @__PURE__ */ new L(), Jn = /* @__PURE__ */ new L(), Qn = /* @__PURE__ */ new L(), _n = /* @__PURE__ */ new L(), vn = /* @__PURE__ */ new L(), In = /* @__PURE__ */ new L(), Pi = /* @__PURE__ */ new L(), ts = /* @__PURE__ */ new L(), es = /* @__PURE__ */ new L(), Un = /* @__PURE__ */ new L();
function ir(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    Un.fromArray(i, r);
    const a = s.x * Math.abs(Un.x) + s.y * Math.abs(Un.y) + s.z * Math.abs(Un.z), l = t.dot(Un), c = e.dot(Un), h = n.dot(Un);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a)
      return !1;
  }
  return !0;
}
const dh = /* @__PURE__ */ new Yn(), Di = /* @__PURE__ */ new L(), sr = /* @__PURE__ */ new L();
class Ti {
  /**
   * Constructs a new sphere.
   *
   * @param {Vector3} [center=(0,0,0)] - The center of the sphere
   * @param {number} [radius=-1] - The radius of the sphere.
   */
  constructor(t = new L(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  /**
   * Sets the sphere's components by copying the given values.
   *
   * @param {Vector3} center - The center.
   * @param {number} radius - The radius.
   * @return {Sphere} A reference to this sphere.
   */
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  /**
   * Computes the minimum bounding sphere for list of points.
   * If the optional center point is given, it is used as the sphere's
   * center. Otherwise, the center of the axis-aligned bounding box
   * encompassing the points is calculated.
   *
   * @param {Array<Vector3>} points - A list of points in 3D space.
   * @param {Vector3} [optionalCenter] - The center of the sphere.
   * @return {Sphere} A reference to this sphere.
   */
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : dh.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  /**
   * Copies the values of the given sphere to this instance.
   *
   * @param {Sphere} sphere - The sphere to copy.
   * @return {Sphere} A reference to this sphere.
   */
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  /**
   * Returns `true` if the sphere is empty (the radius set to a negative number).
   *
   * Spheres with a radius of `0` contain only their center point and are not
   * considered to be empty.
   *
   * @return {boolean} Whether this sphere is empty or not.
   */
  isEmpty() {
    return this.radius < 0;
  }
  /**
   * Makes this sphere empty which means in encloses a zero space in 3D.
   *
   * @return {Sphere} A reference to this sphere.
   */
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  /**
   * Returns `true` if this sphere contains the given point inclusive of
   * the surface of the sphere.
   *
   * @param {Vector3} point - The point to check.
   * @return {boolean} Whether this sphere contains the given point or not.
   */
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  /**
   * Returns the closest distance from the boundary of the sphere to the
   * given point. If the sphere contains the point, the distance will
   * be negative.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The distance to the point.
   */
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  /**
   * Returns `true` if this sphere intersects with the given one.
   *
   * @param {Sphere} sphere - The sphere to test.
   * @return {boolean} Whether this sphere intersects with the given one or not.
   */
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  /**
   * Returns `true` if this sphere intersects with the given box.
   *
   * @param {Box3} box - The box to test.
   * @return {boolean} Whether this sphere intersects with the given box or not.
   */
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  /**
   * Returns `true` if this sphere intersects with the given plane.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether this sphere intersects with the given plane or not.
   */
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  /**
   * Clamps a point within the sphere. If the point is outside the sphere, it
   * will clamp it to the closest point on the edge of the sphere. Points
   * already inside the sphere will not be affected.
   *
   * @param {Vector3} point - The plane to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  /**
   * Returns a bounding box that encloses this sphere.
   *
   * @param {Box3} target - The target box that is used to store the method's result.
   * @return {Box3} The bounding box that encloses this sphere.
   */
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  /**
   * Transforms this sphere with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Sphere} A reference to this sphere.
   */
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  /**
   * Translates the sphere's center by the given offset.
   *
   * @param {Vector3} offset - The offset.
   * @return {Sphere} A reference to this sphere.
   */
  translate(t) {
    return this.center.add(t), this;
  }
  /**
   * Expands the boundaries of this sphere to include the given point.
   *
   * @param {Vector3} point - The point to include.
   * @return {Sphere} A reference to this sphere.
   */
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    Di.subVectors(t, this.center);
    const e = Di.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Di, s / n), this.radius += s;
    }
    return this;
  }
  /**
   * Expands this sphere to enclose both the original sphere and the given sphere.
   *
   * @param {Sphere} sphere - The sphere to include.
   * @return {Sphere} A reference to this sphere.
   */
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (sr.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Di.copy(t.center).add(sr)), this.expandByPoint(Di.copy(t.center).sub(sr))), this);
  }
  /**
   * Returns `true` if this sphere is equal with the given one.
   *
   * @param {Sphere} sphere - The sphere to test for equality.
   * @return {boolean} Whether this bounding sphere is equal with the given one.
   */
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  /**
   * Returns a new sphere with copied values from this instance.
   *
   * @return {Sphere} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      radius: this.radius,
      center: this.center.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @param {Object} json - The serialized json to set the sphere from.
   * @return {Box3} A reference to this bounding sphere.
   */
  fromJSON(t) {
    return this.radius = t.radius, this.center.fromArray(t.center), this;
  }
}
const cn = /* @__PURE__ */ new L(), rr = /* @__PURE__ */ new L(), ns = /* @__PURE__ */ new L(), xn = /* @__PURE__ */ new L(), or = /* @__PURE__ */ new L(), is = /* @__PURE__ */ new L(), ar = /* @__PURE__ */ new L();
class Xs {
  /**
   * Constructs a new ray.
   *
   * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
   * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
   */
  constructor(t = new L(), e = new L(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  /**
   * Sets the ray's components by copying the given values.
   *
   * @param {Vector3} origin - The origin.
   * @param {Vector3} direction - The direction.
   * @return {Ray} A reference to this ray.
   */
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  /**
   * Copies the values of the given ray to this instance.
   *
   * @param {Ray} ray - The ray to copy.
   * @return {Ray} A reference to this ray.
   */
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  /**
   * Returns a vector that is located at a given distance along this ray.
   *
   * @param {number} t - The distance along the ray to retrieve a position for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A position on the ray.
   */
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  /**
   * Adjusts the direction of the ray to point at the given vector in world space.
   *
   * @param {Vector3} v - The target position.
   * @return {Ray} A reference to this ray.
   */
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  /**
   * Shift the origin of this ray along its direction by the given distance.
   *
   * @param {number} t - The distance along the ray to interpolate.
   * @return {Ray} A reference to this ray.
   */
  recast(t) {
    return this.origin.copy(this.at(t, cn)), this;
  }
  /**
   * Returns the point along this ray that is closest to the given point.
   *
   * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on this ray.
   */
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  /**
   * Returns the distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The distance.
   */
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  /**
   * Returns the squared distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The squared distance.
   */
  distanceSqToPoint(t) {
    const e = cn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (cn.copy(this.origin).addScaledVector(this.direction, e), cn.distanceToSquared(t));
  }
  /**
   * Returns the squared distance between this ray and the given line segment.
   *
   * @param {Vector3} v0 - The start point of the line segment.
   * @param {Vector3} v1 - The end point of the line segment.
   * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
   * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
   * @return {number} The squared distance.
   */
  distanceSqToSegment(t, e, n, s) {
    rr.copy(t).add(e).multiplyScalar(0.5), ns.copy(e).sub(t).normalize(), xn.copy(this.origin).sub(rr);
    const r = t.distanceTo(e) * 0.5, o = -this.direction.dot(ns), a = xn.dot(this.direction), l = -xn.dot(ns), c = xn.lengthSq(), h = Math.abs(1 - o * o);
    let p, f, m, d;
    if (h > 0)
      if (p = o * l - a, f = o * a - l, d = r * h, p >= 0)
        if (f >= -d)
          if (f <= d) {
            const _ = 1 / h;
            p *= _, f *= _, m = p * (p + o * f + 2 * a) + f * (o * p + f + 2 * l) + c;
          } else
            f = r, p = Math.max(0, -(o * f + a)), m = -p * p + f * (f + 2 * l) + c;
        else
          f = -r, p = Math.max(0, -(o * f + a)), m = -p * p + f * (f + 2 * l) + c;
      else
        f <= -d ? (p = Math.max(0, -(-o * r + a)), f = p > 0 ? -r : Math.min(Math.max(-r, -l), r), m = -p * p + f * (f + 2 * l) + c) : f <= d ? (p = 0, f = Math.min(Math.max(-r, -l), r), m = f * (f + 2 * l) + c) : (p = Math.max(0, -(o * r + a)), f = p > 0 ? r : Math.min(Math.max(-r, -l), r), m = -p * p + f * (f + 2 * l) + c);
    else
      f = o > 0 ? -r : r, p = Math.max(0, -(o * f + a)), m = -p * p + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, p), s && s.copy(rr).addScaledVector(ns, f), m;
  }
  /**
   * Intersects this ray with the given sphere, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectSphere(t, e) {
    cn.subVectors(t.center, this.origin);
    const n = cn.dot(this.direction), s = cn.dot(cn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const o = Math.sqrt(r - s), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
  }
  /**
   * Returns `true` if this ray intersects with the given sphere.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @return {boolean} Whether this ray intersects with the given sphere or not.
   */
  intersectsSphere(t) {
    return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  /**
   * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
   * does not intersect with the plane.
   *
   * @param {Plane} plane - The plane to compute the distance to.
   * @return {?number} Whether this ray intersects with the given sphere or not.
   */
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  /**
   * Intersects this ray with the given plane, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Plane} plane - The plane to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  /**
   * Returns `true` if this ray intersects with the given plane.
   *
   * @param {Plane} plane - The plane to intersect.
   * @return {boolean} Whether this ray intersects with the given plane or not.
   */
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  /**
   * Intersects this ray with the given bounding box, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Box3} box - The box to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectBox(t, e) {
    let n, s, r, o, a, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, p = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (t.min.x - f.x) * c, s = (t.max.x - f.x) * c) : (n = (t.max.x - f.x) * c, s = (t.min.x - f.x) * c), h >= 0 ? (r = (t.min.y - f.y) * h, o = (t.max.y - f.y) * h) : (r = (t.max.y - f.y) * h, o = (t.min.y - f.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), p >= 0 ? (a = (t.min.z - f.z) * p, l = (t.max.z - f.z) * p) : (a = (t.max.z - f.z) * p, l = (t.min.z - f.z) * p), n > l || a > s) || ((a > n || n !== n) && (n = a), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  /**
   * Returns `true` if this ray intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this ray intersects with the given box or not.
   */
  intersectsBox(t) {
    return this.intersectBox(t, cn) !== null;
  }
  /**
   * Intersects this ray with the given triangle, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Vector3} a - The first vertex of the triangle.
   * @param {Vector3} b - The second vertex of the triangle.
   * @param {Vector3} c - The third vertex of the triangle.
   * @param {boolean} backfaceCulling - Whether to use backface culling or not.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectTriangle(t, e, n, s, r) {
    or.subVectors(e, t), is.subVectors(n, t), ar.crossVectors(or, is);
    let o = this.direction.dot(ar), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    xn.subVectors(this.origin, t);
    const l = a * this.direction.dot(is.crossVectors(xn, is));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(or.cross(xn));
    if (c < 0 || l + c > o)
      return null;
    const h = -a * xn.dot(ar);
    return h < 0 ? null : this.at(h / o, r);
  }
  /**
   * Transforms this ray with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix4 - The transformation matrix.
   * @return {Ray} A reference to this ray.
   */
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  /**
   * Returns `true` if this ray is equal with the given one.
   *
   * @param {Ray} ray - The ray to test for equality.
   * @return {boolean} Whether this ray is equal with the given one.
   */
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  /**
   * Returns a new ray with copied values from this instance.
   *
   * @return {Ray} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class re {
  /**
   * Constructs a new 4x4 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   */
  constructor(t, e, n, s, r, o, a, l, c, h, p, f, m, d, _, g) {
    re.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c, h, p, f, m, d, _, g);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   * @return {Matrix4} A reference to this matrix.
   */
  set(t, e, n, s, r, o, a, l, c, h, p, f, m, d, _, g) {
    const u = this.elements;
    return u[0] = t, u[4] = e, u[8] = n, u[12] = s, u[1] = r, u[5] = o, u[9] = a, u[13] = l, u[2] = c, u[6] = h, u[10] = p, u[14] = f, u[3] = m, u[7] = d, u[11] = _, u[15] = g, this;
  }
  /**
   * Sets this matrix to the 4x4 identity matrix.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix4} A clone of this instance.
   */
  clone() {
    return new re().fromArray(this.elements);
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix4} m - The matrix to copy.
   * @return {Matrix4} A reference to this matrix.
   */
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  /**
   * Copies the translation component of the given matrix
   * into this matrix's translation component.
   *
   * @param {Matrix4} m - The matrix to copy the translation component.
   * @return {Matrix4} A reference to this matrix.
   */
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  /**
   * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  /**
   * Sets the given basis vectors to this matrix.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the rotation component of the given matrix
   * into this matrix's rotation component.
   *
   * Note: This method does not support reflection matrices.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  extractRotation(t) {
    const e = this.elements, n = t.elements, s = 1 / ti.setFromMatrixColumn(t, 0).length(), r = 1 / ti.setFromMatrixColumn(t, 1).length(), o = 1 / ti.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  /**
   * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
   * the rotation specified by the given Euler angles. The rest of
   * the matrix is set to the identity. Depending on the {@link Euler#order},
   * there are six possible outcomes. See [this page]{@link https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix}
   * for a complete list.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), p = Math.sin(r);
    if (t.order === "XYZ") {
      const f = o * h, m = o * p, d = a * h, _ = a * p;
      e[0] = l * h, e[4] = -l * p, e[8] = c, e[1] = m + d * c, e[5] = f - _ * c, e[9] = -a * l, e[2] = _ - f * c, e[6] = d + m * c, e[10] = o * l;
    } else if (t.order === "YXZ") {
      const f = l * h, m = l * p, d = c * h, _ = c * p;
      e[0] = f + _ * a, e[4] = d * a - m, e[8] = o * c, e[1] = o * p, e[5] = o * h, e[9] = -a, e[2] = m * a - d, e[6] = _ + f * a, e[10] = o * l;
    } else if (t.order === "ZXY") {
      const f = l * h, m = l * p, d = c * h, _ = c * p;
      e[0] = f - _ * a, e[4] = -o * p, e[8] = d + m * a, e[1] = m + d * a, e[5] = o * h, e[9] = _ - f * a, e[2] = -o * c, e[6] = a, e[10] = o * l;
    } else if (t.order === "ZYX") {
      const f = o * h, m = o * p, d = a * h, _ = a * p;
      e[0] = l * h, e[4] = d * c - m, e[8] = f * c + _, e[1] = l * p, e[5] = _ * c + f, e[9] = m * c - d, e[2] = -c, e[6] = a * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      const f = o * l, m = o * c, d = a * l, _ = a * c;
      e[0] = l * h, e[4] = _ - f * p, e[8] = d * p + m, e[1] = p, e[5] = o * h, e[9] = -a * h, e[2] = -c * h, e[6] = m * p + d, e[10] = f - _ * p;
    } else if (t.order === "XZY") {
      const f = o * l, m = o * c, d = a * l, _ = a * c;
      e[0] = l * h, e[4] = -p, e[8] = c * h, e[1] = f * p + _, e[5] = o * h, e[9] = m * p - d, e[2] = d * p - m, e[6] = a * h, e[10] = _ * p + f;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  /**
   * Sets the rotation component of this matrix to the rotation specified by
   * the given Quaternion as outlined [here]{@link https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion}
   * The rest of the matrix is set to the identity.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromQuaternion(t) {
    return this.compose(fh, t, ph);
  }
  /**
   * Sets the rotation component of the transformation matrix, looking from `eye` towards
   * `target`, and oriented by the up-direction.
   *
   * @param {Vector3} eye - The eye vector.
   * @param {Vector3} target - The target vector.
   * @param {Vector3} up - The up vector.
   * @return {Matrix4} A reference to this matrix.
   */
  lookAt(t, e, n) {
    const s = this.elements;
    return Ne.subVectors(t, e), Ne.lengthSq() === 0 && (Ne.z = 1), Ne.normalize(), Mn.crossVectors(n, Ne), Mn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ne.x += 1e-4 : Ne.z += 1e-4, Ne.normalize(), Mn.crossVectors(n, Ne)), Mn.normalize(), ss.crossVectors(Ne, Mn), s[0] = Mn.x, s[4] = ss.x, s[8] = Ne.x, s[1] = Mn.y, s[5] = ss.y, s[9] = Ne.y, s[2] = Mn.z, s[6] = ss.z, s[10] = Ne.z, this;
  }
  /**
   * Post-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  /**
   * Pre-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  /**
   * Multiples the given 4x4 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix4} a - The first matrix.
   * @param {Matrix4} b - The second matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], p = n[5], f = n[9], m = n[13], d = n[2], _ = n[6], g = n[10], u = n[14], b = n[3], E = n[7], y = n[11], R = n[15], w = s[0], A = s[4], P = s[8], S = s[12], x = s[1], C = s[5], z = s[9], F = s[13], B = s[2], W = s[6], k = s[10], Y = s[14], O = s[3], tt = s[7], dt = s[11], Tt = s[15];
    return r[0] = o * w + a * x + l * B + c * O, r[4] = o * A + a * C + l * W + c * tt, r[8] = o * P + a * z + l * k + c * dt, r[12] = o * S + a * F + l * Y + c * Tt, r[1] = h * w + p * x + f * B + m * O, r[5] = h * A + p * C + f * W + m * tt, r[9] = h * P + p * z + f * k + m * dt, r[13] = h * S + p * F + f * Y + m * Tt, r[2] = d * w + _ * x + g * B + u * O, r[6] = d * A + _ * C + g * W + u * tt, r[10] = d * P + _ * z + g * k + u * dt, r[14] = d * S + _ * F + g * Y + u * Tt, r[3] = b * w + E * x + y * B + R * O, r[7] = b * A + E * C + y * W + R * tt, r[11] = b * P + E * z + y * k + R * dt, r[15] = b * S + E * F + y * Y + R * Tt, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * Based on the method outlined [here]{@link http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html}.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], l = t[9], c = t[13], h = t[2], p = t[6], f = t[10], m = t[14], d = t[3], _ = t[7], g = t[11], u = t[15];
    return d * (+r * l * p - s * c * p - r * a * f + n * c * f + s * a * m - n * l * m) + _ * (+e * l * m - e * c * f + r * o * f - s * o * m + s * c * h - r * l * h) + g * (+e * c * p - e * a * m - r * o * p + n * o * m + r * a * h - n * c * h) + u * (-s * a * h - e * l * p + e * a * f + s * o * p - n * o * f + n * l * h);
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  /**
   * Sets the position component for this matrix from the given vector,
   * without affecting the rest of the matrix.
   *
   * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
   * @param {number} y - The y component of the vector.
   * @param {number} z - The z component of the vector.
   * @return {Matrix4} A reference to this matrix.
   */
  setPosition(t, e, n) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], p = t[9], f = t[10], m = t[11], d = t[12], _ = t[13], g = t[14], u = t[15], b = p * g * c - _ * f * c + _ * l * m - a * g * m - p * l * u + a * f * u, E = d * f * c - h * g * c - d * l * m + o * g * m + h * l * u - o * f * u, y = h * _ * c - d * p * c + d * a * m - o * _ * m - h * a * u + o * p * u, R = d * p * l - h * _ * l - d * a * f + o * _ * f + h * a * g - o * p * g, w = e * b + n * E + s * y + r * R;
    if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const A = 1 / w;
    return t[0] = b * A, t[1] = (_ * f * r - p * g * r - _ * s * m + n * g * m + p * s * u - n * f * u) * A, t[2] = (a * g * r - _ * l * r + _ * s * c - n * g * c - a * s * u + n * l * u) * A, t[3] = (p * l * r - a * f * r - p * s * c + n * f * c + a * s * m - n * l * m) * A, t[4] = E * A, t[5] = (h * g * r - d * f * r + d * s * m - e * g * m - h * s * u + e * f * u) * A, t[6] = (d * l * r - o * g * r - d * s * c + e * g * c + o * s * u - e * l * u) * A, t[7] = (o * f * r - h * l * r + h * s * c - e * f * c - o * s * m + e * l * m) * A, t[8] = y * A, t[9] = (d * p * r - h * _ * r - d * n * m + e * _ * m + h * n * u - e * p * u) * A, t[10] = (o * _ * r - d * a * r + d * n * c - e * _ * c - o * n * u + e * a * u) * A, t[11] = (h * a * r - o * p * r - h * n * c + e * p * c + o * n * m - e * a * m) * A, t[12] = R * A, t[13] = (h * _ * s - d * p * s + d * n * f - e * _ * f - h * n * g + e * p * g) * A, t[14] = (d * a * s - o * _ * s - d * n * l + e * _ * l + o * n * g - e * a * g) * A, t[15] = (o * p * s - h * a * s + h * n * l - e * p * l - o * n * f + e * a * f) * A, this;
  }
  /**
   * Multiplies the columns of this matrix by the given vector.
   *
   * @param {Vector3} v - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  scale(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this;
  }
  /**
   * Gets the maximum scale value of the three axes.
   *
   * @return {number} The maximum scale.
   */
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  /**
   * Sets this matrix as a translation transform from the given vector.
   *
   * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @param {number} z - The amount to translate in the z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the X axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Y axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Z axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the given axis by
   * the given angle.
   *
   * This is a somewhat controversial but mathematically sound alternative to
   * rotating via Quaternions. See the discussion [here]{@link https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199}.
   *
   * @param {Vector3} axis - The normalized rotation axis.
   * @param {number} angle - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationAxis(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, o = t.x, a = t.y, l = t.z, c = r * o, h = r * a;
    return this.set(
      c * o + n,
      c * a - s * l,
      c * l + s * a,
      0,
      c * a + s * l,
      h * a + n,
      h * l - s * o,
      0,
      c * l - s * a,
      h * l + s * o,
      r * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a scale transformation.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @param {number} z - The amount to scale in the Z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a shear transformation.
   *
   * @param {number} xy - The amount to shear X by Y.
   * @param {number} xz - The amount to shear X by Z.
   * @param {number} yx - The amount to shear Y by X.
   * @param {number} yz - The amount to shear Y by Z.
   * @param {number} zx - The amount to shear Z by X.
   * @param {number} zy - The amount to shear Z by Y.
   * @return {Matrix4} A reference to this matrix.
   */
  makeShear(t, e, n, s, r, o) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      o,
      0,
      e,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix to the transformation composed of the given position,
   * rotation (Quaternion) and scale.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  compose(t, e, n) {
    const s = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, c = r + r, h = o + o, p = a + a, f = r * c, m = r * h, d = r * p, _ = o * h, g = o * p, u = a * p, b = l * c, E = l * h, y = l * p, R = n.x, w = n.y, A = n.z;
    return s[0] = (1 - (_ + u)) * R, s[1] = (m + y) * R, s[2] = (d - E) * R, s[3] = 0, s[4] = (m - y) * w, s[5] = (1 - (f + u)) * w, s[6] = (g + b) * w, s[7] = 0, s[8] = (d + E) * A, s[9] = (g - b) * A, s[10] = (1 - (f + _)) * A, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  /**
   * Decomposes this matrix into its position, rotation and scale components
   * and provides the result in the given objects.
   *
   * Note: Not all matrices are decomposable in this way. For example, if an
   * object has a non-uniformly scaled parent, then the object's world matrix
   * may not be decomposable, and this method may not be appropriate.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  decompose(t, e, n) {
    const s = this.elements;
    let r = ti.set(s[0], s[1], s[2]).length();
    const o = ti.set(s[4], s[5], s[6]).length(), a = ti.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], Ze.copy(this);
    const c = 1 / r, h = 1 / o, p = 1 / a;
    return Ze.elements[0] *= c, Ze.elements[1] *= c, Ze.elements[2] *= c, Ze.elements[4] *= h, Ze.elements[5] *= h, Ze.elements[6] *= h, Ze.elements[8] *= p, Ze.elements[9] *= p, Ze.elements[10] *= p, e.setFromRotationMatrix(Ze), n.x = r, n.y = o, n.z = a, this;
  }
  /**
  	 * Creates a perspective projection matrix. This is used internally by
  	 * {@link PerspectiveCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makePerspective(t, e, n, s, r, o, a = mn) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - s), p = (e + t) / (e - t), f = (n + s) / (n - s);
    let m, d;
    if (a === mn)
      m = -(o + r) / (o - r), d = -2 * o * r / (o - r);
    else if (a === zs)
      m = -o / (o - r), d = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = p, l[12] = 0, l[1] = 0, l[5] = h, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = m, l[14] = d, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  /**
  	 * Creates a orthographic projection matrix. This is used internally by
  	 * {@link OrthographicCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makeOrthographic(t, e, n, s, r, o, a = mn) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - s), p = 1 / (o - r), f = (e + t) * c, m = (n + s) * h;
    let d, _;
    if (a === mn)
      d = (o + r) * p, _ = -2 * p;
    else if (a === zs)
      d = r * p, _ = -1 * p;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -f, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -m, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -d, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix4} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix4} A reference to this matrix.
   */
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const ti = /* @__PURE__ */ new L(), Ze = /* @__PURE__ */ new re(), fh = /* @__PURE__ */ new L(0, 0, 0), ph = /* @__PURE__ */ new L(1, 1, 1), Mn = /* @__PURE__ */ new L(), ss = /* @__PURE__ */ new L(), Ne = /* @__PURE__ */ new L(), ha = /* @__PURE__ */ new re(), ua = /* @__PURE__ */ new Cn();
class rn {
  /**
   * Constructs a new euler instance.
   *
   * @param {number} [x=0] - The angle of the x axis in radians.
   * @param {number} [y=0] - The angle of the y axis in radians.
   * @param {number} [z=0] - The angle of the z axis in radians.
   * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
   */
  constructor(t = 0, e = 0, n = 0, s = rn.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s;
  }
  /**
   * The angle of the x axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  /**
   * The angle of the y axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  /**
   * The angle of the z axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  /**
   * A string representing the order that the rotations are applied.
   *
   * @type {string}
   * @default 'XYZ'
   */
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  /**
   * Sets the Euler components.
   *
   * @param {number} x - The angle of the x axis in radians.
   * @param {number} y - The angle of the y axis in radians.
   * @param {number} z - The angle of the z axis in radians.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  /**
   * Returns a new Euler instance with copied values from this instance.
   *
   * @return {Euler} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  /**
   * Copies the values of the given Euler instance to this instance.
   *
   * @param {Euler} euler - The Euler instance to copy.
   * @return {Euler} A reference to this Euler instance.
   */
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a pure rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements, r = s[0], o = s[4], a = s[8], l = s[1], c = s[5], h = s[9], p = s[2], f = s[6], m = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Xt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, m), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Xt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, m), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-p, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Xt(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-p, m), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Xt(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._x = Math.atan2(f, m), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Xt(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-p, r)) : (this._x = 0, this._y = Math.atan2(a, m));
        break;
      case "XZY":
        this._z = Math.asin(-Xt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, m), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a normalized quaternion.
   *
   * @param {Quaternion} q - A normalized Quaternion.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromQuaternion(t, e, n) {
    return ha.makeRotationFromQuaternion(t), this.setFromRotationMatrix(ha, e, n);
  }
  /**
   * Sets the angles of this Euler instance from the given vector.
   *
   * @param {Vector3} v - The vector.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  /**
   * Resets the euler angle with a new order by creating a quaternion from this
   * euler angle and then setting this euler angle with the quaternion and the
   * new order.
   *
   * Warning: This discards revolution information.
   *
   * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  reorder(t) {
    return ua.setFromEuler(this), this.setFromQuaternion(ua, t);
  }
  /**
   * Returns `true` if this Euler instance is equal with the given one.
   *
   * @param {Euler} euler - The Euler instance to test for equality.
   * @return {boolean} Whether this Euler instance is equal with the given one.
   */
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  /**
   * Sets this Euler instance's components to values from the given array. The first three
   * entries of the array are assign to the x,y and z components. An optional fourth entry
   * defines the Euler order.
   *
   * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
   * @return {Euler} A reference to this Euler instance.
   */
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this Euler instance to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number,number,number,string>} The Euler components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
rn.DEFAULT_ORDER = "XYZ";
class Ho {
  /**
   * Constructs a new layers instance, with membership
   * initially set to layer `0`.
   */
  constructor() {
    this.mask = 1;
  }
  /**
   * Sets membership to the given layer, and remove membership all other layers.
   *
   * @param {number} layer - The layer to set.
   */
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  /**
   * Adds membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  /**
   * Adds membership to all layers.
   */
  enableAll() {
    this.mask = -1;
  }
  /**
   * Toggles the membership of the given layer.
   *
   * @param {number} layer - The layer to toggle.
   */
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  /**
   * Removes membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  /**
   * Removes the membership from all layers.
   */
  disableAll() {
    this.mask = 0;
  }
  /**
   * Returns `true` if this and the given layers object have at least one
   * layer in common.
   *
   * @param {Layers} layers - The layers to test.
   * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
   */
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  /**
   * Returns `true` if the given layer is enabled.
   *
   * @param {number} layer - The layer to test.
   * @return {boolean } Whether the given layer is enabled or not.
   */
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let mh = 0;
const da = /* @__PURE__ */ new L(), ei = /* @__PURE__ */ new Cn(), ln = /* @__PURE__ */ new re(), rs = /* @__PURE__ */ new L(), Li = /* @__PURE__ */ new L(), gh = /* @__PURE__ */ new L(), _h = /* @__PURE__ */ new Cn(), fa = /* @__PURE__ */ new L(1, 0, 0), pa = /* @__PURE__ */ new L(0, 1, 0), ma = /* @__PURE__ */ new L(0, 0, 1), ga = { type: "added" }, vh = { type: "removed" }, ni = { type: "childadded", child: null }, cr = { type: "childremoved", child: null };
class ye extends qn {
  /**
   * Constructs a new 3D object.
   */
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: mh++ }), this.uuid = ji(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = ye.DEFAULT_UP.clone();
    const t = new L(), e = new rn(), n = new Cn(), s = new L(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(o), Object.defineProperties(this, {
      /**
       * Represents the object's local position.
       *
       * @name Object3D#position
       * @type {Vector3}
       * @default (0,0,0)
       */
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      /**
       * Represents the object's local rotation as Euler angles, in radians.
       *
       * @name Object3D#rotation
       * @type {Euler}
       * @default (0,0,0)
       */
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      /**
       * Represents the object's local rotation as Quaternions.
       *
       * @name Object3D#quaternion
       * @type {Quaternion}
       */
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      /**
       * Represents the object's local scale.
       *
       * @name Object3D#scale
       * @type {Vector3}
       * @default (1,1,1)
       */
      scale: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      /**
       * Represents the object's model-view matrix.
       *
       * @name Object3D#modelViewMatrix
       * @type {Matrix4}
       */
      modelViewMatrix: {
        value: new re()
      },
      /**
       * Represents the object's normal matrix.
       *
       * @name Object3D#normalMatrix
       * @type {Matrix3}
       */
      normalMatrix: {
        value: new Gt()
      }
    }), this.matrix = new re(), this.matrixWorld = new re(), this.matrixAutoUpdate = ye.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ho(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeShadow() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onAfterShadow() {
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onAfterRender() {
  }
  /**
   * Applies the given transformation matrix to the object and updates the object's position,
   * rotation and scale.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   */
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  /**
   * Applies a rotation represented by given the quaternion to the 3D object.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Object3D} A reference to this instance.
   */
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  /**
   * Sets the given rotation represented as an axis/angle couple to the 3D object.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   */
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  /**
   * Sets the given rotation represented as Euler angles to the 3D object.
   *
   * @param {Euler} euler - The Euler angles.
   */
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  /**
   * Sets the given rotation represented as rotation matrix to the 3D object.
   *
   * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
   * a pure rotation matrix (i.e, unscaled).
   */
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  /**
   * Sets the given rotation represented as a Quaternion to the 3D object.
   *
   * @param {Quaternion} q - The Quaternion
   */
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  /**
   * Rotates the 3D object along an axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnAxis(t, e) {
    return ei.setFromAxisAngle(t, e), this.quaternion.multiply(ei), this;
  }
  /**
   * Rotates the 3D object along an axis in world space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnWorldAxis(t, e) {
    return ei.setFromAxisAngle(t, e), this.quaternion.premultiply(ei), this;
  }
  /**
   * Rotates the 3D object around its X axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateX(t) {
    return this.rotateOnAxis(fa, t);
  }
  /**
   * Rotates the 3D object around its Y axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateY(t) {
    return this.rotateOnAxis(pa, t);
  }
  /**
   * Rotates the 3D object around its Z axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateZ(t) {
    return this.rotateOnAxis(ma, t);
  }
  /**
   * Translate the 3D object by a distance along the given axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateOnAxis(t, e) {
    return da.copy(t).applyQuaternion(this.quaternion), this.position.add(da.multiplyScalar(e)), this;
  }
  /**
   * Translate the 3D object by a distance along its X-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateX(t) {
    return this.translateOnAxis(fa, t);
  }
  /**
   * Translate the 3D object by a distance along its Y-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateY(t) {
    return this.translateOnAxis(pa, t);
  }
  /**
   * Translate the 3D object by a distance along its Z-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateZ(t) {
    return this.translateOnAxis(ma, t);
  }
  /**
   * Converts the given vector from this 3D object's local space to world space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  /**
   * Converts the given vector from this 3D object's word space to local space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(ln.copy(this.matrixWorld).invert());
  }
  /**
   * Rotates the object to face a point in world space.
   *
   * This method does not support objects having non-uniformly-scaled parent(s).
   *
   * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
   * @param {number} [y] - The y coordinate in world space.
   * @param {number} [z] - The z coordinate in world space.
   */
  lookAt(t, e, n) {
    t.isVector3 ? rs.copy(t) : rs.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), Li.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? ln.lookAt(Li, rs, this.up) : ln.lookAt(rs, Li, this.up), this.quaternion.setFromRotationMatrix(ln), s && (ln.extractRotation(s.matrixWorld), ei.setFromRotationMatrix(ln), this.quaternion.premultiply(ei.invert()));
  }
  /**
   * Adds the given 3D object as a child to this 3D object. An arbitrary number of
   * objects may be added. Any current parent on an object passed in here will be
   * removed, since an object can have at most one parent.
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to add.
   * @return {Object3D} A reference to this instance.
   */
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(ga), ni.child = t, this.dispatchEvent(ni), ni.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  /**
   * Removes the given 3D object as child from this 3D object.
   * An arbitrary number of objects may be removed.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @param {Object3D} object - The 3D object to remove.
   * @return {Object3D} A reference to this instance.
   */
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(vh), cr.child = t, this.dispatchEvent(cr), cr.child = null), this;
  }
  /**
   * Removes this 3D object from its current parent.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  /**
   * Removes all child objects.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  clear() {
    return this.remove(...this.children);
  }
  /**
   * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
   * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to attach.
   * @return {Object3D} A reference to this instance.
   */
  attach(t) {
    return this.updateWorldMatrix(!0, !1), ln.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), ln.multiply(t.parent.matrixWorld)), t.applyMatrix4(ln), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(ga), ni.child = t, this.dispatchEvent(ni), ni.child = null, this;
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching ID.
   *
   * @param {number} id - The id.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching name.
   *
   * @param {string} name - The name.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns all 3D objects with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @param {Array<Object3D>} result - The method stores the result in this array.
   * @return {Array<Object3D>} The found 3D objects.
   */
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, o = s.length; r < o; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  /**
   * Returns a vector representing the position of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's position in world space.
   */
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  /**
   * Returns a Quaternion representing the position of the 3D object in world space.
   *
   * @param {Quaternion} target - The target Quaternion the result is stored to.
   * @return {Quaternion} The 3D object's rotation in world space.
   */
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Li, t, gh), t;
  }
  /**
   * Returns a vector representing the scale of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's scale in world space.
   */
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Li, _h, t), t;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  /**
   * Abstract method to get intersections between a casted ray and this
   * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use raycasting.
   *
   * @abstract
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - An array holding the result of the method.
   */
  raycast() {
  }
  /**
   * Executes the callback on this 3D object and all descendants.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverse(t);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
   * Descendants of invisible 3D objects are not traversed.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverseVisible(t);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  /**
   * Updates the transformation matrix in local space by computing it from the current
   * position, rotation and scale values.
   */
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  /**
   * Updates the transformation matrix in world space of this 3D objects and its descendants.
   *
   * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
   * local space. The computation of the local and world matrix can be controlled with the
   * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
   * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
   *
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldAutoUpdate} is set to `false`.
   */
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].updateMatrixWorld(t);
  }
  /**
   * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
   * update of ancestor and descendant nodes.
   *
   * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
   * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
   */
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const s = this.children;
      for (let r = 0, o = s.length; r < o; r++)
        s[r].updateWorldMatrix(!1, !0);
    }
  }
  /**
   * Serializes the 3D object into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized 3D object.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((a) => ({
      ...a,
      boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
      boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
    })), s.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t), s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let c = 0, h = l.length; c < h; c++) {
            const p = l[c];
            r(t.shapes, p);
          }
        else
          r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(r(t.materials, this.material[l]));
        s.material = a;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        s.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const a = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), p = o(t.shapes), f = o(t.skeletons), m = o(t.animations), d = o(t.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), p.length > 0 && (n.shapes = p), f.length > 0 && (n.skeletons = f), m.length > 0 && (n.animations = m), d.length > 0 && (n.nodes = d);
    }
    return n.object = s, n;
    function o(a) {
      const l = [];
      for (const c in a) {
        const h = a[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  /**
   * Returns a new 3D object with copied values from this instance.
   *
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
   * @return {Object3D} A clone of this instance.
   */
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  /**
   * Copies the values of the given 3D object to this instance.
   *
   * @param {Object3D} source - The 3D object to copy.
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
   * @return {Object3D} A reference to this instance.
   */
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
ye.DEFAULT_UP = /* @__PURE__ */ new L(0, 1, 0);
ye.DEFAULT_MATRIX_AUTO_UPDATE = !0;
ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const je = /* @__PURE__ */ new L(), hn = /* @__PURE__ */ new L(), lr = /* @__PURE__ */ new L(), un = /* @__PURE__ */ new L(), ii = /* @__PURE__ */ new L(), si = /* @__PURE__ */ new L(), _a = /* @__PURE__ */ new L(), hr = /* @__PURE__ */ new L(), ur = /* @__PURE__ */ new L(), dr = /* @__PURE__ */ new L(), fr = /* @__PURE__ */ new ce(), pr = /* @__PURE__ */ new ce(), mr = /* @__PURE__ */ new ce();
class Ve {
  /**
   * Constructs a new triangle.
   *
   * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
   * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
   * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
   */
  constructor(t = new L(), e = new L(), n = new L()) {
    this.a = t, this.b = e, this.c = n;
  }
  /**
   * Computes the normal vector of a triangle.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), je.subVectors(t, e), s.cross(je);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  static getBarycoord(t, e, n, s, r) {
    je.subVectors(s, e), hn.subVectors(n, e), lr.subVectors(t, e);
    const o = je.dot(je), a = je.dot(hn), l = je.dot(lr), c = hn.dot(hn), h = hn.dot(lr), p = o * c - a * a;
    if (p === 0)
      return r.set(0, 0, 0), null;
    const f = 1 / p, m = (c * l - a * h) * f, d = (o * h - a * l) * f;
    return r.set(1 - m - d, d, m);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, un) === null ? !1 : un.x >= 0 && un.y >= 0 && un.x + un.y <= 1;
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} p1 - The first corner of the triangle.
   * @param {Vector3} p2 - The second corner of the triangle.
   * @param {Vector3} p3 - The third corner of the triangle.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  static getInterpolation(t, e, n, s, r, o, a, l) {
    return this.getBarycoord(t, e, n, s, un) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, un.x), l.addScaledVector(o, un.y), l.addScaledVector(a, un.z), l);
  }
  /**
   * Computes the value barycentrically interpolated for the given attribute and indices.
   *
   * @param {BufferAttribute} attr - The attribute to interpolate.
   * @param {number} i1 - Index of first vertex.
   * @param {number} i2 - Index of second vertex.
   * @param {number} i3 - Index of third vertex.
   * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The interpolated attribute value.
   */
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return fr.setScalar(0), pr.setScalar(0), mr.setScalar(0), fr.fromBufferAttribute(t, e), pr.fromBufferAttribute(t, n), mr.fromBufferAttribute(t, s), o.setScalar(0), o.addScaledVector(fr, r.x), o.addScaledVector(pr, r.y), o.addScaledVector(mr, r.z), o;
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  static isFrontFacing(t, e, n, s) {
    return je.subVectors(n, e), hn.subVectors(t, e), je.cross(hn).dot(s) < 0;
  }
  /**
   * Sets the triangle's vertices by copying the given values.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  /**
   * Sets the triangle's vertices by copying the given array values.
   *
   * @param {Array<Vector3>} points - An array with 3D points.
   * @param {number} i0 - The array index representing the first corner of the triangle.
   * @param {number} i1 - The array index representing the second corner of the triangle.
   * @param {number} i2 - The array index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  /**
   * Sets the triangle's vertices by copying the given attribute values.
   *
   * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
   * @param {number} i0 - The attribute index representing the first corner of the triangle.
   * @param {number} i1 - The attribute index representing the second corner of the triangle.
   * @param {number} i2 - The attribute index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  /**
   * Returns a new triangle with copied values from this instance.
   *
   * @return {Triangle} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given triangle to this instance.
   *
   * @param {Triangle} triangle - The triangle to copy.
   * @return {Triangle} A reference to this triangle.
   */
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  /**
   * Computes the area of the triangle.
   *
   * @return {number} The triangle's area.
   */
  getArea() {
    return je.subVectors(this.c, this.b), hn.subVectors(this.a, this.b), je.cross(hn).length() * 0.5;
  }
  /**
   * Computes the midpoint of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's midpoint.
   */
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  /**
   * Computes the normal of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  getNormal(t) {
    return Ve.getNormal(this.a, this.b, this.c, t);
  }
  /**
   * Computes a plane the triangle lies within.
   *
   * @param {Plane} target - The target vector that is used to store the method's result.
   * @return {Plane} The plane the triangle lies within.
   */
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  getBarycoord(t, e) {
    return Ve.getBarycoord(t, this.a, this.b, this.c, e);
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  getInterpolation(t, e, n, s, r) {
    return Ve.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  containsPoint(t) {
    return Ve.containsPoint(t, this.a, this.b, this.c);
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  isFrontFacing(t) {
    return Ve.isFrontFacing(this.a, this.b, this.c, t);
  }
  /**
   * Returns `true` if this triangle intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this triangle intersects with the given box or not.
   */
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  /**
   * Returns the closest point on the triangle to the given point.
   *
   * @param {Vector3} p - The point to compute the closest point for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on the triangle.
   */
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let o, a;
    ii.subVectors(s, n), si.subVectors(r, n), hr.subVectors(t, n);
    const l = ii.dot(hr), c = si.dot(hr);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    ur.subVectors(t, s);
    const h = ii.dot(ur), p = si.dot(ur);
    if (h >= 0 && p <= h)
      return e.copy(s);
    const f = l * p - h * c;
    if (f <= 0 && l >= 0 && h <= 0)
      return o = l / (l - h), e.copy(n).addScaledVector(ii, o);
    dr.subVectors(t, r);
    const m = ii.dot(dr), d = si.dot(dr);
    if (d >= 0 && m <= d)
      return e.copy(r);
    const _ = m * c - l * d;
    if (_ <= 0 && c >= 0 && d <= 0)
      return a = c / (c - d), e.copy(n).addScaledVector(si, a);
    const g = h * d - m * p;
    if (g <= 0 && p - h >= 0 && m - d >= 0)
      return _a.subVectors(r, s), a = (p - h) / (p - h + (m - d)), e.copy(s).addScaledVector(_a, a);
    const u = 1 / (g + _ + f);
    return o = _ * u, a = f * u, e.copy(n).addScaledVector(ii, o).addScaledVector(si, a);
  }
  /**
   * Returns `true` if this triangle is equal with the given one.
   *
   * @param {Triangle} triangle - The triangle to test for equality.
   * @return {boolean} Whether this triangle is equal with the given one.
   */
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const kc = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Sn = { h: 0, s: 0, l: 0 }, os = { h: 0, s: 0, l: 0 };
function gr(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class Lt {
  /**
   * Constructs a new color.
   *
   * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
   * and that method is used throughout the rest of the documentation.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   */
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  /**
   * Sets the colors's components from the given values.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   * @return {Color} A reference to this color.
   */
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  /**
   * Sets the colors's components to the given scalar value.
   *
   * @param {number} scalar - The scalar value.
   * @return {Color} A reference to this color.
   */
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  /**
   * Sets this color from a hexadecimal value.
   *
   * @param {number} hex - The hexadecimal value.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHex(t, e = Ge) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, te.colorSpaceToWorking(this, e), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} r - Red channel value between `0.0` and `1.0`.
   * @param {number} g - Green channel value between `0.0` and `1.0`.
   * @param {number} b - Blue channel value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setRGB(t, e, n, s = te.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, te.colorSpaceToWorking(this, s), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHSL(t, e, n, s = te.workingColorSpace) {
    if (t = th(t, 1), e = Xt(e, 0, 1), n = Xt(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = gr(o, r, t + 1 / 3), this.g = gr(o, r, t), this.b = gr(o, r, t - 1 / 3);
    }
    return te.colorSpaceToWorking(this, s), this;
  }
  /**
   * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
   * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
   * any [X11 color name]{@link https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart} -
   * all 140 color names are supported).
   *
   * @param {string} style - Color as a CSS-style string.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setStyle(t, e = Ge) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const o = s[1], a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], o = r.length;
      if (o === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (o === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  /**
   * Sets this color from a color name. Faster than {@link Color#setStyle} if
   * you don't need the other CSS-style formats.
   *
   * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
   * ```js
   * Color.NAMES.aliceblue // returns 0xF0F8FF
   * ```
   *
   * @param {string} style - The color name.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setColorName(t, e = Ge) {
    const n = kc[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  /**
   * Returns a new color with copied values from this instance.
   *
   * @return {Color} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  /**
   * Copies the values of the given color to this instance.
   *
   * @param {Color} color - The color to copy.
   * @return {Color} A reference to this color.
   */
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copySRGBToLinear(t) {
    return this.r = gn(t.r), this.g = gn(t.g), this.b = gn(t.b), this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copyLinearToSRGB(t) {
    return this.r = vi(t.r), this.g = vi(t.g), this.b = vi(t.b), this;
  }
  /**
   * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  /**
   * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  /**
   * Returns the hexadecimal value of this color.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {number} The hexadecimal value.
   */
  getHex(t = Ge) {
    return te.workingToColorSpace(be.copy(this), t), Math.round(Xt(be.r * 255, 0, 255)) * 65536 + Math.round(Xt(be.g * 255, 0, 255)) * 256 + Math.round(Xt(be.b * 255, 0, 255));
  }
  /**
   * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The hexadecimal value as a string.
   */
  getHexString(t = Ge) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  /**
   * Converts the colors RGB values into the HSL format and stores them into the
   * given target object.
   *
   * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {{h:number,s:number,l:number}} The HSL representation of this color.
   */
  getHSL(t, e = te.workingColorSpace) {
    te.workingToColorSpace(be.copy(this), e);
    const n = be.r, s = be.g, r = be.b, o = Math.max(n, s, r), a = Math.min(n, s, r);
    let l, c;
    const h = (a + o) / 2;
    if (a === o)
      l = 0, c = 0;
    else {
      const p = o - a;
      switch (c = h <= 0.5 ? p / (o + a) : p / (2 - o - a), o) {
        case n:
          l = (s - r) / p + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / p + 2;
          break;
        case r:
          l = (n - s) / p + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  /**
   * Returns the RGB values of this color and stores them into the given target object.
   *
   * @param {Color} target - The target color that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} The RGB representation of this color.
   */
  getRGB(t, e = te.workingColorSpace) {
    return te.workingToColorSpace(be.copy(this), e), t.r = be.r, t.g = be.g, t.b = be.b, t;
  }
  /**
   * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The CSS representation of this color.
   */
  getStyle(t = Ge) {
    te.workingToColorSpace(be.copy(this), t);
    const e = be.r, n = be.g, s = be.b;
    return t !== Ge ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  /**
   * Adds the given HSL values to this color's values.
   * Internally, this converts the color's RGB values to HSL, adds HSL
   * and then converts the color back to RGB.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @return {Color} A reference to this color.
   */
  offsetHSL(t, e, n) {
    return this.getHSL(Sn), this.setHSL(Sn.h + t, Sn.s + e, Sn.l + n);
  }
  /**
   * Adds the RGB values of the given color to the RGB values of this color.
   *
   * @param {Color} color - The color to add.
   * @return {Color} A reference to this color.
   */
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  /**
   * Adds the RGB values of the given colors and stores the result in this instance.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @return {Color} A reference to this color.
   */
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  /**
   * Adds the given scalar value to the RGB values of this color.
   *
   * @param {number} s - The scalar to add.
   * @return {Color} A reference to this color.
   */
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  /**
   * Subtracts the RGB values of the given color from the RGB values of this color.
   *
   * @param {Color} color - The color to subtract.
   * @return {Color} A reference to this color.
   */
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  /**
   * Multiplies the RGB values of the given color with the RGB values of this color.
   *
   * @param {Color} color - The color to multiply.
   * @return {Color} A reference to this color.
   */
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  /**
   * Multiplies the given scalar value with the RGB values of this color.
   *
   * @param {number} s - The scalar to multiply.
   * @return {Color} A reference to this color.
   */
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  /**
   * Linearly interpolates this color's RGB values toward the RGB values of the
   * given color. The alpha argument can be thought of as the ratio between
   * the two colors, where `0.0` is this color and `1.0` is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  /**
   * Linearly interpolates between the given colors and stores the result in this instance.
   * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
   * is the first and `1.0` is the second color.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  /**
   * Linearly interpolates this color's HSL values toward the HSL values of the
   * given color. It differs from {@link Color#lerp} by not interpolating straight
   * from one color to the other, but instead going through all the hues in between
   * those two colors. The alpha argument can be thought of as the ratio between
   * the two colors, where 0.0 is this color and 1.0 is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpHSL(t, e) {
    this.getHSL(Sn), t.getHSL(os);
    const n = Js(Sn.h, os.h, e), s = Js(Sn.s, os.s, e), r = Js(Sn.l, os.l, e);
    return this.setHSL(n, s, r), this;
  }
  /**
   * Sets the color's RGB components from the given 3D vector.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Color} A reference to this color.
   */
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  /**
   * Transforms this color with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix.
   * @return {Color} A reference to this color.
   */
  applyMatrix3(t) {
    const e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
  }
  /**
   * Returns `true` if this color is equal with the given one.
   *
   * @param {Color} c - The color to test for equality.
   * @return {boolean} Whether this bounding color is equal with the given one.
   */
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  /**
   * Sets this color's RGB components from the given array.
   *
   * @param {Array<number>} array - An array holding the RGB values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Color} A reference to this color.
   */
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  /**
   * Writes the RGB components of this color to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the color components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The color components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  /**
   * Sets the components of this color from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding color data.
   * @param {number} index - The index into the attribute.
   * @return {Color} A reference to this color.
   */
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the color
   * as a hexadecimal value.
   *
   * @return {number} The hexadecimal value.
   */
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const be = /* @__PURE__ */ new Lt();
Lt.NAMES = kc;
let xh = 0;
class wi extends qn {
  /**
   * Constructs a new material.
   */
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: xh++ }), this.uuid = ji(), this.name = "", this.type = "Material", this.blending = gi, this.side = Rn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Br, this.blendDst = kr, this.blendEquation = zn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Lt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Mi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = ia, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = jn, this.stencilZFail = jn, this.stencilZPass = jn, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  /**
   * Sets the alpha value to be used when running an alpha test. The material
   * will not be rendered if the opacity is lower than this value.
   *
   * @type {number}
   * @readonly
   * @default 0
   */
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  /**
   * An optional callback that is executed immediately before the material is used to render a 3D object.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Object3D} object - The 3D object.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * An optional callback that is executed immediately before the shader
   * program is compiled. This function is called with the shader source code
   * as a parameter. Useful for the modification of built-in materials.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}. The
   * recommended approach when customizing materials is to use `WebGPURenderer` with the new
   * Node Material system and [TSL]{@link https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language}.
   *
   * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
   * @param {WebGLRenderer} renderer - A reference to the renderer.
   */
  onBeforeCompile() {
  }
  /**
   * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
   * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
   * shader or recompile the shader for this material as needed.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @return {string} The custom program cache key.
   */
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  /**
   * This method can be used to set default values from parameter objects.
   * It is a generic implementation so it can be used with different types
   * of materials.
   *
   * @param {Object} [values] - The material values to set.
   */
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const s = this[e];
        if (s === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
      }
  }
  /**
   * Serializes the material into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized material.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== gi && (n.blending = this.blending), this.side !== Rn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== Br && (n.blendSrc = this.blendSrc), this.blendDst !== kr && (n.blendDst = this.blendDst), this.blendEquation !== zn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== Mi && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== ia && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== jn && (n.stencilFail = this.stencilFail), this.stencilZFail !== jn && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== jn && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      const o = [];
      for (const a in r) {
        const l = r[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (e) {
      const r = s(t.textures), o = s(t.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  /**
   * Returns a new material with copied values from this instance.
   *
   * @return {Material} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given material to this instance.
   *
   * @param {Material} source - The material to copy.
   * @return {Material} A reference to this instance.
   */
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
        n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Material#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Setting this property to `true` indicates the engine the material
   * needs to be recompiled.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
}
class qs extends wi {
  /**
   * Constructs a new mesh basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new rn(), this.combine = wc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const pe = /* @__PURE__ */ new L(), as = /* @__PURE__ */ new kt();
let Mh = 0;
class $e {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Mh++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = sa, this.updateRanges = [], this.gpuType = nn, this.version = 0;
  }
  /**
   * A callback function that is executed after the renderer has transferred the attribute
   * array data to the GPU.
   */
  onUploadCallback() {
  }
  /**
   * Flag to indicate that this attribute has changed and should be re-sent to
   * the GPU. Set this to `true` when you modify the value of the array.
   *
   * @type {number}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  /**
   * Sets the usage of this buffer attribute.
   *
   * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
   * @return {BufferAttribute} A reference to this buffer attribute.
   */
  setUsage(t) {
    return this.usage = t, this;
  }
  /**
   * Adds a range of data in the data array to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Copies the values of the given buffer attribute to this instance.
   *
   * @param {BufferAttribute} source - The buffer attribute to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  /**
   * Copies a vector from the given buffer attribute to this one. The start
   * and destination position in the attribute buffers are represented by the
   * given indices.
   *
   * @param {number} index1 - The destination index into this buffer attribute.
   * @param {BufferAttribute} attribute - The buffer attribute to copy from.
   * @param {number} index2 - The source index into the given buffer attribute.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  /**
   * Copies the given array data into this buffer attribute.
   *
   * @param {(TypedArray|Array)} array - The array to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyArray(t) {
    return this.array.set(t), this;
  }
  /**
   * Applies the given 3x3 matrix to the given attribute. Works with
   * item size `2` and `3`.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        as.fromBufferAttribute(this, e), as.applyMatrix3(t), this.setXY(e, as.x, as.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        pe.fromBufferAttribute(this, e), pe.applyMatrix3(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      pe.fromBufferAttribute(this, e), pe.applyMatrix4(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  /**
   * Applies the given 3x3 normal matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix3} m - The normal matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      pe.fromBufferAttribute(this, e), pe.applyNormalMatrix(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3` and with direction vectors.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      pe.fromBufferAttribute(this, e), pe.transformDirection(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  /**
   * Sets the given array data in the buffer attribute.
   *
   * @param {(TypedArray|Array)} value - The array data to set.
   * @param {number} [offset=0] - The offset in this buffer attribute's array.
   * @return {BufferAttribute} A reference to this instance.
   */
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  /**
   * Returns the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @return {number} The returned value.
   */
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Ci(n, this.array)), n;
  }
  /**
   * Sets the given value to the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @param {number} value - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setComponent(t, e, n) {
    return this.normalized && (n = De(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  /**
   * Returns the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The x component.
   */
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Ci(e, this.array)), e;
  }
  /**
   * Sets the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setX(t, e) {
    return this.normalized && (e = De(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  /**
   * Returns the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The y component.
   */
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Ci(e, this.array)), e;
  }
  /**
   * Sets the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} y - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setY(t, e) {
    return this.normalized && (e = De(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  /**
   * Returns the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The z component.
   */
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Ci(e, this.array)), e;
  }
  /**
   * Sets the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} z - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setZ(t, e) {
    return this.normalized && (e = De(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  /**
   * Returns the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The w component.
   */
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Ci(e, this.array)), e;
  }
  /**
   * Sets the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} w - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setW(t, e) {
    return this.normalized && (e = De(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  /**
   * Sets the x and y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = De(e, this.array), n = De(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  /**
   * Sets the x, y and z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = De(e, this.array), n = De(n, this.array), s = De(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  /**
   * Sets the x, y, z and w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @param {number} w - The value for the w component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = De(e, this.array), n = De(n, this.array), s = De(s, this.array), r = De(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  /**
   * Sets the given callback function that is executed after the Renderer has transferred
   * the attribute array data to the GPU. Can be used to perform clean-up operations after
   * the upload when attribute data are not needed anymore on the CPU side.
   *
   * @param {Function} callback - The `onUpload()` callback.
   * @return {BufferAttribute} A reference to this instance.
   */
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  /**
   * Returns a new buffer attribute with copied values from this instance.
   *
   * @return {BufferAttribute} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  /**
   * Serializes the buffer attribute into JSON.
   *
   * @return {Object} A JSON object representing the serialized buffer attribute.
   */
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== sa && (t.usage = this.usage), t;
  }
}
class zc extends $e {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Hc extends $e {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class we extends $e {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Sh = 0;
const He = /* @__PURE__ */ new re(), _r = /* @__PURE__ */ new ye(), ri = /* @__PURE__ */ new L(), Fe = /* @__PURE__ */ new Yn(), Ii = /* @__PURE__ */ new Yn(), xe = /* @__PURE__ */ new L();
class Qe extends qn {
  /**
   * Constructs a new geometry.
   */
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Sh++ }), this.uuid = ji(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  /**
   * Returns the index of this geometry.
   *
   * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
   */
  getIndex() {
    return this.index;
  }
  /**
   * Sets the given index to this geometry.
   *
   * @param {Array<number>|BufferAttribute} index - The index to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Oc(t) ? Hc : zc)(t, 1) : this.index = t, this;
  }
  /**
   * Sets the given indirect attribute to this geometry.
   *
   * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndirect(t) {
    return this.indirect = t, this;
  }
  /**
   * Returns the indirect attribute of this geometry.
   *
   * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
   */
  getIndirect() {
    return this.indirect;
  }
  /**
   * Returns the buffer attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
   * Returns `undefined` if not attribute has been found.
   */
  getAttribute(t) {
    return this.attributes[t];
  }
  /**
   * Sets the given attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  /**
   * Deletes the attribute for the given name.
   *
   * @param {string} name - The attribute name to delete.
   * @return {BufferGeometry} A reference to this instance.
   */
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  /**
   * Returns `true` if this geometry has an attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {boolean} Whether this geometry has an attribute for the given name or not.
   */
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  /**
   * Adds a group to this geometry.
   *
   * @param {number} start - The first element in this draw call. That is the first
   * vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - Specifies how many vertices (or indices) are part of this group.
   * @param {number} [materialIndex=0] - The material array index to use.
   */
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  /**
   * Clears all groups.
   */
  clearGroups() {
    this.groups = [];
  }
  /**
   * Sets the draw range for this geometry.
   *
   * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
   * For indexed BufferGeometry, `count` is the number of indices to render.
   */
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  /**
   * Applies the given 4x4 transformation matrix to the geometry.
   *
   * @param {Matrix4} matrix - The matrix to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new Gt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  /**
   * Applies the rotation represented by the Quaternion to the geometry.
   *
   * @param {Quaternion} q - The Quaternion to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyQuaternion(t) {
    return He.makeRotationFromQuaternion(t), this.applyMatrix4(He), this;
  }
  /**
   * Rotates the geometry about the X axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateX(t) {
    return He.makeRotationX(t), this.applyMatrix4(He), this;
  }
  /**
   * Rotates the geometry about the Y axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateY(t) {
    return He.makeRotationY(t), this.applyMatrix4(He), this;
  }
  /**
   * Rotates the geometry about the Z axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateZ(t) {
    return He.makeRotationZ(t), this.applyMatrix4(He), this;
  }
  /**
   * Translates the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#position} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x offset.
   * @param {number} y - The y offset.
   * @param {number} z - The z offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  translate(t, e, n) {
    return He.makeTranslation(t, e, n), this.applyMatrix4(He), this;
  }
  /**
   * Scales the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#scale} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x scale.
   * @param {number} y - The y scale.
   * @param {number} z - The z scale.
   * @return {BufferGeometry} A reference to this instance.
   */
  scale(t, e, n) {
    return He.makeScale(t, e, n), this.applyMatrix4(He), this;
  }
  /**
   * Rotates the geometry to face a point in 3D space. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
   * real-time mesh rotation.
   *
   * @param {Vector3} vector - The target point.
   * @return {BufferGeometry} A reference to this instance.
   */
  lookAt(t) {
    return _r.lookAt(t), _r.updateMatrix(), this.applyMatrix4(_r.matrix), this;
  }
  /**
   * Center the geometry based on its bounding box.
   *
   * @return {BufferGeometry} A reference to this instance.
   */
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ri).negate(), this.translate(ri.x, ri.y, ri.z), this;
  }
  /**
   * Defines a geometry by creating a `position` attribute based on the given array of points. The array
   * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
   * set to `0`.
   *
   * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
   * data from the array. The length of the array must match the vertex count.
   *
   * @param {Array<Vector2>|Array<Vector3>} points - The points.
   * @return {BufferGeometry} A reference to this instance.
   */
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const o = t[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new we(n, 3));
    } else {
      const n = Math.min(t.length, e.count);
      for (let s = 0; s < n; s++) {
        const r = t[s];
        e.setXYZ(s, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  /**
   * Computes the bounding box of the geometry, and updates the `boundingBox` member.
   * The bounding box is not computed by the engine; it must be computed by your app.
   * You may need to recompute the bounding box if the geometry vertices are modified.
   */
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Yn());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new L(-1 / 0, -1 / 0, -1 / 0),
        new L(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          Fe.setFromBufferAttribute(r), this.morphTargetsRelative ? (xe.addVectors(this.boundingBox.min, Fe.min), this.boundingBox.expandByPoint(xe), xe.addVectors(this.boundingBox.max, Fe.max), this.boundingBox.expandByPoint(xe)) : (this.boundingBox.expandByPoint(Fe.min), this.boundingBox.expandByPoint(Fe.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  /**
   * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if the geometry vertices are modified.
   */
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ti());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new L(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Fe.setFromBufferAttribute(t), e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          Ii.setFromBufferAttribute(a), this.morphTargetsRelative ? (xe.addVectors(Fe.min, Ii.min), Fe.expandByPoint(xe), xe.addVectors(Fe.max, Ii.max), Fe.expandByPoint(xe)) : (Fe.expandByPoint(Ii.min), Fe.expandByPoint(Ii.max));
        }
      Fe.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++)
        xe.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(xe));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = a.count; c < h; c++)
            xe.fromBufferAttribute(a, c), l && (ri.fromBufferAttribute(t, c), xe.add(ri)), s = Math.max(s, n.distanceToSquared(xe));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  /**
   * Calculates and adds a tangent attribute to this geometry.
   *
   * The computation is only supported for indexed geometries and if position, normal, and uv attributes
   * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
   * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
   */
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new $e(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let P = 0; P < n.count; P++)
      a[P] = new L(), l[P] = new L();
    const c = new L(), h = new L(), p = new L(), f = new kt(), m = new kt(), d = new kt(), _ = new L(), g = new L();
    function u(P, S, x) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, S), p.fromBufferAttribute(n, x), f.fromBufferAttribute(r, P), m.fromBufferAttribute(r, S), d.fromBufferAttribute(r, x), h.sub(c), p.sub(c), m.sub(f), d.sub(f);
      const C = 1 / (m.x * d.y - d.x * m.y);
      isFinite(C) && (_.copy(h).multiplyScalar(d.y).addScaledVector(p, -m.y).multiplyScalar(C), g.copy(p).multiplyScalar(m.x).addScaledVector(h, -d.x).multiplyScalar(C), a[P].add(_), a[S].add(_), a[x].add(_), l[P].add(g), l[S].add(g), l[x].add(g));
    }
    let b = this.groups;
    b.length === 0 && (b = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, S = b.length; P < S; ++P) {
      const x = b[P], C = x.start, z = x.count;
      for (let F = C, B = C + z; F < B; F += 3)
        u(
          t.getX(F + 0),
          t.getX(F + 1),
          t.getX(F + 2)
        );
    }
    const E = new L(), y = new L(), R = new L(), w = new L();
    function A(P) {
      R.fromBufferAttribute(s, P), w.copy(R);
      const S = a[P];
      E.copy(S), E.sub(R.multiplyScalar(R.dot(S))).normalize(), y.crossVectors(w, S);
      const C = y.dot(l[P]) < 0 ? -1 : 1;
      o.setXYZW(P, E.x, E.y, E.z, C);
    }
    for (let P = 0, S = b.length; P < S; ++P) {
      const x = b[P], C = x.start, z = x.count;
      for (let F = C, B = C + z; F < B; F += 3)
        A(t.getX(F + 0)), A(t.getX(F + 1)), A(t.getX(F + 2));
    }
  }
  /**
   * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
   * each vertex normal to be the average of the face normals of the faces that share that vertex.
   * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
   * to be the same as the face normal.
   */
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new $e(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, m = n.count; f < m; f++)
          n.setXYZ(f, 0, 0, 0);
      const s = new L(), r = new L(), o = new L(), a = new L(), l = new L(), c = new L(), h = new L(), p = new L();
      if (t)
        for (let f = 0, m = t.count; f < m; f += 3) {
          const d = t.getX(f + 0), _ = t.getX(f + 1), g = t.getX(f + 2);
          s.fromBufferAttribute(e, d), r.fromBufferAttribute(e, _), o.fromBufferAttribute(e, g), h.subVectors(o, r), p.subVectors(s, r), h.cross(p), a.fromBufferAttribute(n, d), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, g), a.add(h), l.add(h), c.add(h), n.setXYZ(d, a.x, a.y, a.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z);
        }
      else
        for (let f = 0, m = e.count; f < m; f += 3)
          s.fromBufferAttribute(e, f + 0), r.fromBufferAttribute(e, f + 1), o.fromBufferAttribute(e, f + 2), h.subVectors(o, r), p.subVectors(s, r), h.cross(p), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  /**
   * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
   * correct lighting on the geometry surfaces.
   */
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      xe.fromBufferAttribute(t, e), xe.normalize(), t.setXYZ(e, xe.x, xe.y, xe.z);
  }
  /**
   * Return a new non-index version of this indexed geometry. If the geometry
   * is already non-indexed, the method is a NOOP.
   *
   * @return {BufferGeometry} The non-indexed version of this indexed geometry.
   */
  toNonIndexed() {
    function t(a, l) {
      const c = a.array, h = a.itemSize, p = a.normalized, f = new c.constructor(l.length * h);
      let m = 0, d = 0;
      for (let _ = 0, g = l.length; _ < g; _++) {
        a.isInterleavedBufferAttribute ? m = l[_] * a.data.stride + a.offset : m = l[_] * h;
        for (let u = 0; u < h; u++)
          f[d++] = c[m++];
      }
      return new $e(f, h, p);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Qe(), n = this.index.array, s = this.attributes;
    for (const a in s) {
      const l = s[a], c = t(l, n);
      e.setAttribute(a, c);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const l = [], c = r[a];
      for (let h = 0, p = c.length; h < p; h++) {
        const f = c[h], m = t(f, n);
        l.push(m);
      }
      e.morphAttributes[a] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  /**
   * Serializes the geometry into JSON.
   *
   * @return {Object} A JSON object representing the serialized geometry.
   */
  toJSON() {
    const t = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    const s = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let p = 0, f = c.length; p < f; p++) {
        const m = c[p];
        h.push(m.toJSON(t.data));
      }
      h.length > 0 && (s[l] = h, r = !0);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = a.toJSON()), t;
  }
  /**
   * Returns a new geometry with copied values from this instance.
   *
   * @return {BufferGeometry} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given geometry to this instance.
   *
   * @param {BufferGeometry} source - The geometry to copy.
   * @return {BufferGeometry} A reference to this instance.
   */
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone());
    const s = t.attributes;
    for (const c in s) {
      const h = s[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], p = r[c];
      for (let f = 0, m = p.length; f < m; f++)
        h.push(p[f].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      const p = o[c];
      this.addGroup(p.start, p.count, p.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires BufferGeometry#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const va = /* @__PURE__ */ new re(), Nn = /* @__PURE__ */ new Xs(), cs = /* @__PURE__ */ new Ti(), xa = /* @__PURE__ */ new L(), ls = /* @__PURE__ */ new L(), hs = /* @__PURE__ */ new L(), us = /* @__PURE__ */ new L(), vr = /* @__PURE__ */ new L(), ds = /* @__PURE__ */ new L(), Ma = /* @__PURE__ */ new L(), fs = /* @__PURE__ */ new L();
class j extends ye {
  /**
   * Constructs a new mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   */
  constructor(t = new Qe(), e = new qs()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  /**
   * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  /**
   * Returns the local-space position of the vertex at the given index, taking into
   * account the current animation state of both morph targets and skinning.
   *
   * @param {number} index - The vertex index.
   * @param {Vector3} target - The target object that is used to store the method's result.
   * @return {Vector3} The vertex position in local space.
   */
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const a = this.morphTargetInfluences;
    if (r && a) {
      ds.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = a[l], p = r[l];
        h !== 0 && (vr.fromBufferAttribute(p, t), o ? ds.addScaledVector(vr, h) : ds.addScaledVector(vr.sub(e), h));
      }
      e.add(ds);
    }
    return e;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), cs.copy(n.boundingSphere), cs.applyMatrix4(r), Nn.copy(t.ray).recast(t.near), !(cs.containsPoint(Nn.origin) === !1 && (Nn.intersectSphere(cs, xa) === null || Nn.origin.distanceToSquared(xa) > (t.far - t.near) ** 2)) && (va.copy(r).invert(), Nn.copy(t.ray).applyMatrix4(va), !(n.boundingBox !== null && Nn.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Nn)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, p = r.attributes.normal, f = r.groups, m = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let d = 0, _ = f.length; d < _; d++) {
          const g = f[d], u = o[g.materialIndex], b = Math.max(g.start, m.start), E = Math.min(a.count, Math.min(g.start + g.count, m.start + m.count));
          for (let y = b, R = E; y < R; y += 3) {
            const w = a.getX(y), A = a.getX(y + 1), P = a.getX(y + 2);
            s = ps(this, u, t, n, c, h, p, w, A, P), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = g.materialIndex, e.push(s));
          }
        }
      else {
        const d = Math.max(0, m.start), _ = Math.min(a.count, m.start + m.count);
        for (let g = d, u = _; g < u; g += 3) {
          const b = a.getX(g), E = a.getX(g + 1), y = a.getX(g + 2);
          s = ps(this, o, t, n, c, h, p, b, E, y), s && (s.faceIndex = Math.floor(g / 3), e.push(s));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let d = 0, _ = f.length; d < _; d++) {
          const g = f[d], u = o[g.materialIndex], b = Math.max(g.start, m.start), E = Math.min(l.count, Math.min(g.start + g.count, m.start + m.count));
          for (let y = b, R = E; y < R; y += 3) {
            const w = y, A = y + 1, P = y + 2;
            s = ps(this, u, t, n, c, h, p, w, A, P), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = g.materialIndex, e.push(s));
          }
        }
      else {
        const d = Math.max(0, m.start), _ = Math.min(l.count, m.start + m.count);
        for (let g = d, u = _; g < u; g += 3) {
          const b = g, E = g + 1, y = g + 2;
          s = ps(this, o, t, n, c, h, p, b, E, y), s && (s.faceIndex = Math.floor(g / 3), e.push(s));
        }
      }
  }
}
function yh(i, t, e, n, s, r, o, a) {
  let l;
  if (t.side === Ie ? l = n.intersectTriangle(o, r, s, !0, a) : l = n.intersectTriangle(s, r, o, t.side === Rn, a), l === null) return null;
  fs.copy(a), fs.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(fs);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: fs.clone(),
    object: i
  };
}
function ps(i, t, e, n, s, r, o, a, l, c) {
  i.getVertexPosition(a, ls), i.getVertexPosition(l, hs), i.getVertexPosition(c, us);
  const h = yh(i, t, e, n, ls, hs, us, Ma);
  if (h) {
    const p = new L();
    Ve.getBarycoord(Ma, ls, hs, us, p), s && (h.uv = Ve.getInterpolatedAttribute(s, a, l, c, p, new kt())), r && (h.uv1 = Ve.getInterpolatedAttribute(r, a, l, c, p, new kt())), o && (h.normal = Ve.getInterpolatedAttribute(o, a, l, c, p, new L()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const f = {
      a,
      b: l,
      c,
      normal: new L(),
      materialIndex: 0
    };
    Ve.getNormal(ls, hs, us, f.normal), h.face = f, h.barycoord = p;
  }
  return h;
}
class gt extends Qe {
  /**
   * Constructs a new box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
   * @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
   * @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
   */
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: o
    };
    const a = this;
    s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
    const l = [], c = [], h = [], p = [];
    let f = 0, m = 0;
    d("z", "y", "x", -1, -1, n, e, t, o, r, 0), d("z", "y", "x", 1, -1, n, e, -t, o, r, 1), d("x", "z", "y", 1, 1, t, n, e, s, o, 2), d("x", "z", "y", 1, -1, t, n, -e, s, o, 3), d("x", "y", "z", 1, -1, t, e, n, s, r, 4), d("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new we(c, 3)), this.setAttribute("normal", new we(h, 3)), this.setAttribute("uv", new we(p, 2));
    function d(_, g, u, b, E, y, R, w, A, P, S) {
      const x = y / A, C = R / P, z = y / 2, F = R / 2, B = w / 2, W = A + 1, k = P + 1;
      let Y = 0, O = 0;
      const tt = new L();
      for (let dt = 0; dt < k; dt++) {
        const Tt = dt * C - F;
        for (let Ot = 0; Ot < W; Ot++) {
          const Jt = Ot * x - z;
          tt[_] = Jt * b, tt[g] = Tt * E, tt[u] = B, c.push(tt.x, tt.y, tt.z), tt[_] = 0, tt[g] = 0, tt[u] = w > 0 ? 1 : -1, h.push(tt.x, tt.y, tt.z), p.push(Ot / A), p.push(1 - dt / P), Y += 1;
        }
      }
      for (let dt = 0; dt < P; dt++)
        for (let Tt = 0; Tt < A; Tt++) {
          const Ot = f + Tt + W * dt, Jt = f + Tt + W * (dt + 1), q = f + (Tt + 1) + W * (dt + 1), ot = f + (Tt + 1) + W * dt;
          l.push(Ot, Jt, ot), l.push(Jt, q, ot), O += 6;
        }
      a.addGroup(m, O, S), m += O, f += Y;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {BoxGeometry} A new instance.
   */
  static fromJSON(t) {
    return new gt(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function bi(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function Re(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = bi(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function Eh(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function Gc(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : te.workingColorSpace;
}
const bh = { clone: bi, merge: Re };
var Th = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, wh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Pn extends wi {
  /**
   * Constructs a new shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Th, this.fragmentShader = wh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = bi(t.uniforms), this.uniformsGroups = Eh(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const o = this.uniforms[s].value;
      o && o.isTexture ? e.uniforms[s] = {
        type: "t",
        value: o.toJSON(t).uuid
      } : o && o.isColor ? e.uniforms[s] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: o.toArray()
      } : e.uniforms[s] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class Vc extends ye {
  /**
   * Constructs a new camera.
   */
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new re(), this.projectionMatrix = new re(), this.projectionMatrixInverse = new re(), this.coordinateSystem = mn;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * This method is overwritten since cameras have a different forward vector compared to other
   * 3D objects. A camera looks down its local, negative z-axis by default.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const yn = /* @__PURE__ */ new L(), Sa = /* @__PURE__ */ new kt(), ya = /* @__PURE__ */ new kt();
class Oe extends Vc {
  /**
   * Constructs a new perspective camera.
   *
   * @param {number} [fov=50] - The vertical field of view.
   * @param {number} [aspect=1] - The aspect ratio.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current {@link PerspectiveCamera#filmGauge}.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = bo * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Returns the focal length from the current {@link PerspectiveCamera#fov} and
   * {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The computed focal length.
   */
  getFocalLength() {
    const t = Math.tan(Hi * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  /**
   * Returns the current vertical field of view angle in degrees considering {@link PerspectiveCamera#zoom}.
   *
   * @return {number} The effective FOV.
   */
  getEffectiveFOV() {
    return bo * 2 * Math.atan(
      Math.tan(Hi * 0.5 * this.fov) / this.zoom
    );
  }
  /**
   * Returns the width of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  /**
   * Returns the height of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets `minTarget` and `maxTarget` to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} minTarget - The lower-left corner of the view rectangle is written into this vector.
   * @param {Vector2} maxTarget - The upper-right corner of the view rectangle is written into this vector.
   */
  getViewBounds(t, e, n) {
    yn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(yn.x, yn.y).multiplyScalar(-t / yn.z), yn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(yn.x, yn.y).multiplyScalar(-t / yn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} target - The target vector that is used to store result where x is width and y is height.
   * @returns {Vector2} The view size.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, Sa, ya), e.subVectors(ya, Sa);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *```
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *```
   * then for each monitor you would call it like this:
   *```js
   * const w = 1920;
   * const h = 1080;
   * const fullWidth = w * 3;
   * const fullHeight = h * 2;
   *
   * // --A--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   * // --B--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   * // --C--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   * // --D--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   * // --E--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   * // --F--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   * ```
   *
   * Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   */
  setViewOffset(t, e, n, s, r, o) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Hi * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      r += o.offsetX * s / l, e -= o.offsetY * n / c, s *= o.width / l, n *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const oi = -90, ai = 1;
class Ah extends ye {
  /**
   * Constructs a new cube camera.
   *
   * @param {number} near - The camera's near plane.
   * @param {number} far - The camera's far plane.
   * @param {WebGLCubeRenderTarget} renderTarget - The cube render target.
   */
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new Oe(oi, ai, t, e);
    s.layers = this.layers, this.add(s);
    const r = new Oe(oi, ai, t, e);
    r.layers = this.layers, this.add(r);
    const o = new Oe(oi, ai, t, e);
    o.layers = this.layers, this.add(o);
    const a = new Oe(oi, ai, t, e);
    a.layers = this.layers, this.add(a);
    const l = new Oe(oi, ai, t, e);
    l.layers = this.layers, this.add(l);
    const c = new Oe(oi, ai, t, e);
    c.layers = this.layers, this.add(c);
  }
  /**
   * Must be called when the coordinate system of the cube camera is changed.
   */
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, o, a, l] = e;
    for (const c of e) this.remove(c);
    if (t === mn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === zs)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  /**
   * Calling this method will render the given scene with the given renderer
   * into the cube render target of the camera.
   *
   * @param {(Renderer|WebGLRenderer)} renderer - The renderer.
   * @param {Scene} scene - The scene to render.
   */
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, o, a, l, c, h] = this.children, p = t.getRenderTarget(), f = t.getActiveCubeFace(), m = t.getActiveMipmapLevel(), d = t.xr.enabled;
    t.xr.enabled = !1;
    const _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n, 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, l), t.setRenderTarget(n, 4, s), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(p, f, m), t.xr.enabled = d, n.texture.needsPMREMUpdate = !0;
  }
}
class Wc extends Ce {
  /**
   * Constructs a new cube texture.
   *
   * @param {Array<Image>} [images=[]] - An array holding a image for each side of a cube.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space value.
   */
  constructor(t = [], e = Si, n, s, r, o, a, l, c, h) {
    super(t, e, n, s, r, o, a, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  /**
   * Alias for {@link CubeTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class Rh extends Xn {
  /**
   * Constructs a new cube render target.
   *
   * @param {number} [size=1] - The size of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new Wc(s), this._setTextureOptions(e), this.texture.isRenderTargetTexture = !0;
  }
  /**
   * Converts the given equirectangular texture to a cube map.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Texture} texture - The equirectangular texture.
   * @return {WebGLCubeRenderTarget} A reference to this cube render target.
   */
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, s = new gt(5, 5, 5), r = new Pn({
      name: "CubemapFromEquirect",
      uniforms: bi(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Ie,
      blending: wn
    });
    r.uniforms.tEquirect.value = e;
    const o = new j(s, r), a = e.minFilter;
    return e.minFilter === Vn && (e.minFilter = en), new Ah(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  /**
   * Clears this cube render target.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {boolean} [color=true] - Whether the color buffer should be cleared or not.
   * @param {boolean} [depth=true] - Whether the depth buffer should be cleared or not.
   * @param {boolean} [stencil=true] - Whether the stencil buffer should be cleared or not.
   */
  clear(t, e = !0, n = !0, s = !0) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
class Se extends ye {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Ch = { type: "move" };
class xr {
  /**
   * Constructs a new XR controller.
   */
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  /**
   * Returns a group representing the hand space of the XR controller.
   *
   * @return {Group} A group representing the hand space of the XR controller.
   */
  getHandSpace() {
    return this._hand === null && (this._hand = new Se(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  /**
   * Returns a group representing the target ray space of the XR controller.
   *
   * @return {Group} A group representing the target ray space of the XR controller.
   */
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Se(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new L(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new L()), this._targetRay;
  }
  /**
   * Returns a group representing the grip space of the XR controller.
   *
   * @return {Group} A group representing the grip space of the XR controller.
   */
  getGripSpace() {
    return this._grip === null && (this._grip = new Se(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new L(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new L()), this._grip;
  }
  /**
   * Dispatches the given event to the groups representing
   * the different coordinate spaces of the XR controller.
   *
   * @param {Object} event - The event to dispatch.
   * @return {WebXRController} A reference to this instance.
   */
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  /**
   * Connects the controller with the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  /**
   * Disconnects the controller from the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  /**
   * Updates the controller with the given input source, XR frame and reference space.
   * This updates the transformations of the groups that represent the different
   * coordinate systems of the controller.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @param {XRFrame} frame - The XR frame.
   * @param {XRReferenceSpace} referenceSpace - The reference space.
   * @return {WebXRController} A reference to this instance.
   */
  update(t, e, n) {
    let s = null, r = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = !0;
        for (const _ of t.hand.values()) {
          const g = e.getJointPose(_, n), u = this._getHandJoint(c, _);
          g !== null && (u.matrix.fromArray(g.transform.matrix), u.matrix.decompose(u.position, u.rotation, u.scale), u.matrixWorldNeedsUpdate = !0, u.jointRadius = g.radius), u.visible = g !== null;
        }
        const h = c.joints["index-finger-tip"], p = c.joints["thumb-tip"], f = h.position.distanceTo(p.position), m = 0.02, d = 5e-3;
        c.inputState.pinching && f > m + d ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && f <= m - d && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Ch)));
    }
    return a !== null && (a.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
  }
  /**
   * Returns a group representing the hand joint for the given input joint.
   *
   * @private
   * @param {Group} hand - The group representing the hand space.
   * @param {XRJointSpace} inputjoint - The hand joint data.
   * @return {Group} A group representing the hand joint for the given input joint.
   */
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new Se();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
class Ph extends ye {
  /**
   * Constructs a new scene.
   */
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new rn(), this.environmentIntensity = 1, this.environmentRotation = new rn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class Dh extends Ce {
  /**
   * Constructs a new data texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=NearestFilter] - The mag filter value.
   * @param {number} [minFilter=NearestFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(t = null, e = 1, n = 1, s, r, o, a, l, c = Be, h = Be, p, f) {
    super(null, o, a, l, c, h, s, r, p, f), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Ea extends $e {
  /**
   * Constructs a new instanced buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   * @param {number} [meshPerAttribute=1] - How often a value of this buffer attribute should be repeated.
   */
  constructor(t, e, n, s = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}
const ci = /* @__PURE__ */ new re(), ba = /* @__PURE__ */ new re(), ms = [], Ta = /* @__PURE__ */ new Yn(), Lh = /* @__PURE__ */ new re(), Ui = /* @__PURE__ */ new j(), Ni = /* @__PURE__ */ new Ti();
class To extends j {
  /**
   * Constructs a new instanced mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   * @param {number} count - The number of instances.
   */
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Ea(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, Lh);
  }
  /**
   * Computes the bounding box of the instanced mesh, and updates {@link InstancedMesh#boundingBox}.
   * The bounding box is not automatically computed by the engine; this method must be called by your app.
   * You may need to recompute the bounding box if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
   */
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Yn()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, ci), Ta.copy(t.boundingBox).applyMatrix4(ci), this.boundingBox.union(Ta);
  }
  /**
   * Computes the bounding sphere of the instanced mesh, and updates {@link InstancedMesh#boundingSphere}
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
   */
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ti()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, ci), Ni.copy(t.boundingSphere).applyMatrix4(ci), this.boundingSphere.union(Ni);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  /**
   * Gets the color of the defined instance.
   *
   * @param {number} index - The instance index.
   * @param {Color} color - The target object that is used to store the method's result.
   */
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  /**
   * Gets the local transformation matrix of the defined instance.
   *
   * @param {number} index - The instance index.
   * @param {Matrix4} matrix - The target object that is used to store the method's result.
   */
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  /**
   * Gets the morph target weights of the defined instance.
   *
   * @param {number} index - The instance index.
   * @param {Mesh} object - The target object that is used to store the method's result.
   */
  getMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, o = t * r + 1;
    for (let a = 0; a < n.length; a++)
      n[a] = s[o + a];
  }
  raycast(t, e) {
    const n = this.matrixWorld, s = this.count;
    if (Ui.geometry = this.geometry, Ui.material = this.material, Ui.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Ni.copy(this.boundingSphere), Ni.applyMatrix4(n), t.ray.intersectsSphere(Ni) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, ci), ba.multiplyMatrices(n, ci), Ui.matrixWorld = ba, Ui.raycast(t, ms);
        for (let o = 0, a = ms.length; o < a; o++) {
          const l = ms[o];
          l.instanceId = r, l.object = this, e.push(l);
        }
        ms.length = 0;
      }
  }
  /**
   * Sets the given color to the defined instance. Make sure you set the `needsUpdate` flag of
   * {@link InstancedMesh#instanceColor} to `true` after updating all the colors.
   *
   * @param {number} index - The instance index.
   * @param {Color} color - The instance color.
   */
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Ea(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  /**
   * Sets the given local transformation matrix to the defined instance. Make sure you set the `needsUpdate` flag of
   * {@link InstancedMesh#instanceMatrix} to `true` after updating all the colors.
   *
   * @param {number} index - The instance index.
   * @param {Matrix4} matrix - The local transformation.
   */
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  /**
   * Sets the morph target weights to the defined instance. Make sure you set the `needsUpdate` flag of
   * {@link InstancedMesh#morphTexture} to `true` after updating all the influences.
   *
   * @param {number} index - The instance index.
   * @param {Mesh} object -  A mesh which `morphTargetInfluences` property containing the morph target weights
   * of a single instance.
   */
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new Dh(new Float32Array(s * this.count), s, this.count, Fo, nn));
    const r = this.morphTexture.source.data.data;
    let o = 0;
    for (let c = 0; c < n.length; c++)
      o += n[c];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = s * t;
    r[l] = a, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}
const Mr = /* @__PURE__ */ new L(), Ih = /* @__PURE__ */ new L(), Uh = /* @__PURE__ */ new Gt();
class fn {
  /**
   * Constructs a new plane.
   *
   * @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
   * @param {number} [constant=0] - The signed distance from the origin to the plane.
   */
  constructor(t = new L(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  /**
   * Sets the plane components by copying the given values.
   *
   * @param {Vector3} normal - The normal.
   * @param {number} constant - The constant.
   * @return {Plane} A reference to this plane.
   */
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  /**
   * Sets the plane components by defining `x`, `y`, `z` as the
   * plane normal and `w` as the constant.
   *
   * @param {number} x - The value for the normal's x component.
   * @param {number} y - The value for the normal's y component.
   * @param {number} z - The value for the normal's z component.
   * @param {number} w - The constant value.
   * @return {Plane} A reference to this plane.
   */
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  /**
   * Sets the plane from the given normal and coplanar point (that is a point
   * that lies onto the plane).
   *
   * @param {Vector3} normal - The normal.
   * @param {Vector3} point - A coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  /**
   * Sets the plane from three coplanar points. The winding order is
   * assumed to be counter-clockwise, and determines the direction of
   * the plane normal.
   *
   * @param {Vector3} a - The first coplanar point.
   * @param {Vector3} b - The second coplanar point.
   * @param {Vector3} c - The third coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromCoplanarPoints(t, e, n) {
    const s = Mr.subVectors(n, e).cross(Ih.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  /**
   * Copies the values of the given plane to this instance.
   *
   * @param {Plane} plane - The plane to copy.
   * @return {Plane} A reference to this plane.
   */
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  /**
   * Normalizes the plane normal and adjusts the constant accordingly.
   *
   * @return {Plane} A reference to this plane.
   */
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  /**
   * Negates both the plane normal and the constant.
   *
   * @return {Plane} A reference to this plane.
   */
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  /**
   * Returns the signed distance from the given point to this plane.
   *
   * @param {Vector3} point - The point to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  /**
   * Returns the signed distance from the given sphere to this plane.
   *
   * @param {Sphere} sphere - The sphere to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  /**
   * Projects a the given point onto the plane.
   *
   * @param {Vector3} point - The point to project.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The projected point on the plane.
   */
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  /**
   * Returns the intersection point of the passed line and the plane. Returns
   * `null` if the line does not intersect. Returns the line's starting point if
   * the line is coplanar with the plane.
   *
   * @param {Line3} line - The line to compute the intersection for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectLine(t, e) {
    const n = t.delta(Mr), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  /**
   * Returns `true` if the given line segment intersects with (passes through) the plane.
   *
   * @param {Line3} line - The line to test.
   * @return {boolean} Whether the given line segment intersects with the plane or not.
   */
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  /**
   * Returns `true` if the given bounding box intersects with the plane.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with the plane or not.
   */
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  /**
   * Returns `true` if the given bounding sphere intersects with the plane.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with the plane or not.
   */
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  /**
   * Returns a coplanar vector to the plane, by calculating the
   * projection of the normal at the origin onto the plane.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The coplanar point.
   */
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  /**
   * Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
   *
   * The optional normal matrix can be pre-computed like so:
   * ```js
   * const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
   * ```
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @param {Matrix4} [optionalNormalMatrix] - A pre-computed normal matrix.
   * @return {Plane} A reference to this plane.
   */
  applyMatrix4(t, e) {
    const n = e || Uh.getNormalMatrix(t), s = this.coplanarPoint(Mr).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  /**
   * Translates the plane by the distance defined by the given offset vector.
   * Note that this only affects the plane constant and will not affect the normal vector.
   *
   * @param {Vector3} offset - The offset vector.
   * @return {Plane} A reference to this plane.
   */
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  /**
   * Returns `true` if this plane is equal with the given one.
   *
   * @param {Plane} plane - The plane to test for equality.
   * @return {boolean} Whether this plane is equal with the given one.
   */
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  /**
   * Returns a new plane with copied values from this instance.
   *
   * @return {Plane} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const Fn = /* @__PURE__ */ new Ti(), gs = /* @__PURE__ */ new L();
class Go {
  /**
   * Constructs a new frustum.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   */
  constructor(t = new fn(), e = new fn(), n = new fn(), s = new fn(), r = new fn(), o = new fn()) {
    this.planes = [t, e, n, s, r, o];
  }
  /**
   * Sets the frustum planes by copying the given planes.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   * @return {Frustum} A reference to this frustum.
   */
  set(t, e, n, s, r, o) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
  }
  /**
   * Copies the values of the given frustum to this instance.
   *
   * @param {Frustum} frustum - The frustum to copy.
   * @return {Frustum} A reference to this frustum.
   */
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  /**
   * Sets the frustum planes from the given projection matrix.
   *
   * @param {Matrix4} m - The projection matrix.
   * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} coordinateSystem - The coordinate system.
   * @return {Frustum} A reference to this frustum.
   */
  setFromProjectionMatrix(t, e = mn) {
    const n = this.planes, s = t.elements, r = s[0], o = s[1], a = s[2], l = s[3], c = s[4], h = s[5], p = s[6], f = s[7], m = s[8], d = s[9], _ = s[10], g = s[11], u = s[12], b = s[13], E = s[14], y = s[15];
    if (n[0].setComponents(l - r, f - c, g - m, y - u).normalize(), n[1].setComponents(l + r, f + c, g + m, y + u).normalize(), n[2].setComponents(l + o, f + h, g + d, y + b).normalize(), n[3].setComponents(l - o, f - h, g - d, y - b).normalize(), n[4].setComponents(l - a, f - p, g - _, y - E).normalize(), e === mn)
      n[5].setComponents(l + a, f + p, g + _, y + E).normalize();
    else if (e === zs)
      n[5].setComponents(a, p, _, E).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  /**
   * Returns `true` if the 3D object's bounding sphere is intersecting this frustum.
   *
   * Note that the 3D object must have a geometry so that the bounding sphere can be calculated.
   *
   * @param {Object3D} object - The 3D object to test.
   * @return {boolean} Whether the 3D object's bounding sphere is intersecting this frustum or not.
   */
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Fn);
  }
  /**
   * Returns `true` if the given sprite is intersecting this frustum.
   *
   * @param {Sprite} sprite - The sprite to test.
   * @return {boolean} Whether the sprite is intersecting this frustum or not.
   */
  intersectsSprite(t) {
    return Fn.center.set(0, 0, 0), Fn.radius = 0.7071067811865476, Fn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Fn);
  }
  /**
   * Returns `true` if the given bounding sphere is intersecting this frustum.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the bounding sphere is intersecting this frustum or not.
   */
  intersectsSphere(t) {
    const e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  /**
   * Returns `true` if the given bounding box is intersecting this frustum.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box is intersecting this frustum or not.
   */
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (gs.x = s.normal.x > 0 ? t.max.x : t.min.x, gs.y = s.normal.y > 0 ? t.max.y : t.min.y, gs.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(gs) < 0)
        return !1;
    }
    return !0;
  }
  /**
   * Returns `true` if the given point lies within the frustum.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the point lies within this frustum or not.
   */
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  /**
   * Returns a new frustum with copied values from this instance.
   *
   * @return {Frustum} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class wo extends wi {
  /**
   * Constructs a new line basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new Lt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const Gs = /* @__PURE__ */ new L(), Vs = /* @__PURE__ */ new L(), wa = /* @__PURE__ */ new re(), Fi = /* @__PURE__ */ new Xs(), _s = /* @__PURE__ */ new Ti(), Sr = /* @__PURE__ */ new L(), Aa = /* @__PURE__ */ new L();
class Nh extends ye {
  /**
   * Constructs a new line.
   *
   * @param {BufferGeometry} [geometry] - The line geometry.
   * @param {Material|Array<Material>} [material] - The line material.
   */
  constructor(t = new Qe(), e = new wo()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  /**
   * Computes an array of distance values which are necessary for rendering dashed lines.
   * For each vertex in the geometry, the method calculates the cumulative length from the
   * current point to the very beginning of the line.
   *
   * @return {Line} A reference to this line.
   */
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [0];
      for (let s = 1, r = e.count; s < r; s++)
        Gs.fromBufferAttribute(e, s - 1), Vs.fromBufferAttribute(e, s), n[s] = n[s - 1], n[s] += Gs.distanceTo(Vs);
      t.setAttribute("lineDistance", new we(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), _s.copy(n.boundingSphere), _s.applyMatrix4(s), _s.radius += r, t.ray.intersectsSphere(_s) === !1) return;
    wa.copy(s).invert(), Fi.copy(t.ray).applyMatrix4(wa);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, f = n.attributes.position;
    if (h !== null) {
      const m = Math.max(0, o.start), d = Math.min(h.count, o.start + o.count);
      for (let _ = m, g = d - 1; _ < g; _ += c) {
        const u = h.getX(_), b = h.getX(_ + 1), E = vs(this, t, Fi, l, u, b, _);
        E && e.push(E);
      }
      if (this.isLineLoop) {
        const _ = h.getX(d - 1), g = h.getX(m), u = vs(this, t, Fi, l, _, g, d - 1);
        u && e.push(u);
      }
    } else {
      const m = Math.max(0, o.start), d = Math.min(f.count, o.start + o.count);
      for (let _ = m, g = d - 1; _ < g; _ += c) {
        const u = vs(this, t, Fi, l, _, _ + 1, _);
        u && e.push(u);
      }
      if (this.isLineLoop) {
        const _ = vs(this, t, Fi, l, d - 1, m, d - 1);
        _ && e.push(_);
      }
    }
  }
  /**
   * Sets the values of {@link Line#morphTargetDictionary} and {@link Line#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function vs(i, t, e, n, s, r, o) {
  const a = i.geometry.attributes.position;
  if (Gs.fromBufferAttribute(a, s), Vs.fromBufferAttribute(a, r), e.distanceSqToSegment(Gs, Vs, Sr, Aa) > n) return;
  Sr.applyMatrix4(i.matrixWorld);
  const c = t.ray.origin.distanceTo(Sr);
  if (!(c < t.near || c > t.far))
    return {
      distance: c,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Aa.clone().applyMatrix4(i.matrixWorld),
      index: o,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const Ra = /* @__PURE__ */ new L(), Ca = /* @__PURE__ */ new L();
class yr extends Nh {
  /**
   * Constructs a new line segments.
   *
   * @param {BufferGeometry} [geometry] - The line geometry.
   * @param {Material|Array<Material>} [material] - The line material.
   */
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let s = 0, r = e.count; s < r; s += 2)
        Ra.fromBufferAttribute(e, s), Ca.fromBufferAttribute(e, s + 1), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + Ra.distanceTo(Ca);
      t.setAttribute("lineDistance", new we(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Xc extends Ce {
  /**
   * Constructs a new depth texture.
   *
   * @param {number} width - The width of the texture.
   * @param {number} height - The height of the texture.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(t, e, n = Wn, s, r, o, a = Be, l = Be, c, h = Wi, p = 1) {
    if (h !== Wi && h !== Xi)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const f = { width: t, height: e, depth: p };
    super(f, s, r, o, a, l, h, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.source = new zo(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
class Je extends Qe {
  /**
   * Constructs a new cylinder geometry.
   *
   * @param {number} [radiusTop=1] - Radius of the cylinder at the top.
   * @param {number} [radiusBottom=1] - Radius of the cylinder at the bottom.
   * @param {number} [height=1] - Height of the cylinder.
   * @param {number} [radialSegments=32] - Number of segmented faces around the circumference of the cylinder.
   * @param {number} [heightSegments=1] - Number of rows of faces along the height of the cylinder.
   * @param {boolean} [openEnded=false] - Whether the base of the cylinder is open or capped.
   * @param {number} [thetaStart=0] - Start angle for first segment, in radians.
   * @param {number} [thetaLength=Math.PI*2] - The central angle, often called theta, of the circular sector, in radians.
   * The default value results in a complete cylinder.
   */
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, o = !1, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: s,
      heightSegments: r,
      openEnded: o,
      thetaStart: a,
      thetaLength: l
    };
    const c = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], p = [], f = [], m = [];
    let d = 0;
    const _ = [], g = n / 2;
    let u = 0;
    b(), o === !1 && (t > 0 && E(!0), e > 0 && E(!1)), this.setIndex(h), this.setAttribute("position", new we(p, 3)), this.setAttribute("normal", new we(f, 3)), this.setAttribute("uv", new we(m, 2));
    function b() {
      const y = new L(), R = new L();
      let w = 0;
      const A = (e - t) / n;
      for (let P = 0; P <= r; P++) {
        const S = [], x = P / r, C = x * (e - t) + t;
        for (let z = 0; z <= s; z++) {
          const F = z / s, B = F * l + a, W = Math.sin(B), k = Math.cos(B);
          R.x = C * W, R.y = -x * n + g, R.z = C * k, p.push(R.x, R.y, R.z), y.set(W, A, k).normalize(), f.push(y.x, y.y, y.z), m.push(F, 1 - x), S.push(d++);
        }
        _.push(S);
      }
      for (let P = 0; P < s; P++)
        for (let S = 0; S < r; S++) {
          const x = _[S][P], C = _[S + 1][P], z = _[S + 1][P + 1], F = _[S][P + 1];
          (t > 0 || S !== 0) && (h.push(x, C, F), w += 3), (e > 0 || S !== r - 1) && (h.push(C, z, F), w += 3);
        }
      c.addGroup(u, w, 0), u += w;
    }
    function E(y) {
      const R = d, w = new kt(), A = new L();
      let P = 0;
      const S = y === !0 ? t : e, x = y === !0 ? 1 : -1;
      for (let z = 1; z <= s; z++)
        p.push(0, g * x, 0), f.push(0, x, 0), m.push(0.5, 0.5), d++;
      const C = d;
      for (let z = 0; z <= s; z++) {
        const B = z / s * l + a, W = Math.cos(B), k = Math.sin(B);
        A.x = S * k, A.y = g * x, A.z = S * W, p.push(A.x, A.y, A.z), f.push(0, x, 0), w.x = W * 0.5 + 0.5, w.y = k * 0.5 * x + 0.5, m.push(w.x, w.y), d++;
      }
      for (let z = 0; z < s; z++) {
        const F = R + z, B = C + z;
        y === !0 ? h.push(B, B + 1, F) : h.push(B + 1, B, F), P += 3;
      }
      c.addGroup(u, P, y === !0 ? 1 : 2), u += P;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {CylinderGeometry} A new instance.
   */
  static fromJSON(t) {
    return new Je(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
const xs = /* @__PURE__ */ new L(), Ms = /* @__PURE__ */ new L(), Er = /* @__PURE__ */ new L(), Ss = /* @__PURE__ */ new Ve();
class Pa extends Qe {
  /**
   * Constructs a new edges geometry.
   *
   * @param {?BufferGeometry} [geometry=null] - The geometry.
   * @param {number} [thresholdAngle=1] - An edge is only rendered if the angle (in degrees)
   * between the face normals of the adjoining faces exceeds this value.
   */
  constructor(t = null, e = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = {
      geometry: t,
      thresholdAngle: e
    }, t !== null) {
      const s = Math.pow(10, 4), r = Math.cos(Hi * e), o = t.getIndex(), a = t.getAttribute("position"), l = o ? o.count : a.count, c = [0, 0, 0], h = ["a", "b", "c"], p = new Array(3), f = {}, m = [];
      for (let d = 0; d < l; d += 3) {
        o ? (c[0] = o.getX(d), c[1] = o.getX(d + 1), c[2] = o.getX(d + 2)) : (c[0] = d, c[1] = d + 1, c[2] = d + 2);
        const { a: _, b: g, c: u } = Ss;
        if (_.fromBufferAttribute(a, c[0]), g.fromBufferAttribute(a, c[1]), u.fromBufferAttribute(a, c[2]), Ss.getNormal(Er), p[0] = `${Math.round(_.x * s)},${Math.round(_.y * s)},${Math.round(_.z * s)}`, p[1] = `${Math.round(g.x * s)},${Math.round(g.y * s)},${Math.round(g.z * s)}`, p[2] = `${Math.round(u.x * s)},${Math.round(u.y * s)},${Math.round(u.z * s)}`, !(p[0] === p[1] || p[1] === p[2] || p[2] === p[0]))
          for (let b = 0; b < 3; b++) {
            const E = (b + 1) % 3, y = p[b], R = p[E], w = Ss[h[b]], A = Ss[h[E]], P = `${y}_${R}`, S = `${R}_${y}`;
            S in f && f[S] ? (Er.dot(f[S].normal) <= r && (m.push(w.x, w.y, w.z), m.push(A.x, A.y, A.z)), f[S] = null) : P in f || (f[P] = {
              index0: c[b],
              index1: c[E],
              normal: Er.clone()
            });
          }
      }
      for (const d in f)
        if (f[d]) {
          const { index0: _, index1: g } = f[d];
          xs.fromBufferAttribute(a, _), Ms.fromBufferAttribute(a, g), m.push(xs.x, xs.y, xs.z), m.push(Ms.x, Ms.y, Ms.z);
        }
      this.setAttribute("position", new we(m, 3));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
}
class Ys extends Qe {
  /**
   * Constructs a new plane geometry.
   *
   * @param {number} [width=1] - The width along the X axis.
   * @param {number} [height=1] - The height along the Y axis
   * @param {number} [widthSegments=1] - The number of segments along the X axis.
   * @param {number} [heightSegments=1] - The number of segments along the Y axis.
   */
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(s), c = a + 1, h = l + 1, p = t / a, f = e / l, m = [], d = [], _ = [], g = [];
    for (let u = 0; u < h; u++) {
      const b = u * f - o;
      for (let E = 0; E < c; E++) {
        const y = E * p - r;
        d.push(y, -b, 0), _.push(0, 0, 1), g.push(E / a), g.push(1 - u / l);
      }
    }
    for (let u = 0; u < l; u++)
      for (let b = 0; b < a; b++) {
        const E = b + c * u, y = b + c * (u + 1), R = b + 1 + c * (u + 1), w = b + 1 + c * u;
        m.push(E, y, w), m.push(y, R, w);
      }
    this.setIndex(m), this.setAttribute("position", new we(d, 3)), this.setAttribute("normal", new we(_, 3)), this.setAttribute("uv", new we(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {PlaneGeometry} A new instance.
   */
  static fromJSON(t) {
    return new Ys(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class me extends Qe {
  /**
   * Constructs a new sphere geometry.
   *
   * @param {number} [radius=1] - The sphere radius.
   * @param {number} [widthSegments=32] - The number of horizontal segments. Minimum value is `3`.
   * @param {number} [heightSegments=16] - The number of vertical segments. Minimum value is `2`.
   * @param {number} [phiStart=0] - The horizontal starting angle in radians.
   * @param {number} [phiLength=Math.PI*2] - The horizontal sweep angle size.
   * @param {number} [thetaStart=0] - The vertical starting angle in radians.
   * @param {number} [thetaLength=Math.PI] - The vertical sweep angle size.
   */
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: s,
      phiLength: r,
      thetaStart: o,
      thetaLength: a
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const l = Math.min(o + a, Math.PI);
    let c = 0;
    const h = [], p = new L(), f = new L(), m = [], d = [], _ = [], g = [];
    for (let u = 0; u <= n; u++) {
      const b = [], E = u / n;
      let y = 0;
      u === 0 && o === 0 ? y = 0.5 / e : u === n && l === Math.PI && (y = -0.5 / e);
      for (let R = 0; R <= e; R++) {
        const w = R / e;
        p.x = -t * Math.cos(s + w * r) * Math.sin(o + E * a), p.y = t * Math.cos(o + E * a), p.z = t * Math.sin(s + w * r) * Math.sin(o + E * a), d.push(p.x, p.y, p.z), f.copy(p).normalize(), _.push(f.x, f.y, f.z), g.push(w + y, 1 - E), b.push(c++);
      }
      h.push(b);
    }
    for (let u = 0; u < n; u++)
      for (let b = 0; b < e; b++) {
        const E = h[u][b + 1], y = h[u][b], R = h[u + 1][b], w = h[u + 1][b + 1];
        (u !== 0 || o > 0) && m.push(E, y, w), (u !== n - 1 || l < Math.PI) && m.push(y, R, w);
      }
    this.setIndex(m), this.setAttribute("position", new we(d, 3)), this.setAttribute("normal", new we(_, 3)), this.setAttribute("uv", new we(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {SphereGeometry} A new instance.
   */
  static fromJSON(t) {
    return new me(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class ut extends wi {
  /**
   * Constructs a new mesh standard material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Lt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Lt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Nc, this.normalScale = new kt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new rn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class Fh extends wi {
  /**
   * Constructs a new mesh depth material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Wl, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class Oh extends wi {
  /**
   * Constructs a new mesh distance material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
class Vo extends ye {
  /**
   * Constructs a new light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity.
   */
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Lt(t), this.intensity = e;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   */
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
const br = /* @__PURE__ */ new re(), Da = /* @__PURE__ */ new L(), La = /* @__PURE__ */ new L();
class qc {
  /**
   * Constructs a new light shadow.
   *
   * @param {Camera} camera - The light's view of the world.
   */
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new kt(512, 512), this.mapType = sn, this.map = null, this.mapPass = null, this.matrix = new re(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Go(), this._frameExtents = new kt(1, 1), this._viewportCount = 1, this._viewports = [
      new ce(0, 0, 1, 1)
    ];
  }
  /**
   * Used internally by the renderer to get the number of viewports that need
   * to be rendered for this shadow.
   *
   * @return {number} The viewport count.
   */
  getViewportCount() {
    return this._viewportCount;
  }
  /**
   * Gets the shadow cameras frustum. Used internally by the renderer to cull objects.
   *
   * @return {Frustum} The shadow camera frustum.
   */
  getFrustum() {
    return this._frustum;
  }
  /**
   * Update the matrices for the camera and shadow, used internally by the renderer.
   *
   * @param {Light} light - The light for which the shadow is being rendered.
   */
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    Da.setFromMatrixPosition(t.matrixWorld), e.position.copy(Da), La.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(La), e.updateMatrixWorld(), br.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(br), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(br);
  }
  /**
   * Returns a viewport definition for the given viewport index.
   *
   * @param {number} viewportIndex - The viewport index.
   * @return {Vector4} The viewport.
   */
  getViewport(t) {
    return this._viewports[t];
  }
  /**
   * Returns the frame extends.
   *
   * @return {Vector2} The frame extends.
   */
  getFrameExtents() {
    return this._frameExtents;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   */
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  /**
   * Copies the values of the given light shadow instance to this instance.
   *
   * @param {LightShadow} source - The light shadow to copy.
   * @return {LightShadow} A reference to this light shadow instance.
   */
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this;
  }
  /**
   * Returns a new light shadow instance with copied values from this instance.
   *
   * @return {LightShadow} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Serializes the light shadow into JSON.
   *
   * @return {Object} A JSON object representing the serialized light shadow.
   * @see {@link ObjectLoader#parse}
   */
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
const Ia = /* @__PURE__ */ new re(), Oi = /* @__PURE__ */ new L(), Tr = /* @__PURE__ */ new L();
class Bh extends qc {
  /**
   * Constructs a new point light shadow.
   */
  constructor() {
    super(new Oe(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new kt(4, 2), this._viewportCount = 6, this._viewports = [
      // These viewports map a cube-map onto a 2D texture with the
      // following orientation:
      //
      //  xzXZ
      //   y Y
      //
      // X - Positive x direction
      // x - Negative x direction
      // Y - Positive y direction
      // y - Negative y direction
      // Z - Positive z direction
      // z - Negative z direction
      // positive X
      new ce(2, 1, 1, 1),
      // negative X
      new ce(0, 1, 1, 1),
      // positive Z
      new ce(3, 1, 1, 1),
      // negative Z
      new ce(1, 1, 1, 1),
      // positive Y
      new ce(3, 0, 1, 1),
      // negative Y
      new ce(1, 0, 1, 1)
    ], this._cubeDirections = [
      new L(1, 0, 0),
      new L(-1, 0, 0),
      new L(0, 0, 1),
      new L(0, 0, -1),
      new L(0, 1, 0),
      new L(0, -1, 0)
    ], this._cubeUps = [
      new L(0, 1, 0),
      new L(0, 1, 0),
      new L(0, 1, 0),
      new L(0, 1, 0),
      new L(0, 0, 1),
      new L(0, 0, -1)
    ];
  }
  /**
   * Update the matrices for the camera and shadow, used internally by the renderer.
   *
   * @param {Light} light - The light for which the shadow is being rendered.
   * @param {number} [viewportIndex=0] - The viewport index.
   */
  updateMatrices(t, e = 0) {
    const n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Oi.setFromMatrixPosition(t.matrixWorld), n.position.copy(Oi), Tr.copy(n.position), Tr.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Tr), n.updateMatrixWorld(), s.makeTranslation(-Oi.x, -Oi.y, -Oi.z), Ia.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ia);
  }
}
class wr extends Vo {
  /**
   * Constructs a new point light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity measured in candela (cd).
   * @param {number} [distance=0] - Maximum range of the light. `0` means no limit.
   * @param {number} [decay=2] - The amount the light dims along the distance of the light.
   */
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new Bh();
  }
  /**
   * The light's power. Power is the luminous power of the light measured in lumens (lm).
   * Changing the power will also change the light's intensity.
   *
   * @type {number}
   */
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}
class Yc extends Vc {
  /**
   * Constructs a new orthographic camera.
   *
   * @param {number} [left=-1] - The left plane of the camera's frustum.
   * @param {number} [right=1] - The right plane of the camera's frustum.
   * @param {number} [top=1] - The top plane of the camera's frustum.
   * @param {number} [bottom=-1] - The bottom plane of the camera's frustum.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   * @see {@link PerspectiveCamera#setViewOffset}
   */
  setViewOffset(t, e, n, s, r, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, o = n + t, a = s + e, l = s - e;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, o = r + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
class kh extends qc {
  /**
   * Constructs a new directional light shadow.
   */
  constructor() {
    super(new Yc(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Ar extends Vo {
  /**
   * Constructs a new directional light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity.
   */
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(ye.DEFAULT_UP), this.updateMatrix(), this.target = new ye(), this.shadow = new kh();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class zh extends Vo {
  /**
   * Constructs a new ambient light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity.
   */
  constructor(t, e) {
    super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
}
class Hh extends Oe {
  /**
   * Constructs a new array camera.
   *
   * @param {Array<PerspectiveCamera>} [array=[]] - An array of perspective sub cameras.
   */
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = t;
  }
}
const Ua = /* @__PURE__ */ new re();
class Gh {
  /**
   * Constructs a new raycaster.
   *
   * @param {Vector3} origin - The origin vector where the ray casts from.
   * @param {Vector3} direction - The (normalized) direction vector that gives direction to the ray.
   * @param {number} [near=0] - All results returned are further away than near. Near can't be negative.
   * @param {number} [far=Infinity] - All results returned are closer than far. Far can't be lower than near.
   */
  constructor(t, e, n = 0, s = 1 / 0) {
    this.ray = new Xs(t, e), this.near = n, this.far = s, this.camera = null, this.layers = new Ho(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  /**
   * Updates the ray with a new origin and direction by copying the values from the arguments.
   *
   * @param {Vector3} origin - The origin vector where the ray casts from.
   * @param {Vector3} direction - The (normalized) direction vector that gives direction to the ray.
   */
  set(t, e) {
    this.ray.set(t, e);
  }
  /**
   * Uses the given coordinates and camera to compute a new origin and direction for the internal ray.
   *
   * @param {Vector2} coords - 2D coordinates of the mouse, in normalized device coordinates (NDC).
   * X and Y components should be between `-1` and `1`.
   * @param {Camera} camera - The camera from which the ray should originate.
   */
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  /**
   * Uses the given WebXR controller to compute a new origin and direction for the internal ray.
   *
   * @param {WebXRController} controller - The controller to copy the position and direction from.
   * @return {Raycaster} A reference to this raycaster.
   */
  setFromXRController(t) {
    return Ua.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Ua), this;
  }
  /**
   * The intersection point of a raycaster intersection test.
   * @typedef {Object} Raycaster~Intersection
   * @property {number} distance - The distance from the ray's origin to the intersection point.
   * @property {number} distanceToRay -  Some 3D objects e.g. {@link Points} provide the distance of the
   * intersection to the nearest point on the ray. For other objects it will be `undefined`.
   * @property {Vector3} point - The intersection point, in world coordinates.
   * @property {Object} face - The face that has been intersected.
   * @property {number} faceIndex - The face index.
   * @property {Object3D} object - The 3D object that has been intersected.
   * @property {Vector2} uv - U,V coordinates at point of intersection.
   * @property {Vector2} uv1 - Second set of U,V coordinates at point of intersection.
   * @property {Vector3} uv1 - Interpolated normal vector at point of intersection.
   * @property {number} instanceId - The index number of the instance where the ray
   * intersects the {@link InstancedMesh}.
   */
  /**
   * Checks all intersection between the ray and the object with or without the
   * descendants. Intersections are returned sorted by distance, closest first.
   *
   * `Raycaster` delegates to the `raycast()` method of the passed 3D object, when
   * evaluating whether the ray intersects the object or not. This allows meshes to respond
   * differently to ray casting than lines or points.
   *
   * Note that for meshes, faces must be pointed towards the origin of the ray in order
   * to be detected; intersections of the ray passing through the back of a face will not
   * be detected. To raycast against both faces of an object, you'll want to set  {@link Material#side}
   * to `THREE.DoubleSide`.
   *
   * @param {Object3D} object - The 3D object to check for intersection with the ray.
   * @param {boolean} [recursive=true] - If set to `true`, it also checks all descendants.
   * Otherwise it only checks intersection with the object.
   * @param {Array<Raycaster~Intersection>} [intersects=[]] The target array that holds the result of the method.
   * @return {Array<Raycaster~Intersection>} An array holding the intersection points.
   */
  intersectObject(t, e = !0, n = []) {
    return Ao(t, this, n, e), n.sort(Na), n;
  }
  /**
   * Checks all intersection between the ray and the objects with or without
   * the descendants. Intersections are returned sorted by distance, closest first.
   *
   * @param {Array<Object3D>} objects - The 3D objects to check for intersection with the ray.
   * @param {boolean} [recursive=true] - If set to `true`, it also checks all descendants.
   * Otherwise it only checks intersection with the object.
   * @param {Array<Raycaster~Intersection>} [intersects=[]] The target array that holds the result of the method.
   * @return {Array<Raycaster~Intersection>} An array holding the intersection points.
   */
  intersectObjects(t, e = !0, n = []) {
    for (let s = 0, r = t.length; s < r; s++)
      Ao(t[s], this, n, e);
    return n.sort(Na), n;
  }
}
function Na(i, t) {
  return i.distance - t.distance;
}
function Ao(i, t, e, n) {
  let s = !0;
  if (i.layers.test(t.layers) && i.raycast(t, e) === !1 && (s = !1), s === !0 && n === !0) {
    const r = i.children;
    for (let o = 0, a = r.length; o < a; o++)
      Ao(r[o], t, e, !0);
  }
}
class Fa {
  /**
   * Constructs a new spherical.
   *
   * @param {number} [radius=1] - The radius, or the Euclidean distance (straight-line distance) from the point to the origin.
   * @param {number} [phi=0] - The polar angle in radians from the y (up) axis.
   * @param {number} [theta=0] - The equator/azimuthal angle in radians around the y (up) axis.
   */
  constructor(t = 1, e = 0, n = 0) {
    this.radius = t, this.phi = e, this.theta = n;
  }
  /**
   * Sets the spherical components by copying the given values.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The polar angle.
   * @param {number} theta - The azimuthal angle.
   * @return {Spherical} A reference to this spherical.
   */
  set(t, e, n) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  /**
   * Copies the values of the given spherical to this instance.
   *
   * @param {Spherical} other - The spherical to copy.
   * @return {Spherical} A reference to this spherical.
   */
  copy(t) {
    return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this;
  }
  /**
   * Restricts the polar angle [page:.phi phi] to be between `0.000001` and pi -
   * `0.000001`.
   *
   * @return {Spherical} A reference to this spherical.
   */
  makeSafe() {
    return this.phi = Xt(this.phi, 1e-6, Math.PI - 1e-6), this;
  }
  /**
   * Sets the spherical components from the given vector which is assumed to hold
   * Cartesian coordinates.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Spherical} A reference to this spherical.
   */
  setFromVector3(t) {
    return this.setFromCartesianCoords(t.x, t.y, t.z);
  }
  /**
   * Sets the spherical components from the given Cartesian coordinates.
   *
   * @param {number} x - The x value.
   * @param {number} y - The x value.
   * @param {number} z - The x value.
   * @return {Spherical} A reference to this spherical.
   */
  setFromCartesianCoords(t, e, n) {
    return this.radius = Math.sqrt(t * t + e * e + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t, n), this.phi = Math.acos(Xt(e / this.radius, -1, 1))), this;
  }
  /**
   * Returns a new spherical with copied values from this instance.
   *
   * @return {Spherical} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class Vh extends qn {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLDOMElement} domElement - The HTML element used for event listeners.
   */
  constructor(t, e = null) {
    super(), this.object = t, this.domElement = e, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  /**
   * Connects the controls to the DOM. This method has so called "side effects" since
   * it adds the module's event listeners to the DOM.
   *
   * @param {HTMLDOMElement} element - The DOM element to connect to.
   */
  connect(t) {
    if (t === void 0) {
      console.warn("THREE.Controls: connect() now requires an element.");
      return;
    }
    this.domElement !== null && this.disconnect(), this.domElement = t;
  }
  /**
   * Disconnects the controls from the DOM.
   */
  disconnect() {
  }
  /**
   * Call this method if you no longer want use to the controls. It frees all internal
   * resources and removes all event listeners.
   */
  dispose() {
  }
  /**
   * Controls should implement this method if they have to update their internal state
   * per simulation step.
   *
   * @param {number} [delta] - The time delta in seconds.
   */
  update() {
  }
}
function Oa(i, t, e, n) {
  const s = Wh(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case Dc:
      return i * t;
    case Fo:
      return i * t / s.components * s.byteLength;
    case Oo:
      return i * t / s.components * s.byteLength;
    case Ic:
      return i * t * 2 / s.components * s.byteLength;
    case Bo:
      return i * t * 2 / s.components * s.byteLength;
    case Lc:
      return i * t * 3 / s.components * s.byteLength;
    case Ke:
      return i * t * 4 / s.components * s.byteLength;
    case ko:
      return i * t * 4 / s.components * s.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case Is:
    case Us:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Ns:
    case Fs:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case Jr:
    case to:
      return Math.max(i, 16) * Math.max(t, 8) / 4;
    case $r:
    case Qr:
      return Math.max(i, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case eo:
    case no:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case io:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case so:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ro:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case oo:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case ao:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case co:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case lo:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case ho:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case uo:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case fo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case po:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case mo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case go:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case _o:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case vo:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case Os:
    case xo:
    case Mo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case Uc:
    case So:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case yo:
    case Eo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function Wh(i) {
  switch (i) {
    case sn:
    case Rc:
      return { byteLength: 1, components: 1 };
    case Gi:
    case Cc:
    case Zi:
      return { byteLength: 2, components: 1 };
    case Uo:
    case No:
      return { byteLength: 2, components: 4 };
    case Wn:
    case Io:
    case nn:
      return { byteLength: 4, components: 1 };
    case Pc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "177"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "177");
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function Zc() {
  let i = null, t = !1, e = null, n = null;
  function s(r, o) {
    e(r, o), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function Xh(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(a, l) {
    const c = a.array, h = a.usage, p = c.byteLength, f = i.createBuffer();
    i.bindBuffer(l, f), i.bufferData(l, c, h), a.onUploadCallback();
    let m;
    if (c instanceof Float32Array)
      m = i.FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? m = i.HALF_FLOAT : m = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      m = i.SHORT;
    else if (c instanceof Uint32Array)
      m = i.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      m = i.INT;
    else if (c instanceof Int8Array)
      m = i.BYTE;
    else if (c instanceof Uint8Array)
      m = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      m = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: f,
      type: m,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: p
    };
  }
  function n(a, l, c) {
    const h = l.array, p = l.updateRanges;
    if (i.bindBuffer(c, a), p.length === 0)
      i.bufferSubData(c, 0, h);
    else {
      p.sort((m, d) => m.start - d.start);
      let f = 0;
      for (let m = 1; m < p.length; m++) {
        const d = p[f], _ = p[m];
        _.start <= d.start + d.count + 1 ? d.count = Math.max(
          d.count,
          _.start + _.count - d.start
        ) : (++f, p[f] = _);
      }
      p.length = f + 1;
      for (let m = 0, d = p.length; m < d; m++) {
        const _ = p[m];
        i.bufferSubData(
          c,
          _.start * h.BYTES_PER_ELEMENT,
          h,
          _.start,
          _.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = t.get(a);
    l && (i.deleteBuffer(l.buffer), t.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const h = t.get(a);
      (!h || h.version < a.version) && t.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const c = t.get(a);
    if (c === void 0)
      t.set(a, e(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return {
    get: s,
    remove: r,
    update: o
  };
}
var qh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Yh = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Zh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, jh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Kh = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, $h = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Jh = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Qh = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, tu = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, eu = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, nu = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, iu = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, su = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, ru = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, ou = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, au = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, cu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, lu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, hu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, uu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, du = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, fu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, pu = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, mu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, gu = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, _u = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, vu = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, xu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Mu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Su = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, yu = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Eu = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, bu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Tu = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, wu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Au = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Ru = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Cu = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Pu = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Du = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Lu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Iu = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Uu = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Nu = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Fu = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Ou = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, Bu = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, ku = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, zu = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Hu = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Gu = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Vu = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Wu = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Xu = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, qu = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Yu = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Zu = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, ju = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Ku = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, $u = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Ju = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Qu = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, td = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, ed = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, nd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, id = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, sd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, rd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, od = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, ad = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, cd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, ld = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, hd = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, ud = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, dd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, fd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, pd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, md = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, gd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, _d = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, vd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, xd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Md = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Sd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, yd = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Ed = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, bd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Td = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, wd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Ad = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, Rd = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Cd = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Pd = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Dd = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Ld = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Id = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Ud = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Nd = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Fd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Od = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Bd = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, kd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, zd = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Hd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Gd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Vd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Wd = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Xd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, qd = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Yd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Zd = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, jd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Kd = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, $d = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Jd = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Qd = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, tf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, ef = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, nf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, sf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, rf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, of = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, af = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, cf = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, lf = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, hf = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, uf = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, df = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, ff = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, pf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, mf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, gf = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, _f = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, vf = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, xf = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Mf = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Sf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, yf = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ef = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, bf = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Tf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Vt = {
  alphahash_fragment: qh,
  alphahash_pars_fragment: Yh,
  alphamap_fragment: Zh,
  alphamap_pars_fragment: jh,
  alphatest_fragment: Kh,
  alphatest_pars_fragment: $h,
  aomap_fragment: Jh,
  aomap_pars_fragment: Qh,
  batching_pars_vertex: tu,
  batching_vertex: eu,
  begin_vertex: nu,
  beginnormal_vertex: iu,
  bsdfs: su,
  iridescence_fragment: ru,
  bumpmap_pars_fragment: ou,
  clipping_planes_fragment: au,
  clipping_planes_pars_fragment: cu,
  clipping_planes_pars_vertex: lu,
  clipping_planes_vertex: hu,
  color_fragment: uu,
  color_pars_fragment: du,
  color_pars_vertex: fu,
  color_vertex: pu,
  common: mu,
  cube_uv_reflection_fragment: gu,
  defaultnormal_vertex: _u,
  displacementmap_pars_vertex: vu,
  displacementmap_vertex: xu,
  emissivemap_fragment: Mu,
  emissivemap_pars_fragment: Su,
  colorspace_fragment: yu,
  colorspace_pars_fragment: Eu,
  envmap_fragment: bu,
  envmap_common_pars_fragment: Tu,
  envmap_pars_fragment: wu,
  envmap_pars_vertex: Au,
  envmap_physical_pars_fragment: Bu,
  envmap_vertex: Ru,
  fog_vertex: Cu,
  fog_pars_vertex: Pu,
  fog_fragment: Du,
  fog_pars_fragment: Lu,
  gradientmap_pars_fragment: Iu,
  lightmap_pars_fragment: Uu,
  lights_lambert_fragment: Nu,
  lights_lambert_pars_fragment: Fu,
  lights_pars_begin: Ou,
  lights_toon_fragment: ku,
  lights_toon_pars_fragment: zu,
  lights_phong_fragment: Hu,
  lights_phong_pars_fragment: Gu,
  lights_physical_fragment: Vu,
  lights_physical_pars_fragment: Wu,
  lights_fragment_begin: Xu,
  lights_fragment_maps: qu,
  lights_fragment_end: Yu,
  logdepthbuf_fragment: Zu,
  logdepthbuf_pars_fragment: ju,
  logdepthbuf_pars_vertex: Ku,
  logdepthbuf_vertex: $u,
  map_fragment: Ju,
  map_pars_fragment: Qu,
  map_particle_fragment: td,
  map_particle_pars_fragment: ed,
  metalnessmap_fragment: nd,
  metalnessmap_pars_fragment: id,
  morphinstance_vertex: sd,
  morphcolor_vertex: rd,
  morphnormal_vertex: od,
  morphtarget_pars_vertex: ad,
  morphtarget_vertex: cd,
  normal_fragment_begin: ld,
  normal_fragment_maps: hd,
  normal_pars_fragment: ud,
  normal_pars_vertex: dd,
  normal_vertex: fd,
  normalmap_pars_fragment: pd,
  clearcoat_normal_fragment_begin: md,
  clearcoat_normal_fragment_maps: gd,
  clearcoat_pars_fragment: _d,
  iridescence_pars_fragment: vd,
  opaque_fragment: xd,
  packing: Md,
  premultiplied_alpha_fragment: Sd,
  project_vertex: yd,
  dithering_fragment: Ed,
  dithering_pars_fragment: bd,
  roughnessmap_fragment: Td,
  roughnessmap_pars_fragment: wd,
  shadowmap_pars_fragment: Ad,
  shadowmap_pars_vertex: Rd,
  shadowmap_vertex: Cd,
  shadowmask_pars_fragment: Pd,
  skinbase_vertex: Dd,
  skinning_pars_vertex: Ld,
  skinning_vertex: Id,
  skinnormal_vertex: Ud,
  specularmap_fragment: Nd,
  specularmap_pars_fragment: Fd,
  tonemapping_fragment: Od,
  tonemapping_pars_fragment: Bd,
  transmission_fragment: kd,
  transmission_pars_fragment: zd,
  uv_pars_fragment: Hd,
  uv_pars_vertex: Gd,
  uv_vertex: Vd,
  worldpos_vertex: Wd,
  background_vert: Xd,
  background_frag: qd,
  backgroundCube_vert: Yd,
  backgroundCube_frag: Zd,
  cube_vert: jd,
  cube_frag: Kd,
  depth_vert: $d,
  depth_frag: Jd,
  distanceRGBA_vert: Qd,
  distanceRGBA_frag: tf,
  equirect_vert: ef,
  equirect_frag: nf,
  linedashed_vert: sf,
  linedashed_frag: rf,
  meshbasic_vert: of,
  meshbasic_frag: af,
  meshlambert_vert: cf,
  meshlambert_frag: lf,
  meshmatcap_vert: hf,
  meshmatcap_frag: uf,
  meshnormal_vert: df,
  meshnormal_frag: ff,
  meshphong_vert: pf,
  meshphong_frag: mf,
  meshphysical_vert: gf,
  meshphysical_frag: _f,
  meshtoon_vert: vf,
  meshtoon_frag: xf,
  points_vert: Mf,
  points_frag: Sf,
  shadow_vert: yf,
  shadow_frag: Ef,
  sprite_vert: bf,
  sprite_frag: Tf
}, ht = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Lt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Gt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Gt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Gt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Gt() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Gt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Gt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Gt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Gt() },
    normalScale: { value: /* @__PURE__ */ new kt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Gt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Gt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Gt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Gt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Lt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Lt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Gt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Gt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Lt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new kt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Gt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Gt() },
    alphaTest: { value: 0 }
  }
}, tn = {
  basic: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.specularmap,
      ht.envmap,
      ht.aomap,
      ht.lightmap,
      ht.fog
    ]),
    vertexShader: Vt.meshbasic_vert,
    fragmentShader: Vt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.specularmap,
      ht.envmap,
      ht.aomap,
      ht.lightmap,
      ht.emissivemap,
      ht.bumpmap,
      ht.normalmap,
      ht.displacementmap,
      ht.fog,
      ht.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) }
      }
    ]),
    vertexShader: Vt.meshlambert_vert,
    fragmentShader: Vt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.specularmap,
      ht.envmap,
      ht.aomap,
      ht.lightmap,
      ht.emissivemap,
      ht.bumpmap,
      ht.normalmap,
      ht.displacementmap,
      ht.fog,
      ht.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) },
        specular: { value: /* @__PURE__ */ new Lt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Vt.meshphong_vert,
    fragmentShader: Vt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.envmap,
      ht.aomap,
      ht.lightmap,
      ht.emissivemap,
      ht.bumpmap,
      ht.normalmap,
      ht.displacementmap,
      ht.roughnessmap,
      ht.metalnessmap,
      ht.fog,
      ht.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Vt.meshphysical_vert,
    fragmentShader: Vt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.aomap,
      ht.lightmap,
      ht.emissivemap,
      ht.bumpmap,
      ht.normalmap,
      ht.displacementmap,
      ht.gradientmap,
      ht.fog,
      ht.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) }
      }
    ]),
    vertexShader: Vt.meshtoon_vert,
    fragmentShader: Vt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.bumpmap,
      ht.normalmap,
      ht.displacementmap,
      ht.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Vt.meshmatcap_vert,
    fragmentShader: Vt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Re([
      ht.points,
      ht.fog
    ]),
    vertexShader: Vt.points_vert,
    fragmentShader: Vt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Vt.linedashed_vert,
    fragmentShader: Vt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.displacementmap
    ]),
    vertexShader: Vt.depth_vert,
    fragmentShader: Vt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.bumpmap,
      ht.normalmap,
      ht.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Vt.meshnormal_vert,
    fragmentShader: Vt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Re([
      ht.sprite,
      ht.fog
    ]),
    vertexShader: Vt.sprite_vert,
    fragmentShader: Vt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Gt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Vt.background_vert,
    fragmentShader: Vt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Gt() }
    },
    vertexShader: Vt.backgroundCube_vert,
    fragmentShader: Vt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Vt.cube_vert,
    fragmentShader: Vt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Vt.equirect_vert,
    fragmentShader: Vt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Re([
      ht.common,
      ht.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new L() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Vt.distanceRGBA_vert,
    fragmentShader: Vt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Re([
      ht.lights,
      ht.fog,
      {
        color: { value: /* @__PURE__ */ new Lt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Vt.shadow_vert,
    fragmentShader: Vt.shadow_frag
  }
};
tn.physical = {
  uniforms: /* @__PURE__ */ Re([
    tn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Gt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Gt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new kt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Gt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Gt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Gt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Lt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Gt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Gt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Gt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new kt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Gt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Lt(0) },
      specularColor: { value: /* @__PURE__ */ new Lt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Gt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Gt() },
      anisotropyVector: { value: /* @__PURE__ */ new kt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Gt() }
    }
  ]),
  vertexShader: Vt.meshphysical_vert,
  fragmentShader: Vt.meshphysical_frag
};
const ys = { r: 0, b: 0, g: 0 }, On = /* @__PURE__ */ new rn(), wf = /* @__PURE__ */ new re();
function Af(i, t, e, n, s, r, o) {
  const a = new Lt(0);
  let l = r === !0 ? 0 : 1, c, h, p = null, f = 0, m = null;
  function d(E) {
    let y = E.isScene === !0 ? E.background : null;
    return y && y.isTexture && (y = (E.backgroundBlurriness > 0 ? e : t).get(y)), y;
  }
  function _(E) {
    let y = !1;
    const R = d(E);
    R === null ? u(a, l) : R && R.isColor && (u(R, 1), y = !0);
    const w = i.xr.getEnvironmentBlendMode();
    w === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : w === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function g(E, y) {
    const R = d(y);
    R && (R.isCubeTexture || R.mapping === Ws) ? (h === void 0 && (h = new j(
      new gt(1, 1, 1),
      new Pn({
        name: "BackgroundCubeMaterial",
        uniforms: bi(tn.backgroundCube.uniforms),
        vertexShader: tn.backgroundCube.vertexShader,
        fragmentShader: tn.backgroundCube.fragmentShader,
        side: Ie,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(w, A, P) {
      this.matrixWorld.copyPosition(P.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), On.copy(y.backgroundRotation), On.x *= -1, On.y *= -1, On.z *= -1, R.isCubeTexture && R.isRenderTargetTexture === !1 && (On.y *= -1, On.z *= -1), h.material.uniforms.envMap.value = R, h.material.uniforms.flipEnvMap.value = R.isCubeTexture && R.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(wf.makeRotationFromEuler(On)), h.material.toneMapped = te.getTransfer(R.colorSpace) !== oe, (p !== R || f !== R.version || m !== i.toneMapping) && (h.material.needsUpdate = !0, p = R, f = R.version, m = i.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : R && R.isTexture && (c === void 0 && (c = new j(
      new Ys(2, 2),
      new Pn({
        name: "BackgroundMaterial",
        uniforms: bi(tn.background.uniforms),
        vertexShader: tn.background.vertexShader,
        fragmentShader: tn.background.fragmentShader,
        side: Rn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(c)), c.material.uniforms.t2D.value = R, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = te.getTransfer(R.colorSpace) !== oe, R.matrixAutoUpdate === !0 && R.updateMatrix(), c.material.uniforms.uvTransform.value.copy(R.matrix), (p !== R || f !== R.version || m !== i.toneMapping) && (c.material.needsUpdate = !0, p = R, f = R.version, m = i.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function u(E, y) {
    E.getRGB(ys, Gc(i)), n.buffers.color.setClear(ys.r, ys.g, ys.b, y, o);
  }
  function b() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(E, y = 1) {
      a.set(E), l = y, u(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(E) {
      l = E, u(a, l);
    },
    render: _,
    addToRenderList: g,
    dispose: b
  };
}
function Rf(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = f(null);
  let r = s, o = !1;
  function a(x, C, z, F, B) {
    let W = !1;
    const k = p(F, z, C);
    r !== k && (r = k, c(r.object)), W = m(x, F, z, B), W && d(x, F, z, B), B !== null && t.update(B, i.ELEMENT_ARRAY_BUFFER), (W || o) && (o = !1, y(x, C, z, F), B !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(B).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(x) {
    return i.bindVertexArray(x);
  }
  function h(x) {
    return i.deleteVertexArray(x);
  }
  function p(x, C, z) {
    const F = z.wireframe === !0;
    let B = n[x.id];
    B === void 0 && (B = {}, n[x.id] = B);
    let W = B[C.id];
    W === void 0 && (W = {}, B[C.id] = W);
    let k = W[F];
    return k === void 0 && (k = f(l()), W[F] = k), k;
  }
  function f(x) {
    const C = [], z = [], F = [];
    for (let B = 0; B < e; B++)
      C[B] = 0, z[B] = 0, F[B] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: C,
      enabledAttributes: z,
      attributeDivisors: F,
      object: x,
      attributes: {},
      index: null
    };
  }
  function m(x, C, z, F) {
    const B = r.attributes, W = C.attributes;
    let k = 0;
    const Y = z.getAttributes();
    for (const O in Y)
      if (Y[O].location >= 0) {
        const dt = B[O];
        let Tt = W[O];
        if (Tt === void 0 && (O === "instanceMatrix" && x.instanceMatrix && (Tt = x.instanceMatrix), O === "instanceColor" && x.instanceColor && (Tt = x.instanceColor)), dt === void 0 || dt.attribute !== Tt || Tt && dt.data !== Tt.data) return !0;
        k++;
      }
    return r.attributesNum !== k || r.index !== F;
  }
  function d(x, C, z, F) {
    const B = {}, W = C.attributes;
    let k = 0;
    const Y = z.getAttributes();
    for (const O in Y)
      if (Y[O].location >= 0) {
        let dt = W[O];
        dt === void 0 && (O === "instanceMatrix" && x.instanceMatrix && (dt = x.instanceMatrix), O === "instanceColor" && x.instanceColor && (dt = x.instanceColor));
        const Tt = {};
        Tt.attribute = dt, dt && dt.data && (Tt.data = dt.data), B[O] = Tt, k++;
      }
    r.attributes = B, r.attributesNum = k, r.index = F;
  }
  function _() {
    const x = r.newAttributes;
    for (let C = 0, z = x.length; C < z; C++)
      x[C] = 0;
  }
  function g(x) {
    u(x, 0);
  }
  function u(x, C) {
    const z = r.newAttributes, F = r.enabledAttributes, B = r.attributeDivisors;
    z[x] = 1, F[x] === 0 && (i.enableVertexAttribArray(x), F[x] = 1), B[x] !== C && (i.vertexAttribDivisor(x, C), B[x] = C);
  }
  function b() {
    const x = r.newAttributes, C = r.enabledAttributes;
    for (let z = 0, F = C.length; z < F; z++)
      C[z] !== x[z] && (i.disableVertexAttribArray(z), C[z] = 0);
  }
  function E(x, C, z, F, B, W, k) {
    k === !0 ? i.vertexAttribIPointer(x, C, z, B, W) : i.vertexAttribPointer(x, C, z, F, B, W);
  }
  function y(x, C, z, F) {
    _();
    const B = F.attributes, W = z.getAttributes(), k = C.defaultAttributeValues;
    for (const Y in W) {
      const O = W[Y];
      if (O.location >= 0) {
        let tt = B[Y];
        if (tt === void 0 && (Y === "instanceMatrix" && x.instanceMatrix && (tt = x.instanceMatrix), Y === "instanceColor" && x.instanceColor && (tt = x.instanceColor)), tt !== void 0) {
          const dt = tt.normalized, Tt = tt.itemSize, Ot = t.get(tt);
          if (Ot === void 0) continue;
          const Jt = Ot.buffer, q = Ot.type, ot = Ot.bytesPerElement, yt = q === i.INT || q === i.UNSIGNED_INT || tt.gpuType === Io;
          if (tt.isInterleavedBufferAttribute) {
            const ct = tt.data, Et = ct.stride, at = tt.offset;
            if (ct.isInstancedInterleavedBuffer) {
              for (let Q = 0; Q < O.locationSize; Q++)
                u(O.location + Q, ct.meshPerAttribute);
              x.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = ct.meshPerAttribute * ct.count);
            } else
              for (let Q = 0; Q < O.locationSize; Q++)
                g(O.location + Q);
            i.bindBuffer(i.ARRAY_BUFFER, Jt);
            for (let Q = 0; Q < O.locationSize; Q++)
              E(
                O.location + Q,
                Tt / O.locationSize,
                q,
                dt,
                Et * ot,
                (at + Tt / O.locationSize * Q) * ot,
                yt
              );
          } else {
            if (tt.isInstancedBufferAttribute) {
              for (let ct = 0; ct < O.locationSize; ct++)
                u(O.location + ct, tt.meshPerAttribute);
              x.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = tt.meshPerAttribute * tt.count);
            } else
              for (let ct = 0; ct < O.locationSize; ct++)
                g(O.location + ct);
            i.bindBuffer(i.ARRAY_BUFFER, Jt);
            for (let ct = 0; ct < O.locationSize; ct++)
              E(
                O.location + ct,
                Tt / O.locationSize,
                q,
                dt,
                Tt * ot,
                Tt / O.locationSize * ct * ot,
                yt
              );
          }
        } else if (k !== void 0) {
          const dt = k[Y];
          if (dt !== void 0)
            switch (dt.length) {
              case 2:
                i.vertexAttrib2fv(O.location, dt);
                break;
              case 3:
                i.vertexAttrib3fv(O.location, dt);
                break;
              case 4:
                i.vertexAttrib4fv(O.location, dt);
                break;
              default:
                i.vertexAttrib1fv(O.location, dt);
            }
        }
      }
    }
    b();
  }
  function R() {
    P();
    for (const x in n) {
      const C = n[x];
      for (const z in C) {
        const F = C[z];
        for (const B in F)
          h(F[B].object), delete F[B];
        delete C[z];
      }
      delete n[x];
    }
  }
  function w(x) {
    if (n[x.id] === void 0) return;
    const C = n[x.id];
    for (const z in C) {
      const F = C[z];
      for (const B in F)
        h(F[B].object), delete F[B];
      delete C[z];
    }
    delete n[x.id];
  }
  function A(x) {
    for (const C in n) {
      const z = n[C];
      if (z[x.id] === void 0) continue;
      const F = z[x.id];
      for (const B in F)
        h(F[B].object), delete F[B];
      delete z[x.id];
    }
  }
  function P() {
    S(), o = !0, r !== s && (r = s, c(r.object));
  }
  function S() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: a,
    reset: P,
    resetDefaultState: S,
    dispose: R,
    releaseStatesOfGeometry: w,
    releaseStatesOfProgram: A,
    initAttributes: _,
    enableAttribute: g,
    disableUnusedAttributes: b
  };
}
function Cf(i, t, e) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    i.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function o(c, h, p) {
    p !== 0 && (i.drawArraysInstanced(n, c, h, p), e.update(h, n, p));
  }
  function a(c, h, p) {
    if (p === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, p);
    let m = 0;
    for (let d = 0; d < p; d++)
      m += h[d];
    e.update(m, n, 1);
  }
  function l(c, h, p, f) {
    if (p === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let d = 0; d < c.length; d++)
        o(c[d], h[d], f[d]);
    else {
      m.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, f, 0, p);
      let d = 0;
      for (let _ = 0; _ < p; _++)
        d += h[_] * f[_];
      e.update(d, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function Pf(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const A = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function o(A) {
    return !(A !== Ke && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(A) {
    const P = A === Zi && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(A !== sn && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    A !== nn && !P);
  }
  function l(A) {
    if (A === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      A = "mediump";
    }
    return A === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const p = e.logarithmicDepthBuffer === !0, f = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), d = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_TEXTURE_SIZE), g = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), u = i.getParameter(i.MAX_VERTEX_ATTRIBS), b = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), E = i.getParameter(i.MAX_VARYING_VECTORS), y = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), R = d > 0, w = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: p,
    reverseDepthBuffer: f,
    maxTextures: m,
    maxVertexTextures: d,
    maxTextureSize: _,
    maxCubemapSize: g,
    maxAttributes: u,
    maxVertexUniforms: b,
    maxVaryings: E,
    maxFragmentUniforms: y,
    vertexTextures: R,
    maxSamples: w
  };
}
function Df(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const o = new fn(), a = new Gt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(p, f) {
    const m = p.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = f, n = p.length, m;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(p, f) {
    e = h(p, f, 0);
  }, this.setState = function(p, f, m) {
    const d = p.clippingPlanes, _ = p.clipIntersection, g = p.clipShadows, u = i.get(p);
    if (!s || d === null || d.length === 0 || r && !g)
      r ? h(null) : c();
    else {
      const b = r ? 0 : n, E = b * 4;
      let y = u.clippingState || null;
      l.value = y, y = h(d, f, E, m);
      for (let R = 0; R !== E; ++R)
        y[R] = e[R];
      u.clippingState = y, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += b;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(p, f, m, d) {
    const _ = p !== null ? p.length : 0;
    let g = null;
    if (_ !== 0) {
      if (g = l.value, d !== !0 || g === null) {
        const u = m + _ * 4, b = f.matrixWorldInverse;
        a.getNormalMatrix(b), (g === null || g.length < u) && (g = new Float32Array(u));
        for (let E = 0, y = m; E !== _; ++E, y += 4)
          o.copy(p[E]).applyMatrix4(b, a), o.normal.toArray(g, y), g[y + 3] = o.constant;
      }
      l.value = g, l.needsUpdate = !0;
    }
    return t.numPlanes = _, t.numIntersection = 0, g;
  }
}
function Lf(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === Yr ? o.mapping = Si : a === Zr && (o.mapping = yi), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === Yr || a === Zr)
        if (t.has(o)) {
          const l = t.get(o).texture;
          return e(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const c = new Rh(l.height);
            return c.fromEquirectangularTexture(i, o), t.set(o, c), o.addEventListener("dispose", s), e(c.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function s(o) {
    const a = o.target;
    a.removeEventListener("dispose", s);
    const l = t.get(a);
    l !== void 0 && (t.delete(a), l.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
const fi = 4, Ba = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Hn = 20, Rr = /* @__PURE__ */ new Yc(), ka = /* @__PURE__ */ new Lt();
let Cr = null, Pr = 0, Dr = 0, Lr = !1;
const kn = (1 + Math.sqrt(5)) / 2, li = 1 / kn, za = [
  /* @__PURE__ */ new L(-kn, li, 0),
  /* @__PURE__ */ new L(kn, li, 0),
  /* @__PURE__ */ new L(-li, 0, kn),
  /* @__PURE__ */ new L(li, 0, kn),
  /* @__PURE__ */ new L(0, kn, -li),
  /* @__PURE__ */ new L(0, kn, li),
  /* @__PURE__ */ new L(-1, 1, -1),
  /* @__PURE__ */ new L(1, 1, -1),
  /* @__PURE__ */ new L(-1, 1, 1),
  /* @__PURE__ */ new L(1, 1, 1)
], If = /* @__PURE__ */ new L();
class Ha {
  /**
   * Constructs a new PMREM generator.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety.
   *
   * @param {Scene} scene - The scene to be captured.
   * @param {number} [sigma=0] - The blur radius in radians.
   * @param {number} [near=0.1] - The near plane distance.
   * @param {number} [far=100] - The far plane distance.
   * @param {Object} [options={}] - The configuration options.
   * @param {number} [options.size=256] - The texture size of the PMREM.
   * @param {Vector3} [options.renderTarget=origin] - The position of the internal cube camera that renders the scene.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
    const {
      size: o = 256,
      position: a = If
    } = r;
    Cr = this._renderer.getRenderTarget(), Pr = this._renderer.getActiveCubeFace(), Dr = this._renderer.getActiveMipmapLevel(), Lr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(o);
    const l = this._allocateTargets();
    return l.depthBuffer = !0, this._sceneToCubeUV(t, n, s, l, a), e > 0 && this._blur(l, 0, 0, e), this._applyPMREM(l), this._cleanup(l), l;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   *
   * @param {Texture} equirectangular - The equirectangular texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   *
   * @param {Texture} cubemap - The cubemap texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Wa(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Va(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(Cr, Pr, Dr), this._renderer.xr.enabled = Lr, t.scissorTest = !1, Es(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === Si || t.mapping === yi ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Cr = this._renderer.getRenderTarget(), Pr = this._renderer.getActiveCubeFace(), Dr = this._renderer.getActiveMipmapLevel(), Lr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: en,
      minFilter: en,
      generateMipmaps: !1,
      type: Zi,
      format: Ke,
      colorSpace: Ei,
      depthBuffer: !1
    }, s = Ga(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ga(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Uf(r)), this._blurMaterial = Nf(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new j(this._lodPlanes[0], t);
    this._renderer.compile(e, Rr);
  }
  _sceneToCubeUV(t, e, n, s, r) {
    const l = new Oe(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], p = this._renderer, f = p.autoClear, m = p.toneMapping;
    p.getClearColor(ka), p.toneMapping = An, p.autoClear = !1;
    const d = new qs({
      name: "PMREM.Background",
      side: Ie,
      depthWrite: !1,
      depthTest: !1
    }), _ = new j(new gt(), d);
    let g = !1;
    const u = t.background;
    u ? u.isColor && (d.color.copy(u), t.background = null, g = !0) : (d.color.copy(ka), g = !0);
    for (let b = 0; b < 6; b++) {
      const E = b % 3;
      E === 0 ? (l.up.set(0, c[b], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[b], r.y, r.z)) : E === 1 ? (l.up.set(0, 0, c[b]), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y + h[b], r.z)) : (l.up.set(0, c[b], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[b]));
      const y = this._cubeSize;
      Es(s, E * y, b > 2 ? y : 0, y, y), p.setRenderTarget(s), g && p.render(_, l), p.render(t, l);
    }
    _.geometry.dispose(), _.material.dispose(), p.toneMapping = m, p.autoClear = f, t.background = u;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === Si || t.mapping === yi;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Wa()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Va());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, o = new j(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    const l = this._cubeSize;
    Es(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, Rr);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = za[(s - r - 1) % za.length];
      this._blur(t, r - 1, r, o, a);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   * @param {Vector3} [poleAxis]
   */
  _blur(t, e, n, s, r) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      o,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      o,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, p = new j(this._lodPlanes[s], c), f = c.uniforms, m = this._sizeLods[n] - 1, d = isFinite(r) ? Math.PI / (2 * m) : 2 * Math.PI / (2 * Hn - 1), _ = r / d, g = isFinite(r) ? 1 + Math.floor(h * _) : Hn;
    g > Hn && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hn}`);
    const u = [];
    let b = 0;
    for (let A = 0; A < Hn; ++A) {
      const P = A / _, S = Math.exp(-P * P / 2);
      u.push(S), A === 0 ? b += S : A < g && (b += 2 * S);
    }
    for (let A = 0; A < u.length; A++)
      u[A] = u[A] / b;
    f.envMap.value = t.texture, f.samples.value = g, f.weights.value = u, f.latitudinal.value = o === "latitudinal", a && (f.poleAxis.value = a);
    const { _lodMax: E } = this;
    f.dTheta.value = d, f.mipInt.value = E - n;
    const y = this._sizeLods[s], R = 3 * y * (s > E - fi ? s - E + fi : 0), w = 4 * (this._cubeSize - y);
    Es(e, R, w, 3 * y, 2 * y), l.setRenderTarget(e), l.render(p, Rr);
  }
}
function Uf(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - fi + 1 + Ba.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    e.push(a);
    let l = 1 / a;
    o > i - fi ? l = Ba[o - i + fi - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), h = -c, p = 1 + c, f = [h, h, p, h, p, p, h, h, p, p, h, p], m = 6, d = 6, _ = 3, g = 2, u = 1, b = new Float32Array(_ * d * m), E = new Float32Array(g * d * m), y = new Float32Array(u * d * m);
    for (let w = 0; w < m; w++) {
      const A = w % 3 * 2 / 3 - 1, P = w > 2 ? 0 : -1, S = [
        A,
        P,
        0,
        A + 2 / 3,
        P,
        0,
        A + 2 / 3,
        P + 1,
        0,
        A,
        P,
        0,
        A + 2 / 3,
        P + 1,
        0,
        A,
        P + 1,
        0
      ];
      b.set(S, _ * d * w), E.set(f, g * d * w);
      const x = [w, w, w, w, w, w];
      y.set(x, u * d * w);
    }
    const R = new Qe();
    R.setAttribute("position", new $e(b, _)), R.setAttribute("uv", new $e(E, g)), R.setAttribute("faceIndex", new $e(y, u)), t.push(R), s > fi && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Ga(i, t, e) {
  const n = new Xn(i, t, e);
  return n.texture.mapping = Ws, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Es(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function Nf(i, t, e) {
  const n = new Float32Array(Hn), s = new L(0, 1, 0);
  return new Pn({
    name: "SphericalGaussianBlur",
    defines: {
      n: Hn,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: Wo(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: wn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Va() {
  return new Pn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Wo(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: wn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Wa() {
  return new Pn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Wo(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: wn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Wo() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function Ff(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === Yr || l === Zr, h = l === Si || l === yi;
      if (c || h) {
        let p = t.get(a);
        const f = p !== void 0 ? p.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== f)
          return e === null && (e = new Ha(i)), p = c ? e.fromEquirectangular(a, p) : e.fromCubemap(a, p), p.texture.pmremVersion = a.pmremVersion, t.set(a, p), p.texture;
        if (p !== void 0)
          return p.texture;
        {
          const m = a.image;
          return c && m && m.height > 0 || h && m && s(m) ? (e === null && (e = new Ha(i)), p = c ? e.fromEquirectangular(a) : e.fromCubemap(a), p.texture.pmremVersion = a.pmremVersion, t.set(a, p), a.addEventListener("dispose", r), p.texture) : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++)
      a[h] !== void 0 && l++;
    return l === c;
  }
  function r(a) {
    const l = a.target;
    l.removeEventListener("dispose", r);
    const c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function Of(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return t[n] = s, s;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const s = e(n);
      return s === null && _i("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Bf(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(p) {
    const f = p.target;
    f.index !== null && t.remove(f.index);
    for (const d in f.attributes)
      t.remove(f.attributes[d]);
    f.removeEventListener("dispose", o), delete s[f.id];
    const m = r.get(f);
    m && (t.remove(m), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, e.memory.geometries--;
  }
  function a(p, f) {
    return s[f.id] === !0 || (f.addEventListener("dispose", o), s[f.id] = !0, e.memory.geometries++), f;
  }
  function l(p) {
    const f = p.attributes;
    for (const m in f)
      t.update(f[m], i.ARRAY_BUFFER);
  }
  function c(p) {
    const f = [], m = p.index, d = p.attributes.position;
    let _ = 0;
    if (m !== null) {
      const b = m.array;
      _ = m.version;
      for (let E = 0, y = b.length; E < y; E += 3) {
        const R = b[E + 0], w = b[E + 1], A = b[E + 2];
        f.push(R, w, w, A, A, R);
      }
    } else if (d !== void 0) {
      const b = d.array;
      _ = d.version;
      for (let E = 0, y = b.length / 3 - 1; E < y; E += 3) {
        const R = E + 0, w = E + 1, A = E + 2;
        f.push(R, w, w, A, A, R);
      }
    } else
      return;
    const g = new (Oc(f) ? Hc : zc)(f, 1);
    g.version = _;
    const u = r.get(p);
    u && t.remove(u), r.set(p, g);
  }
  function h(p) {
    const f = r.get(p);
    if (f) {
      const m = p.index;
      m !== null && f.version < m.version && c(p);
    } else
      c(p);
    return r.get(p);
  }
  return {
    get: a,
    update: l,
    getWireframeAttribute: h
  };
}
function kf(i, t, e) {
  let n;
  function s(f) {
    n = f;
  }
  let r, o;
  function a(f) {
    r = f.type, o = f.bytesPerElement;
  }
  function l(f, m) {
    i.drawElements(n, m, r, f * o), e.update(m, n, 1);
  }
  function c(f, m, d) {
    d !== 0 && (i.drawElementsInstanced(n, m, r, f * o, d), e.update(m, n, d));
  }
  function h(f, m, d) {
    if (d === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, m, 0, r, f, 0, d);
    let g = 0;
    for (let u = 0; u < d; u++)
      g += m[u];
    e.update(g, n, 1);
  }
  function p(f, m, d, _) {
    if (d === 0) return;
    const g = t.get("WEBGL_multi_draw");
    if (g === null)
      for (let u = 0; u < f.length; u++)
        c(f[u] / o, m[u], _[u]);
    else {
      g.multiDrawElementsInstancedWEBGL(n, m, 0, r, f, 0, _, 0, d);
      let u = 0;
      for (let b = 0; b < d; b++)
        u += m[b] * _[b];
      e.update(u, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = p;
}
function zf(i) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, o, a) {
    switch (e.calls++, o) {
      case i.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i.LINES:
        e.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * r;
        break;
      case i.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function Hf(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new ce();
  function r(o, a, l) {
    const c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, p = h !== void 0 ? h.length : 0;
    let f = n.get(a);
    if (f === void 0 || f.count !== p) {
      let S = function() {
        A.dispose(), n.delete(a), a.removeEventListener("dispose", S);
      };
      f !== void 0 && f.texture.dispose();
      const m = a.morphAttributes.position !== void 0, d = a.morphAttributes.normal !== void 0, _ = a.morphAttributes.color !== void 0, g = a.morphAttributes.position || [], u = a.morphAttributes.normal || [], b = a.morphAttributes.color || [];
      let E = 0;
      m === !0 && (E = 1), d === !0 && (E = 2), _ === !0 && (E = 3);
      let y = a.attributes.position.count * E, R = 1;
      y > t.maxTextureSize && (R = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize);
      const w = new Float32Array(y * R * 4 * p), A = new Bc(w, y, R, p);
      A.type = nn, A.needsUpdate = !0;
      const P = E * 4;
      for (let x = 0; x < p; x++) {
        const C = g[x], z = u[x], F = b[x], B = y * R * 4 * x;
        for (let W = 0; W < C.count; W++) {
          const k = W * P;
          m === !0 && (s.fromBufferAttribute(C, W), w[B + k + 0] = s.x, w[B + k + 1] = s.y, w[B + k + 2] = s.z, w[B + k + 3] = 0), d === !0 && (s.fromBufferAttribute(z, W), w[B + k + 4] = s.x, w[B + k + 5] = s.y, w[B + k + 6] = s.z, w[B + k + 7] = 0), _ === !0 && (s.fromBufferAttribute(F, W), w[B + k + 8] = s.x, w[B + k + 9] = s.y, w[B + k + 10] = s.z, w[B + k + 11] = F.itemSize === 4 ? s.w : 1);
        }
      }
      f = {
        count: p,
        texture: A,
        size: new kt(y, R)
      }, n.set(a, f), a.addEventListener("dispose", S);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let m = 0;
      for (let _ = 0; _ < c.length; _++)
        m += c[_];
      const d = a.morphTargetsRelative ? 1 : 1 - m;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", d), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", f.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return {
    update: r
  };
}
function Gf(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, p = t.get(l, h);
    if (s.get(p) !== c && (t.update(p), s.set(p, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), s.get(l) !== c && (e.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const f = l.skeleton;
      s.get(f) !== c && (f.update(), s.set(f, c));
    }
    return p;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return {
    update: r,
    dispose: o
  };
}
const jc = /* @__PURE__ */ new Ce(), Xa = /* @__PURE__ */ new Xc(1, 1), Kc = /* @__PURE__ */ new Bc(), $c = /* @__PURE__ */ new uh(), Jc = /* @__PURE__ */ new Wc(), qa = [], Ya = [], Za = new Float32Array(16), ja = new Float32Array(9), Ka = new Float32Array(4);
function Ai(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = qa[s];
  if (r === void 0 && (r = new Float32Array(s), qa[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, i[o].toArray(r, a);
  }
  return r;
}
function _e(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function ve(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function Zs(i, t) {
  let e = Ya[t];
  e === void 0 && (e = new Int32Array(t), Ya[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function Vf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function Wf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (_e(e, t)) return;
    i.uniform2fv(this.addr, t), ve(e, t);
  }
}
function Xf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (_e(e, t)) return;
    i.uniform3fv(this.addr, t), ve(e, t);
  }
}
function qf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (_e(e, t)) return;
    i.uniform4fv(this.addr, t), ve(e, t);
  }
}
function Yf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (_e(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), ve(e, t);
  } else {
    if (_e(e, n)) return;
    Ka.set(n), i.uniformMatrix2fv(this.addr, !1, Ka), ve(e, n);
  }
}
function Zf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (_e(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), ve(e, t);
  } else {
    if (_e(e, n)) return;
    ja.set(n), i.uniformMatrix3fv(this.addr, !1, ja), ve(e, n);
  }
}
function jf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (_e(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), ve(e, t);
  } else {
    if (_e(e, n)) return;
    Za.set(n), i.uniformMatrix4fv(this.addr, !1, Za), ve(e, n);
  }
}
function Kf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function $f(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (_e(e, t)) return;
    i.uniform2iv(this.addr, t), ve(e, t);
  }
}
function Jf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (_e(e, t)) return;
    i.uniform3iv(this.addr, t), ve(e, t);
  }
}
function Qf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (_e(e, t)) return;
    i.uniform4iv(this.addr, t), ve(e, t);
  }
}
function tp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function ep(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (_e(e, t)) return;
    i.uniform2uiv(this.addr, t), ve(e, t);
  }
}
function np(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (_e(e, t)) return;
    i.uniform3uiv(this.addr, t), ve(e, t);
  }
}
function ip(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (_e(e, t)) return;
    i.uniform4uiv(this.addr, t), ve(e, t);
  }
}
function sp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (Xa.compareFunction = Fc, r = Xa) : r = jc, e.setTexture2D(t || r, s);
}
function rp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || $c, s);
}
function op(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || Jc, s);
}
function ap(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || Kc, s);
}
function cp(i) {
  switch (i) {
    case 5126:
      return Vf;
    // FLOAT
    case 35664:
      return Wf;
    // _VEC2
    case 35665:
      return Xf;
    // _VEC3
    case 35666:
      return qf;
    // _VEC4
    case 35674:
      return Yf;
    // _MAT2
    case 35675:
      return Zf;
    // _MAT3
    case 35676:
      return jf;
    // _MAT4
    case 5124:
    case 35670:
      return Kf;
    // INT, BOOL
    case 35667:
    case 35671:
      return $f;
    // _VEC2
    case 35668:
    case 35672:
      return Jf;
    // _VEC3
    case 35669:
    case 35673:
      return Qf;
    // _VEC4
    case 5125:
      return tp;
    // UINT
    case 36294:
      return ep;
    // _VEC2
    case 36295:
      return np;
    // _VEC3
    case 36296:
      return ip;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return sp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return rp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return op;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return ap;
  }
}
function lp(i, t) {
  i.uniform1fv(this.addr, t);
}
function hp(i, t) {
  const e = Ai(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function up(i, t) {
  const e = Ai(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function dp(i, t) {
  const e = Ai(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function fp(i, t) {
  const e = Ai(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function pp(i, t) {
  const e = Ai(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function mp(i, t) {
  const e = Ai(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function gp(i, t) {
  i.uniform1iv(this.addr, t);
}
function _p(i, t) {
  i.uniform2iv(this.addr, t);
}
function vp(i, t) {
  i.uniform3iv(this.addr, t);
}
function xp(i, t) {
  i.uniform4iv(this.addr, t);
}
function Mp(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Sp(i, t) {
  i.uniform2uiv(this.addr, t);
}
function yp(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Ep(i, t) {
  i.uniform4uiv(this.addr, t);
}
function bp(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  _e(n, r) || (i.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2D(t[o] || jc, r[o]);
}
function Tp(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  _e(n, r) || (i.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture3D(t[o] || $c, r[o]);
}
function wp(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  _e(n, r) || (i.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTextureCube(t[o] || Jc, r[o]);
}
function Ap(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  _e(n, r) || (i.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2DArray(t[o] || Kc, r[o]);
}
function Rp(i) {
  switch (i) {
    case 5126:
      return lp;
    // FLOAT
    case 35664:
      return hp;
    // _VEC2
    case 35665:
      return up;
    // _VEC3
    case 35666:
      return dp;
    // _VEC4
    case 35674:
      return fp;
    // _MAT2
    case 35675:
      return pp;
    // _MAT3
    case 35676:
      return mp;
    // _MAT4
    case 5124:
    case 35670:
      return gp;
    // INT, BOOL
    case 35667:
    case 35671:
      return _p;
    // _VEC2
    case 35668:
    case 35672:
      return vp;
    // _VEC3
    case 35669:
    case 35673:
      return xp;
    // _VEC4
    case 5125:
      return Mp;
    // UINT
    case 36294:
      return Sp;
    // _VEC2
    case 36295:
      return yp;
    // _VEC3
    case 36296:
      return Ep;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return bp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Tp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return wp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Ap;
  }
}
class Cp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = cp(e.type);
  }
}
class Pp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Rp(e.type);
  }
}
class Dp {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      const a = s[r];
      a.setValue(t, e[a.id], n);
    }
  }
}
const Ir = /(\w+)(\])?(\[|\.)?/g;
function $a(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function Lp(i, t, e) {
  const n = i.name, s = n.length;
  for (Ir.lastIndex = 0; ; ) {
    const r = Ir.exec(n), o = Ir.lastIndex;
    let a = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === s) {
      $a(e, c === void 0 ? new Cp(a, i, t) : new Pp(a, i, t));
      break;
    } else {
      let p = e.map[a];
      p === void 0 && (p = new Dp(a), $a(e, p)), e = p;
    }
  }
}
class Bs {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name);
      Lp(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      const a = e[r], l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(t, l.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function Ja(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const Ip = 37297;
let Up = 0;
function Np(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const Qa = /* @__PURE__ */ new Gt();
function Fp(i) {
  te._getMatrix(Qa, te.workingColorSpace, i);
  const t = `mat3( ${Qa.elements.map((e) => e.toFixed(4))} )`;
  switch (te.getTransfer(i)) {
    case ks:
      return [t, "LinearTransferOETF"];
    case oe:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function tc(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + Np(i.getShaderSource(t), o);
  } else
    return s;
}
function Op(i, t) {
  const e = Fp(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Bp(i, t) {
  let e;
  switch (t) {
    case Fl:
      e = "Linear";
      break;
    case Ol:
      e = "Reinhard";
      break;
    case Bl:
      e = "Cineon";
      break;
    case kl:
      e = "ACESFilmic";
      break;
    case Hl:
      e = "AgX";
      break;
    case Gl:
      e = "Neutral";
      break;
    case zl:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const bs = /* @__PURE__ */ new L();
function kp() {
  te.getLuminanceCoefficients(bs);
  const i = bs.x.toFixed(4), t = bs.y.toFixed(4), e = bs.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function zp(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(zi).join(`
`);
}
function Hp(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Gp(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), o = r.name;
    let a = 1;
    r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), e[o] = {
      type: r.type,
      location: i.getAttribLocation(t, o),
      locationSize: a
    };
  }
  return e;
}
function zi(i) {
  return i !== "";
}
function ec(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function nc(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const Vp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ro(i) {
  return i.replace(Vp, Xp);
}
const Wp = /* @__PURE__ */ new Map();
function Xp(i, t) {
  let e = Vt[t];
  if (e === void 0) {
    const n = Wp.get(t);
    if (n !== void 0)
      e = Vt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return Ro(e);
}
const qp = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ic(i) {
  return i.replace(qp, Yp);
}
function Yp(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function sc(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Zp(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === Tc ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === ml ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === dn && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function jp(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case Si:
      case yi:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case Ws:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function Kp(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case yi:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function $p(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case wc:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Ul:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case Nl:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function Jp(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Qp(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const l = Zp(e), c = jp(e), h = Kp(e), p = $p(e), f = Jp(e), m = zp(e), d = Hp(r), _ = s.createProgram();
  let g, u, b = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (g = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    d
  ].filter(zi).join(`
`), g.length > 0 && (g += `
`), u = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    d
  ].filter(zi).join(`
`), u.length > 0 && (u += `
`)) : (g = [
    sc(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    d,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(zi).join(`
`), u = [
    sc(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    d,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + c : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + p : "",
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.dispersion ? "#define USE_DISPERSION" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== An ? "#define TONE_MAPPING" : "",
    e.toneMapping !== An ? Vt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== An ? Bp("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Vt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Op("linearToOutputTexel", e.outputColorSpace),
    kp(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(zi).join(`
`)), o = Ro(o), o = ec(o, e), o = nc(o, e), a = Ro(a), a = ec(a, e), a = nc(a, e), o = ic(o), a = ic(a), e.isRawShaderMaterial !== !0 && (b = `#version 300 es
`, g = [
    m,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + g, u = [
    "#define varying in",
    e.glslVersion === ra ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === ra ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + u);
  const E = b + g + o, y = b + u + a, R = Ja(s, s.VERTEX_SHADER, E), w = Ja(s, s.FRAGMENT_SHADER, y);
  s.attachShader(_, R), s.attachShader(_, w), e.index0AttributeName !== void 0 ? s.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(_, 0, "position"), s.linkProgram(_);
  function A(C) {
    if (i.debug.checkShaderErrors) {
      const z = s.getProgramInfoLog(_).trim(), F = s.getShaderInfoLog(R).trim(), B = s.getShaderInfoLog(w).trim();
      let W = !0, k = !0;
      if (s.getProgramParameter(_, s.LINK_STATUS) === !1)
        if (W = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, _, R, w);
        else {
          const Y = tc(s, R, "vertex"), O = tc(s, w, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(_, s.VALIDATE_STATUS) + `

Material Name: ` + C.name + `
Material Type: ` + C.type + `

Program Info Log: ` + z + `
` + Y + `
` + O
          );
        }
      else z !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", z) : (F === "" || B === "") && (k = !1);
      k && (C.diagnostics = {
        runnable: W,
        programLog: z,
        vertexShader: {
          log: F,
          prefix: g
        },
        fragmentShader: {
          log: B,
          prefix: u
        }
      });
    }
    s.deleteShader(R), s.deleteShader(w), P = new Bs(s, _), S = Gp(s, _);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && A(this), P;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && A(this), S;
  };
  let x = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return x === !1 && (x = s.getProgramParameter(_, Ip)), x;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Up++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = R, this.fragmentShader = w, this;
}
let tm = 0;
class em {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new nm(t), e.set(t, n)), n;
  }
}
class nm {
  constructor(t) {
    this.id = tm++, this.code = t, this.usedTimes = 0;
  }
}
function im(i, t, e, n, s, r, o) {
  const a = new Ho(), l = new em(), c = /* @__PURE__ */ new Set(), h = [], p = s.logarithmicDepthBuffer, f = s.vertexTextures;
  let m = s.precision;
  const d = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function _(S) {
    return c.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function g(S, x, C, z, F) {
    const B = z.fog, W = F.geometry, k = S.isMeshStandardMaterial ? z.environment : null, Y = (S.isMeshStandardMaterial ? e : t).get(S.envMap || k), O = Y && Y.mapping === Ws ? Y.image.height : null, tt = d[S.type];
    S.precision !== null && (m = s.getMaxPrecision(S.precision), m !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision, "not supported, using", m, "instead."));
    const dt = W.morphAttributes.position || W.morphAttributes.normal || W.morphAttributes.color, Tt = dt !== void 0 ? dt.length : 0;
    let Ot = 0;
    W.morphAttributes.position !== void 0 && (Ot = 1), W.morphAttributes.normal !== void 0 && (Ot = 2), W.morphAttributes.color !== void 0 && (Ot = 3);
    let Jt, q, ot, yt;
    if (tt) {
      const ie = tn[tt];
      Jt = ie.vertexShader, q = ie.fragmentShader;
    } else
      Jt = S.vertexShader, q = S.fragmentShader, l.update(S), ot = l.getVertexShaderID(S), yt = l.getFragmentShaderID(S);
    const ct = i.getRenderTarget(), Et = i.state.buffers.depth.getReversed(), at = F.isInstancedMesh === !0, Q = F.isBatchedMesh === !0, st = !!S.map, Wt = !!S.matcap, qt = !!Y, D = !!S.aoMap, de = !!S.lightMap, Yt = !!S.bumpMap, ne = !!S.normalMap, bt = !!S.displacementMap, Kt = !!S.emissiveMap, Pt = !!S.metalnessMap, zt = !!S.roughnessMap, Zt = S.anisotropy > 0, T = S.clearcoat > 0, v = S.dispersion > 0, H = S.iridescence > 0, Z = S.sheen > 0, $ = S.transmission > 0, X = Zt && !!S.anisotropyMap, At = T && !!S.clearcoatMap, ft = T && !!S.clearcoatNormalMap, wt = T && !!S.clearcoatRoughnessMap, Rt = H && !!S.iridescenceMap, et = H && !!S.iridescenceThicknessMap, _t = Z && !!S.sheenColorMap, Ut = Z && !!S.sheenRoughnessMap, It = !!S.specularMap, lt = !!S.specularColorMap, Bt = !!S.specularIntensityMap, I = $ && !!S.transmissionMap, pt = $ && !!S.thicknessMap, nt = !!S.gradientMap, xt = !!S.alphaMap, it = S.alphaTest > 0, K = !!S.alphaHash, Mt = !!S.extensions;
    let Ht = An;
    S.toneMapped && (ct === null || ct.isXRRenderTarget === !0) && (Ht = i.toneMapping);
    const le = {
      shaderID: tt,
      shaderType: S.type,
      shaderName: S.name,
      vertexShader: Jt,
      fragmentShader: q,
      defines: S.defines,
      customVertexShaderID: ot,
      customFragmentShaderID: yt,
      isRawShaderMaterial: S.isRawShaderMaterial === !0,
      glslVersion: S.glslVersion,
      precision: m,
      batching: Q,
      batchingColor: Q && F._colorsTexture !== null,
      instancing: at,
      instancingColor: at && F.instanceColor !== null,
      instancingMorph: at && F.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: ct === null ? i.outputColorSpace : ct.isXRRenderTarget === !0 ? ct.texture.colorSpace : Ei,
      alphaToCoverage: !!S.alphaToCoverage,
      map: st,
      matcap: Wt,
      envMap: qt,
      envMapMode: qt && Y.mapping,
      envMapCubeUVHeight: O,
      aoMap: D,
      lightMap: de,
      bumpMap: Yt,
      normalMap: ne,
      displacementMap: f && bt,
      emissiveMap: Kt,
      normalMapObjectSpace: ne && S.normalMapType === ql,
      normalMapTangentSpace: ne && S.normalMapType === Nc,
      metalnessMap: Pt,
      roughnessMap: zt,
      anisotropy: Zt,
      anisotropyMap: X,
      clearcoat: T,
      clearcoatMap: At,
      clearcoatNormalMap: ft,
      clearcoatRoughnessMap: wt,
      dispersion: v,
      iridescence: H,
      iridescenceMap: Rt,
      iridescenceThicknessMap: et,
      sheen: Z,
      sheenColorMap: _t,
      sheenRoughnessMap: Ut,
      specularMap: It,
      specularColorMap: lt,
      specularIntensityMap: Bt,
      transmission: $,
      transmissionMap: I,
      thicknessMap: pt,
      gradientMap: nt,
      opaque: S.transparent === !1 && S.blending === gi && S.alphaToCoverage === !1,
      alphaMap: xt,
      alphaTest: it,
      alphaHash: K,
      combine: S.combine,
      //
      mapUv: st && _(S.map.channel),
      aoMapUv: D && _(S.aoMap.channel),
      lightMapUv: de && _(S.lightMap.channel),
      bumpMapUv: Yt && _(S.bumpMap.channel),
      normalMapUv: ne && _(S.normalMap.channel),
      displacementMapUv: bt && _(S.displacementMap.channel),
      emissiveMapUv: Kt && _(S.emissiveMap.channel),
      metalnessMapUv: Pt && _(S.metalnessMap.channel),
      roughnessMapUv: zt && _(S.roughnessMap.channel),
      anisotropyMapUv: X && _(S.anisotropyMap.channel),
      clearcoatMapUv: At && _(S.clearcoatMap.channel),
      clearcoatNormalMapUv: ft && _(S.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: wt && _(S.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Rt && _(S.iridescenceMap.channel),
      iridescenceThicknessMapUv: et && _(S.iridescenceThicknessMap.channel),
      sheenColorMapUv: _t && _(S.sheenColorMap.channel),
      sheenRoughnessMapUv: Ut && _(S.sheenRoughnessMap.channel),
      specularMapUv: It && _(S.specularMap.channel),
      specularColorMapUv: lt && _(S.specularColorMap.channel),
      specularIntensityMapUv: Bt && _(S.specularIntensityMap.channel),
      transmissionMapUv: I && _(S.transmissionMap.channel),
      thicknessMapUv: pt && _(S.thicknessMap.channel),
      alphaMapUv: xt && _(S.alphaMap.channel),
      //
      vertexTangents: !!W.attributes.tangent && (ne || Zt),
      vertexColors: S.vertexColors,
      vertexAlphas: S.vertexColors === !0 && !!W.attributes.color && W.attributes.color.itemSize === 4,
      pointsUvs: F.isPoints === !0 && !!W.attributes.uv && (st || xt),
      fog: !!B,
      useFog: S.fog === !0,
      fogExp2: !!B && B.isFogExp2,
      flatShading: S.flatShading === !0,
      sizeAttenuation: S.sizeAttenuation === !0,
      logarithmicDepthBuffer: p,
      reverseDepthBuffer: Et,
      skinning: F.isSkinnedMesh === !0,
      morphTargets: W.morphAttributes.position !== void 0,
      morphNormals: W.morphAttributes.normal !== void 0,
      morphColors: W.morphAttributes.color !== void 0,
      morphTargetsCount: Tt,
      morphTextureStride: Ot,
      numDirLights: x.directional.length,
      numPointLights: x.point.length,
      numSpotLights: x.spot.length,
      numSpotLightMaps: x.spotLightMap.length,
      numRectAreaLights: x.rectArea.length,
      numHemiLights: x.hemi.length,
      numDirLightShadows: x.directionalShadowMap.length,
      numPointLightShadows: x.pointShadowMap.length,
      numSpotLightShadows: x.spotShadowMap.length,
      numSpotLightShadowsWithMaps: x.numSpotLightShadowsWithMaps,
      numLightProbes: x.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: S.dithering,
      shadowMapEnabled: i.shadowMap.enabled && C.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: Ht,
      decodeVideoTexture: st && S.map.isVideoTexture === !0 && te.getTransfer(S.map.colorSpace) === oe,
      decodeVideoTextureEmissive: Kt && S.emissiveMap.isVideoTexture === !0 && te.getTransfer(S.emissiveMap.colorSpace) === oe,
      premultipliedAlpha: S.premultipliedAlpha,
      doubleSided: S.side === pn,
      flipSided: S.side === Ie,
      useDepthPacking: S.depthPacking >= 0,
      depthPacking: S.depthPacking || 0,
      index0AttributeName: S.index0AttributeName,
      extensionClipCullDistance: Mt && S.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Mt && S.extensions.multiDraw === !0 || Q) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: S.customProgramCacheKey()
    };
    return le.vertexUv1s = c.has(1), le.vertexUv2s = c.has(2), le.vertexUv3s = c.has(3), c.clear(), le;
  }
  function u(S) {
    const x = [];
    if (S.shaderID ? x.push(S.shaderID) : (x.push(S.customVertexShaderID), x.push(S.customFragmentShaderID)), S.defines !== void 0)
      for (const C in S.defines)
        x.push(C), x.push(S.defines[C]);
    return S.isRawShaderMaterial === !1 && (b(x, S), E(x, S), x.push(i.outputColorSpace)), x.push(S.customProgramCacheKey), x.join();
  }
  function b(S, x) {
    S.push(x.precision), S.push(x.outputColorSpace), S.push(x.envMapMode), S.push(x.envMapCubeUVHeight), S.push(x.mapUv), S.push(x.alphaMapUv), S.push(x.lightMapUv), S.push(x.aoMapUv), S.push(x.bumpMapUv), S.push(x.normalMapUv), S.push(x.displacementMapUv), S.push(x.emissiveMapUv), S.push(x.metalnessMapUv), S.push(x.roughnessMapUv), S.push(x.anisotropyMapUv), S.push(x.clearcoatMapUv), S.push(x.clearcoatNormalMapUv), S.push(x.clearcoatRoughnessMapUv), S.push(x.iridescenceMapUv), S.push(x.iridescenceThicknessMapUv), S.push(x.sheenColorMapUv), S.push(x.sheenRoughnessMapUv), S.push(x.specularMapUv), S.push(x.specularColorMapUv), S.push(x.specularIntensityMapUv), S.push(x.transmissionMapUv), S.push(x.thicknessMapUv), S.push(x.combine), S.push(x.fogExp2), S.push(x.sizeAttenuation), S.push(x.morphTargetsCount), S.push(x.morphAttributeCount), S.push(x.numDirLights), S.push(x.numPointLights), S.push(x.numSpotLights), S.push(x.numSpotLightMaps), S.push(x.numHemiLights), S.push(x.numRectAreaLights), S.push(x.numDirLightShadows), S.push(x.numPointLightShadows), S.push(x.numSpotLightShadows), S.push(x.numSpotLightShadowsWithMaps), S.push(x.numLightProbes), S.push(x.shadowMapType), S.push(x.toneMapping), S.push(x.numClippingPlanes), S.push(x.numClipIntersection), S.push(x.depthPacking);
  }
  function E(S, x) {
    a.disableAll(), x.supportsVertexTextures && a.enable(0), x.instancing && a.enable(1), x.instancingColor && a.enable(2), x.instancingMorph && a.enable(3), x.matcap && a.enable(4), x.envMap && a.enable(5), x.normalMapObjectSpace && a.enable(6), x.normalMapTangentSpace && a.enable(7), x.clearcoat && a.enable(8), x.iridescence && a.enable(9), x.alphaTest && a.enable(10), x.vertexColors && a.enable(11), x.vertexAlphas && a.enable(12), x.vertexUv1s && a.enable(13), x.vertexUv2s && a.enable(14), x.vertexUv3s && a.enable(15), x.vertexTangents && a.enable(16), x.anisotropy && a.enable(17), x.alphaHash && a.enable(18), x.batching && a.enable(19), x.dispersion && a.enable(20), x.batchingColor && a.enable(21), S.push(a.mask), a.disableAll(), x.fog && a.enable(0), x.useFog && a.enable(1), x.flatShading && a.enable(2), x.logarithmicDepthBuffer && a.enable(3), x.reverseDepthBuffer && a.enable(4), x.skinning && a.enable(5), x.morphTargets && a.enable(6), x.morphNormals && a.enable(7), x.morphColors && a.enable(8), x.premultipliedAlpha && a.enable(9), x.shadowMapEnabled && a.enable(10), x.doubleSided && a.enable(11), x.flipSided && a.enable(12), x.useDepthPacking && a.enable(13), x.dithering && a.enable(14), x.transmission && a.enable(15), x.sheen && a.enable(16), x.opaque && a.enable(17), x.pointsUvs && a.enable(18), x.decodeVideoTexture && a.enable(19), x.decodeVideoTextureEmissive && a.enable(20), x.alphaToCoverage && a.enable(21), S.push(a.mask);
  }
  function y(S) {
    const x = d[S.type];
    let C;
    if (x) {
      const z = tn[x];
      C = bh.clone(z.uniforms);
    } else
      C = S.uniforms;
    return C;
  }
  function R(S, x) {
    let C;
    for (let z = 0, F = h.length; z < F; z++) {
      const B = h[z];
      if (B.cacheKey === x) {
        C = B, ++C.usedTimes;
        break;
      }
    }
    return C === void 0 && (C = new Qp(i, x, S, r), h.push(C)), C;
  }
  function w(S) {
    if (--S.usedTimes === 0) {
      const x = h.indexOf(S);
      h[x] = h[h.length - 1], h.pop(), S.destroy();
    }
  }
  function A(S) {
    l.remove(S);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: g,
    getProgramCacheKey: u,
    getUniforms: y,
    acquireProgram: R,
    releaseProgram: w,
    releaseShaderCache: A,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function sm() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, l) {
    i.get(o)[a] = l;
  }
  function r() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: s,
    dispose: r
  };
}
function rm(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function rc(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function oc() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function o(p, f, m, d, _, g) {
    let u = i[t];
    return u === void 0 ? (u = {
      id: p.id,
      object: p,
      geometry: f,
      material: m,
      groupOrder: d,
      renderOrder: p.renderOrder,
      z: _,
      group: g
    }, i[t] = u) : (u.id = p.id, u.object = p, u.geometry = f, u.material = m, u.groupOrder = d, u.renderOrder = p.renderOrder, u.z = _, u.group = g), t++, u;
  }
  function a(p, f, m, d, _, g) {
    const u = o(p, f, m, d, _, g);
    m.transmission > 0 ? n.push(u) : m.transparent === !0 ? s.push(u) : e.push(u);
  }
  function l(p, f, m, d, _, g) {
    const u = o(p, f, m, d, _, g);
    m.transmission > 0 ? n.unshift(u) : m.transparent === !0 ? s.unshift(u) : e.unshift(u);
  }
  function c(p, f) {
    e.length > 1 && e.sort(p || rm), n.length > 1 && n.sort(f || rc), s.length > 1 && s.sort(f || rc);
  }
  function h() {
    for (let p = t, f = i.length; p < f; p++) {
      const m = i[p];
      if (m.id === null) break;
      m.id = null, m.object = null, m.geometry = null, m.material = null, m.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: l,
    finish: h,
    sort: c
  };
}
function om() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let o;
    return r === void 0 ? (o = new oc(), i.set(n, [o])) : s >= r.length ? (o = new oc(), r.push(o)) : o = r[s], o;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function am() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new L(),
            color: new Lt()
          };
          break;
        case "SpotLight":
          e = {
            position: new L(),
            direction: new L(),
            color: new Lt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new L(),
            color: new Lt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new L(),
            skyColor: new Lt(),
            groundColor: new Lt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Lt(),
            position: new L(),
            halfWidth: new L(),
            halfHeight: new L()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function cm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new kt()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new kt()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new kt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let lm = 0;
function hm(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function um(i) {
  const t = new am(), e = cm(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) n.probe.push(new L());
  const s = new L(), r = new re(), o = new re();
  function a(c) {
    let h = 0, p = 0, f = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let m = 0, d = 0, _ = 0, g = 0, u = 0, b = 0, E = 0, y = 0, R = 0, w = 0, A = 0;
    c.sort(hm);
    for (let S = 0, x = c.length; S < x; S++) {
      const C = c[S], z = C.color, F = C.intensity, B = C.distance, W = C.shadow && C.shadow.map ? C.shadow.map.texture : null;
      if (C.isAmbientLight)
        h += z.r * F, p += z.g * F, f += z.b * F;
      else if (C.isLightProbe) {
        for (let k = 0; k < 9; k++)
          n.probe[k].addScaledVector(C.sh.coefficients[k], F);
        A++;
      } else if (C.isDirectionalLight) {
        const k = t.get(C);
        if (k.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow) {
          const Y = C.shadow, O = e.get(C);
          O.shadowIntensity = Y.intensity, O.shadowBias = Y.bias, O.shadowNormalBias = Y.normalBias, O.shadowRadius = Y.radius, O.shadowMapSize = Y.mapSize, n.directionalShadow[m] = O, n.directionalShadowMap[m] = W, n.directionalShadowMatrix[m] = C.shadow.matrix, b++;
        }
        n.directional[m] = k, m++;
      } else if (C.isSpotLight) {
        const k = t.get(C);
        k.position.setFromMatrixPosition(C.matrixWorld), k.color.copy(z).multiplyScalar(F), k.distance = B, k.coneCos = Math.cos(C.angle), k.penumbraCos = Math.cos(C.angle * (1 - C.penumbra)), k.decay = C.decay, n.spot[_] = k;
        const Y = C.shadow;
        if (C.map && (n.spotLightMap[R] = C.map, R++, Y.updateMatrices(C), C.castShadow && w++), n.spotLightMatrix[_] = Y.matrix, C.castShadow) {
          const O = e.get(C);
          O.shadowIntensity = Y.intensity, O.shadowBias = Y.bias, O.shadowNormalBias = Y.normalBias, O.shadowRadius = Y.radius, O.shadowMapSize = Y.mapSize, n.spotShadow[_] = O, n.spotShadowMap[_] = W, y++;
        }
        _++;
      } else if (C.isRectAreaLight) {
        const k = t.get(C);
        k.color.copy(z).multiplyScalar(F), k.halfWidth.set(C.width * 0.5, 0, 0), k.halfHeight.set(0, C.height * 0.5, 0), n.rectArea[g] = k, g++;
      } else if (C.isPointLight) {
        const k = t.get(C);
        if (k.color.copy(C.color).multiplyScalar(C.intensity), k.distance = C.distance, k.decay = C.decay, C.castShadow) {
          const Y = C.shadow, O = e.get(C);
          O.shadowIntensity = Y.intensity, O.shadowBias = Y.bias, O.shadowNormalBias = Y.normalBias, O.shadowRadius = Y.radius, O.shadowMapSize = Y.mapSize, O.shadowCameraNear = Y.camera.near, O.shadowCameraFar = Y.camera.far, n.pointShadow[d] = O, n.pointShadowMap[d] = W, n.pointShadowMatrix[d] = C.shadow.matrix, E++;
        }
        n.point[d] = k, d++;
      } else if (C.isHemisphereLight) {
        const k = t.get(C);
        k.skyColor.copy(C.color).multiplyScalar(F), k.groundColor.copy(C.groundColor).multiplyScalar(F), n.hemi[u] = k, u++;
      }
    }
    g > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = ht.LTC_FLOAT_1, n.rectAreaLTC2 = ht.LTC_FLOAT_2) : (n.rectAreaLTC1 = ht.LTC_HALF_1, n.rectAreaLTC2 = ht.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = p, n.ambient[2] = f;
    const P = n.hash;
    (P.directionalLength !== m || P.pointLength !== d || P.spotLength !== _ || P.rectAreaLength !== g || P.hemiLength !== u || P.numDirectionalShadows !== b || P.numPointShadows !== E || P.numSpotShadows !== y || P.numSpotMaps !== R || P.numLightProbes !== A) && (n.directional.length = m, n.spot.length = _, n.rectArea.length = g, n.point.length = d, n.hemi.length = u, n.directionalShadow.length = b, n.directionalShadowMap.length = b, n.pointShadow.length = E, n.pointShadowMap.length = E, n.spotShadow.length = y, n.spotShadowMap.length = y, n.directionalShadowMatrix.length = b, n.pointShadowMatrix.length = E, n.spotLightMatrix.length = y + R - w, n.spotLightMap.length = R, n.numSpotLightShadowsWithMaps = w, n.numLightProbes = A, P.directionalLength = m, P.pointLength = d, P.spotLength = _, P.rectAreaLength = g, P.hemiLength = u, P.numDirectionalShadows = b, P.numPointShadows = E, P.numSpotShadows = y, P.numSpotMaps = R, P.numLightProbes = A, n.version = lm++);
  }
  function l(c, h) {
    let p = 0, f = 0, m = 0, d = 0, _ = 0;
    const g = h.matrixWorldInverse;
    for (let u = 0, b = c.length; u < b; u++) {
      const E = c[u];
      if (E.isDirectionalLight) {
        const y = n.directional[p];
        y.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(g), p++;
      } else if (E.isSpotLight) {
        const y = n.spot[m];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(g), y.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(g), m++;
      } else if (E.isRectAreaLight) {
        const y = n.rectArea[d];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(g), o.identity(), r.copy(E.matrixWorld), r.premultiply(g), o.extractRotation(r), y.halfWidth.set(E.width * 0.5, 0, 0), y.halfHeight.set(0, E.height * 0.5, 0), y.halfWidth.applyMatrix4(o), y.halfHeight.applyMatrix4(o), d++;
      } else if (E.isPointLight) {
        const y = n.point[f];
        y.position.setFromMatrixPosition(E.matrixWorld), y.position.applyMatrix4(g), f++;
      } else if (E.isHemisphereLight) {
        const y = n.hemi[_];
        y.direction.setFromMatrixPosition(E.matrixWorld), y.direction.transformDirection(g), _++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: n
  };
}
function ac(i) {
  const t = new um(i), e = [], n = [];
  function s(h) {
    c.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  const c = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: s,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: r,
    pushShadow: o
  };
}
function dm(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const o = t.get(s);
    let a;
    return o === void 0 ? (a = new ac(i), t.set(s, [a])) : r >= o.length ? (a = new ac(i), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
const fm = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, pm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function mm(i, t, e) {
  let n = new Go();
  const s = new kt(), r = new kt(), o = new ce(), a = new Fh({ depthPacking: Xl }), l = new Oh(), c = {}, h = e.maxTextureSize, p = { [Rn]: Ie, [Ie]: Rn, [pn]: pn }, f = new Pn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new kt() },
      radius: { value: 4 }
    },
    vertexShader: fm,
    fragmentShader: pm
  }), m = f.clone();
  m.defines.HORIZONTAL_PASS = 1;
  const d = new Qe();
  d.setAttribute(
    "position",
    new $e(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const _ = new j(d, f), g = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Tc;
  let u = this.type;
  this.render = function(w, A, P) {
    if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || w.length === 0) return;
    const S = i.getRenderTarget(), x = i.getActiveCubeFace(), C = i.getActiveMipmapLevel(), z = i.state;
    z.setBlending(wn), z.buffers.color.setClear(1, 1, 1, 1), z.buffers.depth.setTest(!0), z.setScissorTest(!1);
    const F = u !== dn && this.type === dn, B = u === dn && this.type !== dn;
    for (let W = 0, k = w.length; W < k; W++) {
      const Y = w[W], O = Y.shadow;
      if (O === void 0) {
        console.warn("THREE.WebGLShadowMap:", Y, "has no shadow.");
        continue;
      }
      if (O.autoUpdate === !1 && O.needsUpdate === !1) continue;
      s.copy(O.mapSize);
      const tt = O.getFrameExtents();
      if (s.multiply(tt), r.copy(O.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / tt.x), s.x = r.x * tt.x, O.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / tt.y), s.y = r.y * tt.y, O.mapSize.y = r.y)), O.map === null || F === !0 || B === !0) {
        const Tt = this.type !== dn ? { minFilter: Be, magFilter: Be } : {};
        O.map !== null && O.map.dispose(), O.map = new Xn(s.x, s.y, Tt), O.map.texture.name = Y.name + ".shadowMap", O.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(O.map), i.clear();
      const dt = O.getViewportCount();
      for (let Tt = 0; Tt < dt; Tt++) {
        const Ot = O.getViewport(Tt);
        o.set(
          r.x * Ot.x,
          r.y * Ot.y,
          r.x * Ot.z,
          r.y * Ot.w
        ), z.viewport(o), O.updateMatrices(Y, Tt), n = O.getFrustum(), y(A, P, O.camera, Y, this.type);
      }
      O.isPointLightShadow !== !0 && this.type === dn && b(O, P), O.needsUpdate = !1;
    }
    u = this.type, g.needsUpdate = !1, i.setRenderTarget(S, x, C);
  };
  function b(w, A) {
    const P = t.update(_);
    f.defines.VSM_SAMPLES !== w.blurSamples && (f.defines.VSM_SAMPLES = w.blurSamples, m.defines.VSM_SAMPLES = w.blurSamples, f.needsUpdate = !0, m.needsUpdate = !0), w.mapPass === null && (w.mapPass = new Xn(s.x, s.y)), f.uniforms.shadow_pass.value = w.map.texture, f.uniforms.resolution.value = w.mapSize, f.uniforms.radius.value = w.radius, i.setRenderTarget(w.mapPass), i.clear(), i.renderBufferDirect(A, null, P, f, _, null), m.uniforms.shadow_pass.value = w.mapPass.texture, m.uniforms.resolution.value = w.mapSize, m.uniforms.radius.value = w.radius, i.setRenderTarget(w.map), i.clear(), i.renderBufferDirect(A, null, P, m, _, null);
  }
  function E(w, A, P, S) {
    let x = null;
    const C = P.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
    if (C !== void 0)
      x = C;
    else if (x = P.isPointLight === !0 ? l : a, i.localClippingEnabled && A.clipShadows === !0 && Array.isArray(A.clippingPlanes) && A.clippingPlanes.length !== 0 || A.displacementMap && A.displacementScale !== 0 || A.alphaMap && A.alphaTest > 0 || A.map && A.alphaTest > 0 || A.alphaToCoverage === !0) {
      const z = x.uuid, F = A.uuid;
      let B = c[z];
      B === void 0 && (B = {}, c[z] = B);
      let W = B[F];
      W === void 0 && (W = x.clone(), B[F] = W, A.addEventListener("dispose", R)), x = W;
    }
    if (x.visible = A.visible, x.wireframe = A.wireframe, S === dn ? x.side = A.shadowSide !== null ? A.shadowSide : A.side : x.side = A.shadowSide !== null ? A.shadowSide : p[A.side], x.alphaMap = A.alphaMap, x.alphaTest = A.alphaToCoverage === !0 ? 0.5 : A.alphaTest, x.map = A.map, x.clipShadows = A.clipShadows, x.clippingPlanes = A.clippingPlanes, x.clipIntersection = A.clipIntersection, x.displacementMap = A.displacementMap, x.displacementScale = A.displacementScale, x.displacementBias = A.displacementBias, x.wireframeLinewidth = A.wireframeLinewidth, x.linewidth = A.linewidth, P.isPointLight === !0 && x.isMeshDistanceMaterial === !0) {
      const z = i.properties.get(x);
      z.light = P;
    }
    return x;
  }
  function y(w, A, P, S, x) {
    if (w.visible === !1) return;
    if (w.layers.test(A.layers) && (w.isMesh || w.isLine || w.isPoints) && (w.castShadow || w.receiveShadow && x === dn) && (!w.frustumCulled || n.intersectsObject(w))) {
      w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, w.matrixWorld);
      const F = t.update(w), B = w.material;
      if (Array.isArray(B)) {
        const W = F.groups;
        for (let k = 0, Y = W.length; k < Y; k++) {
          const O = W[k], tt = B[O.materialIndex];
          if (tt && tt.visible) {
            const dt = E(w, tt, S, x);
            w.onBeforeShadow(i, w, A, P, F, dt, O), i.renderBufferDirect(P, null, F, dt, w, O), w.onAfterShadow(i, w, A, P, F, dt, O);
          }
        }
      } else if (B.visible) {
        const W = E(w, B, S, x);
        w.onBeforeShadow(i, w, A, P, F, W, null), i.renderBufferDirect(P, null, F, W, w, null), w.onAfterShadow(i, w, A, P, F, W, null);
      }
    }
    const z = w.children;
    for (let F = 0, B = z.length; F < B; F++)
      y(z[F], A, P, S, x);
  }
  function R(w) {
    w.target.removeEventListener("dispose", R);
    for (const P in c) {
      const S = c[P], x = w.target.uuid;
      x in S && (S[x].dispose(), delete S[x]);
    }
  }
}
const gm = {
  [zr]: Hr,
  [Gr]: Xr,
  [Vr]: qr,
  [Mi]: Wr,
  [Hr]: zr,
  [Xr]: Gr,
  [qr]: Vr,
  [Wr]: Mi
};
function _m(i, t) {
  function e() {
    let I = !1;
    const pt = new ce();
    let nt = null;
    const xt = new ce(0, 0, 0, 0);
    return {
      setMask: function(it) {
        nt !== it && !I && (i.colorMask(it, it, it, it), nt = it);
      },
      setLocked: function(it) {
        I = it;
      },
      setClear: function(it, K, Mt, Ht, le) {
        le === !0 && (it *= Ht, K *= Ht, Mt *= Ht), pt.set(it, K, Mt, Ht), xt.equals(pt) === !1 && (i.clearColor(it, K, Mt, Ht), xt.copy(pt));
      },
      reset: function() {
        I = !1, nt = null, xt.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let I = !1, pt = !1, nt = null, xt = null, it = null;
    return {
      setReversed: function(K) {
        if (pt !== K) {
          const Mt = t.get("EXT_clip_control");
          K ? Mt.clipControlEXT(Mt.LOWER_LEFT_EXT, Mt.ZERO_TO_ONE_EXT) : Mt.clipControlEXT(Mt.LOWER_LEFT_EXT, Mt.NEGATIVE_ONE_TO_ONE_EXT), pt = K;
          const Ht = it;
          it = null, this.setClear(Ht);
        }
      },
      getReversed: function() {
        return pt;
      },
      setTest: function(K) {
        K ? ct(i.DEPTH_TEST) : Et(i.DEPTH_TEST);
      },
      setMask: function(K) {
        nt !== K && !I && (i.depthMask(K), nt = K);
      },
      setFunc: function(K) {
        if (pt && (K = gm[K]), xt !== K) {
          switch (K) {
            case zr:
              i.depthFunc(i.NEVER);
              break;
            case Hr:
              i.depthFunc(i.ALWAYS);
              break;
            case Gr:
              i.depthFunc(i.LESS);
              break;
            case Mi:
              i.depthFunc(i.LEQUAL);
              break;
            case Vr:
              i.depthFunc(i.EQUAL);
              break;
            case Wr:
              i.depthFunc(i.GEQUAL);
              break;
            case Xr:
              i.depthFunc(i.GREATER);
              break;
            case qr:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          xt = K;
        }
      },
      setLocked: function(K) {
        I = K;
      },
      setClear: function(K) {
        it !== K && (pt && (K = 1 - K), i.clearDepth(K), it = K);
      },
      reset: function() {
        I = !1, nt = null, xt = null, it = null, pt = !1;
      }
    };
  }
  function s() {
    let I = !1, pt = null, nt = null, xt = null, it = null, K = null, Mt = null, Ht = null, le = null;
    return {
      setTest: function(ie) {
        I || (ie ? ct(i.STENCIL_TEST) : Et(i.STENCIL_TEST));
      },
      setMask: function(ie) {
        pt !== ie && !I && (i.stencilMask(ie), pt = ie);
      },
      setFunc: function(ie, Xe, on) {
        (nt !== ie || xt !== Xe || it !== on) && (i.stencilFunc(ie, Xe, on), nt = ie, xt = Xe, it = on);
      },
      setOp: function(ie, Xe, on) {
        (K !== ie || Mt !== Xe || Ht !== on) && (i.stencilOp(ie, Xe, on), K = ie, Mt = Xe, Ht = on);
      },
      setLocked: function(ie) {
        I = ie;
      },
      setClear: function(ie) {
        le !== ie && (i.clearStencil(ie), le = ie);
      },
      reset: function() {
        I = !1, pt = null, nt = null, xt = null, it = null, K = null, Mt = null, Ht = null, le = null;
      }
    };
  }
  const r = new e(), o = new n(), a = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, p = {}, f = /* @__PURE__ */ new WeakMap(), m = [], d = null, _ = !1, g = null, u = null, b = null, E = null, y = null, R = null, w = null, A = new Lt(0, 0, 0), P = 0, S = !1, x = null, C = null, z = null, F = null, B = null;
  const W = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let k = !1, Y = 0;
  const O = i.getParameter(i.VERSION);
  O.indexOf("WebGL") !== -1 ? (Y = parseFloat(/^WebGL (\d)/.exec(O)[1]), k = Y >= 1) : O.indexOf("OpenGL ES") !== -1 && (Y = parseFloat(/^OpenGL ES (\d)/.exec(O)[1]), k = Y >= 2);
  let tt = null, dt = {};
  const Tt = i.getParameter(i.SCISSOR_BOX), Ot = i.getParameter(i.VIEWPORT), Jt = new ce().fromArray(Tt), q = new ce().fromArray(Ot);
  function ot(I, pt, nt, xt) {
    const it = new Uint8Array(4), K = i.createTexture();
    i.bindTexture(I, K), i.texParameteri(I, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(I, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Mt = 0; Mt < nt; Mt++)
      I === i.TEXTURE_3D || I === i.TEXTURE_2D_ARRAY ? i.texImage3D(pt, 0, i.RGBA, 1, 1, xt, 0, i.RGBA, i.UNSIGNED_BYTE, it) : i.texImage2D(pt + Mt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, it);
    return K;
  }
  const yt = {};
  yt[i.TEXTURE_2D] = ot(i.TEXTURE_2D, i.TEXTURE_2D, 1), yt[i.TEXTURE_CUBE_MAP] = ot(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), yt[i.TEXTURE_2D_ARRAY] = ot(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), yt[i.TEXTURE_3D] = ot(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), ct(i.DEPTH_TEST), o.setFunc(Mi), Yt(!1), ne(Qo), ct(i.CULL_FACE), D(wn);
  function ct(I) {
    h[I] !== !0 && (i.enable(I), h[I] = !0);
  }
  function Et(I) {
    h[I] !== !1 && (i.disable(I), h[I] = !1);
  }
  function at(I, pt) {
    return p[I] !== pt ? (i.bindFramebuffer(I, pt), p[I] = pt, I === i.DRAW_FRAMEBUFFER && (p[i.FRAMEBUFFER] = pt), I === i.FRAMEBUFFER && (p[i.DRAW_FRAMEBUFFER] = pt), !0) : !1;
  }
  function Q(I, pt) {
    let nt = m, xt = !1;
    if (I) {
      nt = f.get(pt), nt === void 0 && (nt = [], f.set(pt, nt));
      const it = I.textures;
      if (nt.length !== it.length || nt[0] !== i.COLOR_ATTACHMENT0) {
        for (let K = 0, Mt = it.length; K < Mt; K++)
          nt[K] = i.COLOR_ATTACHMENT0 + K;
        nt.length = it.length, xt = !0;
      }
    } else
      nt[0] !== i.BACK && (nt[0] = i.BACK, xt = !0);
    xt && i.drawBuffers(nt);
  }
  function st(I) {
    return d !== I ? (i.useProgram(I), d = I, !0) : !1;
  }
  const Wt = {
    [zn]: i.FUNC_ADD,
    [_l]: i.FUNC_SUBTRACT,
    [vl]: i.FUNC_REVERSE_SUBTRACT
  };
  Wt[xl] = i.MIN, Wt[Ml] = i.MAX;
  const qt = {
    [Sl]: i.ZERO,
    [yl]: i.ONE,
    [El]: i.SRC_COLOR,
    [Br]: i.SRC_ALPHA,
    [Cl]: i.SRC_ALPHA_SATURATE,
    [Al]: i.DST_COLOR,
    [Tl]: i.DST_ALPHA,
    [bl]: i.ONE_MINUS_SRC_COLOR,
    [kr]: i.ONE_MINUS_SRC_ALPHA,
    [Rl]: i.ONE_MINUS_DST_COLOR,
    [wl]: i.ONE_MINUS_DST_ALPHA,
    [Pl]: i.CONSTANT_COLOR,
    [Dl]: i.ONE_MINUS_CONSTANT_COLOR,
    [Ll]: i.CONSTANT_ALPHA,
    [Il]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function D(I, pt, nt, xt, it, K, Mt, Ht, le, ie) {
    if (I === wn) {
      _ === !0 && (Et(i.BLEND), _ = !1);
      return;
    }
    if (_ === !1 && (ct(i.BLEND), _ = !0), I !== gl) {
      if (I !== g || ie !== S) {
        if ((u !== zn || y !== zn) && (i.blendEquation(i.FUNC_ADD), u = zn, y = zn), ie)
          switch (I) {
            case gi:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ta:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case ea:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case na:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", I);
              break;
          }
        else
          switch (I) {
            case gi:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ta:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case ea:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case na:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", I);
              break;
          }
        b = null, E = null, R = null, w = null, A.set(0, 0, 0), P = 0, g = I, S = ie;
      }
      return;
    }
    it = it || pt, K = K || nt, Mt = Mt || xt, (pt !== u || it !== y) && (i.blendEquationSeparate(Wt[pt], Wt[it]), u = pt, y = it), (nt !== b || xt !== E || K !== R || Mt !== w) && (i.blendFuncSeparate(qt[nt], qt[xt], qt[K], qt[Mt]), b = nt, E = xt, R = K, w = Mt), (Ht.equals(A) === !1 || le !== P) && (i.blendColor(Ht.r, Ht.g, Ht.b, le), A.copy(Ht), P = le), g = I, S = !1;
  }
  function de(I, pt) {
    I.side === pn ? Et(i.CULL_FACE) : ct(i.CULL_FACE);
    let nt = I.side === Ie;
    pt && (nt = !nt), Yt(nt), I.blending === gi && I.transparent === !1 ? D(wn) : D(I.blending, I.blendEquation, I.blendSrc, I.blendDst, I.blendEquationAlpha, I.blendSrcAlpha, I.blendDstAlpha, I.blendColor, I.blendAlpha, I.premultipliedAlpha), o.setFunc(I.depthFunc), o.setTest(I.depthTest), o.setMask(I.depthWrite), r.setMask(I.colorWrite);
    const xt = I.stencilWrite;
    a.setTest(xt), xt && (a.setMask(I.stencilWriteMask), a.setFunc(I.stencilFunc, I.stencilRef, I.stencilFuncMask), a.setOp(I.stencilFail, I.stencilZFail, I.stencilZPass)), Kt(I.polygonOffset, I.polygonOffsetFactor, I.polygonOffsetUnits), I.alphaToCoverage === !0 ? ct(i.SAMPLE_ALPHA_TO_COVERAGE) : Et(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Yt(I) {
    x !== I && (I ? i.frontFace(i.CW) : i.frontFace(i.CCW), x = I);
  }
  function ne(I) {
    I !== fl ? (ct(i.CULL_FACE), I !== C && (I === Qo ? i.cullFace(i.BACK) : I === pl ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Et(i.CULL_FACE), C = I;
  }
  function bt(I) {
    I !== z && (k && i.lineWidth(I), z = I);
  }
  function Kt(I, pt, nt) {
    I ? (ct(i.POLYGON_OFFSET_FILL), (F !== pt || B !== nt) && (i.polygonOffset(pt, nt), F = pt, B = nt)) : Et(i.POLYGON_OFFSET_FILL);
  }
  function Pt(I) {
    I ? ct(i.SCISSOR_TEST) : Et(i.SCISSOR_TEST);
  }
  function zt(I) {
    I === void 0 && (I = i.TEXTURE0 + W - 1), tt !== I && (i.activeTexture(I), tt = I);
  }
  function Zt(I, pt, nt) {
    nt === void 0 && (tt === null ? nt = i.TEXTURE0 + W - 1 : nt = tt);
    let xt = dt[nt];
    xt === void 0 && (xt = { type: void 0, texture: void 0 }, dt[nt] = xt), (xt.type !== I || xt.texture !== pt) && (tt !== nt && (i.activeTexture(nt), tt = nt), i.bindTexture(I, pt || yt[I]), xt.type = I, xt.texture = pt);
  }
  function T() {
    const I = dt[tt];
    I !== void 0 && I.type !== void 0 && (i.bindTexture(I.type, null), I.type = void 0, I.texture = void 0);
  }
  function v() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function H() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Z() {
    try {
      i.texSubImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function $() {
    try {
      i.texSubImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function X() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function At() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function ft() {
    try {
      i.texStorage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function wt() {
    try {
      i.texStorage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Rt() {
    try {
      i.texImage2D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function et() {
    try {
      i.texImage3D(...arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function _t(I) {
    Jt.equals(I) === !1 && (i.scissor(I.x, I.y, I.z, I.w), Jt.copy(I));
  }
  function Ut(I) {
    q.equals(I) === !1 && (i.viewport(I.x, I.y, I.z, I.w), q.copy(I));
  }
  function It(I, pt) {
    let nt = c.get(pt);
    nt === void 0 && (nt = /* @__PURE__ */ new WeakMap(), c.set(pt, nt));
    let xt = nt.get(I);
    xt === void 0 && (xt = i.getUniformBlockIndex(pt, I.name), nt.set(I, xt));
  }
  function lt(I, pt) {
    const xt = c.get(pt).get(I);
    l.get(pt) !== xt && (i.uniformBlockBinding(pt, xt, I.__bindingPointIndex), l.set(pt, xt));
  }
  function Bt() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, tt = null, dt = {}, p = {}, f = /* @__PURE__ */ new WeakMap(), m = [], d = null, _ = !1, g = null, u = null, b = null, E = null, y = null, R = null, w = null, A = new Lt(0, 0, 0), P = 0, S = !1, x = null, C = null, z = null, F = null, B = null, Jt.set(0, 0, i.canvas.width, i.canvas.height), q.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: ct,
    disable: Et,
    bindFramebuffer: at,
    drawBuffers: Q,
    useProgram: st,
    setBlending: D,
    setMaterial: de,
    setFlipSided: Yt,
    setCullFace: ne,
    setLineWidth: bt,
    setPolygonOffset: Kt,
    setScissorTest: Pt,
    activeTexture: zt,
    bindTexture: Zt,
    unbindTexture: T,
    compressedTexImage2D: v,
    compressedTexImage3D: H,
    texImage2D: Rt,
    texImage3D: et,
    updateUBOMapping: It,
    uniformBlockBinding: lt,
    texStorage2D: ft,
    texStorage3D: wt,
    texSubImage2D: Z,
    texSubImage3D: $,
    compressedTexSubImage2D: X,
    compressedTexSubImage3D: At,
    scissor: _t,
    viewport: Ut,
    reset: Bt
  };
}
function vm(i, t, e, n, s, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new kt(), h = /* @__PURE__ */ new WeakMap();
  let p;
  const f = /* @__PURE__ */ new WeakMap();
  let m = !1;
  try {
    m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function d(T, v) {
    return m ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(T, v)
    ) : Hs("canvas");
  }
  function _(T, v, H) {
    let Z = 1;
    const $ = Zt(T);
    if (($.width > H || $.height > H) && (Z = H / Math.max($.width, $.height)), Z < 1)
      if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
        const X = Math.floor(Z * $.width), At = Math.floor(Z * $.height);
        p === void 0 && (p = d(X, At));
        const ft = v ? d(X, At) : p;
        return ft.width = X, ft.height = At, ft.getContext("2d").drawImage(T, 0, 0, X, At), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + $.width + "x" + $.height + ") to (" + X + "x" + At + ")."), ft;
      } else
        return "data" in T && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + $.width + "x" + $.height + ")."), T;
    return T;
  }
  function g(T) {
    return T.generateMipmaps;
  }
  function u(T) {
    i.generateMipmap(T);
  }
  function b(T) {
    return T.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function E(T, v, H, Z, $ = !1) {
    if (T !== null) {
      if (i[T] !== void 0) return i[T];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let X = v;
    if (v === i.RED && (H === i.FLOAT && (X = i.R32F), H === i.HALF_FLOAT && (X = i.R16F), H === i.UNSIGNED_BYTE && (X = i.R8)), v === i.RED_INTEGER && (H === i.UNSIGNED_BYTE && (X = i.R8UI), H === i.UNSIGNED_SHORT && (X = i.R16UI), H === i.UNSIGNED_INT && (X = i.R32UI), H === i.BYTE && (X = i.R8I), H === i.SHORT && (X = i.R16I), H === i.INT && (X = i.R32I)), v === i.RG && (H === i.FLOAT && (X = i.RG32F), H === i.HALF_FLOAT && (X = i.RG16F), H === i.UNSIGNED_BYTE && (X = i.RG8)), v === i.RG_INTEGER && (H === i.UNSIGNED_BYTE && (X = i.RG8UI), H === i.UNSIGNED_SHORT && (X = i.RG16UI), H === i.UNSIGNED_INT && (X = i.RG32UI), H === i.BYTE && (X = i.RG8I), H === i.SHORT && (X = i.RG16I), H === i.INT && (X = i.RG32I)), v === i.RGB_INTEGER && (H === i.UNSIGNED_BYTE && (X = i.RGB8UI), H === i.UNSIGNED_SHORT && (X = i.RGB16UI), H === i.UNSIGNED_INT && (X = i.RGB32UI), H === i.BYTE && (X = i.RGB8I), H === i.SHORT && (X = i.RGB16I), H === i.INT && (X = i.RGB32I)), v === i.RGBA_INTEGER && (H === i.UNSIGNED_BYTE && (X = i.RGBA8UI), H === i.UNSIGNED_SHORT && (X = i.RGBA16UI), H === i.UNSIGNED_INT && (X = i.RGBA32UI), H === i.BYTE && (X = i.RGBA8I), H === i.SHORT && (X = i.RGBA16I), H === i.INT && (X = i.RGBA32I)), v === i.RGB && H === i.UNSIGNED_INT_5_9_9_9_REV && (X = i.RGB9_E5), v === i.RGBA) {
      const At = $ ? ks : te.getTransfer(Z);
      H === i.FLOAT && (X = i.RGBA32F), H === i.HALF_FLOAT && (X = i.RGBA16F), H === i.UNSIGNED_BYTE && (X = At === oe ? i.SRGB8_ALPHA8 : i.RGBA8), H === i.UNSIGNED_SHORT_4_4_4_4 && (X = i.RGBA4), H === i.UNSIGNED_SHORT_5_5_5_1 && (X = i.RGB5_A1);
    }
    return (X === i.R16F || X === i.R32F || X === i.RG16F || X === i.RG32F || X === i.RGBA16F || X === i.RGBA32F) && t.get("EXT_color_buffer_float"), X;
  }
  function y(T, v) {
    let H;
    return T ? v === null || v === Wn || v === Vi ? H = i.DEPTH24_STENCIL8 : v === nn ? H = i.DEPTH32F_STENCIL8 : v === Gi && (H = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === Wn || v === Vi ? H = i.DEPTH_COMPONENT24 : v === nn ? H = i.DEPTH_COMPONENT32F : v === Gi && (H = i.DEPTH_COMPONENT16), H;
  }
  function R(T, v) {
    return g(T) === !0 || T.isFramebufferTexture && T.minFilter !== Be && T.minFilter !== en ? Math.log2(Math.max(v.width, v.height)) + 1 : T.mipmaps !== void 0 && T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? v.mipmaps.length : 1;
  }
  function w(T) {
    const v = T.target;
    v.removeEventListener("dispose", w), P(v), v.isVideoTexture && h.delete(v);
  }
  function A(T) {
    const v = T.target;
    v.removeEventListener("dispose", A), x(v);
  }
  function P(T) {
    const v = n.get(T);
    if (v.__webglInit === void 0) return;
    const H = T.source, Z = f.get(H);
    if (Z) {
      const $ = Z[v.__cacheKey];
      $.usedTimes--, $.usedTimes === 0 && S(T), Object.keys(Z).length === 0 && f.delete(H);
    }
    n.remove(T);
  }
  function S(T) {
    const v = n.get(T);
    i.deleteTexture(v.__webglTexture);
    const H = T.source, Z = f.get(H);
    delete Z[v.__cacheKey], o.memory.textures--;
  }
  function x(T) {
    const v = n.get(T);
    if (T.depthTexture && (T.depthTexture.dispose(), n.remove(T.depthTexture)), T.isWebGLCubeRenderTarget)
      for (let Z = 0; Z < 6; Z++) {
        if (Array.isArray(v.__webglFramebuffer[Z]))
          for (let $ = 0; $ < v.__webglFramebuffer[Z].length; $++) i.deleteFramebuffer(v.__webglFramebuffer[Z][$]);
        else
          i.deleteFramebuffer(v.__webglFramebuffer[Z]);
        v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer[Z]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let Z = 0; Z < v.__webglFramebuffer.length; Z++) i.deleteFramebuffer(v.__webglFramebuffer[Z]);
      else
        i.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && i.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
        for (let Z = 0; Z < v.__webglColorRenderbuffer.length; Z++)
          v.__webglColorRenderbuffer[Z] && i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);
      v.__webglDepthRenderbuffer && i.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const H = T.textures;
    for (let Z = 0, $ = H.length; Z < $; Z++) {
      const X = n.get(H[Z]);
      X.__webglTexture && (i.deleteTexture(X.__webglTexture), o.memory.textures--), n.remove(H[Z]);
    }
    n.remove(T);
  }
  let C = 0;
  function z() {
    C = 0;
  }
  function F() {
    const T = C;
    return T >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + T + " texture units while this GPU supports only " + s.maxTextures), C += 1, T;
  }
  function B(T) {
    const v = [];
    return v.push(T.wrapS), v.push(T.wrapT), v.push(T.wrapR || 0), v.push(T.magFilter), v.push(T.minFilter), v.push(T.anisotropy), v.push(T.internalFormat), v.push(T.format), v.push(T.type), v.push(T.generateMipmaps), v.push(T.premultiplyAlpha), v.push(T.flipY), v.push(T.unpackAlignment), v.push(T.colorSpace), v.join();
  }
  function W(T, v) {
    const H = n.get(T);
    if (T.isVideoTexture && Pt(T), T.isRenderTargetTexture === !1 && T.version > 0 && H.__version !== T.version) {
      const Z = T.image;
      if (Z === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (Z.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        yt(H, T, v);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, H.__webglTexture, i.TEXTURE0 + v);
  }
  function k(T, v) {
    const H = n.get(T);
    if (T.version > 0 && H.__version !== T.version) {
      yt(H, T, v);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, H.__webglTexture, i.TEXTURE0 + v);
  }
  function Y(T, v) {
    const H = n.get(T);
    if (T.version > 0 && H.__version !== T.version) {
      yt(H, T, v);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, H.__webglTexture, i.TEXTURE0 + v);
  }
  function O(T, v) {
    const H = n.get(T);
    if (T.version > 0 && H.__version !== T.version) {
      ct(H, T, v);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, H.__webglTexture, i.TEXTURE0 + v);
  }
  const tt = {
    [jr]: i.REPEAT,
    [Gn]: i.CLAMP_TO_EDGE,
    [Kr]: i.MIRRORED_REPEAT
  }, dt = {
    [Be]: i.NEAREST,
    [Vl]: i.NEAREST_MIPMAP_NEAREST,
    [Ji]: i.NEAREST_MIPMAP_LINEAR,
    [en]: i.LINEAR,
    [$s]: i.LINEAR_MIPMAP_NEAREST,
    [Vn]: i.LINEAR_MIPMAP_LINEAR
  }, Tt = {
    [Yl]: i.NEVER,
    [Ql]: i.ALWAYS,
    [Zl]: i.LESS,
    [Fc]: i.LEQUAL,
    [jl]: i.EQUAL,
    [Jl]: i.GEQUAL,
    [Kl]: i.GREATER,
    [$l]: i.NOTEQUAL
  };
  function Ot(T, v) {
    if (v.type === nn && t.has("OES_texture_float_linear") === !1 && (v.magFilter === en || v.magFilter === $s || v.magFilter === Ji || v.magFilter === Vn || v.minFilter === en || v.minFilter === $s || v.minFilter === Ji || v.minFilter === Vn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(T, i.TEXTURE_WRAP_S, tt[v.wrapS]), i.texParameteri(T, i.TEXTURE_WRAP_T, tt[v.wrapT]), (T === i.TEXTURE_3D || T === i.TEXTURE_2D_ARRAY) && i.texParameteri(T, i.TEXTURE_WRAP_R, tt[v.wrapR]), i.texParameteri(T, i.TEXTURE_MAG_FILTER, dt[v.magFilter]), i.texParameteri(T, i.TEXTURE_MIN_FILTER, dt[v.minFilter]), v.compareFunction && (i.texParameteri(T, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(T, i.TEXTURE_COMPARE_FUNC, Tt[v.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (v.magFilter === Be || v.minFilter !== Ji && v.minFilter !== Vn || v.type === nn && t.has("OES_texture_float_linear") === !1) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        const H = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(T, H.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function Jt(T, v) {
    let H = !1;
    T.__webglInit === void 0 && (T.__webglInit = !0, v.addEventListener("dispose", w));
    const Z = v.source;
    let $ = f.get(Z);
    $ === void 0 && ($ = {}, f.set(Z, $));
    const X = B(v);
    if (X !== T.__cacheKey) {
      $[X] === void 0 && ($[X] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, H = !0), $[X].usedTimes++;
      const At = $[T.__cacheKey];
      At !== void 0 && ($[T.__cacheKey].usedTimes--, At.usedTimes === 0 && S(v)), T.__cacheKey = X, T.__webglTexture = $[X].texture;
    }
    return H;
  }
  function q(T, v, H) {
    return Math.floor(Math.floor(T / H) / v);
  }
  function ot(T, v, H, Z) {
    const X = T.updateRanges;
    if (X.length === 0)
      e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, v.width, v.height, H, Z, v.data);
    else {
      X.sort((et, _t) => et.start - _t.start);
      let At = 0;
      for (let et = 1; et < X.length; et++) {
        const _t = X[At], Ut = X[et], It = _t.start + _t.count, lt = q(Ut.start, v.width, 4), Bt = q(_t.start, v.width, 4);
        Ut.start <= It + 1 && lt === Bt && q(Ut.start + Ut.count - 1, v.width, 4) === lt ? _t.count = Math.max(
          _t.count,
          Ut.start + Ut.count - _t.start
        ) : (++At, X[At] = Ut);
      }
      X.length = At + 1;
      const ft = i.getParameter(i.UNPACK_ROW_LENGTH), wt = i.getParameter(i.UNPACK_SKIP_PIXELS), Rt = i.getParameter(i.UNPACK_SKIP_ROWS);
      i.pixelStorei(i.UNPACK_ROW_LENGTH, v.width);
      for (let et = 0, _t = X.length; et < _t; et++) {
        const Ut = X[et], It = Math.floor(Ut.start / 4), lt = Math.ceil(Ut.count / 4), Bt = It % v.width, I = Math.floor(It / v.width), pt = lt, nt = 1;
        i.pixelStorei(i.UNPACK_SKIP_PIXELS, Bt), i.pixelStorei(i.UNPACK_SKIP_ROWS, I), e.texSubImage2D(i.TEXTURE_2D, 0, Bt, I, pt, nt, H, Z, v.data);
      }
      T.clearUpdateRanges(), i.pixelStorei(i.UNPACK_ROW_LENGTH, ft), i.pixelStorei(i.UNPACK_SKIP_PIXELS, wt), i.pixelStorei(i.UNPACK_SKIP_ROWS, Rt);
    }
  }
  function yt(T, v, H) {
    let Z = i.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (Z = i.TEXTURE_2D_ARRAY), v.isData3DTexture && (Z = i.TEXTURE_3D);
    const $ = Jt(T, v), X = v.source;
    e.bindTexture(Z, T.__webglTexture, i.TEXTURE0 + H);
    const At = n.get(X);
    if (X.version !== At.__version || $ === !0) {
      e.activeTexture(i.TEXTURE0 + H);
      const ft = te.getPrimaries(te.workingColorSpace), wt = v.colorSpace === Tn ? null : te.getPrimaries(v.colorSpace), Rt = v.colorSpace === Tn || ft === wt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Rt);
      let et = _(v.image, !1, s.maxTextureSize);
      et = zt(v, et);
      const _t = r.convert(v.format, v.colorSpace), Ut = r.convert(v.type);
      let It = E(v.internalFormat, _t, Ut, v.colorSpace, v.isVideoTexture);
      Ot(Z, v);
      let lt;
      const Bt = v.mipmaps, I = v.isVideoTexture !== !0, pt = At.__version === void 0 || $ === !0, nt = X.dataReady, xt = R(v, et);
      if (v.isDepthTexture)
        It = y(v.format === Xi, v.type), pt && (I ? e.texStorage2D(i.TEXTURE_2D, 1, It, et.width, et.height) : e.texImage2D(i.TEXTURE_2D, 0, It, et.width, et.height, 0, _t, Ut, null));
      else if (v.isDataTexture)
        if (Bt.length > 0) {
          I && pt && e.texStorage2D(i.TEXTURE_2D, xt, It, Bt[0].width, Bt[0].height);
          for (let it = 0, K = Bt.length; it < K; it++)
            lt = Bt[it], I ? nt && e.texSubImage2D(i.TEXTURE_2D, it, 0, 0, lt.width, lt.height, _t, Ut, lt.data) : e.texImage2D(i.TEXTURE_2D, it, It, lt.width, lt.height, 0, _t, Ut, lt.data);
          v.generateMipmaps = !1;
        } else
          I ? (pt && e.texStorage2D(i.TEXTURE_2D, xt, It, et.width, et.height), nt && ot(v, et, _t, Ut)) : e.texImage2D(i.TEXTURE_2D, 0, It, et.width, et.height, 0, _t, Ut, et.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          I && pt && e.texStorage3D(i.TEXTURE_2D_ARRAY, xt, It, Bt[0].width, Bt[0].height, et.depth);
          for (let it = 0, K = Bt.length; it < K; it++)
            if (lt = Bt[it], v.format !== Ke)
              if (_t !== null)
                if (I) {
                  if (nt)
                    if (v.layerUpdates.size > 0) {
                      const Mt = Oa(lt.width, lt.height, v.format, v.type);
                      for (const Ht of v.layerUpdates) {
                        const le = lt.data.subarray(
                          Ht * Mt / lt.data.BYTES_PER_ELEMENT,
                          (Ht + 1) * Mt / lt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, it, 0, 0, Ht, lt.width, lt.height, 1, _t, le);
                      }
                      v.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, it, 0, 0, 0, lt.width, lt.height, et.depth, _t, lt.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, it, It, lt.width, lt.height, et.depth, 0, lt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              I ? nt && e.texSubImage3D(i.TEXTURE_2D_ARRAY, it, 0, 0, 0, lt.width, lt.height, et.depth, _t, Ut, lt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, it, It, lt.width, lt.height, et.depth, 0, _t, Ut, lt.data);
        } else {
          I && pt && e.texStorage2D(i.TEXTURE_2D, xt, It, Bt[0].width, Bt[0].height);
          for (let it = 0, K = Bt.length; it < K; it++)
            lt = Bt[it], v.format !== Ke ? _t !== null ? I ? nt && e.compressedTexSubImage2D(i.TEXTURE_2D, it, 0, 0, lt.width, lt.height, _t, lt.data) : e.compressedTexImage2D(i.TEXTURE_2D, it, It, lt.width, lt.height, 0, lt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : I ? nt && e.texSubImage2D(i.TEXTURE_2D, it, 0, 0, lt.width, lt.height, _t, Ut, lt.data) : e.texImage2D(i.TEXTURE_2D, it, It, lt.width, lt.height, 0, _t, Ut, lt.data);
        }
      else if (v.isDataArrayTexture)
        if (I) {
          if (pt && e.texStorage3D(i.TEXTURE_2D_ARRAY, xt, It, et.width, et.height, et.depth), nt)
            if (v.layerUpdates.size > 0) {
              const it = Oa(et.width, et.height, v.format, v.type);
              for (const K of v.layerUpdates) {
                const Mt = et.data.subarray(
                  K * it / et.data.BYTES_PER_ELEMENT,
                  (K + 1) * it / et.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, K, et.width, et.height, 1, _t, Ut, Mt);
              }
              v.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, et.width, et.height, et.depth, _t, Ut, et.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, It, et.width, et.height, et.depth, 0, _t, Ut, et.data);
      else if (v.isData3DTexture)
        I ? (pt && e.texStorage3D(i.TEXTURE_3D, xt, It, et.width, et.height, et.depth), nt && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, et.width, et.height, et.depth, _t, Ut, et.data)) : e.texImage3D(i.TEXTURE_3D, 0, It, et.width, et.height, et.depth, 0, _t, Ut, et.data);
      else if (v.isFramebufferTexture) {
        if (pt)
          if (I)
            e.texStorage2D(i.TEXTURE_2D, xt, It, et.width, et.height);
          else {
            let it = et.width, K = et.height;
            for (let Mt = 0; Mt < xt; Mt++)
              e.texImage2D(i.TEXTURE_2D, Mt, It, it, K, 0, _t, Ut, null), it >>= 1, K >>= 1;
          }
      } else if (Bt.length > 0) {
        if (I && pt) {
          const it = Zt(Bt[0]);
          e.texStorage2D(i.TEXTURE_2D, xt, It, it.width, it.height);
        }
        for (let it = 0, K = Bt.length; it < K; it++)
          lt = Bt[it], I ? nt && e.texSubImage2D(i.TEXTURE_2D, it, 0, 0, _t, Ut, lt) : e.texImage2D(i.TEXTURE_2D, it, It, _t, Ut, lt);
        v.generateMipmaps = !1;
      } else if (I) {
        if (pt) {
          const it = Zt(et);
          e.texStorage2D(i.TEXTURE_2D, xt, It, it.width, it.height);
        }
        nt && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, _t, Ut, et);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, It, _t, Ut, et);
      g(v) && u(Z), At.__version = X.version, v.onUpdate && v.onUpdate(v);
    }
    T.__version = v.version;
  }
  function ct(T, v, H) {
    if (v.image.length !== 6) return;
    const Z = Jt(T, v), $ = v.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + H);
    const X = n.get($);
    if ($.version !== X.__version || Z === !0) {
      e.activeTexture(i.TEXTURE0 + H);
      const At = te.getPrimaries(te.workingColorSpace), ft = v.colorSpace === Tn ? null : te.getPrimaries(v.colorSpace), wt = v.colorSpace === Tn || At === ft ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, wt);
      const Rt = v.isCompressedTexture || v.image[0].isCompressedTexture, et = v.image[0] && v.image[0].isDataTexture, _t = [];
      for (let K = 0; K < 6; K++)
        !Rt && !et ? _t[K] = _(v.image[K], !0, s.maxCubemapSize) : _t[K] = et ? v.image[K].image : v.image[K], _t[K] = zt(v, _t[K]);
      const Ut = _t[0], It = r.convert(v.format, v.colorSpace), lt = r.convert(v.type), Bt = E(v.internalFormat, It, lt, v.colorSpace), I = v.isVideoTexture !== !0, pt = X.__version === void 0 || Z === !0, nt = $.dataReady;
      let xt = R(v, Ut);
      Ot(i.TEXTURE_CUBE_MAP, v);
      let it;
      if (Rt) {
        I && pt && e.texStorage2D(i.TEXTURE_CUBE_MAP, xt, Bt, Ut.width, Ut.height);
        for (let K = 0; K < 6; K++) {
          it = _t[K].mipmaps;
          for (let Mt = 0; Mt < it.length; Mt++) {
            const Ht = it[Mt];
            v.format !== Ke ? It !== null ? I ? nt && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt, 0, 0, Ht.width, Ht.height, It, Ht.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt, Bt, Ht.width, Ht.height, 0, Ht.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : I ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt, 0, 0, Ht.width, Ht.height, It, lt, Ht.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt, Bt, Ht.width, Ht.height, 0, It, lt, Ht.data);
          }
        }
      } else {
        if (it = v.mipmaps, I && pt) {
          it.length > 0 && xt++;
          const K = Zt(_t[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, xt, Bt, K.width, K.height);
        }
        for (let K = 0; K < 6; K++)
          if (et) {
            I ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, _t[K].width, _t[K].height, It, lt, _t[K].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, Bt, _t[K].width, _t[K].height, 0, It, lt, _t[K].data);
            for (let Mt = 0; Mt < it.length; Mt++) {
              const le = it[Mt].image[K].image;
              I ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt + 1, 0, 0, le.width, le.height, It, lt, le.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt + 1, Bt, le.width, le.height, 0, It, lt, le.data);
            }
          } else {
            I ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, It, lt, _t[K]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, Bt, It, lt, _t[K]);
            for (let Mt = 0; Mt < it.length; Mt++) {
              const Ht = it[Mt];
              I ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt + 1, 0, 0, It, lt, Ht.image[K]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + K, Mt + 1, Bt, It, lt, Ht.image[K]);
            }
          }
      }
      g(v) && u(i.TEXTURE_CUBE_MAP), X.__version = $.version, v.onUpdate && v.onUpdate(v);
    }
    T.__version = v.version;
  }
  function Et(T, v, H, Z, $, X) {
    const At = r.convert(H.format, H.colorSpace), ft = r.convert(H.type), wt = E(H.internalFormat, At, ft, H.colorSpace), Rt = n.get(v), et = n.get(H);
    if (et.__renderTarget = v, !Rt.__hasExternalTextures) {
      const _t = Math.max(1, v.width >> X), Ut = Math.max(1, v.height >> X);
      $ === i.TEXTURE_3D || $ === i.TEXTURE_2D_ARRAY ? e.texImage3D($, X, wt, _t, Ut, v.depth, 0, At, ft, null) : e.texImage2D($, X, wt, _t, Ut, 0, At, ft, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, T), Kt(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Z, $, et.__webglTexture, 0, bt(v)) : ($ === i.TEXTURE_2D || $ >= i.TEXTURE_CUBE_MAP_POSITIVE_X && $ <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, Z, $, et.__webglTexture, X), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function at(T, v, H) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, T), v.depthBuffer) {
      const Z = v.depthTexture, $ = Z && Z.isDepthTexture ? Z.type : null, X = y(v.stencilBuffer, $), At = v.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ft = bt(v);
      Kt(v) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ft, X, v.width, v.height) : H ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ft, X, v.width, v.height) : i.renderbufferStorage(i.RENDERBUFFER, X, v.width, v.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, At, i.RENDERBUFFER, T);
    } else {
      const Z = v.textures;
      for (let $ = 0; $ < Z.length; $++) {
        const X = Z[$], At = r.convert(X.format, X.colorSpace), ft = r.convert(X.type), wt = E(X.internalFormat, At, ft, X.colorSpace), Rt = bt(v);
        H && Kt(v) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Rt, wt, v.width, v.height) : Kt(v) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Rt, wt, v.width, v.height) : i.renderbufferStorage(i.RENDERBUFFER, wt, v.width, v.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Q(T, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, T), !(v.depthTexture && v.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const Z = n.get(v.depthTexture);
    Z.__renderTarget = v, (!Z.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width, v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = !0), W(v.depthTexture, 0);
    const $ = Z.__webglTexture, X = bt(v);
    if (v.depthTexture.format === Wi)
      Kt(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, $, 0, X) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, $, 0);
    else if (v.depthTexture.format === Xi)
      Kt(v) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, $, 0, X) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, $, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function st(T) {
    const v = n.get(T), H = T.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== T.depthTexture) {
      const Z = T.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), Z) {
        const $ = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, Z.removeEventListener("dispose", $);
        };
        Z.addEventListener("dispose", $), v.__depthDisposeCallback = $;
      }
      v.__boundDepthTexture = Z;
    }
    if (T.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (H) throw new Error("target.depthTexture not supported in Cube render targets");
      const Z = T.texture.mipmaps;
      Z && Z.length > 0 ? Q(v.__webglFramebuffer[0], T) : Q(v.__webglFramebuffer, T);
    } else if (H) {
      v.__webglDepthbuffer = [];
      for (let Z = 0; Z < 6; Z++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[Z]), v.__webglDepthbuffer[Z] === void 0)
          v.__webglDepthbuffer[Z] = i.createRenderbuffer(), at(v.__webglDepthbuffer[Z], T, !1);
        else {
          const $ = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, X = v.__webglDepthbuffer[Z];
          i.bindRenderbuffer(i.RENDERBUFFER, X), i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, X);
        }
    } else {
      const Z = T.texture.mipmaps;
      if (Z && Z.length > 0 ? e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[0]) : e.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0)
        v.__webglDepthbuffer = i.createRenderbuffer(), at(v.__webglDepthbuffer, T, !1);
      else {
        const $ = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, X = v.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, X), i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, X);
      }
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Wt(T, v, H) {
    const Z = n.get(T);
    v !== void 0 && Et(Z.__webglFramebuffer, T, T.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), H !== void 0 && st(T);
  }
  function qt(T) {
    const v = T.texture, H = n.get(T), Z = n.get(v);
    T.addEventListener("dispose", A);
    const $ = T.textures, X = T.isWebGLCubeRenderTarget === !0, At = $.length > 1;
    if (At || (Z.__webglTexture === void 0 && (Z.__webglTexture = i.createTexture()), Z.__version = v.version, o.memory.textures++), X) {
      H.__webglFramebuffer = [];
      for (let ft = 0; ft < 6; ft++)
        if (v.mipmaps && v.mipmaps.length > 0) {
          H.__webglFramebuffer[ft] = [];
          for (let wt = 0; wt < v.mipmaps.length; wt++)
            H.__webglFramebuffer[ft][wt] = i.createFramebuffer();
        } else
          H.__webglFramebuffer[ft] = i.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        H.__webglFramebuffer = [];
        for (let ft = 0; ft < v.mipmaps.length; ft++)
          H.__webglFramebuffer[ft] = i.createFramebuffer();
      } else
        H.__webglFramebuffer = i.createFramebuffer();
      if (At)
        for (let ft = 0, wt = $.length; ft < wt; ft++) {
          const Rt = n.get($[ft]);
          Rt.__webglTexture === void 0 && (Rt.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (T.samples > 0 && Kt(T) === !1) {
        H.__webglMultisampledFramebuffer = i.createFramebuffer(), H.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, H.__webglMultisampledFramebuffer);
        for (let ft = 0; ft < $.length; ft++) {
          const wt = $[ft];
          H.__webglColorRenderbuffer[ft] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, H.__webglColorRenderbuffer[ft]);
          const Rt = r.convert(wt.format, wt.colorSpace), et = r.convert(wt.type), _t = E(wt.internalFormat, Rt, et, wt.colorSpace, T.isXRRenderTarget === !0), Ut = bt(T);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Ut, _t, T.width, T.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ft, i.RENDERBUFFER, H.__webglColorRenderbuffer[ft]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), T.depthBuffer && (H.__webglDepthRenderbuffer = i.createRenderbuffer(), at(H.__webglDepthRenderbuffer, T, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (X) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, Z.__webglTexture), Ot(i.TEXTURE_CUBE_MAP, v);
      for (let ft = 0; ft < 6; ft++)
        if (v.mipmaps && v.mipmaps.length > 0)
          for (let wt = 0; wt < v.mipmaps.length; wt++)
            Et(H.__webglFramebuffer[ft][wt], T, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, wt);
        else
          Et(H.__webglFramebuffer[ft], T, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0);
      g(v) && u(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (At) {
      for (let ft = 0, wt = $.length; ft < wt; ft++) {
        const Rt = $[ft], et = n.get(Rt);
        e.bindTexture(i.TEXTURE_2D, et.__webglTexture), Ot(i.TEXTURE_2D, Rt), Et(H.__webglFramebuffer, T, Rt, i.COLOR_ATTACHMENT0 + ft, i.TEXTURE_2D, 0), g(Rt) && u(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ft = i.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (ft = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(ft, Z.__webglTexture), Ot(ft, v), v.mipmaps && v.mipmaps.length > 0)
        for (let wt = 0; wt < v.mipmaps.length; wt++)
          Et(H.__webglFramebuffer[wt], T, v, i.COLOR_ATTACHMENT0, ft, wt);
      else
        Et(H.__webglFramebuffer, T, v, i.COLOR_ATTACHMENT0, ft, 0);
      g(v) && u(ft), e.unbindTexture();
    }
    T.depthBuffer && st(T);
  }
  function D(T) {
    const v = T.textures;
    for (let H = 0, Z = v.length; H < Z; H++) {
      const $ = v[H];
      if (g($)) {
        const X = b(T), At = n.get($).__webglTexture;
        e.bindTexture(X, At), u(X), e.unbindTexture();
      }
    }
  }
  const de = [], Yt = [];
  function ne(T) {
    if (T.samples > 0) {
      if (Kt(T) === !1) {
        const v = T.textures, H = T.width, Z = T.height;
        let $ = i.COLOR_BUFFER_BIT;
        const X = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, At = n.get(T), ft = v.length > 1;
        if (ft)
          for (let Rt = 0; Rt < v.length; Rt++)
            e.bindFramebuffer(i.FRAMEBUFFER, At.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Rt, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, At.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Rt, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, At.__webglMultisampledFramebuffer);
        const wt = T.texture.mipmaps;
        wt && wt.length > 0 ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, At.__webglFramebuffer[0]) : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, At.__webglFramebuffer);
        for (let Rt = 0; Rt < v.length; Rt++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && ($ |= i.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && ($ |= i.STENCIL_BUFFER_BIT)), ft) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, At.__webglColorRenderbuffer[Rt]);
            const et = n.get(v[Rt]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, et, 0);
          }
          i.blitFramebuffer(0, 0, H, Z, 0, 0, H, Z, $, i.NEAREST), l === !0 && (de.length = 0, Yt.length = 0, de.push(i.COLOR_ATTACHMENT0 + Rt), T.depthBuffer && T.resolveDepthBuffer === !1 && (de.push(X), Yt.push(X), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, Yt)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, de));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ft)
          for (let Rt = 0; Rt < v.length; Rt++) {
            e.bindFramebuffer(i.FRAMEBUFFER, At.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Rt, i.RENDERBUFFER, At.__webglColorRenderbuffer[Rt]);
            const et = n.get(v[Rt]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, At.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Rt, i.TEXTURE_2D, et, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, At.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.resolveDepthBuffer === !1 && l) {
        const v = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function bt(T) {
    return Math.min(s.maxSamples, T.samples);
  }
  function Kt(T) {
    const v = n.get(T);
    return T.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function Pt(T) {
    const v = o.render.frame;
    h.get(T) !== v && (h.set(T, v), T.update());
  }
  function zt(T, v) {
    const H = T.colorSpace, Z = T.format, $ = T.type;
    return T.isCompressedTexture === !0 || T.isVideoTexture === !0 || H !== Ei && H !== Tn && (te.getTransfer(H) === oe ? (Z !== Ke || $ !== sn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", H)), v;
  }
  function Zt(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (c.width = T.naturalWidth || T.width, c.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (c.width = T.displayWidth, c.height = T.displayHeight) : (c.width = T.width, c.height = T.height), c;
  }
  this.allocateTextureUnit = F, this.resetTextureUnits = z, this.setTexture2D = W, this.setTexture2DArray = k, this.setTexture3D = Y, this.setTextureCube = O, this.rebindTextures = Wt, this.setupRenderTarget = qt, this.updateRenderTargetMipmap = D, this.updateMultisampleRenderTarget = ne, this.setupDepthRenderbuffer = st, this.setupFrameBufferTexture = Et, this.useMultisampledRTT = Kt;
}
function xm(i, t) {
  function e(n, s = Tn) {
    let r;
    const o = te.getTransfer(s);
    if (n === sn) return i.UNSIGNED_BYTE;
    if (n === Uo) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === No) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Pc) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Rc) return i.BYTE;
    if (n === Cc) return i.SHORT;
    if (n === Gi) return i.UNSIGNED_SHORT;
    if (n === Io) return i.INT;
    if (n === Wn) return i.UNSIGNED_INT;
    if (n === nn) return i.FLOAT;
    if (n === Zi) return i.HALF_FLOAT;
    if (n === Dc) return i.ALPHA;
    if (n === Lc) return i.RGB;
    if (n === Ke) return i.RGBA;
    if (n === Wi) return i.DEPTH_COMPONENT;
    if (n === Xi) return i.DEPTH_STENCIL;
    if (n === Fo) return i.RED;
    if (n === Oo) return i.RED_INTEGER;
    if (n === Ic) return i.RG;
    if (n === Bo) return i.RG_INTEGER;
    if (n === ko) return i.RGBA_INTEGER;
    if (n === Is || n === Us || n === Ns || n === Fs)
      if (o === oe)
        if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === Is) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Us) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Ns) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Fs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === Is) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Us) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Ns) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Fs) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === $r || n === Jr || n === Qr || n === to)
      if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === $r) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === Jr) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === Qr) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === to) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === eo || n === no || n === io)
      if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === eo || n === no) return o === oe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === io) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === so || n === ro || n === oo || n === ao || n === co || n === lo || n === ho || n === uo || n === fo || n === po || n === mo || n === go || n === _o || n === vo)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === so) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === ro) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === oo) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === ao) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === co) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === lo) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === ho) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === uo) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === fo) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === po) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === mo) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === go) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === _o) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === vo) return o === oe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === Os || n === xo || n === Mo)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === Os) return o === oe ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === xo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Mo) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === Uc || n === So || n === yo || n === Eo)
      if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === Os) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === So) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === yo) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Eo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === Vi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
const Mm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Sm = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class ym {
  /**
   * Constructs a new depth sensing module.
   */
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  /**
   * Inits the depth sensing module
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {XRWebGLDepthInformation} depthData - The XR depth data.
   * @param {XRRenderState} renderState - The XR render state.
   */
  init(t, e, n) {
    if (this.texture === null) {
      const s = new Ce(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear !== n.depthNear || e.depthFar !== n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  /**
   * Returns a plane mesh that visualizes the depth texture.
   *
   * @param {ArrayCamera} cameraXR - The XR camera.
   * @return {?Mesh} The plane mesh.
   */
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Pn({
        vertexShader: Mm,
        fragmentShader: Sm,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new j(new Ys(20, 20), n);
    }
    return this.mesh;
  }
  /**
   * Resets the module
   */
  reset() {
    this.texture = null, this.mesh = null;
  }
  /**
   * Returns a texture representing the depth of the user's environment.
   *
   * @return {?Texture} The depth texture.
   */
  getDepthTexture() {
    return this.texture;
  }
}
class Em extends qn {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {WebGL2RenderingContext} gl - The rendering context.
   */
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, p = null, f = null, m = null, d = null;
    const _ = new ym(), g = e.getContextAttributes();
    let u = null, b = null;
    const E = [], y = [], R = new kt();
    let w = null;
    const A = new Oe();
    A.viewport = new ce();
    const P = new Oe();
    P.viewport = new ce();
    const S = [A, P], x = new Hh();
    let C = null, z = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(q) {
      let ot = E[q];
      return ot === void 0 && (ot = new xr(), E[q] = ot), ot.getTargetRaySpace();
    }, this.getControllerGrip = function(q) {
      let ot = E[q];
      return ot === void 0 && (ot = new xr(), E[q] = ot), ot.getGripSpace();
    }, this.getHand = function(q) {
      let ot = E[q];
      return ot === void 0 && (ot = new xr(), E[q] = ot), ot.getHandSpace();
    };
    function F(q) {
      const ot = y.indexOf(q.inputSource);
      if (ot === -1)
        return;
      const yt = E[ot];
      yt !== void 0 && (yt.update(q.inputSource, q.frame, c || o), yt.dispatchEvent({ type: q.type, data: q.inputSource }));
    }
    function B() {
      s.removeEventListener("select", F), s.removeEventListener("selectstart", F), s.removeEventListener("selectend", F), s.removeEventListener("squeeze", F), s.removeEventListener("squeezestart", F), s.removeEventListener("squeezeend", F), s.removeEventListener("end", B), s.removeEventListener("inputsourceschange", W);
      for (let q = 0; q < E.length; q++) {
        const ot = y[q];
        ot !== null && (y[q] = null, E[q].disconnect(ot));
      }
      C = null, z = null, _.reset(), t.setRenderTarget(u), m = null, f = null, p = null, s = null, b = null, Jt.stop(), n.isPresenting = !1, t.setPixelRatio(w), t.setSize(R.width, R.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(q) {
      r = q, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(q) {
      a = q, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(q) {
      c = q;
    }, this.getBaseLayer = function() {
      return f !== null ? f : m;
    }, this.getBinding = function() {
      return p;
    }, this.getFrame = function() {
      return d;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(q) {
      if (s = q, s !== null) {
        if (u = t.getRenderTarget(), s.addEventListener("select", F), s.addEventListener("selectstart", F), s.addEventListener("selectend", F), s.addEventListener("squeeze", F), s.addEventListener("squeezestart", F), s.addEventListener("squeezeend", F), s.addEventListener("end", B), s.addEventListener("inputsourceschange", W), g.xrCompatible !== !0 && await e.makeXRCompatible(), w = t.getPixelRatio(), t.getSize(R), typeof XRWebGLBinding < "u" && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let yt = null, ct = null, Et = null;
          g.depth && (Et = g.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, yt = g.stencil ? Xi : Wi, ct = g.stencil ? Vi : Wn);
          const at = {
            colorFormat: e.RGBA8,
            depthFormat: Et,
            scaleFactor: r
          };
          p = new XRWebGLBinding(s, e), f = p.createProjectionLayer(at), s.updateRenderState({ layers: [f] }), t.setPixelRatio(1), t.setSize(f.textureWidth, f.textureHeight, !1), b = new Xn(
            f.textureWidth,
            f.textureHeight,
            {
              format: Ke,
              type: sn,
              depthTexture: new Xc(f.textureWidth, f.textureHeight, ct, void 0, void 0, void 0, void 0, void 0, void 0, yt),
              stencilBuffer: g.stencil,
              colorSpace: t.outputColorSpace,
              samples: g.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1,
              resolveStencilBuffer: f.ignoreDepthValues === !1
            }
          );
        } else {
          const yt = {
            antialias: g.antialias,
            alpha: !0,
            depth: g.depth,
            stencil: g.stencil,
            framebufferScaleFactor: r
          };
          m = new XRWebGLLayer(s, e, yt), s.updateRenderState({ baseLayer: m }), t.setPixelRatio(1), t.setSize(m.framebufferWidth, m.framebufferHeight, !1), b = new Xn(
            m.framebufferWidth,
            m.framebufferHeight,
            {
              format: Ke,
              type: sn,
              colorSpace: t.outputColorSpace,
              stencilBuffer: g.stencil,
              resolveDepthBuffer: m.ignoreDepthValues === !1,
              resolveStencilBuffer: m.ignoreDepthValues === !1
            }
          );
        }
        b.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await s.requestReferenceSpace(a), Jt.setContext(s), Jt.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return _.getDepthTexture();
    };
    function W(q) {
      for (let ot = 0; ot < q.removed.length; ot++) {
        const yt = q.removed[ot], ct = y.indexOf(yt);
        ct >= 0 && (y[ct] = null, E[ct].disconnect(yt));
      }
      for (let ot = 0; ot < q.added.length; ot++) {
        const yt = q.added[ot];
        let ct = y.indexOf(yt);
        if (ct === -1) {
          for (let at = 0; at < E.length; at++)
            if (at >= y.length) {
              y.push(yt), ct = at;
              break;
            } else if (y[at] === null) {
              y[at] = yt, ct = at;
              break;
            }
          if (ct === -1) break;
        }
        const Et = E[ct];
        Et && Et.connect(yt);
      }
    }
    const k = new L(), Y = new L();
    function O(q, ot, yt) {
      k.setFromMatrixPosition(ot.matrixWorld), Y.setFromMatrixPosition(yt.matrixWorld);
      const ct = k.distanceTo(Y), Et = ot.projectionMatrix.elements, at = yt.projectionMatrix.elements, Q = Et[14] / (Et[10] - 1), st = Et[14] / (Et[10] + 1), Wt = (Et[9] + 1) / Et[5], qt = (Et[9] - 1) / Et[5], D = (Et[8] - 1) / Et[0], de = (at[8] + 1) / at[0], Yt = Q * D, ne = Q * de, bt = ct / (-D + de), Kt = bt * -D;
      if (ot.matrixWorld.decompose(q.position, q.quaternion, q.scale), q.translateX(Kt), q.translateZ(bt), q.matrixWorld.compose(q.position, q.quaternion, q.scale), q.matrixWorldInverse.copy(q.matrixWorld).invert(), Et[10] === -1)
        q.projectionMatrix.copy(ot.projectionMatrix), q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);
      else {
        const Pt = Q + bt, zt = st + bt, Zt = Yt - Kt, T = ne + (ct - Kt), v = Wt * st / zt * Pt, H = qt * st / zt * Pt;
        q.projectionMatrix.makePerspective(Zt, T, v, H, Pt, zt), q.projectionMatrixInverse.copy(q.projectionMatrix).invert();
      }
    }
    function tt(q, ot) {
      ot === null ? q.matrixWorld.copy(q.matrix) : q.matrixWorld.multiplyMatrices(ot.matrixWorld, q.matrix), q.matrixWorldInverse.copy(q.matrixWorld).invert();
    }
    this.updateCamera = function(q) {
      if (s === null) return;
      let ot = q.near, yt = q.far;
      _.texture !== null && (_.depthNear > 0 && (ot = _.depthNear), _.depthFar > 0 && (yt = _.depthFar)), x.near = P.near = A.near = ot, x.far = P.far = A.far = yt, (C !== x.near || z !== x.far) && (s.updateRenderState({
        depthNear: x.near,
        depthFar: x.far
      }), C = x.near, z = x.far), A.layers.mask = q.layers.mask | 2, P.layers.mask = q.layers.mask | 4, x.layers.mask = A.layers.mask | P.layers.mask;
      const ct = q.parent, Et = x.cameras;
      tt(x, ct);
      for (let at = 0; at < Et.length; at++)
        tt(Et[at], ct);
      Et.length === 2 ? O(x, A, P) : x.projectionMatrix.copy(A.projectionMatrix), dt(q, x, ct);
    };
    function dt(q, ot, yt) {
      yt === null ? q.matrix.copy(ot.matrixWorld) : (q.matrix.copy(yt.matrixWorld), q.matrix.invert(), q.matrix.multiply(ot.matrixWorld)), q.matrix.decompose(q.position, q.quaternion, q.scale), q.updateMatrixWorld(!0), q.projectionMatrix.copy(ot.projectionMatrix), q.projectionMatrixInverse.copy(ot.projectionMatrixInverse), q.isPerspectiveCamera && (q.fov = bo * 2 * Math.atan(1 / q.projectionMatrix.elements[5]), q.zoom = 1);
    }
    this.getCamera = function() {
      return x;
    }, this.getFoveation = function() {
      if (!(f === null && m === null))
        return l;
    }, this.setFoveation = function(q) {
      l = q, f !== null && (f.fixedFoveation = q), m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = q);
    }, this.hasDepthSensing = function() {
      return _.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return _.getMesh(x);
    };
    let Tt = null;
    function Ot(q, ot) {
      if (h = ot.getViewerPose(c || o), d = ot, h !== null) {
        const yt = h.views;
        m !== null && (t.setRenderTargetFramebuffer(b, m.framebuffer), t.setRenderTarget(b));
        let ct = !1;
        yt.length !== x.cameras.length && (x.cameras.length = 0, ct = !0);
        for (let Q = 0; Q < yt.length; Q++) {
          const st = yt[Q];
          let Wt = null;
          if (m !== null)
            Wt = m.getViewport(st);
          else {
            const D = p.getViewSubImage(f, st);
            Wt = D.viewport, Q === 0 && (t.setRenderTargetTextures(
              b,
              D.colorTexture,
              D.depthStencilTexture
            ), t.setRenderTarget(b));
          }
          let qt = S[Q];
          qt === void 0 && (qt = new Oe(), qt.layers.enable(Q), qt.viewport = new ce(), S[Q] = qt), qt.matrix.fromArray(st.transform.matrix), qt.matrix.decompose(qt.position, qt.quaternion, qt.scale), qt.projectionMatrix.fromArray(st.projectionMatrix), qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(), qt.viewport.set(Wt.x, Wt.y, Wt.width, Wt.height), Q === 0 && (x.matrix.copy(qt.matrix), x.matrix.decompose(x.position, x.quaternion, x.scale)), ct === !0 && x.cameras.push(qt);
        }
        const Et = s.enabledFeatures;
        if (Et && Et.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && p) {
          const Q = p.getDepthInformation(yt[0]);
          Q && Q.isValid && Q.texture && _.init(t, Q, s.renderState);
        }
      }
      for (let yt = 0; yt < E.length; yt++) {
        const ct = y[yt], Et = E[yt];
        ct !== null && Et !== void 0 && Et.update(ct, ot, c || o);
      }
      Tt && Tt(q, ot), ot.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ot }), d = null;
    }
    const Jt = new Zc();
    Jt.setAnimationLoop(Ot), this.setAnimationLoop = function(q) {
      Tt = q;
    }, this.dispose = function() {
    };
  }
}
const Bn = /* @__PURE__ */ new rn(), bm = /* @__PURE__ */ new re();
function Tm(i, t) {
  function e(g, u) {
    g.matrixAutoUpdate === !0 && g.updateMatrix(), u.value.copy(g.matrix);
  }
  function n(g, u) {
    u.color.getRGB(g.fogColor.value, Gc(i)), u.isFog ? (g.fogNear.value = u.near, g.fogFar.value = u.far) : u.isFogExp2 && (g.fogDensity.value = u.density);
  }
  function s(g, u, b, E, y) {
    u.isMeshBasicMaterial || u.isMeshLambertMaterial ? r(g, u) : u.isMeshToonMaterial ? (r(g, u), p(g, u)) : u.isMeshPhongMaterial ? (r(g, u), h(g, u)) : u.isMeshStandardMaterial ? (r(g, u), f(g, u), u.isMeshPhysicalMaterial && m(g, u, y)) : u.isMeshMatcapMaterial ? (r(g, u), d(g, u)) : u.isMeshDepthMaterial ? r(g, u) : u.isMeshDistanceMaterial ? (r(g, u), _(g, u)) : u.isMeshNormalMaterial ? r(g, u) : u.isLineBasicMaterial ? (o(g, u), u.isLineDashedMaterial && a(g, u)) : u.isPointsMaterial ? l(g, u, b, E) : u.isSpriteMaterial ? c(g, u) : u.isShadowMaterial ? (g.color.value.copy(u.color), g.opacity.value = u.opacity) : u.isShaderMaterial && (u.uniformsNeedUpdate = !1);
  }
  function r(g, u) {
    g.opacity.value = u.opacity, u.color && g.diffuse.value.copy(u.color), u.emissive && g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity), u.map && (g.map.value = u.map, e(u.map, g.mapTransform)), u.alphaMap && (g.alphaMap.value = u.alphaMap, e(u.alphaMap, g.alphaMapTransform)), u.bumpMap && (g.bumpMap.value = u.bumpMap, e(u.bumpMap, g.bumpMapTransform), g.bumpScale.value = u.bumpScale, u.side === Ie && (g.bumpScale.value *= -1)), u.normalMap && (g.normalMap.value = u.normalMap, e(u.normalMap, g.normalMapTransform), g.normalScale.value.copy(u.normalScale), u.side === Ie && g.normalScale.value.negate()), u.displacementMap && (g.displacementMap.value = u.displacementMap, e(u.displacementMap, g.displacementMapTransform), g.displacementScale.value = u.displacementScale, g.displacementBias.value = u.displacementBias), u.emissiveMap && (g.emissiveMap.value = u.emissiveMap, e(u.emissiveMap, g.emissiveMapTransform)), u.specularMap && (g.specularMap.value = u.specularMap, e(u.specularMap, g.specularMapTransform)), u.alphaTest > 0 && (g.alphaTest.value = u.alphaTest);
    const b = t.get(u), E = b.envMap, y = b.envMapRotation;
    E && (g.envMap.value = E, Bn.copy(y), Bn.x *= -1, Bn.y *= -1, Bn.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (Bn.y *= -1, Bn.z *= -1), g.envMapRotation.value.setFromMatrix4(bm.makeRotationFromEuler(Bn)), g.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, g.reflectivity.value = u.reflectivity, g.ior.value = u.ior, g.refractionRatio.value = u.refractionRatio), u.lightMap && (g.lightMap.value = u.lightMap, g.lightMapIntensity.value = u.lightMapIntensity, e(u.lightMap, g.lightMapTransform)), u.aoMap && (g.aoMap.value = u.aoMap, g.aoMapIntensity.value = u.aoMapIntensity, e(u.aoMap, g.aoMapTransform));
  }
  function o(g, u) {
    g.diffuse.value.copy(u.color), g.opacity.value = u.opacity, u.map && (g.map.value = u.map, e(u.map, g.mapTransform));
  }
  function a(g, u) {
    g.dashSize.value = u.dashSize, g.totalSize.value = u.dashSize + u.gapSize, g.scale.value = u.scale;
  }
  function l(g, u, b, E) {
    g.diffuse.value.copy(u.color), g.opacity.value = u.opacity, g.size.value = u.size * b, g.scale.value = E * 0.5, u.map && (g.map.value = u.map, e(u.map, g.uvTransform)), u.alphaMap && (g.alphaMap.value = u.alphaMap, e(u.alphaMap, g.alphaMapTransform)), u.alphaTest > 0 && (g.alphaTest.value = u.alphaTest);
  }
  function c(g, u) {
    g.diffuse.value.copy(u.color), g.opacity.value = u.opacity, g.rotation.value = u.rotation, u.map && (g.map.value = u.map, e(u.map, g.mapTransform)), u.alphaMap && (g.alphaMap.value = u.alphaMap, e(u.alphaMap, g.alphaMapTransform)), u.alphaTest > 0 && (g.alphaTest.value = u.alphaTest);
  }
  function h(g, u) {
    g.specular.value.copy(u.specular), g.shininess.value = Math.max(u.shininess, 1e-4);
  }
  function p(g, u) {
    u.gradientMap && (g.gradientMap.value = u.gradientMap);
  }
  function f(g, u) {
    g.metalness.value = u.metalness, u.metalnessMap && (g.metalnessMap.value = u.metalnessMap, e(u.metalnessMap, g.metalnessMapTransform)), g.roughness.value = u.roughness, u.roughnessMap && (g.roughnessMap.value = u.roughnessMap, e(u.roughnessMap, g.roughnessMapTransform)), u.envMap && (g.envMapIntensity.value = u.envMapIntensity);
  }
  function m(g, u, b) {
    g.ior.value = u.ior, u.sheen > 0 && (g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen), g.sheenRoughness.value = u.sheenRoughness, u.sheenColorMap && (g.sheenColorMap.value = u.sheenColorMap, e(u.sheenColorMap, g.sheenColorMapTransform)), u.sheenRoughnessMap && (g.sheenRoughnessMap.value = u.sheenRoughnessMap, e(u.sheenRoughnessMap, g.sheenRoughnessMapTransform))), u.clearcoat > 0 && (g.clearcoat.value = u.clearcoat, g.clearcoatRoughness.value = u.clearcoatRoughness, u.clearcoatMap && (g.clearcoatMap.value = u.clearcoatMap, e(u.clearcoatMap, g.clearcoatMapTransform)), u.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = u.clearcoatRoughnessMap, e(u.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), u.clearcoatNormalMap && (g.clearcoatNormalMap.value = u.clearcoatNormalMap, e(u.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale), u.side === Ie && g.clearcoatNormalScale.value.negate())), u.dispersion > 0 && (g.dispersion.value = u.dispersion), u.iridescence > 0 && (g.iridescence.value = u.iridescence, g.iridescenceIOR.value = u.iridescenceIOR, g.iridescenceThicknessMinimum.value = u.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = u.iridescenceThicknessRange[1], u.iridescenceMap && (g.iridescenceMap.value = u.iridescenceMap, e(u.iridescenceMap, g.iridescenceMapTransform)), u.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = u.iridescenceThicknessMap, e(u.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), u.transmission > 0 && (g.transmission.value = u.transmission, g.transmissionSamplerMap.value = b.texture, g.transmissionSamplerSize.value.set(b.width, b.height), u.transmissionMap && (g.transmissionMap.value = u.transmissionMap, e(u.transmissionMap, g.transmissionMapTransform)), g.thickness.value = u.thickness, u.thicknessMap && (g.thicknessMap.value = u.thicknessMap, e(u.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = u.attenuationDistance, g.attenuationColor.value.copy(u.attenuationColor)), u.anisotropy > 0 && (g.anisotropyVector.value.set(u.anisotropy * Math.cos(u.anisotropyRotation), u.anisotropy * Math.sin(u.anisotropyRotation)), u.anisotropyMap && (g.anisotropyMap.value = u.anisotropyMap, e(u.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = u.specularIntensity, g.specularColor.value.copy(u.specularColor), u.specularColorMap && (g.specularColorMap.value = u.specularColorMap, e(u.specularColorMap, g.specularColorMapTransform)), u.specularIntensityMap && (g.specularIntensityMap.value = u.specularIntensityMap, e(u.specularIntensityMap, g.specularIntensityMapTransform));
  }
  function d(g, u) {
    u.matcap && (g.matcap.value = u.matcap);
  }
  function _(g, u) {
    const b = t.get(u).light;
    g.referencePosition.value.setFromMatrixPosition(b.matrixWorld), g.nearDistance.value = b.shadow.camera.near, g.farDistance.value = b.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function wm(i, t, e, n) {
  let s = {}, r = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(b, E) {
    const y = E.program;
    n.uniformBlockBinding(b, y);
  }
  function c(b, E) {
    let y = s[b.id];
    y === void 0 && (d(b), y = h(b), s[b.id] = y, b.addEventListener("dispose", g));
    const R = E.program;
    n.updateUBOMapping(b, R);
    const w = t.render.frame;
    r[b.id] !== w && (f(b), r[b.id] = w);
  }
  function h(b) {
    const E = p();
    b.__bindingPointIndex = E;
    const y = i.createBuffer(), R = b.__size, w = b.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, y), i.bufferData(i.UNIFORM_BUFFER, R, w), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, E, y), y;
  }
  function p() {
    for (let b = 0; b < a; b++)
      if (o.indexOf(b) === -1)
        return o.push(b), b;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(b) {
    const E = s[b.id], y = b.uniforms, R = b.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, E);
    for (let w = 0, A = y.length; w < A; w++) {
      const P = Array.isArray(y[w]) ? y[w] : [y[w]];
      for (let S = 0, x = P.length; S < x; S++) {
        const C = P[S];
        if (m(C, w, S, R) === !0) {
          const z = C.__offset, F = Array.isArray(C.value) ? C.value : [C.value];
          let B = 0;
          for (let W = 0; W < F.length; W++) {
            const k = F[W], Y = _(k);
            typeof k == "number" || typeof k == "boolean" ? (C.__data[0] = k, i.bufferSubData(i.UNIFORM_BUFFER, z + B, C.__data)) : k.isMatrix3 ? (C.__data[0] = k.elements[0], C.__data[1] = k.elements[1], C.__data[2] = k.elements[2], C.__data[3] = 0, C.__data[4] = k.elements[3], C.__data[5] = k.elements[4], C.__data[6] = k.elements[5], C.__data[7] = 0, C.__data[8] = k.elements[6], C.__data[9] = k.elements[7], C.__data[10] = k.elements[8], C.__data[11] = 0) : (k.toArray(C.__data, B), B += Y.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, z, C.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function m(b, E, y, R) {
    const w = b.value, A = E + "_" + y;
    if (R[A] === void 0)
      return typeof w == "number" || typeof w == "boolean" ? R[A] = w : R[A] = w.clone(), !0;
    {
      const P = R[A];
      if (typeof w == "number" || typeof w == "boolean") {
        if (P !== w)
          return R[A] = w, !0;
      } else if (P.equals(w) === !1)
        return P.copy(w), !0;
    }
    return !1;
  }
  function d(b) {
    const E = b.uniforms;
    let y = 0;
    const R = 16;
    for (let A = 0, P = E.length; A < P; A++) {
      const S = Array.isArray(E[A]) ? E[A] : [E[A]];
      for (let x = 0, C = S.length; x < C; x++) {
        const z = S[x], F = Array.isArray(z.value) ? z.value : [z.value];
        for (let B = 0, W = F.length; B < W; B++) {
          const k = F[B], Y = _(k), O = y % R, tt = O % Y.boundary, dt = O + tt;
          y += tt, dt !== 0 && R - dt < Y.storage && (y += R - dt), z.__data = new Float32Array(Y.storage / Float32Array.BYTES_PER_ELEMENT), z.__offset = y, y += Y.storage;
        }
      }
    }
    const w = y % R;
    return w > 0 && (y += R - w), b.__size = y, b.__cache = {}, this;
  }
  function _(b) {
    const E = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof b == "number" || typeof b == "boolean" ? (E.boundary = 4, E.storage = 4) : b.isVector2 ? (E.boundary = 8, E.storage = 8) : b.isVector3 || b.isColor ? (E.boundary = 16, E.storage = 12) : b.isVector4 ? (E.boundary = 16, E.storage = 16) : b.isMatrix3 ? (E.boundary = 48, E.storage = 48) : b.isMatrix4 ? (E.boundary = 64, E.storage = 64) : b.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", b), E;
  }
  function g(b) {
    const E = b.target;
    E.removeEventListener("dispose", g);
    const y = o.indexOf(E.__bindingPointIndex);
    o.splice(y, 1), i.deleteBuffer(s[E.id]), delete s[E.id], delete r[E.id];
  }
  function u() {
    for (const b in s)
      i.deleteBuffer(s[b]);
    o = [], s = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: u
  };
}
class Am {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer~Options} [parameters] - The configuration parameter.
   */
  constructor(t = {}) {
    const {
      canvas: e = nh(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: p = !1,
      reverseDepthBuffer: f = !1
    } = t;
    this.isWebGLRenderer = !0;
    let m;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      m = n.getContextAttributes().alpha;
    } else
      m = o;
    const d = new Uint32Array(4), _ = new Int32Array(4);
    let g = null, u = null;
    const b = [], E = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled.
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = An, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const y = this;
    let R = !1;
    this._outputColorSpace = Ge;
    let w = 0, A = 0, P = null, S = -1, x = null;
    const C = new ce(), z = new ce();
    let F = null;
    const B = new Lt(0);
    let W = 0, k = e.width, Y = e.height, O = 1, tt = null, dt = null;
    const Tt = new ce(0, 0, k, Y), Ot = new ce(0, 0, k, Y);
    let Jt = !1;
    const q = new Go();
    let ot = !1, yt = !1;
    const ct = new re(), Et = new re(), at = new L(), Q = new ce(), st = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Wt = !1;
    function qt() {
      return P === null ? O : 1;
    }
    let D = n;
    function de(M, U) {
      return e.getContext(M, U);
    }
    try {
      const M = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: p
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r177"), e.addEventListener("webglcontextlost", xt, !1), e.addEventListener("webglcontextrestored", it, !1), e.addEventListener("webglcontextcreationerror", K, !1), D === null) {
        const U = "webgl2";
        if (D = de(U, M), D === null)
          throw de(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (M) {
      throw console.error("THREE.WebGLRenderer: " + M.message), M;
    }
    let Yt, ne, bt, Kt, Pt, zt, Zt, T, v, H, Z, $, X, At, ft, wt, Rt, et, _t, Ut, It, lt, Bt, I;
    function pt() {
      Yt = new Of(D), Yt.init(), lt = new xm(D, Yt), ne = new Pf(D, Yt, t, lt), bt = new _m(D, Yt), ne.reverseDepthBuffer && f && bt.buffers.depth.setReversed(!0), Kt = new zf(D), Pt = new sm(), zt = new vm(D, Yt, bt, Pt, ne, lt, Kt), Zt = new Lf(y), T = new Ff(y), v = new Xh(D), Bt = new Rf(D, v), H = new Bf(D, v, Kt, Bt), Z = new Gf(D, H, v, Kt), _t = new Hf(D, ne, zt), wt = new Df(Pt), $ = new im(y, Zt, T, Yt, ne, Bt, wt), X = new Tm(y, Pt), At = new om(), ft = new dm(Yt), et = new Af(y, Zt, T, bt, Z, m, l), Rt = new mm(y, Z, ne), I = new wm(D, Kt, ne, bt), Ut = new Cf(D, Yt, Kt), It = new kf(D, Yt, Kt), Kt.programs = $.programs, y.capabilities = ne, y.extensions = Yt, y.properties = Pt, y.renderLists = At, y.shadowMap = Rt, y.state = bt, y.info = Kt;
    }
    pt();
    const nt = new Em(y, D);
    this.xr = nt, this.getContext = function() {
      return D;
    }, this.getContextAttributes = function() {
      return D.getContextAttributes();
    }, this.forceContextLoss = function() {
      const M = Yt.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      const M = Yt.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return O;
    }, this.setPixelRatio = function(M) {
      M !== void 0 && (O = M, this.setSize(k, Y, !1));
    }, this.getSize = function(M) {
      return M.set(k, Y);
    }, this.setSize = function(M, U, G = !0) {
      if (nt.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      k = M, Y = U, e.width = Math.floor(M * O), e.height = Math.floor(U * O), G === !0 && (e.style.width = M + "px", e.style.height = U + "px"), this.setViewport(0, 0, M, U);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(k * O, Y * O).floor();
    }, this.setDrawingBufferSize = function(M, U, G) {
      k = M, Y = U, O = G, e.width = Math.floor(M * G), e.height = Math.floor(U * G), this.setViewport(0, 0, M, U);
    }, this.getCurrentViewport = function(M) {
      return M.copy(C);
    }, this.getViewport = function(M) {
      return M.copy(Tt);
    }, this.setViewport = function(M, U, G, V) {
      M.isVector4 ? Tt.set(M.x, M.y, M.z, M.w) : Tt.set(M, U, G, V), bt.viewport(C.copy(Tt).multiplyScalar(O).round());
    }, this.getScissor = function(M) {
      return M.copy(Ot);
    }, this.setScissor = function(M, U, G, V) {
      M.isVector4 ? Ot.set(M.x, M.y, M.z, M.w) : Ot.set(M, U, G, V), bt.scissor(z.copy(Ot).multiplyScalar(O).round());
    }, this.getScissorTest = function() {
      return Jt;
    }, this.setScissorTest = function(M) {
      bt.setScissorTest(Jt = M);
    }, this.setOpaqueSort = function(M) {
      tt = M;
    }, this.setTransparentSort = function(M) {
      dt = M;
    }, this.getClearColor = function(M) {
      return M.copy(et.getClearColor());
    }, this.setClearColor = function() {
      et.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return et.getClearAlpha();
    }, this.setClearAlpha = function() {
      et.setClearAlpha(...arguments);
    }, this.clear = function(M = !0, U = !0, G = !0) {
      let V = 0;
      if (M) {
        let N = !1;
        if (P !== null) {
          const rt = P.texture.format;
          N = rt === ko || rt === Bo || rt === Oo;
        }
        if (N) {
          const rt = P.texture.type, mt = rt === sn || rt === Wn || rt === Gi || rt === Vi || rt === Uo || rt === No, St = et.getClearColor(), vt = et.getClearAlpha(), Nt = St.r, Ft = St.g, Ct = St.b;
          mt ? (d[0] = Nt, d[1] = Ft, d[2] = Ct, d[3] = vt, D.clearBufferuiv(D.COLOR, 0, d)) : (_[0] = Nt, _[1] = Ft, _[2] = Ct, _[3] = vt, D.clearBufferiv(D.COLOR, 0, _));
        } else
          V |= D.COLOR_BUFFER_BIT;
      }
      U && (V |= D.DEPTH_BUFFER_BIT), G && (V |= D.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), D.clear(V);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", xt, !1), e.removeEventListener("webglcontextrestored", it, !1), e.removeEventListener("webglcontextcreationerror", K, !1), et.dispose(), At.dispose(), ft.dispose(), Pt.dispose(), Zt.dispose(), T.dispose(), Z.dispose(), Bt.dispose(), I.dispose(), $.dispose(), nt.dispose(), nt.removeEventListener("sessionstart", qo), nt.removeEventListener("sessionend", Yo), Dn.stop();
    };
    function xt(M) {
      M.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), R = !0;
    }
    function it() {
      console.log("THREE.WebGLRenderer: Context Restored."), R = !1;
      const M = Kt.autoReset, U = Rt.enabled, G = Rt.autoUpdate, V = Rt.needsUpdate, N = Rt.type;
      pt(), Kt.autoReset = M, Rt.enabled = U, Rt.autoUpdate = G, Rt.needsUpdate = V, Rt.type = N;
    }
    function K(M) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function Mt(M) {
      const U = M.target;
      U.removeEventListener("dispose", Mt), Ht(U);
    }
    function Ht(M) {
      le(M), Pt.remove(M);
    }
    function le(M) {
      const U = Pt.get(M).programs;
      U !== void 0 && (U.forEach(function(G) {
        $.releaseProgram(G);
      }), M.isShaderMaterial && $.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, U, G, V, N, rt) {
      U === null && (U = st);
      const mt = N.isMesh && N.matrixWorld.determinant() < 0, St = rl(M, U, G, V, N);
      bt.setMaterial(V, mt);
      let vt = G.index, Nt = 1;
      if (V.wireframe === !0) {
        if (vt = H.getWireframeAttribute(G), vt === void 0) return;
        Nt = 2;
      }
      const Ft = G.drawRange, Ct = G.attributes.position;
      let jt = Ft.start * Nt, se = (Ft.start + Ft.count) * Nt;
      rt !== null && (jt = Math.max(jt, rt.start * Nt), se = Math.min(se, (rt.start + rt.count) * Nt)), vt !== null ? (jt = Math.max(jt, 0), se = Math.min(se, vt.count)) : Ct != null && (jt = Math.max(jt, 0), se = Math.min(se, Ct.count));
      const ue = se - jt;
      if (ue < 0 || ue === 1 / 0) return;
      Bt.setup(N, V, St, G, vt);
      let fe, Qt = Ut;
      if (vt !== null && (fe = v.get(vt), Qt = It, Qt.setIndex(fe)), N.isMesh)
        V.wireframe === !0 ? (bt.setLineWidth(V.wireframeLinewidth * qt()), Qt.setMode(D.LINES)) : Qt.setMode(D.TRIANGLES);
      else if (N.isLine) {
        let Dt = V.linewidth;
        Dt === void 0 && (Dt = 1), bt.setLineWidth(Dt * qt()), N.isLineSegments ? Qt.setMode(D.LINES) : N.isLineLoop ? Qt.setMode(D.LINE_LOOP) : Qt.setMode(D.LINE_STRIP);
      } else N.isPoints ? Qt.setMode(D.POINTS) : N.isSprite && Qt.setMode(D.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          _i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), Qt.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if (Yt.get("WEBGL_multi_draw"))
          Qt.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const Dt = N._multiDrawStarts, Me = N._multiDrawCounts, ee = N._multiDrawCount, qe = vt ? v.get(vt).bytesPerElement : 1, Zn = Pt.get(V).currentProgram.getUniforms();
          for (let Ue = 0; Ue < ee; Ue++)
            Zn.setValue(D, "_gl_DrawID", Ue), Qt.render(Dt[Ue] / qe, Me[Ue]);
        }
      else if (N.isInstancedMesh)
        Qt.renderInstances(jt, ue, N.count);
      else if (G.isInstancedBufferGeometry) {
        const Dt = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0, Me = Math.min(G.instanceCount, Dt);
        Qt.renderInstances(jt, ue, Me);
      } else
        Qt.render(jt, ue);
    };
    function ie(M, U, G) {
      M.transparent === !0 && M.side === pn && M.forceSinglePass === !1 ? (M.side = Ie, M.needsUpdate = !0, $i(M, U, G), M.side = Rn, M.needsUpdate = !0, $i(M, U, G), M.side = pn) : $i(M, U, G);
    }
    this.compile = function(M, U, G = null) {
      G === null && (G = M), u = ft.get(G), u.init(U), E.push(u), G.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (u.pushLight(N), N.castShadow && u.pushShadow(N));
      }), M !== G && M.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (u.pushLight(N), N.castShadow && u.pushShadow(N));
      }), u.setupLights();
      const V = /* @__PURE__ */ new Set();
      return M.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const rt = N.material;
        if (rt)
          if (Array.isArray(rt))
            for (let mt = 0; mt < rt.length; mt++) {
              const St = rt[mt];
              ie(St, G, N), V.add(St);
            }
          else
            ie(rt, G, N), V.add(rt);
      }), u = E.pop(), V;
    }, this.compileAsync = function(M, U, G = null) {
      const V = this.compile(M, U, G);
      return new Promise((N) => {
        function rt() {
          if (V.forEach(function(mt) {
            Pt.get(mt).currentProgram.isReady() && V.delete(mt);
          }), V.size === 0) {
            N(M);
            return;
          }
          setTimeout(rt, 10);
        }
        Yt.get("KHR_parallel_shader_compile") !== null ? rt() : setTimeout(rt, 10);
      });
    };
    let Xe = null;
    function on(M) {
      Xe && Xe(M);
    }
    function qo() {
      Dn.stop();
    }
    function Yo() {
      Dn.start();
    }
    const Dn = new Zc();
    Dn.setAnimationLoop(on), typeof self < "u" && Dn.setContext(self), this.setAnimationLoop = function(M) {
      Xe = M, nt.setAnimationLoop(M), M === null ? Dn.stop() : Dn.start();
    }, nt.addEventListener("sessionstart", qo), nt.addEventListener("sessionend", Yo), this.render = function(M, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (R === !0) return;
      if (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), nt.enabled === !0 && nt.isPresenting === !0 && (nt.cameraAutoUpdate === !0 && nt.updateCamera(U), U = nt.getCamera()), M.isScene === !0 && M.onBeforeRender(y, M, U, P), u = ft.get(M, E.length), u.init(U), E.push(u), Et.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), q.setFromProjectionMatrix(Et), yt = this.localClippingEnabled, ot = wt.init(this.clippingPlanes, yt), g = At.get(M, b.length), g.init(), b.push(g), nt.enabled === !0 && nt.isPresenting === !0) {
        const rt = y.xr.getDepthSensingMesh();
        rt !== null && js(rt, U, -1 / 0, y.sortObjects);
      }
      js(M, U, 0, y.sortObjects), g.finish(), y.sortObjects === !0 && g.sort(tt, dt), Wt = nt.enabled === !1 || nt.isPresenting === !1 || nt.hasDepthSensing() === !1, Wt && et.addToRenderList(g, M), this.info.render.frame++, ot === !0 && wt.beginShadows();
      const G = u.state.shadowsArray;
      Rt.render(G, M, U), ot === !0 && wt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const V = g.opaque, N = g.transmissive;
      if (u.setupLights(), U.isArrayCamera) {
        const rt = U.cameras;
        if (N.length > 0)
          for (let mt = 0, St = rt.length; mt < St; mt++) {
            const vt = rt[mt];
            jo(V, N, M, vt);
          }
        Wt && et.render(M);
        for (let mt = 0, St = rt.length; mt < St; mt++) {
          const vt = rt[mt];
          Zo(g, M, vt, vt.viewport);
        }
      } else
        N.length > 0 && jo(V, N, M, U), Wt && et.render(M), Zo(g, M, U);
      P !== null && A === 0 && (zt.updateMultisampleRenderTarget(P), zt.updateRenderTargetMipmap(P)), M.isScene === !0 && M.onAfterRender(y, M, U), Bt.resetDefaultState(), S = -1, x = null, E.pop(), E.length > 0 ? (u = E[E.length - 1], ot === !0 && wt.setGlobalState(y.clippingPlanes, u.state.camera)) : u = null, b.pop(), b.length > 0 ? g = b[b.length - 1] : g = null;
    };
    function js(M, U, G, V) {
      if (M.visible === !1) return;
      if (M.layers.test(U.layers)) {
        if (M.isGroup)
          G = M.renderOrder;
        else if (M.isLOD)
          M.autoUpdate === !0 && M.update(U);
        else if (M.isLight)
          u.pushLight(M), M.castShadow && u.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || q.intersectsSprite(M)) {
            V && Q.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Et);
            const mt = Z.update(M), St = M.material;
            St.visible && g.push(M, mt, St, G, Q.z, null);
          }
        } else if ((M.isMesh || M.isLine || M.isPoints) && (!M.frustumCulled || q.intersectsObject(M))) {
          const mt = Z.update(M), St = M.material;
          if (V && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), Q.copy(M.boundingSphere.center)) : (mt.boundingSphere === null && mt.computeBoundingSphere(), Q.copy(mt.boundingSphere.center)), Q.applyMatrix4(M.matrixWorld).applyMatrix4(Et)), Array.isArray(St)) {
            const vt = mt.groups;
            for (let Nt = 0, Ft = vt.length; Nt < Ft; Nt++) {
              const Ct = vt[Nt], jt = St[Ct.materialIndex];
              jt && jt.visible && g.push(M, mt, jt, G, Q.z, Ct);
            }
          } else St.visible && g.push(M, mt, St, G, Q.z, null);
        }
      }
      const rt = M.children;
      for (let mt = 0, St = rt.length; mt < St; mt++)
        js(rt[mt], U, G, V);
    }
    function Zo(M, U, G, V) {
      const N = M.opaque, rt = M.transmissive, mt = M.transparent;
      u.setupLightsView(G), ot === !0 && wt.setGlobalState(y.clippingPlanes, G), V && bt.viewport(C.copy(V)), N.length > 0 && Ki(N, U, G), rt.length > 0 && Ki(rt, U, G), mt.length > 0 && Ki(mt, U, G), bt.buffers.depth.setTest(!0), bt.buffers.depth.setMask(!0), bt.buffers.color.setMask(!0), bt.setPolygonOffset(!1);
    }
    function jo(M, U, G, V) {
      if ((G.isScene === !0 ? G.overrideMaterial : null) !== null)
        return;
      u.state.transmissionRenderTarget[V.id] === void 0 && (u.state.transmissionRenderTarget[V.id] = new Xn(1, 1, {
        generateMipmaps: !0,
        type: Yt.has("EXT_color_buffer_half_float") || Yt.has("EXT_color_buffer_float") ? Zi : sn,
        minFilter: Vn,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: te.workingColorSpace
      }));
      const rt = u.state.transmissionRenderTarget[V.id], mt = V.viewport || C;
      rt.setSize(mt.z * y.transmissionResolutionScale, mt.w * y.transmissionResolutionScale);
      const St = y.getRenderTarget();
      y.setRenderTarget(rt), y.getClearColor(B), W = y.getClearAlpha(), W < 1 && y.setClearColor(16777215, 0.5), y.clear(), Wt && et.render(G);
      const vt = y.toneMapping;
      y.toneMapping = An;
      const Nt = V.viewport;
      if (V.viewport !== void 0 && (V.viewport = void 0), u.setupLightsView(V), ot === !0 && wt.setGlobalState(y.clippingPlanes, V), Ki(M, G, V), zt.updateMultisampleRenderTarget(rt), zt.updateRenderTargetMipmap(rt), Yt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Ft = !1;
        for (let Ct = 0, jt = U.length; Ct < jt; Ct++) {
          const se = U[Ct], ue = se.object, fe = se.geometry, Qt = se.material, Dt = se.group;
          if (Qt.side === pn && ue.layers.test(V.layers)) {
            const Me = Qt.side;
            Qt.side = Ie, Qt.needsUpdate = !0, Ko(ue, G, V, fe, Qt, Dt), Qt.side = Me, Qt.needsUpdate = !0, Ft = !0;
          }
        }
        Ft === !0 && (zt.updateMultisampleRenderTarget(rt), zt.updateRenderTargetMipmap(rt));
      }
      y.setRenderTarget(St), y.setClearColor(B, W), Nt !== void 0 && (V.viewport = Nt), y.toneMapping = vt;
    }
    function Ki(M, U, G) {
      const V = U.isScene === !0 ? U.overrideMaterial : null;
      for (let N = 0, rt = M.length; N < rt; N++) {
        const mt = M[N], St = mt.object, vt = mt.geometry, Nt = mt.group;
        let Ft = mt.material;
        Ft.allowOverride === !0 && V !== null && (Ft = V), St.layers.test(G.layers) && Ko(St, U, G, vt, Ft, Nt);
      }
    }
    function Ko(M, U, G, V, N, rt) {
      M.onBeforeRender(y, U, G, V, N, rt), M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix), N.onBeforeRender(y, U, G, V, M, rt), N.transparent === !0 && N.side === pn && N.forceSinglePass === !1 ? (N.side = Ie, N.needsUpdate = !0, y.renderBufferDirect(G, U, V, N, M, rt), N.side = Rn, N.needsUpdate = !0, y.renderBufferDirect(G, U, V, N, M, rt), N.side = pn) : y.renderBufferDirect(G, U, V, N, M, rt), M.onAfterRender(y, U, G, V, N, rt);
    }
    function $i(M, U, G) {
      U.isScene !== !0 && (U = st);
      const V = Pt.get(M), N = u.state.lights, rt = u.state.shadowsArray, mt = N.state.version, St = $.getParameters(M, N.state, rt, U, G), vt = $.getProgramCacheKey(St);
      let Nt = V.programs;
      V.environment = M.isMeshStandardMaterial ? U.environment : null, V.fog = U.fog, V.envMap = (M.isMeshStandardMaterial ? T : Zt).get(M.envMap || V.environment), V.envMapRotation = V.environment !== null && M.envMap === null ? U.environmentRotation : M.envMapRotation, Nt === void 0 && (M.addEventListener("dispose", Mt), Nt = /* @__PURE__ */ new Map(), V.programs = Nt);
      let Ft = Nt.get(vt);
      if (Ft !== void 0) {
        if (V.currentProgram === Ft && V.lightsStateVersion === mt)
          return Jo(M, St), Ft;
      } else
        St.uniforms = $.getUniforms(M), M.onBeforeCompile(St, y), Ft = $.acquireProgram(St, vt), Nt.set(vt, Ft), V.uniforms = St.uniforms;
      const Ct = V.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === !0) && (Ct.clippingPlanes = wt.uniform), Jo(M, St), V.needsLights = al(M), V.lightsStateVersion = mt, V.needsLights && (Ct.ambientLightColor.value = N.state.ambient, Ct.lightProbe.value = N.state.probe, Ct.directionalLights.value = N.state.directional, Ct.directionalLightShadows.value = N.state.directionalShadow, Ct.spotLights.value = N.state.spot, Ct.spotLightShadows.value = N.state.spotShadow, Ct.rectAreaLights.value = N.state.rectArea, Ct.ltc_1.value = N.state.rectAreaLTC1, Ct.ltc_2.value = N.state.rectAreaLTC2, Ct.pointLights.value = N.state.point, Ct.pointLightShadows.value = N.state.pointShadow, Ct.hemisphereLights.value = N.state.hemi, Ct.directionalShadowMap.value = N.state.directionalShadowMap, Ct.directionalShadowMatrix.value = N.state.directionalShadowMatrix, Ct.spotShadowMap.value = N.state.spotShadowMap, Ct.spotLightMatrix.value = N.state.spotLightMatrix, Ct.spotLightMap.value = N.state.spotLightMap, Ct.pointShadowMap.value = N.state.pointShadowMap, Ct.pointShadowMatrix.value = N.state.pointShadowMatrix), V.currentProgram = Ft, V.uniformsList = null, Ft;
    }
    function $o(M) {
      if (M.uniformsList === null) {
        const U = M.currentProgram.getUniforms();
        M.uniformsList = Bs.seqWithValue(U.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function Jo(M, U) {
      const G = Pt.get(M);
      G.outputColorSpace = U.outputColorSpace, G.batching = U.batching, G.batchingColor = U.batchingColor, G.instancing = U.instancing, G.instancingColor = U.instancingColor, G.instancingMorph = U.instancingMorph, G.skinning = U.skinning, G.morphTargets = U.morphTargets, G.morphNormals = U.morphNormals, G.morphColors = U.morphColors, G.morphTargetsCount = U.morphTargetsCount, G.numClippingPlanes = U.numClippingPlanes, G.numIntersection = U.numClipIntersection, G.vertexAlphas = U.vertexAlphas, G.vertexTangents = U.vertexTangents, G.toneMapping = U.toneMapping;
    }
    function rl(M, U, G, V, N) {
      U.isScene !== !0 && (U = st), zt.resetTextureUnits();
      const rt = U.fog, mt = V.isMeshStandardMaterial ? U.environment : null, St = P === null ? y.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : Ei, vt = (V.isMeshStandardMaterial ? T : Zt).get(V.envMap || mt), Nt = V.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4, Ft = !!G.attributes.tangent && (!!V.normalMap || V.anisotropy > 0), Ct = !!G.morphAttributes.position, jt = !!G.morphAttributes.normal, se = !!G.morphAttributes.color;
      let ue = An;
      V.toneMapped && (P === null || P.isXRRenderTarget === !0) && (ue = y.toneMapping);
      const fe = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, Qt = fe !== void 0 ? fe.length : 0, Dt = Pt.get(V), Me = u.state.lights;
      if (ot === !0 && (yt === !0 || M !== x)) {
        const Ae = M === x && V.id === S;
        wt.setState(V, M, Ae);
      }
      let ee = !1;
      V.version === Dt.__version ? (Dt.needsLights && Dt.lightsStateVersion !== Me.state.version || Dt.outputColorSpace !== St || N.isBatchedMesh && Dt.batching === !1 || !N.isBatchedMesh && Dt.batching === !0 || N.isBatchedMesh && Dt.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Dt.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Dt.instancing === !1 || !N.isInstancedMesh && Dt.instancing === !0 || N.isSkinnedMesh && Dt.skinning === !1 || !N.isSkinnedMesh && Dt.skinning === !0 || N.isInstancedMesh && Dt.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Dt.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Dt.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Dt.instancingMorph === !1 && N.morphTexture !== null || Dt.envMap !== vt || V.fog === !0 && Dt.fog !== rt || Dt.numClippingPlanes !== void 0 && (Dt.numClippingPlanes !== wt.numPlanes || Dt.numIntersection !== wt.numIntersection) || Dt.vertexAlphas !== Nt || Dt.vertexTangents !== Ft || Dt.morphTargets !== Ct || Dt.morphNormals !== jt || Dt.morphColors !== se || Dt.toneMapping !== ue || Dt.morphTargetsCount !== Qt) && (ee = !0) : (ee = !0, Dt.__version = V.version);
      let qe = Dt.currentProgram;
      ee === !0 && (qe = $i(V, U, N));
      let Zn = !1, Ue = !1, Ri = !1;
      const he = qe.getUniforms(), ke = Dt.uniforms;
      if (bt.useProgram(qe.program) && (Zn = !0, Ue = !0, Ri = !0), V.id !== S && (S = V.id, Ue = !0), Zn || x !== M) {
        bt.buffers.depth.getReversed() ? (ct.copy(M.projectionMatrix), sh(ct), rh(ct), he.setValue(D, "projectionMatrix", ct)) : he.setValue(D, "projectionMatrix", M.projectionMatrix), he.setValue(D, "viewMatrix", M.matrixWorldInverse);
        const Pe = he.map.cameraPosition;
        Pe !== void 0 && Pe.setValue(D, at.setFromMatrixPosition(M.matrixWorld)), ne.logarithmicDepthBuffer && he.setValue(
          D,
          "logDepthBufFC",
          2 / (Math.log(M.far + 1) / Math.LN2)
        ), (V.isMeshPhongMaterial || V.isMeshToonMaterial || V.isMeshLambertMaterial || V.isMeshBasicMaterial || V.isMeshStandardMaterial || V.isShaderMaterial) && he.setValue(D, "isOrthographic", M.isOrthographicCamera === !0), x !== M && (x = M, Ue = !0, Ri = !0);
      }
      if (N.isSkinnedMesh) {
        he.setOptional(D, N, "bindMatrix"), he.setOptional(D, N, "bindMatrixInverse");
        const Ae = N.skeleton;
        Ae && (Ae.boneTexture === null && Ae.computeBoneTexture(), he.setValue(D, "boneTexture", Ae.boneTexture, zt));
      }
      N.isBatchedMesh && (he.setOptional(D, N, "batchingTexture"), he.setValue(D, "batchingTexture", N._matricesTexture, zt), he.setOptional(D, N, "batchingIdTexture"), he.setValue(D, "batchingIdTexture", N._indirectTexture, zt), he.setOptional(D, N, "batchingColorTexture"), N._colorsTexture !== null && he.setValue(D, "batchingColorTexture", N._colorsTexture, zt));
      const ze = G.morphAttributes;
      if ((ze.position !== void 0 || ze.normal !== void 0 || ze.color !== void 0) && _t.update(N, G, qe), (Ue || Dt.receiveShadow !== N.receiveShadow) && (Dt.receiveShadow = N.receiveShadow, he.setValue(D, "receiveShadow", N.receiveShadow)), V.isMeshGouraudMaterial && V.envMap !== null && (ke.envMap.value = vt, ke.flipEnvMap.value = vt.isCubeTexture && vt.isRenderTargetTexture === !1 ? -1 : 1), V.isMeshStandardMaterial && V.envMap === null && U.environment !== null && (ke.envMapIntensity.value = U.environmentIntensity), Ue && (he.setValue(D, "toneMappingExposure", y.toneMappingExposure), Dt.needsLights && ol(ke, Ri), rt && V.fog === !0 && X.refreshFogUniforms(ke, rt), X.refreshMaterialUniforms(ke, V, O, Y, u.state.transmissionRenderTarget[M.id]), Bs.upload(D, $o(Dt), ke, zt)), V.isShaderMaterial && V.uniformsNeedUpdate === !0 && (Bs.upload(D, $o(Dt), ke, zt), V.uniformsNeedUpdate = !1), V.isSpriteMaterial && he.setValue(D, "center", N.center), he.setValue(D, "modelViewMatrix", N.modelViewMatrix), he.setValue(D, "normalMatrix", N.normalMatrix), he.setValue(D, "modelMatrix", N.matrixWorld), V.isShaderMaterial || V.isRawShaderMaterial) {
        const Ae = V.uniformsGroups;
        for (let Pe = 0, Ks = Ae.length; Pe < Ks; Pe++) {
          const Ln = Ae[Pe];
          I.update(Ln, qe), I.bind(Ln, qe);
        }
      }
      return qe;
    }
    function ol(M, U) {
      M.ambientLightColor.needsUpdate = U, M.lightProbe.needsUpdate = U, M.directionalLights.needsUpdate = U, M.directionalLightShadows.needsUpdate = U, M.pointLights.needsUpdate = U, M.pointLightShadows.needsUpdate = U, M.spotLights.needsUpdate = U, M.spotLightShadows.needsUpdate = U, M.rectAreaLights.needsUpdate = U, M.hemisphereLights.needsUpdate = U;
    }
    function al(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return w;
    }, this.getActiveMipmapLevel = function() {
      return A;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(M, U, G) {
      const V = Pt.get(M);
      V.__autoAllocateDepthBuffer = M.resolveDepthBuffer === !1, V.__autoAllocateDepthBuffer === !1 && (V.__useRenderToTexture = !1), Pt.get(M.texture).__webglTexture = U, Pt.get(M.depthTexture).__webglTexture = V.__autoAllocateDepthBuffer ? void 0 : G, V.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(M, U) {
      const G = Pt.get(M);
      G.__webglFramebuffer = U, G.__useDefaultFramebuffer = U === void 0;
    };
    const cl = D.createFramebuffer();
    this.setRenderTarget = function(M, U = 0, G = 0) {
      P = M, w = U, A = G;
      let V = !0, N = null, rt = !1, mt = !1;
      if (M) {
        const vt = Pt.get(M);
        if (vt.__useDefaultFramebuffer !== void 0)
          bt.bindFramebuffer(D.FRAMEBUFFER, null), V = !1;
        else if (vt.__webglFramebuffer === void 0)
          zt.setupRenderTarget(M);
        else if (vt.__hasExternalTextures)
          zt.rebindTextures(M, Pt.get(M.texture).__webglTexture, Pt.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          const Ct = M.depthTexture;
          if (vt.__boundDepthTexture !== Ct) {
            if (Ct !== null && Pt.has(Ct) && (M.width !== Ct.image.width || M.height !== Ct.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            zt.setupDepthRenderbuffer(M);
          }
        }
        const Nt = M.texture;
        (Nt.isData3DTexture || Nt.isDataArrayTexture || Nt.isCompressedArrayTexture) && (mt = !0);
        const Ft = Pt.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Ft[U]) ? N = Ft[U][G] : N = Ft[U], rt = !0) : M.samples > 0 && zt.useMultisampledRTT(M) === !1 ? N = Pt.get(M).__webglMultisampledFramebuffer : Array.isArray(Ft) ? N = Ft[G] : N = Ft, C.copy(M.viewport), z.copy(M.scissor), F = M.scissorTest;
      } else
        C.copy(Tt).multiplyScalar(O).floor(), z.copy(Ot).multiplyScalar(O).floor(), F = Jt;
      if (G !== 0 && (N = cl), bt.bindFramebuffer(D.FRAMEBUFFER, N) && V && bt.drawBuffers(M, N), bt.viewport(C), bt.scissor(z), bt.setScissorTest(F), rt) {
        const vt = Pt.get(M.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_CUBE_MAP_POSITIVE_X + U, vt.__webglTexture, G);
      } else if (mt) {
        const vt = Pt.get(M.texture), Nt = U;
        D.framebufferTextureLayer(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, vt.__webglTexture, G, Nt);
      } else if (M !== null && G !== 0) {
        const vt = Pt.get(M.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, vt.__webglTexture, G);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(M, U, G, V, N, rt, mt, St = 0) {
      if (!(M && M.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let vt = Pt.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && mt !== void 0 && (vt = vt[mt]), vt) {
        bt.bindFramebuffer(D.FRAMEBUFFER, vt);
        try {
          const Nt = M.textures[St], Ft = Nt.format, Ct = Nt.type;
          if (!ne.textureFormatReadable(Ft)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!ne.textureTypeReadable(Ct)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= M.width - V && G >= 0 && G <= M.height - N && (M.textures.length > 1 && D.readBuffer(D.COLOR_ATTACHMENT0 + St), D.readPixels(U, G, V, N, lt.convert(Ft), lt.convert(Ct), rt));
        } finally {
          const Nt = P !== null ? Pt.get(P).__webglFramebuffer : null;
          bt.bindFramebuffer(D.FRAMEBUFFER, Nt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, U, G, V, N, rt, mt, St = 0) {
      if (!(M && M.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let vt = Pt.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && mt !== void 0 && (vt = vt[mt]), vt)
        if (U >= 0 && U <= M.width - V && G >= 0 && G <= M.height - N) {
          bt.bindFramebuffer(D.FRAMEBUFFER, vt);
          const Nt = M.textures[St], Ft = Nt.format, Ct = Nt.type;
          if (!ne.textureFormatReadable(Ft))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!ne.textureTypeReadable(Ct))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const jt = D.createBuffer();
          D.bindBuffer(D.PIXEL_PACK_BUFFER, jt), D.bufferData(D.PIXEL_PACK_BUFFER, rt.byteLength, D.STREAM_READ), M.textures.length > 1 && D.readBuffer(D.COLOR_ATTACHMENT0 + St), D.readPixels(U, G, V, N, lt.convert(Ft), lt.convert(Ct), 0);
          const se = P !== null ? Pt.get(P).__webglFramebuffer : null;
          bt.bindFramebuffer(D.FRAMEBUFFER, se);
          const ue = D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return D.flush(), await ih(D, ue, 4), D.bindBuffer(D.PIXEL_PACK_BUFFER, jt), D.getBufferSubData(D.PIXEL_PACK_BUFFER, 0, rt), D.deleteBuffer(jt), D.deleteSync(ue), rt;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(M, U = null, G = 0) {
      const V = Math.pow(2, -G), N = Math.floor(M.image.width * V), rt = Math.floor(M.image.height * V), mt = U !== null ? U.x : 0, St = U !== null ? U.y : 0;
      zt.setTexture2D(M, 0), D.copyTexSubImage2D(D.TEXTURE_2D, G, 0, 0, mt, St, N, rt), bt.unbindTexture();
    };
    const ll = D.createFramebuffer(), hl = D.createFramebuffer();
    this.copyTextureToTexture = function(M, U, G = null, V = null, N = 0, rt = null) {
      rt === null && (N !== 0 ? (_i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), rt = N, N = 0) : rt = 0);
      let mt, St, vt, Nt, Ft, Ct, jt, se, ue;
      const fe = M.isCompressedTexture ? M.mipmaps[rt] : M.image;
      if (G !== null)
        mt = G.max.x - G.min.x, St = G.max.y - G.min.y, vt = G.isBox3 ? G.max.z - G.min.z : 1, Nt = G.min.x, Ft = G.min.y, Ct = G.isBox3 ? G.min.z : 0;
      else {
        const ze = Math.pow(2, -N);
        mt = Math.floor(fe.width * ze), St = Math.floor(fe.height * ze), M.isDataArrayTexture ? vt = fe.depth : M.isData3DTexture ? vt = Math.floor(fe.depth * ze) : vt = 1, Nt = 0, Ft = 0, Ct = 0;
      }
      V !== null ? (jt = V.x, se = V.y, ue = V.z) : (jt = 0, se = 0, ue = 0);
      const Qt = lt.convert(U.format), Dt = lt.convert(U.type);
      let Me;
      U.isData3DTexture ? (zt.setTexture3D(U, 0), Me = D.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (zt.setTexture2DArray(U, 0), Me = D.TEXTURE_2D_ARRAY) : (zt.setTexture2D(U, 0), Me = D.TEXTURE_2D), D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL, U.flipY), D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), D.pixelStorei(D.UNPACK_ALIGNMENT, U.unpackAlignment);
      const ee = D.getParameter(D.UNPACK_ROW_LENGTH), qe = D.getParameter(D.UNPACK_IMAGE_HEIGHT), Zn = D.getParameter(D.UNPACK_SKIP_PIXELS), Ue = D.getParameter(D.UNPACK_SKIP_ROWS), Ri = D.getParameter(D.UNPACK_SKIP_IMAGES);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, fe.width), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, fe.height), D.pixelStorei(D.UNPACK_SKIP_PIXELS, Nt), D.pixelStorei(D.UNPACK_SKIP_ROWS, Ft), D.pixelStorei(D.UNPACK_SKIP_IMAGES, Ct);
      const he = M.isDataArrayTexture || M.isData3DTexture, ke = U.isDataArrayTexture || U.isData3DTexture;
      if (M.isDepthTexture) {
        const ze = Pt.get(M), Ae = Pt.get(U), Pe = Pt.get(ze.__renderTarget), Ks = Pt.get(Ae.__renderTarget);
        bt.bindFramebuffer(D.READ_FRAMEBUFFER, Pe.__webglFramebuffer), bt.bindFramebuffer(D.DRAW_FRAMEBUFFER, Ks.__webglFramebuffer);
        for (let Ln = 0; Ln < vt; Ln++)
          he && (D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Pt.get(M).__webglTexture, N, Ct + Ln), D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Pt.get(U).__webglTexture, rt, ue + Ln)), D.blitFramebuffer(Nt, Ft, mt, St, jt, se, mt, St, D.DEPTH_BUFFER_BIT, D.NEAREST);
        bt.bindFramebuffer(D.READ_FRAMEBUFFER, null), bt.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else if (N !== 0 || M.isRenderTargetTexture || Pt.has(M)) {
        const ze = Pt.get(M), Ae = Pt.get(U);
        bt.bindFramebuffer(D.READ_FRAMEBUFFER, ll), bt.bindFramebuffer(D.DRAW_FRAMEBUFFER, hl);
        for (let Pe = 0; Pe < vt; Pe++)
          he ? D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, ze.__webglTexture, N, Ct + Pe) : D.framebufferTexture2D(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, ze.__webglTexture, N), ke ? D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Ae.__webglTexture, rt, ue + Pe) : D.framebufferTexture2D(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, Ae.__webglTexture, rt), N !== 0 ? D.blitFramebuffer(Nt, Ft, mt, St, jt, se, mt, St, D.COLOR_BUFFER_BIT, D.NEAREST) : ke ? D.copyTexSubImage3D(Me, rt, jt, se, ue + Pe, Nt, Ft, mt, St) : D.copyTexSubImage2D(Me, rt, jt, se, Nt, Ft, mt, St);
        bt.bindFramebuffer(D.READ_FRAMEBUFFER, null), bt.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else
        ke ? M.isDataTexture || M.isData3DTexture ? D.texSubImage3D(Me, rt, jt, se, ue, mt, St, vt, Qt, Dt, fe.data) : U.isCompressedArrayTexture ? D.compressedTexSubImage3D(Me, rt, jt, se, ue, mt, St, vt, Qt, fe.data) : D.texSubImage3D(Me, rt, jt, se, ue, mt, St, vt, Qt, Dt, fe) : M.isDataTexture ? D.texSubImage2D(D.TEXTURE_2D, rt, jt, se, mt, St, Qt, Dt, fe.data) : M.isCompressedTexture ? D.compressedTexSubImage2D(D.TEXTURE_2D, rt, jt, se, fe.width, fe.height, Qt, fe.data) : D.texSubImage2D(D.TEXTURE_2D, rt, jt, se, mt, St, Qt, Dt, fe);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, ee), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, qe), D.pixelStorei(D.UNPACK_SKIP_PIXELS, Zn), D.pixelStorei(D.UNPACK_SKIP_ROWS, Ue), D.pixelStorei(D.UNPACK_SKIP_IMAGES, Ri), rt === 0 && U.generateMipmaps && D.generateMipmap(Me), bt.unbindTexture();
    }, this.copyTextureToTexture3D = function(M, U, G = null, V = null, N = 0) {
      return _i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(M, U, G, V, N);
    }, this.initRenderTarget = function(M) {
      Pt.get(M).__webglFramebuffer === void 0 && zt.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? zt.setTextureCube(M, 0) : M.isData3DTexture ? zt.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? zt.setTexture2DArray(M, 0) : zt.setTexture2D(M, 0), bt.unbindTexture();
    }, this.resetState = function() {
      w = 0, A = 0, P = null, bt.reset(), Bt.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  /**
   * Defines the coordinate system of the renderer.
   *
   * In `WebGLRenderer`, the value is always `WebGLCoordinateSystem`.
   *
   * @type {WebGLCoordinateSystem|WebGPUCoordinateSystem}
   * @default WebGLCoordinateSystem
   * @readonly
   */
  get coordinateSystem() {
    return mn;
  }
  /**
   * Defines the output color space of the renderer.
   *
   * @type {SRGBColorSpace|LinearSRGBColorSpace}
   * @default SRGBColorSpace
   */
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorSpace = te._getDrawingBufferColorSpace(t), e.unpackColorSpace = te._getUnpackColorSpace();
  }
}
const cc = { type: "change" }, Xo = { type: "start" }, Qc = { type: "end" }, Ts = new Xs(), lc = new fn(), Rm = Math.cos(70 * eh.DEG2RAD), ge = new L(), Le = 2 * Math.PI, ae = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
}, Ur = 1e-6;
class Cm extends Vh {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLDOMElement} domElement - The HTML element used for event listeners.
   */
  constructor(t, e = null) {
    super(t, e), this.state = ae.NONE, this.target = new L(), this.cursor = new L(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: mi.ROTATE, MIDDLE: mi.DOLLY, RIGHT: mi.PAN }, this.touches = { ONE: di.ROTATE, TWO: di.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new L(), this._lastQuaternion = new Cn(), this._lastTargetPosition = new L(), this._quat = new Cn().setFromUnitVectors(t.up, new L(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Fa(), this._sphericalDelta = new Fa(), this._scale = 1, this._panOffset = new L(), this._rotateStart = new kt(), this._rotateEnd = new kt(), this._rotateDelta = new kt(), this._panStart = new kt(), this._panEnd = new kt(), this._panDelta = new kt(), this._dollyStart = new kt(), this._dollyEnd = new kt(), this._dollyDelta = new kt(), this._dollyDirection = new L(), this._mouse = new kt(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = Dm.bind(this), this._onPointerDown = Pm.bind(this), this._onPointerUp = Lm.bind(this), this._onContextMenu = km.bind(this), this._onMouseWheel = Nm.bind(this), this._onKeyDown = Fm.bind(this), this._onTouchStart = Om.bind(this), this._onTouchMove = Bm.bind(this), this._onMouseDown = Im.bind(this), this._onMouseMove = Um.bind(this), this._interceptControlDown = zm.bind(this), this._interceptControlUp = Hm.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
  }
  connect(t) {
    super.connect(t), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  /**
   * Get the current vertical rotation, in radians.
   *
   * @return {number} The current vertical rotation, in radians.
   */
  getPolarAngle() {
    return this._spherical.phi;
  }
  /**
   * Get the current horizontal rotation, in radians.
   *
   * @return {number} The current horizontal rotation, in radians.
   */
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  /**
   * Returns the distance from the camera to the target.
   *
   * @return {number} The distance from the camera to the target.
   */
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  /**
   * Adds key event listeners to the given DOM element.
   * `window` is a recommended argument for using this method.
   *
   * @param {HTMLDOMElement} domElement - The DOM element
   */
  listenToKeyEvents(t) {
    t.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = t;
  }
  /**
   * Removes the key event listener previously defined with `listenToKeyEvents()`.
   */
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  /**
   * Save the current state of the controls. This can later be recovered with `reset()`.
   */
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  /**
   * Reset the controls to their state from either the last time the `saveState()`
   * was called, or the initial state.
   */
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(cc), this.update(), this.state = ae.NONE;
  }
  update(t = null) {
    const e = this.object.position;
    ge.copy(e).sub(this.target), ge.applyQuaternion(this._quat), this._spherical.setFromVector3(ge), this.autoRotate && this.state === ae.NONE && this._rotateLeft(this._getAutoRotationAngle(t)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, s = this.maxAzimuthAngle;
    isFinite(n) && isFinite(s) && (n < -Math.PI ? n += Le : n > Math.PI && (n -= Le), s < -Math.PI ? s += Le : s > Math.PI && (s -= Le), n <= s ? this._spherical.theta = Math.max(n, Math.min(s, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + s) / 2 ? Math.max(n, this._spherical.theta) : Math.min(s, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let r = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = o != this._spherical.radius;
    }
    if (ge.setFromSpherical(this._spherical), ge.applyQuaternion(this._quatInverse), e.copy(this.target).add(ge), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        const a = ge.length();
        o = this._clampDistance(a * this._scale);
        const l = a - o;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), r = !!l;
      } else if (this.object.isOrthographicCamera) {
        const a = new L(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        const l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = l !== this.object.zoom;
        const c = new L(this._mouse.x, this._mouse.y, 0);
        c.unproject(this.object), this.object.position.sub(c).add(a), this.object.updateMatrixWorld(), o = ge.length();
      } else
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (Ts.origin.copy(this.object.position), Ts.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Ts.direction)) < Rm ? this.object.lookAt(this.target) : (lc.setFromNormalAndCoplanarPoint(this.object.up, this.target), Ts.intersectPlane(lc, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), r = !0);
    }
    return this._scale = 1, this._performCursorZoom = !1, r || this._lastPosition.distanceToSquared(this.object.position) > Ur || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Ur || this._lastTargetPosition.distanceToSquared(this.target) > Ur ? (this.dispatchEvent(cc), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
  }
  _getAutoRotationAngle(t) {
    return t !== null ? Le / 60 * this.autoRotateSpeed * t : Le / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(t) {
    const e = Math.abs(t * 0.01);
    return Math.pow(0.95, this.zoomSpeed * e);
  }
  _rotateLeft(t) {
    this._sphericalDelta.theta -= t;
  }
  _rotateUp(t) {
    this._sphericalDelta.phi -= t;
  }
  _panLeft(t, e) {
    ge.setFromMatrixColumn(e, 0), ge.multiplyScalar(-t), this._panOffset.add(ge);
  }
  _panUp(t, e) {
    this.screenSpacePanning === !0 ? ge.setFromMatrixColumn(e, 1) : (ge.setFromMatrixColumn(e, 0), ge.crossVectors(this.object.up, ge)), ge.multiplyScalar(t), this._panOffset.add(ge);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(t, e) {
    const n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const s = this.object.position;
      ge.copy(s).sub(this.target);
      let r = ge.length();
      r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * t * r / n.clientHeight, this.object.matrix), this._panUp(2 * e * r / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(t * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(e * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
  }
  _dollyOut(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _dollyIn(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _updateZoomParameters(t, e) {
    if (!this.zoomToCursor)
      return;
    this._performCursorZoom = !0;
    const n = this.domElement.getBoundingClientRect(), s = t - n.left, r = e - n.top, o = n.width, a = n.height;
    this._mouse.x = s / o * 2 - 1, this._mouse.y = -(r / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(t) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, t));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(t) {
    this._rotateStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownDolly(t) {
    this._updateZoomParameters(t.clientX, t.clientX), this._dollyStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownPan(t) {
    this._panStart.set(t.clientX, t.clientY);
  }
  _handleMouseMoveRotate(t) {
    this._rotateEnd.set(t.clientX, t.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(Le * this._rotateDelta.x / e.clientHeight), this._rotateUp(Le * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(t) {
    this._dollyEnd.set(t.clientX, t.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(t) {
    this._panEnd.set(t.clientX, t.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(t) {
    this._updateZoomParameters(t.clientX, t.clientY), t.deltaY < 0 ? this._dollyIn(this._getZoomScale(t.deltaY)) : t.deltaY > 0 && this._dollyOut(this._getZoomScale(t.deltaY)), this.update();
  }
  _handleKeyDown(t) {
    let e = !1;
    switch (t.code) {
      case this.keys.UP:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateUp(Le * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), e = !0;
        break;
      case this.keys.BOTTOM:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateUp(-Le * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), e = !0;
        break;
      case this.keys.LEFT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateLeft(Le * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), e = !0;
        break;
      case this.keys.RIGHT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateLeft(-Le * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), e = !0;
        break;
    }
    e && (t.preventDefault(), this.update());
  }
  _handleTouchStartRotate(t) {
    if (this._pointers.length === 1)
      this._rotateStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), s = 0.5 * (t.pageY + e.y);
      this._rotateStart.set(n, s);
    }
  }
  _handleTouchStartPan(t) {
    if (this._pointers.length === 1)
      this._panStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), s = 0.5 * (t.pageY + e.y);
      this._panStart.set(n, s);
    }
  }
  _handleTouchStartDolly(t) {
    const e = this._getSecondPointerPosition(t), n = t.pageX - e.x, s = t.pageY - e.y, r = Math.sqrt(n * n + s * s);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enablePan && this._handleTouchStartPan(t);
  }
  _handleTouchStartDollyRotate(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enableRotate && this._handleTouchStartRotate(t);
  }
  _handleTouchMoveRotate(t) {
    if (this._pointers.length == 1)
      this._rotateEnd.set(t.pageX, t.pageY);
    else {
      const n = this._getSecondPointerPosition(t), s = 0.5 * (t.pageX + n.x), r = 0.5 * (t.pageY + n.y);
      this._rotateEnd.set(s, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(Le * this._rotateDelta.x / e.clientHeight), this._rotateUp(Le * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(t) {
    if (this._pointers.length === 1)
      this._panEnd.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), s = 0.5 * (t.pageY + e.y);
      this._panEnd.set(n, s);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(t) {
    const e = this._getSecondPointerPosition(t), n = t.pageX - e.x, s = t.pageY - e.y, r = Math.sqrt(n * n + s * s);
    this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const o = (t.pageX + e.x) * 0.5, a = (t.pageY + e.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enablePan && this._handleTouchMovePan(t);
  }
  _handleTouchMoveDollyRotate(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enableRotate && this._handleTouchMoveRotate(t);
  }
  // pointers
  _addPointer(t) {
    this._pointers.push(t.pointerId);
  }
  _removePointer(t) {
    delete this._pointerPositions[t.pointerId];
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) {
        this._pointers.splice(e, 1);
        return;
      }
  }
  _isTrackingPointer(t) {
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) return !0;
    return !1;
  }
  _trackPointer(t) {
    let e = this._pointerPositions[t.pointerId];
    e === void 0 && (e = new kt(), this._pointerPositions[t.pointerId] = e), e.set(t.pageX, t.pageY);
  }
  _getSecondPointerPosition(t) {
    const e = t.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[e];
  }
  //
  _customWheelEvent(t) {
    const e = t.deltaMode, n = {
      clientX: t.clientX,
      clientY: t.clientY,
      deltaY: t.deltaY
    };
    switch (e) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return t.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
}
function Pm(i) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(i.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(i) && (this._addPointer(i), i.pointerType === "touch" ? this._onTouchStart(i) : this._onMouseDown(i)));
}
function Dm(i) {
  this.enabled !== !1 && (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
}
function Lm(i) {
  switch (this._removePointer(i), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(i.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Qc), this.state = ae.NONE;
      break;
    case 1:
      const t = this._pointers[0], e = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: e.x, pageY: e.y });
      break;
  }
}
function Im(i) {
  let t;
  switch (i.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case mi.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(i), this.state = ae.DOLLY;
      break;
    case mi.ROTATE:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = ae.PAN;
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = ae.ROTATE;
      }
      break;
    case mi.PAN:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = ae.ROTATE;
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = ae.PAN;
      }
      break;
    default:
      this.state = ae.NONE;
  }
  this.state !== ae.NONE && this.dispatchEvent(Xo);
}
function Um(i) {
  switch (this.state) {
    case ae.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(i);
      break;
    case ae.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(i);
      break;
    case ae.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(i);
      break;
  }
}
function Nm(i) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== ae.NONE || (i.preventDefault(), this.dispatchEvent(Xo), this._handleMouseWheel(this._customWheelEvent(i)), this.dispatchEvent(Qc));
}
function Fm(i) {
  this.enabled !== !1 && this._handleKeyDown(i);
}
function Om(i) {
  switch (this._trackPointer(i), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case di.ROTATE:
          if (this.enableRotate === !1) return;
          this._handleTouchStartRotate(i), this.state = ae.TOUCH_ROTATE;
          break;
        case di.PAN:
          if (this.enablePan === !1) return;
          this._handleTouchStartPan(i), this.state = ae.TOUCH_PAN;
          break;
        default:
          this.state = ae.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case di.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(i), this.state = ae.TOUCH_DOLLY_PAN;
          break;
        case di.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(i), this.state = ae.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = ae.NONE;
      }
      break;
    default:
      this.state = ae.NONE;
  }
  this.state !== ae.NONE && this.dispatchEvent(Xo);
}
function Bm(i) {
  switch (this._trackPointer(i), this.state) {
    case ae.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(i), this.update();
      break;
    case ae.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(i), this.update();
      break;
    case ae.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(i), this.update();
      break;
    case ae.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(i), this.update();
      break;
    default:
      this.state = ae.NONE;
  }
}
function km(i) {
  this.enabled !== !1 && i.preventDefault();
}
function zm(i) {
  i.key === "Control" && (this._controlActive = !0, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function Hm(i) {
  i.key === "Control" && (this._controlActive = !1, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function Gm() {
  const i = new Se();
  i.name = "inspectionTools";
  const t = new ut({ color: 9080984, roughness: 0.45, metalness: 0.55 }), e = new ut({ color: 6967328, roughness: 0.88 }), n = new ut({ color: 16117988, roughness: 0.92 }), s = new ut({ color: 2768992, roughness: 0.8 }), r = new Se();
  r.name = "hiveTool";
  const o = new j(new gt(0.32, 0.012, 0.045), t);
  o.position.set(0, 0, 0), r.add(o);
  const a = new j(new gt(0.04, 0.012, 0.08), t);
  a.position.set(-0.15, 0, 0.04), a.rotation.x = -0.55, r.add(a);
  const l = new j(new Je(0.014, 0.014, 0.1, 8), e);
  l.rotation.z = Math.PI / 2, l.position.set(0.17, 0, 0), r.add(l), i.add(r);
  const c = new Se();
  c.name = "frameHook";
  const h = new j(new gt(0.22, 8e-3, 0.025), t);
  c.add(h);
  const p = new j(new gt(0.035, 8e-3, 0.05), t);
  p.position.set(-0.1, 0.015, 0), p.rotation.z = 0.65, c.add(p), i.add(c);
  const f = new Se();
  f.name = "notepad";
  const m = new j(new gt(0.11, 0.14, 8e-3), n);
  f.add(m);
  const d = new j(new gt(0.05, 0.018, 0.012), t);
  d.position.set(0, 0.065, 4e-3), f.add(d);
  for (let g = 0; g < 4; g++) {
    const u = new j(new gt(0.07, 3e-3, 1e-3), s);
    u.position.set(0, 0.04 - g * 0.028, 5e-3), f.add(u);
  }
  const _ = new j(new gt(0.012, 0.012, 1e-3), new ut({ color: 2984526 }));
  return _.position.set(-0.028, 0.01, 5e-3), f.add(_), i.add(f), i.visible = !1, { group: i, hiveTool: r, frameHook: c, notepad: f };
}
function Vm(i) {
  i.group.traverse((t) => {
    if (t instanceof j) {
      t.geometry.dispose();
      const e = t.material;
      Array.isArray(e) ? e.forEach((n) => n.dispose()) : e.dispose();
    }
  });
}
function Wm() {
  return {
    bottom: new ut({ color: 8018968, roughness: 0.88, metalness: 0.02 }),
    deep: new ut({ color: 12089352, roughness: 0.72, metalness: 0.03 }),
    super: new ut({ color: 13210132, roughness: 0.68, metalness: 0.04 }),
    cover: new ut({ color: 9859088, roughness: 0.82, metalness: 0.02 }),
    lid: new ut({ color: 6052434, roughness: 0.62, metalness: 0.12 })
  };
}
function Xm() {
  return new ut({
    color: 5914648,
    roughness: 0.9,
    metalness: 0.02,
    polygonOffset: !0,
    polygonOffsetFactor: 3,
    polygonOffsetUnits: 3,
    depthWrite: !0
  });
}
function hc(i) {
  return new ut({
    color: i,
    roughness: 0.95,
    metalness: 0,
    polygonOffset: !0,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2
  });
}
function qm(i) {
  const t = i.clone();
  return t.polygonOffset = !0, t.polygonOffsetFactor = 1, t.polygonOffsetUnits = 1, t;
}
const Ym = {
  blue: 4286945,
  white: 15789284,
  yellow: 16766720,
  red: 14423100,
  green: 2263842
}, Zm = 0.35, jm = 0.28, hi = 0.06, ui = 0.9, En = 0.9, uc = 0.94;
class dc {
  constructor(t) {
    J(this, "group", new Se());
    J(this, "meshes", []);
    J(this, "outlines", []);
    J(this, "frameDetails", []);
    J(this, "materials", Wm());
    J(this, "trimMat", Xm());
    // pulse animation
    J(this, "pulsing", null);
    J(this, "pulseStart", 0);
    J(this, "pulseBaseEmissive", new Lt());
    J(this, "pulseDuration", 0.5);
    this.ghost = t;
  }
  /** trigger a brief glow pulse on a clicked mesh */
  pulseMesh(t) {
    this.ghost || (this.cancelPulse(), this.pulsing = t, this.pulseStart = performance.now() * 1e-3, this.pulseBaseEmissive.set(0, 0, 0));
  }
  cancelPulse() {
    if (!this.pulsing) return;
    this.pulsing.material.emissive.copy(this.pulseBaseEmissive), this.pulsing.scale.setScalar(1), this.pulsing = null;
  }
  /** call each frame; returns true while animation is active */
  updatePulse(t) {
    if (!this.pulsing) return !1;
    const e = t - this.pulseStart;
    if (e >= this.pulseDuration)
      return this.pulsing.material.emissive.copy(this.pulseBaseEmissive), this.pulsing.scale.setScalar(1), this.pulsing = null, !1;
    const n = e / this.pulseDuration, s = Math.sin(n * Math.PI) * 0.6, r = 1 + Math.sin(n * Math.PI) * 0.04;
    return this.pulsing.material.emissive.setRGB(0.3 + s, 0.2 + s * 0.7, 0), this.pulsing.scale.setScalar(r), !0;
  }
  setConfig(t) {
    this.clear();
    let e = 0;
    const n = this.addBox("Bottom board", ui, hi, En, e, this.materials.bottom);
    this.ghost || (this.addEntranceNotch(hi / 2), this.addLandingBoard(n - hi / 2)), e = n;
    const s = this.addBox("Deep brood", ui, Zm, En, e, this.materials.deep, t.deepBroodBoxes, t.framesPerBox);
    !this.ghost && t.queenMark && t.deepBroodBoxes > 0 && this.addQueenMark(s - 0.02, t.queenMark), e = s, e = this.addBox("Honey super", ui, jm, En, e, this.materials.super, t.honeySupers, t.framesPerBox), this.ghost || (e = this.addBox("Inner cover", ui, hi, En, e, this.materials.cover), this.addBox("Telescoping lid", ui + 0.06, hi, En + 0.06, e, this.materials.lid, 1, void 0, !0));
  }
  getHeight() {
    var e;
    let t = 0;
    for (const n of this.meshes) {
      const s = n.geometry;
      ((e = s.parameters) == null ? void 0 : e.height) != null && (t += s.parameters.height + 0.015);
    }
    return t;
  }
  getMeshes() {
    return this.meshes;
  }
  getOutlines() {
    return this.outlines;
  }
  addBox(t, e, n, s, r, o, a = 1, l, c = !1) {
    for (let h = 0; h < a; h++) {
      const p = new gt(e, n, s), f = new j(p, qm(o)), m = r + n / 2;
      if (f.position.y = m, f.userData.label = t, f.userData.boxIndex = a > 1 ? h : null, f.userData.boxWidth = e, f.userData.boxHeight = n, f.userData.boxDepth = s, this.ghost) {
        f.scale.setScalar(uc), f.material.transparent = !0;
        const d = f.material;
        d.opacity = 0.12, d.depthWrite = !1, f.renderOrder = 0;
        const _ = new Pa(p), g = new wo({
          color: o.color,
          transparent: !0,
          opacity: 0.45,
          depthTest: !0,
          depthWrite: !1
        }), u = new yr(_, g);
        u.position.y = m, u.scale.setScalar(uc), u.renderOrder = 1, u.userData.label = t, this.group.add(u), this.outlines.push(u);
      } else
        f.renderOrder = 2, this.addBoxOutline(f, p), this.addBoxShellDetail(f, t, e, n, s, c), l && l > 0 && t !== "Bottom board" && this.addFrameGrooves(f, e, n, s, l, o.color.getHex());
      this.group.add(f), this.meshes.push(f), r += n + 0.015;
    }
    return r;
  }
  addBoxOutline(t, e) {
    const n = new Pa(e), s = new wo({
      color: 2759176,
      transparent: !0,
      opacity: 0.42,
      depthWrite: !1,
      depthTest: !0,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    }), r = new yr(n, s);
    r.scale.setScalar(1.007), r.renderOrder = 5, t.add(r);
  }
  addBoxShellDetail(t, e, n, s, r, o) {
    const a = this.trimMat.clone(), l = new gt(n * 0.96, 0.014, 0.02), c = new j(l, a);
    c.position.set(0, s / 2 - 0.01, r / 2 + 3e-3), c.renderOrder = 3, t.add(c);
    const h = new j(l.clone(), a.clone());
    h.position.set(0, -s / 2 + 0.01, r / 2 + 3e-3), t.add(h);
    for (const p of [-1, 1])
      for (const f of [-1, 1]) {
        const m = new j(new gt(0.022, s * 0.92, 0.022), a.clone());
        m.position.set(p * (n / 2 - 0.016), 0, f * (r / 2 - 0.016)), m.renderOrder = 4, t.add(m);
      }
    if (e === "Honey super" || e === "Deep brood") {
      for (const m of [-1, 1]) {
        const d = new j(new gt(0.014, s * 0.24, r * 0.36), a.clone());
        d.position.set(m * (n / 2 + 3e-3), 0, 0), d.renderOrder = 4, t.add(d);
      }
      const p = e === "Honey super" ? 11042848 : 10121232, f = new j(
        new gt(n * 0.98, 0.01, r * 0.98),
        new ut({
          color: p,
          roughness: 0.85,
          polygonOffset: !0,
          polygonOffsetFactor: 3,
          polygonOffsetUnits: 3
        })
      );
      f.position.set(0, s / 2 - 0.026, 0), f.renderOrder = 4, t.add(f), e === "Honey super" && this.addSuperDetail(t, n, s, r);
    }
    if (e === "Bottom board") {
      const p = new j(
        new gt(n * 0.72, 5e-3, r * 0.55),
        new ut({ color: 3026478, roughness: 0.92, metalness: 0.25 })
      );
      p.position.set(0, s / 2 + 4e-3, -r * 0.05), p.renderOrder = 3, t.add(p);
    }
    if (o) {
      const m = -s / 2 - 0.026, d = [
        new j(new gt(n * 0.94, 0.052, 0.016), a.clone()),
        new j(new gt(n * 0.94, 0.052, 0.016), a.clone()),
        new j(new gt(0.016, 0.052, r * 0.94), a.clone()),
        new j(new gt(0.016, 0.052, r * 0.94), a.clone())
      ];
      d[0].position.set(0, m, r / 2), d[1].position.set(0, m, -r / 2), d[2].position.set(-n / 2, m, 0), d[3].position.set(n / 2, m, 0);
      for (const _ of d)
        _.renderOrder = 3, t.add(_);
    }
  }
  addSuperDetail(t, e, n, s) {
    const r = new Je(0.016, 0.016, 0.012, 8), o = new ut({ color: 656896, roughness: 0.9 });
    for (const g of [-1, 1]) {
      const u = new j(r, o);
      u.rotation.x = Math.PI / 2, u.position.set(g * e * 0.32, n * 0.28, s / 2 + 6e-3), u.renderOrder = 4, t.add(u);
    }
    const a = new gt(0.03, 6e-3, 0.018), l = new ut({ color: 7368816, roughness: 0.4, metalness: 0.85 });
    for (const g of [-1, 1]) {
      const u = new j(a, l);
      u.position.set(g * e * 0.35, n / 2 - 0.016, s / 2 - 0.01), u.renderOrder = 5, t.add(u);
    }
    const c = new me(8e-3, 6, 4), h = new ut({ color: 5592405, roughness: 0.3, metalness: 0.9 });
    for (const g of [-1, 1])
      for (const u of [-1, 1]) {
        const b = new j(c, h);
        b.position.set(g * (e / 2 - 0.022), n / 2 - 8e-3, u * (s / 2 - 0.022)), b.renderOrder = 5, t.add(b);
      }
    const p = new gt(0.06, 0.018, 4e-3), f = new ut({
      color: 13934640,
      roughness: 0.6,
      transparent: !0,
      opacity: 0.35,
      depthWrite: !1
    }), m = new j(p, f);
    m.position.set(e * 0.22, -n * 0.12, s / 2 + 6e-3), m.renderOrder = 4, t.add(m);
    const d = new gt(e * 0.94, 6e-3, 8e-3), _ = new ut({
      color: 12095536,
      roughness: 0.4,
      emissive: 1708032,
      emissiveIntensity: 0.12
    });
    for (const g of [-1, 1]) {
      const u = new j(d, _);
      u.position.set(0, n / 2 + 3e-3, g * (s / 2 + 2e-3)), u.renderOrder = 4, t.add(u);
    }
  }
  addFrameGrooves(t, e, n, s, r, o) {
    const a = e / (r + 1), l = hc(new Lt(o).multiplyScalar(0.42).getHex()), c = hc(new Lt(o).multiplyScalar(0.62).getHex());
    for (let h = 0; h < r; h++) {
      const p = -e / 2 + a * (h + 1), f = new j(new gt(0.01, n * 0.84, 0.022), l);
      f.position.set(p, 0, s / 2 + 0.01), f.renderOrder = 4, t.add(f);
      const m = new j(new gt(4e-3, n * 0.8, 0.018), c);
      m.position.set(p - 0.012, 0, s / 2 + 9e-3), m.renderOrder = 4, t.add(m);
      const d = new j(new gt(4e-3, n * 0.8, 0.018), c.clone());
      d.position.set(p + 0.012, 0, s / 2 + 9e-3), d.renderOrder = 4, t.add(d);
    }
  }
  addLandingBoard(t) {
    const e = new j(
      new gt(0.24, 8e-3, 0.08),
      new ut({ color: 6967328, roughness: 0.9 })
    );
    e.position.set(0, t - 4e-3, En / 2 + 0.05), e.userData.label = "Entrance", e.renderOrder = 3, this.group.add(e), this.frameDetails.push(e);
  }
  addEntranceNotch(t) {
    const e = new gt(0.16, 0.02, 0.028), n = new ut({ color: 1708032, roughness: 0.9 }), s = new j(e, n);
    s.position.set(0, t - hi / 2 + 0.01, En / 2 + 0.01), s.userData.label = "Entrance", s.renderOrder = 3, this.group.add(s), this.frameDetails.push(s);
  }
  addQueenMark(t, e) {
    const n = Ym[e] ?? 13141514, s = new me(0.06, 16, 16), r = new ut({ color: new Lt(n), emissive: new Lt(n), emissiveIntensity: 0.25 }), o = new j(s, r);
    o.position.set(ui * 0.38, t, En * 0.38), o.userData.label = "Queen mark", o.renderOrder = 3, this.group.add(o), this.meshes.push(o);
  }
  clear() {
    for (const t of this.meshes)
      this.disposeMeshTree(t), this.group.remove(t);
    this.meshes = [];
    for (const t of this.frameDetails) {
      t.geometry.dispose();
      const e = t.material;
      Array.isArray(e) ? e.forEach((n) => n.dispose()) : e.dispose(), this.group.remove(t);
    }
    this.frameDetails = [];
    for (const t of this.outlines)
      t.geometry.dispose(), t.material.dispose(), this.group.remove(t);
    this.outlines = [], this.pulsing = null;
  }
  disposeMeshTree(t) {
    t.traverse((e) => {
      if (e instanceof j || e instanceof yr) {
        e.geometry.dispose();
        const n = e.material;
        Array.isArray(n) ? n.forEach((s) => s.dispose()) : n.dispose();
      }
    });
  }
  dispose() {
    this.clear();
    for (const t of Object.values(this.materials))
      t.dispose();
    this.trimMat.dispose();
  }
}
function Km(i, t, e) {
  let n = 0;
  const s = `${i.siteId}:${i.hiveIndex}:${t ?? 0}:${e}`;
  for (let r = 0; r < s.length; r++) n = (n * 31 + s.charCodeAt(r)) % 997;
  return n / 997;
}
const $m = {
  strong: 2984526,
  good: 6990392,
  fair: 13934615,
  attention: 12868648
}, Jm = {
  harvest: 15779888,
  capped: 15251488,
  nectar: 14215288,
  building: 13150296,
  empty: 10127464,
  burr: 12875824
};
function Qm(i) {
  return $m[i];
}
function tl(i) {
  return Jm[i];
}
function fc(i, t, e) {
  var E, y, R, w, A, P, S, x, C, z, F;
  const n = i.framesPerBox, s = t ?? 0, r = Math.max(1, i.honeySupers), o = (s + 1) / r, a = [], l = i.queenYear != null ? (/* @__PURE__ */ new Date()).getFullYear() - i.queenYear : null;
  l != null && l >= 3 ? a.push("Queen 3+ years — plan replacement") : l === 2 && a.push("Queen entering 3rd season"), e.inspection && (e.inspection.queenSeen || a.push("Queen not seen last inspection"), e.inspection.broodPattern === "spotty" && a.push("Spotty brood below — check queen"), e.inspection.broodPattern === "drone-laying" && a.push("Drone-laying pattern — requeen"), (e.inspection.temperament === "defensive" || e.inspection.temperament === "aggressive") && a.push("Defensive — use smoke, suit up"), e.inspection.queenCells && e.inspection.queenCells !== "none" && a.push(`Queen cells: ${e.inspection.queenCells}`), e.inspection.population === "low" && a.push("Low population"), e.inspection.honeyStores === "low" && a.push("Low honey stores in brood nest"), (e.inspection.mites === "high" || e.inspection.mites === "moderate") && a.push(`Mites ${e.inspection.mites} — plan treatment`), typeof e.inspection.varroaDropCount == "number" && e.inspection.varroaDropCount >= 30 && a.push(`High mite drop (${e.inspection.varroaDropCount}/24h)`), (e.inspection.foulbrood === "suspected" || e.inspection.foulbrood === "confirmed") && a.push("Foulbrood concern — do not share gear"), e.inspection.robbing === "active" && a.push("Active robbing — reduce entrance"), e.inspection.requeenNeeded && a.push("Requeen flagged on last inspection"), e.inspection.treatmentNeeded && a.push("Treatment due from inspection"));
  const c = [];
  for (let B = 0; B < n; B++) {
    const W = Km(e, t, B);
    let k = 35 + o * 48 + W * 22;
    ((E = e.inspection) == null ? void 0 : E.broodPattern) === "spotty" && B % 4 === 2 && (k -= 28), (B === 0 || B === n - 1) && (k -= 8), k = Math.max(8, Math.min(98, k));
    const Y = Math.max(0, Math.min(40, 50 - k + W * 15));
    let O;
    k >= 82 ? O = "harvest" : k >= 62 ? O = "capped" : k >= 38 ? O = "nectar" : k >= 18 ? O = "building" : W > 0.88 && B % 5 === 4 ? O = "burr" : O = "empty", c.push({ index: B, cappedPercent: Math.round(k), nectarPercent: Math.round(Y), state: O });
  }
  const h = c.reduce((B, W) => B + W.cappedPercent, 0) / c.length, p = c.filter((B) => B.state === "harvest" || B.state === "capped").length;
  let f, m;
  h >= 78 && p >= n * 0.6 ? (f = "Ready to harvest", m = p + " of " + n + " frames mostly capped — extract when dry.") : h >= 52 ? (f = "Filling well", m = "Nectar curing on frames — check again in 1–2 weeks.") : h >= 28 ? (f = "Building stores", m = "Colony drawing comb and packing nectar — supers needed if flow is on.") : (f = "Light stores", m = "Little surplus honey here — feed or wait for a stronger flow."), (((y = e.inspection) == null ? void 0 : y.temperament) === "defensive" || ((R = e.inspection) == null ? void 0 : R.temperament) === "aggressive") && (m = "Smoke first, crack the super gently. " + m);
  let d = Math.round(h);
  e.inspection && !e.inspection.queenSeen && (d -= 12), ((w = e.inspection) == null ? void 0 : w.broodPattern) === "spotty" && (d -= 10), ((A = e.inspection) == null ? void 0 : A.broodPattern) === "drone-laying" && (d -= 18), ((P = e.inspection) == null ? void 0 : P.temperament) === "defensive" && (d -= 5), ((S = e.inspection) == null ? void 0 : S.temperament) === "aggressive" && (d -= 10), ((x = e.inspection) == null ? void 0 : x.population) === "low" && (d -= 8), ((C = e.inspection) == null ? void 0 : C.honeyStores) === "low" && (d -= 6), ((z = e.inspection) == null ? void 0 : z.mites) === "high" && (d -= 15), ((F = e.inspection) == null ? void 0 : F.mites) === "moderate" && (d -= 8), d = Math.max(0, Math.min(100, d));
  let _;
  d >= 78 ? _ = "strong" : d >= 58 ? _ = "good" : d >= 38 ? _ = "fair" : _ = "attention";
  const g = c.filter((B) => B.state === "nectar").length, u = c.filter((B) => B.state === "building" || B.state === "empty").length, b = String(p) + " harvest-ready · " + String(g) + " nectar · " + String(u) + " drawing";
  return {
    overallHealth: _,
    healthScore: d,
    status: f,
    statusDetail: m,
    frameSummary: b,
    flags: a,
    frames: c
  };
}
const t0 = {
  blue: 4286945,
  white: 15789284,
  yellow: 16766720,
  red: 14423100,
  green: 2263842
}, ws = new re(), As = new L(), pc = new Cn(), mc = new L(1, 1, 1);
function Te(i, t, e, n, s, r, o, a) {
  const h = 0.010742000000000002, p = o === "honey" ? 48e-4 : 32e-4, f = {
    honey: { base: 16109648, cap: 16771224, emissive: 0.22 },
    nectar: { base: 15265952, emissive: 0.05 },
    brood: { base: 13150296, emissive: 0 },
    pollen: { base: 13934624, emissive: 0.04 },
    empty: { base: 15260872, emissive: 0 }
  }, { base: m, cap: d, emissive: _ } = f[o], g = s * r, u = new Je(41e-4 * 0.92, 41e-4 * 0.92, p, 6), b = new ut({
    color: m,
    roughness: o === "honey" ? 0.55 : 0.78,
    metalness: o === "honey" ? 0.06 : 0,
    emissive: new Lt(m),
    emissiveIntensity: _
  }), E = new To(u, b, g);
  let y = 0;
  for (let R = 0; R < s; R++) {
    const w = R % 2 * 0.012382 * 0.5;
    for (let A = 0; A < r; A++) {
      const P = t + (A - (r - 1) / 2) * 0.012382 + w, S = e + (R - (s - 1) / 2) * h, x = n + a * (p * 0.5 + 1e-3);
      As.set(P, S, x), ws.compose(As, pc, mc), E.setMatrixAt(y++, ws);
    }
  }
  if (E.instanceMatrix.needsUpdate = !0, i.add(E), d != null) {
    const R = new Je(0.0036080000000000005, 0.0036080000000000005, 12e-4, 6), w = new ut({
      color: d,
      roughness: 0.42,
      emissive: new Lt(d),
      emissiveIntensity: 0.3
    }), A = new To(R, w, g);
    y = 0;
    for (let P = 0; P < s; P++) {
      const S = P % 2 * 0.012382 * 0.5;
      for (let x = 0; x < r; x++) {
        const C = t + (x - (r - 1) / 2) * 0.012382 + S, z = e + (P - (s - 1) / 2) * h, F = n + a * (p + 2e-3);
        As.set(C, z, F), ws.compose(As, pc, mc), A.setMatrixAt(y++, ws);
      }
    }
    A.instanceMatrix.needsUpdate = !0, i.add(A);
  }
}
function e0() {
  const i = new Se(), t = new ut({ color: 1706496, roughness: 0.6 }), e = new ut({ color: 4005632, roughness: 0.7 }), n = new ut({ color: 2757888, roughness: 0.55 }), s = new ut({ color: 15251504, roughness: 0.4 }), r = new ut({
    color: 15265535,
    roughness: 0.1,
    transparent: !0,
    opacity: 0.32,
    depthWrite: !1
  }), o = new j(new me(42e-4, 8, 6), n);
  o.scale.set(1.35, 0.85, 0.72), o.position.set(0, 0, -75e-4), i.add(o);
  for (let f = 0; f < 2; f++) {
    const m = new j(new gt(58e-4, 42e-4, 18e-4), s);
    m.position.set(0, 0, -75e-4 - 4e-3 + f * 6e-3), i.add(m);
  }
  const a = new j(new me(38e-4, 8, 5), e);
  a.position.set(0, 5e-4, -1e-3), i.add(a);
  const l = new j(new me(28e-4, 6, 4), t);
  l.position.set(0, 0, 55e-4), i.add(l);
  const c = new me(42e-4, 6, 3), h = new j(c, r);
  h.scale.set(1.3, 0.07, 0.65), h.position.set(-32e-4, 2e-3, -1e-3), h.rotation.z = 0.35, i.add(h);
  const p = h.clone();
  return p.position.x = 32e-4, p.rotation.z = -0.35, i.add(p), i;
}
function bn(i, t, e, n, s = 0, r = 1) {
  const o = e0();
  o.position.set(t, e, n + r * 6e-3), o.rotation.set(r * 0.1, s, r * Math.PI / 2), i.add(o);
}
function $t(i) {
  return (i * 9301 + 49297) % 233280 / 233280;
}
function n0(i, t, e, n, s, r) {
  const o = s * 0.12, a = -n * 0.08, l = n * 0.52;
  for (let c = 0; c < t; c++) {
    const h = -e / 2 + r * (c + 1), p = 4 + Math.floor($t(c * 10 + 7) * 5);
    for (let f = 0; f < p; f++) {
      const m = f % 2 === 0 ? 1 : -1, d = ($t(c * 10 + f) - 0.5) * l * 0.82, _ = ($t(c * 7 + f + 3) - 0.5) * 0.016, g = ($t(c + f * 5) - 0.5) * 1.6;
      bn(i, h + _, a + d, o, g, m);
    }
    if (c < t - 1) {
      const f = h + r * 0.44, m = a + ($t(c * 13 + 1) - 0.4) * l * 0.6;
      bn(i, f, m, o + s * 0.018, $t(c * 3) * Math.PI * 2, 1), c % 2 === 0 && bn(
        i,
        f + 4e-3,
        m - l * 0.15,
        o + s * 0.012,
        $t(c * 9) * Math.PI * 2,
        -1
      );
    }
    if (bn(
      i,
      h + ($t(c * 19) - 0.5) * 0.012,
      n * 0.37,
      s * 0.06 + $t(c * 4) * 0.02,
      $t(c * 2) * 1.1,
      1
    ), c % 4 === 0) {
      const f = c % 8 < 4 ? -1 : 1;
      bn(
        i,
        f * e * 0.42,
        a + ($t(c * 21) - 0.2) * l * 0.5,
        s * 0.1,
        f * 1.2,
        f
      );
    }
  }
  for (let c = 0; c < 18; c++)
    bn(
      i,
      ($t(c * 11 + 2) - 0.5) * e * 0.75,
      a + l * 0.05 + ($t(c * 5) - 0.5) * l * 0.45,
      s * 0.18 + $t(c * 7) * 0.04,
      $t(c * 17) * Math.PI * 2,
      1
    );
  for (let c = 0; c < 10; c++)
    bn(
      i,
      ($t(c * 23 + 1) - 0.5) * e * 0.65,
      -n * 0.38 + $t(c * 13) * 0.02,
      s * 0.08 + $t(c * 3) * 0.06,
      $t(c * 31) * Math.PI * 2,
      1
    );
}
function i0(i, t, e, n) {
  bn(i, t, e, n, 0, 1);
}
function s0(i, t, e, n, s, r) {
  const o = new ut({ color: 9076848, roughness: 0.65, metalness: 0.35 }), a = s * 0.92, l = 0.024, c = r * 0.055, h = 7, p = 5;
  for (let f = 0; f < h; f++) {
    const m = e + (f / (h - 1) - 0.5) * a, d = new j(new gt(l, 8e-4, c), o);
    d.position.set(t, m, n), i.add(d);
  }
  for (let f = 0; f < p; f++) {
    const m = t + (f / (p - 1) - 0.5) * l * 0.85, d = new j(new gt(8e-4, a, c), o);
    d.position.set(m, e, n), i.add(d);
  }
}
function gc(i, t, e, n, s, r) {
  const o = new ut({ color: 15784056, roughness: 0.72 });
  for (let a = 0; a < 3; a++) {
    const l = new j(new me(4e-3 + $t(r + a) * 3e-3, 6, 4), o);
    l.scale.set(1.4 + $t(r + a * 2), 0.55, 0.9), l.position.set(
      t + ($t(r + a * 3) - 0.5) * 0.018,
      e + 4e-3,
      n + s * 0.02 + $t(r + a * 5) * 0.01
    ), i.add(l);
  }
}
function _c(i, t, e, n, s, r) {
  const o = new ut({
    color: 15247392,
    roughness: 0.48,
    emissive: new Lt(15247392),
    emissiveIntensity: 0.08
  });
  for (let a = 0; a < s; a++) {
    const l = 6e-3 + $t(r + a) * 0.012, c = new j(new Je(12e-4, 2e-3, l, 5), o);
    c.position.set(
      t + ($t(r + a * 7) - 0.5) * 0.022,
      e - l * 0.5 - 2e-3,
      n + ($t(r + a * 11) - 0.5) * 8e-3
    ), i.add(c);
  }
}
function r0(i, t, e, n) {
  const s = new ut({ color: 4007960, roughness: 0.97 });
  for (let r = 0; r < 10; r++) {
    const o = new j(new me(0.01 + $t(r * 3) * 8e-3, 5, 4), s);
    o.scale.set(1.6 + $t(r * 5), 0.35, 0.7);
    const a = r % 2 === 0 ? -1 : 1;
    o.position.set(
      a * (t / 2 - 0.012),
      -e * 0.2 + $t(r * 7) * e * 0.55,
      n * (-0.15 + $t(r * 9) * 0.35)
    ), o.rotation.z = a * 0.4, i.add(o);
  }
  for (let r = 0; r < 4; r++) {
    const o = new j(new me(35e-4, 5, 4), s);
    o.position.set(
      ($t(r * 13 + 2) - 0.5) * t * 0.7,
      e * 0.38,
      n * 0.08 + $t(r * 17) * 0.06
    ), i.add(o);
  }
}
function o0(i, t, e, n) {
  const s = new ut({ color: 9070656, roughness: 0.9 }), r = new ut({ color: 5914664, roughness: 0.94 }), o = new j(new gt(t * 0.92, 0.018, 0.022), s);
  o.position.set(0, -e * 0.44, n * 0.38), i.add(o);
  for (let l = 0; l < 5; l++) {
    const c = new j(new gt(0.04 + $t(l * 4) * 0.03, 4e-3, 6e-3), r);
    c.position.set(
      ($t(l * 6 + 1) - 0.5) * t * 0.75,
      -e * 0.43,
      n * 0.39
    ), i.add(c);
  }
  const a = new j(
    new gt(t * 0.88, 3e-3, 0.014),
    new ut({ color: 13150328, roughness: 0.88 })
  );
  a.position.set(0, -e * 0.46, n * 0.36), i.add(a);
}
function a0(i, t, e, n, s, r) {
  const o = new ut({ color: 15257744, roughness: 0.84 }), a = (t + e) / 2, l = Math.abs(e - t), c = new j(new gt(l * 0.85, r * 0.06, 8e-3), o);
  c.position.set(a, n, s), i.add(c), Te(i, a, n, s, 2, 4, "honey", 1);
}
function Co(i, t, e, n) {
  const s = t * 0.9, r = e * 0.86, o = n * 0.74, a = new ut({ color: 12096874, roughness: 0.93 }), l = new ut({ color: 10518608, roughness: 0.96 }), c = new j(new gt(s, 8e-3, o), l);
  c.position.set(0, -r * 0.46, o * 0.02), i.add(c);
  const h = new j(new gt(0.012, r, o), a);
  h.position.set(-s / 2 + 6e-3, 0, o * 0.02), i.add(h);
  const p = h.clone();
  p.position.x = s / 2 - 6e-3, i.add(p);
  const f = new j(new gt(s, r, 0.01), a);
  f.position.set(0, 0, -o * 0.42), i.add(f);
  for (const m of [-1, 1])
    for (let d = 0; d < 5; d++) {
      const _ = new j(
        new gt(0.01, 6e-3, o * 0.08),
        new ut({ color: 8026746, roughness: 0.55, metalness: 0.45 })
      );
      _.position.set(m * (s / 2 - 8e-3), -r * 0.32 + d * r * 0.14, o * 0.04), i.add(_);
    }
}
function c0(i, t, e, n, s, r, o, a) {
  const l = new ut({ color: 13216106, roughness: 0.91 }), c = new ut({ color: 10123336, roughness: 0.92 }), h = new j(new gt(8e-3, 0.018, s * 0.09), c);
  h.position.set(t - 0.02, n * 0.39, s * 0.04), i.add(h);
  const p = h.clone();
  p.position.x = t + 0.02, i.add(p);
  const f = new j(new gt(0.038, 0.014, s * 0.09), l);
  f.position.set(t, n * 0.39, s * 0.04), i.add(f);
  const m = new j(new gt(0.032, 0.01, s * 0.07), c);
  m.position.set(t, -n * 0.36, s * 0.03), i.add(m);
  const d = new j(new gt(6e-3, n * 0.74, s * 0.055), l);
  d.position.set(t - 0.014, -n * 0.02, s * 0.02), i.add(d);
  const _ = d.clone();
  _.position.x = t + 0.014, i.add(_);
  const g = new j(
    new gt(0.028, n * 0.02, s * 0.04),
    new ut({ color: 15260864, roughness: 0.9 })
  );
  g.position.set(t, -n * 0.34, s * 0.01), i.add(g);
  const u = s * 0.12, b = r === "honey" ? n * 0.52 : n * 0.68, E = r === "honey" ? -n * 0.08 : -n * 0.04, y = new j(
    new gt(0.026, b, 0.01),
    new ut({
      color: r === "honey" ? 15255656 : 14205072,
      roughness: 0.8
    })
  );
  y.position.set(t, E, u), i.add(y);
  const R = r === "honey" ? 9 : 6;
  if (r === "honey" && s0(i, t, E, u, b, s), r === "honey" && a) {
    const w = Math.round(4 + a.cappedPercent / 100 * 12), A = Math.round(2 + a.nectarPercent / 100 * 5), P = Math.max(1, 16 - w - A);
    for (const z of [1, -1])
      w > 0 && Te(i, t, E + b * 0.1, u, w, R, "honey", z), A > 0 && Te(
        i,
        t,
        E - b * 0.05,
        u,
        A,
        R,
        "nectar",
        z
      ), P > 0 && Te(
        i,
        t,
        E - b * 0.28,
        u,
        P,
        R,
        "empty",
        z
      );
    if (w > 4 && _c(i, t, E - b * 0.38, u, 2 + o % 3, o * 3), o % 2 === 0 && gc(i, t, n * 0.39, u, s, o), a.state === "burr") {
      const z = new j(
        new gt(0.01, n * 0.18, 0.014),
        new ut({ color: 15257744, roughness: 0.82 })
      );
      z.position.set(t + 0.012, n * 0.06, s * 0.11), i.add(z);
    }
    if (((o * 7 + Math.floor(a.cappedPercent / 10)) * 9301 + 49297) % 100 < 8) {
      const z = new me(6e-3, 6, 4);
      z.scale(1, 1.6, 1);
      const F = new ut({ color: 13940856, roughness: 0.7 }), B = new j(z, F);
      B.position.set(t + 0.01, n * 0.18, s * 0.1), B.rotation.z = -0.3, i.add(B);
    }
    const x = tl(a.state), C = new j(
      new gt(0.028, 6e-3, 8e-3),
      new ut({
        color: x,
        emissive: new Lt(x),
        emissiveIntensity: 0.45
      })
    );
    C.position.set(t, n * 0.42, s * 0.14), i.add(C);
  } else r === "honey" ? (Te(i, t, E + b * 0.12, u, 16, R, "honey", 1), Te(i, t, E + b * 0.12, u, 16, R, "honey", -1), Te(i, t, E - b * 0.08, u, 14, R, "honey", 1), Te(i, t, E - b * 0.08, u, 14, R, "honey", -1), _c(i, t, E - b * 0.38, u, 2 + o % 2, o * 5), o % 2 === 0 && gc(i, t, n * 0.39, u, s, o)) : (Te(i, t, E + b * 0.28, u, 5, R, "pollen", 1), Te(i, t, E + b * 0.28, u, 5, R, "pollen", -1), Te(i, t, E + b * 0.06, u, 8, R, "brood", 1), Te(i, t, E + b * 0.06, u, 8, R, "brood", -1), Te(i, t, E - b * 0.14, u, 10, R, "brood", 1), Te(i, t, E - b * 0.14, u, 10, R, "brood", -1), Te(i, t, E - b * 0.34, u, 7, R, "empty", 1), Te(i, t, E - b * 0.34, u, 7, R, "empty", -1), o % 3 === 0 && i0(i, t - 5e-3, E - b * 0.1, u + 0.03));
}
function l0(i, t, e, n, s, r) {
  const o = e * 0.9, a = s * 0.74, l = o / (r + 1), c = Qm(t.overallHealth), h = a * 0.22, p = o * 0.88, f = 0.022, m = new ut({
    color: c,
    emissive: new Lt(c),
    emissiveIntensity: 0.55,
    roughness: 0.3
  }), d = new j(new gt(p, f, 0.01), m);
  d.position.set(0, n * 0.4, h), i.add(d);
  const _ = p * (t.healthScore / 100);
  if (_ > 0.01) {
    const A = new gt(_, f * 0.7, 0.012);
    A.translate((p - _) * 0.5, 0, 0);
    const P = new ut({
      color: 16777215,
      emissive: new Lt(c),
      emissiveIntensity: 0.8,
      roughness: 0.15
    }), S = new j(A, P);
    S.position.copy(d.position), S.position.z += 7e-3, i.add(S);
  }
  const g = 0.22, u = 0.032, b = new j(
    new gt(g, u, 0.01),
    new ut({
      color: c,
      emissive: new Lt(c),
      emissiveIntensity: 0.5,
      roughness: 0.25
    })
  );
  b.position.set(0, n * 0.44, h), i.add(b);
  const E = [
    { label: "harvest", color: 15779888, count: t.frames.filter((A) => A.state === "harvest" || A.state === "capped").length },
    { label: "nectar", color: 14215288, count: t.frames.filter((A) => A.state === "nectar").length },
    { label: "building", color: 13150296, count: t.frames.filter((A) => A.state === "building" || A.state === "empty").length }
  ], y = n * 0.33, R = 8e-3;
  let w = -o * 0.38;
  for (const A of E) {
    for (let P = 0; P < A.count && P < 14; P++) {
      const S = new j(
        new me(R, 6, 4),
        new ut({ color: A.color, emissive: new Lt(A.color), emissiveIntensity: 0.5, roughness: 0.2 })
      );
      S.position.set(w + P * l * 0.55, y, h), i.add(S);
    }
    w += l * 0.75;
  }
  for (let A = 0; A < r; A++) {
    const P = -o / 2 + l * (A + 1), S = t.frames[A];
    if (!S) continue;
    const x = tl(S.state), C = 5e-3 + S.cappedPercent / 100 * 0.018, z = new j(
      new gt(l * 0.58, C, 0.016),
      new ut({
        color: x,
        emissive: new Lt(x),
        emissiveIntensity: 0.55,
        roughness: 0.2
      })
    );
    z.position.set(P, n * 0.35, a * 0.18), i.add(z);
  }
}
function h0(i, t, e, n, s, r, o) {
  const a = e * 0.9, l = n * 0.86, c = s * 0.74, h = a / (t + 1);
  if (Co(i, e, n, s), r === "honey") {
    const m = s * 0.74;
    r0(i, a, l, m);
  }
  for (let m = 0; m < t; m++) {
    const d = -a / 2 + h * (m + 1), _ = o == null ? void 0 : o.frames[m];
    if (c0(i, d, a, l, c, r, m, _), r === "honey" && m > 0 && (_ == null ? void 0 : _.state) !== "burr") {
      const g = new j(
        new gt(8e-3, l * 0.22, 0.012),
        new ut({ color: 15257744, roughness: 0.82 })
      );
      g.position.set(d - h * 0.48, l * 0.08, c * 0.1), i.add(g);
    }
    if (r === "honey" && m > 0 && m % 3 === 0 && (_ == null ? void 0 : _.state) !== "burr") {
      const g = -a / 2 + h * m;
      a0(i, g, d, l * 0.12, c * 0.11, l);
    }
  }
  r === "honey" && (n0(i, t, a, l, c, h), o && l0(i, o, e, n, s, t), o0(i, e, n, s));
  const p = new j(
    new gt(0.014, n * 0.9, s * 0.9),
    new ut({
      color: 10123336,
      roughness: 0.88,
      polygonOffset: !0,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1
    })
  );
  p.position.set(-e / 2 + 0.014, 0, 0), i.add(p);
  const f = p.clone();
  f.position.x = e / 2 - 0.014, i.add(f);
}
function u0(i, t, e, n, s, r, o) {
  const a = new Se();
  if (i === "Deep brood" || i === "Honey super") {
    if (h0(
      a,
      t.framesPerBox,
      n,
      s,
      r,
      i === "Honey super" ? "honey" : "brood",
      i === "Honey super" ? o : null
    ), i === "Deep brood" && (e === 0 || e == null) && t.queenMark) {
      const l = t0[t.queenMark] ?? 13141514, c = new j(
        new gt(0.06, 0.04, 0.014),
        new ut({
          color: new Lt(l),
          emissive: new Lt(l),
          emissiveIntensity: 0.55
        })
      );
      c.position.set(n * 0.28, s * 0.2, r * 0.15), a.add(c);
    }
  } else if (i === "Bottom board") {
    Co(a, n, s, r);
    const l = new j(
      new gt(n * 0.7, 6e-3, r * 0.58),
      new ut({ color: 3815994, roughness: 0.95, metalness: 0.3 })
    );
    l.position.set(0, -s * 0.1, -r * 0.06), a.add(l);
    for (let p = 0; p < 12; p++) {
      const f = new j(
        new gt(n * 0.68, 2e-3, 8e-3),
        new ut({ color: 2763306, roughness: 0.9 })
      );
      f.position.set(0, -s * 0.1, -r * 0.28 + p * 0.045), a.add(f);
    }
    const c = new j(
      new gt(0.16, 0.024, 0.028),
      new ut({ color: 1708032, roughness: 0.9 })
    );
    c.position.set(0, -s * 0.3, r * 0.34), a.add(c);
    const h = new j(
      new gt(0.22, 6e-3, 0.06),
      new ut({ color: 10123336, roughness: 0.92 })
    );
    h.position.set(0, -s * 0.34, r * 0.4), a.add(h);
  } else if (i === "Inner cover") {
    Co(a, n, s, r);
    const l = new j(
      new gt(0.15, 0.02, 0.05),
      new ut({ color: 12096874, roughness: 0.9 })
    );
    l.position.set(n * 0.2, 0, -r * 0.1), a.add(l);
    const c = new j(
      new gt(0.05, 0.015, 0.05),
      new ut({ color: 1708032, roughness: 0.95 })
    );
    c.position.set(-n * 0.15, 0, -r * 0.08), a.add(c);
  } else if (i === "Telescoping lid") {
    const l = new j(
      new gt(n * 0.94, s * 0.6, r * 0.94),
      new ut({ color: 10132122, roughness: 0.55, metalness: 0.35 })
    );
    l.position.set(0, -s * 0.06, 0), a.add(l);
    const c = new j(
      new gt(n * 0.88, 8e-3, r * 0.88),
      new ut({ color: 9079434, roughness: 0.5, metalness: 0.4 })
    );
    c.position.set(0, s * 0.22, 0), a.add(c);
  }
  return a;
}
function d0(i) {
  i.traverse((t) => {
    (t instanceof j || t instanceof To) && (t.geometry.dispose(), Array.isArray(t.material) ? t.material.forEach((e) => e.dispose()) : t.material.dispose());
  });
}
const qi = 0.45, Yi = 0.45, Bi = 0.01;
function f0() {
  const i = Math.random();
  return i < 0.28 ? "front" : i < 0.48 ? "back" : i < 0.64 ? "left" : i < 0.8 ? "right" : "top";
}
function p0(i, t) {
  const n = qi * 2 - 0.12, s = (Math.random() - 0.5) * n;
  return i === "top" ? { crawlU: s, crawlV: (Math.random() - 0.5) * (Yi * 2 - 0.06 * 2) } : { crawlU: s, crawlV: 0.06 + Math.random() * Math.max(0.15, t - 0.06 * 2) };
}
function Po(i, t, e, n) {
  switch (i) {
    case "front":
      return { lx: t, ly: e, lz: Yi + Bi };
    case "back":
      return { lx: t, ly: e, lz: -Yi - Bi };
    case "right":
      return { lx: qi + Bi, ly: e, lz: t };
    case "left":
      return { lx: -qi - Bi, ly: e, lz: t };
    case "top":
      return { lx: t, ly: n + Bi, lz: e };
  }
}
function xi(i, t, e, n, s) {
  const r = Math.cos(n), o = Math.sin(n);
  return {
    x: i * r + e * o + s,
    y: t,
    z: -i * o + e * r
  };
}
function Do(i) {
  switch (i) {
    case "front":
      return { lx: (Math.random() - 0.5) * 0.35, ly: 0.55, lz: 1 };
    case "back":
      return { lx: (Math.random() - 0.5) * 0.35, ly: 0.55, lz: -1 };
    case "right":
      return { lx: 1, ly: 0.55, lz: (Math.random() - 0.5) * 0.35 };
    case "left":
      return { lx: -1, ly: 0.55, lz: (Math.random() - 0.5) * 0.35 };
    case "top":
      return { lx: (Math.random() - 0.5) * 0.5, ly: 1, lz: (Math.random() - 0.5) * 0.5 };
  }
}
function m0(i, t) {
  switch (i) {
    case "front":
      return { x: 0.12, y: t, z: Math.PI / 2 };
    case "back":
      return { x: -0.12, y: t + Math.PI, z: -Math.PI / 2 };
    case "right":
      return { x: 0.1, y: t, z: -Math.PI / 2 };
    case "left":
      return { x: -0.1, y: t, z: Math.PI / 2 };
    case "top":
      return { x: 0.08, y: t, z: 0 };
  }
}
function g0(i, t) {
  const n = -qi + 0.05, s = qi - 0.05, r = i.surface === "top" ? -Yi + 0.05 : 0.05, o = i.surface === "top" ? Yi - 0.05 : t - 0.05;
  (i.crawlU < n || i.crawlU > s) && (i.crawlU = Math.max(n, Math.min(s, i.crawlU)), i.crawlHeading = Math.PI - i.crawlHeading + (Math.random() - 0.5) * 0.4), (i.crawlV < r || i.crawlV > o) && (i.crawlV = Math.max(r, Math.min(o, i.crawlV)), i.crawlHeading = -i.crawlHeading + (Math.random() - 0.5) * 0.4);
}
function el(i, t, e) {
  i.surface = f0();
  const n = p0(i.surface, t);
  i.crawlU = n.crawlU, i.crawlV = n.crawlV, i.crawlHeading = Math.random() * Math.PI * 2, i.crawlSpeed = 0.035 + Math.random() * 0.065, i.crawlUntil = e + 10 + Math.random() * 30, i.approachUntil = e + 0.35 + Math.random() * 0.65, i.mode = "approaching";
}
function nl(i, t) {
  i.mode = "takeoff", i.takeoffUntil = t + 0.45 + Math.random() * 0.55;
}
const _0 = 0.54, v0 = 0.24, x0 = 0.13, M0 = 0.052;
function S0() {
  const i = Math.random();
  return i < 0.27 ? "orbit" : i < 0.54 ? "hoverDart" : i < 0.8 ? "wallTrace" : "spiral";
}
function y0(i, t, e, n, s) {
  const r = i.motionSeed, o = i.turbAmp;
  return {
    px: t + Math.sin(s * (1.6 + r * 0.031) + i.phaseA) * o * 0.048,
    py: e + Math.cos(s * (2.4 + r * 0.023) + i.phaseB) * o * 0.038,
    pz: n + Math.sin(s * (1.9 + r * 0.037) + i.phaseC) * o * 0.048
  };
}
function E0(i, t, e, n, s, r, o, a) {
  if (i.mode === "crawling") return 0.02;
  if (i.mode === "approaching") return 0.22;
  if (i.mode === "takeoff") return 0.95;
  const l = 1 - i.neighborDensity * 0.22;
  return s && e > 0.05 ? 1.8 + e * 1.6 : e > 0 ? 0.1 + (1 - e) * 0.4 : n ? (1.3 + Math.sin(r * 3) * 0.2) * l : (0.78 + (Math.abs(Math.sin(o * 1.7)) < 0.08 ? 0.18 : 0)) * l;
}
function b0(i) {
  return i.map((t, e) => {
    const n = t.mode === "crawling" || t.mode === "approaching", s = n ? v0 : _0, r = n ? M0 : x0, o = t.group.position.x, a = t.group.position.y, l = t.group.position.z;
    let c = 0, h = 0, p = 0, f = 0, m = 0, d = 0, _ = 0, g = 0, u = 0, b = 0;
    for (let R = 0; R < i.length; R++) {
      if (e === R) continue;
      const w = i[R], A = o - w.group.position.x, P = a - w.group.position.y, S = l - w.group.position.z, x = Math.sqrt(A * A + P * P + S * S);
      if (x > s) continue;
      u++;
      const C = 1 - x / s;
      if (x < r) {
        const W = ((r - x) / r) ** 2 / (x + 0.015);
        c += A * W, h += P * W, p += S * W;
      }
      if (n && (w.mode === "crawling" || w.mode === "approaching") && w.surface === t.surface) {
        const B = t.crawlU - w.crawlU, W = t.crawlV - w.crawlV, k = Math.sqrt(B * B + W * W);
        if (k < 0.11 && k > 1e-4) {
          const Y = (0.11 - k) / 0.11;
          f += B / k * Y, m += W / k * Y;
        }
      }
      const z = Math.sin(t.motionSeed * 0.011 + w.motionSeed * 0.017 + t.phaseA), F = 0.07 * C * (0.35 + 0.65 * z);
      if (d += w.velX * F, _ += w.velY * F, g += w.velZ * F, w.mode === "takeoff")
        b += 1.3 * C;
      else {
        const B = Math.sqrt(w.velX * w.velX + w.velY * w.velY + w.velZ * w.velZ);
        B > 0.06 && (b += 0.55 * C * Math.min(1, B * 4));
      }
    }
    const E = Math.sqrt(c * c + h * h + p * p);
    E > 1e-4 && (c /= E, h /= E, p /= E);
    const y = Math.sqrt(f * f + m * m);
    return y > 1e-4 && (f /= y, m /= y), {
      sepX: c,
      sepY: h,
      sepZ: p,
      crawlSepU: f,
      crawlSepV: m,
      wakeX: d,
      wakeY: _,
      wakeZ: g,
      count: u,
      activity: Math.min(1, b / 2.8)
    };
  });
}
function vc(i, t, e, n, s, r, o) {
  const a = i.neighborDensity, l = 0.06 + a * 0.09;
  e += t.sepX * l * r * 9, n += t.sepY * l * r * 7, s += t.sepZ * l * r * 9;
  const c = 0.11 + a * 0.05;
  if (e += t.wakeX * c * r * 6, n += t.wakeY * c * r * 5, s += t.wakeZ * c * r * 6, a > 0.2) {
    const h = a * i.turbAmp * 0.012;
    e += Math.sin(o * 3.8 + i.phaseB) * h, n += Math.cos(o * 4.6 + i.phaseC) * h * 0.7, s += Math.sin(o * 3.2 + i.phaseA) * h;
  }
  return i.style === "hoverDart" && t.count > 0 && (i.dartTargetX += t.sepX * a * 0.04, i.dartTargetY += t.sepY * a * 0.025, i.dartTargetZ += t.sepZ * a * 0.04), t.activity > 0.35 && Math.random() < r * t.activity * 0.55 && (e += t.sepX * 0.14 + (Math.random() - 0.5) * 0.06, n += 0.05 + Math.random() * 0.04, s += t.sepZ * 0.14 + (Math.random() - 0.5) * 0.06), { px: e, py: n, pz: s };
}
function T0(i, t, e, n) {
  const s = i.neighborDensity;
  (t.crawlSepU !== 0 || t.crawlSepV !== 0) && (i.crawlHeading += Math.atan2(t.crawlSepV, t.crawlSepU) * e * (2.2 + s * 2), i.crawlU += t.crawlSepU * e * (0.035 + s * 0.04), i.crawlV += t.crawlSepV * e * (0.035 + s * 0.04)), s > 0.45 ? (i.crawlSpeed *= 1 - e * 0.8, i.crawlSpeed = Math.max(0.018, i.crawlSpeed)) : s < 0.15 && Math.random() < e * 0.08 && (i.crawlSpeed = Math.min(0.1, i.crawlSpeed + 0.01)), t.activity > 0.4 && Math.random() < e * t.activity * 0.65 && (i.crawlHeading += (Math.random() - 0.5) * 2.2), i.crawlHeading += Math.sin(n * 1.7 + i.motionSeed) * s * e * 0.35;
}
function w0(i, t, e, n, s, r, o) {
  const a = Math.sin(n * 0.9 + i.motionSeed) * 0.6;
  i.crawlHeading += a * e, Math.random() < e * 0.2 && (i.crawlHeading += (Math.random() - 0.5) * 0.6 * e), i.crawlSpeed += (0.025 + Math.sin(n * 0.7 + i.phaseB) * 0.015 - i.crawlSpeed) * Math.min(1, e * 1.5), i.crawlU += Math.cos(i.crawlHeading) * i.crawlSpeed * e, i.crawlV += Math.sin(i.crawlHeading) * i.crawlSpeed * e, T0(i, t, e, n), g0(i, s);
  const l = (c, h, p, f = 0, m = 0) => {
    nl(i, n), i.takeoffDirX = c + f, i.takeoffDirY = h, i.takeoffDirZ = p + m;
  };
  if (t.activity > 0.5 && Math.random() < e * t.activity * 0.45) {
    const c = Do(i.surface), h = xi(c.lx, c.ly, c.lz, r, 0), p = Math.sqrt(h.x * h.x + h.y * h.y + h.z * h.z) + 1e-3;
    l(h.x / p, h.y / p, h.z / p, t.sepX * 0.2, t.sepZ * 0.2);
  } else if (n >= i.crawlUntil) {
    const c = Do(i.surface), h = xi(c.lx, c.ly, c.lz, r, 0), p = Math.sqrt(h.x * h.x + h.y * h.y + h.z * h.z) + 1e-3;
    l(h.x / p, h.y / p, h.z / p);
  }
}
function A0(i, t, e, n, s = 1) {
  for (const r of i)
    Math.abs(r.anchorY - t) > e * 0.85 || Math.random() > s || (r.mode = "flying", r.style = "hoverDart", r.dartTargetX = r.group.position.x + (Math.random() - 0.5) * 1.6, r.dartTargetY = r.group.position.y + 0.1 + Math.random() * 0.65, r.dartTargetZ = r.group.position.z + (Math.random() - 0.2) * 1.2, r.dartUntil = n + 0.7 + Math.random() * 1.8, r.dartSpeed = 0.6 + Math.random() * 1.4);
}
function R0(i, t, e, n, s) {
  const { hiveH: r, hiveYaw: o, stackOffsetX: a, smokerX: l, smokerY: c, smokerZ: h, interacting: p, draggingSmoker: f } = e;
  for (let m = 0; m < i.length; m++) {
    const d = i[m], _ = t[m], g = Math.min(1, _.count / 5.5);
    d.neighborDensity += (g - d.neighborDensity) * Math.min(1, n * 2.8);
    const u = 0.68 + 0.12 * Math.sin(s * 0.14 + d.phaseA), b = d.prevX - l, E = d.prevY - c, y = d.prevZ - h, R = Math.sqrt(b * b + E * E + y * y) + 1e-3, w = 0.5, A = 1.2;
    let P = 0;
    if (R < A && (P = R < w ? 1 : 1 - (R - w) / (A - w)), (d.mode === "crawling" || d.mode === "approaching") && (p || f || P > 0.35)) {
      nl(d, s);
      const Q = Do(d.surface), st = xi(Q.lx, Q.ly, Q.lz, o, 0), Wt = Math.sqrt(st.x * st.x + st.y * st.y + st.z * st.z) + 1e-3;
      d.takeoffDirX = st.x / Wt, d.takeoffDirY = st.y / Wt, d.takeoffDirZ = st.z / Wt;
    }
    const S = E0(
      d,
      s,
      P,
      p,
      f,
      s * d.speedBase * u + d.phaseA,
      s * d.speedBase * u * 0.7 + d.phaseB,
      s * d.speedBase * u * 1.4 + d.phaseC
    ), x = d.speedBase * u * S, C = s * x + d.phaseA, z = s * x * 0.7 + d.phaseB, F = s * x * 1.4 + d.phaseC, B = d.fig8Amp, W = d.jitterAmp, k = d.wobblePhase;
    let Y = d.group.position.x, O = d.group.position.y, tt = d.group.position.z;
    if (d.mode === "flying") {
      if (d.style === "orbit") {
        const Zt = d.anchorAngle + C * Math.PI * 2 * d.orbitFreqMul, T = d.anchorRadius * (0.88 + Math.sin(z * 0.4 + k) * 0.12), v = Math.cos(Zt) * T + d.anchorX, H = Math.sin(Zt * d.pathSkew) * T * 0.65 + d.anchorZ, Z = Math.sin(z * 2 + k) * 0.1 * B, $ = Math.cos(z + k) * 0.08 * B, X = Math.sin(z * 1.7 + k) * 0.05 * B;
        Y = v + Z + (Math.sin(F * 3.7 + k) * 0.015 + Math.cos(F * 5.1) * 0.01) * W, O = d.anchorY + Math.sin(C * 0.7 + k) * 0.08 + X + (Math.cos(F * 4.3 + k) * 0.012 + Math.sin(F * 6.7) * 0.01) * W, tt = H + $ + (Math.sin(F * 5.9 + k) * 0.015 + Math.cos(F * 3.3) * 0.01) * W;
      } else if (d.style === "hoverDart") {
        if (s > d.dartUntil) {
          const T = d.group.position;
          d.dartTargetX = T.x + (Math.random() - 0.5) * 1.1, d.dartTargetZ = T.z + (Math.random() - 0.5) * 0.9, d.dartTargetY = Math.max(0.04, T.y + (Math.random() - 0.35) * 0.55), d.dartUntil = s + 0.45 + Math.random() * 1.6, d.dartSpeed = 0.5 + Math.random() * 2;
        }
        const Zt = Math.min(1, n * d.dartSpeed * 2.4);
        Y = d.group.position.x + (d.dartTargetX - d.group.position.x) * Zt, O = d.group.position.y + (d.dartTargetY - d.group.position.y) * Zt * 0.85, tt = d.group.position.z + (d.dartTargetZ - d.group.position.z) * Zt, Y += Math.sin(F * 5 + k) * 0.025 * W, O += Math.cos(F * 4 + k) * 0.02 * W, tt += Math.sin(F * 6 + k) * 0.025 * W;
      } else if (d.style === "wallTrace") {
        d.wallAngle += n * d.wallSpeed * d.wallDir, d.wallHeight += n * 0.04 * Math.sin(d.wallAngle * 0.4), d.wallHeight < 0 && (d.wallHeight = 0), d.wallHeight > r && (d.wallHeight = r);
        const Zt = 0.5 + Math.sin(d.wallAngle * 3) * 0.06;
        Y = Math.cos(d.wallAngle) * Zt + Math.sin(F * 3 + k) * 0.03 * W, O = d.wallHeight + Math.sin(F * 2 + k) * 0.02 * W, tt = Math.sin(d.wallAngle) * Zt * 0.6 + Math.cos(F * 4 + k) * 0.03 * W;
      } else {
        const Zt = d.anchorY + Math.sin(s * d.spiralRate + k) * r * 0.4, T = d.anchorAngle + C * Math.PI * 2 * d.orbitFreqMul, v = d.anchorRadius * (0.7 + 0.3 * Math.sin(s * d.spiralRate * 0.6 + k));
        Y = Math.cos(T) * v + Math.sin(F * 4 + k) * 0.02 * W, O = Zt + Math.sin(C * 0.5 + k) * 0.06, tt = Math.sin(T * d.pathSkew) * v * 0.65 + Math.cos(F * 3 + k) * 0.02 * W;
      }
      const Q = y0(d, Y, O, tt, s);
      Y = Q.px, O = Q.py, tt = Q.pz;
      const st = p || f ? 0.4 : 0;
      st > 0 && (Y += Y > 0 ? st : -st, tt += tt > 0 ? st : -st);
      const Wt = Y - l, qt = O - c, D = tt - h, de = Math.sqrt(Wt * Wt + qt * qt + D * D) + 1e-3, Yt = f ? 1.5 : w, ne = f ? 3.5 : A;
      if (P = de < ne ? de < Yt ? 1 : 1 - (de - Yt) / (ne - Yt) : 0, P > 0) {
        const Zt = f ? 2.2 : 0.18;
        Y += Wt / de * P * Zt, O += qt / de * P * Zt * 0.5, tt += D / de * P * Zt;
      }
      ({ px: Y, py: O, pz: tt } = vc(d, _, Y, O, tt, n, s));
      const bt = 0.8, Kt = 2.5, Pt = (d.style === "hoverDart" ? 0.9 : d.style === "spiral" ? 0.85 : 0.96) * (1 - d.neighborDensity * 0.08), zt = d.style === "wallTrace" && Math.random() < 0.25;
      (s > d.landingCooldown || zt) && !p && !f && P < 0.25 && ((zt || s > d.landingCooldown) && (d.landingCooldown = s + bt + Math.random() * (Kt - bt)), Math.random() < Pt && el(d, r, s));
    } else if (d.mode === "approaching") {
      const Q = Po(d.surface, d.crawlU, d.crawlV, r), st = xi(Q.lx, Q.ly, Q.lz, o, a), Wt = Math.min(1, n * (4.5 + d.crawlSpeed * 12));
      Y += (st.x - Y) * Wt, O += (st.y - O) * Wt, tt += (st.z - tt) * Wt, { px: Y, py: O, pz: tt } = vc(d, _, Y, O, tt, n * 0.45, s), s >= d.approachUntil && (d.mode = "crawling");
    } else if (d.mode === "crawling") {
      w0(d, _, n, s, r, o);
      const Q = Po(d.surface, d.crawlU, d.crawlV, r), st = xi(Q.lx, Q.ly, Q.lz, o, a);
      Y = st.x + Math.sin(s * 3.1 + d.phaseA) * 2e-3, O = st.y + Math.cos(s * 2.7 + d.phaseB) * 15e-4, tt = st.z + Math.sin(s * 3.5 + d.phaseC) * 2e-3;
    } else if (d.mode === "takeoff") {
      const Q = 0.22 + d.crawlSpeed * 1.5;
      Y += d.takeoffDirX * Q * n, O += d.takeoffDirY * Q * n, tt += d.takeoffDirZ * Q * n, Y += (Math.random() - 0.5) * 8e-3, O += 0.04 * n, tt += (Math.random() - 0.5) * 8e-3, Y += _.sepX * n * 0.35, tt += _.sepZ * n * 0.35, Y += _.wakeX * n * 0.25, O += _.wakeY * n * 0.2, tt += _.wakeZ * n * 0.25, s >= d.takeoffUntil && (d.mode = "flying", d.landingCooldown = s + 1 + Math.random() * 3, d.anchorX = Y * 0.35 + (Math.random() - 0.5) * 0.2, d.anchorY = O * 0.4, d.anchorZ = tt * 0.35 + (Math.random() - 0.5) * 0.2, d.dartTargetX = Y, d.dartTargetY = O, d.dartTargetZ = tt, d.dartUntil = s + 0.3);
    }
    const dt = Y - d.prevX, Tt = O - d.prevY, Ot = tt - d.prevZ;
    if (d.velX = dt, d.velY = Tt, d.velZ = Ot, d.prevX = Y, d.prevY = O, d.prevZ = tt, d.group.position.set(Y, O, tt), d.mode === "crawling" || d.mode === "approaching" && s > d.approachUntil - 0.12) {
      const Q = m0(d.surface, d.crawlHeading + o);
      d.group.rotation.x += (Q.x - d.group.rotation.x) * Math.min(1, n * 16), d.group.rotation.y += (Q.y - d.group.rotation.y) * Math.min(1, n * 16), d.group.rotation.z += (Q.z - d.group.rotation.z) * Math.min(1, n * 12);
      const st = d.surface === "top" ? 0.88 : 0.7;
      d.group.scale.y = d.size * st;
    } else {
      d.group.scale.y = d.size;
      const Q = Math.atan2(dt, Ot), st = -Math.atan2(Tt, Math.sqrt(dt * dt + Ot * Ot)) * 0.6;
      d.group.rotation.y += (Q - d.group.rotation.y) * Math.min(1, n * 12), d.group.rotation.x += (st - d.group.rotation.x) * Math.min(1, n * 8), d.group.rotation.z += (Math.sin(F * 2) * 0.08 - d.group.rotation.z) * Math.min(1, n * 6);
    }
    const q = d.mode === "crawling", ot = d.mode === "takeoff", yt = q ? 4 + d.neighborDensity * 2 : ot ? 24 : f && P > 0.15 ? 28 : P > 0.4 ? 10 : 14;
    d.flutterPhase += n * yt;
    const ct = 0.6 + Math.sin(d.flutterPhase) * 0.4, Et = q ? 0.05 + ct * 0.04 : 0.15 + ct * 0.15, at = 1 - P * 0.5;
    d.wingL.material.opacity = Et * at, d.wingR.material.opacity = Et * at;
  }
}
const C0 = 55;
function P0(i, t, e) {
  const n = [], s = performance.now() * 1e-3;
  for (let r = 0; r < C0; r++) {
    const o = Math.floor(Math.random() * 3), a = 0.8 + Math.random() * 0.45, { group: l, wingL: c, wingR: h } = i.createBee(a);
    t.add(l);
    const p = o === 2 ? 1.1 + Math.random() * 0.5 : o === 1 ? 0.85 + Math.random() * 0.5 : 0.7 + Math.random() * 0.4, m = Math.random() < 0.2 ? o === 2 ? 0.1 + Math.random() * 0.04 : o === 1 ? 0.07 + Math.random() * 0.03 : 0.05 + Math.random() * 0.03 : o === 2 ? 0.07 + Math.random() * 0.03 : o === 1 ? 0.05 + Math.random() * 0.02 : 0.03 + Math.random() * 0.02, d = S0(), _ = (Math.random() - 0.5) * 0.65, g = (Math.random() - 0.5) * 0.55, u = (Math.random() - 0.3) * Math.max(e, 0.4) * 0.35, b = {
      group: l,
      wingL: c,
      wingR: h,
      style: d,
      anchorX: _,
      anchorY: u,
      anchorZ: g,
      anchorAngle: Math.random() * Math.PI * 2,
      anchorRadius: p,
      speedBase: m,
      phaseA: Math.random() * Math.PI * 2,
      phaseB: Math.random() * Math.PI * 2,
      phaseC: Math.random() * Math.PI * 2,
      landingCooldown: s + Math.random() * 12,
      preferredZone: o,
      mode: "flying",
      surface: "front",
      crawlU: 0,
      crawlV: 0,
      crawlHeading: Math.random() * Math.PI * 2,
      crawlSpeed: 0.05,
      crawlUntil: 0,
      approachUntil: 0,
      takeoffUntil: 0,
      takeoffDirX: 0,
      takeoffDirY: 1,
      takeoffDirZ: 0,
      fig8Amp: 0.6 + Math.random() * 0.8,
      jitterAmp: 0.5 + Math.random() * 1,
      wobblePhase: Math.random() * Math.PI * 2,
      dartTargetX: _ + (Math.random() - 0.5) * 0.8,
      dartTargetY: u + Math.random() * 0.3,
      dartTargetZ: g + (Math.random() - 0.5) * 0.6,
      dartUntil: s + Math.random() * 2.5,
      dartSpeed: 0.3 + Math.random() * 0.7,
      wallAngle: Math.random() * Math.PI * 2,
      wallHeight: Math.random() * Math.max(e, 0.4),
      wallSpeed: 0.12 + Math.random() * 0.38,
      wallDir: Math.random() < 0.5 ? 1 : -1,
      spiralRate: 0.02 + Math.random() * 0.08,
      orbitFreqMul: 0.55 + Math.random() * 1.35,
      pathSkew: 0.35 + Math.random() * 1.1,
      motionSeed: Math.random() * 1e3,
      turbAmp: 0.6 + Math.random() * 1.4,
      prevX: 0,
      prevY: 0,
      prevZ: 0,
      velX: 0,
      velY: 0,
      velZ: 0,
      neighborDensity: 0,
      flutterPhase: Math.random() * Math.PI * 2,
      size: a
    };
    if (n.push(b), Math.random() < 0.32) {
      el(b, e, s), b.mode = "crawling", b.crawlUntil = s + 2 + Math.random() * 7;
      const E = Po(b.surface, b.crawlU, b.crawlV, e), y = xi(E.lx, E.ly, E.lz, 0, 0);
      b.group.position.set(y.x, y.y, y.z), b.prevX = y.x, b.prevY = y.y, b.prevZ = y.z;
    }
  }
  return n;
}
class D0 {
  constructor() {
    J(this, "headGeo");
    J(this, "thoraxGeo");
    J(this, "abdomenGeo");
    J(this, "wingGeo");
    J(this, "legGeo");
    J(this, "headMat");
    J(this, "thoraxMat");
    J(this, "abdomenMat");
    J(this, "stripeMat");
    J(this, "legMat");
    J(this, "eyeMat");
    J(this, "wingMat");
    this.headGeo = new me(45e-4, 6, 4), this.thoraxGeo = new me(6e-3, 8, 5), this.thoraxGeo.scale(1, 1, 0.75), this.abdomenGeo = new me(75e-4, 8, 6), this.abdomenGeo.scale(1.3, 0.85, 0.7), this.wingGeo = new me(8e-3, 8, 4), this.wingGeo.scale(1.2, 0.08, 0.7), this.legGeo = new Je(12e-4, 12e-4, 0.012, 4), this.headMat = new ut({ color: 1706496, roughness: 0.6 }), this.thoraxMat = new ut({ color: 4005632, roughness: 0.7, metalness: 0.05 }), this.abdomenMat = new ut({ color: 2757888, roughness: 0.55 }), this.stripeMat = new ut({ color: 15251504, roughness: 0.4 }), this.legMat = new ut({ color: 1705984, roughness: 0.7 }), this.eyeMat = new ut({ color: 0, roughness: 0.2 }), this.wingMat = new ut({
      color: 15265535,
      roughness: 0.1,
      metalness: 0.05,
      transparent: !0,
      opacity: 0.28,
      depthWrite: !1
    });
  }
  createBee(t, e) {
    const n = new Se();
    (e == null ? void 0 : e.visible) === !1 && (n.visible = !1);
    const s = new j(this.abdomenGeo, this.abdomenMat);
    s.position.set(0, 0, -0.012), n.add(s);
    for (let _ = 0; _ < 2; _++) {
      const g = new gt(9e-3, 7e-3, 3e-3), u = new j(g, this.stripeMat);
      u.position.set(0, 0, -0.012 - 5e-3 + _ * 7e-3), n.add(u);
    }
    const r = new j(this.thoraxGeo, this.thoraxMat);
    r.position.set(0, 1e-3, -3e-3), n.add(r);
    const o = new j(this.headGeo, this.headMat);
    o.position.set(0, 0, 6e-3), n.add(o);
    const a = new me(2e-3, 4, 4), l = new j(a, this.eyeMat);
    l.position.set(35e-4, 15e-4, 65e-4), n.add(l);
    const c = new j(a, this.eyeMat);
    c.position.set(-35e-4, 15e-4, 65e-4), n.add(c);
    const h = [
      [4e-3, -4e-3],
      [-4e-3, -4e-3],
      [5e-3, -1e-3],
      [-5e-3, -1e-3],
      [4e-3, 2e-3],
      [-4e-3, 2e-3]
    ];
    for (const [_, g] of h) {
      const u = new j(this.legGeo, this.legMat);
      u.position.set(_, -0.01, g - 3e-3), u.rotation.x = 0.4, n.add(u);
    }
    const p = e != null && e.cloneWingMaterial ? this.wingMat.clone() : this.wingMat;
    e != null && e.cloneWingMaterial && (p.userData.baseOpacity = 0.28);
    const f = new j(this.wingGeo, p);
    f.position.set(-7e-3, 4e-3, -2e-3), f.rotation.set(0, 0.3, 0.25), e != null && e.cloneWingMaterial && (f.userData.baseOpacity = 0.28), n.add(f);
    const m = e != null && e.cloneWingMaterial ? this.wingMat.clone() : p;
    e != null && e.cloneWingMaterial && (m.userData.baseOpacity = 0.28);
    const d = new j(this.wingGeo, m);
    return d.position.set(7e-3, 4e-3, -2e-3), d.rotation.set(0, -0.3, -0.25), e != null && e.cloneWingMaterial && (d.userData.baseOpacity = 0.28), n.add(d), n.scale.setScalar(t), { group: n, wingL: f, wingR: d };
  }
  dispose() {
    this.headGeo.dispose(), this.thoraxGeo.dispose(), this.abdomenGeo.dispose(), this.wingGeo.dispose(), this.legGeo.dispose(), this.headMat.dispose(), this.thoraxMat.dispose(), this.abdomenMat.dispose(), this.stripeMat.dispose(), this.legMat.dispose(), this.eyeMat.dispose(), this.wingMat.dispose();
  }
}
function il(i) {
  i.traverse((t) => {
    if (t instanceof j)
      if (t.geometry.dispose(), Array.isArray(t.material))
        for (const e of t.material) e.dispose();
      else
        t.material.dispose();
  });
}
function We(i) {
  const t = Math.max(0, Math.min(1, i));
  return t * t * (3 - 2 * t);
}
const L0 = 52, I0 = {
  brood: {
    kind: "brood",
    burstCount: 18,
    burstAcc: 14,
    scatterStrength: 1,
    emitBase: 10,
    emitSlide: 28,
    maxSpawnMin: 3,
    maxSpawnMax: 6
  },
  super: {
    kind: "super",
    burstCount: 4,
    burstAcc: 2,
    scatterStrength: 0.3,
    emitBase: 1.5,
    emitSlide: 4,
    maxSpawnMin: 1,
    maxSpawnMax: 2
  }
};
function U0(i) {
  return i === "Deep brood" ? "brood" : i === "Honey super" ? "super" : null;
}
const Rs = new L();
class N0 {
  constructor() {
    J(this, "bees", []);
    J(this, "emitAcc", 0);
    J(this, "activeProfile", null);
  }
  init(t, e) {
    for (let n = 0; n < L0; n++) {
      const s = 0.75 + Math.random() * 0.45, { group: r, wingL: o, wingR: a } = t.createBee(s, {
        visible: !1,
        cloneWingMaterial: !0
      });
      e.add(r), this.bees.push({
        group: r,
        wingL: o,
        wingR: a,
        active: !1,
        life: 99,
        maxLife: 1,
        vx: 0,
        vy: 0,
        vz: 0,
        flutterPhase: Math.random() * Math.PI * 2,
        turbFreq: 3.5 + Math.random() * 11,
        turbPhase: Math.random() * Math.PI * 2
      });
    }
  }
  trigger(t, e, n) {
    this.activeProfile = n, this.emitAcc = n.burstAcc;
    for (let o = 0; o < n.burstCount; o++) this.spawnBee(t);
    const s = t.position.y, r = t.userData.boxHeight ?? 0.28;
    A0(e, s, r, performance.now() * 1e-3, n.scatterStrength);
  }
  clearProfile() {
    this.activeProfile = null, this.emitAcc = 0;
  }
  update(t, e) {
    for (const s of this.bees) {
      if (!s.active) continue;
      if (s.life += t, s.life >= s.maxLife) {
        s.active = !1, s.group.visible = !1;
        continue;
      }
      s.turbPhase += t * s.turbFreq, s.vx += Math.sin(s.turbPhase) * 0.62 * t, s.vy += Math.cos(s.turbPhase * 1.37) * 0.42 * t, s.vz += Math.sin(s.turbPhase * 0.83) * 0.58 * t, Math.random() < t * 5.5 && (s.vx += (Math.random() - 0.5) * 0.45, s.vy += (Math.random() - 0.35) * 0.35, s.vz += (Math.random() - 0.5) * 0.45), s.vy += t * 0.03, s.vx *= 0.982, s.vy *= 0.986, s.vz *= 0.982, s.group.position.x += s.vx * t, s.group.position.y += s.vy * t, s.group.position.z += s.vz * t;
      const r = Math.atan2(s.vx, s.vz), o = -Math.atan2(s.vy, Math.sqrt(s.vx * s.vx + s.vz * s.vz)) * 0.75;
      s.group.rotation.y += (r - s.group.rotation.y) * Math.min(1, t * 14), s.group.rotation.x += (o - s.group.rotation.x) * Math.min(1, t * 10), s.group.rotation.z += Math.sin(s.turbPhase * 2.1) * 0.06 * t, s.flutterPhase += t * (24 + s.turbFreq * 1.4);
      const a = 0.55 + Math.sin(s.flutterPhase) * 0.45, l = s.life / s.maxLife, c = l < 0.08 ? l / 0.08 : l > 0.72 ? 1 - (l - 0.72) / 0.28 : 1, h = 0.22 + a * 0.2;
      s.wingL.material.opacity = h * c, s.wingR.material.opacity = h * c;
    }
    const n = e.active ? this.activeProfile : null;
    if (n && e.mesh && e.slideTarget === 1 && e.slide < 0.98) {
      const s = We(e.slide), r = Math.min(1, s / e.slidePhaseEnd), o = We(r);
      this.emitAcc += t * (n.emitBase + o * n.emitSlide);
      let a = 0;
      const l = n.maxSpawnMin + Math.floor(Math.random() * (n.maxSpawnMax - n.maxSpawnMin + 1));
      for (; this.emitAcc >= 1 && a < l; )
        this.spawnBee(e.mesh), this.emitAcc -= 0.85 + Math.random() * 0.5, a++;
    }
  }
  spawnBee(t) {
    const e = this.bees.find((c) => !c.active);
    if (!e) return;
    const n = t.userData.boxWidth ?? 0.9, s = t.userData.boxHeight ?? 0.28, r = t.userData.boxDepth ?? 0.9;
    t.getWorldPosition(Rs), e.group.position.set(
      Rs.x + (Math.random() - 0.5) * n * 0.88,
      Rs.y + (Math.random() - 0.5) * s * 0.78,
      Rs.z + r * (0.12 + Math.random() * 0.38)
    );
    const o = Math.random() * Math.PI * 2, a = 0.1 + Math.random() * 0.95, l = 0.22 + Math.random() * 0.78;
    e.vx = Math.cos(o) * Math.cos(a) * l + (Math.random() - 0.5) * 0.32, e.vy = Math.sin(a) * l * (0.45 + Math.random() * 0.9), e.vz = Math.sin(o) * Math.cos(a) * l + (Math.random() - 0.5) * 0.32, e.life = 0, e.maxLife = 1.2 + Math.random() * 2.1, e.flutterPhase = Math.random() * Math.PI * 2, e.turbFreq = 3.5 + Math.random() * 11, e.turbPhase = Math.random() * Math.PI * 2, e.active = !0, e.group.visible = !0, e.group.traverse((c) => {
      if (c instanceof j) {
        const h = c.material;
        h.transparent && (h.opacity = h.userData.baseOpacity ?? 0.28);
      }
    });
  }
  dispose() {
    var t;
    for (const e of this.bees)
      (t = e.group.parent) == null || t.remove(e.group);
    this.bees.length = 0, this.activeProfile = null;
  }
}
const F0 = 12, Nr = 0.02, Fr = 0.46;
class O0 {
  constructor() {
    J(this, "foragers", []);
  }
  init(t, e) {
    for (let n = 0; n < F0; n++) {
      const s = 0.8 + Math.random() * 0.45, { group: r, wingL: o, wingR: a } = t.createBee(s, { visible: !1 });
      e.add(r), this.foragers.push({
        group: r,
        wingL: o,
        wingR: a,
        phase: "cooldown",
        phaseStart: -Math.random() * 18 - n * 0.4,
        cooldownDuration: 2 + Math.random() * 8,
        departAngle: 0,
        departSpeed: 0,
        circleRadius: 0,
        circleSpeed: 0,
        circleLaps: 0,
        flutterPhase: Math.random() * Math.PI * 2,
        size: s
      });
    }
  }
  update(t, e) {
    for (const n of this.foragers) {
      const s = e - n.phaseStart;
      if (n.flutterPhase += t * 14, n.phase === "cooldown")
        n.group.visible = !1, s > n.cooldownDuration && (n.phase = "spawning", n.phaseStart = e, n.group.visible = !0, n.group.position.set(0, Nr, Fr), n.group.scale.setScalar(0.1), n.departAngle = (Math.random() - 0.5) * Math.PI * 0.9, n.departSpeed = 0.06 + Math.random() * 0.14, n.circleRadius = 0.5 + Math.random() * 0.2, n.circleSpeed = 0.2 + Math.random() * 0.3, n.circleLaps = 1.5 + Math.random() * 2.5);
      else if (n.phase === "spawning") {
        const r = Math.min(s / 0.6, 1);
        n.group.scale.setScalar(0.1 + r * 0.9 * n.size), r >= 1 && (n.phase = "circling", n.phaseStart = e);
      } else if (n.phase === "circling") {
        const r = n.circleLaps / n.circleSpeed, o = Math.min(s / r, 1), a = s * n.circleSpeed * Math.PI * 2, l = n.circleRadius + o * 0.35, c = Math.sin(a * 2.3) * 0.08, h = Math.cos(a * 1.7) * 0.06;
        n.group.position.set(
          Math.cos(a) * l + c,
          Nr + o * 0.35 + Math.sin(a * 0.8) * 0.06,
          Fr + Math.sin(a * 0.6) * l * 0.6 + h
        ), n.group.rotation.y = -a + Math.PI / 2, n.group.rotation.x = -0.15 + Math.sin(a * 1.3) * 0.08, o >= 1 && (n.phase = "departing", n.phaseStart = e);
      } else if (n.phase === "departing") {
        const r = Math.min(s / 3, 1), o = r * 3.5, a = n.departAngle + Math.sin(r * Math.PI * 2) * 0.3;
        n.group.position.set(
          Math.cos(a) * o,
          Nr + r * 1.5 + Math.sin(r * 3) * 0.15,
          Fr + Math.sin(a) * o
        ), n.group.rotation.y = -a + Math.PI / 2, n.group.rotation.x = -0.2 + Math.sin(r * 2) * 0.1, n.group.traverse((l) => {
          l instanceof j && Array.isArray(l.material) || l instanceof j && l.material.transparent && (l.material.opacity = 0.28 * (1 - r));
        }), r >= 1 && (n.phase = "cooldown", n.phaseStart = e, n.cooldownDuration = 2.5 + Math.random() * 9, n.group.visible = !1, n.wingL.material.opacity = 0.28, n.wingR.material.opacity = 0.28);
      }
      if (n.group.visible) {
        const o = 0.15 + (0.6 + Math.sin(n.flutterPhase) * 0.4) * 0.15;
        n.wingL.material.opacity = o, n.wingR.material.opacity = o;
      }
    }
  }
  dispose() {
    for (const t of this.foragers)
      il(t.group);
    this.foragers.length = 0;
  }
}
const B0 = 140, k0 = new L(0, 0.265, 0.095), z0 = new L(0.04, 0.55, 0.83).normalize(), Cs = new L(), Or = new L(), Ps = new L();
function xc(i, t, e) {
  i.life = 0, i.maxLife = t ? 0.35 + Math.random() * 0.45 : 1.2 + Math.random() * 0.8;
  const n = t ? 0.55 + Math.random() * 0.35 : 0.07 + Math.random() * 0.05, s = t ? 0.42 : 0.14;
  i.peakOpacity = t ? 0.22 + Math.random() * 0.22 : 0.06 + Math.random() * 0.04, Or.copy(k0), e.localToWorld(Or), i.mesh.position.copy(Or), Ps.copy(z0).transformDirection(e.matrixWorld), Cs.set(
    Ps.x + (Math.random() - 0.5) * s,
    Ps.y + (Math.random() - 0.5) * s * 0.55,
    Ps.z + (Math.random() - 0.5) * s
  ).normalize(), i.vx = Cs.x * n + (Math.random() - 0.5) * (t ? 0.06 : 0.02), i.vy = Cs.y * n + (t ? 0.04 : 0.02), i.vz = Cs.z * n + (Math.random() - 0.5) * (t ? 0.06 : 0.02);
  const r = t ? 0.1 + Math.random() * 0.06 : 0.07;
  i.mesh.scale.setScalar(r), i.mesh.visible = !0, i.mesh.material.opacity = 0;
}
class H0 {
  constructor(t) {
    J(this, "smokeGeo");
    J(this, "particles", []);
    J(this, "emitAcc", 0);
    this.smokeGeo = new me(0.045, 6, 4);
    for (let e = 0; e < B0; e++) {
      const n = new qs({
        color: 12104876,
        transparent: !0,
        opacity: 0,
        depthWrite: !1
      }), s = new j(this.smokeGeo, n);
      s.renderOrder = 10, s.visible = !1, t.add(s), this.particles.push({
        mesh: s,
        life: 99,
        maxLife: 1,
        vx: 0,
        vy: 0,
        vz: 0,
        peakOpacity: 0.08
      });
    }
  }
  addEmitAcc(t) {
    this.emitAcc += t;
  }
  burst(t, e) {
    this.emitAcc += 28;
    for (let n = 0; n < t; n++) {
      const s = this.particles.find((r) => r.life >= r.maxLife);
      if (!s) break;
      xc(s, !0, e);
    }
  }
  update(t, e, n, s) {
    const r = e ? 0.55 + 0.45 * Math.abs(Math.sin(s * 10.5)) : 1, o = e ? 175 * r : 5, a = e ? 16 : 2;
    this.emitAcc += t * o;
    let l = 0;
    for (; this.emitAcc >= 1 && l < a; ) {
      const c = this.particles.find((h) => h.life >= h.maxLife);
      if (!c) break;
      xc(c, e, n), this.emitAcc -= 1, l++;
    }
    for (const c of this.particles) {
      if (c.life >= c.maxLife) continue;
      c.life += t;
      const h = c.life / c.maxLife;
      c.mesh.position.x += c.vx * t, c.mesh.position.y += c.vy * t, c.mesh.position.z += c.vz * t, e ? (c.vy += t * 0.12, c.vx *= 0.992, c.vz *= 0.992) : (c.vy += t * 0.06, c.vx *= 0.99, c.vz *= 0.99);
      const p = e ? 0.12 + h * 0.55 : 0.08 + h * 0.32;
      c.mesh.scale.setScalar(p);
      const f = c.mesh.material, m = h < 0.06 ? h / 0.06 : h < 0.25 ? 1 : 1 - (h - 0.25) / 0.75;
      f.opacity = c.peakOpacity * m, c.life >= c.maxLife && (c.mesh.visible = !1);
    }
  }
  dispose() {
    for (const t of this.particles)
      t.mesh.material.dispose();
    this.particles.length = 0, this.smokeGeo.dispose();
  }
}
const pi = 0.6, Ds = 0.45, G0 = 0.35, V0 = 4.7, W0 = 5.4, Mc = new L(), Lo = new L(), X0 = new L(), Sc = new Gt();
function q0(i, t, e) {
  return i.updateMatrixWorld(), i.getWorldPosition(Mc), Lo.set(0, 0, 1).transformDirection(i.matrixWorld), e.copy(Mc).addScaledVector(Lo, t);
}
function Y0(i, t, e) {
  const n = i.parent;
  if (!n) {
    e.copy(t).normalize();
    return;
  }
  Sc.setFromMatrix4(n.matrixWorld).invert(), e.copy(t).applyMatrix3(Sc).normalize();
}
function sl(i, t, e, n, s) {
  const r = n * Math.PI / 180 / 2, o = Math.atan(Math.tan(r) * i.aspect), a = e * 0.54 / (Math.tan(r) * s), l = t * 0.54 / (Math.tan(o) * s);
  return Math.max(a, l);
}
function Z0(i, t, e, n, s) {
  const o = (i.userData.boxDepth ?? 0.9) + G0, a = q0(i, o, X0), l = Lo.copy(t.position).sub(a), c = l.length();
  c < 1e-6 && l.set(0, 0.15, 1), l.normalize(), Y0(i, l, s.flyDir);
  const f = Math.max(0, c - 0.1 - 0.35), m = sl(t, e, n, t.fov, 0.52), d = Math.max(0.12, c - m - e * 0.12), _ = Math.min(d, f), g = Math.atan2(
    t.position.x - a.x,
    t.position.z - a.z
  );
  return s.flyOrigin.copy(a), s.lookPoint.copy(a), {
    slideDist: o,
    flyDist: _,
    flyTargetYaw: g,
    flyDir: s.flyDir,
    flyOrigin: s.flyOrigin,
    lookPoint: s.lookPoint
  };
}
function j0(i, t) {
  if (t) {
    const o = 1 - i, a = Math.min(1, o / Ds), l = We(a), c = o <= Ds ? 0 : (o - Ds) / (1 - Ds);
    return {
      slideEase: 1 - We(c),
      flyEase: 1 - l,
      inspectBlend: 1 - l
    };
  }
  const e = Math.min(1, i / pi), n = We(e), s = i <= pi ? 0 : (i - pi) / (1 - pi), r = We(We(s));
  return { slideEase: n, flyEase: r, inspectBlend: r };
}
function K0(i, t, e, n, s) {
  const r = s.flyEase * n.flyDist, o = s.slideEase * n.slideDist;
  i.position.set(
    t.x + r * n.flyDir.x,
    t.y + r * n.flyDir.y,
    t.z + o + r * n.flyDir.z
  ), i.rotation.set(
    e.x,
    e.y + (n.flyTargetYaw - e.y) * s.flyEase,
    e.z
  );
}
function $0(i) {
  const t = We(i), e = Math.min(1, t / pi);
  return We(e);
}
class J0 {
  constructor(t, e) {
    J(this, "slidePhaseEnd", pi);
    J(this, "focusMesh", null);
    J(this, "focusSlide", 0);
    J(this, "focusSlideTarget", 0);
    J(this, "focusIsSuper", !1);
    J(this, "focusInterior", null);
    J(this, "focusHealth", null);
    J(this, "cameraUserAdjusted", !1);
    J(this, "focusBasePos", new L());
    J(this, "focusBaseRot", new L());
    J(this, "focusLookPoint", new L());
    J(this, "slidePlan", null);
    J(this, "focusCameraHome", new L());
    J(this, "focusControlsHome", new L());
    J(this, "controlsMinDistDefault", 3);
    J(this, "controlsMaxDistDefault", 8);
    J(this, "_worldFocus", new L());
    J(this, "focusFlyOrigin", new L());
    J(this, "focusFlyDir", new L());
    J(this, "focusViewDir", new L());
    J(this, "focusHomeDist", 5);
    J(this, "focusInspectDist", 0.72);
    J(this, "controlsWereEnabled", !0);
    this.camera = t, this.controls = e, this.controlsMinDistDefault = e.minDistance, this.controlsMaxDistDefault = e.maxDistance;
  }
  get closing() {
    return this.focusSlideTarget === 0;
  }
  get focusLookPointRef() {
    return this.focusLookPoint;
  }
  get focusFlyOriginRef() {
    return this.focusFlyOrigin;
  }
  getSmoothMaster() {
    return We(this.focusSlide);
  }
  getSlidePhaseEase() {
    return $0(this.focusSlide);
  }
  getWorldFocusPosition(t = this._worldFocus) {
    var e;
    return (e = this.focusMesh) == null || e.getWorldPosition(t), t;
  }
  open(t, e, n, s) {
    this.focusMesh = t, this.focusIsSuper = t.userData.label === "Honey super", this.focusBasePos.copy(t.position), this.focusBaseRot.set(t.rotation.x, t.rotation.y, t.rotation.z), this.focusSlide = 0, this.focusSlideTarget = 1, this.focusControlsHome.copy(n.target), this.focusCameraHome.copy(e.position), this.controlsWereEnabled = n.enabled, this.configureSlideMotion(t, e);
  }
  configureSlideMotion(t, e = this.camera) {
    const n = t.userData.boxWidth ?? 0.9, s = t.userData.boxHeight ?? 0.28;
    this.captureViewForInspect(t, n, s), this.slidePlan = Z0(t, e, n, s, {
      flyDir: this.focusFlyDir,
      flyOrigin: this.focusFlyOrigin,
      lookPoint: this.focusLookPoint
    });
  }
  captureViewForInspect(t, e, n) {
    this.focusViewDir.copy(this.focusCameraHome).sub(this.focusControlsHome), this.focusViewDir.lengthSq() < 1e-6 && this.focusViewDir.set(0.35, 0.28, 0.88), this.focusHomeDist = this.focusViewDir.length(), this.focusViewDir.normalize(), this.focusInspectDist = sl(this.camera, e, n, this.camera.fov, 0.48);
  }
  requestClose() {
    this.focusSlideTarget = 0;
  }
  shouldFinishClose() {
    return this.closing && this.focusSlide < 0.02;
  }
  restoreCamera(t = this.controlsWereEnabled) {
    this.controls.target.copy(this.focusControlsHome), this.camera.position.copy(this.focusCameraHome), this.camera.fov = 40, this.camera.updateProjectionMatrix(), this.controls.minDistance = this.controlsMinDistDefault, this.controls.maxDistance = this.controlsMaxDistDefault, this.controls.enabled = t, this.controls.update();
  }
  restoreShell(t) {
    if (!this.focusMesh || !t) return;
    const e = this.focusMesh.material;
    e.opacity = t.opacity, e.transparent = t.transparent, e.depthWrite = !0, this.focusMesh.position.copy(this.focusBasePos), this.focusMesh.renderOrder = 0;
  }
  restoreMeshTransform() {
    this.focusMesh && this.focusMesh.rotation.set(this.focusBaseRot.x, this.focusBaseRot.y, this.focusBaseRot.z);
  }
  clearFocusState() {
    this.focusMesh = null, this.focusSlide = 0, this.focusIsSuper = !1, this.focusInterior = null, this.focusHealth = null, this.slidePlan = null;
  }
  update(t, e) {
    if (!this.focusMesh && this.focusSlide < 1e-3) return;
    const n = this.closing, s = n ? W0 : V0;
    if (this.focusSlide += (this.focusSlideTarget - this.focusSlide) * Math.min(1, t * s), Math.abs(this.focusSlideTarget - this.focusSlide) < 1e-3 && (this.focusSlide = this.focusSlideTarget), this.focusMesh && this.slidePlan) {
      const r = We(this.focusSlide), o = j0(r, n);
      K0(this.focusMesh, this.focusBasePos, this.focusBaseRot, this.slidePlan, o), this.focusMesh.getWorldPosition(this._worldFocus), this.focusLookPoint.copy(this._worldFocus), this.updateFocusCamera(o), this.controls.enabled = e.controlsWereEnabled && !e.draggingSmoker, this.controls.update(), this.updateFocusShell(o.inspectBlend, e.focusShellRestore), this.updateFocusInteriorVisibility(o.inspectBlend, o.slideEase), e.focusLight && (e.focusLight.intensity = (this.focusIsSuper ? 3.2 : 2.2) * (0.25 + o.inspectBlend * 0.75)), e.focusFillLight && (e.focusFillLight.intensity = (this.focusIsSuper ? 1.6 : 0.9) * (0.25 + o.inspectBlend * 0.75));
    }
    this.shouldFinishClose() && e.onFinishClose();
  }
  fitCamera(t, e = !1) {
    const n = t * 0.44, s = Math.max(t, 0.55);
    if (e && this.cameraUserAdjusted) {
      const h = n - this.controls.target.y;
      this.controls.target.y += h, this.camera.position.y += h, this.controls.update();
      return;
    }
    const r = Math.max(3.6, s * 2.05 + 2.3), o = 0.42, a = 1.06, l = Math.sin(a), c = Math.cos(a);
    this.controls.target.set(0, n, 0), this.camera.position.set(
      r * l * Math.sin(o),
      n + r * c,
      r * l * Math.cos(o)
    ), this.camera.lookAt(this.controls.target), this.controls.update(), this.cameraUserAdjusted = !1;
  }
  updateFocusShell(t, e) {
    if (!this.focusMesh || !e) return;
    const n = this.focusMesh.material, s = 0.55;
    n.opacity = e.opacity + (s - e.opacity) * t, n.transparent = n.opacity < 0.995 || e.transparent, n.depthWrite = n.opacity > 0.88;
  }
  updateFocusCamera(t) {
    if (!this.focusMesh) return;
    const e = this.focusMesh.userData.boxWidth ?? 0.9, n = this.focusMesh.userData.boxHeight ?? 0.28, s = this.focusMesh.userData.boxDepth ?? 0.9, r = Math.min(1, t.slideEase * 0.25 + t.inspectBlend);
    if (r <= 2e-3) return;
    const o = new L(
      this._worldFocus.x - e * 0.14,
      this._worldFocus.y - n * 0.06,
      this._worldFocus.z + s * 0.06
    );
    this.controls.target.lerpVectors(this.focusControlsHome, o, r);
    const a = this.focusHomeDist + (this.focusInspectDist - this.focusHomeDist) * r;
    this.camera.position.copy(this.controls.target).addScaledVector(this.focusViewDir, a);
  }
  updateFocusInteriorVisibility(t, e) {
    this.focusInterior && (this.focusInterior.visible = t > 0.08 && e > 0.06);
  }
}
function ki(i, t, e, n) {
  const s = n / 2, r = 0.48, o = 0.48, a = n / 2, l = 0.16, c = 0.12;
  let h = i, p = Math.max(0.12, Math.min(0.45, t)), f = e;
  const m = Math.max(-r, Math.min(r, h)), d = Math.max(s - a, Math.min(s + a, p)), _ = Math.max(-o, Math.min(o, f));
  let g = h - m, u = p - d, b = f - _, E = g * g + u * u + b * b;
  const y = c + l;
  if (E < y * y) {
    let R = Math.sqrt(E);
    R < 1e-5 && (g = 0.72, u = 0, b = 0.58, R = Math.sqrt(g * g + u * u + b * b));
    const w = y / R;
    h = m + g * w, p = d + u * w, f = _ + b * w;
  }
  return new L(h, p, f);
}
const Q0 = new Lt(16750848), tg = new Lt(0, 0, 0);
class eg {
  constructor(t, e) {
    J(this, "renderer");
    J(this, "scene");
    J(this, "camera");
    J(this, "controls");
    J(this, "stackGroup");
    J(this, "beesGroup", new Se());
    J(this, "beeKit", new D0());
    J(this, "bees", []);
    J(this, "eruptionPool", new N0());
    J(this, "foragerPool", new O0());
    J(this, "foragersGroup", new Se());
    J(this, "smokerGroup", new Se());
    J(this, "smokeGroup", new Se());
    J(this, "smoke", new H0(this.smokeGroup));
    J(this, "focus");
    J(this, "boxEruptActive", !1);
    J(this, "smokerMeshes", []);
    J(this, "draggingSmoker", !1);
    J(this, "smokerDragPlane", new fn(new L(0, 1, 0), 0));
    J(this, "ghostStack", null);
    J(this, "plannedStack");
    J(this, "raycaster", new Gh());
    J(this, "pointer", new kt());
    J(this, "animId", 0);
    J(this, "idlePhase", 0);
    J(this, "interacting", !1);
    J(this, "disposed", !1);
    J(this, "showGhost", !0);
    J(this, "hovered", null);
    J(this, "hoveredEmissive", new Lt());
    J(this, "hiveConfig", { deepBroodBoxes: 1, honeySupers: 0, framesPerBox: 10 });
    J(this, "focusLight", null);
    J(this, "focusFillLight", null);
    J(this, "focusShellRestore", null);
    J(this, "controlsWereEnabled", !0);
    J(this, "stackOffsetTarget", 0);
    J(this, "stackOffsetCurrent", 0);
    J(this, "healthCtx", { siteId: "", hiveIndex: 0, inspection: null });
    J(this, "inspectionTools", null);
    J(this, "inspectionAnim", 0);
    J(this, "smokerHomePos", new L(0.7, 0.15, 0.65));
    J(this, "smokerInspectPos", new L());
    J(this, "_worldFocus", new L());
    J(this, "pendingFocus", null);
    J(this, "clearingFocus", !1);
    J(this, "onPointerDown", (t) => {
      var l;
      const e = this.renderer.domElement.getBoundingClientRect();
      if (this.pointer.x = (t.clientX - e.left) / e.width * 2 - 1, this.pointer.y = -((t.clientY - e.top) / e.height) * 2 + 1, this.raycaster.setFromCamera(this.pointer, this.camera), this.raycaster.intersectObjects(this.smokerMeshes, !1).length > 0) {
        this.draggingSmoker = !0, this.smoke.burst(10, this.smokerGroup), this.smokerGroup.position.y = 0.35, this.controls.enabled = !1, this.renderer.domElement.addEventListener("pointerup", this.onSmokerRelease), this.renderer.domElement.style.cursor = "grabbing";
        return;
      }
      const r = (l = this.raycaster.intersectObjects(this.plannedStack.getMeshes(), !1)[0]) == null ? void 0 : l.object, o = r == null ? void 0 : r.userData.label;
      if (o === "Honey super" || o === "Deep brood") {
        if (r === this.focus.focusMesh && this.focus.focusSlideTarget === 1 && !this.focus.closing) {
          this.clearFocus();
          return;
        }
        if (r === this.focus.focusMesh && this.focus.closing)
          return;
        const c = {
          label: r.userData.label,
          boxIndex: r.userData.boxIndex ?? null
        }, h = r.userData.label === "Honey super" ? fc(this.hiveConfig, c.boxIndex, this.healthCtx) : null;
        this.focusComponent(r, c, h);
        return;
      }
      this.focus.focusMesh && this.clearFocus();
    });
    J(this, "onSmokerRelease", () => {
      this.draggingSmoker = !1, this.placeSmoker(
        this.smokerGroup.position.x,
        this.smokerGroup.position.y,
        this.smokerGroup.position.z
      ), this.controls.enabled = this.controlsWereEnabled, this.renderer.domElement.style.cursor = "", this.renderer.domElement.removeEventListener("pointerup", this.onSmokerRelease);
    });
    J(this, "onPointerMove", (t) => {
      var l;
      const e = this.renderer.domElement.getBoundingClientRect();
      if (this.pointer.x = (t.clientX - e.left) / e.width * 2 - 1, this.pointer.y = -((t.clientY - e.top) / e.height) * 2 + 1, this.raycaster.setFromCamera(this.pointer, this.camera), this.draggingSmoker) {
        const c = this.smokerGroup.position.y;
        this.smokerDragPlane.constant = -c;
        const h = new L();
        this.raycaster.ray.intersectPlane(this.smokerDragPlane, h) && this.placeSmoker(h.x, c, h.z);
        return;
      }
      const n = this.raycaster.intersectObjects(this.smokerMeshes, !1);
      this.renderer.domElement.style.cursor = n.length > 0 ? "grab" : "";
      const r = (l = this.raycaster.intersectObjects(this.plannedStack.getMeshes(), !1)[0]) == null ? void 0 : l.object, o = r == null ? void 0 : r.userData.label, a = o === "Honey super" || o === "Deep brood" ? r : void 0;
      if (this.hovered && this.hovered !== a && (this.hovered !== this.focus.focusMesh && this.resetMeshEmissive(this.hovered), this.hovered = null), a && a !== this.hovered && a !== this.focus.focusMesh) {
        const c = a.material;
        this.hoveredEmissive.copy(c.emissive), c.emissive.copy(Q0), this.hovered = a;
      }
    });
    J(this, "onVisibility", () => {
      document.hidden ? cancelAnimationFrame(this.animId) : this.disposed || this.animate();
    });
    J(this, "onResize", () => {
      const t = this.container.clientWidth, e = this.container.clientHeight;
      this.renderer.setSize(t, e, !1), this.camera.aspect = t / e, this.camera.updateProjectionMatrix();
    });
    J(this, "animate", () => {
      var s;
      if (this.disposed) return;
      this.animId = requestAnimationFrame(this.animate);
      const t = Math.min(0.05, 1 / 60), e = performance.now() * 1e-3;
      !this.interacting && !document.hidden && (this.idlePhase += 8e-3, this.stackGroup.rotation.y = Math.sin(this.idlePhase) * 8e-3), this.stackOffsetCurrent += (this.stackOffsetTarget - this.stackOffsetCurrent) * Math.min(1, t * 7), this.stackGroup.position.x = this.stackOffsetCurrent, this.focus.update(t, {
        draggingSmoker: this.draggingSmoker,
        controlsWereEnabled: this.controlsWereEnabled,
        focusLight: this.focusLight,
        focusFillLight: this.focusFillLight,
        focusShellRestore: this.focusShellRestore,
        onFinishClose: () => this.finishClearFocus()
      }), this.updateInspectionSequence(t), this.eruptionPool.update(t, {
        active: this.boxEruptActive,
        mesh: this.focus.focusMesh,
        slideTarget: this.focus.focusSlideTarget,
        slide: this.focus.focusSlide,
        slidePhaseEnd: this.focus.slidePhaseEnd
      }), this.focus.focusSlideTarget === 0 && (this.boxEruptActive = !1, this.eruptionPool.clearProfile());
      const n = b0(this.bees);
      R0(this.bees, n, {
        hiveH: this.plannedStack.getHeight(),
        hiveYaw: this.stackGroup.rotation.y,
        stackOffsetX: this.stackOffsetCurrent,
        smokerX: this.smokerGroup.position.x,
        smokerY: this.smokerGroup.position.y,
        smokerZ: this.smokerGroup.position.z,
        interacting: this.interacting,
        draggingSmoker: this.draggingSmoker
      }, t, e), this.smoke.update(t, this.draggingSmoker, this.smokerGroup, e), this.foragerPool.update(t, e), this.plannedStack.updatePulse(e), (s = this.ghostStack) == null || s.updatePulse(e), this.controls.update(), this.renderer.render(this.scene, this.camera);
    });
    this.container = t, this.onSelect = e, this.renderer = new Am({ antialias: !0, alpha: !0 }), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.renderer.setClearColor(16447215, 1), t.appendChild(this.renderer.domElement), this.scene = new Ph(), this.camera = new Oe(40, 1, 0.1, 100);
    const n = new zh(16777215, 0.58), s = new Ar(16774624, 1.15);
    s.position.set(4, 8, 5);
    const r = new Ar(16775408, 0.5);
    r.position.set(-3, 4, 7);
    const o = new Ar(13162736, 0.28);
    o.position.set(5, 3, -3), this.scene.add(n, s, r, o), this.stackGroup = new Se(), this.scene.add(this.stackGroup), this.plannedStack = new dc(!1), this.stackGroup.add(this.plannedStack.group), this.scene.add(this.beesGroup), this.scene.add(this.foragersGroup), this.createSmoker(), this.scene.add(this.smokeGroup), this.scene.add(this.smokerGroup), this.controls = new Cm(this.camera, this.renderer.domElement), this.controls.enableDamping = !0, this.controls.dampingFactor = 0.08, this.controls.minDistance = 3, this.controls.maxDistance = 8, this.controls.maxPolarAngle = Math.PI / 2.1, this.controls.minPolarAngle = Math.PI / 6, this.controls.addEventListener("change", () => {
      !this.focus.focusMesh && !this.draggingSmoker && (this.focus.cameraUserAdjusted = !0);
    }), this.focus = new J0(this.camera, this.controls), this.focus.fitCamera(this.plannedStack.getHeight()), this.bees = P0(this.beeKit, this.beesGroup, this.plannedStack.getHeight()), this.eruptionPool.init(this.beeKit, this.beesGroup), this.foragerPool.init(this.beeKit, this.foragersGroup), this.renderer.domElement.addEventListener("pointerdown", this.onPointerDown), this.renderer.domElement.addEventListener("pointermove", this.onPointerMove), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("resize", this.onResize), this.onResize(), this.animate();
  }
  setStacks(t, e) {
    this.forceClearFocus(), this.hiveConfig = e, this.ghostStack && (this.stackGroup.remove(this.ghostStack.group), this.ghostStack.dispose()), this.showGhost && (this.ghostStack = new dc(!0), this.ghostStack.setConfig(t), this.stackGroup.add(this.ghostStack.group)), this.plannedStack.setConfig(e), this.distributeBees(), this.focus.fitCamera(this.plannedStack.getHeight(), this.focus.cameraUserAdjusted), this.refreshSmokerHome();
  }
  refreshSmokerHome() {
    const t = ki(
      this.smokerHomePos.x,
      this.smokerHomePos.y,
      this.smokerHomePos.z,
      this.plannedStack.getHeight()
    );
    this.smokerHomePos.copy(t), !this.draggingSmoker && !this.focus.focusMesh && this.smokerGroup.position.copy(t);
  }
  placeSmoker(t, e, n) {
    const s = ki(t, e, n, this.plannedStack.getHeight());
    return this.smokerGroup.position.copy(s), s;
  }
  distributeBees() {
    const t = this.plannedStack.getHeight(), e = Math.max(t, 0.4);
    for (const n of this.bees)
      (n.anchorY === 0 || n.anchorY > e) && (n.anchorY = 0.08 + Math.random() * e);
  }
  setShowGhost(t) {
    this.showGhost = t, this.ghostStack && (this.ghostStack.group.visible = t);
  }
  setTarget(t) {
    this.plannedStack.setConfig(t);
  }
  setHealthContext(t, e, n) {
    this.healthCtx = { siteId: t, hiveIndex: e, inspection: n };
  }
  markInteracting(t) {
    this.interacting = t;
  }
  resetMeshEmissive(t) {
    t.material.emissive.copy(tg), t.scale.setScalar(1);
  }
  focusComponent(t, e, n) {
    if (!(t === this.focus.focusMesh && this.focus.focusSlideTarget === 1 && !this.focus.closing)) {
      if (this.focus.focusMesh || this.focus.focusSlide > 0.015) {
        this.pendingFocus = { mesh: t, selection: e, health: n }, this.focus.focusSlideTarget === 1 && this.startFocusClose();
        return;
      }
      this.beginFocus(t), this.onSelect(e, n);
    }
  }
  beginFocus(t) {
    this.plannedStack.cancelPulse(), this.focus.open(t, this.camera, this.controls, this.draggingSmoker), this.stackOffsetTarget = 0;
    const e = t.material;
    this.focusShellRestore = { opacity: e.opacity, transparent: e.transparent }, t.renderOrder = 10;
    const n = t.userData.boxWidth ?? 0.9, s = t.userData.boxHeight ?? 0.35, r = t.userData.boxDepth ?? 0.9, o = t.userData.label;
    this.focus.focusHealth = o === "Honey super" ? fc(this.hiveConfig, t.userData.boxIndex ?? null, this.healthCtx) : null, this.focus.focusInterior = u0(
      o,
      this.hiveConfig,
      t.userData.boxIndex ?? null,
      n,
      s,
      r,
      this.focus.focusHealth
    ), this.focus.focusInterior && (this.focus.focusInterior.renderOrder = 12, this.focus.focusInterior.traverse((c) => {
      c instanceof j && (c.renderOrder = 12);
    })), t.add(this.focus.focusInterior), this.focus.focusHealth && this.startInspectionSequence(t, s, r);
    const a = U0(o);
    a && (this.boxEruptActive = !0, this.eruptionPool.trigger(t, this.bees, I0[a])), this.focusLight = new wr(16774352, this.focus.focusIsSuper ? 3.2 : 2.2, 3.5), this.focusLight.position.set(0, s * 0.12, r * 0.62), t.add(this.focusLight);
    const l = new wr(16775400, this.focus.focusIsSuper ? 1.6 : 0.9, 2.8);
    if (l.position.set(0, -s * 0.05, r * 0.75), t.add(l), this.focusFillLight = l, this.focus.focusIsSuper) {
      const c = new wr(16771232, 1.1, 2.2);
      c.position.set(n * 0.35, s * 0.2, r * 0.5), t.add(c), t.userData.focusRimLight = c;
    }
    this.controlsWereEnabled = this.controls.enabled, this.hovered === t && (this.hovered = null), this.resetMeshEmissive(t), this.plannedStack.pulseMesh(t);
  }
  startFocusClose() {
    this.focus.focusMesh && (this.focus.requestClose(), this.stackOffsetTarget = 0, this.boxEruptActive = !1, this.eruptionPool.clearProfile());
  }
  tryOpenPendingFocus() {
    if (!this.pendingFocus || this.focus.focusMesh) return;
    const t = this.pendingFocus;
    this.pendingFocus = null, this.beginFocus(t.mesh), this.onSelect(t.selection, t.health);
  }
  forceClearFocus() {
    this.pendingFocus = null, !(!this.focus.focusMesh && this.focus.focusSlide < 0.015) && this.finishClearFocus();
  }
  startInspectionSequence(t, e, n) {
    this.stopInspectionSequence(), this.inspectionAnim = 0, this.inspectionTools = Gm(), this.scene.add(this.inspectionTools.group), this.smokerHomePos.copy(this.smokerGroup.position), t.getWorldPosition(this._worldFocus);
    const s = new L(
      this._worldFocus.x + 0.38,
      this._worldFocus.y + e * 0.12,
      this._worldFocus.z + n * 0.22
    );
    this.smokerInspectPos.copy(
      ki(s.x, s.y, s.z, this.plannedStack.getHeight())
    );
  }
  stopInspectionSequence() {
    this.inspectionTools && (Vm(this.inspectionTools), this.scene.remove(this.inspectionTools.group), this.inspectionTools = null), this.inspectionAnim = 0, this.focus.focusHealth = null, this.draggingSmoker || this.smokerGroup.position.copy(this.smokerHomePos);
  }
  updateInspectionSequence(t) {
    if (!this.inspectionTools || !this.focus.focusMesh)
      return;
    const e = this.focus.closing, n = this.focus.focusSlide, s = e ? We(Math.min(1, (1 - n) / 0.42)) : 0;
    if (!e && n < 0.15) {
      this.inspectionTools.group.visible = !1;
      return;
    }
    this.inspectionTools.group.visible = s < 0.98, this.inspectionAnim += t;
    const r = this.inspectionAnim;
    if (this.focus.getWorldFocusPosition(this._worldFocus), !this.draggingSmoker) {
      const f = e ? (1 - s) * Math.min(1, (n - 0.2) / 0.6) * (0.55 + 0.12 * Math.sin(r * 1.8)) : Math.min(1, (n - 0.2) / 0.6) * (0.55 + 0.12 * Math.sin(r * 1.8)), m = new L(
        this._worldFocus.x + 0.38,
        this._worldFocus.y + (this.focus.focusMesh.userData.boxHeight ?? 0.28) * 0.12,
        this._worldFocus.z + (this.focus.focusMesh.userData.boxDepth ?? 0.9) * 0.22
      );
      this.smokerInspectPos.copy(
        ki(m.x, m.y, m.z, this.plannedStack.getHeight())
      );
      const d = new L().lerpVectors(this.smokerHomePos, this.smokerInspectPos, f);
      this.placeSmoker(d.x, d.y, d.z), !e && f > 0.35 && this.smoke.addEmitAcc(t * 10);
    }
    const { hiveTool: o, frameHook: a, notepad: l } = this.inspectionTools, c = e ? (1 - s) * Math.max(0, Math.min(1, (r - 0.6) / 1.4)) : Math.max(0, Math.min(1, (r - 0.6) / 1.4)), h = e ? (1 - s) * Math.max(0, Math.min(1, (r - 2.2) / 1)) : Math.max(0, Math.min(1, (r - 2.2) / 1)), p = s * 0.55;
    o.position.set(
      this._worldFocus.x + 0.62 - c * 0.38 + p * 0.45,
      this._worldFocus.y - 0.06 + c * 0.04 - p * 0.08,
      this._worldFocus.z + 0.48 + p * 0.35
    ), o.rotation.set(
      -0.25 + c * 0.15 + p * 0.35,
      -0.55 + c * 0.35,
      p * 0.25
    ), a.position.set(
      this._worldFocus.x + 0.08 + p * 0.2,
      this._worldFocus.y + 0.02 + h * 0.06 - p * 0.12,
      this._worldFocus.z + 0.42 + p * 0.28
    ), a.rotation.set(-0.35 - h * 0.25 - p * 0.4, 0.2, 0), a.visible = h > 0.05 && s < 0.92, l.position.set(
      this._worldFocus.x - 0.52 - p * 0.4,
      this._worldFocus.y - 0.12 + Math.sin(r * 1.4) * 0.012 * (1 - s) - p * 0.06,
      this._worldFocus.z + 0.55 + p * 0.3
    ), l.rotation.set(
      0.12 + p * 0.2,
      0.35,
      Math.sin(r * 1.2) * 0.04 * (1 - s)
    );
  }
  clearFocus() {
    this.clearingFocus || (this.clearingFocus = !0, this.pendingFocus = null, this.startFocusClose(), this.onSelect(null, null), this.clearingFocus = !1);
  }
  finishClearFocus() {
    this.plannedStack.cancelPulse(), this.stopInspectionSequence();
    const t = this.focus.focusMesh;
    this.focus.focusInterior && t && (t.remove(this.focus.focusInterior), d0(this.focus.focusInterior), this.focus.focusInterior = null), this.focusLight && t && (t.remove(this.focusLight), this.focusLight = null), this.focusFillLight && t && (t.remove(this.focusFillLight), this.focusFillLight = null);
    const e = t == null ? void 0 : t.userData.focusRimLight;
    e && t && (t.remove(e), delete t.userData.focusRimLight), this.focus.restoreShell(this.focusShellRestore), this.focusShellRestore = null, t && this.resetMeshEmissive(t), this.focus.restoreMeshTransform(), this.focus.restoreCamera(this.controlsWereEnabled), this.focus.clearFocusState(), this.stackOffsetTarget = 0, this.hovered === t && (this.hovered = null), this.boxEruptActive = !1, this.eruptionPool.clearProfile(), this.tryOpenPendingFocus();
  }
  createSmoker() {
    const t = new Je(0.08, 0.09, 0.18, 16), e = new ut({ color: 5921370, roughness: 0.5, metalness: 0.7 }), n = new j(t, e);
    n.position.y = 0.09, this.smokerGroup.add(n), this.smokerMeshes.push(n);
    const s = new Je(0.02, 0.05, 0.12, 12), r = new ut({ color: 4868682, roughness: 0.4, metalness: 0.8 }), o = new j(s, r);
    o.position.set(0, 0.22, 0.05), o.rotation.x = -0.45, this.smokerGroup.add(o), this.smokerMeshes.push(o);
    const a = new gt(0.06, 0.1, 0.07), l = new ut({ color: 9136404, roughness: 0.85 }), c = new j(a, l);
    c.position.set(0.09, 0.1, 0), this.smokerGroup.add(c), this.smokerMeshes.push(c);
    const h = new gt(0.015, 0.08, 0.01), p = new ut({ color: 3815994, roughness: 0.3, metalness: 0.9 }), f = new j(h, p);
    f.position.set(0, 0.24, -0.04), this.smokerGroup.add(f), this.smokerMeshes.push(f);
    const m = new Je(0.085, 0.085, 0.02, 16), d = new ut({ color: 5921370, roughness: 0.5, metalness: 0.7 }), _ = new j(m, d);
    _.position.y = 0.18, this.smokerGroup.add(_), this.smokerMeshes.push(_);
    const g = ki(0.7, 0.15, 0.65, this.plannedStack.getHeight());
    this.smokerHomePos.copy(g), this.smokerGroup.position.copy(g);
    const u = new me(0.14, 8, 6), b = new qs({ visible: !1 }), E = new j(u, b);
    E.position.y = 0.12, this.smokerGroup.add(E), this.smokerMeshes.push(E);
  }
  dispose() {
    var t;
    this.disposed = !0, this.forceClearFocus(), cancelAnimationFrame(this.animId), this.renderer.domElement.removeEventListener("pointerdown", this.onPointerDown), this.renderer.domElement.removeEventListener("pointermove", this.onPointerMove), this.renderer.domElement.removeEventListener("pointerup", this.onSmokerRelease), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("resize", this.onResize), this.controls.dispose(), this.plannedStack.dispose(), (t = this.ghostStack) == null || t.dispose();
    for (const e of this.bees)
      il(e.group);
    this.bees.length = 0, this.eruptionPool.dispose(), this.foragerPool.dispose(), this.beeKit.dispose(), this.smoke.dispose();
    for (const e of this.smokerMeshes)
      e.geometry.dispose(), e.material.dispose();
    this.smokerMeshes.length = 0, this.renderer.dispose(), this.renderer.domElement.remove();
  }
}
function ng(i, t) {
  return {
    deepBroodDelta: t.deepBroodBoxes - i.deepBroodBoxes,
    honeySuperDelta: t.honeySupers - i.honeySupers,
    framesPerBox: t.framesPerBox
  };
}
function ig(i, t) {
  const { deepBroodDelta: e, honeySuperDelta: n } = i;
  return e === 0 && n === 0 ? { playbookId: "routine-inspection", variables: {}, label: "Routine Inspection" } : e > 0 && t.deepBroodBoxes === 0 && t.honeySupers === 0 ? { playbookId: "split-install", variables: {}, label: "Split Install" } : e > 0 && n <= 0 ? { playbookId: "brood-box-add", variables: { boxCount: e }, label: "Add Brood Box" } : n > 0 && e <= 0 ? { playbookId: "super-add", variables: { superCount: n }, label: "Add Honey Super" } : n < 0 && e <= 0 ? {
    playbookId: "super-remove",
    variables: { superCount: Math.abs(n) },
    label: "Remove Honey Super"
  } : e > 0 && n > 0 ? {
    playbookId: "super-add",
    variables: { superCount: n },
    label: "Add Honey Super (+ brood change)"
  } : { playbookId: "routine-inspection", variables: {}, label: "Routine Inspection" };
}
function sg(i) {
  return i.deepBroodDelta !== 0 || i.honeySuperDelta !== 0;
}
const rg = {
  Bottom: "Bottom board",
  Deep: "Deep brood",
  Super: "Honey super",
  Cover: "Inner cover",
  Lid: "Telescoping lid"
};
function og(i, t, e, n, s) {
  const r = [
    { label: "Bottom", count: 1, cls: "stack-bottom" },
    { label: "Deep", count: e.deepBroodBoxes, cls: "stack-deep" },
    { label: "Super", count: e.honeySupers, cls: "stack-super" },
    { label: "Cover", count: 1, cls: "stack-cover" },
    { label: "Lid", count: 1, cls: "stack-lid" }
  ], o = n ? `
		<div class="stack-2d-col stack-2d-ghost">
			<span class="stack-2d-label">Current</span>
			${yc([
    { label: "Bottom", count: 1, cls: "stack-bottom" },
    { label: "Deep", count: t.deepBroodBoxes, cls: "stack-deep" },
    { label: "Super", count: t.honeySupers, cls: "stack-super" },
    { label: "Cover", count: 1, cls: "stack-cover" },
    { label: "Lid", count: 1, cls: "stack-lid" }
  ], !1)}
		</div>` : "";
  i.innerHTML = `
		<div class="stack-2d">
			${o}
			<div class="stack-2d-col stack-2d-planned">
				<span class="stack-2d-label">Planned</span>
				${yc(r, !0)}
			</div>
		</div>`, s && i.querySelectorAll(".stack-block[data-hive-label]").forEach((a) => {
    a.addEventListener("click", () => {
      const l = a.dataset.hiveLabel ?? "", c = a.dataset.boxIndex != null ? Number(a.dataset.boxIndex) : null;
      s({
        label: rg[l] ?? l,
        boxIndex: c
      }), i.querySelectorAll(".stack-block--selected").forEach((h) => {
        h.classList.remove("stack-block--selected");
      }), a.classList.add("stack-block--selected");
    });
  });
}
function yc(i, t) {
  return i.flatMap((e) => e.count <= 0 ? [] : Array.from({ length: e.count }, (n, s) => {
    const r = t ? ` role="button" tabindex="0" data-hive-label="${e.label}" data-box-index="${e.count > 1 ? s : ""}"` : "";
    return `<div class="stack-block ${e.cls}"${r} title="${e.label}"></div>`;
  })).join("");
}
const ag = [
  { value: "", label: "None", color: "transparent" },
  { value: "blue", label: "Blue", color: "#4169E1" },
  { value: "white", label: "White", color: "#f0ece4" },
  { value: "yellow", label: "Yellow", color: "#FFD700" },
  { value: "red", label: "Red", color: "#DC143C" },
  { value: "green", label: "Green", color: "#228B22" }
];
function Ec(i, { items: t, value: e = "", onChange: n, ariaLabel: s = "Choose option", emptyLabel: r = "No options" }) {
  let o = e;
  function a() {
    if (i.className = "chip-scroll", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", s), !t.length) {
      i.innerHTML = `<span class="chip-empty">${r}</span>`;
      return;
    }
    i.innerHTML = t.map(
      (l) => {
        var c;
        return `
			<button type="button" class="chip${l.value === o ? " chip-active" : ""}"
				role="option" aria-selected="${l.value === o}"
				data-value="${l.value}">
				${((c = l.label) == null ? void 0 : c.trim()) || l.value || "—"}
			</button>`;
      }
    ).join(""), i.querySelectorAll(".chip").forEach((l) => {
      l.addEventListener("click", () => {
        o = l.dataset.value ?? "", a(), n == null || n(o);
      });
    });
  }
  return a(), {
    getValue: () => o,
    setValue: (l) => {
      o = l, a();
    },
    setItems: (l) => {
      var c;
      t = l, t.length ? t.some((h) => h.value === o) || (o = ((c = t[0]) == null ? void 0 : c.value) ?? "") : o = "", a();
    }
  };
}
function cg(i, { colors: t = ag, value: e = "", onChange: n }) {
  let s = e;
  function r() {
    i.className = "swatch-row", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", "Queen mark color"), i.innerHTML = t.map(
      (o) => `
			<button type="button" class="swatch${o.value === s ? " swatch-active" : ""}${o.value ? "" : " swatch-none"}"
				role="option" aria-selected="${o.value === s}" aria-label="${o.label}"
				data-value="${o.value}" title="${o.label}">
				<span class="swatch-dot" style="--swatch:${o.color}"></span>
			</button>`
    ).join(""), i.querySelectorAll(".swatch").forEach((o) => {
      o.addEventListener("click", () => {
        s = o.dataset.value ?? "", r(), n == null || n(s);
      });
    });
  }
  return r(), {
    getValue: () => s,
    setValue: (o) => {
      s = o, r();
    }
  };
}
function lg(i, { label: t, checked: e = !1, onChange: n }) {
  let s = e;
  function r() {
    var o;
    i.className = "toggle-pill", i.innerHTML = `
			<button type="button" class="toggle-pill-btn${s ? " toggle-pill-on" : ""}"
				role="switch" aria-checked="${s}">
				<span class="toggle-pill-knob"></span>
				<span class="toggle-pill-label">${t}</span>
			</button>`, (o = i.querySelector(".toggle-pill-btn")) == null || o.addEventListener("click", () => {
      s = !s, r(), n == null || n(s);
    });
  }
  return r(), {
    getChecked: () => s,
    setChecked: (o) => {
      s = o, r();
    }
  };
}
function bc() {
  "vibrate" in navigator && navigator.vibrate(10);
}
function Ls(i) {
  return { ...i };
}
function dg(i, t) {
  var yt, ct, Et;
  let e = [...t.sites], n = t.initialSiteId ?? ((yt = e[0]) == null ? void 0 : yt.id) ?? "", s = t.initialHiveIndex ?? 0, r = !0, o = null, a = hg();
  const l = () => {
    var at;
    return Ls(((at = e.find((Q) => Q.id === n)) == null ? void 0 : at.hives[s]) ?? {
      deepBroodBoxes: 1,
      honeySupers: 0,
      framesPerBox: 10
    });
  };
  let c = Ls(l()), h = null, p = [], f = null;
  const m = t.hideContextPickers ?? !1;
  i.innerHTML = `
		<div class="hive-planner">
			${m ? "" : `
			<div class="card hive-controls-top">
				<div class="field">
					<span>Site</span>
					<div id="hp-site"></div>
				</div>
				<div class="field">
					<span>Hive</span>
					<div id="hp-hive"></div>
				</div>
				<div class="field">
					<div id="hp-ghost"></div>
				</div>
			</div>`}
			<div class="hive-viewport" id="hp-viewport"></div>
			<div class="card hive-controls-stack">
				<div class="stack-card-header">
					<h2>Stack</h2>
					${m ? '<div id="hp-ghost"></div>' : ""}
				</div>
				<div class="stack-btns">
					<div class="stack-btn-group">
						<span>Deep brood boxes</span>
						<div>
							<button type="button" class="btn-counter" data-action="deep-" aria-label="Remove deep box">−</button>
							<span id="hp-deep-count">0</span>
							<button type="button" class="btn-counter" data-action="deep+" aria-label="Add deep box">+</button>
						</div>
					</div>
					<div class="stack-btn-group">
						<span>Honey supers</span>
						<div>
							<button type="button" class="btn-counter" data-action="super-" aria-label="Remove super">−</button>
							<span id="hp-super-count">0</span>
							<button type="button" class="btn-counter" data-action="super+" aria-label="Add super">+</button>
						</div>
					</div>
				</div>
				<p id="hp-task-label" class="hive-task-label"></p>
				<div class="queen-fields">
					<label class="field">
						<span>Queen year</span>
						<input type="number" id="hp-queen-year" min="2000" max="2099" placeholder="e.g. 2024">
					</label>
					<div class="field">
						<span>Mark color</span>
						<div id="hp-queen-mark"></div>
					</div>
					<label class="field">
						<span>Queen notes</span>
						<input type="text" id="hp-queen-notes" placeholder="Source, lineage…">
					</label>
				</div>
			</div>
			<div class="card" id="hp-gear-card" hidden>
				<h2>Gear preview</h2>
				<ul id="hp-gear-list" class="gear-list"></ul>
			</div>
			<button type="button" id="hp-add-plan" class="btn btn-primary">Add to day plan</button>
			<button type="button" id="hp-save-hive" class="btn btn-secondary">Save hive state</button>
		</div>`;
  const d = i.querySelector("#hp-viewport"), _ = i.querySelector("#hp-site"), g = i.querySelector("#hp-hive"), u = i.querySelector("#hp-ghost"), b = i.querySelector("#hp-deep-count"), E = i.querySelector("#hp-super-count"), y = i.querySelector("#hp-task-label"), R = i.querySelector("#hp-gear-card"), w = i.querySelector("#hp-gear-list"), A = i.querySelector("#hp-queen-year"), P = i.querySelector("#hp-queen-mark"), S = i.querySelector("#hp-queen-notes"), x = _ ? Ec(_, {
    items: e.map((at) => ({ value: at.id, label: at.name })),
    value: n,
    ariaLabel: "Choose site",
    onChange: (at) => {
      n = at, s = 0, F(), O();
    }
  }) : null, C = g ? Ec(g, {
    items: [],
    ariaLabel: "Choose hive",
    emptyLabel: "No hives at this site",
    onChange: (at) => {
      s = Number(at), O();
    }
  }) : null;
  lg(u, {
    label: "Show before/after",
    checked: r,
    onChange: (at) => {
      r = at, o == null || o.setShowGhost(r), Tt();
    }
  });
  const z = cg(P, {
    value: c.queenMark ?? "",
    onChange: () => dt()
  });
  function F() {
    const at = e.find((st) => st.id === n), Q = (at == null ? void 0 : at.hives) ?? [];
    s >= Q.length && (s = 0), C == null || C.setItems(
      Q.map((st, Wt) => ({ value: String(Wt), label: `Hive ${Wt + 1}` }))
    ), C == null || C.setValue(String(s));
  }
  function B() {
    x == null || x.setItems(e.map((at) => ({ value: at.id, label: at.name }))), x == null || x.setValue(n), F();
  }
  function W() {
    o == null || o.clearFocus(), d.querySelectorAll(".stack-block--selected").forEach((at) => {
      at.classList.remove("stack-block--selected");
    });
  }
  function k(at) {
    if (!at) {
      W();
      return;
    }
    bc();
  }
  async function Y() {
    try {
      const Q = (await t.fetchJson(
        `/api/inspections?siteId=${n}&hiveIndex=${s}&limit=1`
      ))[0];
      if (!Q)
        f = null;
      else {
        const st = Q.observations ?? {};
        f = {
          queenSeen: Q.queenSeen,
          broodPattern: Q.broodPattern,
          temperament: Q.temperament,
          inspectedAt: Q.inspectedAt,
          notes: Q.notes,
          queenCells: typeof st.queenCells == "string" ? st.queenCells : null,
          population: typeof st.population == "string" ? st.population : null,
          honeyStores: typeof st.honeyStores == "string" ? st.honeyStores : null,
          mites: typeof st.mites == "string" ? st.mites : null,
          varroaDropCount: typeof st.varroaDropCount == "number" ? st.varroaDropCount : null,
          foulbrood: typeof st.foulbrood == "string" ? st.foulbrood : null,
          requeenNeeded: !!st.requeenNeeded,
          treatmentNeeded: !!st.treatmentNeeded,
          robbing: typeof st.robbing == "string" ? st.robbing : null
        };
      }
    } catch {
      f = null;
    }
    o == null || o.setHealthContext(n, s, f);
  }
  function O() {
    W(), c = Ls(l()), Jt();
  }
  function tt() {
    b.textContent = String(c.deepBroodBoxes), E.textContent = String(c.honeySupers), A.value = c.queenYear != null ? String(c.queenYear) : "", z.setValue(c.queenMark ?? ""), S.value = c.queenNotes ?? "";
  }
  function dt() {
    const at = A.value.trim();
    c.queenYear = at ? Number(at) : null, c.queenMark = z.getValue() || null, c.queenNotes = S.value.trim() || null;
  }
  A.addEventListener("change", () => {
    dt();
  }), S.addEventListener("change", dt);
  function Tt() {
    var Q;
    const at = l();
    if (a) {
      o == null || o.dispose(), o = null, (Q = d.querySelector(".hive-fallback-wrap")) == null || Q.remove();
      const st = document.createElement("div");
      st.className = "hive-fallback-wrap", d.appendChild(st), og(st, at, c, r, k);
    } else {
      const st = d.querySelector(".hive-fallback-wrap");
      st == null || st.remove(), o || (o = new eg(d, k)), o.setHealthContext(n, s, f), o.setShowGhost(r), o.setStacks(at, c);
    }
  }
  async function Ot() {
    const at = ng(l(), c);
    if (h = ig(at, l()), !h) {
      y.textContent = "", R.hidden = !0;
      return;
    }
    y.textContent = sg(at) ? `Suggested: ${h.label}` : "No structural changes — routine inspection";
    try {
      p = (await t.fetchJson("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId: n,
          playbookId: h.playbookId,
          variables: h.variables
        })
      })).gear, R.hidden = !1, w.innerHTML = p.map(
        (st) => `
				<li class="gear-item">
					<div>
						<div>${st.name}</div>
						<div class="gear-cat">${st.category}</div>
					</div>
					<span class="gear-qty">${st.quantity}${st.unit ? ` ${st.unit}` : ""}</span>
				</li>`
      ).join("");
    } catch {
      R.hidden = !0;
    }
  }
  function Jt() {
    tt(), Y(), Tt(), Ot();
  }
  function q(at, Q) {
    const st = c[at] + Q;
    at === "deepBroodBoxes" && st < 0 || at === "honeySupers" && st < 0 || st > 10 || (W(), c[at] = st, bc(), o == null || o.markInteracting(!0), setTimeout(() => o == null ? void 0 : o.markInteracting(!1), 300), Jt());
  }
  i.querySelectorAll(".btn-counter").forEach((at) => {
    at.addEventListener("click", () => {
      const Q = at.dataset.action;
      Q === "deep+" && q("deepBroodBoxes", 1), Q === "deep-" && q("deepBroodBoxes", -1), Q === "super+" && q("honeySupers", 1), Q === "super-" && q("honeySupers", -1);
    });
  }), (ct = i.querySelector("#hp-add-plan")) == null || ct.addEventListener("click", async () => {
    h && (await t.onAddToPlan({
      siteId: n,
      playbookId: h.playbookId,
      variables: h.variables
    }), await ot());
  }), (Et = i.querySelector("#hp-save-hive")) == null || Et.addEventListener("click", () => {
    ot();
  });
  async function ot() {
    dt();
    const at = await t.fetchJson(`/api/sites/${n}/hives/${s}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c)
    });
    e = e.map((Q) => Q.id === n ? at : Q), t.onSitesUpdated(e), c = Ls(l()), Jt();
  }
  return B(), Jt(), {
    unmount() {
      o == null || o.dispose(), o = null, i.innerHTML = "";
    },
    openHive(at, Q) {
      n = at, s = Q, B(), O();
    }
  };
}
function hg() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return !0;
  try {
    const i = document.createElement("canvas");
    return !i.getContext("webgl") && !i.getContext("webgl2");
  } catch {
    return !0;
  }
}
export {
  dg as mountHivePlanner
};
