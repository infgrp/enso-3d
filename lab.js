// NOAA CPC ONI (ERSSTv5, 3개월 이동 평균 Niño 3.4 편차, ℃). 첫 값 = DJF 1950, 계절마다 한 값.
const ONI0 = 1950, ONI = [-1.32,-1.20,-1.12,-1.08,-1.10,-.90,-.62,-.57,-.56,-.62,-.66,-.79,-.66,-.36,-.04,.16,.27,.50,.71,.90,1.02,1.03,.96,.71,.52,.27,.33,.18,-.07,-.44,-.45,-.20,.03,.04,-.11,.06,.25,.50,.48,.56,.77,.74,.63,.68,.59,.78,.52,.56,.41,.35,.01,-.27,-.48,-.48,-.67,-.83,-.73,-.52,-.40,-.44,-.50,-.48,-.58,-.76,-.78,-.88,-.72,-.92,-1.11,-1.44,-1.59,-1.51,-1.17,-.81,-.57,-.51,-.49,-.47,-.55,-.52,-.43,-.39,-.37,-.39,-.27,-.06,.26,.63,.72,.82,.96,1.03,1.12,1.15,1.39,1.62,1.69,1.59,1.17,.84,.57,.49,.43,.32,.28,.30,.36,.56,.60,.64,.48,.39,.24,.02,-.19,-.23,-.04,.11,.23,.14,.02,.03,.06,.17,.04,.00,.01,.15,.19,.08,-.07,-.07,.00,.03,.01,.05,.22,.22,.08,-.20,-.32,-.22,-.11,-.05,-.16,-.17,-.15,-.20,-.19,-.13,.00,-.10,-.16,-.25,-.25,-.32,-.33,-.17,.01,.13,.12,.45,.76,1.09,1.09,1.13,1.19,1.13,.95,.52,.06,-.35,-.60,-.66,-.67,-.70,-.72,-.80,-.79,-.75,-.51,-.25,-.04,.16,.47,.79,1.10,1.27,1.55,1.70,1.82,1.60,1.24,.95,.76,.43,.24,.18,.25,.13,-.09,-.12,-.23,-.35,-.46,-.48,-.50,-.37,-.15,.05,-.02,-.26,-.40,-.40,-.36,-.42,-.62,-.73,-.63,-.48,-.10,.17,.44,.38,.34,.50,.66,.93,.98,.98,.77,.69,.62,.48,.37,.41,.61,.71,.81,.71,.46,.23,.23,.28,.11,-.26,-.55,-.72,-.69,-.72,-.78,-1.10,-1.29,-1.36,-1.08,-.81,-.72,-.69,-.68,-.60,-.68,-.78,-.86,-.78,-.57,-.27,.04,.25,.48,.70,1.00,1.26,1.49,1.69,1.84,1.77,1.55,1.13,.56,-.03,-.51,-.80,-.99,-1.11,-1.26,-1.58,-1.89,-2.04,-1.87,-1.59,-1.24,-.99,-.71,-.64,-.46,-.40,-.47,-.69,-.88,-.71,-.56,-.55,-.61,-.66,-.80,-.92,-1.08,-1.12,-1.29,-1.32,-1.47,-1.58,-1.49,-1.11,-.65,-.45,-.23,.00,.23,.40,.60,.79,.81,.84,.71,.66,.33,.26,.26,.46,.39,.35,.45,.68,.84,.82,.71,.52,.17,-.06,-.28,-.24,-.37,-.37,-.44,-.27,-.07,.11,.19,.21,.29,.32,.29,.14,.09,.22,.34,.47,.50,.64,.62,.47,.35,.34,.45,.40,.18,-.06,-.17,-.07,.08,-.05,-.27,-.42,-.41,-.27,-.28,-.27,-.28,-.23,-.08,-.16,-.19,-.14,-.05,.02,.07,.34,.65,.73,.78,.99,1.45,1.82,2.03,2.12,2.14,1.91,1.52,1.23,.95,.62,.25,-.06,-.43,-.76,-.96,-.89,-.63,-.51,-.38,-.47,-.55,-.52,-.39,-.22,-.32,-.62,-.95,-1.06,-1.01,-.86,-.85,-.80,-.79,-.60,-.44,-.33,-.31,-.30,-.28,-.36,-.40,-.38,-.25,-.17,-.09,.02,.24,.46,.64,.86,1.06,1.21,1.18,1.13,1.02,.94,.95,1.11,1.30,1.46,1.49,1.41,1.20,1.00,.63,.37,-.03,-.45,-.99,-1.30,-1.30,-1.14,-1.27,-1.54,-1.81,-1.85,-1.64,-1.38,-1.09,-.85,-.61,-.40,-.37,-.36,-.33,-.25,-.12,-.04,.18,.19,.30,.27,.25,.25,.26,.32,.31,.27,.31,.34,.35,.26,.23,.29,.49,.63,.77,.67,.72,.83,1.18,1.43,1.54,1.50,1.40,1.30,1.08,.72,.35,.08,-.15,-.22,-.24,-.05,.13,.31,.50,.73,.76,.56,.28,.22,.20,.20,.20,.19,.07,.00,.04,.17,.25,.23,.30,.30,.47,.66,.93,.97,.88,.65,.46,.19,.03,-.11,-.30,-.55,-.81,-.97,-1.05,-1.01,-.88,-.70,-.52,-.36,-.25,-.24,-.22,-.27,-.30,-.33,-.39,-.41,-.41,-.26,-.03,.30,.71,1.13,1.48,1.79,2.04,2.24,2.34,2.37,2.22,1.91,1.40,1.03,.40,-.08,-.63,-.83,-1.02,-1.12,-1.31,-1.47,-1.51,-1.25,-.93,-.80,-.79,-.84,-.90,-.94,-1.00,-1.13,-1.35,-1.53,-1.47,-1.26,-.98,-.81,-.67,-.62,-.48,-.40,-.42,-.54,-.76,-.78,-.76,-.54,-.43,-.29,-.19,-.08,-.05,-.13,-.15,-.26,-.33,-.32,-.15,.07,.11,.15,.30,.45,.57,.63,.78,.99,1.19,1.08,.90,.59,.38,-.01,-.18,-.13,.09,.14,.23,.23,.29,.29,.34,.27,.19,.10,.12,.22,.39,.54,.58,.61,.64,.71,.62,.55,.40,.37,.27,.09,-.04,-.14,-.11,-.27,-.57,-.82,-.86,-.80,-.63,-.45,-.19,-.05,.12,.33,.54,.71,.88,.88,.62,.19,-.12,-.32,-.34,-.41,-.49,-.77,-1.05,-1.38,-1.57,-1.72,-1.76,-1.61,-1.37,-1.05,-.85,-.56,-.33,-.20,-.25,-.36,-.57,-.79,-.89,-.84,-.63,-.35,.03,.34,.50,.56,.66,.92,1.31,1.50,1.47,1.21,.88,.38,-.16,-.66,-.98,-1.24,-1.43,-1.54,-1.57,-1.48,-1.29,-1.06,-.85,-.68,-.50,-.34,-.37,-.50,-.76,-.94,-1.02,-.92,-.71,-.56,-.44,-.35,-.18,.03,.28,.39,.37,.28,.13,-.03,-.24,-.28,-.23,-.20,-.30,-.38,-.45,-.34,-.32,-.14,-.12,-.11,-.24,-.21,-.02,.25,.35,.22,.07,.07,.24,.51,.70,.80,.73,.65,.72,.86,1.04,1.19,1.44,1.73,2.02,2.28,2.45,2.59,2.50,2.21,1.69,1.11,.57,.09,-.19,-.34,-.42,-.51,-.49,-.37,-.08,.08,.27,.32,.35,.32,.14,-.07,-.23,-.44,-.61,-.76,-.71,-.67,-.55,-.35,-.07,.13,.20,.30,.52,.82,1.04,1.05,.99,.94,.87,.82,.71,.59,.38,.20,.31,.51,.72,.75,.71,.66,.57,.33,.04,-.18,-.29,-.43,-.77,-1.00,-1.11,-1.06,-.99,-.85,-.74,-.56,-.40,-.31,-.35,-.46,-.64,-.77,-.91,-.83,-.76,-.68,-.77,-.86,-.83,-.73,-.70,-.78,-.87,-.89,-.82,-.70,-.55,-.33,-.11,.19,.46,.73,1.00,1.25,1.50,1.74,1.90,1.99,1.84,1.53,1.18,.77,.43,.18,.06,-.04,-.12,-.19,-.29,-.43,-.46,-.22,-.08,.02,-.04,-.02,-.11,-.26,-.43,-.57,-.61,-.60,-.39,-.21,.11,.46,.95,1.39,1.80,2.16,2.51,2.73];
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

