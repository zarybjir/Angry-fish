'use strict';
// Rozřeže dodané obrázky z tools/obrazky/ na jednotlivé snímky a odstraní purpurové pozadí:
// node ryby/tools/cut_gfx.js   (potřebuje Playwright s Chromiem, zpracování běží v canvasu)
// Výstup: tools/obrazky/rez/<název snímku>.webp a rez.json se šířkou a výškou v pixelech,
// textury bloků tools/obrazky/rez/tex_<materiál>.jpg a vrstvy pozadí gfx/bg_<vrstva>.(jpg|webp).
// Pak pusť node ryby/tools/gen_gfx.js, který snímky vloží do atlasu místo vektorové kresby.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const DIR = path.join(__dirname, 'obrazky'), OUT = path.join(DIR, 'rez');

// zdrojový soubor (bez přípony) → názvy snímků zleva doprava
const EX = ['klid', 'mrk', 'lek', 'zasah', 'smich'];
const SRC = {};
for (const t of ['medvide', 'medved', 'kotlik', 'grizzly']) SRC[t] = EX.map(e => 'bear_' + t + '_' + e);
for (const t of ['pstruh', 'stika', 'sumec', 'uhor', 'pelikan', 'zizala', 'ledovka']) SRC[t] = ['fish_' + t + '_0', 'fish_' + t + '_1'];
SRC.sardinka = ['fish_sardinky_0', 'fish_sardinky_1'];
SRC.ctverzubec = ['fish_ctverzubec_0', 'fish_ctverzubec_1', 'fish_ctverzubec_big'];

// textury bloků: zmenšený čtverec; vrstvy pozadí: [soubor, šířka, horní okraj ořezu 0–1, průhledné pozadí, typ]
const TEX = ['led', 'drevo', 'kamen'], TEXW = 256;
const BG = { obloha: [1600, 0, false, 'jpeg'], hory: [1600, 0, true, 'webp'], les: [1600, 0, true, 'webp'], zem: [1600, 0.575, false, 'jpeg'] };

// běží v prohlížeči: ořízne, odstraní purpurové pozadí spojené s okrajem a zmenší na šířku w
function layer({ src, w, top, key, type }) {
  return new Promise(ok => {
    const im = new Image();
    im.onload = () => {
      const y0 = Math.round(im.height * top), W = im.width, H = im.height - y0, cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      const c = cv.getContext('2d'); c.drawImage(im, 0, -y0);
      if (key) {
        const d = c.getImageData(0, 0, W, H), p = d.data, mg = i => Math.min(p[i], p[i + 2]) - p[i + 1], bg = new Uint8Array(W * H), st = [];
        for (let x = 0; x < W; x++) st.push(x);
        while (st.length) {
          const k = st.pop();
          if (bg[k] || mg(k * 4) < 20) continue; // vrstvy nemají purpurové barvy, práh může být nízko
          bg[k] = 1; const x = k % W;
          if (x > 0) st.push(k - 1); if (x < W - 1) st.push(k + 1); if (k >= W) st.push(k - W); if (k < W * (H - 1)) st.push(k + W);
        }
        for (let k = 0; k < W * H; k++) {
          const i = k * 4;
          if (bg[k]) { p[i + 3] = 0; continue; }
          const m = mg(i); if (m > 0) { p[i] -= m; p[i + 2] -= m; } // zbytky purpurového nádechu (záře kolem stromů)
          const x = k % W, edge = (x > 0 && bg[k - 1]) || (x < W - 1 && bg[k + 1]) || (k >= W && bg[k - W]) || (k < W * (H - 1) && bg[k + W]);
          if (!edge) continue;
          const a = Math.max(0, Math.min(1, 1 - (mg(i) - 10) / 50));
          p[i + 3] = a * 255;
          if (a > 0) for (const [j, b] of [[0, 250], [1, 15], [2, 238]]) p[i + j] = Math.max(0, Math.min(255, (p[i + j] - (1 - a) * b) / a));
        }
        c.putImageData(d, 0, 0);
      }
      const o = document.createElement('canvas'), h = Math.round(H * w / W);
      o.width = w; o.height = h;
      const oc = o.getContext('2d'); oc.imageSmoothingQuality = 'high'; oc.drawImage(cv, 0, 0, w, h);
      ok(o.toDataURL('image/' + type, 0.85));
    };
    im.src = src;
  });
}

