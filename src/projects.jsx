// projects.jsx: the Projects section; shows the first few projects and a button to see the rest.
// Used by: App.jsx. Uses: sections.jsx for the layout, figures.jsx for charts and step strips, data.jsx for content.

import { useEffect, useState } from 'react';
import { Section, Stack, linkClass } from './sections';
import { ResultBars, Steps } from './figures';
import { projects } from './data';

// The strongest projects come first in data.jsx, so these are the ones shown before "See more"
const VISIBLE_AT_FIRST = 3;

const buttonClass = 'inline-block px-5 py-3 rounded-md border border-rule text-ink font-medium text-sm hover:border-signal transition-colors';

// ---- One project ----

const Project = ({ project }) => (
  <article id={project.id} className="grid lg:grid-cols-[1fr_22rem] gap-6 lg:gap-12 py-10 first:pt-0 border-b border-rule">
    <div>
      <h3 className="font-semibold text-ink text-lg">{project.title}</h3>
      <p className="text-soft leading-relaxed mt-2 max-w-read">{project.description}</p>
      <Stack items={project.tags} />
      <p className="mt-3 flex gap-5 text-sm">
        <a className={linkClass} href={project.github} target="_blank" rel="noreferrer">Read the code</a>
        {project.demo && <a className={linkClass} href={project.demo} target="_blank" rel="noreferrer">Try the demo</a>}
      </p>
      <Steps steps={project.steps} />
    </div>
    {project.result && <div className="lg:pt-1"><ResultBars result={project.result} /></div>}
  </article>
);

// ---- Opening the list from a link ----

/** A skill link can point at a hidden project, so open the full list first, then scroll to it. */
const useShowAllForLink = (setShowAll) => {
  useEffect(() => {
    const openIfHidden = () => {
      const index = projects.findIndex((project) => `#${project.id}` === window.location.hash);
      if (index < VISIBLE_AT_FIRST) return;
      setShowAll(true);
      // Wait one tick so the project exists on the page before scrolling to it
      setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 0);
    };
    openIfHidden();
    window.addEventListener('hashchange', openIfHidden);
    return () => window.removeEventListener('hashchange', openIfHidden);
  }, [setShowAll]);
};

// ---- Section ----

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  useShowAllForLink(setShowAll);
  const shown = showAll ? projects : projects.slice(0, VISIBLE_AT_FIRST);

  const toggle = () => {
    // When closing, jump back to the top of the section so the reader is not left far below it
    if (showAll) document.getElementById('projects').scrollIntoView();
    setShowAll(!showAll);
  };

  return (
    <Section id="projects" title="Projects">
      {shown.map((project) => <Project key={project.id} project={project} />)}
      <div className="pt-8">
        <button className={buttonClass} onClick={toggle} aria-expanded={showAll}>
          {showAll ? 'Show fewer projects' : `See ${projects.length - VISIBLE_AT_FIRST} more projects`}
        </button>
      </div>
    </Section>
  );
};