// ═════════════════════════ 사실적으로 보기: 물결치는 바다, 사진 재질의 땅, 부피감 있는 구름 ═════════════════════════
const QS = new URLSearchParams(location.search);
let LOOK = QS.get("look") === "flat" ? "flat" : "real", SSTV = false;   // SSTV: 바다 윗면을 수온 색으로
const REAL = () => LOOK === "real";
const SUN = new V(0.4, -0.7, 1).normalize();
const BT = {}; const btex = (f) => BT[f] || (BT[f] = new B.Texture(`textures/${f}.jpg`, scene));
const VSR = `precision highp float; attribute vec3 position; attribute vec3 normal; attribute vec2 uv; attribute vec4 color; uniform mat4 world; uniform mat4 worldViewProjection;
varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vL; varying vec4 vC;
void main(){ vec4 w = world * vec4(position, 1.0); vP = w.xyz; vN = normalize((world * vec4(normal, 0.0)).xyz); vUV = uv; vL = position; vC = color; gl_Position = worldViewProjection * vec4(position, 1.0); }`;
for (const n of ["eSea", "eDeep", "eLand", "eCloud", "eAtm"]) B.Effect.ShadersStore[n + "VertexShader"] = VSR;
// 바다 윗면: 잔물결 노멀, 프레넬 하늘 반사, 햇빛 반짝임. tMap = 지도 + 수온 색(알파가 낮으면 육지)
B.Effect.ShadersStore.eSeaFragmentShader = `precision highp float; varying vec3 vP; varying vec2 vUV; uniform sampler2D tMap; uniform vec3 cam; uniform vec3 sun; uniform float t; uniform float sst; uniform float flow; uniform float sc;
float w(vec2 p){ p.x += t * flow * 0.55; p += 0.45 * vec2(sin(p.y * 0.63 + t * 0.21) + 0.5 * sin(p.y * 1.9 + p.x * 0.4), cos(p.x * 0.57 - t * 0.17) + 0.5 * sin(p.x * 1.7 - p.y * 0.6)); p *= 1.5; return sin(p.x * 2.1 + t * 1.1) + sin(p.y * 2.7 - t * 0.9) + 0.6 * sin((p.x + p.y) * 4.3 + t * 1.7) + 0.4 * sin((p.x * 1.3 - p.y * 2.2) * 5.1 - t * 2.1) + 0.25 * sin(p.x * 11.0 + p.y * 9.0 + t * 2.9) + 0.15 * sin(p.x * 23.0 - p.y * 19.0 - t * 3.6); }
void main(){ vec4 m = texture2D(tMap, vUV);
  if (m.a < 0.8) { gl_FragColor = vec4(m.rgb * 0.95, 1.0); return; }
  vec2 p = vP.xz / sc; float e = 0.03; float hx = w(p + vec2(e, 0.0)) - w(p - vec2(e, 0.0)), hz = w(p + vec2(0.0, e)) - w(p - vec2(0.0, e));
  vec3 n = normalize(vec3(-hx * 0.2, 1.0, -hz * 0.2)); vec3 V = normalize(cam - vP); if (V.y < 0.0) n.y = -n.y;
  float f = 0.04 + 0.96 * pow(1.0 - max(dot(n, V), 0.0), 4.0); vec3 R = reflect(-V, n);
  vec3 sky = mix(vec3(0.42, 0.58, 0.8), vec3(0.85, 0.92, 1.0), clamp(abs(R.y), 0.0, 1.0)); float sp = pow(max(dot(reflect(sun, n), V), 0.0), 90.0);
  float warm = smoothstep(-0.35, 0.55, m.r - m.b);
  vec3 nat = mix(vec3(0.015, 0.11, 0.3), vec3(0.04, 0.4, 0.5), warm) * (0.9 + 0.1 * n.x * 4.0);
  vec3 base = mix(nat, m.rgb * (0.92 + 0.3 * (n.x + n.z)), sst); float k = 1.0 - 0.65 * sst;
  gl_FragColor = vec4(mix(base, sky, f * k) + vec3(1.0, 0.96, 0.82) * sp * 0.75 * k, mix(0.84, 0.97, max(f, sst))); }`;
// 단면 앞의 물속 느낌: 빛줄기, 부유물, 깊을수록 어두워짐, 동쪽 끝의 용승 흐름
B.Effect.ShadersStore.eDeepFragmentShader = `precision highp float; varying vec2 vUV; uniform float t; uniform float upw;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ float d = 1.0 - vUV.y;
  float sh = pow(0.5 + 0.5 * sin(vUV.x * 46.0 + d * 7.0 + sin(vUV.x * 13.0 + t * 0.35) * 2.2 + t * 0.2), 7.0) * (1.0 - smoothstep(0.0, 0.7, d)) * 0.26;
  vec2 g = vec2(vUV.x * 190.0 + sin(vUV.y * 9.0 + t * 0.2), vUV.y * 30.0 + t * 0.07); vec2 id = floor(g); float h = hash(id);
  float sn = step(0.9, h) * smoothstep(0.22, 0.0, length(fract(g) - 0.5 + vec2(h - 0.95, hash(id + 3.0) - 0.5) * 0.5)) * 0.5;
  float px = smoothstep(0.9, 0.975, vUV.x) * (1.0 - smoothstep(0.985, 1.0, vUV.x)) * smoothstep(0.98, 0.7, d) * smoothstep(0.0, 0.12, d);
  float st = pow(0.5 + 0.5 * sin(vUV.y * 42.0 - t * 4.0 + sin(vUV.x * 160.0) * 2.5), 2.0); float pl = px * clamp(upw, 0.0, 1.6) * (0.2 + 0.5 * st);
  float dark = 0.34 * d; vec3 col = vec3(0.75, 0.95, 1.0) * sh + vec3(0.92) * sn + vec3(0.5, 0.85, 1.0) * pl; float a = sh + sn + pl + dark;
  gl_FragColor = vec4(col / max(a, 0.001), clamp(a, 0.0, 0.85)); }`;
// 땅: 높이·기울기에 따라 풀·흙·모래·암석·눈. color.r = 숲(1)·해안 사막(0). dry = 숲이 메마름, wet = 사막에 풀이 돋음
B.Effect.ShadersStore.eLandFragmentShader = `precision highp float; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec4 vC;
uniform sampler2D tGrass; uniform sampler2D tSoil; uniform sampler2D tRock; uniform sampler2D tSand; uniform vec3 sun; uniform float dry; uniform float wet; uniform float sc;
void main(){ vec3 N = normalize(vN); float sl = 1.0 - abs(N.y); float h = vL.y; vec3 q = vP / sc; vec2 st = (sl > 0.75 ? (abs(N.z) > abs(N.x) ? q.xy : q.zy) : q.xz) * 0.42;
  vec3 g = texture2D(tGrass, st).rgb, s = texture2D(tSoil, st).rgb * 1.15, r = texture2D(tRock, st * 0.8).rgb * 1.05, sd = texture2D(tSand, st).rgb;
  vec3 forest = mix(g * vec3(0.62, 1.2, 0.5), g * vec3(1.25, 1.05, 0.45) * 0.8 + s * 0.25, dry);
  vec3 desert = mix(sd * vec3(1.0, 0.93, 0.8), g * vec3(0.75, 1.0, 0.5), wet * 0.75);
  vec3 c = mix(desert, forest, vC.r);
  c = mix(c, r, clamp(smoothstep(0.75, 1.3, h) + smoothstep(0.3, 0.55, sl), 0.0, 1.0));
  c = mix(c, vec3(0.95, 0.97, 1.0), smoothstep(1.75, 2.05, h) * (1.0 - smoothstep(0.55, 0.9, sl)));
  if (h < 0.02) c = r * (0.82 + 0.18 * sin(h * 11.0 + texture2D(tSoil, st * 0.3).r * 5.0)) * mix(vec3(1.0), vec3(0.72, 0.6, 0.5), smoothstep(-1.0, -4.5, h));
  float d = max(dot(N, -sun), 0.0); gl_FragColor = vec4(c * (0.72 + 0.25 * N.y + 0.95 * d), 1.0); }`;
