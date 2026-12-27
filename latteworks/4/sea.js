// بحر في كوب: البحر سطح القهوة، نصف قطره R، والكاميرا ترتفع مع النزول بالصفحة
(async () => {
  const T = window.THREE, { dock2, NAME, still } = SEA; let gl;
  const $ = id => document.getElementById(id), cv = $('gl'), view = $('view'), film = $('film');
  try { gl = new T.WebGLRenderer({ canvas: cv, antialias: true }); } catch { document.body.classList.add('nogl'); return; }
  const R = 10, C = h => new T.Color(h).convertSRGBToLinear(), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (x, a, b) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, lerp = (a, b, t) => a + (b - a) * t;
  gl.outputEncoding = T.sRGBEncoding; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.shadowMap.autoUpdate = false;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(46, 1, .1, 400); S.fog = new T.Fog('#efdcc4', 6, 18);
  const HOR = new T.Color('#f1dcc3'), OLV = new T.Color('#2e3a30');
  const sunD = new T.Vector3(-.55, .62, -.56).normalize();
  const sun = new T.DirectionalLight('#fff4e6', 1.02), amb = new T.HemisphereLight('#fdf3e4', '#9a7f66', .55); sun.position.set(-34, 46, 22); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0015; Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 130 }); S.add(sun, amb);
  const M = (c, o = {}) => new T.MeshStandardMaterial({ color: C(c), roughness: .8, ...o }), mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };

  // ——— السماء
  const sky = new T.Mesh(new T.SphereGeometry(190, 32, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { k: { value: 0 }, h: { value: HOR }, o: { value: OLV }, s: { value: sunD } }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform float k;uniform vec3 h,o,s;void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(h,vec3(.86,.84,.72),smoothstep(0.,.22,y));c=mix(c,vec3(.62,.68,.58),smoothstep(.18,.85,y));vec3 q=normalize(vec3(.2,.15,-1.));float a=dot(n,q);c=mix(c,vec3(1.,.95,.85),smoothstep(.9925,.994,a));c+=vec3(.16,.09,.02)*smoothstep(.86,1.,a);gl_FragColor=vec4(mix(c,o,k),1.);}` })); sky.renderOrder = -1; S.add(sky);

  // ——— سطح القهوة: رسمة روزيتا، وفوقها أثر السفينة
  const Q = innerWidth < 700 ? 1024 : 1400, base = document.createElement('canvas'), wake = document.createElement('canvas'), live = document.createElement('canvas'); [base, wake, live].forEach(c => c.width = c.height = Q);
  new LatteArt(base, { crema: ['#a45c1f', '#6d3410'], milk: '#f9e6cb', edge: '#a9642c', ew: .034 }).make('rosetta');
  const bk = wake.getContext('2d'), lk = live.getContext('2d'), U = Q / (2 * R), tex = new T.CanvasTexture(live); tex.anisotropy = 4; tex.generateMipmaps = true; bk.drawImage(base, 0, 0);
  const WAVE = `uniform float t,amp;float W(vec2 p){float e=1.-smoothstep(7.5,10.,length(p));return amp*(.25+.75*e)*(.115*sin(1.25*p.x+.7*p.y+t*1.1)+.085*sin(-1.05*p.x+1.8*p.y+t*1.35)+.04*sin(3.1*p.x-2.3*p.y+t*2.)+.022*sin(5.3*p.y+2.*p.x-t*2.4));}`;
  const seaU = { t: { value: 0 }, amp: { value: 1 }, k: { value: 0 }, m: { value: tex }, fc: { value: HOR.clone() }, fn: { value: 6 }, ff: { value: 18 }, s: { value: sunD } };
  const pol = new T.RingGeometry(.001, R, 144, 90); pol.rotateX(-Math.PI / 2);
  const sea = new T.Mesh(pol, new T.ShaderMaterial({ uniforms: seaU, side: T.DoubleSide, vertexShader: WAVE + 'varying vec3 w;void main(){w=position;w.y=W(position.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: WAVE + `varying vec3 w;uniform float k,fn,ff;uniform vec3 fc,s;uniform sampler2D m;void main(){vec2 p=w.xz;float e=.03,h=W(p);vec3 n=normalize(vec3(h-W(p+vec2(e,0.)),e,h-W(p+vec2(0.,e))));
    float r=(sin(p.x*9.+sin(p.y*7.+t)*1.6+t*1.4)+sin(p.y*11.-p.x*4.-t*1.7))*.5;n=normalize(n+vec3(r*.035,0.,r*.03)*(1.-k*.8));
    vec2 u=vec2(p.x,-p.y)/20.+.5;vec3 c=texture2D(m,u+n.xz*.006).rgb;vec3 v=cameraPosition-w;float d=length(v);v/=d;
    float cr=smoothstep(.13,.21,h+r*.02)*(1.-k);c=mix(c,vec3(1.,.95,.87),cr*.75);
    c*=.74+.34*max(dot(n,normalize(s+vec3(0.,.5,0.))),0.);float f=pow(1.-max(dot(n,v),0.),4.);c=mix(c,mix(fc,vec3(.98,.9,.78),.5),f*.55*(1.-k*.7));
    c+=vec3(1.,.86,.66)*pow(max(dot(n,normalize(s+v)),0.),90.)*.75*(1.-k*.45);
    float g=max(smoothstep(fn,ff,d),smoothstep(7.4,9.7,length(p))*(1.-smoothstep(0.,.35,k)));gl_FragColor=vec4(mix(c,fc,g),1.);}` })); sea.frustumCulled = false; S.add(sea);
  const wv = (x, z, t, a) => { const e = 1 - ss(Math.hypot(x, z), 7.5, 10); return a * (.25 + .75 * e) * (.115 * Math.sin(1.25 * x + .7 * z + t * 1.1) + .085 * Math.sin(-1.05 * x + 1.8 * z + t * 1.35) + .04 * Math.sin(3.1 * x - 2.3 * z + t * 2)); };

  // ——— الكوب من برا
  const cup = new T.Group(), H = 21, Y = 1.35 - H, R0 = 7.3, R1 = 10.45, logo = new Image(); logo.src = 'img/logo.png'; await logo.decode().catch(() => {});
  { const pr = document.createElement('canvas'); pr.width = 2400; pr.height = 960; const c = pr.getContext('2d'), ink = document.createElement('canvas'); ink.width = 564; ink.height = 216; const k = ink.getContext('2d'); k.drawImage(logo, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#39453a'; k.fillRect(0, 0, 564, 216);
    c.fillStyle = '#dcdbc6'; c.fillRect(0, 0, 2400, 960); c.fillStyle = '#fbfaf4'; c.fillRect(0, 885, 2400, 75); c.strokeStyle = '#39453a'; c.lineWidth = 4.6; c.lineCap = c.lineJoin = 'round'; c.save(); c.translate(0, 475); c.stroke(new Path2D(Coast.land)); c.stroke(new Path2D(Coast.birds)); c.translate(1130, 338); c.scale(1.15, 1.15); c.stroke(new Path2D(Coast.dhow)); c.restore(); c.drawImage(ink, 950, 175, 540, 206);
    const pt = new T.CanvasTexture(pr); pt.encoding = T.sRGBEncoding; pt.anisotropy = 8; const wall = n => [0, 1, 2, 3, 4, 5, 6].map(i => new T.Vector2(R0 + (R1 - R0) * i / 6 - n, H * i / 6));
    const o = mesh(new T.LatheGeometry(wall(0), 128), new T.MeshStandardMaterial({ map: pt, roughness: .82 }), cup, 0, Y); o.castShadow = true; o.rotation.y = Math.PI;
    mesh(new T.CircleGeometry(R1, 64), M('#fff', { side: T.DoubleSide, colorWrite: false, depthWrite: false }), cup, 0, .9).rotation.x = Math.PI / 2; cup.children[1].castShadow = true;
    const rim = mesh(new T.TorusGeometry(R1, .34, 20, 160), M('#fffaf0', { roughness: .5 }), cup, 0, 1.35); rim.rotation.x = Math.PI / 2; rim.castShadow = true;
    mesh(new T.CylinderGeometry(R1 - .1, 9.95, 1.7, 128, 1, true), M('#f7f1e4', { side: T.BackSide }), cup, 0, .55); S.add(cup); }
  const floor = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ opacity: .42, color: '#0c120e', fog: false })); floor.rotation.x = -Math.PI / 2; floor.position.y = Y; floor.receiveShadow = true; S.add(floor); cup.add(floor);

  // ——— السفينة
  const boat = new T.Group(), tilt = new T.Group(); boat.add(tilt); S.add(boat);
  const grid = (nu, nv, f) => { const g = new T.BufferGeometry(), p = [], uv = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { p.push(...f(i / nu, j / nv)); uv.push(i / nu, j / nv); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  const wid = u => .3 * Math.pow(Math.max(0, Math.sin(Math.PI * clamp(u))), .7), sh = u => .2 + .5 * Math.pow(Math.abs(u - .42), 2.1) * (u > .42 ? 1.9 : 1.2), zz = u => .85 - u * 1.75;
  mesh(grid(26, 14, (u, v) => { const a = v * 2 - 1, b = 1 - Math.pow(Math.abs(a), 2.4); return [a * wid(u), sh(u) - b * (sh(u) + .13), zz(u)]; }), M('#5b2a12', { side: T.DoubleSide, roughness: .55 }), tilt);
  mesh(grid(26, 2, (u, v) => [(v * 2 - 1) * wid(u) * .96, sh(u) - .07, zz(u) * .97]), M('#8f5f36', { side: T.DoubleSide }), tilt);
  for (const s of [-1, 1]) mesh(new T.TubeGeometry(new T.CatmullRomCurve3([0, .15, .3, .45, .6, .75, .9, 1].map(u => new T.Vector3(s * wid(u), sh(u), zz(u)))), 40, .022, 6), M('#fbf1e0'), tilt);
  mesh(new T.CylinderGeometry(.018, .028, 1.45, 8), M('#6f3c1a'), tilt, 0, .82, -.05).rotation.x = -.07;
  { const rig = new T.Group(); rig.rotation.y = .85; tilt.add(rig); const a = new T.Vector3(0, .42, -.82), b = new T.Vector3(0, 2.02, .42), yd = mesh(new T.CylinderGeometry(.014, .02, a.distanceTo(b), 8), M('#6f3c1a'), rig); yd.position.copy(a).lerp(b, .5); yd.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    const sc = document.createElement('canvas'); sc.width = sc.height = 512; const c = sc.getContext('2d'); c.fillStyle = '#fbf3e3'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#d9c9ac'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.stroke(); } c.fillStyle = '#6f1d23'; c.fillRect(0, 455, 512, 26);
    const st = new T.CanvasTexture(sc); st.encoding = T.sRGBEncoding; const cl = new T.Vector3(0, .36, .72);
    const sail = mesh(grid(20, 20, (u, v) => { const p = a.clone().lerp(b, u), q = a.clone().lerp(cl, u); p.lerp(q, 1 - v); return [.36 * Math.sin(Math.PI * clamp(u)) * Math.sin(Math.PI * clamp(v * .9 + .05)), p.y, p.z]; }), new T.MeshStandardMaterial({ map: st, side: T.DoubleSide, roughness: .9, emissive: C('#7a5a3a'), emissiveIntensity: .4 }), rig); sail.name = 'sail'; }
  mesh(new T.PlaneGeometry(.2, .1), M('#6f1d23', { side: T.DoubleSide }), tilt, .1, 1.62, -.1);

  // ——— الجزر: كل قسم شكله من صنفه
  const isl = {}, ring = { cake: -24, hot: 26, brunch: -72, cold: 74, party: -122, fresh: 124 };
  const palm = (g, x, z, h, y = .1) => { const tr = new T.CatmullRomCurve3([new T.Vector3(x, y, z), new T.Vector3(x + .05, y + h * .5, z), new T.Vector3(x + .2, y + h, z)]); mesh(new T.TubeGeometry(tr, 10, .035, 6), M('#8a5a30'), g); for (let i = 0; i < 8; i++) { const a = i * .785, f = mesh(grid(8, 2, (u, v) => [u * .55, .16 * Math.sin(u * 2.4) - u * u * .34, (v - .5) * .15 * Math.sin(Math.PI * clamp(u * .9 + .1))]), M(i % 2 ? '#5f7a45' : '#4b663a', { side: T.DoubleSide }), g, x + .2, y + h, z); f.rotation.y = a; } };
  const sand = (g, r, c = '#e9d3ae') => { const s = mesh(new T.SphereGeometry(r, 36, 14), M(c), g, 0, -.08); s.scale.y = .2; const f = mesh(new T.RingGeometry(r * .94, r * 1.16, 48), new T.MeshBasicMaterial({ color: '#fff4e2', transparent: true, opacity: .8 }), g, 0, .07); f.rotation.x = -Math.PI / 2; };
  const small = (g, r1, r0, h, x, y, z, c = '#dcdbc6', liquid = '#8a4a1c') => { mesh(new T.CylinderGeometry(r1, r0, h, 40), M(c), g, x, y + h / 2, z); mesh(new T.TorusGeometry(r1, .035, 10, 40), M('#fffaf0'), g, x, y + h, z).rotation.x = Math.PI / 2; mesh(new T.CircleGeometry(r1 * .93, 32), M(liquid, { roughness: .4 }), g, x, y + h + .008, z).rotation.x = -Math.PI / 2; };
  const BUILD = {
    hot: g => { sand(g, 1.15); small(g, .56, .4, 1.25, -.1, .08, 0); const c = document.createElement('canvas'); c.width = c.height = 256; new LatteArt(c).make('heart'); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; mesh(new T.CircleGeometry(.52, 32), new T.MeshStandardMaterial({ map: t }), g, -.1, 1.345, 0).rotation.x = -Math.PI / 2; palm(g, .62, .25, .95); palm(g, .5, -.45, .7); },
    cold: g => { const ice = M('#e6efe9', { transparent: true, opacity: .82, roughness: .12 }); [[0, .3, 0, .95, .3, .2], [.75, .16, .3, .62, .9, .3], [-.7, .15, .28, .66, .5, -.3], [.1, .92, -.05, .6, .7, .35], [.3, .1, -.7, .55, .2, .2]].forEach(([x, y, z, s, a, b]) => mesh(new T.BoxGeometry(s, s, s), ice, g, x, y, z).rotation.set(b, a, b * .6)); small(g, .3, .22, .7, -.25, .7, .42, '#fbf3e3', '#5b2a12'); },
    fresh: g => { sand(g, 1.2); const h = mesh(new T.SphereGeometry(.85, 32, 20, 0, 7, 0, 1.6), M('#93a95c'), g, -.1, 0, 0); h.scale.set(1, .8, 1); mesh(new T.SphereGeometry(.5, 28, 14, 0, 7, 0, 1.2), M('#f2b3b3'), g, -.1, .3, 0); const s = mesh(new T.SphereGeometry(.17, 20, 16), M('#c7303a', { roughness: .4 }), g, -.1, .92, 0); s.scale.y = 1.25; palm(g, .72, .3, .9); palm(g, -.85, .3, .8); },
    cake: g => { sand(g, 1.25, '#f7ecd9'); const w = new T.Group(); g.add(w); w.rotation.y = -2.5; w.position.set(.1, .06, .55); [['#5a2a14', .3], ['#fbeedb', .12], ['#7c3d1a', .28], ['#e0a767', .1], ['#5a2a14', .28], ['#fdf3e2', .16]].reduce((y, [c, h]) => { mesh(new T.CylinderGeometry(1.5, 1.5, h, 24, 1, false, 0, .85), M(c), w, 0, y + h / 2, 0); const s = new T.Shape(); for (const a of [0, .85]) { const p = mesh(new T.PlaneGeometry(1.5, h), M(c, { side: T.DoubleSide }), w, Math.sin(a) * .75, y + h / 2, Math.cos(a) * .75); p.rotation.y = a - Math.PI / 2; } return y + h; }, 0); const y = 1.24; mesh(new T.SphereGeometry(.14, 20, 14), M('#7a1a21', { roughness: .3 }), w, .45, y + .16, 1.05); for (let i = 0; i < 5; i++) { const a = .1 + i * .16; const d = mesh(new T.CapsuleGeometry(.055, .22 + (i % 3) * .17, 4, 10), M('#4a1f0d', { roughness: .25 }), w, Math.sin(a) * 1.51, y - .2 - (i % 3) * .07, Math.cos(a) * 1.51); } },
    brunch: g => { const b = mesh(new T.BoxGeometry(1.75, .34, 1.45, 4, 1, 4), M('#c98d4c'), g, 0, .1); mesh(new T.BoxGeometry(1.6, .05, 1.3), M('#f0cf98'), g, 0, .28); const s = new T.Shape(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.2832, r = .62 + .07 * Math.sin(a * 3) + .05 * Math.sin(a * 5 + 1); i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(r, 0); } const w = mesh(new T.ExtrudeGeometry(s, { depth: .05, bevelSize: .05, bevelThickness: .05, bevelSegments: 4 }), M('#fffaf1', { roughness: .4 }), g, 0, .33); w.rotation.x = -Math.PI / 2; const y = mesh(new T.SphereGeometry(.28, 28, 18), M('#f2a11f', { roughness: .22 }), g, .06, .44, .02); y.scale.y = .72; palm(g, -.66, -.45, .95, .3); },
    party: g => { sand(g, 1.25); const bx = (w, h, d, x, y, z, r) => { const q = new T.Group(); q.position.set(x, y, z); q.rotation.y = r; g.add(q); mesh(new T.BoxGeometry(w, h, d), M('#8a2027', { roughness: .6 }), q, 0, h / 2); mesh(new T.BoxGeometry(w + .05, h * .32, d + .05), M('#a02d35', { roughness: .6 }), q, 0, h * .9); mesh(new T.BoxGeometry(w + .06, h * 1.08, .12), M('#f3dcc0'), q, 0, h * .53); return q; }; bx(1.15, .5, .85, -.1, .08, 0, .3); bx(.75, .4, .6, 0, .66, 0, -.25); bx(.42, .3, .38, 0, 1.15, 0, .5); palm(g, .85, .1, 1, .05); }
  };
  for (const [id] of CATS) { const a = ring[id] * Math.PI / 180, g = new T.Group(); BUILD[id](g); const x = Math.sin(a) * 6.9, z = -Math.cos(a) * 6.9; g.position.set(x, 0, z); g.rotation.y = -a * .4; S.add(g);
    const tag = document.createElement('button'); tag.className = 'tag'; tag.textContent = NAME[id]; tag.tabIndex = -1; tag.onclick = () => go(id); view.append(tag); isl[id] = { g, x, z, tag }; }
  // نوارس
  const gulls = Array.from({ length: 5 }, (_, i) => { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: '#39453a', side: T.DoubleSide }); for (const s of [-1, 1]) { const w = mesh(grid(6, 1, (u, v) => [s * u * .36, .1 * Math.sin(u * 2.6), (v - .5) * .1 * (1 - u * .8)]), m, g); w.name = s; } S.add(g); g.k = i * 1.7; return g; });
  // بخار
  const pc = document.createElement('canvas'); pc.width = pc.height = 128; { const c = pc.getContext('2d'), q = c.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); }
  const pt = new T.CanvasTexture(pc), puffs = Array.from({ length: 12 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: pt, transparent: true, opacity: 0, depthWrite: false, fog: false })); s.k = i / 12; S.add(s); return s; });

  // ——— القيادة
  const B = { x: -.6, z: 7.6, h: .3, v: 1.15, turn: 0 }; let goal = null, near = null, leaves = [], run = 0, p = 0, seen = 1;
  $('to').innerHTML = CATS.map(([id, ar]) => `<button data-to="${id}" aria-pressed="false">${ar}</button>`).join('');
  const press = () => document.querySelectorAll('[data-to]').forEach(b => b.setAttribute('aria-pressed', b.dataset.to === goal)), hint = $('hint');
  function go(id) { goal = id; near = null; press(); hint.textContent = `في الطريق إلى ${NAME[id]}`; }
  $('to').onclick = e => { const b = e.target.closest('[data-to]'); if (b) go(b.dataset.to); };
  let px = null; cv.onpointerdown = e => { px = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (px === null) return; const d = e.clientX - px; px = e.clientX; B.h += d * .0075; if (Math.abs(d) > 2 && goal) { goal = null; press(); hint.textContent = 'انزل بالصفحة وشف وين أنت'; } }; cv.onpointerup = cv.onpointercancel = () => px = null;
  const keys = {}; addEventListener('keydown', e => { if (p < .3 && /^Arrow(Left|Right)$/.test(e.key) && !document.querySelector('dialog[open]')) { keys[e.key] = 1; goal = null; press(); } }); addEventListener('keyup', e => delete keys[e.key]);
  const ad = a => Math.atan2(Math.sin(a), Math.cos(a));
  function leaf(c, l, k) { // ورقة حليب على جنبي السفينة، مثل ورق الروزيتا
    const w = l.w * k, X = Q / 2 + l.x * U, Z = Q / 2 + l.z * U; c.save(); c.translate(X, Z); c.rotate(l.h); c.beginPath(); c.moveTo(-w * U, w * U * 1.05); c.quadraticCurveTo(-w * U * .55, -w * U * .1, 0, 0); c.quadraticCurveTo(w * U * .55, -w * U * .1, w * U, w * U * 1.05); c.lineCap = 'round'; c.strokeStyle = '#8a4a1c'; c.lineWidth = U * .3; c.stroke(); c.strokeStyle = '#fff3e0'; c.lineWidth = U * .2; c.stroke(); c.restore();
  }
  function move(dt) {
    let want = goal || px !== null ? 0 : .42 * Math.sin(t * .4 + 2.2), v = B.v;
    if (goal) { const i = isl[goal], a = Math.atan2(i.x - B.x, -(i.z - B.z)), d = Math.hypot(i.x - B.x, i.z - B.z); want = clamp(ad(a - B.h) * 3, -2.4, 2.4); v = d > 3 ? 2.9 : 1.7; if (Math.abs(ad(a - B.h)) > 1.2) v = 1.1; if (d < 2.05) { const id = goal; goal = null; press(); near = id; hint.textContent = 'انزل بالصفحة وشف وين أنت'; B.h += Math.PI * .9; dock2(id); return; } }
    if (keys.ArrowLeft) want = -1.6; if (keys.ArrowRight) want = 1.6;
    const r = Math.hypot(B.x, B.z), out = Math.sin(B.h) * B.x - Math.cos(B.h) * B.z; if (r > 7.9 && out > 0 && !goal) { const a = Math.atan2(-B.x, B.z); want = clamp(ad(a - B.h) * 3, -1.8, 1.8); }
    for (const id in isl) { if (id === goal) continue; const i = isl[id], dx = B.x - i.x, dz = B.z - i.z, d = Math.hypot(dx, dz); if (d < 2) { const a = Math.atan2(dx, -dz); want += clamp(ad(a - B.h) * 2, -2, 2) * (2.1 - d); if (d < 1.55) { B.x = i.x + dx / d * 1.55; B.z = i.z + dz / d * 1.55; } } }
    B.turn += (want - B.turn) * Math.min(1, dt * 4); B.h += B.turn * dt; B.x += Math.sin(B.h) * v * dt; B.z -= Math.cos(B.h) * v * dt;
    const q = Math.hypot(B.x, B.z); if (q > 9.1) { B.x *= 9.1 / q; B.z *= 9.1 / q; }
    run += v * dt; if (run > .29) { run = 0; leaves.push({ x: B.x - Math.sin(B.h) * .55, z: B.z + Math.cos(B.h) * .55, h: B.h, w: .62 }); if (leaves.length > 14) leaf(bk, leaves.shift(), 1); }
  }

  // ——— الكاميرا: خلف السفينة، ثم من فوق، ثم الكوب كامل
  const A = new T.PerspectiveCamera(), P1 = new T.Vector3(), q1 = new T.Quaternion(), P2 = new T.Vector3(), P3 = new T.Vector3(), q3 = new T.Quaternion(), look = new T.Vector3(), v3 = new T.Vector3(), upv = new T.Vector3(); let shaded = 0, yaw = 0, asp = 1;
  const pose = (P, q, l, up) => { A.position.copy(P); A.up.copy(up); A.lookAt(l); q.copy(A.quaternion); }, UP = new T.Vector3(0, 1, 0), NO = new T.Vector3(0, 0, -1);
  const size = () => { const w = view.clientWidth, h = view.clientHeight; gl.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 1.6)); gl.setSize(w, h, false); asp = w / h; cam.aspect = asp; cam.updateProjectionMatrix(); }; const ro = new ResizeObserver(size); ro.observe(view); size();
  const scroll = () => { p = clamp(-film.getBoundingClientRect().top / (film.offsetHeight - innerHeight)); }; addEventListener('scroll', scroll, { passive: true }); scroll();
  const show = (el, o) => { el.style.opacity = o; el.style.visibility = o < .02 ? 'hidden' : 'visible'; }; let t = 0, prev = 0, ps = p, frame = 0;
  function draw(now) {
    if (!seen) return; requestAnimationFrame(draw);
    const dt = Math.min(.05, (now - prev) / 1000 || 0); prev = now; if (document.querySelector('dialog[open]')) return; if (!still) t += dt; frame++;
    ps += (p - ps) * (still ? 1 : Math.min(1, dt * 5)); if (Math.abs(p - ps) < .0005) ps = p;
    const up = ss(ps, .1, .52), ou = ss(ps, .6, .97), wa = 1 - ss(ps, .15, .55);
    if ((!still || goal || px !== null) && ps < .5) move(dt);
    if (frame % (Q < 1200 ? 3 : 2) === 0 || still) { lk.drawImage(wake, 0, 0); leaves.forEach((l, i) => leaf(lk, l, .25 + .75 * ss((leaves.length - i) / 13, 0, 1))); tex.needsUpdate = true; }
    seaU.t.value = t; seaU.amp.value = wa; seaU.k.value = up;
    const s = 1 - ss(ps, .5, .68); boat.position.set(B.x, wv(B.x, B.z, t, wa) + .02 - (1 - s) * 2.6, B.z); boat.rotation.y = -B.h; boat.visible = s > .01; tilt.rotation.z = -B.turn * .11 + Math.sin(t * 1.3) * .045 * wa; tilt.rotation.x = Math.sin(t * 1.7 + 1) * .05 * wa;
    for (const id in isl) { const i = isl[id], k = 1 - ss(ps, .46, .64); i.g.position.y = wv(i.x, i.z, t, wa) * .25 - (1 - k) * 2.8; i.g.visible = k > .01; }
    gulls.forEach((g, i) => { const a = t * .16 + g.k * 1.9, r = 3 + i * .9; g.position.set(Math.sin(a) * r, 2.3 + i * .33, Math.cos(a) * r - 1); g.rotation.y = a + Math.PI / 2; g.children.forEach(w => w.rotation.z = w.name * Math.sin(t * 6 + g.k) * .45); g.visible = ps < .3; });
    // fov أفقي ثابت تقريباً على الجوال
    yaw += ad(B.h - yaw) * Math.min(1, dt * 2.6 + (still ? 1 : 0)); const m = asp < .8, tn = Math.tan(cam.fov * Math.PI / 360), fit = Math.max(1, 1 / asp);
    P1.set(B.x - Math.sin(yaw) * (m ? 5.7 : 5.2), m ? 2.5 : 2.05, B.z + Math.cos(yaw) * (m ? 5.7 : 5.2)); look.set(B.x + Math.sin(yaw) * 3, m ? 1.35 : 1.3, B.z - Math.cos(yaw) * 3); 
    P2.set(0, (m ? 11.7 : 12.4) * fit / tn, .01); const ya = yaw * (1 - up); upv.set(Math.sin(ya) * up, 1 - up, -Math.cos(ya) * up).normalize(); look.lerp(v3.set(0, 0, 0), ss(ps, .08, .36)); P1.lerp(P2, Math.pow(up, 1.5)); pose(P1, q1, look, upv);
    const dt3 = (m ? 13.6 * fit : 19.5) / tn; P3.set(0, dt3 * .62, dt3 * .8); pose(P3, q3, v3.set(0, m ? -5.2 : -8, 0), UP);
    cam.position.copy(P1).lerp(P3, ou); cam.quaternion.copy(q1).slerp(q3, ou); { const w = view.clientWidth, h = view.clientHeight; if (m) cam.clearViewOffset(); else cam.setViewOffset(w, h, w * .2 * up, 0, w, h); }
    const f = Math.pow(ss(ps, .06, .4), 2); S.fog.near = seaU.fn.value = lerp(6, 160, f); S.fog.far = seaU.ff.value = lerp(18, 420, f); const kk = ss(ps, .2, .5); S.fog.color.copy(HOR).lerp(OLV, kk); seaU.fc.value.copy(S.fog.color); sky.material.uniforms.k.value = kk; sky.position.copy(cam.position); cup.visible = ps > .1; if (cup.visible && !shaded) { shaded = 1; gl.shadowMap.needsUpdate = true; }
    puffs.forEach(s => { const k = (t * .07 + s.k) % 1; s.position.set(Math.sin(k * 7 + s.k * 20) * 2.6, 1.5 + k * 15, Math.cos(s.k * 30) * 2.5); s.scale.setScalar(4 + k * 9); s.material.opacity = .13 * Math.sin(k * Math.PI) * ou; s.visible = ou > .01; });
    // النصوص واللافتات
    show($('a0'), 1 - ss(ps, .03, .1)); show($('a1'), ss(ps, .4, .47) * (1 - ss(ps, .62, .68))); show($('a2'), ss(ps, .84, .95)); const hu = 1 - ss(ps, .06, .13); show($('hud'), hu); $('hud').style.pointerEvents = hu > .5 ? '' : 'none'; $('topbar').style.setProperty('--c', ps > .24 ? '#fbf1e0' : '#26302a'); $('a2').querySelector('.end').style.pointerEvents = ps > .85 ? '' : 'none';
    cam.updateMatrixWorld(); const W = view.clientWidth, Hh = view.clientHeight; for (const id in isl) { const i = isl[id]; v3.set(i.x, 1.85, i.z); const d = v3.distanceTo(cam.position); v3.project(cam); const o = hu * clamp((16.5 - d) / 3), on = o > .05 && v3.z < 1 && Math.abs(v3.x) < 1.05; i.tag.style.visibility = on ? 'visible' : 'hidden'; if (on) { i.tag.style.opacity = o; i.tag.style.zIndex = d < 9 ? 2 : 1; i.tag.style.transform = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * Hh).toFixed(1)}px) translate(-50%,-100%) scale(${clamp(1.15 - d * .025, .78, 1)})`; } }
    gl.render(S, cam);
  }
  gl.shadowMap.needsUpdate = true; view.classList.add('on');
  const io = new IntersectionObserver(e => { const w = seen; seen = e[0].isIntersecting; if (seen && !w) { prev = performance.now(); requestAnimationFrame(draw); } }); io.observe(view); requestAnimationFrame(draw);
  SEA.go = go;
})();
