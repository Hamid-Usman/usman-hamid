"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TbMenu3, TbX } from "react-icons/tb";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skillset", label: "Skillset" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background2/85 backdrop-blur-md border-b border-border/80 shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-1 cursor-pointer"
        >
          <span>Hamid</span>
          <span className="text-primary">.</span>
        </button>

        <nav className="hidden md:flex items-center gap-1 bg-secondary/80 border border-border/70 rounded-full px-2 py-1.5 backdrop-blur-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-muted hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-primary rounded-full -z-10 shadow-sm shadow-primary/40"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/files/Usman Abdulhamid.docx"
            download
            className="text-sm font-semibold px-4 py-2 rounded-lg border border-primary/50 text-white hover:bg-primary hover:border-primary transition-all duration-300"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-border bg-secondary text-primary hover:bg-surface transition-colors cursor-pointer"
        >
          {menuOpen ? <TbX size={24} /> : <TbMenu3 size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-x-0 top-[68px] bg-background2/95 backdrop-blur-xl border-b border-border px-6 py-8 shadow-2xl"
          >
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-primary/15 text-primary border border-primary/40"
                          : "text-muted hover:text-white hover:bg-secondary"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="/files/Usman Abdulhamid.docx"
                  download
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center px-4 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-deep transition-colors"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
