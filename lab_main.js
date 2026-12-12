// ═════════════════════════ 엘니뇨·라니냐(ENSO) 실험실 ═════════════════════════
// 좌표: 경도 120°E~80°W(=280°E) → x −16~16, 위도 20°S~20°N → z −4~4.
// 대기 0~16 km → y 0~7, 바다 0~300 m → y 0~−5 (연직 과장). 해수면 높이는 cm 단위를 크게 과장한다.
const INFO = {
  sea: "<b>적도 연직 단면</b> — 적도 부근(남북 5° 평균)의 수온 분포를 블록 앞면에 그렸다. 위는 햇빛에 데워진 <b>혼합층</b>, 수온이 급히 낮아지는 곳이 <b>수온 약층</b>, 그 아래가 찬 <b>심해층</b>이다. 흰 점선이 수온 약층의 중심(약 20 ℃ 등온선)이다.",
  map: "<b>해수면 온도</b> — 실제 위성 사진 지도 위에 표층 수온을 색으로 입혔다. 서태평양의 넓고 따뜻한 바다가 <b>웜풀</b>, 동태평양 적도를 따라 뻗은 찬 띠가 <b>찬 혀(cold tongue)</b>이다.",
  cloud: "<b>적란운과 비</b> — 따뜻한 바다 위에서 공기가 데워져 올라가면 수증기가 응결해 큰 비구름이 생긴다. 워커 순환의 <b>상승 기류</b>가 있는 곳이고 지상 기압이 낮다.",
  trade: "<b>무역풍</b> — 적도 부근에서 동쪽에서 서쪽으로 부는 바람. 표층의 따뜻한 물을 서쪽으로 밀어 서태평양에 쌓고, 동태평양에서는 찬 물이 올라오게(용승) 한다.",
  up: "<b>상승 기류</b> — 따뜻한 해수 위에서 공기가 올라가는 곳. 구름과 비가 많고 지상은 저기압이다.",
  down: "<b>하강 기류</b> — 높은 곳의 건조한 공기가 내려오는 곳. 구름이 생기기 어려워 맑고 건조하며 지상은 고기압이다.",
  upw: "<b>용승</b> — 무역풍이 표층 물을 서쪽(먼바다 쪽)으로 밀어내면 그 자리를 채우려고 아래의 찬 물이 올라온다. 찬 물에는 영양염이 많아 플랑크톤과 물고기(페루 멸치)가 풍부하다.",
  sam: "<b>남아메리카(페루·에콰도르)</b> — 평상시에는 찬 바다 옆이라 비가 거의 없다. 엘니뇨 때는 연안 바다가 따뜻해져 큰비와 홍수가 난다.",
  ind: "<b>인도네시아·오스트레일리아 북부</b> — 평상시에는 웜풀 위의 상승 기류로 비가 많다. 엘니뇨 때는 하강 기류가 놓여 가뭄과 산불이 잦다.",
  tah: "<b>타히티</b>(남태평양 중앙, 17.5°S 149.5°W) — 남방 진동을 재는 동쪽 관측 지점. 평상시에는 기압이 높다.",
  dar: "<b>다윈</b>(오스트레일리아 북부, 12.5°S 131°E) — 남방 진동을 재는 서쪽 관측 지점. 평상시에는 기압이 낮다.",
};
const v3 = (x, y, z = 0) => new V(x, y, z);
const XW = 16, ZW = 4, HA = 7, HO = 5, MPU = 60;   // MPU: 바다 1칸 = 60 m
const lonX = (L) => (L - 200) * 0.2, xLon = (x) => x / 0.2 + 200, xiOf = (x) => (x + XW) / (2 * XW);
const lonName = (L) => { L = ((Math.round(L) % 360) + 360) % 360; return L === 180 ? "180°" : L < 180 ? L + "°E" : 360 - L + "°W"; };
const sgn = (v, d = 1) => (v > 0 ? "+" : v < 0 ? "−" : "±") + Math.abs(v).toFixed(d);
const SEL = { a: 0 };   // 고른 Niño 3.4 수온 편차(℃)
const catOf = (a) => (a >= 1.5 ? 3 : a >= 0.5 ? 2 : a <= -0.5 ? 0 : 1);
const CATN = ["라니냐", "평상시", "엘니뇨", "강한 엘니뇨"], CATC = ["#6fb6ff", "#cfe3f5", "#ff9a5a", "#ff5a4a"];
const CAPS = [
  "무역풍이 평상시보다 <b>강하다</b>. 따뜻한 물이 서쪽으로 더 몰리고 동태평양의 용승이 강해져 수온 약층이 <b>더 얕아진다</b>. 서태평양에는 비가 더 많이 온다.",
  "무역풍이 따뜻한 표층수를 <b>서쪽</b>으로 민다. 서태평양에서 공기가 올라가 비가 내리고(저기압), 동태평양에서는 내려온다(고기압). 이 동서 순환이 <b>워커 순환</b>이다.",
  "무역풍이 <b>약해져</b> 서쪽에 쌓였던 따뜻한 물이 동쪽으로 퍼진다. 동태평양의 수온 약층이 <b>깊어지고</b> 용승이 약해진다. 비구름이 중앙 태평양으로 옮겨 간다.",
  "무역풍이 매우 약해지고 서쪽에서는 서풍이 분다. 따뜻한 물이 동태평양까지 덮어 수온 약층이 거의 평평해지고 <b>용승이 멎는다</b>. 페루에는 큰비, 인도네시아에는 가뭄이 든다.",
];

