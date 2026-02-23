"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export function SectionWrapper({ id, children, className, label }: SectionWrapperProps) {
  return (
    <section id={id} className={cn("relative py-24 md:py-32", className)}>
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {label && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium tracking-wider uppercase text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {label}
            </span>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn(
        "text-3xl font-semibold tracking-tight text-text-primary md:text-4xl",
        className
      )}
    >
      {children}
    </motion.h2>
  );
}

export function SectionDescription({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={cn(
        "mt-4 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg",
        className
      )}
    >
      {children}
    </motion.p>
  );
}
