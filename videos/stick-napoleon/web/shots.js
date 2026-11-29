// ---------- "What if Napoleon wasn't short?" ----------
// Times are seconds of the reference take (audio/words_ref.json, a placeholder estimate until a real voice is recorded).
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const pop = (lt, at, d = .25) => backOut(clamp((lt - at) / d));
const SHOTS = [];
const shot = (start, end, tr, draw) => SHOTS.push({ start, end, tr, draw });
const camOf = (t, lt, o) => { const hh = handheld(t, o.hh || 3); return { x: o.x + hh[0] + (o.vx || 0) * lt, y: o.y + hh[1] + (o.vy || 0) * lt, z: o.z + (o.vz || 0) * lt, r: o.r || 0 }; };
function punchZ(lt, at, amt = .06) { const k = lt - at; return k < 0 ? 0 : amt * Math.exp(-k * 7) * Math.sin(Math.min(k * 14, Math.PI)); }

// A — hook: worm's-eye, Napoleon towers over the camera, a tape measure shoots up beside him
shot(0, 2.39, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 960, z: 1.02, vz: .035, vy: -14, r: -.02 });
  applyCam(ctx, cam, .1); drawSky(ctx, '#f39a4a', '#ffe2a8', -300, 1500);
  applyCam(ctx, cam, .12); drawSun(ctx, 760, 760, 120, t, 1.2);
  applyCam(ctx, cam, .25); drawCloud(ctx, 150 + t * 8, 300, 120, 2, .9); drawCloud(ctx, 980 + t * 5, 520, 90, 4, .85);
  applyCam(ctx, cam, .6); hills(ctx, 1500, ['#5b8f4a', '#3c6e3a']);
  applyCam(ctx, cam, 1);
  flagFR(ctx, 120, 360, 300, 190, t);
  const up = easeOut(clamp(lt / 1.1));
  tape(ctx, 900, 1900, 1550 * up, -Math.PI / 2, 70, 90);
  const q = pop(lt, 1.82);
  drawStick(ctx, C(NAP, { x: 520, y: 2230, s: 1720, arms: handInCoat, headTilt: -.05 + Math.sin(t * 1.3) * .02,
    face: { eyes: lt > 1.3 ? 'smug' : 'normal', look: [.3, -.3], mouth: lt > 1.3 ? 'smirk' : 'flat', browOne: lt > 1.3 ? 1 : 0 }, shadow: false }));
  if (q > 0) qmark(ctx, 880, 470, 260 * q, .2 + Math.sin(t * 6) * .05);
});

// B — "the tiny, angry emperor": a tiny Napoleon on a huge throne, stomping
shot(2.39, 5.38, 'whip', (ctx, lt, t) => {
  const ang = lt > 1.93 ? 1 : 0;
  const sk = ang ? shake(t, 10 * Math.exp(-(lt - 1.93) * 2.5), 3) : [0, 0];
  const cam = camOf(t, lt, { x: 540 + sk[0], y: 930 + sk[1], z: 1.0 + punchZ(lt, 1.49, .05) + punchZ(lt, 1.93, .08), vz: .03 });
  applyCam(ctx, cam, .4);
  ctx.fillStyle = '#e9d6b2'; ctx.fillRect(-800, -600, 2700, 2400);
  for (let x = -760; x < 1900; x += 220) { rrect(ctx, x, 120, 120, 900, 60); fillStroke(ctx, '#f3e6c8', 5); }
  curtain(ctx, -120, 420, -100, 1500); curtain(ctx, 1200, 420, -100, 1500, '#a3202c', -1);
  applyCam(ctx, cam, 1);
  for (let i = -6; i < 12; i++) for (let j = 0; j < 6; j++) { rrect(ctx, i * 150 + (j % 2) * 75 - 200, 1330 + j * 90, 150, 90, 0); ctx.fillStyle = (i + j) % 2 ? '#f2ebe0' : '#3b3038'; ctx.fill(); }
  ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(-800, 1330, 2700, 30);
  throne(ctx, 540, 1360, .85);
  const kick = ang ? Math.sin(t * 22) : 0;
  drawStick(ctx, C(NAP, { x: 540, y: 1110, s: 330, shadow: false,
    legs: { L: [.15 + kick * .5, -.1], R: [.15 - kick * .5, -.1] },
    arms: ang ? { L: [2.6 + Math.sin(t * 20) * .3, .4], R: [2.6 - Math.sin(t * 20) * .3, .4] } : { L: [.9, -2.2], R: [.9, -2.2] },
    face: ang ? { eyes: 'normal', mouth: 'teeth', browAng: -.45, look: [0, .2] } : { eyes: 'half', mouth: 'flat', browAng: -.2 } }));
  if (ang) { const k = lt - 1.93; for (let i = 0; i < 3; i++) { const p = ((k * 1.3 + i * .33) % 1); puff(ctx, 540 + (i - 1) * 50 + p * (i - 1) * 60, 760 - p * 230, 26 + p * 30, t, '#ffffff', i + 3, 1 - p); } }
  const b = pop(lt, 1.95, .2); if (b > 0) { burst(ctx, 820, 640, 90 * b, 9, '#ffd23a', 7); burst(ctx, 260, 700, 70 * b, 9, '#ff7a3a', 9); }
});