// ───────── 모형: 편차 a(℃) → 바다와 대기의 상태 ─────────
function derive(a) {
  const p = a > 0, o = { a };
  o.Tw = 29.6 - 0.1 * a;                       // 서태평양 표층 수온
  o.Te = 24 + (p ? 1.7 : 1.0) * a;             // 동태평양(연안) 표층 수온
  o.xp = 0.34 + (p ? 0.16 : 0.03) * a;         // 웜풀 가장자리(0=120°E, 1=80°W)
  o.Zw = 175 - 14 * a;                         // 서쪽 수온 약층 깊이(m)
  o.Ze = 45 * Math.exp(0.36 * a);              // 동쪽 수온 약층 깊이(m)
  o.dH = clamp(40 - 14 * a, 2, 75);            // 해수면 높이 차(서 − 동, cm)
  o.tah = 1012.5 - 0.8 * a; o.dar = 1009.7 + 0.8 * a;   // 해면 기압(hPa)
  o.xc = 135 + (p ? 32 : 6) * a;               // 워커 순환 상승 지점(경도)
  o.aW = clamp(0.12 + 0.2 * Math.max(a, 0), 0, 0.62);   // 서쪽 하강 비율
  o.A = clamp(1 - 0.22 * a, 0.3, 1.6);         // 워커 순환 세기
  o.Bo = clamp(1 - 0.42 * a, -0.15, 1.9);      // 표층 해류·용승 세기
  o.nut = Math.max(0, o.Bo) * Math.exp(-(o.Ze - 45) / 45);   // 용승으로 올라오는 영양염(평상시 = 1)
  return o;
}
const Zt = (o, xi) => { const u = clamp((xi - 0.1) / 0.9); return o.Zw + (o.Ze - o.Zw) * (0.5 * u + 0.5 * smooth(0, 1, u)); };
const Ts = (o, xi) => o.Te + (o.Tw - o.Te) * (1 - smooth(o.xp, o.xp + 0.62, xi));
const Tdeep = (d) => 15 - 0.015 * d;
function Tat(o, xi, d) { const z = Zt(o, xi), w = 0.5 * (1 - Math.tanh((d - z) / (25 + 0.12 * z))), td = Tdeep(d); return td + (Ts(o, xi) - td) * w; }
const eta = (o, x) => (-x / XW) * (o.dH / 2) * 0.011;     // 해수면 높이(과장: 40 cm → 0.44)
const TSTOP = [[10, [18, 30, 110]], [15, [30, 70, 190]], [19, [40, 150, 220]], [22, [70, 200, 170]], [25, [235, 220, 90]], [27.5, [250, 150, 50]], [30, [225, 45, 40]]];
function tcol(T, out) {
  let i = 0; if (T <= TSTOP[0][0]) { out[0] = TSTOP[0][1][0]; out[1] = TSTOP[0][1][1]; out[2] = TSTOP[0][1][2]; return out; }
  const n = TSTOP.length; if (T >= TSTOP[n - 1][0]) { out[0] = TSTOP[n - 1][1][0]; out[1] = TSTOP[n - 1][1][1]; out[2] = TSTOP[n - 1][1][2]; return out; }
  while (T > TSTOP[i + 1][0]) i++;
  const a = TSTOP[i], b = TSTOP[i + 1], t = (T - a[0]) / (b[0] - a[0]);
  out[0] = a[1][0] + (b[1][0] - a[1][0]) * t; out[1] = a[1][1] + (b[1][1] - a[1][1]) * t; out[2] = a[1][2] + (b[1][2] - a[1][2]) * t; return out;
}
const TGRAD = "linear-gradient(90deg," + TSTOP.map((s) => `rgb(${s[1].join(",")}) ${((s[0] - 10) / 20) * 100}%`).join(",") + ")";
// 워커 순환: 상승·하강 분포 w(x) 와 그 적분 F(x). 흐름 함수 ψ = A·F(x)·sin(πζ)
const NG = 161, GX = Array.from({ length: NG }, (_, i) => -XW + (2 * XW * i) / (NG - 1)), DX = (2 * XW) / (NG - 1);
function gaussN(c, s) { const g = GX.map((x) => Math.exp(-(((x - c) / s) ** 2) / 2)); const sum = g.reduce((p, q) => p + q, 0) * DX; return g.map((v) => v / sum); }
function airField(o, F, W) {
  const up = gaussN(lonX(o.xc), 2.0), dE = gaussN(lonX(262), 3.0), dW = gaussN(lonX(122), 2.0);
  let acc = 0;
  for (let i = 0; i < NG; i++) { W[i] = up[i] - (1 - o.aW) * dE[i] - o.aW * dW[i]; F[i] = -acc; acc += W[i] * DX; }
  const end = F[NG - 1]; for (let i = 0; i < NG; i++) F[i] -= (end * i) / (NG - 1);
}
function samp(arr, x) { const u = clamp((x + XW) / DX, 0, NG - 1.001), i = Math.floor(u), f = u - i; return arr[i] + (arr[i + 1] - arr[i]) * f; }
const Gs = (xi) => 1.2 * xi * Math.pow(1 - xi, 0.35), dGs = (xi) => (1.2 / (2 * XW)) * (Math.pow(1 - xi, 0.35) - 0.35 * xi * Math.pow(1 - xi, -0.65));
// 평상시 무역풍(기준값): 180°~110°W 지상 동풍의 평균
function tradeOf(o, F) { let s = 0, n = 0; for (let L = 180; L <= 260; L += 5) { s += Math.max(0, -o.A * samp(F, lonX(L))); n++; } return s / n; }
const TRADE0 = (() => { const F = new Float32Array(NG), W = new Float32Array(NG), o = derive(0); airField(o, F, W); return tradeOf(o, F); })();

