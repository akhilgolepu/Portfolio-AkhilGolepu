import Hero from '@/components/Hero';
import Work from '@/components/Work';
import { About, Credentials } from '@/components/Background';
import Contact from '@/components/Contact';
import Detector from '@/components/Detector';
import ScrollMeter from '@/components/ScrollMeter';
import { PROFILE } from '@/data/content';

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <ScrollMeter />
        <a className="nav__name" href="#top">{PROFILE.name}</a>
        <ul className="nav__links">
          {NAV.map((n) => (
            <li key={n.href}><a href={n.href}>{n.label}</a></li>
          ))}
          <li><a href={PROFILE.resume} download>Résumé</a></li>
        </ul>
      </nav>

      <main id="main" className="page">
        <Hero />
        <Work />
        <About />
        <Credentials />
        <Contact />
      </main>

      <footer className="footer page">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>
          Built with React and a small WebGL shader. The colours come from viridis, the default colour map in
          matplotlib.
        </p>
      </footer>
      <Detector />
    </>
  );
}