// 구름: 가장자리가 흐려지는 공 여러 개를 겹친다. 아래는 어둡고 위는 밝다.
B.Effect.ShadersStore.eCloudFragmentShader = `precision highp float; varying vec3 vP; varying vec3 vN; varying vec3 vL; uniform vec3 cam; uniform vec3 sun; uniform vec3 tint; uniform float dark; uniform float y0; uniform float y1; uniform float al;
void main(){ vec3 N = normalize(vN), V = normalize(cam - vP); float rim = pow(max(dot(N, V), 0.0), 1.7); float up = clamp((vL.y - y0) / (y1 - y0), 0.0, 1.0);
  vec3 c = mix(vec3(0.4, 0.44, 0.54) * (1.0 - 0.5 * dark), vec3(1.0), smoothstep(0.0, 0.65, up)); c *= 0.84 + 0.2 * max(dot(N, -sun), 0.0) + 0.1 * N.y;
  gl_FragColor = vec4(c * tint, rim * al); }`;
B.Effect.ShadersStore.eAtmFragmentShader = `precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 cam;
void main(){ float k = 1.0 - abs(dot(normalize(vN), normalize(cam - vP))); float a = pow(k, 2.6) * (1.0 - smoothstep(0.93, 1.0, k)); gl_FragColor = vec4(vec3(0.4, 0.68, 1.0), a * 0.85); }`;
function atmMat() { const m = new B.ShaderMaterial("eAtm", scene, "eAtm", { attributes: ["position", "normal"], uniforms: ["world", "worldViewProjection", "cam"], needAlphaBlending: true }); m.disableDepthWrite = true; trash.push(m); return m; }
function seaMat(dt) {
  const m = new B.ShaderMaterial("eSea", scene, "eSea", { attributes: ["position", "normal", "uv"], uniforms: ["world", "worldViewProjection", "cam", "sun", "t", "sst", "flow", "sc"], samplers: ["tMap"], needAlphaBlending: true });
  m.setTexture("tMap", dt); m.setVector3("sun", SUN); m.backFaceCulling = false; trash.push(m, dt); return m;
}
function deepMat() { const m = new B.ShaderMaterial("eDeep", scene, "eDeep", { attributes: ["position", "normal", "uv"], uniforms: ["world", "worldViewProjection", "t", "upw"], needAlphaBlending: true }); m.backFaceCulling = false; m.disableDepthWrite = true; trash.push(m); return m; }
function landMat(sc) {
  const m = new B.ShaderMaterial("eLand", scene, "eLand", { attributes: ["position", "normal", "uv", "color"], uniforms: ["world", "worldViewProjection", "sun", "dry", "wet", "sc"], samplers: ["tGrass", "tSoil", "tRock", "tSand"] });
  m.setTexture("tGrass", btex("ph_aerial_grass_rock")); m.setTexture("tSoil", btex("ph_dirt")); m.setTexture("tRock", btex("ph_aerial_rocks_02")); m.setTexture("tSand", btex("ph_aerial_sand"));
  m.setVector3("sun", SUN); m.setFloat("sc", sc); m.setFloat("dry", 0); m.setFloat("wet", 0); m.backFaceCulling = false; trash.push(m); return m;
}
function cloudMat(tint, y0, y1, al = 0.92) {
  const m = new B.ShaderMaterial("eCloud", scene, "eCloud", { attributes: ["position", "normal"], uniforms: ["world", "worldViewProjection", "cam", "sun", "tint", "dark", "y0", "y1", "al"], needAlphaBlending: true });
  m.setVector3("sun", SUN); m.setColor3("tint", C3.FromHexString(tint)); m.setFloat("dark", 0.5); m.setFloat("y0", y0); m.setFloat("y1", y1); m.setFloat("al", al); m.disableDepthWrite = true; trash.push(m); return m;
}
// 땅 모양: 가장자리에 아래로 내려가는 벽(단면)을 붙인 격자
function terrain(x0, x1, hf, forest, nx = 22, nz = 44) {
  const pos = [], col = [], uv = [], idx = [], W = nx + 3, X = (i) => x0 + ((x1 - x0) * clamp(i - 1, 0, nx)) / nx, Z = (j) => -ZW + (2 * ZW * clamp(j - 1, 0, nz)) / nz;
  for (let j = 0; j <= nz + 2; j++) for (let i = 0; i <= nx + 2; i++) {
    const x = X(i), z = Z(j), edge = i === 0 || j === 0 || i === nx + 2 || j === nz + 2;
    pos.push(x, edge ? -HO : hf(x, z), z); const f = forest(x, z); col.push(f, 0, 0, 1); uv.push(i / W, j / (nz + 2));
  }
  for (let j = 0; j < nz + 2; j++) for (let i = 0; i < nx + 2; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; idx.push(a, c, b, b, c, d); }
  const nor = []; B.VertexData.ComputeNormals(pos, idx, nor); const m = new B.Mesh("land", scene), vd = new B.VertexData(); vd.positions = pos; vd.indices = idx; vd.normals = nor; vd.colors = col; vd.uvs = uv; vd.applyToMesh(m); return m;
}
const EW = 3.2, WW = 2.6;
const hEast = (x, z) => { const u = (x - XW) / EW, rg = Math.exp(-(((u - 0.52) / 0.2) ** 2)); return 0.1 + 0.06 * Math.sin(z * 3.1 + x * 2) + 2.35 * rg * (0.74 + 0.2 * Math.sin(z * 1.7 + 1) + 0.13 * Math.sin(z * 4.3 + u * 5) + 0.08 * Math.sin(z * 9.1)) + 0.3 * smooth(0.6, 1, u); };
const hWest = (x, z) => { const u = (-XW - x) / WW; return 0.1 + 0.72 * Math.pow(Math.sin(Math.PI * clamp(u * 0.95 + 0.04)), 0.7) * (0.5 + 0.32 * Math.sin(z * 1.3 + u * 3) + 0.18 * Math.sin(z * 3.7 + 2)) + 0.05 * Math.sin(z * 7 + x * 5); };
function skyTex() {
  const dt = new B.DynamicTexture("sky", { width: 8, height: 256 }, scene, true), g = dt.getContext(), gr = g.createLinearGradient(0, 256, 0, 0);
  gr.addColorStop(0, "rgba(200,222,242,.5)"); gr.addColorStop(0.3, "rgba(120,170,230,.34)"); gr.addColorStop(0.75, "rgba(50,90,170,.2)"); gr.addColorStop(1, "rgba(14,26,70,.06)");
  g.fillStyle = gr; g.fillRect(0, 0, 8, 256); dt.update(); return dt;
}
function puffs(list, root, mat, info) {
  const parts = list.map(([x, y, z, d, sy]) => { const s = B.MeshBuilder.CreateSphere("cl", { diameter: d, segments: 10 }, scene); s.position.set(x, y, z); s.scaling.y = sy || 1; return s; });
  const m = B.Mesh.MergeMeshes(parts, true); m.material = mat; m.parent = root; if (info) m.metadata = { info }; else m.isPickable = false; return m;
}
function realCloudParts() {   // 적란운: 어두운 밑면, 솟는 탑, 넓게 퍼진 모루
  const L = [[0, 2.9, 0, 2.6, 0.55], [-1.1, 2.8, 0.3, 1.8, 0.6], [1.1, 2.85, -0.2, 1.9, 0.6], [0, 3.7, 0, 2.0], [-0.5, 4.5, 0.2, 1.7], [0.45, 4.3, -0.3, 1.6], [0, 5.2, 0, 1.5], [0, 5.95, 0, 3.4, 0.3], [-1.2, 5.9, 0.2, 2.0, 0.3], [1.3, 5.92, -0.1, 2.1, 0.3]];
  const s0 = seed; seed = 77;
  for (let k = 0; k < 30; k++) { const y = rr(2.7, 5.6), w = y < 3.3 ? 1.5 : y > 5.1 ? 0.9 : 0.75; L.push([rr(-w, w), y, rr(-w, w) * 0.8, rr(0.8, 1.5), rr(0.75, 1)]); }
  for (let k = 0; k < 10; k++) L.push([rr(-2.2, 2.2), rr(5.85, 6.1), rr(-1.3, 1.3), rr(1.1, 1.9), 0.32]);
  seed = s0; return L;
}
function lookCard(sea) {
  return `<div class="opts"><span class="lab">겉모습</span><button type="button" id="lkR" class="${REAL() ? "on" : ""}">사실적으로</button><button type="button" id="lkF" class="${REAL() ? "" : "on"}">구분 색으로</button></div>`
    + (sea && REAL() ? `<div class="opts"><span class="lab">바다 윗면</span><button type="button" id="svR" class="${SSTV ? "" : "on"}">실제처럼</button><button type="button" id="svT" class="${SSTV ? "on" : ""}">수온 색</button></div>` : "");
}
function bindLook() {
  const set = (l) => { if (LOOK === l) return; LOOK = l; const loop = tab.noTL, pl = TL.playing; openTab(tabK, true); if (loop || pl) setPlay(true); };
  if ($("lkR")) { $("lkR").onclick = () => set("real"); $("lkF").onclick = () => set("flat"); }
  const sv = (v) => { SSTV = v; if ($("svR")) { $("svR").classList.toggle("on", !v); $("svT").classList.toggle("on", v); } };
  if ($("svR")) { $("svR").onclick = () => sv(false); $("svT").onclick = () => sv(true); }
}

