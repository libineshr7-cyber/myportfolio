import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Send, SquareTerminal, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  action?: { label: string; target: string };
}

const QUICK_PROMPTS = [
  'Top projects',
  'Cybersecurity skills',
  'Education & goal',
  'Freelance services',
  'Contact & resume',
];

function generateReply(query: string): { text: string; action?: { label: string; target: string } } {
  const q = query.toLowerCase();

  if (q.includes('voltdefence') || q.includes('session')) {
    const p = projects.find((x) => x.slug === 'voltdefence');
    return {
      text: `${p?.title}: ${p?.summary}`,
      action: { label: 'Open VoltDefence Case Study', target: '/projects/voltdefence' },
    };
  }
  if (q.includes('mailtrace') || q.includes('email') && q.includes('forensic')) {
    const p = projects.find((x) => x.slug === 'mailtrace-ai');
    return {
      text: `${p?.title}: ${p?.summary}`,
      action: { label: 'Open Mailtrace AI Case Study', target: '/projects/mailtrace-ai' },
    };
  }
  if (q.includes('xploitx') || q.includes('ctf')) {
    const p = projects.find((x) => x.slug === 'xploitx');
    return {
      text: `${p?.title}: ${p?.summary}`,
      action: { label: 'Open XploitX Case Study', target: '/projects/xploitx' },
    };
  }
  if (q.includes('soc') || q.includes('soar') || q.includes('nxtgen')) {
    const p = projects.find((x) => x.slug === 'nxtgen-soc');
    return {
      text: `${p?.title}: ${p?.summary}`,
      action: { label: 'Open NxtGen SOC Case Study', target: '/projects/nxtgen-soc' },
    };
  }
  if (q.includes('project') || q.includes('work') || q.includes('build') || q.includes('github')) {
    return {
      text: `Libinesh R U has built ${projects.length} featured projects: ${projects
        .map((p) => p.title)
        .join(', ')}. Each has a full architectural case study and GitHub repository.`,
      action: { label: 'Jump to Projects', target: '/#projects' },
    };
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('python') || q.includes('react')) {
    const summary = skillCategories
      .map((c) => `${c.title}: ${c.items.map((i) => i.name).join(', ')}`)
      .join(' | ');
    return {
      text: `Core technical stack — ${summary}.`,
      action: { label: 'View Skills Section', target: '/#skills' },
    };
  }
  if (q.includes('edu') || q.includes('college') || q.includes('about') || q.includes('goal') || q.includes('cloud')) {
    return {
      text: `${profile.about.education.degree} at ${profile.about.education.institution} (${profile.about.education.period}). Career ambition: ${profile.about.ambition}.`,
      action: { label: 'View About & Experience', target: '/#about' },
    };
  }
  if (q.includes('service') || q.includes('freelance') || q.includes('hire')) {
    return {
      text: `Available services: ${profile.services.map((s) => s.title).join(', ')}.`,
      action: { label: 'Explore Services', target: '/#services' },
    };
  }
  if (q.includes('resume') || q.includes('cv') || q.includes('pdf')) {
    return {
      text: 'You can preview the online resume or download the PDF directly from the Resume page.',
      action: { label: 'Open Resume Page', target: '/resume' },
    };
  }
  if (q.includes('contact') || q.includes('mail') || q.includes('linkedin') || q.includes('intern')) {
    return {
      text: `Reach Libinesh R U directly at ${profile.contact.email}, or send a message via the Contact form.`,
      action: { label: 'Go to Contact Form', target: '/#contact' },
    };
  }

  return {
    text: `I can help you explore Libinesh R U's cybersecurity projects (VoltDefence, Mailtrace AI, XploitX CTF, NxtGen SOC), technical skills, education, resume, or contact channels. Try one of the quick topics below!`,
  };
}

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'LRU // Portfolio Assistant online. Ask about projects, cybersecurity skills, education, resume, or how to contact Libinesh R U.',
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: 'assistant', text: reply.text, action: reply.action },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handleAction = (target: string) => {
    if (target.startsWith('/#')) {
      const id = target.slice(2);
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigate(target);
    }
    setOpen(false);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            aria-label="Portfolio Assistant"
            className="navy-card mb-3 flex h-[430px] w-[min(92vw,370px)] flex-col overflow-hidden rounded-xl border border-sky-400/35 shadow-[0_20px_50px_rgba(2,6,23,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-sky-400/20 bg-[#081020] px-4 py-3">
              <div className="flex items-center gap-2">
                <SquareTerminal className="h-4 w-4 text-sky-400" />
                <span className="font-mono text-xs font-semibold text-slate-100">
                  LRU // Assistant
                </span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  FREE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded p-1 text-slate-400 hover:bg-sky-500/10 hover:text-sky-300 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#050a14]/90 p-3.5 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-lg px-3 py-2 leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-sky-500/20 border border-sky-400/30 text-sky-100'
                        : 'bg-[#0d182d] border border-sky-400/15 text-slate-300'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.action && (
                    <button
                      type="button"
                      onClick={() => handleAction(m.action!.target)}
                      className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan-300 hover:text-sky-300 cursor-pointer"
                    >
                      {m.action.label}
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-sky-400/10 bg-[#081020] px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuery(q)}
                  className="shrink-0 rounded-md border border-sky-400/20 bg-[#050a14] px-2.5 py-1 font-mono text-[10px] text-sky-300 hover:border-sky-400/60 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-sky-400/20 bg-[#081020] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, resume..."
                aria-label="Ask portfolio assistant"
                className="flex-1 rounded-lg border border-sky-400/20 bg-[#050a14] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send query"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-sky-500 to-cyan-500 text-slate-950 hover:brightness-110 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        aria-expanded={open}
        className="ml-auto flex items-center gap-2 rounded-full border border-sky-400/40 bg-[#081020]/95 px-4 py-2.5 font-mono text-xs font-semibold text-sky-300 shadow-[0_8px_28px_rgba(14,165,233,0.28)] backdrop-blur-md transition-all hover:border-sky-400 hover:bg-[#0d182d] hover:text-cyan-300 cursor-pointer"
      >
        <SquareTerminal className="h-4 w-4 text-cyan-400" />
        <span className="hidden sm:inline">Ask Assistant</span>
      </button>
    </div>
  );
}
