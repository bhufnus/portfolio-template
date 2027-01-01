"use client";

import { useEffect, useState } from "react";
import {
  ArrowTopRightOnSquareIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CodeBracketIcon
} from "@heroicons/react/24/outline";
import { siteConfig } from "@/config/site";
import ProjectGallery from "@/components/ProjectGallery";

type Project = (typeof siteConfig.projects)[number];

const MD_QUERY = "(min-width: 768px)";

function ProjectCard({
  project,
  flush
}: {
  project: Project;
  flush?: boolean;
}) {
  return (
    <article
      className={`bg-slate-50 dark:bg-slate-900/85 overflow-hidden md:grid md:grid-cols-2 ${
        flush
          ? ""
          : "rounded-xl border border-slate-200 dark:border-slate-700"
      }`}
    >
      <div className="p-1.5 pb-0 md:self-center md:p-2.5 md:pr-0">
        <div className="shot-frame">
          <ProjectGallery
            key={project.id}
            images={project.images}
            title={project.title}
          />
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-2">
          {project.kicker}
        </p>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {project.title}
        </h3>
        <p className="text-slate-700 dark:text-slate-300 mb-4">
          {project.description}
        </p>
        <ul className="space-y-2 mb-4">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="text-sm text-slate-700 dark:text-slate-300 flex gap-2"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-200"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              <CodeBracketIcon className="w-5 h-5" />
              <span>Code</span>
            </a>
          ) : null}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors"
            >
              <span>Live demo</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function DesktopProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="flex flex-col gap-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

function MobileProjectPager({ projects }: { projects: readonly Project[] }) {
  const [page, setPage] = useState(0);
  const count = projects.length;
  const current = projects[page] ?? projects[0];

  useEffect(() => {
    if (page > count - 1) setPage(0);
  }, [count, page]);

  if (!current || count === 0) return null;

  const goTo = (next: number) => {
    setPage(Math.min(Math.max(next, 0), count - 1));
  };

  return (
    <div
      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/85 overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected work"
      onKeyDown={(event) => {
        const target = event.target as HTMLElement;
        if (target.closest("[data-project-gallery]")) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(page + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(page - 1);
        }
      }}
    >
      <ProjectCard project={current} flush />
      <div className="flex items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-700 px-4 py-3">
        <button
          type="button"
          onClick={() => goTo(page - 1)}
          disabled={page === 0}
          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 disabled:opacity-40 disabled:hover:text-slate-700 dark:disabled:hover:text-slate-300"
          aria-label="Previous project"
        >
          <ChevronLeftIcon className="h-5 w-5" />
          <span>Prev</span>
        </button>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300" aria-live="polite">
          {page + 1} / {count}
        </p>
        <button
          type="button"
          onClick={() => goTo(page + 1)}
          disabled={page === count - 1}
          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 disabled:opacity-40 disabled:hover:text-slate-700 dark:disabled:hover:text-slate-300"
          aria-label="Next project"
        >
          <span>Next</span>
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = siteConfig.projects;
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia(MD_QUERY);
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const showDesktop = isDesktop !== false;
  const showMobile = isDesktop !== true;

  return (
    <section
      id="projects"
      className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white dark:bg-transparent"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-4 panel">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Selected work
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-3xl">
            Personal projects with live demos. Ares Expedition is unofficial and
            not affiliated with the publishers of Terraforming Mars.
          </p>
        </div>

        <div className="group-panel">
          {showDesktop ? (
            <div className={isDesktop === null ? "hidden md:block" : undefined}>
              <DesktopProjectList projects={projects} />
            </div>
          ) : null}

          {showMobile ? (
            <div className={isDesktop === null ? "md:hidden" : undefined}>
              <MobileProjectPager projects={projects} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
