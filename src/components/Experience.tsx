import React from 'react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="wrap row">
      <h2>Experience</h2>
      <ol className="jobs">
        {EXPERIENCE_DATA.map((job) => (
          <li key={`${job.company}-${job.role}`} className="job">
            <div className="job-head">
              <h3>{job.company}</h3>
              <p className="job-date">{job.date}</p>
            </div>
            <p className="job-role">{job.role}</p>
            <p>{job.summary}</p>
            <ul className="points">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
