import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { content } from '../content.js';
import { initials } from '../utils/dates.js';
import { printCv } from '../utils/printCv.js';

// Paths like '/photo.jpg' point to public/ and must include the base path on GitHub Pages.
const assetUrl = (path) => (path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path);

export default function Hero() {
  const { person, stats } = content;

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__text">
        {person.availability && (
          <p className="hero__badge">
            <span className="hero__dot" aria-hidden="true" />
            {person.availability}
          </p>
        )}
        <h1 className="hero__name" id="hero-name">
          {person.name}
        </h1>
        <p className="hero__role">{person.role}</p>
        <p className="hero__intro">{person.intro}</p>

        {/* One-line contact details, shown only in print / PDF. */}
        <ul className="hero__contact-print">
          <li>{person.email}</li>
          {person.phone && <li>{person.phone}</li>}
          <li>{person.location}</li>
          {person.links.map((link) => (
            <li key={link.url}>
              {link.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
            </li>
          ))}
        </ul>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#contact">
            <Mail size={18} aria-hidden="true" />
            Get in touch
          </a>
          <button type="button" className="btn btn--ghost" onClick={printCv}>
            <Download size={18} aria-hidden="true" />
            Download CV
          </button>
        </div>

        <ul className="hero__links">
          <li>
            <MapPin size={16} aria-hidden="true" />
            {person.location}
          </li>
          {person.phone && (
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${person.phone.replaceAll(' ', '')}`}>{person.phone}</a>
            </li>
          )}
          {person.links.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noreferrer">
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__visual">
        <div className="hero__avatar">
          {person.photo ? (
            <img src={assetUrl(person.photo)} alt={person.name} width="280" height="280" />
          ) : (
            <span aria-hidden="true">{initials(person.name)}</span>
          )}
        </div>
        <ul className="stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
