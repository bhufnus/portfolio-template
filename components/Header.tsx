"use client";

import { useState, useEffect, useRef } from "react";
import {
  MoonIcon,
  SunIcon,
  Bars3Icon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import { useTheme } from "./ThemeProvider";
import { siteConfig } from "@/config/site";

const sectionIds = siteConfig.navLinks.map((link) => link.href.replace("#", ""));

function resolveActiveSection() {
  const marker = Math.max(96, Math.round(window.innerHeight * 0.28));
  let active = sectionIds[0] ?? "home";

  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top <= marker) {
      active = id;
    }
  }

  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;

  if (!atBottom) {
    return active;
  }

  for (let index = sectionIds.length - 1; index >= 0; index -= 1) {
    const id = sectionIds[index];
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top < window.innerHeight - 8) {
      return id;
    }
  }

  return active;
}

function navLinkClass(isActive: boolean, mobile = false) {
  if (mobile) {
    return `block px-3 py-3 rounded-lg transition-colors ${
      isActive
        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
        : "text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
    }`;
  }

  return `px-2 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? "text-blue-700 dark:text-blue-300"
      : "text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300"
  }`;
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const spyLockedUntil = useRef(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const syncActiveSection = () => {
      setIsScrolled(window.scrollY > 20);
      if (Date.now() < spyLockedUntil.current) {
        return;
      }
      setActiveSection(resolveActiveSection());
    };

    window.addEventListener("scroll", syncActiveSection, { passive: true });
    window.addEventListener("resize", syncActiveSection);
    syncActiveSection();
    return () => {
      window.removeEventListener("scroll", syncActiveSection);
      window.removeEventListener("resize", syncActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(href.replace("#", ""));
    spyLockedUntil.current = Date.now() + 900;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm"
          : "bg-white/80 dark:bg-slate-950/70 backdrop-blur-sm"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="text-lg font-bold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            {siteConfig.name}
          </a>

          <div className="hidden md:flex items-center space-x-6">
            {siteConfig.navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={navLinkClass(isActive)}
                  aria-current={isActive ? "location" : undefined}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <MoonIcon className="w-5 h-5" />
              ) : (
                <SunIcon className="w-5 h-5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div
            id="mobile-menu"
            className="md:hidden pb-4 pt-2 space-y-1 border-t border-slate-200 dark:border-slate-700"
          >
            {siteConfig.navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={navLinkClass(isActive, true)}
                  aria-current={isActive ? "location" : undefined}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        ) : null}
      </nav>
    </header>
  );
}
