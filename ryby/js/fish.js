'use strict';
// ---------- schopnosti ryb (jedna funkce na typ) ----------
// Funkce dostane hru a entitu ryby; volá se nejvýš jednou za let, před prvním nárazem.
// Čísla jsou ve FISH[typ].ab. Každá schopnost ohlásí událost 'ab' pro efekty a zvuk.
const ABILITY = {
  // hejno: přibudou dvě ryby nad a pod, dráhy se rozevřou
  sardinky(g, f) {
    const sp = Math.hypot(f.vx, f.vy) || 1, nx = -f.vy / sp, ny = f.vx / sp;
    for (const s of [-1, 1]) {
      const a = s * FISH.sardinky.ab.spread * DEG, c = Math.cos(a), si = Math.sin(a);
      const e = physFish(g.P, f.type, f.x + nx * s * f.r * 2.2, f.y + ny * s * f.r * 2.2, f.vx * c - f.vy * si, f.vx * si + f.vy * c);
      e.used = true;
      g.extra.push(e);
    }
    g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y });
  },

  stika(g, f) {
    const sp = Math.hypot(f.vx, f.vy) || 1, k = FISH.stika.ab.speed / sp;
    f.vx *= k; f.vy *= k;
    f.body.setLinearVelocity({ x: f.vx, y: f.vy });
    g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y });
  },

  ctverzubec(g, f) {
    const a = FISH.ctverzubec.ab;
    physGrow(f, a.r, a.dens);
    physBlast(g.P, f, a.rad, a.imp, a.dmg);
    g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y, r: a.rad });
  },

  // pelikán: pod sebou shodí ryby, padají skoro kolmo; nesrazí se s ním (začínají pod jeho tělem)
  pelikan(g, f) {
    const a = FISH.pelikan.ab, d = FISH[a.fish];
    for (let i = 0; i < a.n; i++) {
      const e = physFish(g.P, a.fish, f.x + (i - (a.n - 1) / 2) * a.gap, f.y - f.r - d.r - 0.12, f.vx * 0.25, -2);
      e.used = true;
      g.extra.push(e);
    }
    g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y });
  },

  // žížala: vlasec ji trhne zpět, takže spadne blíž
  zizala(g, f) {
    const a = FISH.zizala.ab;
    f.vx *= a.k; f.vy += a.up;
    f.body.setLinearVelocity({ x: f.vx, y: f.vy });
    g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y });
  },

  uhor(g, f) {
    const a = FISH.uhor.ab, to = [];
    for (const e of g.P.ents) {
      if (e.kind !== 'bear' || e.dead) continue;
      const d = Math.hypot(e.x - f.x, e.y - f.y);
      if (d >= a.rad) continue;
      physDamage(g.P, e, null, a.dmg * (1 - 0.5 * d / a.rad));
      to.push(e.x, e.y);
    }
    g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y, r: a.rad, to });
  },
};

// ---------- řízení za letu (bez klepnutí) ----------
// Volá se každý krok letu před prvním nárazem.
const FLY = {
  // kandiru: když volnou cestou (i úzkou mezerou) vidí blízkého medvěda před sebou, stočí se k němu
  kandiru(g, f) {
    const a = FISH.kandiru.seek, sp = Math.hypot(f.vx, f.vy);
    let best = null, bd = a.rad;
    for (const e of g.P.ents) {
      if (e.kind !== 'bear' || e.dead) continue;
      const dx = e.x - f.x, dy = e.y - f.y, d = Math.hypot(dx, dy);
      if (d < bd && dx * f.vx + dy * f.vy > 0) { best = e; bd = d; }
    }
    if (!best) return;
    // k medvědovi zatáčí vždy trochu (najde okolí mezery), naplno až když ho mezerou vidí
    const tr = physClear(g.P, f, best) ? a.turn : a.turn * a.weak;
    const vx = f.vx + ((best.x - f.x) / bd * sp - f.vx) * tr, vy = f.vy + ((best.y - f.y) / bd * sp - f.vy) * tr;
    const k = sp / (Math.hypot(vx, vy) || 1);
    f.vx = vx * k; f.vy = vy * k;
    f.body.setLinearVelocity({ x: f.vx, y: f.vy });
    if (!f.lock) { f.lock = true; g.ev.push({ k: 'ab', m: f.type, x: f.x, y: f.y }); }
  },
};

function fishAbility(g, f) {
  const fn = ABILITY[f.type];
  if (!fn || f.used || f.hit || f.dead) return false;
  f.used = true;
  fn(g, f);
  return true;
}
