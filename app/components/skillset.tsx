"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";

export interface SkillsetProp {
  icon: IconType;
  tech: string;
  description: string;
  tags: string[];
  delay?: number;
}

export const Skillset = ({
  icon: Icon,
  tech,
  description,
  tags,
  delay = 0,
}: SkillsetProp) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay }}
      className="group relative flex flex-col justify-between gap-5 p-6 rounded-2xl bg-secondary border border-border hover:border-primary/60 transition-all duration-300 overflow-hidden shadow-lg shadow-black/20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-white">{tech}</h3>
        <p className="text-sm text-muted leading-relaxed">{description}</p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-1.5 pt-2 border-t border-border/60">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs font-mono rounded-md bg-surface text-zinc-200 border border-border/80 group-hover:border-primary/30 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};
