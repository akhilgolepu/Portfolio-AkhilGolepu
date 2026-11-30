import { ABOUT, TOOLKIT, EDUCATION } from '@/data/content';
import CERTIFICATES from '@/data/certificates';

const monthYear = (d) =>
  new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="split">
        <div className="split__aside">
          <h2 className="section__title" id="about-title">About</h2>
        </div>
        <div className="split__main">
          {ABOUT.paragraphs.map((p) => (
            <p className="prose" key={p.slice(0, 24)}>{p}</p>
          ))}
          <dl className="facts">
            {ABOUT.facts.map((f) => (
              <div className="facts__row" key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="split">
        <div className="split__aside">
          <h3 className="subhead" id="toolkit-title">Toolkit</h3>
        </div>
        <div className="split__main">
          <dl className="toolkit" aria-labelledby="toolkit-title">
            {TOOLKIT.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Credentials() {
  const certs = [...CERTIFICATES].sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <section className="section" id="credentials" aria-labelledby="credentials-title">
      <div className="split">
        <div className="split__aside">
          <h2 className="section__title" id="credentials-title">Education</h2>
        </div>
        <div className="split__main">
          <table className="table table--quiet">
            <caption className="visually-hidden">Education</caption>
            <tbody>
              {EDUCATION.map((e) => (
                <tr key={e.school}>
                  <th scope="row">
                    {e.school}
                    <span className="table__sub">{e.detail}</span>
                  </th>
                  <td className="num">{e.score}</td>
                  <td className="num">{e.years}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="split">
        <div className="split__aside">
          <h3 className="subhead">Certificates</h3>
        </div>
        <div className="split__main">
          <table className="table table--quiet">
            <caption className="visually-hidden">Certificates</caption>
            <tbody>
              {certs.map((c) => (
                <tr key={c.name}>
                  <th scope="row">
                    {c.name}
                    <span className="table__sub">{c.issuer}</span>
                  </th>
                  <td className="num">{monthYear(c.date)}</td>
                  <td>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noreferrer">
                        Verify<span className="visually-hidden"> {c.name}</span>
                      </a>
                    ) : (
                      <a href={encodeURI(c.image)} target="_blank" rel="noreferrer">
                        View<span className="visually-hidden"> {c.name}</span>
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
