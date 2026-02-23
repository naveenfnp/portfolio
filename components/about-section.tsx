"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle, SectionDescription } from "./section-wrapper";
import { technicalSkills, education, siteConfig } from "@/lib/data";
import { GraduationCap, MapPin, Briefcase, Code2 } from "lucide-react";

export function AboutSection() {
  return (
    <SectionWrapper id="about" label="About">
      <SectionTitle>
        Leadership Philosophy &{" "}
        <span className="gradient-text">Systems Thinking</span>
      </SectionTitle>
      <SectionDescription>
        I don&apos;t implement HR software — I architect intelligent ecosystems where platforms, data pipelines, and AI agents work in concert. Every system I build is designed for autonomy, governance, and measurable adoption.
      </SectionDescription>

      <div className="mt-16 grid gap-8 lg:grid-cols-5">
        {/* Philosophy card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 lg:col-span-3"
        >
          <h3 className="text-lg font-semibold text-text-primary">
            How I Think About Systems
          </h3>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-secondary">
            <p>
              After 16+ years of building and integrating enterprise HR platforms across startups, MNCs, and GCCs, I&apos;ve developed a clear conviction: <strong className="text-text-primary">the future of enterprise HR is not more software — it&apos;s better orchestration.</strong>
            </p>
            <p>
              Most organizations run 7–10 HR platforms simultaneously. The challenge isn&apos;t choosing the right tool — it&apos;s making them work as one system. That means unified data models, API governance, cross-border compliance, and intelligent automation layers that reduce human intervention to where it matters most.
            </p>
            <p>
              Today, I&apos;m taking this further with AI. Multi-agent architectures that handle recruitment autonomously. Voice AI agents that screen hundreds of candidates simultaneously. MCP servers that make HR data conversationally accessible. The goal isn&apos;t to replace humans — it&apos;s to <strong className="text-text-primary">amplify human judgment with machine precision.</strong>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Years", value: "16+", icon: Briefcase },
              { label: "Employees Impacted", value: "10K+", icon: Code2 },
              { label: "HRMS Platforms", value: "7+", icon: Code2 },
              { label: "Countries", value: "5+", icon: MapPin },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="mt-1 text-xs text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-6 lg:col-span-2">
          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/sandeep.jpeg"
                alt="Sandeep Kumar"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-sm font-semibold text-white">Sandeep Kumar</div>
                <div className="text-xs text-white/70">AI-Native HR Tech Architect</div>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-text-muted">
              <GraduationCap className="h-4 w-4" />
              Education
            </h3>
            <div className="mt-4 space-y-3">
              {education.map((edu) => (
                <div key={edu.institution}>
                  <div className="text-sm font-medium text-text-primary">{edu.degree}</div>
                  <div className="text-xs text-text-muted">{edu.institution}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-text-muted">
              <MapPin className="h-4 w-4" />
              Based In
            </h3>
            <div className="mt-3 text-sm text-text-primary">{siteConfig.location}</div>
            <div className="mt-1 text-xs text-text-muted">Open to global advisory & consulting</div>
          </motion.div>
        </div>
      </div>

      {/* Technical skills grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {Object.entries(technicalSkills).map(([category, skills], i) => (
          <div key={category} className="glass-card rounded-xl p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent">
              {category}
            </h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-surface-elevated px-2 py-1 text-xs text-text-secondary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
