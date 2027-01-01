import React, { useEffect, useRef, useState } from 'react';
import {
  CERTIFICATIONS_DATA,
  CONTACT_DATA,
  CV_PATH,
  EXPERIENCE_DATA,
  HOF_ITEMS,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

type Entry = { id: number; command: string; output: React.ReactNode };

const SHORTCUTS = ['experience', 'projects', 'hof', 'certs', 'skills', 'contact'];

const external = { target: '_blank', rel: 'noopener noreferrer' };

const COMMANDS: Record<string, { about: string; run: () => React.ReactNode }> = {
  whoami: {
    about: 'who I am',
    run: () => (
      <>
        <p>tensi4: penetration tester, bug bounty hunter, Android security specialist</p>
        <p>
          now: {EXPERIENCE_DATA[0].role}, {EXPERIENCE_DATA[0].company}
        </p>
      </>
    ),
  },
  experience: {
    about: 'where I have worked',
    run: () =>
      EXPERIENCE_DATA.map((job) => (
        <p key={job.company}>
          <span className="t-dim">{job.date}</span> {job.company}, {job.role}
        </p>
      )),
  },
  projects: {
    about: 'tools I build',
    run: () =>
      PROJECTS_DATA.map((p) => (
        <p key={p.name}>
          <a href={p.github} {...external}>
            {p.name}
          </a>{' '}
          <span className="t-dim">[{p.tags[0]}]</span>
        </p>
      )),
  },
  hof: {
    about: 'hall of fame',
    run: () => <p>{HOF_ITEMS.map((h) => h.name).join(', ')}</p>,
  },
  certs: {
    about: 'certifications, with proof',
    run: () =>
      CERTIFICATIONS_DATA.map((c) => (
        <p key={c.name}>
          <a href={c.href} {...external}>
            {c.name}
          </a>{' '}
          {c.sub}
        </p>
      )),
  },
  skills: {
    about: 'what I work with',
    run: () =>
      SKILLS_DATA.map((s) => (
        <p key={s.group}>
          <span className="t-dim">{s.group}:</span> {s.items.join(', ')}
        </p>
      )),
  },
  contact: {
    about: 'how to reach me',
    run: () =>
      CONTACT_DATA.map((c) => (
        <p key={c.label}>
          <span className="t-dim">{c.label}:</span> <a href={c.href}>{c.value}</a>
        </p>
      )),
  },
  cv: {
    about: 'get my CV',
    run: () => (
      <p>
        <a href={CV_PATH} download>
          Eyad-Ayoub-Resume.pdf
        </a>
      </p>
    ),
  },
};

function run(input: string): React.ReactNode {
  const name = input.toLowerCase();
  if (name === 'help') {
    return (
      <>
        {Object.entries(COMMANDS).map(([key, c]) => (
          <p key={key}>
            <span className="t-cmd">{key}</span> {c.about}
          </p>
        ))}
        <p>
          <span className="t-cmd">clear</span> empty the screen
        </p>
      </>
    );
  }
  if (name.split(/\s+/)[0] === 'sudo') return <p>Nice try. This one is out of scope.</p>;
  if (Object.prototype.hasOwnProperty.call(COMMANDS, name)) return COMMANDS[name].run();
  return <p>{input}: command not found. Type help to see what works.</p>;
}

export default function Terminal() {
  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: 0, command: 'whoami', output: COMMANDS.whoami.run() },
  ]);
  const [value, setValue] = useState('');
  // Newest first. Kept apart from the entries so that `clear` does not lose it.
  const [history, setHistory] = useState<string[]>(['whoami']);
  const [cursor, setCursor] = useState(-1);
  const nextId = useRef(1);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    // Show the newest command from its first line, even when its output is long.
    const last = el.lastElementChild as HTMLElement | null;
    el.scrollTop = last ? last.offsetTop - 16 : 0;
  }, [entries]);

  const submit = (raw: string) => {
    const command = raw.trim().slice(0, 80);
    setValue('');
    setCursor(-1);
    if (!command) return;
    setHistory((prev) => [command, ...prev].slice(0, 50));
    if (command.toLowerCase() === 'clear') {
      setEntries([]);
      return;
    }
    const id = nextId.current++;
    setEntries((prev) => [...prev.slice(-29), { id, command, output: run(command) }]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const next = e.key === 'ArrowUp' ? Math.min(cursor + 1, history.length - 1) : Math.max(cursor - 1, -1);
    setCursor(next);
    setValue(next === -1 ? '' : history[next]);
  };

  return (
    <div className="terminal" role="group" aria-label="Interactive terminal">
      <div className="t-screen" ref={screen} role="log" tabIndex={0} aria-label="Terminal output">
        {entries.map((entry) => (
          <div key={entry.id} className={entry.id === 0 ? 't-entry t-intro' : 't-entry'}>
            <p className="t-prompt">
              <span>tensi4:~$</span> <kbd>{entry.command}</kbd>
            </p>
            {entry.output}
          </div>
        ))}
      </div>
      <form
        className="t-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
      >
        <label htmlFor="t-input">tensi4:~$</label>
        <input
          id="t-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="type help"
          aria-label="Type a command"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          maxLength={80}
        />
      </form>
      <div className="t-shortcuts" aria-label="Run a command" role="group">
        {SHORTCUTS.map((s) => (
          <button key={s} type="button" onClick={() => submit(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
