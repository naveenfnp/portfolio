"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle, SectionDescription } from "./section-wrapper";
import { siteConfig } from "@/lib/data";
import { Mail, Phone, Linkedin, MapPin, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" label="Get in Touch">
      <div className="mx-auto max-w-3xl text-center">
        <SectionTitle className="text-center">
          Let&apos;s Build the{" "}
          <span className="gradient-text">Future of Enterprise HR</span>
        </SectionTitle>
        <SectionDescription className="mx-auto text-center">
          Whether you&apos;re evaluating HRMS platforms, building AI agents for HR, or transforming your entire people tech stack — I can help architect the solution.
        </SectionDescription>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 grid gap-4 sm:grid-cols-2"
        >
          <a
            href={`mailto:${siteConfig.email}`}
            className="group glass-card glow-border flex items-center gap-4 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
              <Mail className="h-5 w-5 text-accent" />
            </div>
            <div className="text-left">
              <div className="text-xs font-medium text-text-muted">Email</div>
              <div className="mt-0.5 text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                {siteConfig.email}
              </div>
            </div>
            <ArrowUpRight className="ml-auto h-4 w-4 text-text-muted opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href={`tel:${siteConfig.phone}`}
            className="group glass-card glow-border flex items-center gap-4 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
              <Phone className="h-5 w-5 text-accent" />
            </div>
            <div className="text-left">
              <div className="text-xs font-medium text-text-muted">Phone</div>
              <div className="mt-0.5 text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                {siteConfig.phone}
              </div>
            </div>
            <ArrowUpRight className="ml-auto h-4 w-4 text-text-muted opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass-card glow-border flex items-center gap-4 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
              <Linkedin className="h-5 w-5 text-accent" />
            </div>
            <div className="text-left">
              <div className="text-xs font-medium text-text-muted">LinkedIn</div>
              <div className="mt-0.5 text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                in/hrsandeepk
              </div>
            </div>
            <ArrowUpRight className="ml-auto h-4 w-4 text-text-muted opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <div className="glass-card flex items-center gap-4 rounded-2xl p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
              <MapPin className="h-5 w-5 text-accent" />
            </div>
            <div className="text-left">
              <div className="text-xs font-medium text-text-muted">Location</div>
              <div className="mt-0.5 text-sm font-medium text-text-primary">
                {siteConfig.location}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10"
        >
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-base font-semibold text-text-primary">
              Available For
            </h3>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {[
                "HR Tech Advisory",
                "HRMS Architecture Consulting",
                "AI Agent Development",
                "Platform Integration Strategy",
                "Enterprise Transformation",
                "Speaking Engagements",
              ].map((service) => (
                <span
                  key={service}
                  className="rounded-full bg-gradient-to-r from-accent/10 to-accent-secondary/10 px-4 py-2 text-sm font-medium text-text-secondary"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
