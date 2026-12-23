// Itinéraire en voiture (bêta). Réseau routier : gtadb.org et contributeurs (gtageolib, données CC BY 4.0),
// chargé depuis leur site au premier usage, jamais copié dans ce dépôt. Calcul écrit pour cette carte (A*, au temps de trajet).
// Coordonnées d'entrée et de sortie : pixels de la carte (x vers la droite, y vers le bas) ; 1 mètre = 2 pixels, origine 32768.
window.LEONIDA_GPS = (function () {
  const URL_ROUTES = 'https://gtadb.org/gtageolib/data/routes.json';
  const MPH = 0.44704, WALK = 1.8, CELL = 100, VMAX = 100 * MPH;
  // Hors routes normales : possible, mais évité tant qu'une vraie route fait l'affaire
  const PENALTY = { restricted: 6, unnamed_13: 6, offroad: 1.5, private: 1.8, car_park: 2.2, service: 1.4, alleyway: 1.5 };
  const SKIP = new Set(['train_track', 'bike_lane']);
  let net = null, loading = null;

  function build(R) {
    const P = R.roads.nodes, n = P.length;
    const X = new Float32Array(n), Y = new Float32Array(n);
    for (let i = 0; i < n; i++) { X[i] = P[i][0]; Y[i] = P[i][1]; }
    const noGps = R.node_flags.indexOf('PNF_NoGps');
    const A = [], B = [], T = [], D = [], N = [], one = [];   // tronçons : de A à B, secondes, mètres, nom, sens unique
    for (const [ids, cls, name, mph, fwd, back] of R.roads.ways) {
      const c = R.classes[cls];
      if (SKIP.has(c)) continue;
      const v = (mph > 0 ? mph : 20) * MPH, pen = PENALTY[c] || 1;
      const rev = back > 0 && !(fwd > 0), both = !rev && !(fwd > 0 && !(back > 0));
      for (let i = 1; i < ids.length; i++) {
        const a = rev ? ids[i] : ids[i - 1], b = rev ? ids[i - 1] : ids[i];
        const d = Math.hypot(X[a] - X[b], Y[a] - Y[b]);
        const no = noGps >= 0 && noGps < 31 && (P[a][3] & P[b][3] & (1 << noGps)) ? 1.5 : 1;
        A.push(a); B.push(b); D.push(d); T.push([d / v, d / v * Math.max(pen, no)]); N.push(name); one.push(!both);
      }
    }
    const out = Array.from({ length: n }, () => []);
    for (let e = 0; e < A.length; e++) { out[A[e]].push(e); if (!one[e]) out[B[e]].push(~e); }
    // On ne part et on n'arrive que sur le grand réseau, là où l'on peut aller et revenir (ni île, ni bout de route isolé) :
    // nœuds atteints depuis une autoroute, dans les deux sens
    const back = Array.from({ length: n }, () => []);
    for (let e = 0; e < A.length; e++) { back[B[e]].push(A[e]); if (!one[e]) back[A[e]].push(B[e]); }
    const reach = (root, next) => { const ok = new Uint8Array(n), q = [root]; ok[root] = 1; while (q.length) for (const u of next(q.pop())) if (!ok[u]) { ok[u] = 1; q.push(u); } return ok; };
    let main = null, size = 0;
    for (let k = 0; k < 40 && size < n / 2; k++) {
      const root = A[Math.floor(A.length * (k + 0.5) / 40)];
      const f = reach(root, v => out[v].map(o => o < 0 ? A[~o] : B[o])), g = reach(root, v => back[v]);
      let c = 0; for (let i = 0; i < n; i++) { f[i] &= g[i]; c += f[i]; }
      if (c > size) { size = c; main = f; }
    }
    const grid = new Map();
    for (let e = 0; e < A.length; e++) {
      if (!main[A[e]] || !main[B[e]]) continue;
      const x0 = Math.floor(Math.min(X[A[e]], X[B[e]]) / CELL), x1 = Math.floor(Math.max(X[A[e]], X[B[e]]) / CELL);
      const y0 = Math.floor(Math.min(Y[A[e]], Y[B[e]]) / CELL), y1 = Math.floor(Math.max(Y[A[e]], Y[B[e]]) / CELL);
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
        const k = x * 1000 + y; let g = grid.get(k); if (!g) grid.set(k, g = []); g.push(e);
      }
    }
    return { X, Y, A, B, D, T, N, one, out, grid, names: R.names, n };
  }

  function load() {
    if (net) return Promise.resolve(net);
    if (!loading) loading = fetch(URL_ROUTES).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => (net = build(j))).catch(e => { loading = null; throw e; });
    return loading;
  }

  // Tronçons proches d'un point : le plus proche, et ceux jusqu'à 60 m plus loin (l'autre côté de la rue, la rue voisine)
  function near(x, y) {
    const G = net, found = new Map();
    let best = Infinity;
    for (let r = 0; r <= 80; r++) {
      const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
      for (let i = cx - r; i <= cx + r; i++) for (let j = cy - r; j <= cy + r; j++) {
        if (r && Math.max(Math.abs(i - cx), Math.abs(j - cy)) !== r) continue;
        for (const e of G.grid.get(i * 1000 + j) || []) {
          if (found.has(e)) continue;
          const ax = G.X[G.A[e]], ay = G.Y[G.A[e]], dx = G.X[G.B[e]] - ax, dy = G.Y[G.B[e]] - ay, L = dx * dx + dy * dy;
          const t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0;
          const px = ax + t * dx, py = ay + t * dy, d = Math.hypot(x - px, y - py);
          if (d < best) best = d;
          found.set(e, { e, t, px, py, d });
        }
      }
      if (best <= r * CELL) break;
    }
    return [...found.values()].filter(s => s.d <= best + 60).sort((a, b) => a.d - b.d).slice(0, 24);
  }

  function solve(ox, oy, dx, dy) {
    const G = net, S = near(ox, oy), E = near(dx, dy);
    if (!S.length || !E.length) return null;
    const cost = new Float64Array(G.n).fill(Infinity), prev = new Int32Array(G.n).fill(-1), from = new Int32Array(G.n).fill(-1), shut = new Uint8Array(G.n);
    const H = (i) => Math.max(0, Math.hypot(G.X[i] - dx, G.Y[i] - dy) - 1300) / VMAX;   // jamais plus que le vrai temps restant
    const q = [];   // tas binaire [priorité, nœud]
    const push = (p, v) => { let i = q.length; q.push(null); while (i) { const u = (i - 1) >> 1; if (q[u][0] <= p) break; q[i] = q[u]; i = u; } q[i] = [p, v]; };
    const pop = () => { const r = q[0], l = q.pop(); if (q.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= q.length) break; if (c + 1 < q.length && q[c + 1][0] < q[c][0]) c++; if (q[c][0] >= l[0]) break; q[i] = q[c]; i = c; } q[i] = l; } return r; };
    const relax = (v, c, p, f) => { if (c < cost[v]) { cost[v] = c; prev[v] = p; from[v] = f; push(c + H(v), v); } };
    // Départ et arrivée se font à pied jusqu'à la rue : le calcul choisit lui-même le bon côté
    S.forEach((s, k) => {
      const w = s.d / WALK, t = G.T[s.e][1];
      relax(G.B[s.e], w + t * (1 - s.t), -2 - k, s.e);
      if (!G.one[s.e]) relax(G.A[s.e], w + t * s.t, -2 - k, ~s.e);
    });
    const ends = new Map();   // nœud d'où l'on finit -> [coût restant, point d'arrivée]
    const end = (v, c, g) => { const o = ends.get(v); if (!o || c < o[0]) ends.set(v, [c, g]); };
    let best = Infinity, last = -1, arr = null, direct = null;
    E.forEach(g => {
      const w = g.d / WALK, t = G.T[g.e][1];
      end(G.A[g.e], w + t * g.t, g);
      if (!G.one[g.e]) end(G.B[g.e], w + t * (1 - g.t), g);
      const s = S.find(o => o.e === g.e);   // même tronçon : tout droit
      if (s && (g.t >= s.t || !G.one[g.e])) { const c = w + s.d / WALK + t * Math.abs(g.t - s.t); if (c < best) { best = c; direct = [s, g]; } }
    });
    while (q.length) {
      const [p, v] = pop();
      if (p >= best) break;
      if (shut[v]) continue;
      shut[v] = 1;
      const e0 = ends.get(v);
      if (e0 && cost[v] + e0[0] < best) { best = cost[v] + e0[0]; last = v; arr = e0[1]; direct = null; }
      for (const o of G.out[v]) {
        const e = o < 0 ? ~o : o, u = o < 0 ? G.A[e] : G.B[e];
        if (!shut[u]) relax(u, cost[v] + G.T[e][1], v, o);
      }
    }
    if (direct) { const [s, g] = direct; return { pts: [[s.px, s.py], [g.px, g.py]], edges: [[s.e, Math.abs(g.t - s.t)]] }; }
    if (last < 0) return null;
    const pts = [[arr.px, arr.py]], edges = [[arr.e, G.A[arr.e] === last ? arr.t : 1 - arr.t]];
    for (let v = last; ;) {
      pts.push([G.X[v], G.Y[v]]);
      const f = from[v], e = f < 0 ? ~f : f;
      if (prev[v] < 0) { const s = S[-2 - prev[v]]; edges.push([e, f < 0 ? s.t : 1 - s.t]); pts.push([s.px, s.py]); break; }
      edges.push([e, 1]); v = prev[v];
    }
    return { pts: pts.reverse(), edges: edges.reverse() };
  }

  // De a à b ({ x, y } en pixels) : tracé, mètres, secondes (aux limitations de vitesse), rues principales
  function route(a, b) {
    return load().then(() => {
      const G = net, m = (p) => [(p.x - 32768) / 2, (32768 - p.y) / 2];
      const o = m(a), d = m(b), r = solve(o[0], o[1], d[0], d[1]);
      if (!r) return null;
      let meters = 0, sec = 0;
      const by = new Map();
      r.edges.forEach(([e, k]) => { const L = G.D[e] * k; meters += L; sec += G.T[e][0] * k; const n = G.names[G.N[e]]; if (n) by.set(n, (by.get(n) || 0) + L); });
      const seen = [...by.keys()], via = [...by].sort((x, y) => y[1] - x[1]).slice(0, 3).map(x => x[0]).sort((x, y) => seen.indexOf(x) - seen.indexOf(y));
      return { pts: r.pts.map(p => [32768 + 2 * p[0], 32768 - 2 * p[1]]), meters, sec, via, gap: Math.hypot(r.pts[r.pts.length - 1][0] - d[0], r.pts[r.pts.length - 1][1] - d[1]) };
    });
  }
  return { load, route, _use: (j) => { net = build(j); return net; } };
})();