// běží v prohlížeči: najde postavy oddělené pozadím, odstraní pozadí a vrátí PNG
const MAXW = 360; // nejširší snímek postavy v pixelech (víc se na displeji neuplatní)
function cut({ src, n, maxw }) {
  return new Promise(ok => {
    const im = new Image();
    im.onload = () => {
      const W = im.width, H = im.height, cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      const c = cv.getContext('2d'); c.drawImage(im, 0, 0);
      const d = c.getImageData(0, 0, W, H), p = d.data;
      // „purpurovost“: o kolik je červená i modrá nad zelenou (pozadí ~230, postava < 0)
      const mg = i => Math.min(p[i], p[i + 2]) - p[i + 1];
      // pozadí = vše purpurové spojené s okrajem obrázku nebo s čistě purpurovou plochou (vnitřek postavy nic neztratí)
      const bg = new Uint8Array(W * H), st = [];
      for (let x = 0; x < W; x++) st.push(x, (H - 1) * W + x);
      for (let y = 0; y < H; y++) st.push(y * W, y * W + W - 1);
      for (let k = 0; k < W * H; k++) if (mg(k * 4) > 150) st.push(k); // i uzavřené kusy pozadí (ucho kotlíku)
      while (st.length) {
        const k = st.pop();
        if (bg[k] || mg(k * 4) < 60) continue;
        bg[k] = 1;
        const x = k % W;
        if (x > 0) st.push(k - 1); if (x < W - 1) st.push(k + 1);
        if (k >= W) st.push(k - W); if (k < W * (H - 1)) st.push(k + W);
      }
      // okrajové pixely postavy: průhlednost podle purpurovosti, barva bez purpurového nádechu
      for (let k = 0; k < W * H; k++) {
        const i = k * 4;
        if (bg[k]) { p[i + 3] = 0; continue; }
        const x = k % W, edge = (x > 0 && bg[k - 1]) || (x < W - 1 && bg[k + 1]) || (k >= W && bg[k - W]) || (k < W * (H - 1) && bg[k + W]);
        if (!edge) continue;
        const a = Math.max(0, Math.min(1, 1 - (mg(i) - 10) / 50));
        p[i + 3] = a * 255;
        if (a > 0) for (const [j, b] of [[0, 250], [1, 15], [2, 238]]) p[i + j] = Math.max(0, Math.min(255, (p[i + j] - (1 - a) * b) / a));
      }
      c.putImageData(d, 0, 0);
      // sloupce s postavou → úseky; spojí se do n nejširších
      const col = new Array(W).fill(0);
      for (let k = 0; k < W * H; k++) if (!bg[k]) col[k % W]++;
      let runs = [];
      for (let x = 0; x < W; x++) if (col[x] > 2) { const r = runs[runs.length - 1]; if (r && x - r[1] < 4) r[1] = x; else runs.push([x, x]); }
      runs = runs.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, n).sort((a, b) => a[0] - b[0]);
      ok(runs.map(([x0, x1]) => {
        let y0 = H, y1 = 0;
        for (let y = 0; y < H; y++) for (let x = x0; x <= x1; x++) if (!bg[y * W + x]) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        const w = x1 - x0 + 1, h = y1 - y0 + 1, k = Math.min(1, maxw / w), o = document.createElement('canvas');
        o.width = Math.round(w * k); o.height = Math.round(h * k);
        const oc = o.getContext('2d'); oc.imageSmoothingQuality = 'high'; oc.drawImage(cv, x0, y0, w, h, 0, 0, o.width, o.height);
        return { w: o.width, h: o.height, png: o.toDataURL('image/webp', 0.9) };
      }));
    };
    im.src = src;
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const meta = {}, br = await chromium.launch(), pg = await br.newPage();
  try {
    for (const [file, names] of Object.entries(SRC)) {
      const f = ['.png', '.jpg', '.jpeg', '.webp'].map(e => path.join(DIR, file + e)).find(fs.existsSync);
      if (!f) continue;
      const mime = f.endsWith('.png') ? 'image/png' : f.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
      const res = await pg.evaluate(cut, { src: 'data:' + mime + ';base64,' + fs.readFileSync(f).toString('base64'), n: names.length, maxw: MAXW });
      if (res.length !== names.length) throw new Error(`${path.basename(f)}: nalezeno ${res.length} postav místo ${names.length}`);
      res.forEach((r, i) => {
        fs.writeFileSync(path.join(OUT, names[i] + '.webp'), Buffer.from(r.png.split(',')[1], 'base64'));
        meta[names[i]] = [r.w, r.h];
      });
      console.log(path.basename(f) + ': ' + names.length + ' snímků');
    }
    const src = file => { const f = ['.png', '.jpg', '.jpeg', '.webp'].map(e => path.join(DIR, file + e)).find(fs.existsSync); return f && 'data:image/' + (f.endsWith('.png') ? 'png' : f.endsWith('.webp') ? 'webp' : 'jpeg') + ';base64,' + fs.readFileSync(f).toString('base64'); };
    const save = (to, url) => fs.writeFileSync(to, Buffer.from(url.split(',')[1], 'base64'));
    for (const m of TEX) {
      const s = src(m); if (!s) continue;
      save(path.join(OUT, 'tex_' + m + '.jpg'), await pg.evaluate(layer, { src: s, w: TEXW, top: 0, key: false, type: 'jpeg' }));
      console.log(m + ': textura');
    }
    for (const [n, [w, top, key, type]] of Object.entries(BG)) {
      const s = src(n); if (!s) continue;
      const to = path.join(__dirname, '../gfx/bg_' + n + '.' + (type === 'jpeg' ? 'jpg' : type));
      save(to, await pg.evaluate(layer, { src: s, w, top, key, type }));
      console.log(n + ': pozadí ' + (fs.statSync(to).size / 1024 | 0) + ' kB');
    }
  } finally { await br.close(); }
  fs.writeFileSync(path.join(OUT, 'rez.json'), JSON.stringify(meta, null, 1) + '\n');
})();
