"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle, SectionDescription } from "./section-wrapper";
import { recognition } from "@/lib/data";
import { Award, Trophy, Star } from "lucide-react";

const awardIcons = [Trophy, Award, Star];

export function RecognitionSection() {
  return (
    <SectionWrapper id="recognition" label="Recognition & Thought Leadership">
      <SectionTitle>
        Recognition &{" "}
        <span className="gradient-text">Industry Impact</span>
      </SectionTitle>
      <SectionDescription>
        Recognized by industry bodies for pioneering HR technology automation, systems architecture, and enterprise-scale transformation.
      </SectionDescription>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {recognition.map((award, i) => {
          const Icon = awardIcons[i] || Award;
          return (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group glass-card glow-border rounded-2xl p-6 md:p-8 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                <Icon className="h-6 w-6 text-amber-400" />
              </div>
              <div className="mt-5 text-3xl font-bold text-text-primary">
                {award.year}
              </div>
              <h3 className="mt-2 text-base font-semibold text-text-primary">
                {award.title}
              </h3>
              <div className="mt-1 text-xs font-medium text-accent">
                {award.organization}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {award.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Thought leadership topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-16 glass-card rounded-2xl p-6 md:p-8"
      >
        <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted">
          Speaking & Advisory Topics
        </h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "AI Agents in Enterprise HR",
            "Multi-Platform Orchestration",
            "Human + AI Operating Models",
            "LLM Operationalization for HRIS",
            "Cross-Border HR Tech Architecture",
            "Data Pipeline Governance",
            "Voice AI for Talent Acquisition",
            "Change Management at Scale",
            "HR Tech Stack Rationalization",
            "Automation-First Process Design",
          ].map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-border bg-surface-elevated/50 px-4 py-2 text-sm text-text-secondary transition-colors hover:border-accent/30 hover:text-accent"
            >
              {topic}
            </span>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
