"use client";

import { siteConfig } from "@/lib/data";
import { Cpu } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-accent to-accent-secondary">
              <Cpu className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-medium text-text-secondary">
              {siteConfig.name}
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-text-muted">
            <span>Engineering the AI Layer of Enterprise HR</span>
            <span className="hidden sm:inline">&middot;</span>
            <span className="hidden sm:inline">{siteConfig.location}</span>
          </div>

          <div className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