// C1 — "But when he died in 1821": Saint Helena at night, a calendar card drops in
shot(5.38, 7.39, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 960, z: 1.0, vz: .05, vx: -10 });
  applyCam(ctx, cam, .08); drawSky(ctx, '#0e1638', '#33407a', -300, 1300);
  applyCam(ctx, cam, .1); stars(ctx, 70, 5, t); moon(ctx, 820, 330, 80);
  applyCam(ctx, cam, .5); drawSea(ctx, 1120, t, 2600, ['#2b3f73', '#1b2a55', '#121d40']);
  applyCam(ctx, cam, .7);
  ctx.beginPath(); ctx.moveTo(60, 1140); ctx.quadraticCurveTo(200, 780, 420, 760); ctx.quadraticCurveTo(620, 700, 760, 860); ctx.quadraticCurveTo(920, 940, 1020, 1140); ctx.closePath(); fillStroke(ctx, '#2f3b2e', 6);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(560, 600, 600, 600); ctx.restore();
  rrect(ctx, 400, 700, 170, 100, 6); fillStroke(ctx, '#c9bfa6', 5); path(ctx, [[380, 705], [485, 640], [590, 705]]); fillStroke(ctx, '#6b4a3a', 5);
  rrect(ctx, 460, 730, 40, 40, 4); fillStroke(ctx, '#ffd36a', 4);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(480, 750, 5, 480, 750, 160); g.addColorStop(0, 'rgba(255,200,110,.6)'); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(300, 580, 360, 360); ctx.restore();
  applyCam(ctx, cam, 1);
  const d = easeOut(clamp((lt - 1.2) / .35));
  if (d > 0) {
    const y = lerp(-300, 470, d), r = lerp(-.4, -.06, d);
    paper(ctx, 540, y, 420, 300, r, '#fbf6ea');
    ctx.save(); ctx.translate(540, y); ctx.rotate(r); rrect(ctx, -210, -150, 420, 80, 6); fillStroke(ctx, FR_RED, 6);
    text(ctx, 'MAY', 0, -110, 48, '#fff', null, 0, 'Poppins', 700); text(ctx, '1821', 0, 30, 130, INK, null, 0, 'Lora', 700); ctx.restore();
  }
});

// C2 — "his doctor measured him at five feet two": candle-lit room, the doctor runs a tape along the bed
shot(7.39, 10.07, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 940, z: 1.0, vz: .04, vx: 12 });
  applyCam(ctx, cam, .5);
  ctx.fillStyle = '#4a3a52'; ctx.fillRect(-800, -600, 2700, 2400);
  for (let x = -700; x < 1900; x += 140) line(ctx, x, -600, x, 1800, 6, 'rgba(0,0,0,.12)');
  rrect(ctx, 680, 260, 300, 380, 8); fillStroke(ctx, '#1b2342', 7); stars(ctx, 0, 1, t);
  line(ctx, 830, 260, 830, 640, 6); line(ctx, 680, 450, 980, 450, 6); circle(ctx, 900, 340, 30); ctx.fillStyle = '#f3efd8'; ctx.fill();
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#3a2a2a'; ctx.fillRect(-800, 1180, 2700, 1200);
  bed(ctx, 540, 1180, 1);
  // covered shape under the sheet
  ctx.beginPath(); ctx.moveTo(110, 960); ctx.quadraticCurveTo(160, 850, 330, 880); ctx.quadraticCurveTo(600, 860, 900, 900); ctx.quadraticCurveTo(990, 920, 990, 1000); ctx.lineTo(990, 1070); ctx.lineTo(90, 1070); ctx.closePath(); fillStroke(ctx, '#efe9f6', 6);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(80,60,120,.15)'; ctx.fillRect(0, 980, 1100, 120); ctx.restore();
  // the bicorne on the bedpost
  ctx.save(); ctx.translate(150, 760); ctx.scale(240, 240); bicorne(ctx, 0, 0, .19, .017); ctx.restore();
  candle(ctx, 1000, 1180, .9, t);
  const run = easeInOut(clamp((lt - .55) / 1.0));
  tape(ctx, 120, 840, 860 * run, 0, 50, 70);
  drawStick(ctx, C(DOCTOR, { x: 600, y: 1160, s: 520, lean: .12,
    arms: { L: { ik: [-.38, -.55] }, R: { ik: [lerp(-.3, .45, run), -.55] } },
    face: { eyes: 'normal', look: [lerp(-.6, .6, run), .5], mouth: 'flat', browUp: .5 } }));
  const n = pop(lt, 1.55, .3);
  if (n > 0) { paper(ctx, 540, 430, 360 * n, 220 * n, .05); if (n > .6) text(ctx, '5 ft 2 in', 540, 435, 78, INK, null, 0, 'Lora', 700); }
});
function easeInOut(t) { return ease(t); }

