import { ReactNode } from "react";
import { motion } from "framer-motion";

type CardProps = {
  title: string;
  subtitle?: string;
  meta?: string;
  children?: ReactNode;
};

export function Card({ title, subtitle, meta, children }: CardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="glass rounded-2xl border border-white/10 p-5 shadow-lg shadow-black/20"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {subtitle && (
            <p className="text-sm text-foreground/80">{subtitle}</p>
          )}
        </div>
        {meta && (
          <span className="rounded-full bg-accent-900 px-3 py-1 text-xs text-accent-100">
            {meta}
          </span>
        )}
      </div>
      {children && <div className="mt-3 text-sm text-foreground/80">{children}</div>}
    </motion.article>
  );
}

