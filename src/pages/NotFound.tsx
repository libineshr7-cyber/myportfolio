import { motion } from 'framer-motion';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Button } from '../components/Button';

export function NotFound() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-[80vh] items-center justify-center px-4 pt-24 pb-16"
    >
      <div className="navy-card max-w-lg rounded-xl p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-xs tracking-widest text-sky-400 uppercase">
          ERROR 404 // ROUTE_NOT_FOUND
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
          Endpoint Unreachable
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          The requested path does not exist on this host. Return to the main portfolio interface.
        </p>
        <div className="mt-7 flex justify-center">
          <Button to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Return to Homepage
          </Button>
        </div>
      </div>
    </motion.main>
  );
}