// ───────── 공용 조작판 ─────────
const PRE = [[-1.5, "라니냐"], [0, "평상시"], [1.2, "엘니뇨"], [2.4, "강한 엘니뇨"]];
function ctrlCard(sea) {
  return `<section class="card"><h3>상태 고르기</h3>${lookCard(sea)}<div class="opts" id="stB">${PRE.map((p) => `<button type="button" data-a="${p[0]}">${p[1]}</button>`).join("")}</div>
    <div class="sl"><span>Niño 3.4 해역 수온 편차</span><b id="aV"></b></div>
    <input type="range" id="aS" min="-2" max="2.5" step="0.05" value="${SEL.a}" aria-label="Niño 3.4 수온 편차">
    <div class="slx"><span>−2 ℃ (라니냐)</span><span>+2.5 ℃ (엘니뇨)</span></div>
    <p style="font-size:12.5px">Niño 3.4 해역은 적도 중앙 태평양(5°S~5°N, 170°W~120°W, 지도 위 흰 네모)이다. 이곳 수온이 평년보다 얼마나 높은지로 엘니뇨·라니냐를 판정한다.</p></section>`;
}
function syncCtrl() {
  if (!$("aS")) return; $("aS").value = SEL.a; const k = catOf(SEL.a);
  $("aV").innerHTML = `<span style="color:${CATC[k]}">${sgn(SEL.a, 2)} ℃ · ${CATN[k]}</span>`;
  $("stB").querySelectorAll("button").forEach((b) => b.classList.toggle("on", Math.abs(+b.dataset.a - SEL.a) < 0.03));
}
function bindCtrl() {
  const set = (a) => { SEL.a = a; syncCtrl(); };
  $("aS").oninput = (e) => set(+e.target.value); $("stB").querySelectorAll("button").forEach((b) => (b.onclick = () => set(+b.dataset.a))); syncCtrl(); bindLook();
}
const capOf = (a) => { const k = catOf(a); return `<span class="st" style="color:${CATC[k]}">${CATN[k]} <small style="font-weight:400;color:#a9b9cc">(Niño 3.4 편차 ${sgn(a, 1)} ℃)</small></span>${CAPS[k]}`; };
const ONE = [{ t0: 0, n: "", d: "" }];
const lg = (a) => `<div class="legend">${a.map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>`;
const tscale = `<div class="scale" style="background:${TGRAD}"></div><div class="sl2"><span>10 ℃</span><span>15</span><span>20</span><span>25</span><span>30 ℃</span></div>`;

// ═════════════════════════ ① 평상시·엘니뇨·라니냐 ═════════════════════════
let B1 = null, gKey = "";
function buildMain() { fresh(); B1 = new Block({ full: true, a: SEL.a }); blockTags(B1); gKey = ""; }
function updMain(t, dt) { B1.tgt = SEL.a; B1.step(dt); refreshTags(B1); }
function statsHtml(b) {
  const o = b.o, tw = Math.round(b.trade0 * 100);
  const S = (l, v, c) => `<div><small>${l}</small><b${c ? ` style="color:${c}"` : ""}>${v}</b></div>`;
  return S("무역풍 세기", Math.max(0, tw) + " %") + S("상승 기류 위치", lonName(o.xc)) + S("타히티 − 다윈 기압", sgn(o.tah - o.dar, 1) + " hPa")
    + S("표층 수온 · 동(90°W)", Ts(o, 0.9375).toFixed(1) + " ℃", "#ffb07a") + S("표층 수온 · 서(150°E)", Ts(o, 0.1875).toFixed(1) + " ℃") + S("해수면 높이 차(서−동)", Math.round(o.dH) + " cm")
    + S("수온 약층 · 동(90°W)", Math.round(Zt(o, 0.9375)) + " m", "#7fe7ff") + S("수온 약층 · 서(160°E)", Math.round(Zt(o, 0.25)) + " m") + S("용승 · 영양염", Math.round(Math.max(0, o.Bo) * 100) + " % · " + Math.round(o.nut * 100));
}
function profGraph(b) {
  const cv = $("graph"); if (!cv) return; const key = b.cur.toFixed(3); if (key === gKey) return; gKey = key;
  const g = cv.getContext("2d"), W = cv.width, H = cv.height, o = b.o, n = derive(0); g.clearRect(0, 0, W, H);
  const xt = [[120, "120°E"], [150, "150°E"], [180, "180°"], [210, "150°W"], [240, "120°W"], [270, "90°W"]];
  g.fillStyle = "#eef4fb"; g.font = "700 22px 'Noto Sans KR', sans-serif"; g.fillText("표층 수온 (℃)", 70, 28);
  let a = axes(g, W, H, 70, W - 20, 44, 230, 120, 280, 18, 32, xt, [20, 24, 28, 32]);
  g.setLineDash([9, 7]); curve(g, (L) => Ts(n, (L - 120) / 160), 120, 280, a.X, a.Y, "#8fa3b8", 2.5); g.setLineDash([]);
  curve(g, (L) => Ts(o, (L - 120) / 160), 120, 280, a.X, a.Y, "#ff9a5a", 4.5);
  g.fillStyle = "#eef4fb"; g.font = "700 22px 'Noto Sans KR', sans-serif"; g.fillText("수온 약층의 깊이 (m)", 70, 318);
  a = axes(g, W, H, 70, W - 20, 334, 520, 120, 280, 250, 0, xt, [0, 50, 100, 150, 200, 250]);
  g.setLineDash([9, 7]); curve(g, (L) => Zt(n, (L - 120) / 160), 120, 280, a.X, a.Y, "#8fa3b8", 2.5); g.setLineDash([]);
  curve(g, (L) => Zt(o, (L - 120) / 160), 120, 280, a.X, a.Y, "#7fe7ff", 4.5);
  g.fillStyle = "#7fe7ff"; g.beginPath(); g.arc(a.X(270), a.Y(Zt(o, 0.9375)), 8, 0, 7); g.fill();
  g.font = "700 22px 'Noto Sans KR', sans-serif"; g.textAlign = "right"; g.fillText(Math.round(Zt(o, 0.9375)) + " m", a.X(270) - 14, a.Y(Zt(o, 0.9375)) + (Zt(o, 0.9375) > 200 ? -12 : 30)); g.textAlign = "left";
  g.font = "20px 'Noto Sans KR', sans-serif"; g.fillStyle = "#8fa3b8"; g.fillText("- - -  평상시", W - 170, 28); g.fillText("- - -  평상시", W - 170, 318);
}