// D — "French feet.": two giant striped socks stomp down
shot(10.07, 11.05, 'whip', (ctx, lt, t) => {
  const st = easeIn(clamp(lt / .3));
  const sk = lt > .3 ? shake(t, 14 * Math.exp(-(lt - .3) * 6), 3) : [0, 0];
  const cam = camOf(t, lt, { x: 540 + sk[0], y: 960 + sk[1], z: 1.0, vz: .05 });
  applyCam(ctx, cam, .3); ctx.fillStyle = FR_BLUE; ctx.fillRect(-800, -600, 1240, 2600); ctx.fillStyle = '#fff'; ctx.fillRect(440, -600, 200, 2600); ctx.fillStyle = FR_RED; ctx.fillRect(640, -600, 1400, 2600);
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * .3; line(ctx, 540, 900, 540 + Math.cos(a) * 1500, 900 + Math.sin(a) * 1500, 40, 'rgba(255,255,255,.08)'); }
  applyCam(ctx, cam, 1);
  for (const s of [-1, 1]) {
    const x = 540 + s * 200, y = lerp(-500, 1080, st) + (s > 0 ? 0 : 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, 1);
    const sock = () => { ctx.beginPath(); ctx.moveTo(-80, -900); ctx.lineTo(80, -900); ctx.lineTo(80, -120); ctx.quadraticCurveTo(220, -110, 230, -20); ctx.quadraticCurveTo(230, 40, 150, 40); ctx.lineTo(-90, 40); ctx.quadraticCurveTo(-100, -40, -80, -120); ctx.closePath(); };
    sock(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.save(); sock(); ctx.clip();
    for (let k = 0; k < 9; k++) { ctx.fillStyle = [FR_BLUE, '#fff', FR_RED][k % 3]; ctx.fillRect(-300, -900 + k * 105, 600, 105); }
    ctx.restore(); sock(); fillStroke(ctx, null, 8); ctx.restore();
  }
  if (lt > .3) { const b = pop(lt, .3, .15); burst(ctx, 540, 1130, 260 * b, 12, '#ffd23a', 4, .5); for (let i = 0; i < 4; i++) puff(ctx, 300 + i * 160, 1150, 60 * b, t, '#f6f1e8', i + 1, 1 - clamp((lt - .5) / .5)); }
});

// E — "A French inch was longer than an English one.": the two inches side by side
shot(11.05, 13.98, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 960, z: 1.0, vz: .025 });
  applyCam(ctx, cam, .3);
  ctx.fillStyle = '#f4e7c8'; ctx.fillRect(-800, -600, 2700, 2600);
  for (let x = -760; x < 1900; x += 60) line(ctx, x, -600, x, 2000, 2, 'rgba(120,90,40,.15)');
  for (let y = -600; y < 2000; y += 60) line(ctx, -800, y, 1900, y, 2, 'rgba(120,90,40,.15)');
  applyCam(ctx, cam, 1);
  const K = 30, fr = 27.07 * K, en = 25.4 * K;  // px per mm
  const x0 = 120;
  const g1 = easeOut(clamp((lt - .2) / .6)), g2 = easeOut(clamp((lt - 1.95) / .6));
  // French inch
  flagFR(ctx, x0, 410, 140, 90, t); text(ctx, 'French inch', x0 + 170, 455, 58, INK, null, 0, 'Poppins', 700, 'left');
  rrect(ctx, x0, 540, fr * g1 * 10 / 10 * 1, 150, 12); fillStroke(ctx, '#ffd84a', 7);
  text(ctx, '2.71 cm', x0 + fr * g1 / 2, 615, 56, INK, null, 0, 'Poppins', 700);
  // English inch
  flagUK(ctx, x0, 790, 140, 90); text(ctx, 'English inch', x0 + 170, 835, 58, INK, null, 0, 'Poppins', 700, 'left');
  rrect(ctx, x0, 920, en * g2, 150, 12); fillStroke(ctx, '#9fd3f0', 7);
  if (g2 > .5) text(ctx, '2.54 cm', x0 + en * g2 / 2, 995, 56, INK, null, 0, 'Poppins', 700);
  // the extra bit
  const ex = pop(lt, 2.4, .3);
  if (ex > 0) {
    ctx.save(); ctx.globalAlpha = clamp(ex); line(ctx, x0 + en, 500, x0 + en, 1110, 7, FR_RED); ctx.setLineDash([]);
    rrect(ctx, x0 + en, 540, fr - en, 150, 0); ctx.fillStyle = 'rgba(217,55,45,.45)'; ctx.fill(); ctx.restore();
    burst(ctx, x0 + fr - 30, 760, 80 * ex, 9, '#ff7a3a', 3);
    text(ctx, '+7%', x0 + fr - 30, 762, 46 * ex, '#fff', INK, 8, 'Poppins', 700);
  }
});

