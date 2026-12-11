import gsap from 'gsap';

// Heat-rise reveal: the incoming photo rises from the bottom edge behind a
// "heat front" (an SVG mask rect whose top edge is displaced by feTurbulence),
// with a thin crimson glow band riding the edge. Heat always rises, so each
// change varies the noise texture and the tilt of the front, not the direction.

export const VARIANTS = [
  { bf: '0.009 0.022', seed: 3, tilt: 0 },
  { bf: '0.0045 0.012', seed: 11, tilt: -6 },
  { bf: '0.014 0.03', seed: 23, tilt: 7 },
  { bf: '0.006 0.016', seed: 37, tilt: -3 },
];

let uid = 0;
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
};

export async function loadImage(src) {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  try { await img.decode(); } catch { /* still usable once loaded */ }
  return img;
}

// Place an image like object-fit: cover + object-position.
function coverBox(nw, nh, W, H, pos = '50% 50%') {
  const [px, py] = pos.split(' ').map((v) => parseFloat(v) / 100);
  const s = Math.max(W / nw, H / nh);
  const dw = nw * s, dh = nh * s;
  return { x: (W - dw) * px, y: (H - dh) * py, w: dw, h: dh };
}

function makeImg(src, alt, pos) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt || '';
  img.className = 'hr-img';
  img.style.objectPosition = pos || '50% 50%';
  img.decoding = 'async';
  return img;
}

/**
 * Reveal `slide` inside `stage` (the Ken-Burns wrapper that holds one .hr-img).
 * Resolves once the new image is the base layer and the overlay is gone.
 */
export async function heatRise(stage, slide, { variant = 0, duration = 1.9, reduce = false, glow = 0.5, ease = 'power2.inOut' } = {}) {
  const pre = await loadImage(slide.src);
  const old = stage.querySelector('.hr-img:last-of-type');
  const next = makeImg(slide.src, slide.alt, slide.pos);
  try { await next.decode(); } catch { /* ignore */ }

  if (reduce) {
    next.style.opacity = '0';
    stage.appendChild(next);
    await new Promise((r) => gsap.to(next, { opacity: 1, duration: 0.6, ease: 'none', onComplete: r }));
    if (old) old.remove();
    return;
  }

  const W = stage.clientWidth, H = stage.clientHeight;
  const v = VARIANTS[variant % VARIANTS.length];
  const id = `hr${++uid}`;
  const box = coverBox(pre.naturalWidth || W, pre.naturalHeight || H, W, H, slide.pos);
  const tan = Math.tan((Math.abs(v.tilt) * Math.PI) / 180);
  const maxDisp = Math.max(24, H * 0.06);
  const margin = (W * tan) / 2 + maxDisp * 0.6 + 4;
  const band = Math.max(18, H * 0.05);

  const svg = el('svg', { class: 'hr-layer', width: W, height: H, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
  const defs = el('defs');
  const filter = el('filter', { id: `${id}f`, filterUnits: 'userSpaceOnUse', x: -W, y: -H * 2, width: W * 3, height: H * 5, 'color-interpolation-filters': 'sRGB' });
  filter.append(
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: v.bf, numOctaves: 2, seed: v.seed, result: 'n' }),
  );
  const disp = el('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: 0, xChannelSelector: 'R', yChannelSelector: 'G' });
  filter.append(disp);
  const grad = el('linearGradient', { id: `${id}g`, x1: 0, y1: 0, x2: 0, y2: 1 });
  grad.append(
    el('stop', { offset: '0', 'stop-color': '#E3232C', 'stop-opacity': '0' }),
    el('stop', { offset: '0.55', 'stop-color': '#E3232C', 'stop-opacity': '1' }),
    el('stop', { offset: '1', 'stop-color': '#A40000', 'stop-opacity': '0' }),
  );
  const mask = el('mask', { id: `${id}m`, maskUnits: 'userSpaceOnUse', x: -W, y: -H * 2, width: W * 3, height: H * 5 });
  const rot = `rotate(${v.tilt} ${W / 2} ${H / 2})`;
  const gMask = el('g', { transform: rot });
  const front = el('rect', { x: -W, y: H + margin, width: W * 3, height: H * 3, fill: '#fff', filter: `url(#${id}f)` });
  gMask.append(front);
  mask.append(gMask);
  defs.append(filter, grad, mask);

  const image = el('image', { href: slide.src, x: box.x, y: box.y, width: box.w, height: box.h, preserveAspectRatio: 'none', mask: `url(#${id}m)` });
  const gGlow = el('g', { transform: rot, opacity: glow, style: 'mix-blend-mode:screen' });
  const glowRect = el('rect', { x: -W, y: H + margin - band * 0.6, width: W * 3, height: band, fill: `url(#${id}g)`, filter: `url(#${id}f)` });
  gGlow.append(glowRect);
  svg.append(defs, image, gGlow);
  stage.appendChild(svg);

  const y0 = H + margin, y1 = -margin;
  const p = { t: 0 };
  await new Promise((resolve) => {
    gsap.to(p, {
      t: 1,
      duration,
      ease,
      onUpdate() {
        const y = y0 + (y1 - y0) * p.t;
        front.setAttribute('y', y);
        glowRect.setAttribute('y', y - band * 0.6);
        disp.setAttribute('scale', (maxDisp * Math.sin(Math.PI * p.t)).toFixed(2));
        gGlow.setAttribute('opacity', (glow * Math.min(1, Math.sin(Math.PI * p.t) * 1.6)).toFixed(3));
      },
      onComplete: resolve,
    });
  });

  // Hand-off: the decoded image becomes the base layer under the overlay, then the overlay goes.
  svg.before(next);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  svg.remove();
  if (old) old.remove();
}