// ═════════════════════════ ② 나란히 비교 ═════════════════════════
const CMP = [[-1.5, 8.6], [0, 0.6], [2.0, -7.4]]; let CB = [];
function buildCmp() {
  fresh(); CB = CMP.map(([a, y]) => new Block({ a, s: 0.55, pos: v3(0, y, 0) }));
  CB.forEach((b, i) => {
    const k = [0, 1, 2][i], W = (x, y, z) => b.W3(x, y, z);
    tag(`<span style="color:${CATC[k]}">${CATN[k]}</span> (${sgn(b.cur, 1)} ℃)`, W(-XW - 4.5, 3.2, -ZW), "big");
    tag(`동태평양 수온 약층 ${Math.round(Zt(b.o, 0.9375))} m`, W(XW - 4, -Zt(b.o, xiOf(XW - 4)) / MPU - 0.9, -ZW - 0.2), "hot");
    tag(`서 ${Math.round(Zt(b.o, 0.25))} m`, W(-XW + 3, -Zt(b.o, xiOf(-XW + 3)) / MPU - 0.8, -ZW - 0.2), "val");
    tag("상승", () => W(lonX(b.o.xc), 6.6, 0.6), "val"); if (i === 1) { tag("인도네시아", W(-XW - 0.6, 1.2, 2), "dim"); tag("남아메리카", W(XW + 0.8, 2.2, 2), "dim"); tag("무역풍 →서쪽", W(lonX(232), 1.9, -ZW + 1.3), "na"); }
  });
}
function updCmp(t, dt) { CB.forEach((b) => b.step(dt)); }
function tradePct(a) { const F = new Float32Array(NG), W = new Float32Array(NG), o = derive(a); airField(o, F, W); return Math.max(0, Math.round((tradeOf(o, F) / TRADE0) * 100)); }
function cmpTable() {
  const A = CMP.map((c) => derive(c[0])), row = (h, f, cls) => `<tr><th>${h}</th>${A.map((o, i) => `<td${cls ? ` class="${cls[i]}"` : ""}>${f(o, i)}</td>`).join("")}</tr>`;
  return `<table class="cmp pt cq"><tr><th></th><th style="color:${CATC[0]}">라니냐</th><th>평상시</th><th style="color:${CATC[2]}">엘니뇨</th></tr>`
    + row("무역풍", (o) => ["강함", "보통", "약함"][A.indexOf(o)] + `<br><small>${tradePct(o.a)} %</small>`)
    + row("상승 기류(비구름)", (o) => lonName(o.xc) + `<br><small>${["서쪽 끝", "서태평양", "중앙 태평양"][A.indexOf(o)]}</small>`)
    + row("서태평양<br><small>(인도네시아·호주)</small>", (o, i) => ["기압 더 낮음<br>비 더 많음·홍수", "저기압<br>비 많음", "기압 높아짐<br>가뭄·산불"][i])
    + row("동태평양<br><small>(페루·에콰도르)</small>", (o, i) => ["기압 더 높음<br>더 건조", "고기압<br>건조", "기압 낮아짐<br>큰비·홍수"][i])
    + row("타히티 − 다윈 기압", (o) => sgn(o.tah - o.dar, 1) + " hPa")
    + row("동태평양 표층 수온", (o) => Ts(o, 0.9375).toFixed(1) + " ℃")
    + row("<b>동태평양 수온 약층</b>", (o) => `<b>${Math.round(Zt(o, 0.9375))} m</b>`, ["b", "", "a"])
    + row("서태평양 수온 약층", (o) => Math.round(Zt(o, 0.25)) + " m")
    + row("수온 약층의 기울기", (o, i) => ["더 가파름", "서쪽으로 깊어짐", "완만함"][i])
    + row("해수면 높이 차(서−동)", (o) => Math.round(o.dH) + " cm")
    + row("페루 연안 용승", (o, i) => ["강함", "보통", "약함"][i] + `<br><small>${Math.round(Math.max(0, o.Bo) * 100)} %</small>`)
    + row("영양염·어획", (o, i) => ["많음", "보통", "크게 줄어듦"][i]) + `</table>`;
}

// ═════════════════════════ ③ 세계에 미치는 영향 ═════════════════════════
const GR = 8, D2R = Math.PI / 180;
const ll = (lon, lat, r = GR) => new V(r * Math.cos(lat * D2R) * Math.cos(lon * D2R), r * Math.sin(lat * D2R), r * Math.cos(lat * D2R) * Math.sin(lon * D2R));
const TYP = { dry: ["가뭄", "#f0a63a"], wet: ["큰비·홍수", "#3fd07a"], warm: ["따뜻한 겨울", "#ff7ab8"], cool: ["추운 겨울", "#b79cff"] };
const REG = [
  [118, -3, 17, 8, "인도네시아·필리핀", "dry", "wet", "평상시 비가 가장 많은 곳이다. 엘니뇨 때는 상승 기류가 동쪽으로 옮겨 가 <b>가뭄과 산불</b>(1997년 인도네시아 대형 산불과 연무)이 나고, 라니냐 때는 비가 더 많아진다."],
  [142, -23, 13, 10, "오스트레일리아 북·동부", "dry", "wet", "엘니뇨 때 <b>가뭄과 산불</b>(1982~83년 가뭄과 큰 산불)이 잦다. 라니냐 때는 <b>홍수</b>가 난다(2010~11년 퀸즐랜드 대홍수)."],
  [78, 21, 9, 9, "인도", "dry", "wet", "엘니뇨가 발달하는 여름에는 <b>여름 몬순(계절풍) 비가 줄어드는</b> 경향이 있다. 라니냐 때는 몬순 비가 많아지는 경향이 있다."],
  [27, -23, 10, 8, "아프리카 남부", "dry", "wet", "엘니뇨 때 남반구 여름(12~2월)에 비가 줄어 가뭄이 들기 쉽다. 라니냐 때는 비가 많아진다."],
  [38, 0, 7, 7, "아프리카 동부", "wet", "dry", "엘니뇨 때 10~12월 우기에 비가 많아지고, 라니냐 때는 가뭄이 들기 쉽다."],
  [-57, -3, 13, 7, "브라질 북부(아마존)", "dry", "wet", "엘니뇨 때 아마존과 브라질 북동부에 <b>가뭄</b>이 든다. 라니냐 때는 비가 많아진다."],
  [-80, -5, 5, 7, "페루·에콰도르", "wet", "dry", "평상시에는 찬 바다 옆이라 사막에 가깝다. 엘니뇨 때 앞바다가 따뜻해져 <b>큰비와 홍수·산사태</b>가 나고, 용승이 약해져 <b>멸치 어획이 급감</b>한다(1972~73년 페루 멸치 어업 붕괴)."],
  [-57, -30, 7, 6, "남아메리카 남동부", "wet", "dry", "브라질 남부·우루과이·아르헨티나 북부는 엘니뇨 때 비가 많고, 라니냐 때는 <b>가뭄</b>으로 농작물 피해가 난다."],
  [-97, 31, 15, 5, "미국 남부", "wet", "dry", "엘니뇨 겨울에는 제트 기류가 남쪽으로 내려와 비가 많고 서늘하다. 라니냐 겨울에는 건조하고 따뜻하다."],
  [-118, 54, 18, 8, "캐나다 서부·알래스카", "warm", "cool", "엘니뇨 겨울에는 평년보다 따뜻하고, 라니냐 겨울에는 평년보다 춥다."],
  [-170, 0, 22, 5, "중앙 태평양의 섬", "wet", "dry", "엘니뇨 때 비구름이 이곳으로 옮겨 와 비가 크게 늘어난다. 라니냐 때는 가뭄이 든다."],
  [130, 36, 6, 5, "한국·일본", "warm", "cool", "엘니뇨가 발달한 겨울에 우리나라는 <b>기온이 평년보다 높고 강수량이 많은 경향</b>, 라니냐 겨울에는 기온이 낮고 강수량이 적은 경향이 있다. 다만 중위도는 다른 요인의 영향도 커서 해마다 다르다."],
];
let GL = null, GL0 = null;
function buildGlobe() {
  fresh(); const nx = 96, ny = 48, pos = [], uv = [], nor = [], idx = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const p = ll(-180 + (360 * i) / nx, -90 + (180 * j) / ny, 1); pos.push(p.x * GR, p.y * GR, p.z * GR); nor.push(p.x, p.y, p.z); uv.push(i / nx, j / ny); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const mk = (r) => { const m = new B.Mesh("globe", scene), vd = new B.VertexData(); vd.positions = pos.map((v) => v * r); vd.normals = nor; vd.uvs = uv; vd.indices = idx; vd.applyToMesh(m); return m; };
  const g = mk(1), mat = new B.StandardMaterial("earth", scene), tx = new B.Texture("textures/earth_daymap.jpg", scene), te = new B.Texture("textures/earth_daymap.jpg", scene);
  te.level = 0.45; mat.diffuseTexture = tx; mat.emissiveTexture = te; mat.specularColor = new C3(0.08, 0.08, 0.08); mat.backFaceCulling = false; g.material = mat; trash.push(mat, tx, te);
  g.metadata = { info: "<b>지구</b> — 색이 칠해진 지역을 누르면 엘니뇨·라니냐 때의 영향을 볼 수 있다." };
  const ov = mk(1.004), dt = new B.DynamicTexture("ov", { width: 2048, height: 1024 }, scene, true); ov.material = unlitTex(dt, true); ov.isPickable = false;
  const tgs = REG.map((r) => { const p = ll(r[0], r[1], GR * 1.03); const s = B.MeshBuilder.CreateSphere("rg", { diameter: Math.max(1.2, GR * r[3] * D2R * 1.6), segments: 6 }, scene); s.position = ll(r[0], r[1], GR); s.visibility = 0; s.metadata = { info: `<b>${r[4]}</b> — ${r[7]}` };
    return tag(r[4], () => (V.Dot(p, camera.position.subtract(camera.target)) > GR * GR * 1.25 ? p : null), ""); });
  const vis = (p) => () => (V.Dot(p, camera.position.subtract(camera.target)) > GR * GR * 1.25 ? p : null);
  tag("타히티", vis(ll(-149.5, -17.5, GR * 1.02)), "dim val"); tag("다윈", vis(ll(131, -12.5, GR * 1.02)), "dim val"); tag("Niño 3.4 해역", vis(ll(-145, 9, GR * 1.02)), "dim val");
  let cl = null;
  if (REAL()) {
    const bn = btex("earth_normal"); bn.level = 0.7; mat.bumpTexture = bn; mat.specularTexture = btex("earth_specular"); mat.specularColor = new C3(0.3, 0.29, 0.26); mat.specularPower = 64;
    cl = mk(1.012); const cm = new B.StandardMaterial("clouds", scene), ct = btex("earth_clouds"); ct.getAlphaFromRGB = true; cm.opacityTexture = ct; cm.diffuseColor = C3.White(); cm.emissiveColor = new C3(0.45, 0.45, 0.47); cm.specularColor = C3.Black(); cm.alpha = 0.6; cm.backFaceCulling = false; cl.material = cm; cl.isPickable = false; trash.push(cm);
    const at = B.MeshBuilder.CreateSphere("atm", { diameter: 2 * GR * 1.05, segments: 48 }, scene); at.material = GL0 = atmMat(); at.isPickable = false;
  }
  GL = { dt, tgs, cur: SEL.a, key: "", cat: -9, cl };
}
function paintGlobe(a) {
  const g = GL.dt.getContext(), W = 2048, H = 1024, px = W / 360; g.clearRect(0, 0, W, H);
  const ell = (lon, lat, rx, ry, rgb, al) => { for (const off of [0, -360, 360]) { const x = (lon + off + 180) * px, y = (90 - lat) * px; if (x + rx * px < 0 || x - rx * px > W) continue;
    g.save(); g.translate(x, y); g.scale(rx * px, ry * px); const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(${rgb},${al})`); gr.addColorStop(0.6, `rgba(${rgb},${al * 0.75})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); } };
  const k = clamp(Math.abs(a) / 1.6), hot = "255,70,40", cold = "60,130,255", c1 = a > 0 ? hot : cold, c2 = a > 0 ? cold : hot;
  ell(-128, 0, 62, 10, c1, 0.8 * k); ell(-100, -1, 30, 8, c1, 0.5 * k); ell(-86, -9, 9, 12, c1, 0.6 * k);
  ell(150, 20, 26, 8, c2, 0.3 * k); ell(158, -22, 26, 8, c2, 0.3 * k);
  const kk = clamp((Math.abs(a) - 0.3) / 1.0), hex = (h) => { const c = C3.FromHexString(h); return [c.r, c.g, c.b].map((v) => Math.round(v * 255)).join(","); };
  for (const r of REG) { const ty = a > 0 ? r[5] : r[6]; ell(r[0], r[1], r[2], r[3], hex(TYP[ty][1]), 0.78 * kk); }
  g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 3; g.strokeRect((-170 + 180) * px, (90 - 5) * px, 50 * px, 10 * px);
  g.setLineDash([12, 10]); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#fff"; for (const [lo, la] of [[-149.5, -17.5], [131, -12.5]]) { g.beginPath(); g.arc((lo + 180) * px, (90 - la) * px, 6, 0, 7); g.fill(); }
  GL.dt.update();
}
function updGlobe(t, dt) {
  if (GL.cl && GL0) GL0.setVector3("cam", camera.position);
  if (GL.cl) GL.cl.rotation.y -= dt * 0.012;
  const d = SEL.a - GL.cur; GL.cur = Math.abs(d) < 0.003 ? SEL.a : GL.cur + d * (1 - Math.exp(-dt * 3));
  const key = GL.cur.toFixed(2); if (key !== GL.key) { GL.key = key; paintGlobe(GL.cur); }
  const c = GL.cur >= 0.5 ? 1 : GL.cur <= -0.5 ? -1 : 0;
  if (c !== GL.cat) { GL.cat = c; REG.forEach((r, i) => { const ty = c > 0 ? r[5] : c < 0 ? r[6] : null, el = GL.tgs[i].el; el.innerHTML = ty ? `${r[4]} · <b style="color:${TYP[ty][1]}">${TYP[ty][0]}</b>` : r[4]; el.className = "tag" + (ty ? "" : " dim"); }); }
}

