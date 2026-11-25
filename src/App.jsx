import { ArrowLeft, Printer } from 'lucide-react';
import Contact from './components/Contact.jsx';
import { About, Education, Experience, Languages, Skills } from './components/CvSections.jsx';
import Hero from './components/Hero.jsx';
import Nav from './components/Nav.jsx';
import Projects from './components/Projects.jsx';
import ThemePicker from './components/ThemePicker.jsx';
import { content } from './content.js';
import { useThemeSettings } from './hooks/useThemeSettings.js';
import { printCv } from './utils/printCv.js';

// ?print in the URL shows the page as the A4 PDF will look, without opening the print dialog.
const isPrintPreview = new URLSearchParams(window.location.search).has('print');

function PrintBanner() {
  return (
    <div className="print-banner">
      <p>Print preview: this is how the PDF version of the CV looks (A4).</p>
      <div>
        <a className="btn btn--ghost btn--sm" href={window.location.pathname}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to website
        </a>
        <button type="button" className="btn btn--primary btn--sm" onClick={printCv}>
          <Printer size={16} aria-hidden="true" />
          Print / Save as PDF
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const { mode, toggleMode, accent, setAccent } = useThemeSettings({ forceLight: isPrintPreview });
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {isPrintPreview && <PrintBanner />}
      <div className="page">
        <Nav mode={mode} onToggleMode={toggleMode} />
        <main id="main" className="container" tabIndex={-1}>
          <Hero />
          <div className="layout">
            <div className="layout__main">
              <About />
              <Experience />
            </div>
            <aside className="layout__side" aria-label="Skills, education and languages">
              <Skills />
              <Education />
              <Languages />
            </aside>
          </div>
          <Projects />
          <Contact />
        </main>
        <footer className="footer">
          <div className="container footer__inner">
            <p>
              © {year} {content.person.name}
            </p>
            <p className="footer__demo">
              Demo template: the person, companies and projects are fictional. Design &amp;
              development: Danilo Lukić.
            </p>
          </div>
        </footer>
      </div>
      {content.theme.showThemePicker && !isPrintPreview && (
        <ThemePicker accent={accent} onChange={setAccent} />
      )}
    </>
  );
}
