"use client";

import { siteConfig } from "@/config/site";
import TechToolbar from "@/components/TechToolbar";

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="flex items-center relative overflow-hidden bg-slate-50 dark:bg-transparent px-4 sm:px-6 lg:px-8 pt-20 pb-6 md:pt-24 md:pb-8"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="panel panel-hero">
          <div className="hero-split">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300 mb-4">
                {siteConfig.headline}
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
                {siteConfig.name}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mb-8">
                {siteConfig.bio}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors"
                >
                  View work
                </button>
                {siteConfig.resumeUrl ? (
                  <a
                    href={siteConfig.resumeUrl}
                    className="px-6 py-3 border border-slate-300 dark:border-slate-400 text-slate-800 dark:text-slate-100 rounded-lg font-semibold hover:border-blue-700 dark:hover:border-blue-400 transition-colors text-center"
                  >
                    Resume
                  </a>
                ) : null}
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-slate-300 dark:border-slate-400 text-slate-800 dark:text-slate-100 rounded-lg font-semibold hover:border-blue-700 dark:hover:border-blue-400 transition-colors text-center"
                >
                  LinkedIn
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-slate-300 dark:border-slate-400 text-slate-800 dark:text-slate-100 rounded-lg font-semibold hover:border-blue-700 dark:hover:border-blue-400 transition-colors text-center"
                >
                  GitHub
                </a>
              </div>
            </div>
            <TechToolbar />
          </div>
        </div>
      </div>
    </section>
  );
}
