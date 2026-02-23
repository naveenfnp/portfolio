"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle, SectionDescription } from "./section-wrapper";
import { aiProjects } from "@/lib/data";
import {
  Bot,
  Mic,
  Users,
  Workflow,
  Plug,
  MessageSquare,
  ArrowUpRight,
  Zap,
} from "lucide-react";

const iconMap = {
  bot: Bot,
  mic: Mic,
  users: Users,
  workflow: Workflow,
  plug: Plug,
  "message-square": MessageSquare,
};

const statusColors: Record<string, string> = {
  "In Development": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Production: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Active: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Deployed: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

export function AIProjectsSection() {
  return (
    <SectionWrapper id="ai-lab" label="AI & Automation Lab">
      <SectionTitle>
        AI Projects &{" "}
        <span className="gradient-text">Intelligent Agents</span>
      </SectionTitle>
      <SectionDescription>
        From multi-agent recruitment systems running local LLMs to voice AI that screens hundreds of candidates simultaneously — these are the AI systems I&apos;m building to transform how enterprises operate HR.
      </SectionDescription>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aiProjects.map((project, i) => {
          const Icon = iconMap[project.icon];
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass-card glow-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${statusColors[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <div className="mt-5">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-accent">
                  {project.category}
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-text-primary group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg bg-surface-elevated/50 p-3">
                <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span className="text-xs leading-relaxed text-text-secondary">
                  {project.impact}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-surface-elevated px-2 py-0.5 text-[10px] font-medium text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
