import { useEffect, useRef, useState } from 'react';

// A playful "object detector" overlay: whatever you hover or tab to gets a
// bounding box with a class label and a confidence score, like the output
// of a detection model. Labels come from data-detect, or from the element.

const TARGETS = '[data-detect], a, button, input, textarea';

// Viridis colours per class, with readable label text on each.
const CLASS_COLOURS = {
  person: ['#440154', '#fff'],
  project: ['#3b528b', '#fff'],
  metric: ['#21918c', '#fff'],
  chart: ['#21918c', '#fff'],
  link: ['#1b6e69', '#fff'],
  button: ['#440154', '#fff'],
  document: ['#3b528b', '#fff'],
  inbox: ['#5ec962', '#21102e'],
  available: ['#5ec962', '#21102e'],
  screenshot: ['#3b528b', '#fff'],
  field: ['#21918c', '#fff'],
};

function labelFor(el) {
  if (el.dataset.detect) return el.dataset.detect;
  const tag = el.tagName.toLowerCase();
  if (tag === 'a') return 'link';
  if (tag === 'button') return 'button';
  return 'field';
}

// Deterministic per element, so the same thing always gets the same score.
function confidenceFor(el, label) {
  const s = label + (el.textContent || el.getAttribute('name') || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return 0.86 + ((h >>> 0) % 1400) / 10000;
}

export default function Detector() {
  const [box, setBox] = useState(null);
  // The box glides between targets, but appears in place after being hidden.
  const [mode, setMode] = useState('off'); // off | appear | glide
  const targetRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover)').matches;

    const measure = (el) => {
      const r = el.getBoundingClientRect();
      const label = labelFor(el);
      return {
        x: r.left - 6,
        y: r.top - 6,
        w: r.width + 12,
        h: r.height + 12,
        label,
        score: confidenceFor(el, label).toFixed(2),
        colours: CLASS_COLOURS[label] || CLASS_COLOURS.link,
      };
    };

    const show = (el) => {
      if (el === targetRef.current) return;
      const wasOn = !!targetRef.current;
      targetRef.current = el;
      if (el) setBox(measure(el));
      setMode(el ? (wasOn ? 'glide' : 'appear') : 'off');
    };

    const onOver = (e) => {
      if (!canHover) return;
      show(e.target.closest?.(TARGETS) || null);
    };
    const onFocus = (e) => {
      if (e.target.matches?.(':focus-visible')) show(e.target.closest(TARGETS));
    };
    const onBlur = () => show(null);
    const onScroll = () => {
      if (targetRef.current) setBox(measure(targetRef.current));
    };
    const onLeave = () => show(null);

    document.addEventListener('pointerover', onOver);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', onBlur);
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('focusout', onBlur);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const [bg, fg] = box?.colours || [];
  return (
    <div
      className={`detector detector--${mode}`}
      aria-hidden="true"
      style={
        box
          ? {
              transform: `translate(${box.x}px, ${box.y}px)`,
              width: box.w,
              height: box.h,
              '--det': bg,
              '--det-text': fg,
            }
          : undefined
      }
    >
      <span className="detector__corner detector__corner--tl" />
      <span className="detector__corner detector__corner--tr" />
      <span className="detector__corner detector__corner--bl" />
      <span className="detector__corner detector__corner--br" />
      {box && (
        <span className="detector__tag">
          {box.label} {box.score}
        </span>
      )}
    </div>
  );
}
