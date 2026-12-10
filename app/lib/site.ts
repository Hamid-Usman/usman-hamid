export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://hamid-usman.vercel.app");

export const SITE_CONFIG = {
  name: "Usman Abdulhamid Omeiza",
  shortName: "Hamid",
  role: "Fullstack & Mobile App Engineer",
  title: "Usman Abdulhamid Omeiza | Fullstack & Mobile App Engineer",
  description:
    "Portfolio of Usman Abdulhamid Omeiza — Fullstack & Mobile App Engineer specializing in Next.js, React Native, NestJS, Django, Redis, and Docker.",
  email: "abdulhamidusman218@gmail.com",
  phone: "+2348160803194",
  github: "https://github.com/Hamid-Usman/",
  x: "https://x.com/not_h4m1d",
  xHandle: "@n0t_h4m1d",
  themeColor: "#DC143C",
  backgroundColor: "#09090B",
  keywords: [
    "Usman Abdulhamid Omeiza",
    "Hamid Usman",
    "Fullstack Developer",
    "Mobile App Engineer",
    "React Native Developer",
    "Next.js Developer",
    "NestJS Developer",
    "Django Developer",
    "Redis",
    "Docker",
    "TypeScript",
    "Remote Software Engineer",
    "Software Engineer Portfolio",
  ],
};
