// 素材の質感を計算で作る（色・凹凸・光沢）。1辺の長さは m 単位
function makeTextures(THREE, maxAniso) {
  const hash = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const mod = (a, b) => ((a % b) + b) % b, mix = (a, b, t) => a + (b - a) * t, step = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
  const noise = (u, v, p, s = 0) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), h = (m, n) => hash(mod(m, p) + s * 57, mod(n, p) + s * 131); return mix(mix(h(i, j), h(i + 1, j), a), mix(h(i, j + 1), h(i + 1, j + 1), a), b); };
  const fbm = (u, v, p, s) => noise(u, v, p, s) * .5 + noise(u, v, p * 2, s + 1) * .27 + noise(u, v, p * 4, s + 2) * .15 + noise(u, v, p * 8, s + 3) * .08;
  // 石粒: [最も近い石までの距離, その石の番号]
  const cells = (u, v, p) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let d = 9, d2 = 9, id = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const m = mod(i + a, p), n = mod(j + b, p), q = Math.hypot(i + a + .15 + .7 * hash(m, n) - x, j + b + .15 + .7 * hash(m + 97, n + 31) - y); if (q < d) { d2 = d; d = q; id = hash(m + 11, n + 71); } else if (q < d2) d2 = q; } return [d2 - d, id]; };
  // 目地のある並び: [目地からの近さ0..1, 番号]
  const bond = (u, v, nx, ny, gx, gy, shift = .5) => { const r = Math.floor(v * ny), x = u * nx + (r % 2) * shift, c = Math.floor(x), f = x - c, g = v * ny - r; return [step(0, gx, Math.min(f, 1 - f)) * step(0, gy, Math.min(g, 1 - g)), hash(mod(c, nx) + 5, r + 3), f, g]; };
  function make(size, px, depth, fn, o = {}) {
    const n = px * px, col = new Uint8ClampedArray(n * 4), nor = new Uint8ClampedArray(n * 4), rm = new Uint8ClampedArray(n * 4), H = new Float32Array(n);
    for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const i = y * px + x, [r, g, b, h, ro] = fn(x / px, y / px, x, y); col[i * 4] = r; col[i * 4 + 1] = g; col[i * 4 + 2] = b; col[i * 4 + 3] = 255; H[i] = h; rm[i * 4 + 1] = (ro ?? .8) * 255; rm[i * 4 + 2] = 255; rm[i * 4 + 3] = 255; }
    const k = depth * px / size; for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const i = y * px + x, dx = (H[y * px + (x + 1) % px] - H[y * px + (x + px - 1) % px]) * k / 2, dy = (H[(y + 1) % px * px + x] - H[(y + px - 1) % px * px + x]) * k / 2, l = 1 / Math.hypot(dx, dy, 1); nor[i * 4] = (-dx * l * .5 + .5) * 255; nor[i * 4 + 1] = (-dy * l * .5 + .5) * 255; nor[i * 4 + 2] = (l * .5 + .5) * 255; nor[i * 4 + 3] = 255; }
    const t = (d, srgb) => { const q = new THREE.DataTexture(d, px, px, THREE.RGBAFormat); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.repeat.set(1 / size, 1 / size); q.magFilter = THREE.LinearFilter; q.minFilter = THREE.LinearMipmapLinearFilter; q.generateMipmaps = true; q.anisotropy = Math.min(8, maxAniso); if (srgb) q.encoding = THREE.sRGBEncoding; q.needsUpdate = true; return q; };
    return new THREE.MeshStandardMaterial({ map: t(col, 1), normalMap: t(nor), roughnessMap: t(rm), roughness: 1, metalness: 0, side: THREE.DoubleSide, ...o });
  }
  const g = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
  const M = {};
  M.asphalt = make(2, 512, .006, (u, v, x, y) => { const [d, id] = cells(u, v, 110), s = hash(x, y), f = fbm(u, v, 4, 1), k = .86 + f * .2 + (id > .82 ? .35 : 0) * step(.1, .4, d) + s * .1; return [...g([104, 104, 105], k), step(0, .35, d) * (.5 + id * .5), .86 - (id > .82 ? .15 : 0)]; });
  M.road = make(3, 512, .006, (u, v, x, y) => { const [d, id] = cells(u, v, 150), s = hash(x, y), f = fbm(u, v, 3, 5), k = .84 + f * .26 + (id > .88 ? .4 : 0) * step(.1, .4, d) + s * .1; return [...g([72, 75, 79], k), step(0, .35, d) * (.5 + id * .5), .84]; });
  M.ballast = make(2, 512, .035, (u, v, x, y) => { const [d, id] = cells(u, v, 34), k = (.45 + .75 * step(0, .4, d)) * (.75 + id * .5) * (.9 + hash(x, y) * .15), c = id < .3 ? [128, 112, 100] : id < .7 ? [139, 98, 74] : [118, 82, 62]; return [...g(c, k), step(0, .5, d) * (.6 + id * .4), .95]; });
  M.pave = make(1.2, 512, .004, (u, v, x, y) => { const [e, id] = bond(u, v, 6, 12, .035, .07), k = (.8 + id * .3 + fbm(u, v, 8, 2) * .2) * (.9 + hash(x, y) * .14); return [...g(e < .5 ? [92, 86, 80] : id > .6 ? [150, 128, 116] : [138, 121, 111], k), e, .82]; });
  M.brick = make(.96, 512, .003, (u, v, x, y) => { const [e, id] = bond(u, v, 4, 15, .018, .07), k = .9 + id * .13 - .05 * noise(u, v, 5, 3); return e < .55 ? [148, 146, 140, e, .9] : [...g([232, 231, 222], k), e, .2 + id * .12]; }, { envMapIntensity: .4 });
  M.tilefloor = make(1.2, 512, .002, (u, v, x, y) => { const [e, id] = bond(u, v, 6, 12, .03, .06), k = .82 + id * .24 + fbm(u, v, 6, 7) * .12; return e < .5 ? [70, 66, 62, e, .9] : [...g([152, 144, 134], k), e, .32 + id * .16]; }, { envMapIntensity: .3 });
  M.cfloor = make(1.8, 512, .0015, (u, v, x, y) => { const [e, id] = bond(u, v, 4, 4, .012, .012, 0), k = .92 + id * .08 + fbm(u, v, 10, 8) * .08 + (hash(x, y) > .93 ? -.1 : 0); return e < .5 ? [130, 124, 114, e, .8] : [...g([206, 199, 184], k), e, .26 + id * .1]; }, { envMapIntensity: .3 });
  M.conc = make(3, 512, .004, (u, v, x, y) => { const f = fbm(u, v, 3, 9), st = fbm(u * 1, v * .001, 24, 4), k = .74 + f * .3 + st * .12 + hash(x, y) * .05, pit = noise(u, v, 90, 6) > .86 ? .4 : 1; return [...g([178, 175, 167], k * (pit < 1 ? .9 : 1)), pit, .9]; });
  M.earth = make(4, 256, .03, (u, v, x, y) => { const f = fbm(u, v, 12, 3), k = .7 + f * .5 + hash(x, y) * .12; return [...g(noise(u, v, 9, 8) > .62 ? [112, 128, 76] : [146, 136, 116], k), f, .97]; });
  M.block = make(1.8, 512, .012, (u, v, x, y) => { const [e, id] = bond(u, v, 2, 6, .02, .05), k = (.68 + id * .28 + fbm(u, v, 14, 6) * .3) * (e < .5 ? .6 : 1); return [...g([176, 170, 158], k), e * (.7 + fbm(u, v, 20, 2) * .3), .93]; });
  M.edge = make(1.2, 256, .002, (u, v, x, y) => { const e = step(0, .01, Math.min(u, 1 - u)), k = .85 + fbm(u, v, 6, 3) * .16 + hash(x, y) * .06; return [...g([186, 184, 177], k * (e < .5 ? .6 : 1)), e, .85]; });
  M.yellow = make(.32, 128, .005, (u, v) => { const a = u * 5 % 1 - .5, b = v * 5 % 1 - .5, d = Math.hypot(a, b), e = Math.min(u, 1 - u, v, 1 - v) < .015 ? .6 : 1; return [...g([232, 186, 48], (.82 + step(.34, .2, d) * .14 + noise(u, v, 9, 1) * .1) * e), step(.36, .22, d), .62]; });
  M.white = make(2.95, 512, .003, (u, v, x, y) => { const e = step(0, .004, Math.min(u, 1 - u, v * 2 % 1, 1 - v * 2 % 1)), k = .93 + fbm(u, v, 3, 4) * .08 - step(.5, 1, noise(u, .5, 60, 2)) * .03 * v; return [...g([238, 238, 233], k * (e < .5 ? .72 : 1)), e, .5]; });
  M.wall = make(2, 256, .002, (u, v, x, y) => { const k = .9 + fbm(u, v, 4, 5) * .12 + hash(x, y) * .04; return [...g([222, 217, 206], k), hash(x, y) * .4, .85]; });
  M.bronze = make(.9, 256, .003, (u, v, x, y) => { const [e, id] = bond(u, v, 3, 6, .02, .04, 0), k = .85 + id * .22 + noise(u, v, 24, 1) * .1; return [...g([172, 138, 94], k * (e < .5 ? .55 : 1)), e, .42]; });
  M.tanbrick = make(1.2, 256, .004, (u, v) => { const [e, id] = bond(u, v, 5, 15, .04, .1), k = .78 + id * .4; return [...g([172, 138, 92], k * (e < .5 ? .7 : 1)), e, .88]; });
  M.wood = make(1.2, 512, .003, (u, v, x, y) => { const p = Math.floor(v * 8), f = v * 8 - p, e = step(0, .04, Math.min(f, 1 - f)), gr = noise(u * 1 + hash(p, 3), v, 1, 0) * .1 + noise(u, v * 1, 128, p) * .08 + Math.sin((v * 90 + noise(u, v, 6, p) * 5) * 6.28) * .06, k = .82 + hash(p, 9) * .28 + gr; return [...g([146, 98, 62], k * (e < .5 ? .4 : 1)), e * (1 + gr), .62]; });
  M.louver = make(.8, 128, .02, (u, v) => { const f = v * 8 % 1, h = step(0, .5, f) * (f < .85 ? 1 : 0); return [...g([172, 178, 182], .6 + h * .4), h, .5]; });
  M.ceil = make(1.2, 256, .003, (u, v, x, y) => { const e = step(0, .012, Math.min(u * 2 % 1, 1 - u * 2 % 1, v * 2 % 1, 1 - v * 2 % 1)), h = hash(x >> 1, y >> 1) > .85 ? .8 : 1; return [...g([226, 223, 212], (e < .5 ? .7 : 1) * h), e, .95]; }, { envMapIntensity: .4 });
  M.canopy = make(.9, 128, .025, (u, v) => { const f = u * 6 % 1, h = step(.1, .3, f) * step(.9, .7, f); return [...g([104, 98, 88], .75 + h * .3 + noise(u, v, 8, 1) * .15), h, .7]; });
  M.stone = make(1, 256, .002, (u, v, x, y) => { const q = hash(x >> 1, y >> 1), k = q > .8 ? 1.2 : q < .2 ? .68 : .95; return [...g([166, 160, 152], k), q * .3, .55]; });
  M.grass = make(1.5, 256, .02, (u, v, x, y) => { const h = hash(x, y), f = fbm(u, v, 8, 4); return [...g(f > .55 ? [100, 118, 62] : [84, 106, 54], .62 + h * .5), h, .95]; });
  const metal = (c, rough, m) => make(.6, 128, .0006, (u, v, x, y) => { const s = hash(3, y), k = .93 + s * .1; return [...g(c, k), s, rough + s * .1]; }, { metalness: m });
  M.silver = metal([206, 210, 213], .3, .85); M.steel = metal([146, 153, 158], .45, .7); M.dark = metal([58, 62, 66], .5, .35);
  M.cloth = make(.05, 64, .0012, (u, v) => { const w = Math.sin(u * 50.27) * Math.sin(v * 50.27); return [...g([255, 255, 255], .93 + w * .07), w * .5 + .5, .95]; });
  M.cloth.map = null; M.cloth.roughnessMap = null;
  return M;
}
