"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaArrowDown,
  FaCheck,
  FaCode,
  FaCopy,
  FaDownload,
  FaGithub,
  FaMobileScreenButton,
  FaPhoneFlip,
  FaServer,
  FaXTwitter,
} from "react-icons/fa6";
import { IoMailUnreadSharp, IoShareSocial } from "react-icons/io5";
import { RiRobot2Fill } from "react-icons/ri";
import {
  SiDjango,
  SiDocker,
  SiFramer,
  SiNestjs,
  SiNextdotjs,
  SiRedis,
  SiTailwindcss,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { Experience } from "./components/experience";
import { Header } from "./components/headers";
import { Project } from "./components/projects";
import { Skillset } from "./components/skillset";

const CORE_STACK = [
  { name: "React Native", icon: TbBrandReactNative },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "NestJS", icon: SiNestjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Django", icon: SiDjango },
  { name: "Redis", icon: SiRedis },
  { name: "Docker", icon: SiDocker },
];

const EXPERIENCES = [
  {
    title: "Mobile App Developer",
    organization: "Zooma",
    start: "Oct 2025",
    end: "Mar 2026",
    location: "Remote",
    roleType: "Mobile",
    highlight: true,
    remarks: [
      "Built responsive driver app frontend from scratch using React Native, Expo, and TypeScript.",
      "Engineered real-time UI updates for notifications, ride orders, and live order tracking.",
      "Implemented complete authentication UI flow (login, OTP, signup, password reset).",
      "Developed driver-facing features: dashboard, ride management, wallet display, profile, and chat interface.",
      "Built interactive UI components (maps, modals, drag-drop, ratings) with Tailwind CSS and NativeWind.",
      "Created custom hooks for device tokens, real-time socket handling, location services, and state management.",
    ],
  },
  {
    title: "Fullstack Developer (Mobile App Developer)",
    organization: "Cohortle",
    start: "Aug 2025",
    end: "Feb 2026",
    location: "Remote",
    roleType: "Fullstack & Mobile",
    remarks: [
      "Handled majority of development across both frontend mobile and backend services.",
      "Implemented Zustand and React Query to optimize client-side caching and app performance.",
      "Integrated Bunny Stream to handle scalable video content storage and rendering.",
      "Produced and shipped a lean MVP ahead of schedule by mid-December 2025.",
    ],
  },
  {
    title: "Frontend Developer",
    organization: "ProjectGenius",
    start: "Nov 2024",
    end: "Apr 2025",
    location: "Remote",
    roleType: "Frontend",
    remarks: [
      "Built pixel-perfect Next.js pages from Figma designs, ensuring responsiveness across all devices.",
      "Designed and implemented a feature-rich Admin Dashboard with intuitive UI/UX.",
      "Integrated API endpoints for seamless frontend-backend communication, securing over 15+ applicants.",
      "Optimized state management with Zustand and React Query, increasing performance by 40%.",
      "Ensured cross-browser compatibility and mobile responsiveness across all pages.",
    ],
  },
  {
    title: "Backend Developer",
    organization: "Pistis Tech Hub",
    start: "Nov 2024",
    end: "Apr 2025",
    location: "Remote",
    roleType: "Backend",
    remarks: [
      "Developed and optimized API endpoints for Project and Course models, improving functionality and performance.",
      "Designed and implemented a feature-rich Admin Dashboard with enhanced backend logic.",
      "Ensured efficient database queries and optimized response times for better scalability.",
      "Documented APIs to streamline collaboration with frontend developers.",
      "Implemented authentication and authorization to secure user data and access control.",
      "Debugged and maintained backend systems, ensuring high reliability and uptime.",
    ],
  },
];

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("abdulhamidusman218@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <main className="min-h-screen bg-background2 text-white overflow-x-hidden">
      {/* HERO SECTION */}
      <section
        id="home"
        aria-label="Introduction"
        className="relative min-h-screen flex items-center pt-28 pb-20 px-5 sm:px-8 bg-grid-pattern overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-primary/20 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-primary-deep/20 blur-[140px]" />

        <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full bg-secondary border border-primary/35 text-xs sm:text-sm font-medium text-zinc-200">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              <span>Fullstack &amp; Mobile App  Engineer</span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-base sm:text-lg font-mono text-primary-fade">
                Usman Abdulhamid Omeiza
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                Engineering{" "}
                <span className="bg-gradient-to-r from-primary via-primary-fade to-white bg-clip-text text-transparent">
                  Scalable Web
                </span>{" "}
                &amp;{" "}
                <span className="text-primary">Real-Time Mobile</span>{" "}
                Systems.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Fullstack and Mobile App Developer building high-performance
              web platforms, distributed data-sync engines, and real-time React
              Native apps with{" "}
              <span className="text-white font-medium">Next.js</span>,{" "}
              <span className="text-white font-medium">NestJS</span>,{" "}
              <span className="text-white font-medium">Django</span>,{" "}
              <span className="text-white font-medium">Redis</span>, and{" "}
              <span className="text-white font-medium">Docker</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-deep text-white font-semibold text-sm sm:text-base transition-all duration-300 shadow-lg shadow-primary/30"
              >
                <span>Explore Projects</span>
                <FaArrowDown size={13} />
              </a>

              <a
                href="/files/Usman Abdulhamid.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary hover:bg-surface border border-border hover:border-primary/60 text-white font-semibold text-sm sm:text-base transition-all duration-300"
              >
                <FaDownload size={13} className="text-primary-fade" />
                <span>Download CV</span>
              </a>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <span className="text-xs font-mono uppercase tracking-widest text-muted">
                Connect
              </span>
              <span className="h-[1px] w-8 bg-border" />
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Hamid-Usman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg bg-secondary border border-border text-muted hover:text-white hover:border-primary/60 transition-colors"
                >
                  <FaGithub size={18} />
                </a>
                
                <a
                  href="https://x.com/not_h4m1d?s=090"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="p-2.5 rounded-lg bg-secondary border border-border text-muted hover:text-white hover:border-primary/60 transition-colors"
                >
                  <FaXTwitter size={18} />
                </a>
                <a
                  href="mailto:abdulhamidusman218@gmail.com"
                  aria-label="Email"
                  className="p-2.5 rounded-lg bg-secondary border border-border text-muted hover:text-white hover:border-primary/60 transition-colors"
                >
                  <IoMailUnreadSharp size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Hero Engineering Highlights Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-secondary/90 border border-border p-6 shadow-2xl shadow-black/50 backdrop-blur-sm">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary" />
                  <span className="w-3 h-3 rounded-full bg-zinc-700" />
                  <span className="w-3 h-3 rounded-full bg-zinc-700" />
                </div>
                <span className="text-xs font-mono text-muted">
                  developer.profile.ts
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="rounded-xl bg-background2 border border-border p-4">
                  <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                    4+
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Remote Engineering Roles Shipped
                  </p>
                </div>
                <div className="rounded-xl bg-background2 border border-border p-4">
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">
                    40%
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Performance Gain via State Tuning
                  </p>
                </div>
                <div className="rounded-xl bg-background2 border border-border p-4">
                  <p className="text-lg sm:text-xl font-bold text-white">
                    Fullstack
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Next.js, NestJS, Django &amp; Redis
                  </p>
                </div>
                <div className="rounded-xl bg-background2 border border-border p-4">
                  <p className="text-lg sm:text-xl font-bold text-primary-fade">
                    Mobile
                  </p>
                  <p className="text-xs text-muted mt-1">
                    React Native, Expo &amp; Sockets
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-muted mb-3">
                  Core Resume Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map(({ name, icon: Icon }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-zinc-200"
                    >
                      <Icon size={13} className="text-primary-fade" />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="py-16 px-5 sm:px-8 border-t border-border/60 bg-background2"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-7">
          <Header
            id="projects-heading"
            eyebrow="Selected Work"
            heading="Projects & Systems"
            subtitle="Production platforms, mobile products, and distributed infrastructure."
          />

          <div className="grid md:grid-cols-2 gap-4">
            <Project
              category="Business & Client Management"
              project="Cyclops"
              description="End-to-end Business and Client Management System built for streamlined client operations, workflows, and containerized backend reliability."
              stack={["Next.js", "NestJS", "Docker"]}
              site="https://cyclops-two.vercel.app/"
              delay={0.05}
            />

            <Project
              category="Distributed Systems"
              project="Hecates-engine"
              description="Data sync distributed system and infrastructure designed for resilient state propagation, caching, and high-throughput coordination."
              stack={["Next.js", "Go", "NestJS", "Docker", "Redis"]}
              site="https://hecate-six.vercel.app/"
              delay={0.1}
            />

            <Project
              category="Real-Time Mobile App"
              project="Zooma"
              description="Driver mobile application built with React Native, Expo, and TypeScript—featuring live ride orders, socket tracking, OTP auth, wallet, and chat."
              stack={["React Native", "Expo", "TypeScript", "NativeWind"]}
              delay={0.15}
            />

            <Project
              category="Contest Platform"
              project="ProjectGenius"
              description="Annual contest platform for problem solvers—featuring pixel-perfect Next.js pages, Admin Dashboard, and 40% faster state management."
              stack={["Next.js", "Tailwind CSS", "Zustand", "React Query"]}
              site="https://www.projectgenius.com.ng/"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="relative py-24 px-5 sm:px-8 border-t border-border/60 bg-gradient-to-b from-secondary/50 to-background2"
      >
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          <Header
            id="experience-heading"
            eyebrow="Career Timeline"
            heading="Work Experience"
            subtitle="Remote engineering roles across mobile app development, fullstack product delivery, and scalable backend architecture."
          />

          <div className="flex flex-col">
            {EXPERIENCES.map((exp, index) => (
              <Experience
                key={`${exp.organization}-${exp.title}`}
                {...exp}
                delay={index * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SKILLSET SECTION */}
      <section
        id="skillset"
        aria-labelledby="skillset-heading"
        className="py-24 px-5 sm:px-8 border-t border-border/60 bg-background2"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <Header
            id="skillset-heading"
            eyebrow="Capabilities"
            heading="Technical Skillset"
            subtitle="A focused stack spanning cross-platform mobile apps, reactive web frontends, resilient backend APIs, and containerized deployments."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Skillset
              icon={TbBrandReactNative}
              tech="Mobile App Development"
              description="Building responsive, real-time cross-platform driver and consumer apps from scratch with custom socket and location hooks."
              tags={["React Native", "Expo", "TypeScript", "NativeWind"]}
              delay={0.05}
            />

            <Skillset
              icon={FaCode}
              tech="Frontend Engineering"
              description="Crafting pixel-perfect, accessible web interfaces and admin dashboards with optimized client state and fluid motion."
              tags={[
                "Next.js",
                "Tailwind CSS",
                "Framer Motion",
                "Zustand",
                "React Query",
              ]}
              delay={0.1}
            />

            <Skillset
              icon={FaServer}
              tech="Backend & API Architecture"
              description="Designing secure, well-documented REST APIs, RBAC authentication systems, and high-throughput database queries."
              tags={["NestJS", "Django", "REST APIs", "Auth & RBAC"]}
              delay={0.15}
            />

            <Skillset
              icon={SiDocker}
              tech="Caching & DevOps"
              description="Containerizing fullstack services, orchestrating distributed data sync, and accelerating workloads with in-memory caching."
              tags={["Docker", "Redis", "Vercel", "Supabase", "Render"]}
              delay={0.2}
            />

            <Skillset
              icon={FaMobileScreenButton}
              tech="Real-Time & Media Systems"
              description="Integrating live socket events, OTP auth flows, video streaming pipelines, and location services."
              tags={["WebSockets", "Bunny Stream", "Maps & GPS", "OTP Auth"]}
              delay={0.25}
            />

            <Skillset
              icon={RiRobot2Fill}
              tech="AI, Automation & Testing"
              description="Building LLM-powered workflows, automated web scraping pipelines, and comprehensive API test suites."
              tags={["LangChain", "Ollama", "Scrapy", "Selenium", "Postman"]}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-24 px-5 sm:px-8 border-t border-border/60 bg-gradient-to-t from-[#14070b] via-background2 to-background2"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <Header
            id="contact-heading"
            eyebrow="Get In Touch"
            heading="Let's Build Something Impactful"
            subtitle="Open to fullstack, backend, and React Native mobile engineering opportunities."
          />

          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-secondary border border-border hover:border-primary/60 transition-colors p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/15 text-primary border border-primary/30">
                  <IoMailUnreadSharp size={24} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white">Email</h3>
                  <a
                    href="mailto:abdulhamidusman218@gmail.com"
                    className="text-sm text-muted hover:text-primary-fade transition-colors break-all"
                  >
                    abdulhamidusman218@gmail.com
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-surface hover:bg-border border border-border text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <FaCheck size={12} className="text-emerald-400" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <FaCopy size={12} className="text-primary-fade" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-secondary border border-border hover:border-primary/60 transition-colors p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/15 text-primary border border-primary/30">
                  <FaPhoneFlip size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Phone</h3>
                  <a
                    href="tel:+2348160803194"
                    className="text-sm text-muted hover:text-primary-fade transition-colors"
                  >
                    +234 816 080 3194
                  </a>
                </div>
              </div>

              <a
                href="tel:+2348160803194"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-surface hover:bg-border border border-border text-xs font-semibold text-white transition-colors"
              >
                <FaPhoneFlip size={11} className="text-primary-fade" />
                <span>Call Directly</span>
              </a>
            </div>

            <div className="rounded-2xl bg-secondary border border-border hover:border-primary/60 transition-colors p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/15 text-primary border border-primary/30">
                  <IoShareSocial size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Online Handles
                  </h3>
                  <p className="text-sm text-muted">
                    Code, architecture &amp; updates
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://github.com/Hamid-Usman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-surface hover:bg-primary hover:text-white border border-border hover:border-primary text-xs font-semibold text-zinc-200 transition-colors"
                >
                  <FaGithub size={15} />
                  <span>GitHub</span>
                </a>
                {/* <a
                  href="https://www.linkedin.com/in/abdulhamid-omeiza-usman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-surface hover:bg-primary hover:text-white border border-border hover:border-primary text-xs font-semibold text-zinc-200 transition-colors"
                >
                  <FaLinkedin size={15} />
                  <span>LinkedIn</span>
                </a> */}
                <a
                  href="https://x.com/not_h4m1d?s=090"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-surface hover:bg-primary hover:text-white border border-border hover:border-primary text-xs font-semibold text-zinc-200 transition-colors"
                >
                  <FaXTwitter size={15} />
                  <span>X</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/70 py-8 px-5 sm:px-8 bg-background2">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">
              Usman Abdulhamid Omeiza
            </span>
            . Built with Next.js &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="text-primary-fade hover:text-white font-mono transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