// ═════════════════════════ ④ 관측 기록 (ONI) ═════════════════════════
const NS = ONI.length, YEND = ONI0 + NS / 12, HDUR = 77;
const SEASN = ["12~2월", "1~3월", "2~4월", "3~5월", "4~6월", "5~7월", "6~8월", "7~9월", "8~10월", "9~11월", "10~12월", "11~1월"];
const yrT = (y) => ((y - ONI0) / (YEND - ONI0)) * HDUR, tIdx = (t) => clamp((t / HDUR) * NS - 0.5, 0, NS - 1);
const oniAt = (t) => { const u = tIdx(t), i = Math.min(NS - 2, Math.floor(u)); return ONI[i] + (ONI[i + 1] - ONI[i]) * (u - i); };
const pk = (y0, y1, s) => { let m = 0; for (let i = Math.max(0, Math.round((y0 - ONI0) * 12)); i < Math.min(NS, Math.round((y1 - ONI0) * 12)); i++) if (s * ONI[i] > s * m) m = ONI[i]; return sgn(m, 1); };
const ST4 = [
  { y: 1950, n: "1950년부터의 기록", d: "미국 해양대기청(NOAA)이 정리한 <b>Niño 3.4 해역 수온 편차</b>(3개월 이동 평균, ONI)를 따라 블록이 움직인다. 엘니뇨와 라니냐는 2~7년 간격으로 불규칙하게 되풀이된다." },
  { y: 1972.3, n: "1972~73 엘니뇨", d: `최고 편차 <b>${pk(1972, 1973.5, 1)} ℃</b>. 용승이 멎어 <b>페루의 멸치 어업이 무너졌다</b>. 엘니뇨가 세계적인 관심을 받게 된 사건이다.` },
  { y: 1973.35, n: "1973~76 라니냐", d: `최저 편차 <b>${pk(1973.3, 1976.3, -1)} ℃</b>. 기록에서 가장 강한 라니냐 가운데 하나로, 세 해 겨울에 걸쳐 이어졌다.` },
  { y: 1982.3, n: "1982~83 엘니뇨", d: `최고 편차 <b>${pk(1982, 1983.6, 1)} ℃</b>. 페루·에콰도르에 큰 홍수, 오스트레일리아와 인도네시아에 심한 가뭄과 산불이 났다. 이 뒤로 적도 태평양에 관측 부이 망이 놓였다.` },
  { y: 1988.3, n: "1988~89 라니냐", d: `최저 편차 <b>${pk(1988, 1989.6, -1)} ℃</b>. 무역풍이 강해져 동태평양이 평소보다 훨씬 차가워졌다.` },
  { y: 1997.3, n: "1997~98 엘니뇨", d: `최고 편차 <b>${pk(1997, 1998.5, 1)} ℃</b>. '세기의 엘니뇨'로 불린다. 인도네시아의 대형 산불과 연무, 페루의 홍수가 대표적인 피해이다.` },
  { y: 1998.5, n: "1998~2001 라니냐", d: `최저 편차 <b>${pk(1998.4, 2001.3, -1)} ℃</b>. 강한 엘니뇨가 끝나자마자 라니냐로 넘어가 세 해 겨울 동안 이어졌다.` },
  { y: 2010.4, n: "2010~12 라니냐", d: `최저 편차 <b>${pk(2010.3, 2012.3, -1)} ℃</b>. 2010~11년 오스트레일리아 퀸즐랜드에 큰 홍수가 났다.` },
  { y: 2014.9, n: "2015~16 엘니뇨", d: `최고 편차 <b>${pk(2014.8, 2016.5, 1)} ℃</b>. 1997~98년과 맞먹는 매우 강한 엘니뇨였다.` },
  { y: 2020.6, n: "2020~23 라니냐", d: `최저 편차 <b>${pk(2020.5, 2023.2, -1)} ℃</b>. 세기는 중간 정도였지만 <b>세 해 겨울 연속</b>으로 이어졌다.` },
  { y: 2023.4, n: "2023~24 엘니뇨", d: `최고 편차 <b>${pk(2023.3, 2024.5, 1)} ℃</b>. 이 엘니뇨와 지구 온난화가 겹쳐 2023년과 2024년에 지구 평균 기온이 관측 사상 가장 높았다.` },
].concat(ONI[NS - 1] >= 0.5 || ONI[NS - 1] <= -0.5 ? [{ y: YEND - 0.75, n: "가장 최근 값", d: `NOAA 표의 마지막 값(${Math.floor(ONI0 + (NS - 1) / 12)}년 ${SEASN[(NS - 1) % 12]})은 <b>${sgn(ONI[NS - 1], 1)} ℃</b>이다.` }] : []);
const Y1 = [1951.2, 1973.3, 1976.4, 1983.6, 1989.6, 1998.45, 2001.3, 2012.3, 2016.5, 2023.2, 2024.5, YEND + 1];
ST4.forEach((s, i) => { s.t0 = yrT(s.y); s.y1 = Y1[i]; });
function histCap(t, i) {
  const s = ST4[i], y = ONI0 + (tIdx(t) + 0.5) / 12;
  if (y <= s.y1) return `<span class="st">${s.n}</span>${s.d}`;
  const a = oniAt(t), k = catOf(a);
  return `<span class="st" style="color:${CATC[k]}">${Math.floor(y)}년 · ${CATN[k]} <small style="font-weight:400;color:#a9b9cc">(편차 ${sgn(a, 1)} ℃)</small></span>${CAPS[k]}`;
}
let B4 = null;
function buildHist() { fresh(); B4 = new Block({ full: true, a: oniAt(0) }); blockTags(B4); }
function updHist(t, dt) {
  B4.tgt = clamp(oniAt(t), -2.2, 2.8); B4.step(dt); refreshTags(B4);
  const i = Math.round(tIdx(t)); $("time").textContent = `${Math.floor(ONI0 + i / 12 + 1 / 24)}년 ${SEASN[i % 12]}`;
}
function oniGraph(t) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
  const yNow = ONI0 + (tIdx(t) + 0.5) / 12;
  const panel = (T, Bm, x0, x1, xt, title) => {
    g.fillStyle = "#eef4fb"; g.font = "700 22px 'Noto Sans KR', sans-serif"; g.textAlign = "left"; g.fillText(title, 64, T - 14);
    const a = axes(g, W, H, 64, W - 34, T, Bm, x0, x1, -2.5, 3, xt, [-2, -1, 0, 1, 2, 3]);
    g.save(); g.beginPath(); g.rect(64, T, W - 98, Bm - T); g.clip();
    const bw = Math.max(1, (a.X(x0 + 1 / 12) - a.X(x0)) * 1.05);
    for (let i = 0; i < NS; i++) { const y = ONI0 + (i + 0.5) / 12; if (y < x0 - 0.1 || y > x1 + 0.1) continue; const v = ONI[i]; g.fillStyle = v >= 0.5 ? (v >= 1.5 ? "#ff5a4a" : "#ff9a5a") : v <= -0.5 ? (v <= -1.5 ? "#3f7dff" : "#6fb6ff") : "#6f8196"; g.fillRect(a.X(y) - bw / 2, Math.min(a.Y(0), a.Y(v)), bw, Math.abs(a.Y(v) - a.Y(0))); }
    g.setLineDash([8, 6]); g.lineWidth = 1.5; g.strokeStyle = "rgba(255,154,90,.8)"; g.beginPath(); g.moveTo(64, a.Y(0.5)); g.lineTo(W - 34, a.Y(0.5)); g.stroke();
    g.strokeStyle = "rgba(111,182,255,.8)"; g.beginPath(); g.moveTo(64, a.Y(-0.5)); g.lineTo(W - 34, a.Y(-0.5)); g.stroke(); g.setLineDash([]);
    if (yNow >= x0 && yNow <= x1) nowLine(g, a, yNow, T, Bm); g.restore(); return a;
  };
  panel(44, 250, 1950, 2028, [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020], "Niño 3.4 수온 편차 (ONI, ℃) · 1950년~");
  const c = clamp(Math.round(yNow), 1955, Math.ceil(YEND) - 4), xt = []; for (let y = c - 5; y <= c + 5; y++) xt.push([y, y % 2 ? "" : String(y)]);
  panel(340, 560, c - 5, c + 5, xt, "지금 시각 앞뒤 10년 (확대)");
  g.font = "20px 'Noto Sans KR', sans-serif"; g.textAlign = "right"; g.fillStyle = "#ff9a5a"; g.fillText("+0.5 ℃ 이상: 엘니뇨", W - 34, 20); g.fillStyle = "#6fb6ff"; g.fillText("−0.5 ℃ 이하: 라니냐", W - 34, 316); g.textAlign = "left";
}

