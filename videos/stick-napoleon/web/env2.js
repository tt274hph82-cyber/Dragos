// ---------- Napoleon reel: costumes and props ----------
const NAVY = '#26346e', GOLD = '#f0c13a', FR_BLUE = '#2f55b8', FR_RED = '#d9372d', CREAM = '#f6f1e8';

// hats (called after the head outline, so they sit on top)
function bicorne(ctx, hx, hy, hr, lw) {
  const y = hy - hr * .62;
  ctx.beginPath(); ctx.moveTo(hx - hr * 1.55, y + .02);
  ctx.quadraticCurveTo(hx - hr * 1.1, y - hr * .35, hx - hr * .55, y - hr * .7);
  ctx.quadraticCurveTo(hx, y - hr * 1.05, hx + hr * .55, y - hr * .7);
  ctx.quadraticCurveTo(hx + hr * 1.1, y - hr * .35, hx + hr * 1.55, y + .02);
  ctx.quadraticCurveTo(hx, y + hr * .25, hx - hr * 1.55, y + .02); ctx.closePath();
  fillStroke(ctx, '#1d1a22', lw);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(hx - hr * 1.6, y - hr, hr * 1.2, hr * 2); ctx.restore();
  ctx.beginPath(); ctx.moveTo(hx - hr * 1.45, y); ctx.quadraticCurveTo(hx, y + hr * .2, hx + hr * 1.45, y); ctx.lineWidth = .012; ctx.strokeStyle = GOLD; ctx.stroke();
  // cockade
  for (const [r, c] of [[.045, FR_BLUE], [.03, '#fff'], [.016, FR_RED]]) { circle(ctx, hx + hr * .7, y - hr * .3, r); fillStroke(ctx, c, r === .045 ? lw * .7 : 0); }
}
function shako(ctx, hx, hy, hr, lw) {
  const y = hy - hr * .7;
  path(ctx, [[hx - hr * .78, y + .03], [hx + hr * .78, y + .03], [hx + hr * .9, y - hr * 1.25], [hx - hr * .9, y - hr * 1.25]]); fillStroke(ctx, '#1d1a22', lw);
  rrect(ctx, hx - hr * .95, y - .01, hr * 1.9, .05, .02); fillStroke(ctx, '#1d1a22', lw);
  circle(ctx, hx, y - hr * .6, .04); fillStroke(ctx, GOLD, lw * .7);
  ellipse(ctx, hx, y - hr * 1.38, .05, .08); fillStroke(ctx, FR_RED, lw * .7);
}
function bearskin(ctx, hx, hy, hr, lw) {
  const y = hy - hr * .45;
  ctx.beginPath(); ctx.moveTo(hx - hr * 1.05, y + .02); ctx.quadraticCurveTo(hx - hr * 1.3, y - hr * 2.6, hx, y - hr * 2.9);
  ctx.quadraticCurveTo(hx + hr * 1.3, y - hr * 2.6, hx + hr * 1.05, y + .02); ctx.closePath(); fillStroke(ctx, '#16131a', lw);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = .01;
  for (let i = 0; i < 9; i++) line(ctx, hx - hr + i * hr * .25, y, hx - hr * .8 + i * hr * .22, y - hr * 2.8, .01, 'rgba(255,255,255,.1)'); ctx.restore();
  ellipse(ctx, hx + hr * .7, y - hr * 1.8, .03, .12, -.2); fillStroke(ctx, FR_RED, lw * .7);
  ctx.beginPath(); ctx.moveTo(hx - hr * .8, y - hr * .6); ctx.quadraticCurveTo(hx, y - hr * .1, hx + hr * .8, y - hr * .6); ctx.lineWidth = .014; ctx.strokeStyle = GOLD; ctx.stroke();
}
function tophat(ctx, hx, hy, hr, lw) {
  const y = hy - hr * .7;
  rrect(ctx, hx - hr * .7, y - hr * 1.4, hr * 1.4, hr * 1.4, .02); fillStroke(ctx, '#2a2430', lw);
  rrect(ctx, hx - hr * .72, y - hr * .45, hr * 1.44, hr * .25, 0); ctx.fillStyle = '#7a2e2e'; ctx.fill();
  ellipse(ctx, hx, y + .005, hr * 1.15, .035); fillStroke(ctx, '#2a2430', lw);
}
function nightcap(ctx, hx, hy, hr, lw) {
  ctx.beginPath(); ctx.moveTo(hx - hr * .95, hy - hr * .3); ctx.quadraticCurveTo(hx - hr * .4, hy - hr * 1.5, hx + hr * 1.3, hy - hr * .9);
  ctx.quadraticCurveTo(hx + hr * .4, hy - hr * .9, hx + hr * .95, hy - hr * .3); ctx.closePath(); fillStroke(ctx, '#e7e1f0', lw);
  circle(ctx, hx + hr * 1.3, hy - hr * .9, .04); fillStroke(ctx, '#fff', lw * .7);
}
// coats (drawn over the torso)
function napOver(ctx, torso, tw, tTop, tBot, lw) {
  ctx.save(); torso(); ctx.clip();
  ctx.fillStyle = CREAM; ctx.fillRect(-.045, tTop, .09, tBot - tTop);              // white waistcoat
  ctx.fillStyle = '#e8e0d2'; ctx.fillRect(-.045, tTop + .2, .09, .03);
  ctx.restore();
  for (let i = 0; i < 4; i++) { circle(ctx, -.068, tTop + .06 + i * .065, .011); ctx.fillStyle = GOLD; ctx.fill(); circle(ctx, .068, tTop + .06 + i * .065, .011); ctx.fill(); }
  for (const s of [-1, 1]) { ellipse(ctx, s * .12, tTop + .03, .065, .03, s * .2); fillStroke(ctx, GOLD, lw * .8); for (let k = -2; k <= 2; k++) line(ctx, s * .12 + k * .02, tTop + .05, s * .12 + k * .024, tTop + .085, .008, '#c9961e'); }
}
function soldierOver(col = FR_BLUE) {
  return (ctx, torso, tw, tTop, tBot, lw) => {
    ctx.save(); torso(); ctx.clip(); ctx.fillStyle = CREAM; ctx.fillRect(-.04, tTop, .08, tBot - tTop);
    ctx.fillStyle = FR_RED; ctx.fillRect(-tw, tBot - .04, tw * 2, .05); ctx.restore();
    for (let i = 0; i < 3; i++) { circle(ctx, -.06, tTop + .07 + i * .07, .01); ctx.fillStyle = GOLD; ctx.fill(); circle(ctx, .06, tTop + .07 + i * .07, .01); ctx.fill(); }
    for (const s of [-1, 1]) { ellipse(ctx, s * .12, tTop + .03, .05, .022, s * .2); fillStroke(ctx, FR_RED, lw * .7); }
  };
}
function doctorOver(ctx, torso, tw, tTop) {
  ctx.save(); torso(); ctx.clip(); path(ctx, [[-.05, tTop], [.05, tTop], [0, tTop + .12]]); ctx.fillStyle = CREAM; ctx.fill(); ctx.restore();
}
const NAP = { cols: [NAVY, NAVY], belt: false, hat: bicorne, over: napOver };
const SOLDIER = { cols: [FR_BLUE, FR_BLUE], belt: false, hat: shako, over: soldierOver() };
const GUARD = { cols: [FR_BLUE, FR_BLUE], belt: false, hat: bearskin, over: soldierOver() };
const DOCTOR = { cols: ['#3a3340', '#3a3340'], belt: false, hat: 'none', over: doctorOver };
const BRIT = { cols: ['#8a3a2e', '#8a3a2e'], belt: false, hat: tophat, over: doctorOver };
const handInCoat = { L: [.3, -.12], R: { ik: [.02, -.47], bend: 1 } };

