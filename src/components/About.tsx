import React from 'react';
import { ABOUT_TEXT } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="wrap row">
      <h2>About</h2>
      <div className="about-body">
        {ABOUT_TEXT.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}
