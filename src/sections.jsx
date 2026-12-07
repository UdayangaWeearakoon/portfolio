// sections.jsx: the page sections below the hero (work, awards, contact) and the shared Section layout.
// Used by: App.jsx, skills.jsx, projects.jsx and activity.jsx. Uses: figures.jsx for charts and step strips, motion.jsx for the fade-in,
// icons.jsx for button icons, data.jsx for content.

import { Mail, Download } from 'lucide-react';
import { ResultBars, Steps } from './figures';
import { Reveal } from './motion';
import { WhatsappIcon } from './icons';
import { personalDetails, education, experience, research, certifications } from './data';

export const linkClass = 'text-signal underline underline-offset-4 decoration-1 hover:decoration-2';

// ---- Layout helpers ----

/** A report section: heading in the left rail, content on the right. */
export const Section = ({ id, title, children }) => (
  <section id={id} className="border-t border-rule">
    <div className="max-w-page mx-auto px-6 py-16 md:py-20 grid md:grid-cols-[11rem_1fr] gap-6 md:gap-10">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <Reveal>{children}</Reveal>
    </div>
  </section>
);

const Points = ({ points }) => (
  <ul className="list-disc pl-5 space-y-1.5 text-soft leading-relaxed max-w-read">
    {points.map((point) => <li key={point}>{point}</li>)}
  </ul>
);

export const Stack = ({ items }) => <p className="text-sm text-soft mt-3">Built with {items.join(', ')}</p>;

// ---- Work ----

const Job = ({ job }) => (
  <article className="grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-6">
    <p className="text-sm text-soft pt-0.5">{job.period}</p>
    <div>
      <h3 className="font-semibold text-ink text-lg">{job.role}, {job.company}</h3>
      <div className="mt-3"><Points points={job.points} /></div>
      <Stack items={job.stack} />
    </div>
  </article>
);

const Research = () => (
  <article className="grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-6">
    <p className="text-sm text-soft pt-0.5">2026 to now</p>
    <div>
      <h3 className="font-semibold text-ink text-lg">{research.title}</h3>
      <p className="text-soft mt-1">Final-year research. <a className={linkClass} href={research.demo} target="_blank" rel="noreferrer">See the live demo</a></p>
      <div className="mt-3"><Points points={research.points} /></div>
      <div className="mt-6 grid md:grid-cols-2 gap-8">
        {research.results.map((result) => <ResultBars key={result.caption} result={result} />)}
      </div>
      <Stack items={research.stack} />
    </div>
  </article>
);

export const Work = () => (
  <Section id="work" title="Work and research">
    <div className="space-y-14">
      {experience.map((job) => <Job key={job.company} job={job} />)}
      <Research />
    </div>
  </Section>
);

// ---- Awards ----

const AwardList = ({ heading, type }) => (
  <div>
    <h3 className="font-medium text-ink mb-3">{heading}</h3>
    <ul className="space-y-3">
      {certifications.filter((item) => item.type === type).map((item) => (
        <li key={item.title}>
          <span className="text-ink">{item.title}</span>
          <span className="block text-sm text-soft">{item.issuer}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Education = () => (
  <div>
    <h3 className="font-medium text-ink mb-3">Education</h3>
    <p className="text-ink">{education.degree}</p>
    <p className="text-sm text-soft">{education.specialisation}</p>
    <p className="text-sm text-soft mt-2">{education.school}, {education.years}</p>
    <p className="text-sm text-soft">{education.grade}</p>
  </div>
);

export const Awards = () => (
  <Section id="awards" title="Education and awards">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      <Education />
      <AwardList heading="Competitions and honours" type="Achievement" />
      <AwardList heading="Certificates" type="Certification" />
    </div>
  </Section>
);

// ---- Contact ----

const buttonClass = 'inline-flex items-center gap-2 px-5 py-3 rounded-md border font-medium text-sm transition-colors';

export const Contact = () => (
  <Section id="contact" title="Contact">
    <p className="text-2xl md:text-3xl font-semibold text-ink leading-snug max-w-read">
      I'm looking for an Associate AI Engineer role, full-time in Colombo or Kandy.
    </p>
    <div className="mt-8 flex flex-wrap gap-3">
      <a className={`${buttonClass} bg-signal border-signal text-paper hover:opacity-90`} href={`mailto:${personalDetails.email}`}><Mail size={16} aria-hidden="true" />Email me</a>
      <a className={`${buttonClass} border-rule text-ink hover:border-signal`} href={`https://wa.me/${personalDetails.phone}`} target="_blank" rel="noreferrer"><WhatsappIcon size={16} aria-hidden="true" />Message on WhatsApp</a>
      <a className={`${buttonClass} border-rule text-ink hover:border-signal`} href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16} aria-hidden="true" />Download my CV</a>
    </div>
  </Section>
);
