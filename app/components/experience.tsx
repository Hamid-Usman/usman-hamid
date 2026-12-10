"use client";

import { motion } from "framer-motion";
import { FaCalendar, FaLocationDot } from "react-icons/fa6";

export interface ExperienceProp {
  title: string;
  organization: string;
  start: string;
  end: string;
  location?: string;
  roleType?: string;
  remarks: string[];
  highlight?: boolean;
  delay?: number;
}

export const Experience = ({
  title,
  organization,
  start,
  end,
  location = "Remote",
  roleType,
  remarks,
  highlight = false,
  delay = 0,
}: ExperienceProp) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      className="relative pl-8 sm:pl-10 pb-10 last:pb-0 group"
    >
      <div className="absolute left-[11px] sm:left-[15px] top-2 bottom-0 w-[2px] bg-gradient-to-b from-primary via-border to-transparent group-last:bg-gradient-to-b group-last:from-primary group-last:to-transparent" />

      <div className="absolute left-0 sm:left-1 top-1.5 w-6 h-6 rounded-full bg-background2 border-2 border-primary flex items-center justify-center shadow-md shadow-primary/30">
        <span
          className={`w-2.5 h-2.5 rounded-full bg-primary ${
            highlight ? "animate-pulse" : ""
          }`}
        />
      </div>

      <div className="rounded-2xl bg-secondary/90 border border-border group-hover:border-primary/50 transition-all duration-300 p-5 sm:p-6 shadow-lg shadow-black/25">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl font-bold text-white">{organization}</h3>
              {roleType && (
                <span className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-primary/15 text-primary-fade border border-primary/30">
                  {roleType}
                </span>
              )}
            </div>
            <p className="text-base font-semibold text-primary-fade">
              {title}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border">
              <FaCalendar size={11} className="text-primary" />
              {start} – {end}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border">
              <FaLocationDot size={11} className="text-primary" />
              {location}
            </span>
          </div>
        </div>

        <ul className="space-y-2.5 text-sm text-zinc-300 leading-relaxed">
          {remarks.map((remark, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>{remark}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};
