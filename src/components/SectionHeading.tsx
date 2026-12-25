interface SectionHeadingProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, tag, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-sky-400/20 bg-sky-500/5 px-3.5 py-1">
        <span className="font-mono text-xs font-semibold text-sky-400">{index}</span>
        <span className="h-3 w-px bg-sky-400/30" />
        <span className="font-mono text-xs tracking-widest text-slate-400 uppercase">{tag}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
      <div className="blue-divider mt-6" />
    </div>
  );
}
