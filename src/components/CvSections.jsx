// Classic CV sections, all rendered from content.js.
import {
  Award,
  Briefcase,
  GraduationCap,
  Languages as LanguagesIcon,
  User,
  Wrench,
} from 'lucide-react';
import { content } from '../content.js';
import { formatPeriod } from '../utils/dates.js';
import Section from './Section.jsx';

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function About() {
  return (
    <Section id="about" title="About" icon={User}>
      <div className="about">
        {content.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience" icon={Briefcase}>
      <ol className="timeline">
        {content.experience.map((job) => {
          const period = formatPeriod(job.start, job.end);
          return (
            <li className="job" key={`${job.company}-${job.start}`}>
              <div className="job__head">
                <div>
                  <h3 className="job__role">{job.role}</h3>
                  <p className="job__company">
                    {job.company} · {job.location}
                  </p>
                </div>
                <p className="job__period">
                  {period.range}
                  <span>{period.duration}</span>
                </p>
              </div>
              <ul className="job__highlights">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Tags items={job.tech} />
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" icon={Wrench}>
      <div className="skills">
        {content.skills.map((group) => (
          <div className="skills__group" key={group.group}>
            <h3>{group.group}</h3>
            <Tags items={group.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" icon={GraduationCap}>
      <ul className="entries">
        {content.education.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>
              {item.place} · {item.period}
            </p>
          </li>
        ))}
      </ul>
      {content.certificates.length > 0 && (
        <>
          <h3 className="subheading">
            <Award size={16} aria-hidden="true" />
            Certificates
          </h3>
          <ul className="entries">
            {content.certificates.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  {item.issuer} · {item.year}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}

export function Languages() {
  return (
    <Section id="languages" title="Languages" icon={LanguagesIcon}>
      <ul className="languages">
        {content.languages.map((language) => (
          <li key={language.name}>
            <span className="languages__name">{language.name}</span>
            <span className="languages__level">{language.level}</span>
            <span className="dots" role="img" aria-label={`${language.score} out of 5`}>
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index} className={index < language.score ? 'is-on' : ''} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