// ───────── 태평양 지도(실제 사진) ─────────
const PAC = { data: null, w: 1024, h: 256 };
(() => {
  const im = new Image(); im.onload = () => {
    const c = document.createElement("canvas"); c.width = PAC.w; c.height = PAC.h; const g = c.getContext("2d"); g.drawImage(im, 0, 0, PAC.w, PAC.h);
    try { PAC.data = g.getImageData(0, 0, PAC.w, PAC.h).data; } catch (e) { PAC.data = null; }
    blocks.forEach((b) => (b.dirty = true));
  }; im.src = "textures/pacific_equator.jpg";
})();
const trash = [], blocks = [];
function fresh() { trash.splice(0).forEach((o) => { try { o.dispose(); } catch (e) { /* 무시 */ } }); blocks.length = 0; }
function unlitTex(dt, alpha) {
  const m = new B.StandardMaterial("ut", scene); m.diffuseTexture = dt; m.disableLighting = true; m.emissiveColor = C3.White(); m.specularColor = C3.Black(); m.backFaceCulling = false;
  if (alpha) { dt.hasAlpha = true; m.useAlphaFromDiffuseTexture = true; }
  trash.push(m, dt); return m;
}
function arrowMesh(hex, e = 0.75) {
  const c = B.MeshBuilder.CreateCylinder("ac", { height: 0.72, diameter: 0.2, tessellation: 12 }, scene); c.rotation.z = -Math.PI / 2; c.position.x = 0.36;
  const h = B.MeshBuilder.CreateCylinder("ah", { height: 0.3, diameterTop: 0, diameterBottom: 0.5, tessellation: 14 }, scene); h.rotation.z = -Math.PI / 2; h.position.x = 0.85;
  const m = B.Mesh.MergeMeshes([c, h], true); const mat = own("am" + Math.random(), hex, e); mat.backFaceCulling = false; m.material = mat; trash.push(mat); return m;
}
function mkCloud(root) {
  const parts = [], S = (x, y, z, d, sy = 1) => { const s = B.MeshBuilder.CreateSphere("cl", { diameter: d, segments: 10 }, scene); s.position.set(x, y, z); s.scaling.y = sy; parts.push(s); };
  S(0, 2.9, 0, 2.6, 0.55); S(-1.1, 2.8, 0.3, 1.8, 0.6); S(1.1, 2.85, -0.2, 1.9, 0.6); S(0, 3.7, 0, 2.0); S(-0.5, 4.5, 0.2, 1.7); S(0.45, 4.3, -0.3, 1.6); S(0, 5.2, 0, 1.5);
  S(0, 5.95, 0, 3.4, 0.3); S(-1.2, 5.9, 0.2, 2.0, 0.3); S(1.3, 5.92, -0.1, 2.1, 0.3);
  let m, cm = null; if (REAL()) { parts.forEach((p) => p.dispose()); cm = cloudMat("#ffffff", 2.3, 6.1); m = puffs(realCloudParts(), root, cm, INFO.cloud); } else { m = B.Mesh.MergeMeshes(parts, true); m.material = M("#f2f5fa", { e: 0.6, s: 0.05 }); m.metadata = { info: INFO.cloud }; m.parent = root; }
  const rain = new Dyn(cylM(5), 46, "#a9d4ff", null, UNLIT); rain.m.parent = root;
  const ph = Array.from({ length: 46 }, () => [rr(-1.5, 1.5), rr(-1.2, 1.2), rnd()]);
  return { m, rain, ph, x: 0, k: 0, cm };
}
function setCloud(c, x, z, k, surf, time) {
  c.x = x; c.k = k; if (c.cm) { c.cm.setFloat("dark", clamp(k)); c.cm.setVector3("cam", camera.position); } c.m.setEnabled(k > 0.06); c.m.position.set(x, 0, z); c.m.scaling.set(0.55 + 0.5 * k, 0.75 + 0.25 * k, 0.55 + 0.5 * k);
  const top = 2.6 * (0.75 + 0.25 * k), p = new V(), d = v3(0.12, -1, 0);
  for (let i = 0; i < c.ph.length; i++) {
    const q = c.ph[i]; if (k < 0.25 || i > c.ph.length * k) { c.rain.hide(i); continue; }
    const u = (time * 0.9 + q[2]) % 1; p.set(x + q[0] * (0.55 + 0.5 * k) - 0.12 * u * top, top - u * (top - surf), z + q[1]); c.rain.set(i, p, d, 0.035, 0.42, 0.035);
  }
  c.rain.flush();
}

