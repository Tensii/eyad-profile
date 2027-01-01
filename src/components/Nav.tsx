import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Nav() {
  const [active, setActive] = useState('');
  const listRef = useRef<HTMLUListElement>(null);

  // The active section is the last one whose top has passed the upper third of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = '';
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && (atBottom || el.getBoundingClientRect().top <= line)) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // On phones the links scroll sideways, so keep the active one in view.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const link = list.querySelector<HTMLElement>('[aria-current]');
    list.scrollTo({ left: link ? link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2 : 0 });
  }, [active]);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="mark" aria-label="Eyad Ayoub, back to top">
          EA
        </a>
        <nav aria-label="Sections">
          <ul ref={listRef}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