// height chart helper: posts a scale on a wall, units of 'unit' px with labels every 'every'
function heightChart(ctx, x, ground, unitPx, n, labels, col) {
  rrect(ctx, x - 70, ground - unitPx * n - 30, 140, unitPx * n + 30, 10); fillStroke(ctx, col, 6);
  for (let i = 0; i <= n * 12; i++) { const y = ground - i * unitPx / 12, big = i % 12 === 0; line(ctx, x - 70, y, x - 70 + (big ? 80 : 30), y, big ? 6 : 3); if (big && labels[i / 12] != null) text(ctx, labels[i / 12], x + 30, y, 44, INK, null, 0, 'Poppins', 700); }
}
const NAP_S = 640;            // Napoleon's size in both chart shots: head top at .955 * s above the ground
// F1 — "five foot two in Paris": a French wall chart, Paris roofs behind
shot(13.98, 15.81, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 560, y: 900, z: 1.0, vz: .03, vx: 25 });
  applyCam(ctx, cam, .1); drawSky(ctx, '#7ec3ef', '#e6f4fb');
  applyCam(ctx, cam, .3);
  for (let i = 0; i < 9; i++) { const x = -260 + i * 190, h = 330 + (i * 53 % 120); rrect(ctx, x, 950 - h, 170, h + 200, 4); fillStroke(ctx, '#d6cdbd', 5); path(ctx, [[x - 10, 950 - h], [x + 85, 950 - h - 90], [x + 180, 950 - h]]); fillStroke(ctx, '#5d6a86', 5); rrect(ctx, x + 110, 950 - h - 130, 30, 70, 2); fillStroke(ctx, '#a86a4a', 4); for (let k = 0; k < 2; k++) { rrect(ctx, x + 30 + k * 70, 990 - h, 40, 60, 4); fillStroke(ctx, '#ffe7a0', 4); } }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#d9c7a0'; ctx.fillRect(-800, 560, 2700, 600); ctx.fillStyle = '#a58b5c'; ctx.fillRect(-800, 1150, 2700, 900);
  const ground = 1150, pied = NAP_S * .955 / (62 / 12);   // 5 pieds 2 pouces to the top of the head
  heightChart(ctx, 760, ground, pied, 6, ['0', '1', '2', '3', '4', '5', '6'], '#fff7dc');
  flagFR(ctx, 120, 330, 200, 130, t);
  text(ctx, 'PIEDS', 760, ground - pied * 6 - 70, 40, INK, '#fff', 8, 'Poppins', 700);
  drawStick(ctx, C(NAP, { x: 470, y: ground, s: NAP_S, arms: { L: [.3, -.1], R: { ik: [.42, -.95] } }, face: { eyes: 'normal', look: [.6, -.3], mouth: 'flat' } }));
  const m = pop(lt, .79, .25); if (m > 0) { const y = ground - NAP_S * .955; line(ctx, 470, y, 690 + 60 * m, y, 7, FR_RED); rrect(ctx, 840, y - 40, 230 * m, 80, 12); fillStroke(ctx, FR_RED, 5); if (m > .7) text(ctx, "5' 2\"", 955, y, 50, '#fff', null, 0, 'Poppins', 700); }
});
// F2 — "five foot six or seven in London": a brick London wall, an English chart, same man
shot(15.81, 18.41, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 520, y: 900, z: 1.04, vz: .03, vx: -18 });
  applyCam(ctx, cam, .1); drawSky(ctx, '#8b97a8', '#cdd3db');
  applyCam(ctx, cam, .2); drawCloud(ctx, 200 + t * 10, 330, 140, 7, .95); drawCloud(ctx, 860 + t * 6, 260, 110, 8, .95);
  for (let i = 0; i < 24; i++) { const R = rng(i + 3); const x = R() * 1200 - 60, y = ((t * 900 + R() * 900) % 800) + 150; line(ctx, x, y, x - 8, y + 40, 3, 'rgba(70,90,130,.4)'); }
  applyCam(ctx, cam, 1);
  brickWall(ctx, -800, 560, 1900, 1160, '#a5503a', '#7a3526'); ctx.fillStyle = '#5c5d66'; ctx.fillRect(-800, 1150, 2700, 900);
  const ground = 1150, foot = NAP_S * .955 / 5.55;   // ~168 cm in English feet
  heightChart(ctx, 330, ground, foot, 6, ['0', '1', '2', '3', '4', '5', '6'], '#eef3fb');
  flagUK(ctx, 760, 330, 210, 130);
  text(ctx, 'FEET', 330, ground - foot * 6 - 70, 40, INK, '#fff', 8, 'Poppins', 700);
  const happy = lt > 1.0;
  drawStick(ctx, C(NAP, { x: 640, y: ground, s: NAP_S, arms: happy ? { L: [2.5, .3], R: [2.5, .3] } : handInCoat, face: { eyes: happy ? 'happy' : 'wide', look: [-.6, -.3], mouth: happy ? 'grin' : 'o', browUp: 1 } }));
  const m = pop(lt, .9, .25); if (m > 0) { const y = ground - NAP_S * .955; line(ctx, 390, y, 640, y, 7, FR_RED); rrect(ctx, 20, y - 120, 290 * m, 80, 12); fillStroke(ctx, FR_RED, 5); if (m > .7) text(ctx, "5' 6-7\"", 165, y - 80, 50, '#fff', null, 0, 'Poppins', 700); }
});

