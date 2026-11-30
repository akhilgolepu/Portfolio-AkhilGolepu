import ResultChart from '@/components/ResultChart';
import { CASE_STUDIES, IN_PROGRESS, OTHER_PROJECTS } from '@/data/content';

// Each project takes a stop along viridis, in page order.
const COLOURS = ['#3b528b', '#21918c', '#5ec962', '#fde725'];

function Links({ links }) {
  return (
    <ul className="link-list">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

function CaseStudy({ study, colour }) {
  const headingId = `${study.id}-title`;
  return (
    <article className="case" aria-labelledby={headingId} style={{ '--c': colour }}>
      <div className="case__intro">
        <h3 className="case__title" id={headingId} data-detect="project">{study.title}</h3>
        <p className="case__summary">{study.summary}</p>
        <p className="case__stack">{study.stack.join(', ')}</p>
        <Links links={study.links} />
      </div>

      <div className="case__detail">
        <dl className="case__story">
          <dt>Problem</dt>
          <dd>{study.problem}</dd>
          <dt>Approach</dt>
          <dd>{study.approach}</dd>
          <dt>Result</dt>
          <dd>{study.result}</dd>
        </dl>

        {study.image && (
          <img data-detect="screenshot" className="case__image" src={study.image.src} alt={study.image.alt} loading="lazy" />
        )}

        <div className="case__charts">
          {study.results.map((r) => (
            <ResultChart key={r.label} result={r} />
          ))}
        </div>

        {study.caveat && (
          <p className="case__caveat">
            <strong>Limits.</strong> {study.caveat}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="section__head">
        <h2 className="section__title" id="work-title">Selected work</h2>
        <p className="section__lede">
          Each result below comes from data the model never saw during training, and each one says where it falls short.
        </p>
      </div>

      {CASE_STUDIES.map((s, i) => (
        <CaseStudy key={s.id} study={s} colour={COLOURS[i % COLOURS.length]} />
      ))}

      <div className="split">
        <div className="split__aside">
          <h3 className="subhead">In progress</h3>
        </div>
        <div className="split__main">
          <p className="progress">
            <a href={IN_PROGRESS.href} target="_blank" rel="noreferrer">{IN_PROGRESS.title}</a>
            {'. '}
            {IN_PROGRESS.summary}
          </p>
        </div>
      </div>

      <div className="split">
        <div className="split__aside">
          <h3 className="subhead">Earlier projects</h3>
        </div>
        <div className="split__main">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">What it does</th>
                <th scope="col">Result</th>
                <th scope="col"><span className="visually-hidden">Links</span></th>
              </tr>
            </thead>
            <tbody>
              {OTHER_PROJECTS.map((p) => (
                <tr key={p.title}>
                  <th scope="row">{p.title}</th>
                  <td>{p.detail}</td>
                  <td className="num">{p.metric || ''}</td>
                  <td><Links links={p.links} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
