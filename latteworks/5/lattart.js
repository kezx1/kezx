// فن اللاتيه: كل صبّة حليب تزيح اللي قبلها، وكل سحبة تجرّ السطح معها
class LatteArt {
  constructor(cv, { crema = ['#a8601f', '#7c3d12'], milk = '#fbeedb', edge = '#d39a5a', bare = false, ew = .022 } = {}) {
    Object.assign(this, { cv, crema, milk, edge, bare, ew, blobs: [] }); this.c = cv.getContext('2d');
  }
  clear() { this.blobs = []; }
  // x,y,r بالنسبة لنصف قطر الكوب (المركز 0,0)
  drop(x, y, r, milk = true, grow = false) {
    for (const b of this.blobs) for (const p of b.p) { const dx = p[0] - x, dy = p[1] - y, d = dx * dx + dy * dy || 1e-9, k = Math.sqrt(1 + r * r / d); p[0] = x + dx * k; p[1] = y + dy * k; }
    if (grow) return this.refine();
    const n = Math.max(40, Math.min(150, r * 420 | 0)), p = [];
    for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
    this.blobs.push({ p, milk });
    if (this.blobs.length > 90) this.blobs.shift();
  }
  // هل النقطة داخل آخر صبّة؟ إذا نعم تكبر نفسها بدل ما نفتح وحدة جديدة
  inside(x, y) {
    const b = this.blobs[this.blobs.length - 1]; if (!b) return false; let r = false;
    for (let i = 0, j = b.p.length - 1; i < b.p.length; j = i++) { const [a, c] = b.p[i], [d, e] = b.p[j]; if (c > y !== e > y && x < (d - a) * (y - c) / (e - c) + a) r = !r; }
    return r;
  }
  drag(x0, y0, x1, y1, w = .07, pull = 1) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 1e-4) return;
    const s = Math.ceil(L / .03);
    for (let i = 0; i < s; i++) {
      const cx = x0 + dx * (i + .5) / s, cy = y0 + dy * (i + .5) / s, mx = dx / s * pull, my = dy / s * pull;
      for (const b of this.blobs) for (const p of b.p) { const a = p[0] - cx, e = p[1] - cy, f = Math.exp(-(a * a + e * e) / (w * w)); p[0] += mx * f; p[1] += my * f; }
    }
    this.refine();
  }
  refine() {
    for (const b of this.blobs) {
      const p = b.p, o = []; if (p.length > 900) continue;
      for (let i = 0; i < p.length; i++) { const a = p[i], e = p[(i + 1) % p.length]; o.push(a); const d = Math.hypot(a[0] - e[0], a[1] - e[1]); if (d > .045) { const z = p[(i + p.length - 1) % p.length], q = p[(i + 2) % p.length]; o.push([(9 * (a[0] + e[0]) - z[0] - q[0]) / 16, (9 * (a[1] + e[1]) - z[1] - q[1]) / 16]); } }
      b.p = o;
    }
  }
  draw() {
    const { c, cv } = this, S = cv.width, R = S / 2; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S, S);
    c.save(); c.beginPath(); c.arc(R, R, R * .995, 0, 7); c.clip();
    const g = c.createRadialGradient(R * .9, R * .85, R * .1, R, R, R); g.addColorStop(0, this.crema[0]); g.addColorStop(.75, this.crema[0]); g.addColorStop(1, this.crema[1]);
    c.fillStyle = g; c.fillRect(0, 0, S, S); c.lineJoin = 'round';
    for (const b of this.blobs) {
      c.beginPath(); const p = b.p, n = p.length; let q = p[n - 1], m = [(q[0] + p[0][0]) / 2, (q[1] + p[0][1]) / 2]; c.moveTo(R + m[0] * R, R + m[1] * R);
      for (let i = 0; i < n; i++) { const a = p[i], e = p[(i + 1) % n]; c.quadraticCurveTo(R + a[0] * R, R + a[1] * R, R + (a[0] + e[0]) / 2 * R, R + (a[1] + e[1]) / 2 * R); }
      c.closePath(); if (b.milk) { c.strokeStyle = this.edge; c.lineWidth = R * this.ew; c.stroke(); c.fillStyle = this.milk; } else c.fillStyle = g; c.fill();
    }
    if (!this.bare) {
      if (!this.grain) { const t = this.grain = document.createElement('canvas'); t.width = t.height = 256; const k = t.getContext('2d'); for (let i = 0; i < 900; i++) { k.fillStyle = Math.random() < .6 ? '#4a1f071f' : '#ffe1b82e'; k.beginPath(); k.arc(Math.random() * 256, Math.random() * 256, Math.random() ** 4 * 1.5 + .3, 0, 7); k.fill(); } }
      c.fillStyle = c.createPattern(this.grain, 'repeat'); c.fillRect(0, 0, S, S);
    }
    const v = c.createRadialGradient(R, R, R * .72, R, R, R); v.addColorStop(0, '#3a160000'); v.addColorStop(1, '#3a1600a0'); c.fillStyle = v; c.fillRect(0, 0, S, S);
    c.restore();
  }
  // وصفات الرسم: خطوات صغيرة تشتغل وحدة وحدة
  static recipe(k) {
    const s = [], pour = (x, y, r, n) => { for (let i = 0; i < n; i++) s.push(a => a.drop(x, y, r)); }, cut = (x0, y0, x1, y1, w, p = 1, n = 16) => { for (let i = 0; i < n; i++) s.push(a => a.drag(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, x0 + (x1 - x0) * (i + 1) / n, y0 + (y1 - y0) * (i + 1) / n, w, p)); };
    if (k === 'heart') { for (let i = 0; i < 8; i++) { s.push(a => a.drop(0, -.06, .19)); s.push(a => a.drop(0, -.06, .085, false)); } s.push(a => a.drop(0, -.06, .22)); cut(0, -.95, 0, .84, .1, .9, 26); }
    if (k === 'tulip') { [[.42, .3], [.28, .27], [.12, .25], [-.06, .22], [-.24, .19], [-.42, .14]].forEach(([y, r]) => { s.push(a => a.drop(0, y, r * .75)); s.push(a => a.drop(0, y, r * .75)); s.push(a => a.drag(0, y - .12, 0, y + .16, r * 1.1, .55)); s.push(a => a.drop(0, y - .14, .1, false)); }); cut(0, -.82, 0, .86, .055, .95, 26); }
    if (k === 'rosetta') { for (let i = 0; i < 17; i++) { const y = .5 - i * .063, w = .5 * Math.sin((i + 2.5) / 19 * 2.9) + .05; s.push(a => { a.drop(0, y, .07 + w * .1); a.drag(0, y, -w, y - .1, .075, .95); a.drag(0, y, w, y - .1, .075, .95); }); s.push(a => a.drop(0, y - .05, .052, false)); } s.push(a => a.drop(0, -.6, .13)); cut(0, -.9, 0, .84, .05, .95, 28); }
    return s;
  }
  make(k) { this.clear(); LatteArt.recipe(k).forEach(f => f(this)); this.draw(); return this; }
}
