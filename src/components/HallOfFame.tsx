import React from 'react';
import { HOF_ITEMS } from '../data/portfolioData';

export default function HallOfFame() {
  return (
    <section id="hof" className="hof">
      <div className="wrap">
        <h2>Hall of Fame</h2>
        <p className="hof-intro">Companies that have acknowledged my vulnerability reports.</p>
        <ul className="hof-list">
          {HOF_ITEMS.map((c) => (
            <li key={c.name}>
              {c.logo ? (
                <img src={c.logo} alt="" width={36} height={36} loading="lazy" decoding="async" />
              ) : (
                <span className="hof-initial" aria-hidden="true">
                  {c.name.slice(0, 1)}
                </span>
              )}
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
