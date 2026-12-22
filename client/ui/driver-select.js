// Scelta di pet, kart, cappello e occhi: griglia intera da soli, un pannello a testa col nastro dei pets in compagnia.
import { C, plate, board, rect, chip, drawKart, ride, shadowBlob, ease, wrapText, fitText } from './kit.js';
import { petOf, petGrid, petStrip, stripStep, petVoice, bubble, cycle, lookRows, lookName, turnLook, statRow, STATS, SIDE } from './pets.js';
import { createFocus } from './focus.js';
import { deviceTag } from './players.js';
import { keycap } from './chrome.js';
import { padCap, padInk } from './pad-art.js';
import { padKind } from '../game/pad.js';
import { PLAYER_COLORS, liveries } from '../game/setup.js';
import { CHARACTERS, KARTS } from '/shared/constants.js';

const PLAYER = PLAYER_COLORS;
const ROOM = [0, 1, 2, 3];

export function createDriverSelect(app) {
  const { art, input, audio, chrome, scene, save, flow } = app;
  const nav = createFocus({ input, audio });
  const team = ROOM.map(() => ({ row: 0, ready: false, slide: 0 }));
  const shown = ROOM.map(() => ({}));                 // valori animati delle barre
  const icons = new Map();
  let t = 0, spin = 0, picks = [], locked = null;

  const statsOf = (p) => {
    const c = petOf(p.char).stats, k = KARTS.find((e) => e.id === p.body).stats;
    return Object.fromEntries(STATS.map(([id]) => [id, c[id] + k[id]]));
  };
  // Preparare un kart costa qualche millisecondo: lo si chiede solo quando la scelta sta ferma un attimo.
  const ready = ROOM.map(() => null), since = ROOM.map(() => 0);
  function kartOf(i, p) {
    const color = liveries(picks.slice(0, flow.players))[i], key = `${p.char}/${p.body}/${color || ''}/${p.hat}/${p.eyes}`;
    if (ready[i]?.want !== key) { ready[i] = { ...ready[i], want: key }; since[i] = t; }
    if (ready[i].key !== key && (t - since[i] > 0.09 || !ready[i].set)) {
      // Chi scorre veloce non fa chiasso: parla solo il pet su cui ci si ferma.
      if (ready[i].set && ready[i].char !== p.char) petVoice(audio, p.char);
      Object.assign(ready[i], { key, char: p.char, set: ride(art, p, color) });
    }
    return ready[i].set;
  }
  const bodyIcon = (body) => {
    if (!icons.has(body)) icons.set(body, art.kart(picks[0].char, body));
    return icons.get(body);
  };

  function confirm() { save.persist(); flow.afterDrivers(); }

  function preview(ctx, i, cx, by, scale) {
    const set = kartOf(i, picks[i]);
    // Cappello alto su un pet alto: il kart scende quanto basta perché la punta resti nello schermo.
    by += Math.min(14, Math.max(0, Math.max(...set.frames.map((f) => f.ay)) * scale - by + 4));
    for (let r = 0; r < 10; r++) {
      const hw = Math.round(36 * scale * Math.sqrt(1 - ((r - 4.5) / 5.5) ** 2));
      rect(ctx, cx - hw, by - 6 + r, hw * 2, 1, r % 2 ? C.violet : C.plum);
    }
    rect(ctx, cx - 24 * scale, by + 4, 48 * scale, 3, C.ink);
    shadowBlob(ctx, cx, by - 1, 34 * scale);
    drawKart(ctx, art, set, spin, cx, by - 1, scale);
  }

  /** Statistiche di pet e kart sommate; le tacche inseguono la scelta. */
  function bars(ctx, i, x, y, w) {
    const s = statsOf(picks[i]);
    for (const [id] of STATS) shown[i][id] = (shown[i][id] ?? s[id]) + (s[id] - (shown[i][id] ?? s[id])) * 0.25;
    statRow(ctx, art, shown[i], x, y, w, PLAYER[i]);
  }

  /** Riquadri dei giocatori: in due metà affiancate, in tre e quattro gli stessi quadranti che avranno in gara. */
  const panel = (i) => (flow.players === 2 ? { x: i * 240 + 8, y: 34, w: 224, h: 218 } : { x: (i % 2) * 236 + 6, y: 31 + (i >> 1) * 120, w: 232, h: 117 });
  /** Le quattro righe di ciascuno, nell'ordine in cui si scendono: pet, kart, cappello, occhi. Poi il pulsante. */
  const spots = (i) => {
    const b = panel(i), x = b.x + 88, w = 138;
    return flow.players === 2
      ? { size: 32, rows: [{ x: b.x + 6, y: 143, w: 212, h: 36 }, ...[183, 199, 215].map((y) => ({ x: b.x + 6, y, w: 212, h: 14 }))], go: { x: b.x + 52, y: 232, w: 120, h: 18 } }
      : { size: 16, rows: [{ x, y: b.y + 5, w, h: 20 }, { x, y: b.y + 28, w, h: 13 }, { x, y: b.y + 44, w: 67, h: 13 }, { x: x + 71, y: b.y + 44, w: 67, h: 13 }], go: { x, y: b.y + 98, w, h: 15 } };
  };
  const inside = (p, b) => p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h;

  function updateTeam() {
    const n = flow.players;
    /** `step`: di quanto si cambia la riga scelta, per chi tocca un pet lontano nel nastro. */
    const act = (i, a, step = a === 'left' ? -1 : 1) => {
      const d = team[i];
      if (a === 'back') {
        audio.sfx('menuBack');
        if (d.ready) d.ready = false; else app.go('class');
      } else if (d.ready) return;
      else if (a === 'ok') { audio.sfx('menuOk'); d.ready = true; if (team.slice(0, n).every((e) => e.ready)) confirm(); }
      else if (a === 'up' || a === 'down') { audio.sfx('menuMove'); d.row = (d.row + (a === 'up' ? 3 : 1)) % 4; }
      else {
        audio.sfx('menuMove');
        if (d.row === 0) { picks[i].char = cycle(CHARACTERS, picks[i].char, step); d.slide += step; }
        else if (d.row === 1) picks[i].body = cycle(KARTS, picks[i].body, step);
        else turnLook(picks[i], d.row === 2 ? 'hat' : 'eyes', step);
      }
    };
    let personal = false;
    for (let i = 0; i < n; i++) {
      const m = input.menu(i);
      personal ||= m.back;
      for (const a of ['back', 'ok', 'up', 'down', 'left', 'right']) if (m[a]) { act(i, a); break; }
    }
    // Esc non è di nessuno in particolare: riporta tutti alla schermata prima.
    if (!personal && input.menu().back) { audio.sfx('menuBack'); return app.go('class'); }
    const p = input.pointer();
    if (!p.pressed) return;
    if (p.x < 32 && p.y < 30) { audio.sfx('menuBack'); return app.go('class'); }
    for (let i = 0; i < n; i++) {
      const { rows, go, size } = spots(i), r = rows.findIndex((b) => inside(p, b));
      if (r === 0) { const n = stripStep(rows[0], size, p.x); team[i].row = 0; if (n) act(i, 'right', n); }
      else if (r > 0) { team[i].row = r; act(i, p.x < rows[r].x + rows[r].w / 2 ? 'left' : 'right'); }
      else if (inside(p, go)) act(i, team[i].ready ? 'back' : 'ok');
    }
  }

  function choiceRows(ctx, i) {
    const d = team[i], p = picks[i], { rows, go, size } = spots(i), big = flow.players === 2, small = { shadow: null, font: 'small' };
    petStrip(ctx, art, p, rows[0], size, { sel: d.row === 0 && !d.ready, slide: d.slide });
    // Nei quadranti lo spazio è poco: a scelta fatta le righe lasciano il posto al fumetto.
    if (big || !d.ready) [KARTS.find((c) => c.id === p.body).name, lookName(p, 0), lookName(p, 1)].forEach((name, n) => {
      const b = rows[n + 1], sel = d.row === n + 1 && !d.ready, ink = sel ? C.ink : C.cream, arrow = { ...small, color: sel ? C.wine : C.lilac }, ty = b.y + (b.h >> 1) - 4;
      plate(ctx, b.x, b.y, b.w, b.h, { sel, screws: false });
      if (big) art.text(ctx, ['Kart', 'Cappello', 'Occhi'][n], b.x + 10, ty, { ...small, color: sel ? C.ink : C.sand });
      const x0 = big ? b.x + 84 : b.x;
      art.text(ctx, name, (x0 + b.x + b.w) / 2, ty, { ...small, color: ink, align: 'center' });
      art.text(ctx, '←', x0 + 5, ty, arrow);
      art.text(ctx, '→', b.x + b.w - 5, ty, { ...arrow, align: 'right' });
    });
    const pulse = Math.floor(t * 2) % 2;
    plate(ctx, go.x, go.y, go.w, go.h, { screws: false, ...(d.ready ? { fill: C.green, light: C.cream, shade: '#2c7a3a' } : {}) });
    art.text(ctx, d.ready ? 'Pronto!' : 'Conferma', go.x + go.w / 2, go.y + 3, { color: d.ready ? C.ink : pulse ? C.yellow : C.cream, shadow: null, align: 'center', font: big ? 'big' : 'small' });
  }

  function drawTeam(ctx) {
    const n = flow.players, devices = input.devices(), small = { shadow: null, font: 'small' };
    chrome.header(ctx, nav, 'Pet e kart', { accent: flow.accent, t, sub: `${flow.title}  ${n} giocatori` });
    for (let i = 0; i < n; i++) {
      const { x, y, w, h } = panel(i), seat = input.seats.list[i], dev = devices.find((e) => e.dev === seat?.dev), ch = petOf(picks[i].char);
      board(ctx, x, y, w, h, { accent: PLAYER[i] });
      const name = seat?.missing ? 'Scollegato' : dev?.name || 'Gamepad', tint = seat?.missing ? C.pink : C.lilac;
      choiceRows(ctx, i);
      if (n === 2) {
        art.text(ctx, ch.name, x + w - 10, y + 7, { color: C.yellow, shadow: C.ink, align: 'right', font: 'big' });
        art.text(ctx, ch.desc, x + w - 10, y + 23, { ...small, color: C.sand, align: 'right' });
        preview(ctx, i, x + 48, 122, 1);
        deviceTag(ctx, art, seat?.dev || 'p0', fitText(art, name, 100, { font: 'small' }), x + 38, y + 10, tint);
        bars(ctx, i, x + 101, 72, 24);
        bubble(ctx, art, ch.quip, x + 97, 96, 122, { tail: 104, minH: 39 });
      } else {
        deviceTag(ctx, art, seat?.dev || 'p0', fitText(art, name, 64, { font: 'small' }), x + 6, y + h - 14, tint);
        preview(ctx, i, x + 43, y + 90, 1);
        art.text(ctx, ch.name, x + 37, y + 10, { ...small, color: C.yellow, shadow: C.ink });
        if (team[i].ready) bubble(ctx, art, ch.quip, x + 94, y + 40, 131, { tail: y + 48, minH: 38 });
        else {
          bars(ctx, i, x + 89, y + 59, 28);
          wrapText(art, ch.desc, 138, { font: 'small' }).forEach((l, k) => art.text(ctx, l, x + 157, y + 77 + k * 9, { ...small, color: C.lilac, align: 'center' }));
        }
      }
      chip(ctx, x + 5, y + 6, 28, 16, C.ink, 2); chip(ctx, x + 6, y + 7, 26, 14, PLAYER[i], 2);
      art.text(ctx, `G${i + 1}`, x + 19, y + 10, { color: C.ink, shadow: null, align: 'center', font: 'small' });
    }
    if (n === 3) helpPanel(ctx);
  }

  /** In tre il quarto quadrante resta libero anche in gara: qui spiega i comandi, là farà da tabellone. */
  function helpPanel(ctx) {
    const { x, y, w, h } = panel(3);
    board(ctx, x, y, w, h, { accent: C.lilac });
    const kinds = [...new Set(input.seats.list.filter((s) => s.dev[0] === 'p').map((s) => padKind(s.padId)))];
    const caps = (k, keys) => [...kinds.map((kind) => [padCap(k, kind), { color: padInk(k, kind) }]), ...keys.map((s) => [s])];
    [['Stick o frecce', 'scegli'], [caps('A', ['Spazio', 'Invio']), 'conferma'], [caps('B', ['Q', 'Backspace']), 'annulla'], [[['Esc']], 'torna indietro']].forEach(([a, b], i) => {
      let cx = x + 14;
      if (typeof a === 'string') art.text(ctx, a, cx, y + 16 + i * 16, { color: C.cream, shadow: null, font: 'small' });
      else for (const [label, style] of a) cx += keycap(ctx, art, label, cx, y + 14 + i * 16, style) + 3;
      art.text(ctx, b, x + w - 14, y + 16 + i * 16, { color: C.lilac, shadow: null, align: 'right', font: 'small' });
    });
    art.text(ctx, 'Si parte quando siete tutti pronti', x + w / 2, y + h - 22, { color: C.yellow, shadow: null, align: 'center', font: 'small' });
  }

  function drawSolo(ctx) {
    chrome.header(ctx, nav, 'Pet e kart', { accent: flow.accent, t });
    petGrid(ctx, art, nav, picks[0], 12, 36, PLAYER[0]);
    KARTS.forEach((k, i) => {
      const x = 12 + (i % 3) * 68, y = 145 + Math.floor(i / 3) * 53, on = picks[0].body === k.id;
      const foc = nav.zone(`k:${k.id}`, x, y, 68, 52, { to: SIDE[i] }), up = foc ? 2 : 0;
      plate(ctx, x, y - up, 66, 50, { sel: foc, screws: false, ...(on && !foc ? { fill: PLAYER[0], light: C.cream, shade: C.wine } : {}) });
      chip(ctx, x + 4, y + 3 - up, 58, 32, on || foc ? C.night : C.ink, 2);
      ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y + 3 - up, 58, 32); ctx.clip();
      drawKart(ctx, art, bodyIcon(k.id), foc ? spin : 14, x + 32, y + 28 - up, 1);
      ctx.restore();
      art.text(ctx, k.name, x + 33, y + 38 - up, { color: on || foc ? C.ink : C.cream, shadow: null, align: 'center', font: 'small' });
    });
    const c = petOf(picks[0].char), k = KARTS.find((e) => e.id === picks[0].body);
    const px = Math.round(224 + (1 - ease.out(t / 0.3)) * 60);
    board(ctx, px, 34, 246, 152, { accent: PLAYER[0] });
    preview(ctx, 0, px + 160, 156, 2);
    art.text(ctx, c.name, px + 10, 41, { color: C.yellow, shadow: C.ink, font: 'big' });
    wrapText(art, c.desc, 100, { font: 'small' }).forEach((l, i) => art.text(ctx, l, px + 10, 57 + i * 10, { color: C.sand, shadow: null, font: 'small' }));
    bubble(ctx, art, c.quip, px + 8, 82, 96, { side: 'right', tail: 88 });
    // Il kart grande arriva fin qui: una fascia scura tiene leggibili le statistiche.
    ctx.globalAlpha = 0.78; rect(ctx, px + 2, 166, 242, 18, C.night); ctx.globalAlpha = 1;
    bars(ctx, 0, px + 8, 168, 47);
    lookRows(ctx, chrome, nav, picks[0], px, 190, 244);
    chrome.button(ctx, nav, 'go', locked ? 'Si parte!' : 'Avanti', px + 58, 228, 130, 21, { font: 'big', color: C.orange });
  }

  return {
    music: 'menu',
    enter() {
      t = 0; locked = null; scene.set(flow.sky);
      picks = save.profile.picks;
      team.forEach((d) => { d.row = 0; d.ready = false; d.slide = 0; });
      ready.fill(null);
      nav.sel = `c:${picks[0].char}`;
      icons.clear();
    },
    update(dt) {
      t += dt; spin = (spin + dt * 7) % 24;
      for (const d of team) d.slide *= Math.max(0, 1 - dt * 14);
      if (flow.players > 1) return updateTeam();
      const ev = nav.update();
      if (!ev) return;
      if (ev.type === 'back') return app.go('class');
      const [kind, id] = (ev.id || '').split(':');
      if (ev.type === 'left' || ev.type === 'right') { turnLook(picks[0], ev.id, ev.type === 'left' ? -1 : 1); return; }
      // Il pet segue il cursore; la conferma scende ai kart e poi al via, senza passi a vuoto.
      if (kind === 'c') { if (picks[0].char !== id) picks[0].char = id; if (ev.type === 'ok') nav.sel = `k:${picks[0].body}`; }
      else if (kind === 'k') { picks[0].body = id; if (ev.type === 'ok') nav.sel = 'go'; }
      else if (kind === 'go' && ev.type === 'ok') confirm();
    },
    draw(ctx) {
      scene.draw(ctx);
      nav.begin();
      if (flow.players > 1) drawTeam(ctx);
      else drawSolo(ctx);
      if (flow.players === 1) chrome.footer(ctx, [['arrows', 'Scegli'], ['ok', 'Conferma'], ['back', 'Indietro']]);
      nav.end();
    },
  };
}