const MAINCAM = [v3(-1.4, 0.4, 0), 37.5, -Math.PI / 2 - 0.13, 1.3];
const TABS = {
  main: { name: "① 평상시·엘니뇨·라니냐", unit: "", build: buildMain, update: updMain, dur: 600, loop: true, noTL: true, noGlow: true, stages: ONE, cam: MAINCAM,
    cap: () => capOf(B1 ? B1.cur : SEL.a), meter: () => ["동태평양 수온 약층 깊이", B1 ? Math.round(Zt(B1.o, 0.9375)) + " m" : ""],
    ui: () => { const s = statsHtml(B1); if (s !== B1._st) { B1._st = s; $("stats").innerHTML = s; } }, graph: () => profGraph(B1), bind: () => { bindCtrl(); gKey = ""; if (B1) B1._st = ""; },
    panel: () => `<section class="card"><h2>적도 태평양의 바다와 대기</h2>
      <p>적도 태평양(120°E~80°W, 20°S~20°N)을 잘라 낸 블록이다. <b>윗면</b>은 해수면 온도, <b>앞면</b>은 적도를 따라 자른 바다 단면(깊이 300 m까지)이고, 그 위 16 km까지의 대기에서 공기가 도는 모습(<b>워커 순환</b>)을 입자로 보여 준다.</p>
      ${tscale}${lg([["#ffe27a", "동풍(무역풍)"], ["#ff8fc4", "서풍"], ["#ff8a5a", "상승 기류"], ["#7cc4ff", "하강 기류"], ["#7fe7ff", "용승"]])}</section>
      ${ctrlCard(true)}
      <section class="card"><h3>지금 상태</h3><div class="stats" id="stats"></div><p style="font-size:12.5px">무역풍·용승은 평상시를 100 %로 한 값, 영양염은 평상시를 100으로 한 값이다.</p></section>
      <section class="card"><h3>동서 방향의 수온과 수온 약층</h3><canvas id="graph" class="gr" width="760" height="560"></canvas><p style="font-size:12.5px">점선은 평상시이다. 엘니뇨 때 동태평양의 수온 약층이 깊어지고, 라니냐 때 얕아진다.</p></section>
      <section class="card"><h3>왜 이렇게 되나</h3><ul>
        <li><b>평상시</b> 무역풍이 따뜻한 표층수를 서쪽에 쌓는다. 서쪽은 해수면이 약 40 cm 높고 따뜻한 물이 두꺼워 수온 약층이 깊다. 동쪽은 찬 물이 올라와(용승) 수온 약층이 얕다.</li>
        <li><b>엘니뇨</b> 무역풍이 약해지면 서쪽에 쌓인 따뜻한 물이 동쪽으로 되돌아온다. 동태평양의 수온이 오르고 수온 약층이 깊어지며, 용승이 약해져 영양염과 어획이 줄어든다.</li>
        <li><b>라니냐</b> 무역풍이 강해져 평상시의 모습이 더 뚜렷해진다. 동태평양은 더 차갑고 수온 약층은 더 얕다.</li>
        <li><b>남방 진동</b> 동태평양(타히티)과 서태평양(다윈)의 기압이 시소처럼 반대로 오르내린다. 바다의 엘니뇨와 대기의 남방 진동을 합쳐 <b>엔소(ENSO)</b>라고 한다.</li>
        <li>바다와 대기는 서로를 키운다. 동쪽이 따뜻해지면 무역풍이 약해지고, 무역풍이 약해지면 동쪽이 더 따뜻해진다.</li></ul></section>
      <section class="card"><h3>이 모형의 가정</h3><ul><li>깊이와 높이는 가로보다 크게 늘여 그렸다(바다 300 m, 대기 16 km). 해수면 기울기는 수천 배 과장했다.</li>
        <li>수온·수온 약층·기압 값은 관측된 평균값에 가깝게 맞춘 <b>단순한 식</b>으로, Niño 3.4 편차 하나에 따라 함께 변한다. 실제로는 사건마다 모습이 다르다.</li>
        <li>남북 방향의 수온 분포와 해류(적도 잠류 등)는 간단히 나타냈다.</li></ul></section>
      ${selCard}` },
  cmp: { name: "② 나란히 비교", unit: "", build: buildCmp, update: updCmp, dur: 600, loop: true, noTL: true, noGlow: true, stages: ONE, cam: [v3(0, 1.6, 0), 40, -Math.PI / 2 - 0.12, 1.45], bind: bindLook,
    cap: () => `<span class="st">라니냐 · 평상시 · 엘니뇨</span>위에서부터 라니냐(−1.5 ℃), 평상시, 엘니뇨(+2.0 ℃)이다. <b>수온 약층(흰 점선)의 기울기</b>와 <b>비구름의 위치</b>를 견주어 보자.`,
    panel: () => `<section class="card"><h2>세 상태를 나란히</h2>${lookCard(false)}<p>같은 블록 세 개를 편차만 바꿔 놓았다. 무역풍이 강할수록 따뜻한 물이 서쪽으로 몰려 <b>수온 약층이 가파르게 기울고</b>, 약할수록 평평해진다.</p>${tscale}</section>
      <section class="card"><h3>비교표</h3>${cmpTable()}<p style="font-size:12.5px">숫자는 이 모형이 내는 값이다(무역풍·용승은 평상시 = 100 %). 기압 차는 타히티에서 다윈을 뺀 값으로, 클수록 무역풍이 강하다.</p></section>
      <section class="card"><h3>기억할 것</h3><ul><li>엘니뇨: 무역풍 <b>약화</b> → 동태평양 수온 <b>상승</b>, 수온 약층 <b>깊어짐</b>, 용승 <b>약화</b>, 동태평양 기압 <b>하강</b>·강수 <b>증가</b>.</li>
        <li>라니냐: 무역풍 <b>강화</b> → 동태평양 수온 <b>하강</b>, 수온 약층 <b>얕아짐</b>, 용승 <b>강화</b>, 서태평양 강수 <b>증가</b>.</li>
        <li>서태평양은 동태평양과 반대로 변한다. 엘니뇨 때 수온 약층이 얕아지고 해수면이 낮아지며 기압이 오른다.</li></ul></section>
      ${selCard}` },
  world: { name: "③ 세계에 미치는 영향", unit: "", build: buildGlobe, update: updGlobe, dur: 600, loop: true, noTL: true, noGlow: true, stages: ONE, cam: [V.Zero(), 26, -160 * D2R, 1.45],
    cap: () => { const a = GL ? GL.cur : SEL.a, k = catOf(a); return `<span class="st" style="color:${CATC[k]}">${CATN[k]}</span>` + (k === 1 ? "편차가 ±0.5 ℃ 안쪽이면 뚜렷한 영향이 없다. 엘니뇨나 라니냐를 골라 보자." : k >= 2 ? "태평양의 열원이 동쪽으로 옮겨 가면 워커 순환과 제트 기류가 달라져 <b>먼 곳의 날씨</b>까지 바뀐다(원격 상관)." : "엘니뇨 때와 <b>대체로 반대</b>의 영향이 나타난다. 서태평양 쪽은 비가 많아지고 동태평양 쪽은 건조해진다."); },
    bind: bindCtrl,
    panel: () => `<section class="card"><h2>엘니뇨·라니냐와 세계의 날씨</h2><p>바다 위의 빨강·파랑은 <b>표층 수온 편차</b>(평년보다 따뜻함·차가움), 땅 위의 색은 그때 나타나기 쉬운 날씨이다. 지구를 돌려 보고 색칠된 지역을 눌러 보자.</p>
      ${lg([["#ff4628", "바다가 평년보다 따뜻함"], ["#3c82ff", "바다가 평년보다 차가움"]])}${lg(Object.values(TYP).map((t) => [t[1], t[0]]))}</section>
      ${ctrlCard()}
      <section class="card"><h3>지역별 영향</h3><table class="cmp"><tr><th>지역</th><th style="color:${CATC[2]}">엘니뇨</th><th style="color:${CATC[0]}">라니냐</th></tr>
        ${REG.map((r) => `<tr><td>${r[4]}</td><td style="color:${TYP[r[5]][1]}">${TYP[r[5]][0]}</td><td style="color:${TYP[r[6]][1]}">${TYP[r[6]][0]}</td></tr>`).join("")}</table>
        <p style="font-size:12.5px">NOAA가 정리한 대표적인 경향이다. 계절에 따라 다르고(주로 북반구 겨울 기준), 사건마다 세기와 모습이 달라 <b>항상 이렇게 되는 것은 아니다</b>.</p></section>
      <section class="card"><h3>그 밖의 영향</h3><ul><li>엘니뇨가 발달한 해에는 바다가 대기로 열을 내놓아 <b>지구 평균 기온이 높아지는</b> 경향이 있다.</li>
        <li>엘니뇨 때 북서태평양의 태풍은 평소보다 동쪽에서 생겨 오래 발달하는 경향이 있고, 대서양의 허리케인은 줄어드는 경향이 있다.</li>
        <li>페루 앞바다는 세계적인 멸치 어장이다. 용승이 약해지면 어획이 줄고 그 먹이 사슬 전체가 흔들린다.</li></ul></section>
      ${selCard}` },
  hist: { name: "④ 관측 기록", unit: "", build: buildHist, update: updHist, dur: HDUR, noGlow: true, stages: ST4, cam: MAINCAM, graph: (t) => oniGraph(t), cap: histCap, bind: bindLook,
    meter: (t) => { const a = oniAt(t), k = catOf(a); return ["Niño 3.4 편차 (ONI)", `${sgn(a, 1)} ℃ · ${CATN[k]}`]; },
    panel: () => `<section class="card"><h2>1950년부터의 실제 기록</h2>${lookCard(true)}<p>실제로 관측된 Niño 3.4 편차를 시간 막대에 실었다. 재생하면 블록의 바다와 대기가 그 값에 맞춰 움직인다(1초 = 1년).</p></section>
      <section class="card"><h3>Niño 3.4 수온 편차 그래프</h3><canvas id="graph" class="gr" width="760" height="590"></canvas><p style="font-size:12.5px">막대 하나가 3개월 평균 하나이다. 세로 흰 선이 지금 시각이다. 자료: NOAA 기후예측센터(CPC)의 해양 니뇨 지수(ONI, ERSSTv5).</p></section>
      ${stagesCard()}
      <section class="card"><h3>엘니뇨·라니냐의 판정</h3><ul><li><b>Niño 3.4 해역</b>(5°S~5°N, 170°W~120°W) 해수면 온도의 3개월 이동 평균이 평년보다 <b>0.5 ℃ 이상 높은</b> 상태가 <b>5개월 이상</b> 이어지면 엘니뇨, <b>0.5 ℃ 이상 낮은</b> 상태가 5개월 이상 이어지면 라니냐로 본다.</li>
        <li>편차가 ±1.5 ℃를 넘으면 강한 엘니뇨·라니냐라고 한다.</li><li>보통 봄~여름에 발달해 <b>겨울(11~1월)에 가장 강해지고</b> 이듬해 봄에 약해진다.</li>
        <li>2~7년 간격으로 나타나지만 주기가 일정하지 않다. 라니냐는 두세 해 겨울에 걸쳐 이어지기도 한다.</li>
        <li>평년값은 지구 온난화의 영향을 빼기 위해 5년마다 새로 잡은 30년 평균을 쓴다.</li></ul></section>
      ${selCard}` },
};