// G1 — "roughly 168 centimetres": close on a metric tape, a counter ticks up
shot(18.41, 21.0, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 960, z: 1.03, vz: .03, vy: -10 });
  applyCam(ctx, cam, .3); ctx.fillStyle = '#2f3f6e'; ctx.fillRect(-800, -600, 2700, 2600);
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * .2; line(ctx, 540, 700, 540 + Math.cos(a) * 1600, 700 + Math.sin(a) * 1600, 60, 'rgba(255,255,255,.05)'); }
  applyCam(ctx, cam, 1);
  // vertical metric tape scrolling up to 168
  const v = easeOut(clamp((lt - .1) / 1.4)) * 168;
  const px = 9, mid = 760;
  ctx.save(); rrect(ctx, 760, 260, 200, 900, 12); fillStroke(ctx, '#ffd84a', 7); ctx.clip();
  for (let c = Math.floor(v) - 60; c <= v + 60; c++) { if (c < 0) continue; const y = mid - (c - v) * px; const big = c % 10 === 0; line(ctx, 760, y, 760 + (big ? 110 : c % 5 ? 40 : 70), y, big ? 6 : 3); if (big) text(ctx, String(c), 905, y, 44, INK, null, 0, 'Poppins', 700); }
  ctx.restore(); line(ctx, 720, mid, 1000, mid, 8, FR_RED);
  // Napoleon bust, looking at the tape
  drawStick(ctx, C(NAP, { x: 330, y: 1750, s: 1000, shadow: false, arms: { L: [.3, -.1], R: { ik: [.42, -.95] } }, face: { eyes: lt > 1.5 ? 'happy' : 'normal', look: [.8, -.2], mouth: lt > 1.5 ? 'grin' : 'smile' } }));
  rrect(ctx, 160, 300, 520, 200, 26); fillStroke(ctx, '#fff', 7);
  text(ctx, Math.round(v) + ' cm', 420, 402, 110, INK, null, 0, 'Poppins', 700);
  const b = pop(lt, 1.5, .2); if (b > 0 && lt < 2.1) burst(ctx, 640, 300, 60 * b, 9, '#ffd23a', 2);
});
// G2 — "a bit above the average Frenchman of his day": a line-up with the average line
shot(21.0, 23.53, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 880, z: 1.0, vz: .03, vx: 8 });
  applyCam(ctx, cam, .1); drawSky(ctx, '#62b3ec', '#d8f0fb');
  applyCam(ctx, cam, .2); drawCloud(ctx, 220 + t * 6, 330, 100, 1); drawCloud(ctx, 900 + t * 4, 250, 80, 3);
  applyCam(ctx, cam, .5); hills(ctx, 820, ['#8fcf74', '#6fb55e']); tent(ctx, 140, 900, .8); tent(ctx, 950, 880, .7);
  applyCam(ctx, cam, 1);
  const ground = 1150, cm = 2.9;
  const people = [[150, 161, 0], [345, 164, 0], [540, 168, 1], [735, 159, 0], [930, 165, 0]];
  people.forEach(([x, h, nap], i) => {
    const s = h * cm / .955;
    drawStick(ctx, C(nap ? NAP : SOLDIER, { x, y: ground, s, arms: nap ? handInCoat : { L: [.15, -.05], R: [.15, -.05] },
      face: nap ? { eyes: lt > .6 ? 'smug' : 'normal', mouth: lt > .6 ? 'smirk' : 'smile', look: [0, -.2] } : { eyes: 'normal', look: [i < 2 ? .7 : -.7, 0], mouth: 'flat' } }));
  });
  const a = clamp((lt - .1) / .5); const ay = ground - 164 * cm;
  ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([30, 22]); line(ctx, -100, ay, 1180, ay, 8, FR_RED); ctx.setLineDash([]); ctx.restore();
  if (a > 0) { rrect(ctx, 760, ay - 110, 290, 72, 14); fillStroke(ctx, FR_RED, 5); text(ctx, 'average', 905, ay - 74, 44, '#fff', null, 0, 'Poppins', 700); }
  const up = pop(lt, .6, .3); if (up > 0) { const yy = ground - 168 * cm - 70 - Math.sin(t * 6) * 8; path(ctx, [[540, yy - 70 * up], [580, yy], [500, yy]]); fillStroke(ctx, '#ffd23a', 5); }
});

