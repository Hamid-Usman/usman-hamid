"use client";

import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

export interface ProjectProps {
  category: string;
  project: string;
  description: string;
  stack: string[];
  site?: string;
  github?: string;
  delay?: number;
}

export const Project = ({
  category,
  project,
  description,
  stack,
  site,
  github,
  delay = 0,
}: ProjectProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay }}
      className="group flex flex-col justify-between gap-4 p-5 rounded-xl bg-secondary border border-border hover:border-primary/60 transition-colors duration-300"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-primary-fade font-medium">
            {category}
          </span>

          <div className="flex items-center gap-3">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project} GitHub`}
                className="text-muted hover:text-white transition-colors"
              >
                <FaGithub size={14} />
              </a>
            )}
            {site ? (
              <a
                href={site}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted group-hover:text-primary-fade transition-colors"
              >
                <span>Live</span>
                <FaArrowUpRightFromSquare size={10} />
              </a>
            ) : (
              <a
                href="#experience"
                className="text-xs font-mono text-muted group-hover:text-primary-fade transition-colors"
              >
                Mobile App
              </a>
            )}
          </div>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-primary-fade transition-colors">
          {site ? (
            <a
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline decoration-primary underline-offset-4"
            >
              {project}
            </a>
          ) : (
            project
          )}
        </h3>

        <p className="text-sm text-muted leading-relaxed">{description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-3 border-t border-border/60 text-xs font-mono text-zinc-300">
        {stack.map((tech, idx) => (
          <span key={tech} className="inline-flex items-center gap-2.5">
            <span>{tech}</span>
            {idx < stack.length - 1 && (
              <span className="text-primary/70">·</span>
            )}
          </span>
        ))}
      </div>
    </motion.article>
  );
};
