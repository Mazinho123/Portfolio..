/* All pixel art is drawn in code: sprite maps (one char = one pixel) and a few
   procedural generators. Every function returns a <canvas>. */
window.Sprites = (() => {
  'use strict';

  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  /* rows: array of strings. mirror: append a reversed copy (for symmetric sprites).
     swap: char replacements applied only to the mirrored half (e.g. one-sided highlights). */
  function fromMap(rows, pal, opts = {}) {
    const full = rows.map(r => opts.mirror
      ? r + [...r].reverse().map(ch => (opts.swap && opts.swap[ch]) || ch).join('')
      : r);
    const w = Math.max(...full.map(r => r.length)), h = full.length;
    const c = mk(w, h), g = c.getContext('2d');
    full.forEach((row, y) => [...row].forEach((ch, x) => {
      const col = pal[ch];
      if (col) { g.fillStyle = col; g.fillRect(x, y, 1, 1); }
    }));
    return c;
  }

  function hashStr(s) {
    let h = 2166136261 >>> 0;
    for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = seed || 1;
    return () => {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /* ---------------- Professor (32x48, left half mirrored) ---------------- */
  const PROF_PAL = {
    k: '#283038', h: '#7a4a2e', H: '#4e2e1c', s: '#f8d0a8', S: '#d8a070',
    w: '#f8f8f8', W: '#b8c4d0', t: '#2fa8a0', T: '#1d6f6a', p: '#4a4468',
    P: '#2e2a44', b: '#6a3e22', e: '#203040', m: '#9a3a3a'
  };
  const PROF_ROWS = [
    '...........kkkkk', '.........kkhhhhh', '........khhhhhhh', '.......khhhhhhhh',
    '.......khhHhhhhh', '.......khHhhhhhh', '.......khhssssss', '.......kHsssssss',
    '.......kHkkkkkss', '.......kskwseksk', '.......kskssekss', '.......kSkkkkkss',
    '.......kSssssssS', '........khssssss', '........khhshhhh', '........khhhhhkk',
    '.........khhhhhh', '..........khhhhh', '.....kkwwwkkkkkk', '....kwwwwwkttttt',
    '...kwwwwwwwktttt', '..kwwwwwwwWktttt', '..kwwwkwwwWktttt', '..kwwWkwwwWkTttt',
    '..kwwWkwwwWkTttt', '..kwwWkwwwWkTttt', '..kwwWkwwwWktttt', '..kwwWkwwwWktttt',
    '..kwwWkwwwWkTttt', '..kwwWkwwwWkTTtt', '..kkkkkwwwWkTTTT', '..kssskwwwWkpppp',
    '..kSsskwwwWkpppp', '...kkkkwwwWkpppp', '......kwwwWkpppP', '......kwwwWkpppP',
    '......kwwwWkpppP', '......kkkkkkpppP', '........kpppppPk', '........kpppppPk',
    '........kpppppPk', '........kpppppPk', '........kPppppPk', '........kPppppPk',
    '.......kbbbbbbk.', '......kbbbbbbbk.', '......kkkkkkkkk.', '................'
  ];
  function professor(o = {}) {
    const rows = PROF_ROWS.slice();
    if (o.blink) { rows[9] = '.......kskwssksk'; rows[10] = '.......kskskkkss'; }
    if (o.talk) { rows[15] = '........khhhhkmm'; rows[16] = '.........khhhhkm'; }
    return fromMap(rows, PROF_PAL, { mirror: true });
  }

  /* ---------------- Code Orb (16x16): a glowing crystal on a gold stand ---------------- */
  // Red top, white bottom, thin gold seam, sitting on a gold stand.
  const ORB_ROWS = [
    '.....kkk', '...kkrrr', '..krrrrr', '.krwwrrr', '.krwrrrr', 'krrrrrrr', 'kRrrrrrr', 'kyyyyyyy',
    'kGssssss', '.kGsssss', '.kGGssss', '..kGGGss', '...kkkkk', '..kyyyyy', '.kyYYYYY', '.kkkkkkk'
  ];
  const ORB_PAL = {
    k: '#202028', w: '#ffffff', r: '#e8382c', R: '#b02018',
    s: '#f8f8f8', G: '#c4c8d0', y: '#f2c43a', Y: '#b8861a'
  };
  const orb = () => fromMap(ORB_ROWS, ORB_PAL, { mirror: true, swap: { w: 'r' } });

  const arrow = () => fromMap(['kkkkkkk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'], { k: '#202028', r: '#f04040' });

  /* ---------------- Procedural project creature (16x16) ---------------- */
  function creature(seed, opts = {}) {
    const N = 16, r = rng(hashStr(seed));
    const g = Array.from({ length: N }, () => new Array(N).fill(0));
    const cy = N * (0.5 + r() * 0.1);
    for (let y = 1; y < N - 1; y++) {
      for (let x = 1; x < 8; x++) {
        const dx = (7.5 - x) / 6.5, dy = (y - cy) / (N * 0.42);
        const d = Math.hypot(dx, dy);
        const p = d < 0.5 ? 1 : 1.05 - d * 0.85;
        if (r() < p) { g[y][x] = 1; g[y][N - 1 - x] = 1; }
      }
    }
    const ey = Math.max(2, Math.floor(cy - 2 - r() * 2)), ex = 4 + Math.floor(r() * 2);
    for (let y = ey - 1; y <= ey + 2; y++) {
      for (let x = ex - 1; x <= ex + 2; x++) {
        if (y > 0 && y < N - 1 && x > 0) { g[y][x] = 1; g[y][N - 1 - x] = 1; }
      }
    }
    const filled = (y, x) => y >= 0 && y < N && x >= 0 && x < N && g[y][x] === 1;
    const nbrs = (y, x) => filled(y - 1, x) + filled(y + 1, x) + filled(y, x - 1) + filled(y, x + 1);
    // Smooth the noise: drop stray pixels, fill pinholes (stays symmetric since g is symmetric).
    for (let pass = 0; pass < 2; pass++) {
      const next = g.map(row => row.slice());
      for (let y = 1; y < N - 1; y++) {
        for (let x = 1; x < N - 1; x++) {
          const n = nbrs(y, x);
          if (g[y][x] === 1 && n <= 1) next[y][x] = 0;
          else if (g[y][x] === 0 && n >= 3) next[y][x] = 1;
        }
      }
      for (let y = 0; y < N; y++) g[y] = next[y];
    }
    const spots = new Set();
    for (let n = 0; n < 3; n++) {
      const sy = 1 + Math.floor(r() * (N - 2)), sx = 1 + Math.floor(r() * 7);
      if (filled(sy, sx) && Math.abs(sy - ey) > 1) { spots.add(sy + ',' + sx); spots.add(sy + ',' + (N - 1 - sx)); }
    }
    const hue = Math.floor(r() * 360), hue2 = (hue + 120 + Math.floor(r() * 120)) % 360;
    const body = `hsl(${hue},62%,58%)`, shade = `hsl(${hue},55%,40%)`, light = `hsl(${hue},75%,76%)`, accent = `hsl(${hue2},65%,55%)`;
    const c = mk(N, N), cx = c.getContext('2d');
    const px = (x, y, col) => { cx.fillStyle = col; cx.fillRect(x, y, 1, 1); };
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (g[y][x] === 1) {
          let col = body;
          if (!filled(y + 1, x) || y > cy + 3) col = shade;
          else if (!filled(y - 1, x)) col = light;
          if (spots.has(y + ',' + x)) col = accent;
          px(x, y, col);
        } else if (filled(y - 1, x) || filled(y + 1, x) || filled(y, x - 1) || filled(y, x + 1)) {
          px(x, y, '#202028');
        }
      }
    }
    if (!opts.back) for (const [x0, dir] of [[ex, 1], [N - 1 - ex, -1]]) { // back view: no face
      px(x0, ey, '#ffffff'); px(x0 + dir, ey, '#202028');
      px(x0, ey + 1, '#202028'); px(x0 + dir, ey + 1, '#202028');
    }
    return c;
  }

  /* ---------------- Avatar: pixelated photo or initials badge (48x48) ---------------- */
  function avatar(url, name) {
    const c = mk(48, 48), g = c.getContext('2d');
    const initials = () => {
      g.fillStyle = '#5878c8'; g.fillRect(0, 0, 48, 48);
      g.fillStyle = '#6a8ad8';
      for (let y = 0; y < 48; y += 8) for (let x = (y / 8) % 2 * 8; x < 48; x += 16) g.fillRect(x, y, 8, 8);
      const ini = String(name || '?').trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
      g.font = '16px "Press Start 2P", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#1c2448'; g.fillText(ini, 26, 27);
      g.fillStyle = '#ffffff'; g.fillText(ini, 24, 25);
      return c;
    };
    if (!url) return Promise.resolve(initials());
    return new Promise(res => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(img.width, img.height);
        g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 48, 48);
        try { // posterize for a retro palette (skipped if the browser blocks pixel reads, e.g. file://)
          const d = g.getImageData(0, 0, 48, 48);
          for (let i = 0; i < d.data.length; i += 4) for (let k = 0; k < 3; k++) d.data[i + k] = Math.round(d.data[i + k] / 36) * 36;
          g.putImageData(d, 0, 0);
        } catch (e) { /* tainted canvas: keep the plain downscale */ }
        res(c);
      };
      img.onerror = () => res(initials());
      img.src = url;
    });
  }

  /* ---------------- Lab background (240x112) ---------------- */
  function labBackground() {
    const c = mk(240, 112), g = c.getContext('2d');
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const r = rng(7);

    // wall, trim, baseboard
    R(0, 0, 240, 58, '#dfe4ec');
    for (let x = 12; x < 240; x += 24) R(x, 4, 1, 40, '#cdd4df');
    R(0, 0, 240, 4, '#8f9bb0'); R(0, 4, 240, 1, '#b5bfcf');
    R(0, 44, 240, 12, '#c9d1dd'); R(0, 44, 240, 1, '#aab4c4'); R(0, 47, 240, 1, '#d8dee8');
    R(0, 56, 240, 4, '#5e4e40'); R(0, 56, 240, 1, '#87735f');

    // wooden floor
    for (let i = 0, y = 60; y < 112; y += 8, i++) {
      R(0, y, 240, 8, i % 2 ? '#d6b684' : '#dcbd8c');
      R(0, y + 7, 240, 1, '#b8956a');
      for (let x = (i * 17) % 40; x < 240; x += 40) R(x, y, 1, 7, '#c4a274');
    }

    // bookshelf
    R(4, 6, 50, 52, '#4e3220'); R(6, 8, 46, 48, '#6e4a2e');
    const books = ['#c84848', '#4878c8', '#48a058', '#d8a838', '#8858b0', '#d87838', '#3a8a8a', '#e8e0d0'];
    for (const y0 of [8, 24, 40]) {
      let x = 7;
      while (x < 50) {
        const w = 2 + Math.floor(r() * 3), h = 9 + Math.floor(r() * 5);
        if (x + w > 51) break;
        R(x, y0 + 14 - h, w, h, books[Math.floor(r() * books.length)]);
        R(x, y0 + 14 - h, w, 1, 'rgba(255,255,255,.35)');
        R(x + w - 1, y0 + 14 - h, 1, h, 'rgba(0,0,0,.18)');
        x += w + (r() < 0.25 ? 1 : 0);
      }
      R(6, y0 + 14, 46, 2, '#4e3220');
    }

    // window + plant
    R(62, 6, 52, 34, '#7d889a'); R(64, 8, 48, 30, '#8fd0f4'); R(64, 8, 48, 12, '#b4e2fb');
    R(70, 14, 10, 3, '#fff'); R(72, 12, 6, 2, '#fff'); R(92, 27, 12, 3, '#eaf7ff'); R(95, 25, 6, 2, '#eaf7ff');
    R(87, 8, 2, 30, '#7d889a'); R(64, 22, 48, 2, '#7d889a');
    R(60, 40, 56, 3, '#6d7889'); R(60, 40, 56, 1, '#9aa5b6');
    R(100, 33, 8, 7, '#c0603a'); R(100, 33, 8, 1, '#d8784e');
    R(101, 27, 2, 6, '#3f9a4a'); R(104, 25, 2, 8, '#3f9a4a'); R(106, 28, 2, 5, '#57b860'); R(99, 29, 2, 3, '#57b860');

    // whiteboard with doodles
    R(122, 8, 66, 34, '#6f7a8a'); R(124, 10, 62, 28, '#f6f8fb');
    R(128, 14, 22, 1, '#3a6ad0'); R(128, 17, 30, 1, '#3a6ad0'); R(128, 20, 16, 1, '#d04a4a');
    [[160, 8], [165, 13], [170, 6], [175, 17]].forEach(([x, h]) => R(x, 34 - h, 3, h, '#3aa060'));
    R(158, 34, 22, 1, '#404858');
    const glyphs = [
      [[2, 0], [1, 1], [0, 2], [1, 3], [2, 4]],
      [[2, 0], [2, 1], [1, 2], [0, 3], [0, 4]],
      [[0, 0], [1, 1], [2, 2], [1, 3], [0, 4]]
    ];
    glyphs.forEach((pts, i) => pts.forEach(([x, y]) => R(128 + i * 5 + x, 25 + y, 1, 1, '#404858')));
    R(124, 38, 62, 3, '#9aa4b2'); R(130, 37, 6, 1, '#d04a4a');

    // research machine
    R(196, 12, 40, 46, '#6c7686'); R(198, 14, 36, 42, '#a9b3c3'); R(198, 14, 36, 1, '#c7cfdb');
    R(202, 17, 28, 16, '#1d2f36'); R(203, 18, 26, 14, '#23404a');
    R(205, 20, 14, 1, '#5ce890'); R(205, 23, 20, 1, '#5ce890'); R(205, 26, 10, 1, '#5ce890'); R(205, 29, 16, 1, '#3cb870');
    R(204, 38, 4, 3, '#a03030'); R(210, 38, 4, 3, '#e8b830'); R(216, 38, 4, 3, '#40b050');
    R(224, 37, 6, 6, '#5a6474'); R(225, 38, 4, 4, '#8a94a4');
    for (let y = 46; y < 54; y += 2) R(202, y, 28, 1, '#8a94a4');

    // table with orb cushions
    R(22, 104, 128, 4, 'rgba(60,40,20,.25)');
    R(26, 86, 6, 20, '#7a4c26'); R(140, 86, 6, 20, '#7a4c26');
    R(18, 70, 136, 10, '#e2b274'); R(18, 70, 136, 1, '#f4d09c'); R(18, 79, 136, 1, '#c89458');
    R(16, 80, 140, 7, '#a8703a'); R(16, 80, 140, 1, '#c88a4c'); R(16, 86, 140, 1, '#7a4c26');
    for (const x of [38, 76, 114]) { R(x - 1, 73, 18, 3, '#9a3a2a'); R(x - 1, 73, 18, 1, '#c0563e'); }

    return c;
  }

  /* ---------------- Hand-drawn named creatures (32x32) ----------------
     Built from filled shapes on a pixel grid, then auto-outlined. */
  function painter(w, h) {
    const g = Array.from({ length: h }, () => new Array(w).fill(null));
    const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h;
    const P = {
      g,
      px(x, y, c) { if (inside(x, y)) g[y][x] = c; return P; },
      ell(cx, cy, rx, ry, c) {
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) g[y][x] = c;
        }
        return P;
      },
      // ellipse with a shade crescent on the bottom-right
      shaded(cx, cy, rx, ry, c, shade) { return P.ell(cx, cy, rx, ry, shade).ell(cx - 0.7, cy - 0.7, rx - 0.6, ry - 0.6, c); },
      tri(ax, ay, bx, by, cx, cy, c) {
        const s = (x1, y1, x2, y2, x3, y3) => (x1 - x3) * (y2 - y3) - (x2 - x3) * (y1 - y3);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const X = x + 0.5, Y = y + 0.5;
          const d1 = s(X, Y, ax, ay, bx, by), d2 = s(X, Y, bx, by, cx, cy), d3 = s(X, Y, cx, cy, ax, ay);
          if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) g[y][x] = c;
        }
        return P;
      },
      rect(x0, y0, rw, rh, c) { for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + rw; x++) P.px(x, y, c); return P; },
      outline(c) {
        const add = [];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          if (g[y][x]) continue;
          if ([[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dx, dy]) => inside(x + dx, y + dy) && g[y + dy][x + dx] && g[y + dy][x + dx] !== c)) add.push([x, y]);
        }
        add.forEach(([x, y]) => { g[y][x] = c; });
        return P;
      },
      canvas(pal) {
        const cv = mk(w, h), cx = cv.getContext('2d');
        g.forEach((row, y) => row.forEach((ch, x) => { if (ch && pal[ch]) { cx.fillStyle = pal[ch]; cx.fillRect(x, y, 1, 1); } }));
        return cv;
      }
    };
    return P;
  }

  // EMBERKIT: a small fire fox with a flame mane and a flame-tipped tail (faces right).
  function emberkit() {
    const p = painter(32, 32);
    // tail (behind everything), sweeping up and back, flame tip
    p.shaded(8, 21, 3.6, 5, 'o', 'O').shaded(5.5, 14.5, 3, 4.5, 'o', 'O');
    p.ell(5, 8.5, 4.6, 4.8, 'r').ell(5, 8.8, 3.6, 3.8, 'F').ell(5.2, 9.4, 2.2, 2.4, 'f');
    p.tri(1.5, 8, 3.5, 0.5, 5.5, 6, 'r').tri(4.5, 6, 7, 1.5, 8.5, 7.5, 'r').tri(2.6, 7.5, 3.8, 3, 5.2, 6.5, 'F');
    // body + haunch
    p.shaded(15, 22, 7, 6.5, 'o', 'O');
    p.shaded(11, 25, 4, 4, 'o', 'O');
    p.ell(18.5, 23.5, 3.4, 4.4, 'c').ell(19.5, 25, 2, 3, 'C');
    // legs and paws
    p.rect(22, 25, 2, 5, 'O').rect(18, 25, 3, 5, 'o').rect(21, 25, 1, 5, 'k');
    p.rect(18, 29, 3, 2, 'g').rect(22, 29, 2, 2, 'g').rect(9, 29, 5, 2, 'g');
    // flame mane around the neck
    p.ell(19, 16.5, 6.5, 2.8, 'r').ell(19, 16, 5.4, 2.1, 'F').ell(19.5, 15.7, 3, 1.2, 'f');
    for (let x = 13; x <= 25; x += 3) p.tri(x, 17, x + 2, 17, x + 1, 19.6, 'r');
    // far ear, head, near ear
    p.tri(15.5, 8, 16.5, 0.5, 20, 5, 'O');
    p.shaded(22, 10, 6.5, 5.5, 'o', 'O');
    p.tri(19.5, 6, 23, -0.5, 25.5, 5.5, 'o').tri(21.3, 5.5, 23, 1.8, 24.3, 5.5, 'g');
    // muzzle, cheek, nose, mouth
    p.ell(27.6, 12, 3.4, 2.3, 'c').ell(23.5, 13.2, 3.2, 1.8, 'c').px(30, 11, 'n').px(31, 11, 'n');
    p.px(27, 13, 'C').px(28, 13, 'C');
    // big eye with a glint
    p.rect(24, 8, 2, 3, 'e').px(24, 8, 'w');
    p.outline('k');
    return p.canvas({
      k: '#2a1a14', o: '#ec7a2e', O: '#b84a1c', c: '#f8e4b8', C: '#dcb886',
      f: '#ffe14a', F: '#ff9a1c', r: '#e8381c', e: '#201820', w: '#ffffff', n: '#3a2020', g: '#4a3a3a'
    });
  }

  // TENSORTOISE: a heavy tortoise whose shell is a grid of glowing tensor cubes (faces left).
  function tensortoise() {
    const p = painter(32, 32);
    // far legs + tail
    p.rect(13, 23, 4, 4, 'S').rect(26, 22, 4, 4, 'S').tri(28, 19, 31.5, 21, 28, 22, 's');
    // shell dome: dark base, then a clipped grid of glowing cubes
    p.ell(18, 17, 12.5, 10, 'G');
    for (let y = 8; y < 19; y++) for (let x = 6; x < 31; x++) {
      if (p.g[y][x] !== 'G') continue;
      const cx = (x - 7) % 4, cy = (y - 8) % 4;
      if (cx === 3 || cy === 3) continue;
      p.g[y][x] = cx === 0 && cy === 0 ? 'l' : (cx + cy > 2 ? 'h' : 'm');
    }
    for (let y = 17; y < 28; y++) for (let x = 0; x < 32; x++) if (p.g[y][x] === 'G' || p.g[y][x] === 'm' || p.g[y][x] === 'h' || p.g[y][x] === 'l') p.g[y][x] = null;
    // shell rim + belly plate
    p.ell(18, 18.5, 12.8, 2.2, 'b').ell(18, 19.2, 12, 1.4, 'B');
    p.ell(18, 21, 10, 2.6, 'y');
    // neck, head (big, round), near legs
    p.shaded(8.5, 19, 3.2, 3.2, 's', 'S');
    p.shaded(5.5, 15.5, 4.8, 4.2, 's', 'S');
    p.shaded(9.5, 24.5, 2.8, 3.6, 's', 'S').shaded(22.5, 24.5, 2.8, 3.6, 's', 'S');
    p.px(8, 27, 'c').px(10, 27, 'c').px(21, 27, 'c').px(23, 27, 'c');
    // eye, glint, mouth, mossy tufts on the shell
    p.rect(3, 14, 2, 3, 'e').px(3, 14, 'w').px(1, 18, 'k').px(2, 18, 'k').px(3, 18, 'k');
    p.px(14, 7, 'M').px(15, 6, 'M').px(16, 7, 'M').px(22, 7, 'M').px(23, 6, 'M');
    p.outline('k');
    return p.canvas({
      k: '#1c2420', G: '#1e4a2a', m: '#3e9a52', h: '#2c7a40', l: '#c8ff94', M: '#7ee04a',
      b: '#8a6a3a', B: '#5e4422', y: '#e0d090', s: '#86bca6', S: '#527f6e', e: '#16201c', w: '#ffffff', c: '#f0f0e0'
    });
  }

  // CITEOWL (Better-RAG): a scholarly owl with gold reading glasses, reading an open book of citations. Faces left.
  function citeowl() {
    const p = painter(32, 32);
    // ear tufts and wings behind the body
    p.tri(6, 10, 7.5, 0.5, 12.5, 7, 'O').tri(19.5, 7, 24.5, 0.5, 26, 10, 'O');
    p.tri(8, 8, 8.6, 3, 11, 7, 'o').tri(21, 7, 23.4, 3, 24, 8, 'o');
    p.shaded(7, 20, 4, 7.5, 'O', 'Q').shaded(25, 20, 4, 7.5, 'O', 'Q');
    // body, belly with feather chevrons
    p.shaded(16, 18, 10, 11.5, 'o', 'O');
    p.ell(16, 22, 7, 7, 'c');
    for (const [x, y] of [[13, 19], [19, 19], [16, 21]]) p.px(x - 1, y, 'C').px(x, y + 1, 'C').px(x + 1, y, 'C');
    // head feathers: a darker crown
    p.ell(16, 6.5, 6, 2, 'O').px(13, 6, 'Q').px(16, 5, 'Q').px(19, 6, 'Q');
    // facial disk, gold glasses, big amber eyes looking left
    p.ell(11.5, 12.5, 5, 5, 'd').ell(20.5, 12.5, 5, 5, 'd');
    p.ell(11.5, 12.5, 4.2, 4.2, 'G').ell(20.5, 12.5, 4.2, 4.2, 'G').rect(15, 11, 2, 1, 'G');
    p.ell(11.5, 12.5, 3.2, 3.2, 'w').ell(20.5, 12.5, 3.2, 3.2, 'w');
    for (const x0 of [9, 18]) {
      p.rect(x0, 11, 3, 3, 'a').px(x0 + 1, 10, 'a').px(x0 + 1, 14, 'a').px(x0 - 1, 12, 'a').px(x0 + 3, 12, 'a');
      p.rect(x0, 12, 2, 2, 'e').px(x0, 12, 'w');
    }
    p.tri(14.5, 15, 17.5, 15, 16, 18.5, 'y').px(16, 17, 'Y');                         // beak
    // open book held in the wings: pages, spine, text lines, cover edge
    p.rect(7, 21, 9, 7, 'W').rect(17, 21, 9, 7, 'W');                                // pages
    p.rect(7, 21, 9, 1, 'P').rect(17, 21, 9, 1, 'P');                                 // page tops
    p.rect(16, 21, 1, 8, 'B').rect(6, 28, 21, 1, 'B');                                // spine + cover
    p.rect(8, 23, 6, 1, 'L').rect(8, 25, 7, 1, 'L').rect(8, 27, 4, 1, 'L');           // text lines
    p.rect(18, 23, 6, 1, 'L').rect(18, 25, 5, 1, 'L').rect(18, 27, 6, 1, 'L');
    p.rect(12, 27, 2, 1, 'r').rect(23, 25, 2, 1, 'r');                                // highlighted citations
    p.ell(6.5, 24.5, 1.8, 2.4, 'O').ell(26.5, 24.5, 1.8, 2.4, 'O');                   // wing tips holding it
    p.rect(11, 29, 3, 2, 'y').rect(18, 29, 3, 2, 'y');                                // feet
    p.outline('k');
    return p.canvas({
      k: '#1e1830', o: '#7a68c0', O: '#54449a', Q: '#3a2e70', c: '#efe6ff', C: '#b8a6e8', d: '#a898e0',
      g: '#f2c43a', G: '#2a2050', w: '#ffffff', a: '#f5a623', e: '#1e1830', y: '#f0a020', Y: '#c07818',
      P: '#d8d0b8', W: '#fffaf0', B: '#8a3a3a', L: '#9aa4b8', r: '#e04848'
    });
  }

  // OCULYNX (Gaze Detection): a silver lynx with slit-pupil scanner eyes and a camera-lens gem. Faces left.
  function oculynx() {
    const p = painter(32, 32);
    // ears behind the head (black tufts at the tips)
    p.tri(13, 7, 17, 1, 19.5, 9, 'O').tri(15, 6.5, 16.8, 3, 18, 7.5, 'p');
    p.tri(2.5, 9, 5, 1, 9.5, 5.5, 'o').tri(4.3, 7, 5.3, 3.5, 7.3, 5.8, 'p');
    p.px(17, 0, 'K').px(16, 1, 'K').px(5, 0, 'K').px(4, 1, 'K');
    // short tail with a dark tip, body, haunch
    p.shaded(28, 21, 2.8, 2.2, 'o', 'O').ell(30, 20.5, 1.4, 1.4, 'K');
    p.shaded(19.5, 23, 8, 6.5, 'o', 'O');
    p.shaded(24.5, 26.5, 4.5, 3.5, 'o', 'O');
    for (const [x, y] of [[21, 19], [24, 21], [22, 23], [26, 24], [19, 21]]) p.px(x, y, 'O').px(x + 1, y, 'O');
    // chest, front legs, paws
    p.ell(14, 24.5, 4, 4.5, 'c');
    p.rect(10, 25, 3, 5, 'o').rect(14, 25, 3, 5, 'o').rect(13, 26, 1, 4, 'k');
    p.rect(9, 29, 4, 2, 'c').rect(14, 29, 3, 2, 'c');
    // big head with cheek ruffs
    p.shaded(11, 12.3, 8.2, 7.4, 'o', 'O');
    p.tri(16.5, 14, 19.8, 13, 18.2, 18.5, 'C').px(18, 15, 'O').px(18, 17, 'O');
    p.px(15, 13, 'O').px(16, 14, 'O').px(15, 15, 'O').px(16, 16, 'O');                // cheek stripes
    // forehead stripes and the camera-lens gem
    p.px(7, 6, 'O').px(7, 7, 'O').px(11, 6, 'O').px(11, 7, 'O');                      // brow markings
    p.px(9, 5, 'I').px(8, 6, 'I').px(10, 6, 'I').px(9, 7, 'I').px(9, 6, 'i');
    // muzzle, nose, mouth
    p.ell(6.2, 15.4, 3.4, 2.5, 'c').rect(3, 14, 2, 1, 'n').px(4, 15, 'n');
    p.px(4, 16, 'C').px(5, 17, 'C').px(6, 17, 'C');
    // scanner eyes: eyelid line, glowing iris, vertical slit pupil, glint, scan line below
    for (const x0 of [4, 11]) {
      p.rect(x0, 9, 4, 1, 'k');
      p.rect(x0, 10, 4, 3, 'i').rect(x0, 12, 4, 1, 'I');
      p.rect(x0 + 1, 10, 1, 3, 'e').px(x0 + 2, 10, 'w');
    }
    p.outline('k');
    return p.canvas({
      k: '#1c2230', K: '#1c2230', o: '#a6b6d6', O: '#6c7ea8', c: '#eef2fa', C: '#c0cadc',
      p: '#f0a8b8', n: '#4a3040', i: '#7ff8ff', I: '#20a8d0', e: '#0d2a3a', w: '#ffffff'
    });
  }

  // ACE: the Champion's partner, a pup with a red scarf and a star badge. Faces left.
  function ace() {
    const p = painter(32, 32);
    p.shaded(27, 18.5, 2.5, 4, 'o', 'O');                                             // tail
    p.shaded(17.5, 8.5, 2.4, 4.4, 'b', 'B');                                          // far ear
    p.shaded(19, 22, 8, 7, 'o', 'O');                                                 // body
    p.shaded(23.5, 26, 4, 3.5, 'o', 'O');                                             // haunch
    p.ell(15.5, 24, 4, 5, 'c');                                                       // chest
    p.rect(14, 22, 3, 1, 'y').rect(13, 23, 5, 1, 'y').px(15, 21, 'y').rect(14, 24, 3, 1, 'y').px(13, 25, 'y').px(17, 25, 'y');
    p.rect(11, 25, 3, 5, 'o').rect(15, 25, 3, 5, 'o').rect(14, 26, 1, 4, 'k');        // legs
    p.rect(10, 29, 4, 2, 'c').rect(15, 29, 3, 2, 'c');
    p.ell(13, 18, 6.5, 2.2, 'R').ell(12.6, 17.5, 6, 1.7, 'r').tri(17, 18, 21, 18, 20.5, 23, 'r');  // scarf
    p.shaded(11, 11, 7, 6.2, 'o', 'O');                                               // head
    p.shaded(15.8, 10.5, 2.4, 4.4, 'b', 'B');                                         // near ear
    p.ell(5.5, 13.5, 3.5, 2.6, 'c').rect(2, 12, 2, 2, 'n');                           // muzzle, nose
    p.px(4, 15, 'C').px(5, 15, 'C').px(5, 16, 't');
    p.rect(7, 9, 2, 3, 'e').px(7, 9, 'w').rect(11, 9, 2, 3, 'e').px(11, 9, 'w');      // eyes
    p.outline('k');
    return p.canvas({
      k: '#2a1e14', o: '#f0c890', O: '#c89858', c: '#fff4e0', C: '#d8b890', b: '#8a5a30', B: '#5e3a1c',
      r: '#e8382c', R: '#a82018', y: '#ffe14a', n: '#2a1e14', e: '#2a1e14', w: '#ffffff', t: '#f07080'
    });
  }

  // Challenger: a round skeptic with a monocle, a tie and a clipboard. Faces right.
  function skeptic(body, shade) {
    const p = painter(32, 32);
    p.rect(9, 28, 4, 2, 'y').rect(16, 28, 4, 2, 'y');                                 // feet
    p.tri(12, 6, 14, 1.5, 16.5, 6.5, 'o');                                            // head tuft
    p.shaded(14.5, 18.5, 10, 10.5, 'o', 'O');                                         // body
    p.ell(14.5, 22.5, 6, 5.5, 'c');                                                   // belly
    p.tri(10.5, 15, 14.5, 16.5, 11.5, 18, 'w').tri(18.5, 15, 14.5, 16.5, 17.5, 18, 'w');  // collar
    p.tri(13, 16, 16, 16, 14.5, 18.5, 'r').tri(14.5, 17.5, 12.8, 24, 16.2, 24, 'r').tri(12.8, 24, 16.2, 24, 14.5, 26, 'r');  // tie
    p.rect(7, 12, 4, 1, 'e').rect(7, 10, 4, 1, 'O');                                  // squinting eye + flat brow
    p.ell(18.5, 12.5, 3.6, 3.6, 'g').ell(18.5, 12.5, 2.6, 2.6, 'w');                  // monocle
    p.rect(19, 11, 2, 2, 'e').px(20, 11, 'w');
    p.px(15, 8, 'O').rect(16, 7, 5, 1, 'O').px(21, 8, 'O');                           // raised brow
    p.px(22, 15, 'g').px(22, 16, 'g').px(21, 17, 'g');                                // monocle chain
    p.rect(11, 15, 3, 1, 'e');                                                        // flat mouth
    p.rect(21, 17, 7, 9, 'w').rect(21, 17, 7, 1, 'B').rect(23, 16, 3, 2, 'B');        // clipboard
    p.rect(22, 20, 5, 1, 'L').rect(22, 22, 5, 1, 'L').rect(22, 24, 3, 1, 'L');
    p.ell(21, 22, 2, 2, 'o');                                                         // hand
    p.outline('k');
    return p.canvas({
      k: '#1c1c28', o: body, O: shade, c: '#f6f0e4', y: '#f0a020', r: '#d8382c',
      w: '#ffffff', g: '#f2c43a', e: '#1c1c28', B: '#8a5a30', L: '#9aa4b8'
    });
  }

  // CHAMPION BADGE (16x16)
  function badgeIcon() {
    const p = painter(16, 16);
    p.ell(8, 8, 7, 7, 'y').ell(8, 8, 5.2, 5.2, 'Y');
    p.rect(7, 4, 2, 2, 'w').rect(4, 6, 8, 2, 'w').rect(5, 8, 6, 2, 'w').rect(5, 10, 2, 2, 'w').rect(9, 10, 2, 2, 'w');
    p.outline('k');
    return p.canvas({ k: '#3a2a10', y: '#ffd84a', Y: '#e8a020', w: '#fff8d8' });
  }

  const flip = c => {
    const o = mk(c.width, c.height), g = o.getContext('2d');
    g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0);
    return o;
  };
  // id -> [draw function, direction the art faces]
  const NAMED = {
    emberkit: [emberkit, 'right'],
    tensortoise: [tensortoise, 'left'],
    citeowl: [citeowl, 'left'],
    oculynx: [oculynx, 'left'],
    ace: [ace, 'left'],
    querret: [() => skeptic('#9a70d8', '#6a48a8'), 'right'],
    stackle: [() => skeptic('#4cb8b0', '#2e8078'), 'right'],
    scoutly: [() => skeptic('#f0b840', '#b88420'), 'right'],
    pixelle: [() => skeptic('#f07ab0', '#c04a80'), 'right']
  };
  // opts.face: 'left' | 'right' flips the art if it faces the other way.
  const named = (id, opts = {}) => {
    const e = NAMED[String(id || '').toLowerCase()];
    if (!e) return null;
    const c = e[0]();
    return opts.face && opts.face !== e[1] ? flip(c) : c;
  };

  return { fromMap, professor, orb, arrow, creature, named, badgeIcon, avatar, labBackground, hashStr };
})();