// ---------- props ----------
function flagFR(ctx, x, y, w, h, t, ph = 0) {
  line(ctx, x, y - 20, x, y + h * 2.6, 9, '#6a4a2a');
  const wave = k => Math.sin(t * 5 + k * 4 + ph) * h * .08 * k;
  [FR_BLUE, '#fff', FR_RED].forEach((c, i) => {
    const k0 = i / 3, k1 = (i + 1) / 3;
    ctx.beginPath(); ctx.moveTo(x + w * k0, y + wave(k0)); ctx.lineTo(x + w * k1, y + wave(k1)); ctx.lineTo(x + w * k1, y + h + wave(k1)); ctx.lineTo(x + w * k0, y + h + wave(k0)); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  });
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + wave(1)); ctx.lineTo(x + w, y + h + wave(1)); ctx.lineTo(x, y + h); ctx.closePath(); fillStroke(ctx, null, 6);
}
function flagUK(ctx, x, y, w, h) {
  rrect(ctx, x, y, w, h, 4); ctx.fillStyle = '#23367a'; ctx.fill();
  ctx.save(); rrect(ctx, x, y, w, h, 4); ctx.clip();
  line(ctx, x, y, x + w, y + h, h * .22, '#fff'); line(ctx, x + w, y, x, y + h, h * .22, '#fff');
  line(ctx, x, y, x + w, y + h, h * .08, FR_RED); line(ctx, x + w, y, x, y + h, h * .08, FR_RED);
  ctx.fillStyle = '#fff'; ctx.fillRect(x + w * .42, y, w * .16, h); ctx.fillRect(x, y + h * .36, w, h * .28);
  ctx.fillStyle = FR_RED; ctx.fillRect(x + w * .46, y, w * .08, h); ctx.fillRect(x, y + h * .42, w, h * .16);
  ctx.restore(); rrect(ctx, x, y, w, h, 4); fillStroke(ctx, null, 6);
}
function hills(ctx, y, cols = ['#7cc46a', '#4fa356']) {
  ctx.beginPath(); ctx.moveTo(-900, y + 120); for (let x = -900; x <= 2000; x += 60) ctx.lineTo(x, y + Math.sin(x * .004) * 50 + Math.sin(x * .011) * 20); ctx.lineTo(2000, 3000); ctx.lineTo(-900, 3000); ctx.closePath(); fillStroke(ctx, cols[0], 6);
  ctx.beginPath(); ctx.moveTo(-900, y + 260); for (let x = -900; x <= 2000; x += 60) ctx.lineTo(x, y + 200 + Math.sin(x * .003 + 2) * 70); ctx.lineTo(2000, 3000); ctx.lineTo(-900, 3000); ctx.closePath(); fillStroke(ctx, cols[1], 6);
}
function stars(ctx, n, seed, t) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = R() * 1400 - 160, y = R() * 900 - 100, a = .5 + .5 * Math.sin(t * 2 + i); circle(ctx, x, y, 2 + R() * 3); ctx.fillStyle = `rgba(255,250,220,${a})`; ctx.fill(); } }
function moon(ctx, x, y, r) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, r, x, y, r * 4); g.addColorStop(0, 'rgba(200,220,255,.35)'); g.addColorStop(1, 'rgba(200,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); ctx.restore(); circle(ctx, x, y, r); fillStroke(ctx, '#f3efd8', 6); circle(ctx, x - r * .3, y - r * .2, r * .18); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fill(); circle(ctx, x + r * .3, y + r * .3, r * .12); ctx.fill(); }
function tape(ctx, x, y, len, ang = 0, w = 46, unit = 40, labels = true) {
  // yellow tailor's tape measure
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  rrect(ctx, 0, -w / 2, len, w, 4); fillStroke(ctx, '#ffd84a', 5);
  ctx.save(); rrect(ctx, 0, -w / 2, len, w, 4); ctx.clip();
  for (let i = 0; i * unit / 4 < len; i++) { const big = i % 4 === 0; line(ctx, i * unit / 4, -w / 2, i * unit / 4, -w / 2 + (big ? w * .5 : w * .25), big ? 3 : 2); }
  ctx.restore(); ctx.restore();
}
function candle(ctx, x, y, s, t, lit = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -130, 5, 0, -130, 600); const fl = .9 + Math.sin(t * 21) * .06 + Math.sin(t * 8) * .04; g.addColorStop(0, `rgba(255,200,110,${.6 * fl})`); g.addColorStop(.35, `rgba(255,150,60,${.18 * fl})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-700, -800, 1400, 1400); ctx.restore(); }
  ellipse(ctx, 0, 0, 60, 16); fillStroke(ctx, '#b9922f', 5);
  rrect(ctx, -22, -110, 44, 108, 6); fillStroke(ctx, '#f4ecd8', 5);
  if (lit) { ctx.beginPath(); ctx.moveTo(0, -175 + Math.sin(t * 17) * 4); ctx.quadraticCurveTo(16, -128, 0, -114); ctx.quadraticCurveTo(-16, -128, 0, -175 + Math.sin(t * 17) * 4); fillStroke(ctx, '#ffd35a', 3); ellipse(ctx, 0, -126, 5, 9); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
function paper(ctx, x, y, w, h, rot = 0, col = '#f7efdc') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(30,10,20,.25)'; ctx.fillRect(-w / 2 + 14, -h / 2 + 16, w, h);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); fillStroke(ctx, col, 6);
  ctx.restore();
}
function qmark(ctx, x, y, s, rot = 0, col = '#ffd23a') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, '?', 0, 0, s, col, INK, s * .09, 'Poppins', 700); ctx.restore();
}
function heart(ctx, x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * .9);
  ctx.bezierCurveTo(-r * 1.4, -r * .1, -r * .7, -r * 1.2, 0, -r * .45); ctx.bezierCurveTo(r * .7, -r * 1.2, r * 1.4, -r * .1, 0, r * .9);
  fillStroke(ctx, '#ff5a6e', r * .14); ctx.restore();
}
function fire(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -80, 10, 0, -80, 900); const fl = .9 + Math.sin(t * 19) * .06 + Math.sin(t * 7) * .05; g.addColorStop(0, `rgba(255,170,70,${.7 * fl})`); g.addColorStop(.4, `rgba(255,110,40,${.22 * fl})`); g.addColorStop(1, 'rgba(255,90,30,0)'); ctx.fillStyle = g; ctx.fillRect(-1000, -1100, 2000, 2000); ctx.restore();
  for (const [a, c] of [[-.4, '#7a4a2a'], [.4, '#6a3e22']]) { ctx.save(); ctx.rotate(a); rrect(ctx, -110, -14, 220, 28, 12); fillStroke(ctx, c, 5); ctx.restore(); }
  for (const [k, c, sc] of [[0, '#ff7a2a', 1], [1, '#ffc23a', .65], [2, '#fff3b0', .32]]) {
    const h = 190 * sc * (1 + Math.sin(t * 13 + k) * .08);
    ctx.beginPath(); ctx.moveTo(-70 * sc, -6); ctx.quadraticCurveTo(-80 * sc, -h * .5, -20 * sc + Math.sin(t * 9 + k) * 8, -h);
    ctx.quadraticCurveTo(-5 * sc, -h * .6, 10 * sc, -h * .75); ctx.quadraticCurveTo(30 * sc, -h * .55, 40 * sc + Math.sin(t * 11) * 6, -h * .9);
    ctx.quadraticCurveTo(85 * sc, -h * .4, 70 * sc, -6); ctx.closePath(); fillStroke(ctx, c, k ? 0 : 5);
  }
  ctx.restore();
}
function tent(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  path(ctx, [[-220, 0], [0, -260], [220, 0]]); fillStroke(ctx, '#d9cfb4', 6);
  path(ctx, [[-50, 0], [0, -200], [50, 0]]); fillStroke(ctx, '#3a2c2a', 5);
  ctx.restore();
}
function throne(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-230, 0); ctx.lineTo(-230, -900); ctx.quadraticCurveTo(-230, -1120, 0, -1150); ctx.quadraticCurveTo(230, -1120, 230, -900); ctx.lineTo(230, 0); ctx.closePath(); fillStroke(ctx, '#c9962e', 8);
  ctx.beginPath(); ctx.moveTo(-170, -380); ctx.lineTo(-170, -860); ctx.quadraticCurveTo(-170, -1050, 0, -1070); ctx.quadraticCurveTo(170, -1050, 170, -860); ctx.lineTo(170, -380); ctx.closePath(); fillStroke(ctx, '#b4232f', 6);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { star5(ctx, -90 + i * 90, -900 + j * 140 + (i % 2) * 70, 22, 0, GOLD); }
  rrect(ctx, -300, -420, 600, 110, 20); fillStroke(ctx, '#b4232f', 7);
  rrect(ctx, -300, -330, 600, 330, 10); fillStroke(ctx, '#c9962e', 8);
  ctx.fillStyle = 'rgba(60,20,0,.22)'; ctx.fillRect(120, -320, 170, 315);
  for (const sx of [-330, 270]) { rrect(ctx, sx, -560, 60, 240, 20); fillStroke(ctx, '#c9962e', 7); circle(ctx, sx + 30, -570, 38); fillStroke(ctx, GOLD, 6); }
  circle(ctx, 0, -1160, 46); fillStroke(ctx, GOLD, 6); text(ctx, 'N', 0, -1158, 56, '#8a5a12', null, 0, 'Lora', 700);
  ctx.restore();
}
function curtain(ctx, x, w, top, bot, col = '#a3202c', flip = 1) {
  ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + w * flip, top); ctx.quadraticCurveTo(x + w * .5 * flip, (top + bot) / 2, x + w * .25 * flip, bot); ctx.lineTo(x, bot); ctx.closePath(); fillStroke(ctx, col, 6);
  ctx.save(); ctx.clip(); for (let i = 1; i < 5; i++) line(ctx, x + i * w * .18 * flip, top, x + i * w * .07 * flip, bot, 5, 'rgba(0,0,0,.2)'); ctx.restore();
}
function brickWall(ctx, x0, y0, x1, y1, col = '#b9a48a', mort = '#9c8870') {
  ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let y = y0, r = 0; y < y1; y += 70, r++) { line(ctx, x0, y, x1, y, 4, mort); for (let x = x0 + (r % 2) * 80; x < x1; x += 160) line(ctx, x, y, x, y + 70, 4, mort); }
}
function picFrame(ctx, x, y, w, h, col = '#c9962e') { rrect(ctx, x - 26, y - 26, w + 52, h + 52, 8); fillStroke(ctx, col, 7); rrect(ctx, x, y, w, h, 2); fillStroke(ctx, '#f6efe0', 5); }
function bed(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -500, -420, 60, 420, 10); fillStroke(ctx, '#6e3f22', 6);
  rrect(ctx, 440, -300, 60, 300, 10); fillStroke(ctx, '#6e3f22', 6);
  rrect(ctx, -460, -230, 920, 120, 14); fillStroke(ctx, '#8a5430', 6);
  ellipse(ctx, -340, -260, 100, 44); fillStroke(ctx, '#fbf7ee', 5);
  ctx.restore();
}
