// Springy name letters: each letter is tied to its home position by a
// spring. The pointer pushes letters aside, letters can be grabbed and
// thrown, and everything settles back so the name stays readable.

const STIFFNESS = 0.055;
const DAMPING = 0.14;
const PUSH_RADIUS = 1.1; // in letter heights
const PUSH_FORCE = 2.4;
const COLOURS = ['#440154', '#3b528b', '#21918c', '#5ec962', '#e2c900'];
const INK = '#21102e';

export function createSpringLetters(container, { onSettle } = {}) {
  const els = [...container.querySelectorAll('[data-letter]')];
  const letters = els.map((el, i) => ({
    el,
    i,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    cx: 0, // home centre relative to the container
    cy: 0,
    size: 0,
    start: 0,
    held: false,
    coloured: false,
  }));

  let pointer = null; // { x, y } relative to the container, while hovering
  let grab = null; // { letter, dx, dy, lastX, lastY, lastT }
  let raf = 0;
  let idle = true;

  function measure() {
    const box = container.getBoundingClientRect();
    for (const l of letters) {
      // Measure the home position without the current displacement.
      l.el.style.transform = 'none';
      const r = l.el.getBoundingClientRect();
      l.cx = r.left - box.left + r.width / 2;
      l.cy = r.top - box.top + r.height / 2;
      l.size = r.height;
      apply(l);
    }
  }

  function apply(l) {
    const angle = Math.max(-40, Math.min(40, l.x * 0.12 + l.vx * 1.1));
    const stretch = 1 + Math.min(0.18, Math.abs(l.vy) * 0.006);
    l.el.style.transform = `translate(${l.x}px, ${l.y}px) rotate(${angle}deg) scale(${1 / stretch}, ${stretch})`;
    const moving = Math.hypot(l.x, l.y) > 3 || l.held;
    if (moving !== l.coloured) {
      l.coloured = moving;
      l.el.style.color = moving ? COLOURS[l.i % COLOURS.length] : INK;
    }
  }

  // Physics runs in fixed 60 Hz ticks, so it feels the same on any display.
  const TICK = 1000 / 60;
  let last = 0;
  let acc = 0;

  function step(now) {
    raf = 0;
    acc += last ? Math.min(100, now - last) : TICK;
    last = now;
    let ticks = 0;
    while (acc >= TICK && ticks < 6) {
      acc -= TICK;
      ticks += 1;
      integrate();
    }
    if (ticks === 6) acc = 0;

    let active = false;
    for (const l of letters) {
      if (now < l.start) {
        active = true;
        continue;
      }
      if (l.el.style.opacity !== '1') l.el.style.opacity = '1';
      if (l.held || l.x || l.y || l.vx || l.vy) active = true;
      apply(l);
    }
    if (active || pointer) {
      idle = false;
      raf = requestAnimationFrame(step);
    } else {
      last = 0;
      acc = 0;
      if (!idle) {
        idle = true;
        onSettle?.();
      }
    }
  }

  function integrate() {
    const now = performance.now();
    for (const l of letters) {
      if (now < l.start || l.held) continue;
      let ax = -STIFFNESS * l.x - DAMPING * l.vx;
      let ay = -STIFFNESS * l.y - DAMPING * l.vy;
      if (pointer) {
        const dx = l.cx + l.x - pointer.x;
        const dy = l.cy + l.y - pointer.y;
        const d = Math.hypot(dx, dy);
        const reach = l.size * PUSH_RADIUS;
        if (d < reach && d > 0.001) {
          const f = (1 - d / reach) * PUSH_FORCE;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
      }
      l.vx += ax;
      l.vy += ay;
      l.x += l.vx;
      l.y += l.vy;
      if (Math.abs(l.x) + Math.abs(l.y) + Math.abs(l.vx) + Math.abs(l.vy) < 0.05) {
        l.x = l.y = l.vx = l.vy = 0;
      }
    }
  }

  function wake() {
    if (!raf) raf = requestAnimationFrame(step);
  }

  /** Letters fall in from above, one after another. */
  function dropIn() {
    const t = performance.now();
    letters.forEach((l, i) => {
      l.y = -(container.getBoundingClientRect().top + l.size * 1.5);
      l.vy = 0;
      l.x = 0;
      l.vx = (Math.random() - 0.5) * 3;
      l.start = t + 120 + i * 70;
      l.el.style.opacity = '0';
      apply(l);
    });
    wake();
  }

  /** A kick that sends one letter hopping and spinning. */
  function kick(index) {
    const l = letters[index];
    if (!l) return;
    l.vy -= l.size * 0.16;
    l.vx += (Math.random() - 0.5) * l.size * 0.12;
    wake();
  }

  function local(e) {
    const box = container.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  }

  function onMove(e) {
    if (e.pointerType !== 'mouse') return;
    const p = local(e);
    if (grab) {
      const l = grab.letter;
      const t = performance.now();
      const nx = p.x - grab.dx - l.cx;
      const ny = p.y - grab.dy - l.cy;
      const dt = Math.max(8, t - grab.lastT) / 16.7;
      l.vx = (nx - l.x) / dt;
      l.vy = (ny - l.y) / dt;
      l.x = nx;
      l.y = ny;
      grab.lastT = t;
      pointer = null;
    } else {
      pointer = p;
    }
    wake();
  }

  function onLeave(e) {
    if (e.pointerType === 'mouse' && !grab) pointer = null;
  }

  function onDown(e) {
    const target = e.target.closest?.('[data-letter]');
    if (!target) return;
    const l = letters.find((x) => x.el === target);
    if (!l) return;
    if (e.pointerType !== 'mouse') {
      kick(l.i);
      return;
    }
    e.preventDefault();
    const p = local(e);
    grab = { letter: l, dx: p.x - (l.cx + l.x), dy: p.y - (l.cy + l.y), lastT: performance.now() };
    l.held = true;
    container.setPointerCapture?.(e.pointerId);
    container.classList.add('is-grabbing');
    wake();
  }

  function onUp() {
    if (!grab) return;
    const l = grab.letter;
    l.held = false;
    // Keep the throw lively but bounded.
    l.vx = Math.max(-60, Math.min(60, l.vx));
    l.vy = Math.max(-60, Math.min(60, l.vy));
    grab = null;
    container.classList.remove('is-grabbing');
    wake();
  }

  container.addEventListener('pointermove', onMove);
  container.addEventListener('pointerleave', onLeave);
  container.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  measure();

  return {
    measure,
    dropIn,
    kick,
    destroy() {
      cancelAnimationFrame(raf);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    },
  };
}