// H — "So where did the myth come from?": extreme close-up, magnifying glass, question marks
shot(23.53, 25.76, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 960, z: 1.0, vz: .05 });
  applyCam(ctx, cam, .3); ctx.fillStyle = '#6b4a8a'; ctx.fillRect(-800, -600, 2700, 2600);
  for (let i = 0; i < 6; i++) { rrect(ctx, -200 + i * 260, 80, 200, 260, 10); fillStroke(ctx, ['#c9962e', '#8a5a2a'][i % 2], 6); rrect(ctx, -180 + i * 260, 100, 160, 220, 4); ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fill(); }
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(NAP, { x: 540, y: 2980, s: 2600, shadow: false, arms: { L: [.2, -.1], R: [.2, -.1] }, headTilt: Math.sin(t * 2) * .04,
    face: { eyes: 'normal', eyesR: 'wide', look: [.2, -.4 + Math.sin(t * 3) * .2], mouth: 'o', browUp: .8, browOne: 1 } }));
  // magnifier over his right eye
  const ex = 540 + .072 * 2600, ey = 2980 - .77 * 2600;
  line(ctx, ex + 110, ey + 110, ex + 330, ey + 420, 34, '#6a3e22'); circle(ctx, ex, ey, 150); ctx.save(); ctx.globalAlpha = .25; ctx.fillStyle = '#cde9ff'; ctx.fill(); ctx.restore(); fillStroke(ctx, null, 18, '#c9962e'); circle(ctx, ex, ey, 150); fillStroke(ctx, null, 6);
  [[.0, 170, 320, -.3], [.4, 900, 300, .25], [1.0, 130, 700, .15], [1.6, 940, 660, -.2]].forEach(([at, x, y, r], i) => { const q = pop(lt, at, .2); if (q > 0) qmark(ctx, x, y + Math.sin(t * 4 + i) * 10, 170 * q, r); });
});

// I — "British cartoonists drew him as a tiny boy throwing tantrums": the cartoon being drawn
function bigBicorne(ctx, hx, hy, hr, lw) { ctx.save(); ctx.translate(hx, hy - hr * .5); ctx.scale(1.9, 1.9); ctx.translate(-hx, -(hy - hr * .5)); bicorne(ctx, hx, hy, hr, lw / 1.9); ctx.restore(); }
shot(25.76, 29.42, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 560, y: 900, z: 1.0, vz: .035, vx: -10 });
  applyCam(ctx, cam, .3); ctx.fillStyle = '#7a8a9c'; ctx.fillRect(-800, -600, 2700, 2600);
  rrect(ctx, -60, 160, 330, 440, 8); fillStroke(ctx, '#3a4658', 7);
  for (let i = 0; i < 18; i++) { const R = rng(i + 9); const x = -40 + R() * 290, y = 180 + ((t * 500 + R() * 400) % 400); line(ctx, x, y, x - 6, y + 26, 3, 'rgba(200,220,255,.5)'); }
  line(ctx, 105, 160, 105, 600, 7); line(ctx, -60, 380, 270, 380, 7);
  flagUK(ctx, 880, 180, 170, 105);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#6a4a32'; ctx.fillRect(-800, 1180, 2700, 900);
  // easel
  line(ctx, 420, 1180, 560, 280, 16, '#8a5a32'); line(ctx, 900, 1180, 760, 280, 16, '#8a5a32'); line(ctx, 660, 1180, 660, 400, 14, '#8a5a32');
  rrect(ctx, 340, 300, 640, 760, 6); fillStroke(ctx, '#fbf6ea', 7);
  // the caricature, revealed top to bottom as it is drawn
  const rev = clamp((lt - .25) / 1.6);
  ctx.save(); ctx.beginPath(); ctx.rect(340, 300, 640, 760 * rev); ctx.clip();
  const tan = lt > 2.2;
  drawStick(ctx, C(NAP, { x: 660, y: 1000, s: 360, hat: bigBicorne, squash: .92,
    arms: { L: [2.3 + (tan ? Math.sin(t * 24) * .4 : 0), .5], R: [2.3 - (tan ? Math.sin(t * 24) * .4 : 0), .5] },
    legs: { L: [.4 + (tan ? Math.sin(t * 20) * .4 : 0), -.3], R: [.2, -.05] },
    face: { eyes: 'squint', mouth: 'grin', browAng: -.4 } }));
  if (tan) { for (const s of [-1, 1]) { line(ctx, 660 + s * 150, 720, 660 + s * 210, 690, 6); line(ctx, 660 + s * 150, 760, 660 + s * 220, 760, 6); } burst(ctx, 870, 520, 60, 9, '#ff7a3a', 4); }
  text(ctx, 'LITTLE BONEY', 660, 1030, 44, INK, null, 0, 'Lora', 700);
  ctx.restore();
  // the cartoonist, quill to the paper
  const qy = 300 + 760 * rev, qx = 560 + Math.sin(t * 30) * 40;
  drawStick(ctx, C(BRIT, { x: 190, y: 1300, s: 640, arms: { L: [.3, -.1], R: { ik: [lerp(.3, .55, rev), -.75 + rev * .2] } }, face: { eyes: 'smug', look: [.8, 0], mouth: 'smirk', browOne: 1 } }));
  if (rev < 1) { line(ctx, qx, Math.min(qy, 1040), qx + 60, Math.min(qy, 1040) - 120, 8, '#f4ecd8'); }
});

