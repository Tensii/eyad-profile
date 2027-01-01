import React from 'react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certs" className="wrap row">
      <h2>Certifications</h2>
      <ul className="certs">
        {CERTIFICATIONS_DATA.map((cert) => (
          <li key={cert.name}>
            <a href={cert.href} target="_blank" rel="noopener noreferrer">
              <span className="cert-name">{cert.name}</span>
              <span className="cert-sub">{cert.sub}</span>
              <span className="cert-verify">Verify</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
