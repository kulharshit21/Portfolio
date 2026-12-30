import { useRef, useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
const sections = [
  'Projects',
  'Publications',
  'Experience',
  'Skills',
  'Contact',
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <nav
        className="wrap"
        aria-label="Main"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          Portfolio<span>.</span>
        </a>
        <a
          className="resume"
          href="https://drive.google.com/file/d/1dHgENZ9X0BoRzsD-Hh2F0fXvpKyNZsy8/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View résumé in Google Drive (opens in new tab)"
        >
          <FileText size={17} aria-hidden />
          Résumé
        </a>
        <button
          className="toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          ref={toggle}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="links" data-open={open}>
          {sections.map((s) => (
            <a
              key={s}
              href={'#' + s.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