// J — "His soldiers called him the little corporal, out of affection.": a campfire at night
shot(29.42, 33.23, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 900, z: 1.02, vz: .03, vx: 10 });
  applyCam(ctx, cam, .08); drawSky(ctx, '#0f1736', '#3a3a6a', -300, 1100);
  applyCam(ctx, cam, .1); stars(ctx, 60, 8, t); moon(ctx, 200, 300, 60);
  applyCam(ctx, cam, .4); hills(ctx, 820, ['#25324a', '#1c2638']); tent(ctx, 160, 860, .7); tent(ctx, 900, 850, .8);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#2a2a3a'; ctx.fillRect(-800, 1120, 2700, 900);
  fire(ctx, 540, 1150, .9, t);
  const laugh = lt > 1.5;
  [[150, 1150, -1], [330, 1120, -1], [750, 1120, 1], [930, 1150, 1]].forEach(([x, y, f], i) => {
    drawStick(ctx, C(SOLDIER, { x, y, s: 430, bob: laugh ? Math.abs(Math.sin(t * 9 + i)) * -.02 : 0,
      arms: laugh ? { L: [2.2, .5], R: [.4, -.2] } : { L: [.4, -.2], R: [.4, -.2] }, face: { eyes: laugh ? 'happy' : 'normal', mouth: laugh ? 'grin' : 'smile', look: [-f * .7, 0] } }));
  });
  drawStick(ctx, C(NAP, { x: 540, y: 1000, s: 400, arms: laugh ? { L: [2.4, .3], R: [2.4, .3] } : handInCoat, face: { eyes: laugh ? 'happy' : 'normal', mouth: laugh ? 'grin' : 'smile', blush: true } }));
  const sb = pop(lt, 1.4, .3);
  if (sb > 0) { ctx.save(); ctx.translate(800, 460); ctx.scale(sb, sb); rrect(ctx, -250, -80, 500, 160, 40); fillStroke(ctx, '#fff', 7); path(ctx, [[-120, 76], [-40, 76], [-150, 160]]); fillStroke(ctx, '#fff', 7); ctx.fillStyle = '#fff'; ctx.fillRect(-118, 66, 76, 14); text(ctx, 'le petit caporal!', 0, 0, 50, INK, null, 0, 'Lora', 700); ctx.restore(); }
  for (let i = 0; i < 8; i++) { const k = lt - 2.9 - i * .1; if (k > 0) { const R = rng(i + 30); heart(ctx, 200 + R() * 680, 900 - k * 380 - R() * 60, 34 + R() * 20, clamp(1 - k / 1.2)); } }
});

// K1 — "his Imperial Guard had height rules": a recruiting post with a high bar
shot(33.23, 35.61, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 900, z: 1.0, vz: .035, vy: -12 });
  applyCam(ctx, cam, .1); drawSky(ctx, '#74c0f0', '#e2f4fb');
  applyCam(ctx, cam, .3); drawCloud(ctx, 260 + t * 6, 300, 110, 6);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#c9b796'; ctx.fillRect(-800, 600, 2700, 560); for (let y = 640; y < 1160; y += 90) line(ctx, -800, y, 1900, y, 4, '#ad9b78');
  ctx.fillStyle = '#9a8a6a'; ctx.fillRect(-800, 1150, 2700, 900);
  // sign
  rrect(ctx, 80, 300, 440, 260, 12); fillStroke(ctx, '#2f55b8', 7); text(ctx, 'IMPERIAL', 300, 380, 58, '#fff', null, 0, 'Poppins', 700); text(ctx, 'GUARD', 300, 460, 76, GOLD, null, 0, 'Poppins', 700);
  // measuring post with the bar high up
  const barY = 1150 - 178 * 3.4;
  line(ctx, 900, 1150, 900, 330, 20, '#6a4a2a'); line(ctx, 640, barY, 940, barY, 14, FR_RED);
  const walk = easeOut(clamp(lt / .9));
  drawStick(ctx, C(GUARD, { x: lerp(1250, 780, walk), y: 1150, s: 185 * 3.4 / .955, legs: walk < 1 ? { L: [Math.sin(t * 9) * .4, -.2], R: [-Math.sin(t * 9) * .4, -.2] } : undefined, face: { eyes: 'normal', look: [-.5, 0], mouth: 'flat', browAng: -.2 } }));
  const st = pop(lt, 1.9, .2); if (st > 0) { ctx.save(); ctx.translate(300, 760); ctx.rotate(-.15); ctx.scale(st, st); rrect(ctx, -200, -70, 400, 140, 14); fillStroke(ctx, 'rgba(255,255,255,.9)', 9, FR_RED); text(ctx, 'TALL ONLY', 0, 2, 66, FR_RED, null, 0, 'Poppins', 700); ctx.restore(); }
});
// K2 — "so he usually stood next to giants": ground level between two huge guards, tilting up
shot(35.61, 37.96, 'whip', (ctx, lt, t) => {
  const tilt = ease(clamp((lt - 1.4) / .8));
  const cam = camOf(t, lt, { x: 540, y: lerp(1000, 820, tilt), z: lerp(1.0, .92, tilt), r: .015 });
  applyCam(ctx, cam, .1); drawSky(ctx, '#5aa8e6', '#f4e3b8', -300, 1500);
  applyCam(ctx, cam, .4); hills(ctx, 1300, ['#7fb86a', '#5f9a52']);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#b8a27a'; ctx.fillRect(-800, 1450, 2700, 900);
  for (const [x, f] of [[160, 1], [930, -1]]) drawStick(ctx, C(GUARD, { x, y: 1700, s: 1500, flip: f, shadow: false, face: { eyes: 'normal', look: [-f * .6, .8], mouth: 'flat' } }));
  drawStick(ctx, C(NAP, { x: 545, y: 1470, s: 560, arms: handInCoat, face: { eyes: 'normal', look: [0, -1], mouth: lt > 1.7 ? 'smirk' : 'flat', browUp: .6 } }));
  if (lt > .5 && lt < 1.6) sweat(ctx, 640, 930, 30, 1);
});

