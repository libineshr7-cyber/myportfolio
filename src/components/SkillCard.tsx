import { motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Globe, ShieldAlert, Wrench } from 'lucide-react';
import React, { useState } from 'react';
import type { SkillCategory } from '../data/skills';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  frontend: Globe,
  cybersecurity: ShieldAlert,
  os: Cpu,
  tools: Wrench,
  cloud: Cloud,
};

interface SkillCardProps {
  category: SkillCategory;
  index: number;
}

export function SkillCard({ category, index }: SkillCardProps) {
  const Icon = iconMap[category.id] || Code2;
  const [mouse, setMouse] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse((m) => ({ ...m, active: false }))}
      className="navy-card navy-card-hover group relative overflow-hidden rounded-xl p-5 sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: mouse.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${mouse.x}px ${mouse.y}px, rgba(56, 189, 248, 0.11), transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400 transition-transform duration-300 group-hover:scale-105 group-hover:border-sky-400/60">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-100">{category.title}</h3>
            <span className="font-mono text-[11px] tracking-wider text-sky-400/80">
              {category.code}
            </span>
          </div>
        </div>
      </div>

      <p className="relative z-10 mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {category.description}
      </p>

      <ul className="relative z-10 mt-4 space-y-2.5 border-t border-sky-400/10 pt-4">
        {category.items.map((item) => (
          <li
            key={item.name}
            className="rounded-lg border border-sky-400/10 bg-[#050a14]/70 px-3 py-2 transition-colors hover:border-sky-400/35"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-sky-300">{item.name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/75" />
            </div>
            <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
