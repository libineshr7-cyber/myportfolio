import { motion } from 'framer-motion';
import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  to?: string;
  download?: boolean | string;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'relative overflow-hidden bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 font-semibold shadow-[0_0_24px_rgba(14,165,233,0.34)] hover:shadow-[0_0_36px_rgba(56,189,248,0.55)] border border-sky-300/40',
  secondary:
    'bg-[#0d182d]/90 text-sky-300 border border-sky-400/30 hover:border-sky-400/75 hover:bg-[#13223e] hover:text-sky-200 hover:shadow-[0_0_22px_rgba(56,189,248,0.2)]',
  ghost:
    'bg-transparent text-slate-300 border border-transparent hover:border-sky-400/25 hover:bg-sky-500/10 hover:text-sky-300',
};

const baseStyles =
  'group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 cursor-pointer select-none';

export function Button({
  variant = 'primary',
  href,
  to,
  download,
  external,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  const inner = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-block">
        <Link to={to} className={classes}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      {...(props as Record<string, unknown>)}
    >
      {inner}
    </motion.button>
  );
}
