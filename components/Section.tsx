import { motion } from "framer-motion";
import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export function Section({ id, title, eyebrow, children }: SectionProps) {
  return (
    <section id={id} className="section-anchor scroll-mt-24">
      <motion.div
        {...fadeIn}
        className="mb-10 space-y-2"
        aria-label={title}
      >
        {eyebrow && (
          <p className="text-sm uppercase tracking-[0.18em] text-accent-200">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
      </motion.div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

