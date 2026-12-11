import React from 'react';
import { random } from 'remotion';

// Detailed scenery and props (the user asked, Dec 2026: "no box that is just a square; mountains, trees and houses
// with detail; round things drawn round"). Rules used everywhere here:
// - one light from the upper left: every form has a base tone, a shade side (lower right), a highlight edge and a
//   soft contact shadow; round things get round shading (radial gradients, curved bands), never flat squares;
// - detail follows the material: wood grain + nails, bricks, shingles in staggered courses, clapboard with a shadow
//   under each board, bark, rock cracks and moss, snow that follows the edges;
// - landscapes: mountain ridges by midpoint displacement, several ridges fading toward the sky colour (aerial
//   perspective), lit and shadowed faces, snow caps with a jagged lower edge, strata lines; trees as foliage clusters
//   with shade and highlight, tapered trunks and branches;
// - everything is seeded (`seed`/`id`) and animated only from `t` (frame), so renders are identical.
// All components draw at (x, y) = their base centre (feet on the ground), s = scale.

const R = (seed: string, i: number) => random(`${seed}-${i}`);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const f1 = (n: number) => n.toFixed(1);
/** Mix two #rrggbb colours. */
export const mix = (a: string, b: string, k: number) => {
  const p = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), k)).toString(16).padStart(2, '0')).join('');
};
const shade = (c: string, k: number) => mix(c, '#000000', k);
const tint = (c: string, k: number) => mix(c, '#FFFFFF', k);

// ================================================================ MOUNTAINS
/** Midpoint displacement ridge: points from x0 to x1 around baseline y, peaks up to `amp` above it. */
export const ridge = (seed: string, x0: number, x1: number, y: number, amp: number, rough = 0.55, iters = 7) => {
  let pts = [{ x: x0, y: y - R(seed, 0) * amp * 0.5 }, { x: x1, y: y - R(seed, 1) * amp * 0.5 }];
  let a = amp;
  for (let it = 0; it < iters; it++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      next.push({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 - (R(seed, it * 1000 + i + 7) - 0.35) * a }, q);
    }
    pts = next; a *= rough;
  }
  return pts.map((p) => ({ x: p.x, y: Math.min(p.y, y + 20) }));
};
type MtnProps = { id: string; y: number; h?: number; layers?: number; sky?: string; far?: string; near?: string; snow?: number; x0?: number; x1?: number; strata?: boolean; trees?: boolean };
/** A mountain range: `layers` ridges from far (light, sky-tinted) to near (dark, detailed), each with sunlit and
 *  shadow faces, snow above the snowline (`snow` 0..1 of the height), rock strata and a tree line at the foot. */
export const Mountains: React.FC<MtnProps> = ({ id, y, h = 600, layers = 3, sky = '#9FB8D0', far = '#7A8CA8', near = '#3A4250', snow = 0.35, x0 = -300, x1 = 1380, strata = true, trees = true }) => (
  <g>
    {Array.from({ length: layers }, (_, L) => {
      const k = layers === 1 ? 1 : L / (layers - 1);                    // 0 far → 1 near
      const base = y - (1 - k) * h * 0.22, amp = h * lerp(0.75, 1.0, k);
      const pts = ridge(`${id}r${L}`, x0, x1, base, amp, lerp(0.5, 0.58, k));
      const col = mix(mix(far, near, k), sky, (1 - k) * 0.35);
      const d = `M ${x0} ${y + 400} ` + pts.map((p) => `L ${f1(p.x)} ${f1(p.y)}`).join(' ') + ` L ${x1} ${y + 400} Z`;
      // shadow faces: from each local peak, down its right-hand slope to the next valley
      const faces: string[] = [], gul: string[] = [];
      for (let i = 1; i < pts.length - 1; i++) {
        if (pts[i].y < pts[i - 1].y && pts[i].y <= pts[i + 1].y) {
          let j = i + 1; while (j < pts.length - 1 && pts[j + 1].y >= pts[j].y) j++;
          if (j - i < 3) continue;
          const seg = pts.slice(i, j + 1), pk = seg[0], vl = seg[seg.length - 1], span = Math.max(40, vl.x - pk.x), hgt = base + 40 - pk.y;
          // the spur: a jagged ridge line from the peak down and to the left, bounding the shaded face
          const spur = Array.from({ length: 6 }, (_, q) => { const kk = (q + 1) / 6; return `L ${f1(pk.x - Math.max(span * 0.35, hgt * 0.45) * kk + (R(`${id}sp${L}${i}`, q) - 0.5) * 18)} ${f1(pk.y + hgt * kk)}`; }).reverse().join(' ');
          faces.push(`M ${f1(pk.x)} ${f1(pk.y)} ` + seg.map((p) => `L ${f1(p.x)} ${f1(p.y)}`).join(' ') + ` L ${f1(vl.x - span * 0.12)} ${f1(vl.y + (base + 60 - vl.y) * 0.5)} L ${f1(vl.x - Math.max(span * 0.28, hgt * 0.35))} ${f1(base + 60)} ${spur} Z`);
          gul.push(...Array.from({ length: 3 }, (_, q) => { const a = seg[Math.floor((q + 1) * seg.length / 4)]; return `M ${f1(a.x)} ${f1(a.y + 6)} q ${f1(-span * 0.12)} ${f1(hgt * 0.2)} ${f1(-span * 0.08)} ${f1(hgt * 0.42)}`; }));
        }
      }
      const top = Math.min(...pts.map((p) => p.y)), snowY = lerp(top, base, snow);
      const jag = Array.from({ length: 60 }, (_, i) => { const x = x1 - (i / 59) * (x1 - x0); return `L ${f1(x)} ${f1(snowY + Math.sin(i * 0.35 + R(id, L) * 6) * 70 + (R(`${id}sj${L}`, i) - 0.3) * 46 + (i % 2) * 22)}`; }).join(' ');
      const cid = `mtc-${id}-${L}`;
      return (
        <g key={L}>
          <defs><clipPath id={cid}><path d={d} /></clipPath>
            <linearGradient id={`${cid}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tint(col, 0.08)} /><stop offset="1" stopColor={shade(col, 0.15)} /></linearGradient>
            <linearGradient id={`${cid}m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky} stopOpacity={0} /><stop offset="0.5" stopColor={sky} stopOpacity={(1 - k) * 0.45} /><stop offset="1" stopColor={sky} stopOpacity={(1 - k) * 0.6} /></linearGradient></defs>
          <path d={d} fill={`url(#${cid}g)`} />
          <g clipPath={`url(#${cid})`}>
            {faces.map((fd, i) => <path key={i} d={fd} fill={shade(col, 0.28)} opacity={0.8} />)}
            {strata && k > 0.3 ? gul.map((g, i) => <path key={`g${i}`} d={g} stroke={shade(col, 0.4)} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />) : null}
            {snow > 0 ? <g>
              <defs><clipPath id={`${cid}s`}><path d={`M ${x0} ${top - 200} L ${x1} ${top - 200} ${jag} Z`} /></clipPath></defs>
              <path d={`M ${x0} ${top - 200} L ${x1} ${top - 200} ${jag} Z`} fill={mix('#F4F8FC', sky, (1 - k) * 0.3)} />
              <g clipPath={`url(#${cid}s)`}>{faces.map((fd, i) => <path key={`sn${i}`} d={fd} fill={mix('#9AB0CC', sky, (1 - k) * 0.3)} opacity={0.75} />)}</g>
            </g> : null}
            {/* mist at the foot of far ridges */}
            <rect x={x0} y={base - 160} width={x1 - x0} height={600} fill={`url(#${cid}m)`} />
          </g>
          {/* lit ridge edge */}
          <path d={'M ' + pts.map((p) => `${f1(p.x)} ${f1(p.y)}`).join(' L ')} stroke={tint(col, 0.35)} strokeWidth={2} fill="none" opacity={0.5} />
          {trees && k > 0.6 ? Array.from({ length: 46 }, (_, i) => { const tx = x0 + (i / 45) * (x1 - x0) + R(`${id}tx`, i) * 20, th = 26 + R(`${id}th`, i) * 30;
            return <path key={`t${i}`} d={`M ${f1(tx - th * 0.3)} ${f1(base + 30)} L ${f1(tx)} ${f1(base + 30 - th)} L ${f1(tx + th * 0.3)} ${f1(base + 30)} Z`} fill={shade(col, 0.45)} />; }) : null}
        </g>
      );
    })}
  </g>
);

