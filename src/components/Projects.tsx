import React from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="wrap row">
      <h2>Projects</h2>
      <div className="projects">
        {PROJECTS_DATA.map((proj) => (
          <article key={proj.name} className="project">
            <h3>{proj.name}</h3>
            <p>{proj.desc}</p>
            <ul className="tags" aria-label="Built with and for">
              {proj.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a
              className="btn"
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${proj.name} source on GitHub`}
            >
              View source
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
