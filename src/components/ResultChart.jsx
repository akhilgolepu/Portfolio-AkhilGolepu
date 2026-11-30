// Small, honest charts for project results. Plain HTML and CSS so they
// stay crisp, accessible and readable by screen readers.

import { useEffect, useRef, useState } from "react";

const fmt = (v, decimals) => (decimals != null ? v.toFixed(decimals) : String(v));
const pct = (v, min, max) => `${((v - min) / (max - min)) * 100}%`;

function Compare({ r }) {
  return (
    <figure className="chart">
      <figcaption className="chart__label">{r.label}</figcaption>
      <dl className="bars">
        {r.bars.map((b, i) => (
          <div className="bars__row" key={b.name}>
            <dt className="bars__name">{b.name}</dt>
            <dd className="bars__cell">
              <span
                className={b.highlight ? 'bars__fill bars__fill--key' : 'bars__fill'}
                style={{ width: pct(b.value, 0, r.max), "--i": i }}
              />
              <span className="bars__value">
                {fmt(b.value, r.decimals)}
                {r.unit && ` ${r.unit}`}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function Interval({ r }) {
  const { min, max, decimals } = r;
  return (
    <figure className="chart">
      <figcaption className="chart__label">{r.label}</figcaption>
      <dl className="intervals">
        {r.points.map((p, i) => (
          <div className="intervals__row" key={p.name}>
            <dt className="intervals__name">{p.name}</dt>
            <dd className="intervals__track">
              {r.target != null && (
                <span className="intervals__target" style={{ left: pct(r.target, min, max) }} />
              )}
              {p.lo != null && (
                <span
                  className="intervals__range"
                  style={{ left: pct(p.lo, min, max), width: pct(p.hi - p.lo + min, min, max) }}
                />
              )}
              <span className="intervals__point" style={{ left: pct(p.value, min, max), "--i": i }} />
            </dd>
            <dd className="intervals__value">
              {fmt(p.value, decimals)}
              {p.lo != null && (
                <span className="muted"> [{fmt(p.lo, decimals)}, {fmt(p.hi, decimals)}]</span>
              )}
            </dd>
          </div>
        ))}
        <div className="intervals__row" aria-hidden="true">
          <span />
          <span className="intervals__axis">
            <span style={{ left: 0 }}>{fmt(min, decimals)}</span>
            {r.target != null && (
              <span className="intervals__axis-target" style={{ left: pct(r.target, min, max) }}>
                {r.targetLabel}
              </span>
            )}
            <span style={{ right: 0 }}>{fmt(max, decimals)}</span>
          </span>
        </div>
      </dl>
    </figure>
  );
}

function Figure({ r }) {
  return (
    <figure className="chart chart--figure">
      <p className="figure__value">
        <mark>{r.value}</mark>
      </p>
      <figcaption className="chart__label">{r.label}</figcaption>
    </figure>
  );
}

// Charts play their entrance once, when they scroll into view.
export default function ResultChart({ result }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Chart = result.kind === "compare" ? Compare : result.kind === "interval" ? Interval : Figure;
  return (
    <div ref={ref} className={seen ? "chart-wrap is-seen" : "chart-wrap"} data-detect={result.kind === "figure" ? "metric" : "chart"}>
      <Chart r={result} />
    </div>
  );
}