// ================================================================ CLOUDS, HILLS, GROUND
/** A puffy cloud: a cluster of round lobes on a flat base, shaded underside, sunlit tops. */
export const Cloud: React.FC<{ x: number; y: number; s?: number; seed: string; c?: string; dark?: number; t?: number; drift?: number }> = ({ x, y, s = 1, seed, c = '#F4F6FA', dark = 0, t = 0, drift = 0.3 }) => {
  const lobes = Array.from({ length: 7 }, (_, i) => ({ x: -150 + i * 50 + (R(seed, i) - 0.5) * 30, y: -40 - Math.sin((i / 6) * Math.PI) * 50 - R(seed, i + 9) * 20, r: 46 + Math.sin((i / 6) * Math.PI) * 40 + R(seed, i + 20) * 14 }));
  const base = mix(c, '#5A6478', dark), sh = shade(base, 0.18);
  return (
    <g transform={`translate(${x + t * drift} ${y}) scale(${s})`}>
      {lobes.map((l, i) => <circle key={`a${i}`} cx={l.x} cy={l.y + 10} r={l.r} fill={sh} />)}
      <rect x={-190} y={-10} width={380} height={40} rx={20} fill={sh} />
      {lobes.map((l, i) => <circle key={`b${i}`} cx={l.x - 4} cy={l.y} r={l.r * 0.92} fill={base} />)}
      {lobes.map((l, i) => <circle key={`c${i}`} cx={l.x - l.r * 0.25} cy={l.y - l.r * 0.3} r={l.r * 0.45} fill={tint(base, 0.5)} opacity={0.6} />)}
    </g>
  );
};
/** Rolling hills layer with grass tufts, small flowers and an optional winding path. */
export const Hills: React.FC<{ id: string; y: number; c?: string; amp?: number; tufts?: number; flowers?: boolean; path?: boolean; snow?: boolean }> = ({ id, y, c = '#5A8A3A', amp = 60, tufts = 40, flowers = false, path = false, snow = false }) => {
  const top = (x: number) => y - Math.sin(x / 260 + R(id, 1) * 6) * amp - Math.sin(x / 110 + R(id, 2) * 6) * amp * 0.25;
  const xs = Array.from({ length: 50 }, (_, i) => -300 + i * 34);
  const d = `M -300 2200 ` + xs.map((x) => `L ${x} ${f1(top(x))}`).join(' ') + ' L 1380 2200 Z';
  const col = snow ? '#E8EEF6' : c;
  return (
    <g>
      <defs><linearGradient id={`hg-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tint(col, 0.12)} /><stop offset="0.5" stopColor={col} /><stop offset="1" stopColor={shade(col, 0.3)} /></linearGradient></defs>
      <path d={d} fill={`url(#hg-${id})`} />
      <path d={'M ' + xs.map((x) => `${x} ${f1(top(x))}`).join(' L ')} stroke={tint(col, 0.35)} strokeWidth={4} fill="none" opacity={0.6} />
      {path ? <path d={`M 380 2200 C 480 ${y + 500} 700 ${y + 300} 560 ${f1(top(560) + 8)} L 590 ${f1(top(590) + 8)} C 760 ${y + 300} 640 ${y + 500} 760 2200 Z`} fill={snow ? '#C8D4E4' : '#B89A6A'} opacity={0.9} /> : null}
      {Array.from({ length: tufts }, (_, i) => { const x = R(`${id}gx`, i) * 1080, yy = top(x) + 30 + R(`${id}gy`, i) * 500, sz = 10 + (yy - y) * 0.03;
        return snow ? <ellipse key={i} cx={x} cy={yy} rx={sz * 2} ry={sz * 0.4} fill="#C8D4E4" opacity={0.7} />
          : <path key={i} d={`M ${f1(x - sz)} ${f1(yy)} Q ${f1(x - sz * 0.6)} ${f1(yy - sz * 1.4)} ${f1(x - sz * 0.9)} ${f1(yy - sz * 2)} M ${f1(x)} ${f1(yy)} Q ${f1(x + 2)} ${f1(yy - sz * 1.6)} ${f1(x + sz * 0.3)} ${f1(yy - sz * 2.4)} M ${f1(x + sz)} ${f1(yy)} Q ${f1(x + sz * 0.7)} ${f1(yy - sz * 1.2)} ${f1(x + sz * 1.2)} ${f1(yy - sz * 1.8)}`} stroke={shade(col, 0.3)} strokeWidth={2.5} fill="none" strokeLinecap="round" />; })}
      {flowers && !snow ? Array.from({ length: 24 }, (_, i) => { const x = R(`${id}fx`, i) * 1080, yy = top(x) + 60 + R(`${id}fy`, i) * 400, cc = ['#F4E04A', '#F4F4F4', '#E85A7A', '#9A7AE8'][i % 4];
        return <g key={`f${i}`}>{[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={x + Math.cos(p * 1.26) * 5} cy={yy + Math.sin(p * 1.26) * 5} r={4} fill={cc} />)}<circle cx={x} cy={yy} r={3} fill="#E8A020" /></g>; }) : null}
    </g>
  );
};

// ================================================================ TREES
type TreeProps = { x: number; y: number; s?: number; t?: number; seed: string; leaf?: string; bark?: string; snow?: boolean; night?: boolean };
/** A broadleaf tree: flared tapered trunk with bark lines and a knot, forked branches, 7-9 foliage clusters each with
 *  a shade lobe, a mid tone and a sunlit highlight, scalloped leaf edges, a few loose leaves; sways from `t`. */
export const Oak: React.FC<TreeProps> = ({ x, y, s = 1, t = 0, seed, leaf = '#4A8A3A', bark = '#5A3E2A', snow = false, night = false }) => {
  const L = night ? shade(leaf, 0.55) : leaf, B = night ? shade(bark, 0.5) : bark;
  const sway = Math.sin(t * 0.04 + R(seed, 0) * 6) * 1.5;
  const cl = Array.from({ length: 8 }, (_, i) => { const a = Math.PI * (1.05 + (i / 7) * 0.9), r = 120 + R(seed, i + 3) * 40;
    return { x: Math.cos(a) * r * 1.15, y: -380 + Math.sin(a) * r * 0.9 + 40, r: 82 + R(seed, i + 30) * 34 }; });
  cl.push({ x: 0, y: -430, r: 120 }, { x: -40, y: -360, r: 100 }, { x: 50, y: -350, r: 96 });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={6} rx={200} ry={26} fill="#000" opacity={0.25} />
      {/* trunk with root flare, branches */}
      <path d="M -60 4 Q -34 -10 -30 -60 Q -26 -180 -40 -250 L -18 -260 Q 0 -200 6 -170 Q 20 -220 60 -280 L 76 -268 Q 36 -200 30 -120 Q 28 -40 62 4 Z" fill={B} />
      <path d="M -40 -250 Q -90 -300 -130 -330 L -120 -344 Q -70 -310 -24 -272 Z M 10 -210 Q 10 -290 -6 -340 L 10 -344 Q 30 -280 26 -200 Z" fill={B} />
      <path d="M 10 4 Q 30 -40 26 -120 Q 30 -180 60 -270 L 76 -268 Q 36 -200 30 -120 Q 28 -40 62 4 Z" fill={shade(B, 0.35)} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-24 + (i % 3) * 14 + R(seed, i + 50) * 6} ${-20 - i * 24} q ${4 + R(seed, i) * 4} -20 0 -38`} stroke={shade(B, 0.4)} strokeWidth={2.5} fill="none" />)}
      <ellipse cx={-10} cy={-130} rx={8} ry={12} fill={shade(B, 0.5)} /><ellipse cx={-12} cy={-132} rx={4} ry={6} fill={shade(B, 0.7)} />
      <path d="M -30 -40 Q -26 -160 -36 -240" stroke={tint(B, 0.25)} strokeWidth={5} fill="none" opacity={0.6} />
      {/* foliage */}
      <g transform={`rotate(${sway} 0 -200)`}>
        {cl.map((c, i) => <circle key={`d${i}`} cx={c.x + 10} cy={c.y + 14} r={c.r} fill={shade(L, 0.35)} />)}
        {cl.map((c, i) => Array.from({ length: 10 }, (_, j) => { const a = (j / 10) * Math.PI * 2; return <circle key={`e${i}-${j}`} cx={c.x + 10 + Math.cos(a) * c.r} cy={c.y + 14 + Math.sin(a) * c.r} r={c.r * 0.16} fill={shade(L, 0.35)} />; }))}
        {cl.map((c, i) => <circle key={`m${i}`} cx={c.x - 4} cy={c.y - 4} r={c.r * 0.82} fill={L} />)}
        {cl.map((c, i) => c.y < -380 || c.x < 0 ? <path key={`h${i}`} d={`M ${f1(c.x - c.r * 0.78)} ${f1(c.y - c.r * 0.05)} A ${f1(c.r * 0.8)} ${f1(c.r * 0.8)} 0 0 1 ${f1(c.x + c.r * 0.35)} ${f1(c.y - c.r * 0.72)} Q ${f1(c.x - c.r * 0.2)} ${f1(c.y - c.r * 0.45)} ${f1(c.x - c.r * 0.78)} ${f1(c.y - c.r * 0.05)} Z`} fill={tint(L, 0.25)} /> : null)}
        {Array.from({ length: 40 }, (_, i) => { const c = cl[i % cl.length], a = R(seed, i + 100) * 6.28, rr = c.r * 0.8 * R(seed, i + 200);
          return <path key={`l${i}`} d={`M ${f1(c.x + Math.cos(a) * rr)} ${f1(c.y + Math.sin(a) * rr)} q 6 -8 12 0 q -6 8 -12 0`} fill={i % 3 ? shade(L, 0.2) : tint(L, 0.3)} />; })}
        {snow ? cl.map((c, i) => <path key={`s${i}`} d={`M ${f1(c.x - c.r * 0.8)} ${f1(c.y - c.r * 0.35)} Q ${f1(c.x)} ${f1(c.y - c.r * 1.05)} ${f1(c.x + c.r * 0.8)} ${f1(c.y - c.r * 0.35)} Q ${f1(c.x)} ${f1(c.y - c.r * 0.6)} ${f1(c.x - c.r * 0.8)} ${f1(c.y - c.r * 0.35)} Z`} fill="#F4F8FC" />) : null}
      </g>
    </g>
  );
};
/** A conifer: a straight trunk and 6 drooping tiers with scalloped edges, lit left half, shaded right half, needle
 *  strokes, optional snow on each tier. */
export const Fir: React.FC<TreeProps & { h?: number }> = ({ x, y, s = 1, t = 0, seed, leaf = '#2E5A3A', bark = '#4A3020', snow = false, night = false, h = 520 }) => {
  const L = night ? shade(leaf, 0.55) : leaf, B = night ? shade(bark, 0.5) : bark, sway = Math.sin(t * 0.05 + R(seed, 0) * 6) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={14} cy={4} rx={h * 0.28} ry={18} fill="#000" opacity={0.25} />
      <path d={`M -14 4 L -10 ${-h * 0.2} L 10 ${-h * 0.2} L 14 4 Z`} fill={B} /><path d={`M 2 4 L 4 ${-h * 0.2} L 10 ${-h * 0.2} L 14 4 Z`} fill={shade(B, 0.35)} />
      <g transform={`rotate(${sway} 0 0)`}>
        {Array.from({ length: 6 }, (_, i) => {
          const k = i / 5, w = h * lerp(0.36, 0.1, k), yb = -h * lerp(0.14, 0.74, k), ht = h * 0.26;
          const sc = Array.from({ length: 7 }, (_, j) => { const xx = -w + (j / 6) * w * 2; return `Q ${f1(xx - w / 6)} ${f1(yb + 14 + R(seed, i * 9 + j) * 10)} ${f1(xx)} ${f1(yb + (j % 2 ? 4 : 0))}`; }).join(' ');
          const body = `M 0 ${f1(yb - ht)} Q ${f1(-w * 0.4)} ${f1(yb - ht * 0.4)} ${f1(-w)} ${f1(yb)} ${sc} Q ${f1(w * 0.4)} ${f1(yb - ht * 0.4)} 0 ${f1(yb - ht)} Z`;
          return <g key={i}>
            <path d={body} fill={L} />
            <path d={`M 0 ${f1(yb - ht)} Q ${f1(w * 0.4)} ${f1(yb - ht * 0.4)} ${f1(w)} ${f1(yb)} Q ${f1(w * 0.5)} ${f1(yb + 12)} ${f1(w * 0.1)} ${f1(yb + 6)} Q ${f1(w * 0.1)} ${f1(yb - ht * 0.4)} 0 ${f1(yb - ht)} Z`} fill={shade(L, 0.35)} />
            <path d={`M ${f1(-w * 0.15)} ${f1(yb - ht * 0.8)} Q ${f1(-w * 0.5)} ${f1(yb - ht * 0.3)} ${f1(-w * 0.85)} ${f1(yb - 4)}`} stroke={tint(L, 0.35)} strokeWidth={4} fill="none" opacity={0.7} />
            {Array.from({ length: 8 }, (_, j) => <path key={j} d={`M ${f1(-w * 0.8 + j * w * 0.22)} ${f1(yb - 4)} l ${(j - 4) * 1.5} -16`} stroke={shade(L, 0.3)} strokeWidth={2} />)}
            {snow ? <path d={`M ${f1(-w * 0.85)} ${f1(yb - 6)} Q ${f1(-w * 0.4)} ${f1(yb - ht * 0.45)} 0 ${f1(yb - ht + 4)} Q ${f1(w * 0.4)} ${f1(yb - ht * 0.45)} ${f1(w * 0.85)} ${f1(yb - 6)} Q ${f1(w * 0.4)} ${f1(yb - ht * 0.3)} 0 ${f1(yb - ht * 0.75)} Q ${f1(-w * 0.4)} ${f1(yb - ht * 0.3)} ${f1(-w * 0.85)} ${f1(yb - 6)} Z`} fill="#F4F8FC" /> : null}
          </g>;
        })}
      </g>
    </g>
  );
};
/** A bare dead tree: recursive tapered branches with knots (for winter and horror scenes). */
export const BareTree: React.FC<TreeProps & { depth?: number }> = ({ x, y, s = 1, t = 0, seed, bark = '#2A1E16', depth = 6, snow = false }) => {
  const out: React.ReactNode[] = [];
  const br = (x0: number, y0: number, a: number, len: number, w: number, d: number, id: string) => {
    const sw = Math.sin(t * 0.05 + d) * (6 - d) * 0.15;
    const x1 = x0 + Math.cos(a + sw * 0.02) * len, y1 = y0 + Math.sin(a + sw * 0.02) * len;
    const cx = (x0 + x1) / 2 + (R(seed + id, 1) - 0.5) * len * 0.3, cy = (y0 + y1) / 2 + (R(seed + id, 2) - 0.5) * len * 0.2;
    out.push(<path key={id} d={`M ${f1(x0)} ${f1(y0)} Q ${f1(cx)} ${f1(cy)} ${f1(x1)} ${f1(y1)}`} stroke={bark} strokeWidth={w} strokeLinecap="round" fill="none" />);
    if (snow && w > 4) out.push(<path key={id + 's'} d={`M ${f1(x0)} ${f1(y0 - w * 0.4)} Q ${f1(cx)} ${f1(cy - w * 0.4)} ${f1(x1)} ${f1(y1 - w * 0.4)}`} stroke="#F4F8FC" strokeWidth={w * 0.35} strokeLinecap="round" fill="none" />);
    if (d <= 0) return;
    const n = d > 4 ? 2 : 2 + Math.round(R(seed + id, 3));
    for (let i = 0; i < n; i++) br(x1, y1, a + (i / Math.max(1, n - 1) - 0.5) * 1.1 + (R(seed + id, 4 + i) - 0.5) * 0.4, len * (0.68 + R(seed + id, 8 + i) * 0.12), w * 0.66, d - 1, id + i);
  };
  br(0, 0, -Math.PI / 2, 150, 34, depth, 'b');
  return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={10} cy={4} rx={120} ry={16} fill="#000" opacity={0.25} /><path d="M -34 4 Q -20 -10 -18 -40 L 18 -40 Q 20 -10 34 4 Z" fill={bark} />{out}</g>;
};

// ================================================================ HOUSE
type HouseProps = { x: number; y: number; s?: number; t?: number; seed: string; wall?: string; roof?: string; trim?: string; lit?: boolean; snow?: boolean; night?: boolean; door?: string; smoke?: boolean; flip?: boolean };
/** A detailed 3/4 house: gable front + receding side wall; stone foundation, clapboard siding with a shadow under each
 *  board, corner boards and frieze, a shingled roof in staggered courses with a rounded eave, a brick chimney with a
 *  cap and smoke, windows with frames, mullions, sills, shutters, curtains, glass reflections or a warm glow, a panel
 *  door with a knob, a step and a porch lamp. */
export const House: React.FC<HouseProps> = ({ x, y, s = 1, t = 0, seed, wall = '#C8B8A0', roof = '#6A3A30', trim = '#F0E8DC', lit = false, snow = false, night = false, door = '#6A3A28', smoke = true, flip = false }) => {
  const W2 = 170, H = 230, RH = 150, DX = 260, DY = -70;     // half front width, wall height, gable height, side depth
  const Wl = night ? shade(wall, 0.55) : wall, Rf = night ? shade(roof, 0.5) : roof, Tr = night ? shade(trim, 0.45) : trim;
  const side = shade(Wl, 0.28);
  const sideP = (u: number, v: number) => [W2 + DX * u, -H * v + DY * u];   // u along depth, v up the wall
  const ridgeF = [0, -H - RH], ridgeB = [DX, -H - RH + DY];
  const eaveF = [W2 + 22, -H + 8], eaveB = [W2 + DX + 22, -H + DY + 8];
  const P = (p: number[]) => `${f1(p[0])} ${f1(p[1])}`;
  const roofPt = (u: number, v: number) => [lerp(lerp(ridgeF[0], ridgeB[0], u), lerp(eaveF[0], eaveB[0], u), v), lerp(lerp(ridgeF[1], ridgeB[1], u), lerp(eaveF[1], eaveB[1], u), v)];
  const glass = lit ? '#FFD27A' : night ? '#1A2438' : '#9FC0DC';
  const Win: React.FC<{ cx: number; cy: number; w: number; h: number }> = ({ cx, cy, w, h }) => (
    <g>
      {lit ? <circle cx={cx} cy={cy} r={w * 1.3} fill="#FFB050" opacity={0.25} /> : null}
      <rect x={cx - w / 2 - 26} y={cy - h / 2} width={22} height={h} rx={3} fill={shade(door, 0.1)} />
      <rect x={cx + w / 2 + 4} y={cy - h / 2} width={22} height={h} rx={3} fill={shade(door, 0.1)} />
      {[0, 1, 2].map((i) => <line key={i} x1={cx - w / 2 - 24} y1={cy - h / 2 + 10 + i * h / 3} x2={cx - w / 2 - 6} y2={cy - h / 2 + 10 + i * h / 3} stroke={shade(door, 0.4)} strokeWidth={2} />)}
      <rect x={cx - w / 2 - 6} y={cy - h / 2 - 6} width={w + 12} height={h + 12} rx={4} fill={Tr} />
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill={glass} />
      {!lit ? <path d={`M ${cx - w / 2 + 6} ${cy + h / 2 - 10} L ${cx - w / 2 + w * 0.45} ${cy - h / 2 + 6} L ${cx - w / 2 + w * 0.6} ${cy - h / 2 + 6} L ${cx - w / 2 + 18} ${cy + h / 2 - 10} Z`} fill="#FFFFFF" opacity={night ? 0.08 : 0.35} /> : null}
      {lit ? <g><path d={`M ${cx - w / 2} ${cy - h / 2} Q ${cx - w / 4} ${cy} ${cx - w / 2 + 6} ${cy + h / 2} L ${cx - w / 2} ${cy + h / 2} Z`} fill="#C83A3A" opacity={0.8} /><path d={`M ${cx + w / 2} ${cy - h / 2} Q ${cx + w / 4} ${cy} ${cx + w / 2 - 6} ${cy + h / 2} L ${cx + w / 2} ${cy + h / 2} Z`} fill="#C83A3A" opacity={0.8} /></g> : null}
      <path d={`M ${cx} ${cy - h / 2} V ${cy + h / 2} M ${cx - w / 2} ${cy} H ${cx + w / 2}`} stroke={Tr} strokeWidth={5} />
      <rect x={cx - w / 2 - 12} y={cy + h / 2 + 4} width={w + 24} height={10} rx={3} fill={Tr} /><rect x={cx - w / 2 - 10} y={cy + h / 2 + 14} width={w + 20} height={5} fill="#000" opacity={0.2} />
      {snow ? <rect x={cx - w / 2 - 12} y={cy + h / 2} width={w + 24} height={7} rx={4} fill="#F4F8FC" /> : null}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={DX * 0.5} cy={10} rx={W2 + DX * 0.7} ry={34} fill="#000" opacity={0.25} />
      {/* side wall with siding following the perspective */}
      <path d={`M ${P(sideP(0, 0))} L ${P(sideP(1, 0))} L ${P(sideP(1, 1))} L ${P(sideP(0, 1))} Z`} fill={side} />
      {Array.from({ length: 11 }, (_, i) => { const v = (i + 1) / 12; return <path key={i} d={`M ${P(sideP(0, v))} L ${P(sideP(1, v))}`} stroke={shade(side, 0.25)} strokeWidth={3} />; })}
      {[0.35, 0.7].map((u) => { const c = sideP(u, 0.55); return <g key={u}><path d={`M ${f1(c[0] - 30)} ${f1(c[1] - 50 + 8)} L ${f1(c[0] + 30)} ${f1(c[1] - 50 - 8)} L ${f1(c[0] + 30)} ${f1(c[1] + 40 - 8)} L ${f1(c[0] - 30)} ${f1(c[1] + 40 + 8)} Z`} fill={Tr} /><path d={`M ${f1(c[0] - 24)} ${f1(c[1] - 44 + 8)} L ${f1(c[0] + 24)} ${f1(c[1] - 44 - 6)} L ${f1(c[0] + 24)} ${f1(c[1] + 34 - 6)} L ${f1(c[0] - 24)} ${f1(c[1] + 34 + 8)} Z`} fill={shade(glass, 0.15)} />{lit ? <circle cx={c[0]} cy={c[1]} r={60} fill="#FFB050" opacity={0.2} /> : null}</g>; })}
      <path d={`M ${P(sideP(0, 0.06))} L ${P(sideP(1, 0.06))} L ${P(sideP(1, 0))} L ${P(sideP(0, 0))} Z`} fill="#6A6460" />
      {/* front wall + gable */}
      <path d={`M ${-W2} 0 L ${W2} 0 L ${W2} ${-H} L 0 ${-H - RH} L ${-W2} ${-H} Z`} fill={Wl} />
      {Array.from({ length: 16 }, (_, i) => { const yy = -12 - i * ((H + RH) / 16); const hw = yy < -H ? W2 * (1 - (-yy - H) / RH) : W2; return hw > 4 ? <g key={i}><line x1={-hw} y1={yy} x2={hw} y2={yy} stroke={shade(Wl, 0.22)} strokeWidth={3} /><line x1={-hw} y1={yy + 3} x2={hw} y2={yy + 3} stroke={tint(Wl, 0.25)} strokeWidth={1.5} opacity={0.7} /></g> : null; })}
      <path d={`M ${-W2} 0 L ${W2} 0 L ${W2} ${-H} L 0 ${-H - RH} L ${-W2} ${-H} Z`} fill="url(#skWallShade)" />
      <rect x={-W2} y={-H} width={14} height={H} fill={Tr} /><rect x={W2 - 14} y={-H} width={14} height={H} fill={Tr} />
      {/* stone foundation */}
      <rect x={-W2 - 6} y={-24} width={W2 * 2 + 12} height={26} rx={4} fill="#7A746C" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-W2 + i * 38 + (i % 2) * 6} y={-20 + (i % 2) * 6} width={30} height={12} rx={5} fill={i % 2 ? '#8A847C' : '#6A645C'} />)}
      {/* door, step, lamp */}
      <rect x={-50} y={-150} width={74} height={128} rx={6} fill={Tr} />
      <rect x={-42} y={-142} width={58} height={120} rx={4} fill={night ? shade(door, 0.5) : door} />
      {[[-36, -134], [-8, -134], [-36, -84], [-8, -84]].map(([dx, dy], i) => <rect key={i} x={dx} y={dy} width={20} height={42} rx={3} fill={shade(door, 0.25)} stroke={tint(door, 0.2)} strokeWidth={1.5} />)}
      <circle cx={8} cy={-80} r={4} fill="#E8C060" />
      <rect x={-60} y={-24} width={94} height={14} rx={4} fill="#9A948C" /><rect x={-60} y={-12} width={94} height={6} fill="#000" opacity={0.2} />
      <g transform="translate(40 -150)"><rect x={-2} y={0} width={4} height={14} fill="#2A2A2A" /><path d="M -10 14 L 10 14 L 7 36 L -7 36 Z" fill={lit || night ? '#FFD890' : '#D8D0C0'} stroke="#2A2A2A" strokeWidth={2} />{lit || night ? <circle cx={0} cy={26} r={40} fill="#FFC060" opacity={0.25} /> : null}</g>
      <Win cx={-112} cy={-120} w={48} h={70} />
      <Win cx={110} cy={-120} w={48} h={70} />
      <Win cx={0} cy={-H - 50} w={40} h={46} />
      {/* frieze under the eave + rake trim */}
      <path d={`M ${-W2 - 22} ${-H + 8} L 0 ${-H - RH - 12} L ${W2 + 22} ${-H + 8} L ${W2 + 8} ${-H + 12} L 0 ${-H - RH + 6} L ${-W2 - 8} ${-H + 12} Z`} fill={Tr} />
      <path d={`M ${-W2 + 4} ${-H + 12} L 0 ${-H - RH + 10} L ${W2 - 4} ${-H + 12} L ${W2 - 4} ${-H + 30} L 0 ${-H - RH + 30} L ${-W2 + 4} ${-H + 30} Z`} fill="#000" opacity={0.18} />
      {/* roof plane with staggered shingle courses */}
      <path d={`M ${P(ridgeF)} L ${P(ridgeB)} L ${P(eaveB)} L ${P(eaveF)} Z`} fill={Rf} />
      {Array.from({ length: 12 }, (_, r) => { const v = (r + 1) / 12;
        return <g key={r}>
          <path d={`M ${P(roofPt(0, v))} L ${P(roofPt(1, v))}`} stroke={shade(Rf, 0.35)} strokeWidth={3} />
          {Array.from({ length: 14 }, (_, c) => { const u = (c + (r % 2) * 0.5) / 14; if (u > 1) return null; const a = roofPt(u, v), b = roofPt(u, v - 1 / 12); return <path key={c} d={`M ${P(a)} L ${P(b)}`} stroke={shade(Rf, 0.3)} strokeWidth={2} />; })}
          {r % 3 === 0 ? <path d={`M ${P(roofPt(0, v - 0.03))} L ${P(roofPt(1, v - 0.03))}`} stroke={tint(Rf, 0.15)} strokeWidth={2} opacity={0.6} /> : null}
        </g>; })}
      <path d={`M ${P(ridgeF)} L ${P(ridgeB)}`} stroke={shade(Rf, 0.45)} strokeWidth={10} strokeLinecap="round" />
      <path d={`M ${P(eaveF)} L ${P(eaveB)}`} stroke={shade(Rf, 0.5)} strokeWidth={8} strokeLinecap="round" />
      {snow ? <g>
        <path d={`M ${P(ridgeF)} L ${P(ridgeB)} L ${P(roofPt(1, 0.7))} ${Array.from({ length: 10 }, (_, i) => { const u = 1 - (i + 1) / 10, p = roofPt(u, 0.7 + (R(seed, i) - 0.5) * 0.12); return `L ${P(p)}`; }).join(' ')} Z`} fill="#F4F8FC" />
        <path d={`M ${P(eaveF)} L ${P(eaveB)}`} stroke="#F4F8FC" strokeWidth={12} strokeLinecap="round" />
        {Array.from({ length: 7 }, (_, i) => { const p = roofPt((i + 0.5) / 7, 1); return <path key={i} d={`M ${f1(p[0] - 3)} ${f1(p[1] + 4)} L ${f1(p[0])} ${f1(p[1] + 18 + R(seed, i + 40) * 16)} L ${f1(p[0] + 3)} ${f1(p[1] + 4)} Z`} fill="#DCEAF8" />; })}
        <path d={`M ${-W2 - 22} ${-H + 4} L 0 ${-H - RH - 16} L ${W2 + 22} ${-H + 4}`} stroke="#F4F8FC" strokeWidth={10} fill="none" strokeLinejoin="round" />
      </g> : null}
      {/* chimney: brick courses, cap, smoke */}
      {(() => { const c = roofPt(0.7, 0.3); return <g transform={`translate(${f1(c[0])} ${f1(c[1])})`}>
        <rect x={-26} y={-110} width={52} height={120} fill="#8A4A3A" /><rect x={8} y={-110} width={18} height={120} fill="#6A3428" />
        {Array.from({ length: 9 }, (_, i) => <g key={i}><line x1={-26} y1={-100 + i * 12} x2={26} y2={-100 + i * 12} stroke="#5A2A20" strokeWidth={2} />{[0, 1].map((j) => <line key={j} x1={-26 + 17 + j * 17 + (i % 2) * 8} y1={-112 + i * 12} x2={-26 + 17 + j * 17 + (i % 2) * 8} y2={-100 + i * 12} stroke="#5A2A20" strokeWidth={2} />)}</g>)}
        <rect x={-32} y={-122} width={64} height={14} rx={3} fill="#5A5450" />
        {snow ? <rect x={-34} y={-128} width={68} height={10} rx={5} fill="#F4F8FC" /> : null}
        {smoke ? Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.012 + i / 6) % 1); return <circle key={i} cx={Math.sin(k * 6 + i) * 14 + k * 60} cy={-130 - k * 260} r={12 + k * 34} fill={night ? '#5A6070' : '#C8CCD4'} opacity={(1 - k) * 0.5} />; }) : null}
      </g>; })()}
      <defs><linearGradient id="skWallShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF" stopOpacity={0.08} /><stop offset="1" stopColor="#000" stopOpacity={0.12} /></linearGradient></defs>
    </g>
  );
};

// ================================================================ PROPS
/** A wooden crate in 3/4 view: front, side and top faces; plank boards with gaps, a frame and a diagonal brace,
 *  nails, wood grain and knots, rounded edges, a contact shadow. `size` = front width in px. */
export const Crate: React.FC<{ x: number; y: number; size?: number; seed: string; wood?: string; label?: string; night?: boolean }> = ({ x, y, size = 200, seed, wood = '#B8854A', label, night = false }) => {
  const S = size, D = S * 0.34, Wd = night ? shade(wood, 0.5) : wood;
  const front = (k: number) => shade(Wd, k);
  const nails = (pts: number[][]) => pts.map(([nx, ny], i) => <g key={i}><circle cx={nx} cy={ny} r={3.5} fill="#5A5A5A" /><circle cx={nx - 1} cy={ny - 1} r={1.4} fill="#C8C8C8" /></g>);
  const grain = (x0: number, y0: number, w: number, h: number, id: string, c: string) => Array.from({ length: 4 }, (_, i) => <path key={id + i} d={`M ${f1(x0 + 6)} ${f1(y0 + h * (0.2 + i * 0.2))} Q ${f1(x0 + w * 0.5)} ${f1(y0 + h * (0.2 + i * 0.2) + (R(seed + id, i) - 0.5) * 10)} ${f1(x0 + w - 6)} ${f1(y0 + h * (0.2 + i * 0.2))}`} stroke={c} strokeWidth={1.5} fill="none" opacity={0.5} />);
  return (
    <g transform={`translate(${x - S / 2} ${y})`}>
      <ellipse cx={S * 0.6} cy={4} rx={S * 0.75} ry={S * 0.08} fill="#000" opacity={0.3} />
      {/* top */}
      <path d={`M 0 ${-S} L ${D} ${-S - D * 0.75} L ${S + D} ${-S - D * 0.75} L ${S} ${-S} Z`} fill={tint(Wd, 0.18)} stroke={shade(Wd, 0.5)} strokeWidth={2} strokeLinejoin="round" />
      {[0.33, 0.66].map((k) => <path key={k} d={`M ${f1(S * k)} ${-S} L ${f1(S * k + D)} ${f1(-S - D * 0.75)}`} stroke={shade(Wd, 0.3)} strokeWidth={3} />)}
      {/* side */}
      <path d={`M ${S} 0 L ${S + D} ${-D * 0.75} L ${S + D} ${-S - D * 0.75} L ${S} ${-S} Z`} fill={front(0.32)} stroke={shade(Wd, 0.55)} strokeWidth={2} strokeLinejoin="round" />
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M ${S} ${f1(-S * k)} L ${f1(S + D)} ${f1(-S * k - D * 0.75)}`} stroke={shade(Wd, 0.5)} strokeWidth={3} />)}
      {/* front: three planks with gaps behind a frame, a diagonal brace */}
      <rect x={0} y={-S} width={S} height={S} rx={6} fill={shade(Wd, 0.55)} />
      {[0, 1, 2].map((i) => { const ph = (S - 36) / 3; return <g key={i}><rect x={14} y={-S + 14 + i * (ph + 4)} width={S - 28} height={ph} rx={4} fill={front(i * 0.04)} />{grain(14, -S + 14 + i * (ph + 4), S - 28, ph, `p${i}`, shade(Wd, 0.35))}</g>; })}
      <ellipse cx={S * 0.62} cy={-S * 0.5} rx={7} ry={4} fill={shade(Wd, 0.45)} />
      {[[0, -S, S, 18], [0, -18, S, 18], [0, -S, 18, S], [S - 18, -S, 18, S]].map(([fx, fy, fw, fh], i) => <rect key={i} x={fx} y={fy} width={fw} height={fh} rx={4} fill={tint(Wd, 0.08)} stroke={shade(Wd, 0.45)} strokeWidth={1.5} />)}
      <path d={`M 22 -22 L ${S - 22} ${-S + 22}`} stroke={tint(Wd, 0.05)} strokeWidth={22} strokeLinecap="round" />
      <path d={`M 22 -22 L ${S - 22} ${-S + 22}`} stroke={shade(Wd, 0.4)} strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.25} transform="translate(2 3)" />
      <path d={`M 22 -22 L ${S - 22} ${-S + 22}`} stroke={tint(Wd, 0.1)} strokeWidth={18} strokeLinecap="round" />
      <line x1={4} y1={-S + 3} x2={S - 4} y2={-S + 3} stroke={tint(Wd, 0.45)} strokeWidth={2} />
      {nails([[9, -S + 9], [S - 9, -S + 9], [9, -9], [S - 9, -9], [30, -30], [S - 30, -S + 30]])}
      {label ? <g transform={`translate(${S / 2} ${-S / 2}) rotate(-4)`}><rect x={-S * 0.3} y={-S * 0.12} width={S * 0.6} height={S * 0.24} fill="#E8DCC0" opacity={0.92} /><text y={S * 0.06} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={S * 0.13} fill="#2A1A0C">{label}</text></g> : null}
    </g>
  );
};
/** A cardboard box in 3/4 view: kraft faces, open or taped flaps, a tape strip, crease lines and a "this side up"
 *  arrow print. */
