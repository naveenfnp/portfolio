"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle, SectionDescription } from "./section-wrapper";
import { experiences } from "@/lib/data";
import {
  Building2,
  Calendar,
  ChevronRight,
  Globe,
  Rocket,
  Server,
  Shield,
  Layers,
} from "lucide-react";

const typeIcons: Record<string, typeof Building2> = {
  current: Rocket,
  leadership: Layers,
  global: Globe,
  enterprise: Shield,
  scale: Server,
  foundation: Building2,
};

const typeColors: Record<string, string> = {
  current: "from-emerald-500/20 to-cyan-500/20 border-emerald-500/20",
  leadership: "from-blue-500/20 to-indigo-500/20 border-blue-500/20",
  global: "from-violet-500/20 to-purple-500/20 border-violet-500/20",
  enterprise: "from-amber-500/20 to-orange-500/20 border-amber-500/20",
  scale: "from-rose-500/20 to-pink-500/20 border-rose-500/20",
  foundation: "from-zinc-500/20 to-slate-500/20 border-zinc-500/20",
};

export function CaseStudySection() {
  const majorExperiences = experiences.filter(
    (e) => e.type !== "foundation"
  );
  const foundationExperiences = experiences.filter(
    (e) => e.type === "foundation"
  );

  return (
    <SectionWrapper id="transformations" label="Enterprise Transformations">
      <SectionTitle>
        Transformation{" "}
        <span className="gradient-text">Case Studies</span>
      </SectionTitle>
      <SectionDescription>
        Each engagement represents a complete ecosystem transformation — from platform selection and architecture design to data migration, integration, and adoption governance.
      </SectionDescription>

      {/* Major experiences */}
      <div className="mt-16 space-y-6">
        {majorExperiences.map((exp, i) => {
          const Icon = typeIcons[exp.type] || Building2;
          return (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass-card glow-border rounded-2xl overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${typeColors[exp.type]}`}
                    >
                      <Icon className="h-5 w-5 text-text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                        <span className="font-medium text-text-secondary">
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="whitespace-nowrap rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-text-secondary"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {exp.summary}
                </p>

                <div className="mt-6 grid gap-2 md:grid-cols-2">
                  {exp.highlights.map((highlight, j) => (
                    <div
                      key={j}
                      className="flex items-start gap-2 text-sm text-text-muted"
                    >
                      <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {exp.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md bg-accent/5 px-2 py-0.5 text-[10px] font-medium text-accent/80"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Foundation roles - compact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12"
      >
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
          Foundation Years
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {foundationExperiences.map((exp) => (
            <div key={exp.company} className="glass-card rounded-xl p-5">
              <div className="text-sm font-semibold text-text-primary">
                {exp.role}
              </div>
              <div className="mt-1 text-xs text-text-muted">
                {exp.company} | {exp.period}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-text-muted">
                {exp.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {exp.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-border px-2 py-0.5 text-[10px] text-text-muted"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
