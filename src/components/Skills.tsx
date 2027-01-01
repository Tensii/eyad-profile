import React from 'react';
import { SKILLS_DATA } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="wrap row">
      <h2>Skills</h2>
      <div className="skills">
        {SKILLS_DATA.map((s) => (
          <div key={s.group}>
            <h3>{s.group}</h3>
            <ul className="tags">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
