"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle, SectionDescription } from "./section-wrapper";
import { architectureCapabilities, operatingModel } from "@/lib/data";
import {
  Network,
  Shield,
  Database,
  Cpu,
  ArrowRight,
  CircleDot,
  Check,
} from "lucide-react";

const archIcons = [Network, Shield, Database, Cpu];

export function ArchitectureSection() {
  return (
    <SectionWrapper id="architecture" label="Architecture Thinking">
      <SectionTitle>
        Architecture &{" "}
        <span className="gradient-text">Operating Model</span>
      </SectionTitle>
      <SectionDescription>
        How I think about building intelligent HR systems — from multi-agent orchestration and API governance to data pipelines and the Human+AI operating model that governs it all.
      </SectionDescription>

      {/* Architecture capabilities */}
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {architectureCapabilities.map((cap, i) => {
          const Icon = archIcons[i];
          return (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glow-border rounded-2xl p-6 md:p-8"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-text-primary">
                {cap.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {cap.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cap.elements.map((el) => (
                  <span
                    key={el}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated/50 px-3 py-1.5 text-xs text-text-secondary"
                  >
                    <CircleDot className="h-2.5 w-2.5 text-accent" />
                    {el}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* System integration visual */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 glass-card rounded-2xl p-6 md:p-10"
      >
        <h3 className="text-center text-lg font-semibold text-text-primary">
          Integration Ecosystem
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-text-muted">
          Platforms orchestrated across a unified architecture layer
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {[
            "SAP SF",
            "Darwinbox",
            "Keka",
            "PeopleSoft",
            "GreytHR",
            "Zimyo",
            "Flexiele",
          ].map((platform, i) => (
            <motion.div
              key={platform}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface-elevated/30 p-4 text-center"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                <Database className="h-4 w-4 text-accent" />
              </div>
              <span className="text-xs font-medium text-text-secondary">
                {platform}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
          <span className="rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 text-xs font-medium text-accent">
            Orchestration Layer
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            "Payroll APIs",
            "Biometric Systems",
            "AI Chatbots",
            "Analytics Dashboards",
            "WhatsApp Bots",
            "Slack Integrations",
            "Compliance Engines",
            "LLM Agents",
          ].map((layer, i) => (
            <motion.div
              key={layer}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
              className="rounded-lg border border-border/50 bg-surface/50 px-3 py-2.5 text-center text-xs text-text-muted"
            >
              {layer}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Operating model */}
      <div className="mt-16">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-wider text-text-muted"
        >
          Operating Model
        </motion.h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {operatingModel.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-5"
            >
              <div className="text-xl font-bold gradient-text">
                {item.metric}
              </div>
              <h4 className="mt-2 text-sm font-semibold text-text-primary">
                {item.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
