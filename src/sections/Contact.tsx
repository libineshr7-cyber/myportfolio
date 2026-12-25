import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profile } from '../data/profile';

interface ContactProps {
  prefilledSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export function Contact({ prefilledSubject }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: prefilledSubject || '',
    message: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const [prevPrefilled, setPrevPrefilled] = useState(prefilledSubject);
  if (prefilledSubject !== prevPrefilled) {
    setPrevPrefilled(prefilledSubject);
    if (prefilledSubject) {
      setForm((prev) => ({ ...prev, subject: prefilledSubject }));
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const validate = (): string | null => {
    if (form.honeypot.trim().length > 0) {
      return 'Submission rejected.';
    }
    if (form.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      return 'Please enter a subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      return 'Please enter a message (at least 10 characters).';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus('error');
      setFeedback(err);
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const endpoint =
      (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ||
      `https://formsubmit.co/ajax/${profile.contact.email}`;

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          message: form.message.trim(),
        }),
      });
      if (!res.ok) throw new Error('Failed to send message');

      setStatus('success');
      setFeedback(
        `Message transmitted successfully to ${profile.contact.email}. I will respond shortly.`
      );
      setForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch {
      setStatus('error');
      setFeedback(
        `Unable to reach the contact endpoint right now. Please email ${profile.contact.email} directly.`
      );
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          tag="Contact"
          title="Initiate Secure Channel"
          subtitle="Reach out for cybersecurity internships, cloud security opportunities, CTF collaborations, or freelance builds."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="navy-card rounded-xl p-6 lg:col-span-5"
          >
            <h3 className="font-display text-xl font-bold text-slate-50">Direct Channels</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Prefer direct communication? Use any verified channel below.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-sky-400/15 bg-[#050a14]/80 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <span className="truncate font-mono text-xs text-slate-200">
                    {profile.contact.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="ml-2 shrink-0 rounded border border-sky-400/20 px-2.5 py-1 font-mono text-[11px] text-sky-300 hover:border-sky-400/60 cursor-pointer"
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <Check className="h-3 w-3" /> Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="h-3 w-3" /> Copy
                    </span>
                  )}
                </button>
              </div>

              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-sky-400/15 bg-[#050a14]/80 p-3.5 text-sm text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <span className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-sky-400" />
                  GitHub Profile
                </span>
                <span className="font-mono text-xs text-slate-500">↗</span>
              </a>

              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-sky-400/15 bg-[#050a14]/80 p-3.5 text-sm text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <span className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-sky-400" />
                  LinkedIn Profile
                </span>
                <span className="font-mono text-xs text-slate-500">↗</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="navy-card rounded-xl p-6 sm:p-8 lg:col-span-7"
          >
            {/* Honeypot spam trap */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company-website">Website</label>
              <input
                id="company-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-sky-400/20 bg-[#050a14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-lg border border-sky-400/20 bg-[#050a14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="block font-mono text-xs text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                placeholder="Internship / Freelance / Security Collaboration"
                className="mt-1.5 w-full rounded-lg border border-sky-400/20 bg-[#050a14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block font-mono text-xs text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Share project scope, role details, or security inquiry..."
                className="mt-1.5 w-full rounded-lg border border-sky-400/20 bg-[#050a14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === 'success' && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-slate-500">
                Protected by client validation & spam trap
              </span>
              <Button type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
