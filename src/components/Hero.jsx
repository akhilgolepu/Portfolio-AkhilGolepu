import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createSpringLetters } from '@/lib/springLetters';
import { PROFILE } from '@/data/content';

const WORDS = [PROFILE.firstName, PROFILE.lastName];
const LINE_HEIGHT = 0.9;

export default function Hero() {
  const nameRef = useRef(null);
  const measureRef = useRef(null);
  const lettersRef = useRef(null);
  const [fontSize, setFontSize] = useState(null);
  const [touch, setTouch] = useState(false);

  // Size the name so it fills the column: one line on wide screens,
  // one word per line on narrow ones, never taller than ~40% of the screen.
  useLayoutEffect(() => {
    const el = nameRef.current;
    const probe = measureRef.current;
    const fit = () => {
      const width = el.clientWidth;
      const oneLine = width >= 720;
      const spans = [...probe.children];
      const natural = oneLine
        ? probe.getBoundingClientRect().width
        : Math.max(...spans.map((s) => s.getBoundingClientRect().width));
      let size = (width / natural) * 100 * 0.99;
      const lines = oneLine ? 1 : WORDS.length;
      const maxHeight = Math.max(150, window.innerHeight * 0.42);
      size = Math.min(size, maxHeight / (lines * LINE_HEIGHT));
      setFontSize(size);
    };
    document.fonts.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    setTouch(window.matchMedia('(hover: none)').matches);
  }, []);

  // Start the toy once the name has its final size.
  useEffect(() => {
    if (fontSize == null) return undefined;
    if (lettersRef.current) {
      lettersRef.current.measure();
      return undefined;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const toy = createSpringLetters(nameRef.current);
    lettersRef.current = toy;
    if (!reduceMotion) toy.dropIn();
    return undefined;
  }, [fontSize]);

  useEffect(() => () => lettersRef.current?.destroy(), []);

  let n = 0;
  return (
    <header className="hero" id="top">
      <h1
        className="hero__name"
        ref={nameRef}
        style={{ fontSize: fontSize ? `${fontSize}px` : undefined, visibility: fontSize ? 'visible' : 'hidden' }}
        data-detect="person"
      >
        <span className="visually-hidden">{PROFILE.name}</span>
        <span aria-hidden="true">
          {WORDS.map((word) => (
            <span className="hero__word" key={word}>
              {[...word].map((ch) => {
                n += 1;
                return (
                  <span className="hero__letter" data-letter key={`${word}-${n}`}>
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      </h1>
      {/* Hidden copy at 100px, used only to measure the natural width. */}
      <span className="hero__probe" ref={measureRef} aria-hidden="true">
        {WORDS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </span>

      <div className="hero__body">
        <div>
          <p className="hero__headline">{PROFILE.headline}</p>
          <p className="hero__intro">{PROFILE.intro}</p>
        </div>
        <div className="hero__aside">
          <p className="sticker" data-detect="available">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <div className="hero__actions">
            <a className="button button--solid" href="#work" data-detect="button">See the work</a>
            <a className="button" href={PROFILE.resume} download data-detect="document">Download résumé</a>
          </div>
          <p className="hero__hint">
            {touch ? 'Tap a letter of my name.' : 'Grab a letter of my name and throw it.'}{' '}
            <button type="button" className="text-button" onClick={() => lettersRef.current?.dropIn()}>
              Drop them again
            </button>
          </p>
        </div>
      </div>
    </header>
  );
}