// L — "badly measured and badly drawn": the palace gallery, he tears the cartoon in two
shot(37.96, 42.6, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 540, y: 930, z: 1.0, vz: .025 });
  applyCam(ctx, cam, .4); ctx.fillStyle = '#3d5a7a'; ctx.fillRect(-800, -600, 2700, 2600);
  for (let x = -700; x < 1900; x += 180) { rrect(ctx, x, -600, 18, 2600, 0); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill(); }
  // the heroic portrait
  picFrame(ctx, 600, 300, 380, 500);
  ctx.save(); rrect(ctx, 600, 300, 380, 500, 2); ctx.clip(); drawSky(ctx, '#f3a65a', '#ffe9b8', 300, 800);
  drawStick(ctx, C(NAP, { x: 790, y: 1010, s: 540, shadow: false, arms: { L: [.3, -.1], R: [2.6, .2] }, face: { eyes: 'smug', mouth: 'smirk', look: [.4, -.3] } }));
  ctx.restore();
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#7a3a2e'; ctx.fillRect(-800, 1160, 2700, 900); rrect(ctx, -800, 1160, 2700, 24, 0); ctx.fillStyle = '#c9962e'; ctx.fill();
  const tear = clamp((lt - 3.5) / .3);
  const hold = lt < 3.5;
  drawStick(ctx, C(NAP, { x: 330, y: 1160, s: 560, arms: { L: { ik: [-.2 - tear * .3, -.42] }, R: { ik: [.2 + tear * .3, -.42] } },
    face: { eyes: tear > 0 ? 'happy' : (lt > 2.2 ? 'half' : 'normal'), mouth: tear > 0 ? 'grin' : (lt > .4 ? 'smirk' : 'flat'), browOne: lt > .4 ? 1 : 0 } }));
  // the cartoon in his hands
  const cx = 330, cy = 1160 - .42 * 560 + 10;
  for (const s of [-1, 1]) {
    ctx.save(); ctx.translate(cx + s * tear * 140, cy + tear * 30); ctx.rotate(s * tear * .5);
    rrect(ctx, s < 0 ? -110 : 0, -95, 110, 190, 4); fillStroke(ctx, '#fbf6ea', 6);
    ctx.restore();
  }
  if (!tear) { text(ctx, 'LITTLE', cx, cy - 22, 32, INK, null, 0, 'Lora', 700); text(ctx, 'BONEY', cx, cy + 18, 32, INK, null, 0, 'Lora', 700); }
  // the floppy tape on "measured"
  const tp = pop(lt, 2.4, .3); if (tp > 0 && lt < 3.5) { ctx.save(); ctx.translate(640, 1100); ctx.rotate(-.3 + Math.sin(t * 8) * .1); tape(ctx, 0, 0, 260 * tp, 0, 40, 60); ctx.restore(); burst(ctx, 880, 1010, 40 * tp, 7, '#ffd23a', 5); }
  if (tear > 0) { const R = rng(4); for (let i = 0; i < 26; i++) { const a = R() * TAU, sp = 300 + R() * 500, k = lt - 3.5; ctx.save(); ctx.translate(cx + Math.cos(a) * sp * k, cy - 100 + Math.sin(a) * sp * k + 400 * k * k); ctx.rotate(k * 8 + i); ctx.fillStyle = [FR_BLUE, '#fff', FR_RED, GOLD][i % 4]; ctx.fillRect(-12, -7, 24, 14); ctx.restore(); } }
});
