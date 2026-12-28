// 223系風の車体: 断面を押し出し、側面・前面は描いた絵を貼る
function makeEmu(THREE) {
  const Y0 = 5.3, Y1 = 8.3, tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; };
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const win = [];
  function side(dest, sleek) {
    const W = 2048, H = 316, sx = W / 19.4, sy = H / (Y1 - Y0), X = x => (x + 9.7) * sx, Y = y => (Y1 - y) * sy; const [c, g] = cv(W, H), [e, k] = cv(W, H), [m, q] = cv(W, H);
    const R = (ctx, col, x0, x1, y0, y1, r = 0) => { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(X(x0), Y(y1), (x1 - x0) * sx, (y1 - y0) * sy, r); ctx.fill(); };
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#d9dde0'); gr.addColorStop(.5, '#c5cace'); gr.addColorStop(1, '#a9afb4'); g.fillStyle = gr; g.fillRect(0, 0, W, H); k.fillStyle = '#000'; k.fillRect(0, 0, W, H); q.fillStyle = 'rgb(0,82,205)'; q.fillRect(0, 0, W, H);
    for (const y of [5.75, 5.95, 6.15, 7.95, 8.1]) { R(g, '#8f969b', -9.7, 9.7, y, y + .012); R(g, '#eef1f2', -9.7, 9.7, y + .012, y + .024); }
    const flat = (...a) => { R(q, 'rgb(0,105,0)', ...a); };
    for (const [col, a, b] of [['#f2f0e8', 6.4, 6.74], ['#5b3524', 6.4, 6.5], ['#d98b2e', 6.5, 6.55], ['#1c4f9b', 6.64, 6.74]]) { R(g, col, -9.7, 9.7, a, b); flat(-9.7, 9.7, a, b); }
    const glass = (x0, x1, y0, y1, r = 6) => { R(g, '#3b4146', x0 - .04, x1 + .04, y0 - .04, y1 + .04, r + 2); const l = g.createLinearGradient(X(x0), Y(y1), X(x1), Y(y0)); l.addColorStop(0, '#5d7480'); l.addColorStop(.35, '#26323a'); l.addColorStop(.6, '#1a242b'); l.addColorStop(1, '#35454e'); g.fillStyle = l; g.beginPath(); g.roundRect(X(x0), Y(y1), (x1 - x0) * sx, (y1 - y0) * sy, r); g.fill(); R(q, 'rgb(0,18,0)', x0, x1, y0, y1, r); R(k, '#ffe6b8', x0, x1, y0, y1, r); R(k, '#c08a52', x0, x1, y0, y0 + .22); };
    for (const [a, b] of [[-9.2, -7.35], [-5.3, -3.2], [-3.05, -1.0], [1.0, 3.05], [3.2, 5.3], [7.35, 9.2]]) { glass(a, b, 6.9, 7.72); for (let x = a + .3; x < b - .2; x += .5) { R(k, '#5a3d2a', x, x + .3, 6.9, 7.16, 5); R(g, '#4a4038', x, x + .3, 6.9, 7.12, 5); } }
    for (const d of [-6.3, 0, 6.3]) { R(g, '#6c7378', d - .7, d + .7, 5.42, 7.83, 4); for (const s of [-1, 1]) { const a = s < 0 ? d - .66 : d + .01, b = a + .65; R(g, '#cdd2d5', a, b, 5.45, 7.8); R(g, '#e3b32d', s < 0 ? b - .035 : a, s < 0 ? b : a + .035, 5.45, 7.8); glass(a + .12, b - .12, 6.72, 7.62, 8); } }
    R(g, '#0b0d0e', -4.95, -3.75, 7.74, 7.93); R(q, 'rgb(0,60,0)', -4.95, -3.75, 7.74, 7.93); for (const [ctx, col] of [[g, '#ff9a2e'], [k, '#ff9a2e']]) { ctx.fillStyle = col; ctx.font = '700 16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(dest, X(-4.35), Y(7.835)); }
    g.fillStyle = '#3f474c'; g.font = '700 15px sans-serif'; g.textAlign = 'center'; g.fillText('223', X(4.2), Y(6.28));
    const M = new THREE.MeshStandardMaterial({ map: tex(c, 1), emissiveMap: tex(e, 1), emissive: '#fff', emissiveIntensity: .12, roughnessMap: tex(m), metalnessMap: null, metalness: 1, roughness: 1, side: THREE.DoubleSide }); M.metalnessMap = M.roughnessMap; win.push(M); return M;
  }
  function front(dest, tail) { const [c, g] = cv(512, 560), [e, k] = cv(512, 560), Y = y => (8.6 - y) / 3.3 * 560, X = z => (z + 1.5) / 3 * 512; g.fillStyle = '#d5d9db'; g.fillRect(0, 0, 512, 560); k.fillStyle = '#000'; k.fillRect(0, 0, 512, 560);
    g.fillStyle = '#14191d'; g.beginPath(); g.roundRect(X(-1.22), Y(8.2), X(1.22) - X(-1.22), Y(6.75) - Y(8.2), 26); g.fill(); const l = g.createLinearGradient(0, Y(8), 0, Y(6.8)); l.addColorStop(0, '#5f7885'); l.addColorStop(1, '#22303a'); g.fillStyle = l; g.beginPath(); g.roundRect(X(-1.08), Y(7.8), X(1.08) - X(-1.08), Y(6.95) - Y(7.8), 14); g.fill();
    g.fillStyle = '#f0eee6'; g.fillRect(0, Y(6.7), 512, Y(6.35) - Y(6.7)); g.fillStyle = '#5b3524'; g.fillRect(0, Y(6.45), 512, Y(6.35) - Y(6.45)); g.fillStyle = '#1c4f9b'; g.fillRect(0, Y(6.7), 512, Y(6.62) - Y(6.7)); g.fillStyle = '#3b4247'; g.fillRect(0, Y(5.75), 512, 90); g.fillStyle = '#9aa1a6'; g.fillRect(X(-.02), Y(8.4), 5, Y(5.75) - Y(8.4));
    for (const z of [-.98, .98]) for (const [d, on] of [[0, !tail], [-.24 * Math.sign(z), tail]]) for (const [ctx, col] of [[g, on ? (tail ? '#ff3b2a' : '#fffdf0') : '#7d858a'], [k, on ? (tail ? '#ff2a18' : '#fff6d8') : '#000']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(z + d), Y(6.12), 17, 0, 7); ctx.fill(); }
    for (const [ctx, col] of [[g, '#ff9a2e'], [k, '#ff9a2e']]) { ctx.fillStyle = col; ctx.font = '900 30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(dest, 256, Y(8)); }
    return new THREE.MeshStandardMaterial({ map: tex(c, 1), emissiveMap: tex(e, 1), emissive: '#fff', emissiveIntensity: .9, roughness: .35, metalness: .15, side: THREE.DoubleSide }); }
  const roofM = new THREE.MeshStandardMaterial({ color: '#9aa0a4', roughness: .7, metalness: .3, side: THREE.DoubleSide });
  const prof = [[1.3, 5.3], [1.43, 5.55], [1.465, 6.2], [1.465, 6.9], [1.43, 7.6], [1.35, 8.05], [1.2, 8.3], [.85, 8.44], [0, 8.5]];
  const geo = (p, u, ix) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  function strip(xs, from, to) { const p = [], u = [], ix = []; for (const s of [1, -1]) { const o = p.length / 3, n = to - from + 1; for (const [x, kz, back] of xs) for (let i = from; i <= to; i++) { const [z, y] = prof[i]; p.push(x - (back ? back * Math.max(0, y - 6.5) * .3 : 0), y, z * kz * s); const a = (x + 9.7) / 19.4; u.push(s > 0 ? a : 1 - a, (y - 5.3) / 3); } for (let j = 0; j < xs.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = o + j * n + i, b = a + n; s > 0 ? ix.push(a, b, a + 1, b, b + 1, a + 1) : ix.push(a, a + 1, b, b, a + 1, b + 1); } } return geo(p, u, ix); }
  function cap(x, kz, back, dir) { const p = [], u = [], ix = [], pts = [...prof.map(([z, y]) => [z * kz, y]), ...prof.slice(0, -1).reverse().map(([z, y]) => [-z * kz, y])]; p.push(x - back * .3 * .4, 6.9, 0); u.push(.5, (6.9 - 5.3) / 3.3); for (const [z, y] of pts) { p.push(x - back * Math.max(0, y - 6.5) * .3, y, z); u.push((dir > 0 ? -z : z) / 3 + .5, (y - 5.3) / 3.3); } for (let i = 1; i <= pts.length; i++) { const n = i % pts.length + 1; dir > 0 ? ix.push(0, i, n) : ix.push(0, n, i); } return geo(p, u, ix); }
  const mats = {}, gang = new THREE.MeshStandardMaterial({ color: '#2b3034', roughness: .9, side: THREE.DoubleSide });
  function car(nose, dest, dir) { const S = mats['s' + dest] ||= side(dest), g = new THREE.Group(), xs = [[-9.7, 1, 0], [9.7, 1, 0]]; if (nose === 1) xs.splice(1, 1, [8.6, 1, 0], [9.35, .97, .5], [9.7, .9, 1]); if (nose === -1) xs.splice(0, 1, [-9.7, .9, -1], [-9.35, .97, -.5], [-8.6, 1, 0]);
    for (const [a, b, m] of [[0, 6, S], [6, 8, roofM]]) { const q = new THREE.Mesh(strip(xs, a, b), m); g.add(q); }
    for (const d of [-1, 1]) { const f = nose === d, F = f ? (mats['f' + dest + (d === dir)] ||= front(dest, d !== dir)) : gang; g.add(new THREE.Mesh(cap(d * 9.7, f ? .9 : 1, f ? d : 0, d), F)); }
    g.traverse(q => { if (q.isMesh) q.castShadow = q.receiveShadow = true; }); return g; }
  return { car, win };
}
