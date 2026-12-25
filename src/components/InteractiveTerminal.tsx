import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 'boot-1',
    type: 'output',
    text: 'Type "help" to explore projects, skills, or contact details.',
  },
];

export function InteractiveTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    const base = Date.now();
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({ ...l, id: `${base}-${idx}-${Math.random()}` })),
    ]);
    window.setTimeout(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    }, 20);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (lower === 'clear') {
      setLines(INITIAL_LINES);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [
      { type: 'input', text: `libinesh@cybersec:~$ ${cmd}` },
    ];

    if (lower === 'hi' || lower === 'hello' || lower === 'hey') {
      out.push({
        type: 'accent',
        text: `Hey! Welcome to ${profile.name}'s portfolio. Type "help" to see commands.`,
      });
    } else if (lower === 'help') {
      out.push(
        { type: 'accent', text: 'Commands:' },
        { type: 'output', text: '  whoami       — Profile & education' },
        { type: 'output', text: '  projects     — Featured projects' },
        { type: 'output', text: '  open <slug>  — Open project case study' },
        { type: 'output', text: '  skills       — Technical stack' },
        { type: 'output', text: '  resume       — View & download resume' },
        { type: 'output', text: '  contact      — Email & social links' },
        { type: 'output', text: '  ls / pwd     — Directory info' },
        { type: 'output', text: '  clear        — Clear terminal' }
      );
    } else if (lower === 'ls') {
      out.push({
        type: 'output',
        text: 'about/   skills/   projects/   experience/   resume.pdf   contact',
      });
    } else if (lower === 'pwd') {
      out.push({ type: 'output', text: '/home/libinesh/portfolio' });
    } else if (lower === 'date') {
      out.push({ type: 'output', text: new Date().toLocaleString() });
    } else if (lower.startsWith('echo ')) {
      out.push({ type: 'output', text: cmd.slice(5) });
    } else if (lower === 'whoami') {
      out.push(
        { type: 'accent', text: `${profile.fullName} — ${profile.role}` },
        { type: 'output', text: `${profile.about.education.degree} • ${profile.about.education.institution}` },
        { type: 'output', text: `Goal: ${profile.about.ambition}` }
      );
    } else if (lower === 'projects') {
      for (const p of projects) {
        out.push({
          type: 'output',
          text: `  ${p.slug.padEnd(14, ' ')} — ${p.subtitle}`,
        });
      }
      out.push({ type: 'accent', text: 'Run "open <slug>" (e.g. open voltdefence) to view details.' });
    } else if (lower.startsWith('open ')) {
      const target = lower.replace('open ', '').trim();
      const match = projects.find((p) => p.slug === target || p.title.toLowerCase() === target);
      if (match) {
        out.push({ type: 'accent', text: `Opening /projects/${match.slug}...` });
        appendLines(out);
        window.setTimeout(() => navigate(`/projects/${match.slug}`), 250);
        return;
      }
      out.push({
        type: 'error',
        text: `Not found: "${target}". Available: ${projects.map((p) => p.slug).join(', ')}`,
      });
    } else if (lower === 'skills') {
      for (const cat of skillCategories) {
        out.push({
          type: 'output',
          text: `  ${cat.title.padEnd(18, ' ')} ${cat.items.map((i) => i.name).join(', ')}`,
        });
      }
    } else if (lower === 'resume') {
      out.push({ type: 'accent', text: 'Opening /resume...' });
      appendLines(out);
      window.setTimeout(() => navigate('/resume'), 250);
      return;
    } else if (lower === 'contact') {
      out.push(
        { type: 'output', text: `Email:    ${profile.contact.email}` },
        { type: 'output', text: `GitHub:   ${profile.contact.github}` },
        { type: 'output', text: `LinkedIn: ${profile.contact.linkedin}` }
      );
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      out.push({
        type: 'error',
        text: `Unknown command: "${cmd}". Type "help" for available commands.`,
      });
    }

    appendLines(out);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      const cmds = ['help', 'whoami', 'projects', 'skills', 'resume', 'contact', 'ls', 'pwd', 'clear'];
      const match = cmds.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" aria-label="Interactive Terminal" className="relative z-10 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          onClick={() => inputRef.current?.focus()}
          className="navy-card overflow-hidden rounded-xl border border-sky-400/25 shadow-[0_16px_48px_rgba(2,6,23,0.75)]"
        >
          {/* Minimal Terminal Header */}
          <div className="flex items-center gap-2 border-b border-sky-400/15 bg-[#081020] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
            <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-sky-400" />
              libinesh@cybersec: ~/portfolio
            </span>
          </div>

          {/* Terminal Output Buffer */}
          <div
            ref={bodyRef}
            className="h-56 overflow-y-auto bg-[#050a14]/95 p-4 font-mono text-xs leading-relaxed sm:text-[13px]"
          >
            {lines.map((line) => (
              <div
                key={line.id}
                className={
                  line.type === 'input'
                    ? 'mt-1.5 text-sky-300'
                    : line.type === 'accent'
                    ? 'text-cyan-300'
                    : line.type === 'error'
                    ? 'text-rose-400'
                    : 'text-slate-300 whitespace-pre-wrap'
                }
              >
                {line.text}
              </div>
            ))}

            <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
              <span className="shrink-0 text-emerald-400">libinesh@cybersec:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Terminal command input"
                placeholder="type 'help'..."
                spellCheck={false}
                autoComplete="off"
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
