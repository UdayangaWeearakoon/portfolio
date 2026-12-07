// App.jsx: page shell, the navbar (with phone menu and theme toggle), the hero and the footer.
// Used by: main.jsx. Uses: sections.jsx, skills.jsx and activity.jsx for the page body, motion.jsx and icons.jsx for the hero.

import { useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Work, Awards, Contact } from './sections';
import { Projects } from './projects';
import { Skills } from './skills';
import { Activity } from './activity';
import { OrbitRing } from './motion';
import { GithubIcon, LinkedinIcon } from './icons';
import { personalDetails } from './data';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const iconLinkClass = 'inline-flex items-center gap-1.5 text-soft hover:text-signal transition-colors';

// ---- Navbar ----

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  const toggleTheme = () => {
    // The saved choice is read in index.html before first paint, so there is no flash on reload
    document.documentElement.classList.toggle('dark', !isDark);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
    setIsDark(!isDark);
  };

  return (
    <button onClick={toggleTheme} className="p-2 rounded-md text-soft hover:text-ink" aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-paper border-b border-rule">
      <nav className="max-w-page mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-semibold text-ink">{personalDetails.name}</a>
        <div className="flex items-center gap-1 md:gap-6">
          <ul className="hidden md:flex gap-6 text-sm">
            {NAV_LINKS.map((link) => <li key={link.href}><a href={link.href} className="text-soft hover:text-ink">{link.label}</a></li>)}
          </ul>
          <ThemeToggle />
          <button className="md:hidden p-2 text-ink" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {/* Phone menu: closes after a link is tapped so the page is visible again */}
      {menuOpen && (
        <ul className="md:hidden border-t border-rule px-6 py-3 bg-paper">
          {NAV_LINKS.map((link) => (
            <li key={link.href}><a href={link.href} onClick={() => setMenuOpen(false)} className="block py-3 text-ink">{link.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
};

// ---- Hero ----

const buttonClass = 'inline-block px-5 py-3 rounded-md border font-medium transition-colors';

const Hero = () => (
  // On desktop the hero is exactly one screen tall, so the links and the photo's floor are visible without scrolling
  <section id="top" className="max-w-page mx-auto px-6 pt-28 lg:pt-16 grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-end lg:min-h-[100svh]">
    <div className="lg:self-center lg:py-8">
      <p className="inline-flex items-center gap-2 text-sm text-soft border border-rule rounded-full px-3 py-1.5 mb-6">
        <span className="w-2 h-2 rounded-full bg-pass" aria-hidden="true" />
        {personalDetails.status}
      </p>
      <p className="text-lg text-ink font-medium mb-3">{personalDetails.name}, {personalDetails.title}</p>
      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.08] tracking-tight max-w-[16ch]">
        I build AI systems and measure whether they work.
      </h1>
      <p className="mt-5 text-lg text-soft leading-relaxed max-w-read">
        Software Engineer at FineBase Labs, previously AI Engineering Intern at Sri Lanka Telecom.
        Final-year Data Science student at SLIIT, researching how AI agents learn skills and keep them up to date.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a className={`${buttonClass} bg-signal border-signal text-paper hover:opacity-90`} href="#projects">See my work</a>
        <a className={`${buttonClass} border-rule text-ink hover:border-signal`} href="/resume.pdf" target="_blank" rel="noreferrer">Download CV</a>
      </div>
      <p className="mt-5 flex gap-6 text-sm">
        <a className={iconLinkClass} href={personalDetails.github} target="_blank" rel="noreferrer"><GithubIcon size={18} aria-hidden="true" />GitHub</a>
        <a className={iconLinkClass} href={personalDetails.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={18} aria-hidden="true" />LinkedIn</a>
      </p>
    </div>
    {/* Cut-out portrait stands on the line that closes the hero; the logo ring turns slowly behind the head */}
    <OrbitRing>
      <img src="/profile-cutout.webp" alt="Udayanga Weerakoon" width="1014" height="1870" className="w-full h-auto block" />
    </OrbitRing>
  </section>
);

// ---- Page ----

const Footer = () => (
  <footer className="border-t border-rule">
    <div className="max-w-page mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-soft">
      <p>Designed and built by {personalDetails.name}, {new Date().getFullYear()}.</p>
      <p className="flex gap-4">
        <a className="hover:text-signal" href={personalDetails.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
        <a className="hover:text-signal" href={personalDetails.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
      </p>
    </div>
  </footer>
);

export default function App() {
  // Sideways overflow is clipped: the turning logo ring briefly pokes past the edge at its corners
  return (
    <div className="min-h-screen bg-paper text-ink overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Projects />
        <Skills />
        <Activity />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
