import React from 'react';
import { CONTACT_DATA } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="wrap row">
      <h2>Contact</h2>
      <dl className="contact">
        {CONTACT_DATA.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd>
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {c.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
