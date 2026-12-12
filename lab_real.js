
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