export const Carton: React.FC<{ x: number; y: number; size?: number; seed: string; open?: number; night?: boolean }> = ({ x, y, size = 200, seed, open = 0, night = false }) => {
  const S = size, D = S * 0.4, K = night ? shade('#C8955A', 0.5) : '#C8955A';
  const fl = open * 70;
  return (
    <g transform={`translate(${x - S / 2} ${y})`}>
      <ellipse cx={S * 0.6} cy={4} rx={S * 0.75} ry={S * 0.08} fill="#000" opacity={0.3} />
      {open > 0 ? <path d={`M ${D} ${-S - D * 0.75} L ${S + D} ${-S - D * 0.75} L ${S} ${-S} L 0 ${-S} Z`} fill={shade(K, 0.55)} /> : null}
      <path d={`M ${S} 0 L ${S + D} ${-D * 0.75} L ${S + D} ${-S - D * 0.75} L ${S} ${-S} Z`} fill={shade(K, 0.25)} />
      <path d={`M ${S + D * 0.5} ${-D * 0.37} L ${S + D * 0.5} ${-S - D * 0.37}`} stroke={shade(K, 0.35)} strokeWidth={2} opacity={0.5} />
      <rect x={0} y={-S} width={S} height={S} rx={3} fill={K} />
      <path d={`M 4 ${-S * 0.5} Q ${S * 0.5} ${-S * 0.52} ${S - 4} ${-S * 0.5}`} stroke={shade(K, 0.15)} strokeWidth={2} fill="none" />
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={8} y1={-S + 20 + i * S * 0.18} x2={S - 8} y2={-S + 22 + i * S * 0.18} stroke={tint(K, 0.12)} strokeWidth={1} opacity={0.6} />)}
      <g transform={`translate(${S * 0.22} ${-S * 0.35})`} stroke="#3A2A1A" strokeWidth={3} fill="none" opacity={0.7}><path d="M 0 30 V -20 M -12 -6 L 0 -20 L 12 -6" /><path d="M 26 30 V -20 M 14 -6 L 26 -20 L 38 -6" /><rect x={-8} y={36} width={52} height={8} /></g>
      {open > 0 ? <g>
        <path d={`M 0 ${-S} L ${-fl * 0.4} ${-S - fl} L ${S - fl * 0.4} ${-S - fl} L ${S} ${-S} Z`} fill={tint(K, 0.1)} stroke={shade(K, 0.3)} strokeWidth={2} />
        <path d={`M ${D} ${-S - D * 0.75} L ${D + fl * 0.3} ${-S - D * 0.75 - fl * 0.9} L ${S + D + fl * 0.3} ${-S - D * 0.75 - fl * 0.9} L ${S + D} ${-S - D * 0.75} Z`} fill={shade(K, 0.2)} stroke={shade(K, 0.35)} strokeWidth={2} />
      </g> : <g>
        <path d={`M 0 ${-S} L ${D} ${-S - D * 0.75} L ${S + D} ${-S - D * 0.75} L ${S} ${-S} Z`} fill={tint(K, 0.15)} />
        <path d={`M ${D * 0.5} ${-S - D * 0.37} L ${S + D * 0.5} ${-S - D * 0.37}`} stroke={shade(K, 0.3)} strokeWidth={2} />
        <path d={`M ${D * 0.5 - 4} ${-S - D * 0.37 - 14} L ${S + D * 0.5 + 4} ${-S - D * 0.37 - 14} L ${S + D * 0.5 - 4} ${-S - D * 0.37 + 14} L ${D * 0.5 - 12} ${-S - D * 0.37 + 14} Z`} fill="#D8C090" opacity={0.85} />
        <rect x={S * 0.5 - 14} y={-S} width={28} height={S * 0.35} fill="#D8C090" opacity={0.85} />
      </g>}
    </g>
  );
};
/** A round wooden barrel: bulging staves with curved joints, two iron hoops that follow the curve, an elliptical
 *  lid with rings, a cylindrical light band and shade. */
