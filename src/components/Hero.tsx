import React from 'react';
import { CV_PATH, LINKEDIN_URL } from '../data/portfolioData';
import Terminal from './Terminal';

export default function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div className="hero-text">
        <h1>
          <span>Eyad</span> <span>Ayoub</span>
        </h1>
        <p className="hero-role">Penetration tester and security researcher</p>
        <p className="hero-line">
          I break web, mobile, API and network targets, then help teams fix what I find.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href={CV_PATH} download>
            Download CV
          </a>
          <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <Terminal />
    </section>
  );
}
