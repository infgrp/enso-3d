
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