export const Barrel: React.FC<{ x: number; y: number; s?: number; wood?: string; night?: boolean }> = ({ x, y, s = 1, wood = '#9A6A3A', night = false }) => {
  const Wd = night ? shade(wood, 0.5) : wood, w = 100, h = 260, bulge = 18;
  const body = `M ${-w} ${-h} Q ${-w - bulge * 2} ${-h / 2} ${-w} 0 Q 0 26 ${w} 0 Q ${w + bulge * 2} ${-h / 2} ${w} ${-h} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={8} rx={w * 1.4} ry={22} fill="#000" opacity={0.3} />
      <defs><linearGradient id="skBarrel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={shade(Wd, 0.35)} /><stop offset="0.3" stopColor={tint(Wd, 0.2)} /><stop offset="0.55" stopColor={Wd} /><stop offset="1" stopColor={shade(Wd, 0.55)} /></linearGradient>
        <linearGradient id="skHoop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2A2A2E" /><stop offset="0.3" stopColor="#8A8A94" /><stop offset="1" stopColor="#1A1A1E" /></linearGradient></defs>
      <path d={body} fill="url(#skBarrel)" />
      {[-0.66, -0.33, 0, 0.33, 0.66].map((k) => <path key={k} d={`M ${f1(k * w)} ${-h + 4} Q ${f1(k * (w + bulge * 2))} ${-h / 2} ${f1(k * w)} ${f1(Math.cos(k * 1.4) * 22)}`} stroke={shade(Wd, 0.45)} strokeWidth={2.5} fill="none" />)}
      {[0.18, 0.82].map((v) => { const yy = -h * (1 - v), half = w + bulge * 2 * Math.sin(v * Math.PI) * 0.75; return <path key={v} d={`M ${f1(-half)} ${f1(yy - 8)} Q 0 ${f1(yy + 22)} ${f1(half)} ${f1(yy - 8)} L ${f1(half)} ${f1(yy + 10)} Q 0 ${f1(yy + 40)} ${f1(-half)} ${f1(yy + 10)} Z`} fill="url(#skHoop)" />; })}
      {[0.18, 0.82].map((v) => { const yy = -h * (1 - v); return [-0.5, 0.2, 0.8].map((k) => <circle key={`${v}${k}`} cx={k * w} cy={yy + 4 + (1 - k * k) * 14} r={3} fill="#C8C8D0" />); })}
      <ellipse cx={0} cy={-h} rx={w} ry={24} fill={tint(Wd, 0.1)} stroke={shade(Wd, 0.5)} strokeWidth={3} />
      <ellipse cx={0} cy={-h} rx={w - 14} ry={17} fill="none" stroke={shade(Wd, 0.3)} strokeWidth={2} />
      {[-40, 0, 40].map((xx) => <line key={xx} x1={xx} y1={-h - 20 + Math.abs(xx) * 0.1} x2={xx} y2={-h + 20 - Math.abs(xx) * 0.1} stroke={shade(Wd, 0.3)} strokeWidth={2} />)}
      <path d={`M ${-w * 0.55} ${-h + 30} Q ${-w * 0.75} ${-h / 2} ${-w * 0.55} -20`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.18} strokeLinecap="round" />
    </g>
  );
};
/** A boulder: a rounded irregular outline, lit top-left facet, shaded bottom-right, cracks, speckles, moss or snow. */
export const Rock: React.FC<{ x: number; y: number; s?: number; seed: string; c?: string; moss?: boolean; snow?: boolean; night?: boolean }> = ({ x, y, s = 1, seed, c = '#8A8680', moss = false, snow = false, night = false }) => {
  const C = night ? shade(c, 0.5) : c, n = 9;
  const pts = Array.from({ length: n }, (_, i) => { const a = Math.PI + (i / (n - 1)) * Math.PI, r = 1 + (R(seed, i) - 0.5) * 0.35; return [Math.cos(a) * 150 * r, Math.sin(a) * 110 * r]; });
  pts[0][1] = 0; pts[n - 1][1] = 0;
  const mid = (i: number) => { const p = pts[i % n], q = pts[(i + 1) % n]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
  const path = (k: number, dx = 0, dy = 0) => { const m0 = mid(n - 1); return `M ${f1(m0[0] * k + dx)} ${f1(m0[1] * k + dy)} ` + pts.map((p, i) => { const m = mid(i); return `Q ${f1(p[0] * k + dx)} ${f1(p[1] * k + dy)} ${f1(m[0] * k + dx)} ${f1(m[1] * k + dy)}`; }).join(' ') + ' Z'; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={4} rx={170} ry={20} fill="#000" opacity={0.3} />
      <path d={path(1)} fill={shade(C, 0.3)} />
      <path d={path(0.86, -14, -8)} fill={C} />
      <path d={path(0.5, -50, -40)} fill={tint(C, 0.2)} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(R(seed, i + 20) - 0.5) * 220} cy={-R(seed, i + 40) * 90 - 6} r={2 + R(seed, i + 60) * 3} fill={i % 2 ? shade(C, 0.35) : tint(C, 0.3)} />)}
      <path d={`M ${f1(-20 + R(seed, 80) * 40)} -100 l 10 30 l -16 24 l 12 30`} stroke={shade(C, 0.5)} strokeWidth={3} fill="none" strokeLinejoin="round" />
      {moss ? <path d={`M -140 -10 Q -120 -60 -60 -70 Q -80 -40 -70 -10 Z`} fill="#5A7A3A" opacity={0.85} /> : null}
      {snow ? <path d={`M ${f1(pts[2][0] * 0.9)} ${f1(pts[2][1] * 0.9)} Q 0 ${f1(Math.min(...pts.map((p) => p[1])) - 14)} ${f1(pts[6][0] * 0.9)} ${f1(pts[6][1] * 0.9)} Q 0 ${f1(Math.min(...pts.map((p) => p[1])) + 20)} ${f1(pts[2][0] * 0.9)} ${f1(pts[2][1] * 0.9)} Z`} fill="#F4F8FC" /> : null}
    </g>
  );
};
/** A split-rail / picket fence segment with rounded post tops, grain and shadow. */
export const Fence: React.FC<{ x0: number; x1: number; y: number; h?: number; wood?: string; snow?: boolean; night?: boolean }> = ({ x0, x1, y, h = 160, wood = '#A07A54', snow = false, night = false }) => {
  const Wd = night ? shade(wood, 0.5) : wood, n = Math.max(2, Math.round((x1 - x0) / 46));
  return (
    <g>
      <rect x={x0} y={y - h * 0.75} width={x1 - x0} height={16} rx={6} fill={shade(Wd, 0.15)} /><rect x={x0} y={y - h * 0.32} width={x1 - x0} height={16} rx={6} fill={shade(Wd, 0.15)} />
      {Array.from({ length: n }, (_, i) => { const px = x0 + i * ((x1 - x0) / (n - 1)) - 13; return <g key={i}>
        <path d={`M ${px} ${y} L ${px} ${y - h + 12} Q ${px + 13} ${y - h - 6} ${px + 26} ${y - h + 12} L ${px + 26} ${y} Z`} fill={Wd} />
        <path d={`M ${px + 17} ${y} L ${px + 17} ${y - h + 8} Q ${px + 22} ${y - h + 2} ${px + 26} ${y - h + 12} L ${px + 26} ${y} Z`} fill={shade(Wd, 0.3)} />
        <line x1={px + 7} y1={y - h + 20} x2={px + 7} y2={y - 10} stroke={tint(Wd, 0.25)} strokeWidth={2} opacity={0.6} />
        {snow ? <path d={`M ${px - 2} ${y - h + 12} Q ${px + 13} ${y - h - 16} ${px + 28} ${y - h + 12} Q ${px + 13} ${y - h + 2} ${px - 2} ${y - h + 12} Z`} fill="#F4F8FC" /> : null}
      </g>; })}
      <rect x={x0} y={y - 6} width={x1 - x0} height={12} fill="#000" opacity={0.2} />
    </g>
  );
};
