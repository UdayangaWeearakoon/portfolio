// activity.jsx: the GitHub activity section, showing the contribution graph for the past year.
// Used by: App.jsx. Uses: sections.jsx for the Section layout, data.jsx for the GitHub link.

import { useEffect, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { Section, linkClass } from './sections';
import { personalDetails } from './data';

const USERNAME = personalDetails.github.split('/').pop();

// Five shades from "no commits" to "many", taken from the page's own paper and signal colours
const CALENDAR_THEME = {
  light: ['#DDE3EA', '#B7C6F5', '#8AA2F1', '#5B7EEE', '#2F5BEA'],
  dark: ['#1B2740', '#2A3F78', '#3E5AB0', '#5A7AE0', '#7C9BFF'],
};

/** Follows the page's light or dark mode, which the theme toggle sets as a class on <html>. */
const usePageTheme = () => {
  const readTheme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return theme;
};

export const Activity = () => {
  const theme = usePageTheme();

  return (
    <Section id="github" title="GitHub activity">
      <p className="text-soft mb-6 max-w-read">
        Commits over the past year. <a className={linkClass} href={personalDetails.github} target="_blank" rel="noreferrer">See my repositories</a>
      </p>
      {/* Wide graph scrolls inside its own box on phones instead of pushing the page sideways */}
      <div className="overflow-x-auto pb-2 text-soft">
        <GitHubCalendar username={USERNAME} colorScheme={theme} theme={CALENDAR_THEME} fontSize={13} blockSize={11} blockMargin={3} />
      </div>
    </Section>
  );
};
