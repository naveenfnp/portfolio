"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Layers, TrendingUp, Brain } from "lucide-react";
import { siteConfig, positioningStatement, brandPillars } from "@/lib/data";

const iconMap = {
  layers: Layers,
  brain: Brain,
  "trending-up": TrendingUp,
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 hero-grid" />
      <div className="absolute inset-0 hero-radial" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-accent/5 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-accent-secondary/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 md:px-8 md:py-40">
        <div className="flex flex-col items-center text-center">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative h-28 w-28 md:h-32 md:w-32">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent via-accent-secondary to-gradient-end opacity-60 blur-sm" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-border">
                <Image
                  src="/sandeep.jpeg"
                  alt="Sandeep Kumar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-glass px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-text-secondary">
                Building AI agents for enterprise HR
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block">{siteConfig.name}</span>
            <span className="mt-2 block gradient-text">{siteConfig.title}</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex items-center gap-2 text-lg font-medium text-text-secondary md:text-xl"
          >
            <Sparkles className="h-5 w-5 text-accent" />
            {siteConfig.tagline}
          </motion.p>

          {/* Positioning statement */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted"
          >
            {positioningStatement}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#ai-lab"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-accent/25"
            >
              Explore AI Lab
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
            </a>
            <a
              href="#transformations"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-glass px-6 py-3 text-sm font-medium text-text-secondary backdrop-blur-sm transition-all hover:border-border-hover hover:text-text-primary"
            >
              View Transformations
            </a>
          </motion.div>

          {/* Brand pillars - compact */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-20 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {brandPillars.map((pillar, i) => {
              const Icon = iconMap[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="glass-card rounded-xl p-5 text-center"
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <div className="text-2xl font-bold gradient-text">
                    {pillar.metric}
                  </div>
                  <div className="mt-1 text-xs text-text-muted">
                    {pillar.title}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="h-5 w-5 text-text-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
