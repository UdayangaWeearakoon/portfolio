// skills.jsx: the Skills section, where clicking a skill shows the projects and jobs that use it.
// Used by: App.jsx. Uses: sections.jsx for the shared Section layout, data.jsx for content, icons.jsx for logos.

import { useState } from 'react';
import { Section, linkClass } from './sections';
import { skills, projects, experience, research } from './data';
import { TechIcon } from './icons';

// ---- Where each skill is used ----

/** Map every skill name to the places that prove it, built once from the "uses" lists in data.jsx. */
const buildUsage = () => {
  const usage = {};
  const add = (names, label, href) => names.forEach((name) => {
    usage[name] = [...(usage[name] || []), { label, href }];
  });
  projects.forEach((project) => add(project.uses, project.title, `#${project.id}`));
  experience.forEach((job) => add(job.uses, `${job.role}, ${job.company}`, '#work'));
  add(research.uses, research.title, '#work');
  return usage;
};

const USAGE = buildUsage();

// ---- Pieces ----

const chipClass = 'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors';

const SkillChip = ({ name, isSelected, onSelect }) => {
  const content = <><TechIcon name={name} size={15} />{name}</>;
  // Skills with no linked project stay plain, so every clickable chip has proof behind it
  if (!USAGE[name]) return <span className={`${chipClass} border-transparent text-soft`}>{content}</span>;
  const stateClass = isSelected ? 'border-signal bg-signal text-paper' : 'border-rule text-ink hover:border-signal hover:text-signal';
  return (
    <button onClick={() => onSelect(isSelected ? null : name)} aria-pressed={isSelected} className={`${chipClass} ${stateClass}`}>
      {content}
    </button>
  );
};

const UsagePanel = ({ name }) => (
  <div className="mt-4 border-l-2 border-signal pl-4" aria-live="polite">
    <p className="text-sm text-soft mb-2">{name} is used in:</p>
    <ul className="space-y-1 text-sm">
      {USAGE[name].map((place) => <li key={place.label}><a className={linkClass} href={place.href}>{place.label}</a></li>)}
    </ul>
  </div>
);

// ---- Section ----

export const Skills = () => {
  const [selected, setSelected] = useState(null);

  return (
    <Section id="skills" title="Skills">
      <p className="text-soft mb-8 max-w-read">Pick a skill with a border to see where I used it.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="font-medium text-ink mb-2">{group.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((name) => (
                <li key={name}><SkillChip name={name} isSelected={selected === name} onSelect={setSelected} /></li>
              ))}
            </ul>
            {group.items.includes(selected) && <UsagePanel name={selected} />}
          </div>
        ))}
      </div>
    </Section>
  );
};