// ───────── 블록(적도 태평양) ─────────
class Block {
  constructor(opt) {
    this.full = opt.full; this.s = opt.s || 1; this.o = derive(opt.a || 0); this.cur = opt.a || 0; this.tgt = this.cur; this.dirty = true; this.time = rr(0, 10);
    const root = (this.root = new B.TransformNode("blk", scene)); root.position.copyFrom(opt.pos || V.Zero()); root.scaling.setAll(this.s);
    this.F = new Float32Array(NG); this.W = new Float32Array(NG);
    // 윗면(해수면): 실제 지도 + 표층 수온
    this.topDT = new B.DynamicTexture("top", { width: PAC.w, height: PAC.h }, scene, true); this.topImg = this.topDT.getContext().createImageData(PAC.w, PAC.h);
    const NXT = 16, pos = [], uv = [], idx = [];
    for (let i = 0; i <= NXT; i++) for (let j = 0; j < 2; j++) { pos.push(-XW + (2 * XW * i) / NXT, 0, j ? ZW : -ZW); uv.push(i / NXT, j); }
    for (let i = 0; i < NXT; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const top = (this.top = new B.Mesh("topM", scene)); const vd = new B.VertexData(); vd.positions = pos; vd.uvs = uv; vd.indices = idx; vd.normals = pos.map((_, k) => (k % 3 === 1 ? 1 : 0)); vd.applyToMesh(top, true);
    top.material = REAL() ? (this.seaM = seaMat(this.topDT)) : unlitTex(this.topDT); top.parent = root; top.metadata = { info: INFO.map }; this.topPos = pos; this.NXT = NXT;
    // 앞면(적도 연직 단면)
    this.FW = 512; this.FH = 176; this.fTop = 0.5;
    this.secDT = new B.DynamicTexture("sec", { width: this.FW, height: this.FH }, scene, true); this.secImg = this.secDT.getContext().createImageData(this.FW, this.FH);
    const sec = B.MeshBuilder.CreatePlane("secM", { width: 2 * XW, height: this.fTop + HO }, scene); sec.position.set(0, (this.fTop - HO) / 2, -ZW); sec.material = unlitTex(this.secDT, true); sec.parent = root; sec.metadata = { info: INFO.sea };
    // 바다 몸통과 육지
    const body = B.MeshBuilder.CreateBox("body", { width: 2 * XW, height: HO - 0.7, depth: 2 * ZW - 0.04 }, scene); body.position.set(0, -HO / 2 - 0.35, 0.03); body.material = M("#0d2c5c", { e: 0.25, s: 0.05 }); body.parent = root; body.isPickable = false;
    if (REAL()) {
      const le = (this.landE = terrain(XW, XW + EW, hEast, (x) => smooth(0.6, 0.8, (x - XW) / EW))); le.material = this.landEM = landMat(this.s); le.parent = root; le.metadata = { info: INFO.sam };
      const lw = (this.landW = terrain(-XW - WW, -XW, hWest, () => 1, 18)); lw.material = this.landWM = landMat(this.s); lw.parent = root; lw.metadata = { info: INFO.ind };
      const dp = B.MeshBuilder.CreatePlane("deep", { width: 2 * XW, height: HO }, scene); dp.position.set(0, -HO / 2, -ZW - 0.03); dp.material = this.deepM = deepMat(); dp.parent = root; dp.isPickable = false;
      this.smokeM = cloudMat("#74675c", 0.5, 3.8, 0.75); this.smoke = puffs([[0, 0.8, 0, 0.6], [0.25, 1.3, 0.1, 0.8], [0.6, 1.9, 0.1, 1.0], [1.0, 2.5, 0.2, 1.2], [1.5, 3.0, 0.1, 1.4], [2.1, 3.3, 0.2, 1.5], [0.1, 0.8, 2.4, 0.5], [0.3, 1.3, 2.5, 0.7], [0.7, 1.8, 2.5, 0.9], [1.2, 2.3, 2.6, 1.1]], root, this.smokeM, "<b>산불 연기</b> — 엘니뇨 때 인도네시아·오스트레일리아 쪽은 하강 기류 아래 놓여 비가 줄고, 숲이 메말라 큰 산불이 나기 쉽다(1997년 인도네시아 산불과 연무).");
      this.smoke.position.set(-XW - 1.5, 0.3, -1.6);
    } else {
    const sam = B.MeshBuilder.CreateBox("sam", { width: 1.6, height: HO + 0.55, depth: 2 * ZW }, scene); sam.position.set(XW + 0.8, (0.55 - HO) / 2, 0); sam.material = M("#7a5a3c", { e: 0.25, s: 0.05 }); sam.parent = root; sam.metadata = { info: INFO.sam };
    seed = 11; const and = []; for (let k = 0; k < 9; k++) { const c = B.MeshBuilder.CreateCylinder("an", { height: rr(0.5, 1.1), diameterTop: 0, diameterBottom: rr(0.9, 1.3), tessellation: 7 }, scene); c.position.set(XW + rr(0.7, 1.1), 0.55 + 0.3, -ZW + 0.5 + k * 0.88); and.push(c); }
    const andes = B.Mesh.MergeMeshes(and, true); andes.material = M("#8d7458", { e: 0.25, s: 0.05 }); andes.parent = root; andes.metadata = { info: INFO.sam };
    const ind = B.MeshBuilder.CreateBox("ind", { width: 1.2, height: HO + 0.28, depth: 2 * ZW }, scene); ind.position.set(-XW - 0.6, (0.28 - HO) / 2, 0); ind.material = M("#4f7a45", { e: 0.25, s: 0.05 }); ind.parent = root; ind.metadata = { info: INFO.ind };
    }
    // 대기 뒤판(높이감)
    const back = B.MeshBuilder.CreatePlane("back", { width: 2 * XW + 2.8, height: HA }, scene); back.position.set(0.2, HA / 2, ZW); const bm = REAL() ? unlitTex(skyTex(), true) : new B.StandardMaterial("bk", scene); if (!REAL()) { bm.disableLighting = true; bm.emissiveColor = new C3(0.35, 0.55, 0.85); bm.alpha = 0.1; bm.backFaceCulling = false; } back.material = bm; back.parent = root; back.isPickable = false; trash.push(bm);
    // 대기·해수 입자
    seed = 5; this.NA = this.full ? 520 : 300; this.ap = new Float32Array(this.NA * 3);
    for (let i = 0; i < this.NA; i++) { this.ap[i * 3] = rr(-XW, XW); this.ap[i * 3 + 1] = rr(0.03, 0.97); this.ap[i * 3 + 2] = rr(-ZW + 0.3, ZW - 0.5); }
    this.air = new Dyn(sphereM(5), this.NA, "#ffffff", null, UNLIT); this.air.m.parent = root;
    this.NO = this.full ? 260 : 150; this.op = new Float32Array(this.NO * 2);
    for (let i = 0; i < this.NO; i++) { this.op[i * 2] = rr(-XW + 0.3, XW - 0.3); this.op[i * 2 + 1] = rr(0.04, 0.96); }
    this.sea = new Dyn(sphereM(5), this.NO, "#ffffff", null, UNLIT); this.sea.m.parent = root;
    // 구름과 비
    this.c1 = mkCloud(root); this.c2 = mkCloud(root);
    // 화살표
    this.trade = [250, 215, 180, 150].map((L) => { const m = arrowMesh("#ffe27a"); m.parent = root; m.position.set(lonX(L), 0.95, -ZW + 1.3); m.metadata = { info: INFO.trade }; return { m, x: lonX(L) }; });
    const mk = (hex, info) => { const m = arrowMesh(hex); m.parent = root; m.metadata = { info }; return m; };
    this.aUp = mk("#ff8a5a", INFO.up); this.aUp.rotation.z = Math.PI / 2;
    this.aDnE = mk("#7cc4ff", INFO.down); this.aDnE.rotation.z = -Math.PI / 2; this.aDnW = mk("#7cc4ff", INFO.down); this.aDnW.rotation.z = -Math.PI / 2;
    this.aUpw = mk("#7fe7ff", INFO.upw); this.aUpw.rotation.z = Math.PI / 2;
    this.aCur = mk("#ffffff", "<b>표층 해류</b> — 무역풍에 끌려 서쪽으로 흐르는 따뜻한 표층수(남적도 해류). 무역풍이 약해지면 느려지거나 동쪽으로 되돌아간다.");
    this._p = new V(); this._d = new V(); this._c = [0, 0, 0];
    blocks.push(this);
  }
  W3(x, y, z) { return new V(this.root.position.x + x * this.s, this.root.position.y + y * this.s, this.root.position.z + z * this.s); }
  paint() {
    const o = this.o, c = this._c;
    airField(o, this.F, this.W);
    // 앞면
    const FW = this.FW, FH = this.FH, d = this.secImg.data, span = this.fTop + HO, zl = [];
    for (let x = 0; x < FW; x++) {
      const xi = x / (FW - 1), e = eta(o, -XW + 2 * XW * xi), z = Zt(o, xi), ts = Ts(o, xi), dz = 25 + 0.12 * z; zl.push(z);
      for (let r = 0; r < FH; r++) {
        const y = this.fTop - (span * (r + 0.5)) / FH, k = (r * FW + x) * 4;
        if (y > e) { d[k + 3] = 0; continue; }
        const dep = (e - y) * MPU, td = Tdeep(dep), T = td + (ts - td) * 0.5 * (1 - Math.tanh((dep - z) / dz));
        tcol(T, c); const sh = 1 - 0.25 * (dep / 300); d[k] = c[0] * sh; d[k + 1] = c[1] * sh; d[k + 2] = c[2] * sh; d[k + 3] = 255;
      }
    }
    const g = this.secDT.getContext(); g.putImageData(this.secImg, 0, 0);
    const Yp = (y) => ((this.fTop - y) / span) * FH;
    g.setLineDash([7, 5]); g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 2.2; g.beginPath();
    for (let x = 0; x < FW; x += 4) { const xi = x / (FW - 1), yy = Yp(eta(o, -XW + 2 * XW * xi) - zl[x] / MPU); x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); g.setLineDash([]);
    g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, Yp(eta(o, -XW)) + 0.8); g.lineTo(FW, Yp(eta(o, XW)) + 0.8); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.28)"; g.lineWidth = 1; for (const dep of [100, 200, 300]) { g.beginPath(); g.moveTo(0, Yp(-dep / MPU)); g.lineTo(FW, Yp(-dep / MPU)); g.stroke(); }
    this.secDT.update();
    // 윗면
    const W = PAC.w, H = PAC.h, t = this.topImg.data, src = PAC.data, col = new Float32Array(W * 2);
    for (let x = 0; x < W; x++) { const xi = x / (W - 1); col[x * 2] = Ts(o, xi); col[x * 2 + 1] = xi; }
    for (let r = 0; r < H; r++) {
      const lat = 20 - (40 * (r + 0.5)) / H, w = Math.exp(-((lat / 5.5) ** 2)), pole = (Math.abs(lat) / 20) * 1.6;
      for (let x = 0; x < W; x++) {
        const k = (r * W + x) * 4, xi = col[x * 2 + 1], e15 = xi * Math.sqrt(xi);
        const off = 29.2 + ((lat > 0 ? 27.6 : 23.6) - 29.2) * e15 + Math.max(o.a, -1) * 0.45 * xi - pole, T = w * col[x * 2] + (1 - w) * off;
        tcol(T, c); let al = src ? 140 : 255;
        if (src) { const R = src[k], G = src[k + 1], Bl = src[k + 2]; if (Bl > R + 8 && Bl >= G - 6) { al = 255; t[k] = c[0] * 0.86 + R * 0.3; t[k + 1] = c[1] * 0.86 + G * 0.3; t[k + 2] = c[2] * 0.86 + Bl * 0.3; } else { t[k] = Math.min(255, R * 1.35 + 14); t[k + 1] = Math.min(255, G * 1.35 + 14); t[k + 2] = Math.min(255, Bl * 1.35 + 14); } }
        else { t[k] = c[0]; t[k + 1] = c[1]; t[k + 2] = c[2]; }
        t[k + 3] = al;
      }
    }
    const tg = this.topDT.getContext(); tg.putImageData(this.topImg, 0, 0);
    tg.strokeStyle = "rgba(255,255,255,.55)"; tg.setLineDash([10, 8]); tg.lineWidth = 1.5; tg.beginPath(); tg.moveTo(0, H / 2); tg.lineTo(W, H / 2); tg.stroke(); tg.setLineDash([]);
    const bx = (L) => ((L - 120) / 160) * W, by = (la) => ((20 - la) / 40) * H;   // Niño 3.4 해역(5°S~5°N, 170°W~120°W)
    tg.strokeStyle = "rgba(255,255,255,.9)"; tg.lineWidth = 2; tg.strokeRect(bx(190), by(5), bx(240) - bx(190), by(-5) - by(5));
    this.topDT.update();
    for (let i = 0; i <= this.NXT; i++) { const e = eta(o, -XW + (2 * XW * i) / this.NXT); this.topPos[i * 6 + 1] = e; this.topPos[i * 6 + 4] = e; }
    this.top.updateVerticesData(B.VertexBuffer.PositionKind, this.topPos);
    // 화살표
    for (const a of this.trade) { const u = o.A * samp(this.F, a.x) * 1.25; a.m.setEnabled(Math.abs(u) > 0.18); a.m.scaling.set(u, 1 + Math.abs(u) * 0.25, 1 + Math.abs(u) * 0.25); a.m.position.y = eta(o, a.x) + 0.95; flash(a.m.material, 0, null); a.m.material.diffuseColor = C3.FromHexString(u < 0 ? "#ffe27a" : "#ff8fc4"); a.m.material._base = a.m.material.diffuseColor; a.m.material.emissiveColor = a.m.material.diffuseColor.scale(0.75); }
    const xc = lonX(o.xc);
    this.aUp.position.set(xc, 0.7, -ZW + 0.5); this.aUp.scaling.set(2.6 * o.A, 1.5, 1.5);
    this.aDnE.position.set(lonX(262), 5.2, -ZW + 0.5); this.aDnE.scaling.set(3.2 * o.A * (1 - o.aW), 1.5, 1.5);
    this.aDnW.position.set(lonX(124), 5.2, -ZW + 0.5); const dw = 3.2 * o.A * o.aW; this.aDnW.scaling.set(dw, 1.5, 1.5); this.aDnW.setEnabled(dw > 0.7 && o.xc > 150);
    const uw = 2.3 * Math.max(0, o.Bo); this.aUpw.setEnabled(uw > 0.3); this.aUpw.position.set(XW - 0.75, -3.6, -ZW - 0.14); this.aUpw.scaling.set(Math.min(uw, 3.2), 1.6, 0.4);
    const cu = -2.6 * o.Bo; this.aCur.setEnabled(Math.abs(cu) > 0.25); this.aCur.position.set(1.5 - cu / 2, eta(o, 0) - 0.42, -ZW - 0.14); this.aCur.scaling.set(cu, 1.2, 0.4);
    this.trade0 = tradeOf(o, this.F) / TRADE0;
    if (this.seaM) { this.seaM.setFloat("flow", clamp(this.trade0 * 1.3, 0.12, 2.2)); this.landWM.setFloat("dry", smooth(0.6, 2.0, this.cur)); this.landEM.setFloat("wet", smooth(0.7, 2.0, this.cur)); }
  }
  step(dt) {
    const d = this.tgt - this.cur;
    if (Math.abs(d) > 0.002) { this.cur += d * (1 - Math.exp(-dt * 3)); if (Math.abs(this.tgt - this.cur) <= 0.002) this.cur = this.tgt; this.o = derive(this.cur); this.dirty = true; }
    if (this.dirty) { this.paint(); this.dirty = false; }
    this.time += dt;
    if (this.seaM) { this.sstK = (this.sstK || 0) + ((SSTV ? 1 : 0) - (this.sstK || 0)) * Math.min(1, dt * 4); const cp = camera.position; this.seaM.setFloat("t", this.time); this.seaM.setFloat("sst", this.sstK); this.seaM.setFloat("sc", this.s); this.seaM.setVector3("cam", cp);
      this.deepM.setFloat("t", this.time); this.deepM.setFloat("upw", Math.max(0, this.o.Bo)); const dr = smooth(0.7, 2.0, this.cur); this.smoke.setEnabled(dr > 0.08); this.smoke.scaling.set(0.6 + 0.4 * dr, 0.35 + 0.65 * dr, 1); this.smoke.position.x = -XW - 1.5 + 0.12 * Math.sin(this.time * 0.6); this.smokeM.setVector3("cam", cp); this.smokeM.setFloat("dark", 0); this.smokeM.setFloat("al", 0.75 * dr); }
    const o = this.o, F = this.F, Wv = this.W, p = this._p, dir = this._d, ap = this.ap, PI = Math.PI;
    // 대기 입자: dx/dt = A·F·π·cos(πζ), dζ/dt = A·w·sin(πζ)
    for (let i = 0; i < this.NA; i++) {
      let x = ap[i * 3], z = ap[i * 3 + 1];
      const u1 = o.A * samp(F, x) * PI * Math.cos(PI * z), w1 = o.A * samp(Wv, x) * Math.sin(PI * z), xm = x + u1 * dt * 0.5, zm = z + w1 * dt * 0.5;
      const u = o.A * samp(F, xm) * PI * Math.cos(PI * zm), w = o.A * samp(Wv, xm) * Math.sin(PI * zm);
      x = clamp(x + u * dt, -XW + 0.02, XW - 0.02); z = clamp(z + w * dt, 0.02, 0.98); ap[i * 3] = x; ap[i * 3 + 1] = z;
      const wy = w * 6.2, sp = Math.hypot(u, wy); p.set(x, eta(o, x) + 0.3 + 6.2 * z, ap[i * 3 + 2]); dir.set(u, wy, 0); if (sp < 1e-4) dir.set(1, 0, 0);
      const th = 0.05 + Math.min(0.045, sp * 0.03); this.air.set(i, p, dir, th, th + Math.min(0.75, sp * 0.26), th);
      const k = clamp(wy / 1.2, -1, 1), b = 0.35 + Math.min(0.65, sp * 0.4);
      this.air.setCol(i, k > 0 ? [b, b * (1 - 0.18 * k), b * (1 - 0.45 * k)] : [b * (1 + 0.4 * k), b * (1 + 0.15 * k), b]);
    }
    this.air.flush(true);
    // 해수 입자: 표층은 서쪽으로, 서쪽에서 가라앉아 약층을 따라 동쪽으로, 동쪽에서 용승
    const op = this.op, c = this._c;
    for (let i = 0; i < this.NO; i++) {
      let x = op[i * 2], h = op[i * 2 + 1]; const xi = clamp(xiOf(x), 0.01, 0.985);
      const u = -o.Bo * Gs(xi) * PI * Math.cos(PI * h), w = o.Bo * dGs(xi) * Math.sin(PI * h);
      x = clamp(x + u * dt, -XW + 0.25, XW - 0.2); h = clamp(h + w * dt, 0.03, 0.97); op[i * 2] = x; op[i * 2 + 1] = h;
      const x2 = clamp(xiOf(x), 0, 1), D = Math.min(285, 1.5 * Zt(o, x2) + 25), dep = h * D;
      p.set(x, eta(o, x) - dep / MPU, -ZW - 0.07); dir.set(u, -w * D / MPU, 0); const sp = dir.length(); if (sp < 1e-4) dir.set(1, 0, 0);
      this.sea.set(i, p, dir, 0.075, 0.075 + Math.min(0.5, sp * 0.4), 0.03); tcol(Tat(o, x2, dep) + 2.5, c); this.sea.setCol(i, [Math.min(1, c[0] / 200), Math.min(1, c[1] / 200), Math.min(1, c[2] / 200)]);
    }
    this.sea.flush(true);
    const xc = lonX(o.xc); setCloud(this.c1, xc, 0.6, clamp(o.A, 0.3, 1.4), eta(o, xc), this.time);
    setCloud(this.c2, XW - 1.6, -0.8, smooth(0.9, 2.1, this.cur) * 0.85, eta(o, XW), this.time + 0.4);
  }
}
function blockTags(b) {
  const o = () => b.o, W = (x, y, z) => b.W3(x, y, z);
  for (const [L, s] of [[120, "120°E"], [150, "150°E"], [180, "180°"], [210, "150°W"], [240, "120°W"], [270, "90°W"]]) tag(s, W(lonX(L), -HO - 0.35, -ZW), "dim val");
  for (const dep of [0, 100, 200, 300]) tag(dep + " m", W(-XW - 1.0, -dep / MPU, -ZW), "dim val");
  for (const km of [5, 10, 15]) tag(km + " km", W(-XW - 1.9, (km / 16) * HA, -ZW), "dim val");
  tag("인도네시아", W(-XW - 0.8, 0.9, 2.6), "dim"); tag("남아메리카 (페루·에콰도르)", W(XW + 1.2, 2.9, 2.6), "dim");
  b.tZe = tag("", () => W(XW - 3.4, eta(o(), XW - 3.4) - Zt(o(), xiOf(XW - 3.4)) / MPU - 0.55, -ZW - 0.2), "hot");
  b.tZw = tag("", () => W(-XW + 4, eta(o(), -XW + 4) - Zt(o(), xiOf(-XW + 4)) / MPU - 0.5, -ZW - 0.2), "");
  tag("수온 약층", () => W(-1, eta(o(), -1) - Zt(o(), xiOf(-1)) / MPU - 0.45, -ZW - 0.2), "");
  tag("따뜻한 해수 (웜풀)", () => W(lonX(120 + 160 * clamp(o().xp - 0.06, 0.2, 0.75)), -1.15, -ZW - 0.2), "na");
  tag("찬 심층수", W(4, -4.3, -ZW - 0.2), "dim");
  b.tUpw = tag("용승", () => (o().Bo > 0.12 ? W(XW - 2.3, -2.9, -ZW - 0.2) : null), "hot");
  b.tTr = tag("무역풍", () => W(lonX(232), eta(o(), 6) + 1.75, -ZW + 1.3), "na");
  b.tUp = tag("상승 기류 · 비 · 저기압", () => W(lonX(o().xc), 6.9, 0.6), "big");
  tag("하강 기류 · 맑음 · 고기압", () => W(lonX(262), 5.9, -ZW + 0.5), "");
  b.tDar = tag("", W(lonX(131), 0.45, -2.5), "val"); b.tTah = tag("", W(lonX(210.5), 0.45, -3.5), "val");
  tag("Niño 3.4 해역", W(lonX(215), 0.2, 1.45), "dim val");
  b.tH = tag("", () => W(-XW + 2.3, eta(o(), -XW + 2.3) - 0.38, -ZW - 0.2), "val");
}
function refreshTags(b) {
  const o = b.o, s = [Math.round(Zt(o, 0.9375)), Math.round(Zt(o, 0.25)), o.dar.toFixed(1), o.tah.toFixed(1), Math.round(o.dH), Math.round(b.trade0 * 100)].join("|");
  if (s === b._ts) return; b._ts = s;
  if (b.tZe) b.tZe.el.innerHTML = `동태평양 수온 약층 ${Math.round(Zt(o, 0.9375))} m`;
  if (b.tZw) b.tZw.el.innerHTML = `서태평양 수온 약층 ${Math.round(Zt(o, 0.25))} m`;
  if (b.tDar) b.tDar.el.innerHTML = `다윈 ${o.dar.toFixed(1)} hPa`; if (b.tTah) b.tTah.el.innerHTML = `타히티 ${o.tah.toFixed(1)} hPa`;
  if (b.tH) b.tH.el.innerHTML = `해수면 +${Math.round(o.dH)} cm`;
  if (b.tTr) b.tTr.el.innerHTML = b.trade0 > 0.12 ? `무역풍 (평상시의 ${Math.round(b.trade0 * 100)} %)` : "무역풍이 거의 멎음";
}
