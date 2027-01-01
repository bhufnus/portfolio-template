"use client";

import { siteConfig } from "@/config/site";
import Image from "next/image";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <span className="h-[3px] flex-1 rounded-full bg-gradient-to-r from-transparent to-stone-600/70 dark:to-slate-500/60 blur-[0.5px]" />
      <h3 className="shrink-0 rounded-full bg-white/85 dark:bg-transparent px-5 py-1.5 text-2xl font-bold text-center text-slate-900 dark:text-white shadow-[0_6px_18px_rgba(80,62,40,0.14)] dark:shadow-none backdrop-blur-sm">
        {children}
      </h3>
      <span className="h-[3px] flex-1 rounded-full bg-gradient-to-l from-transparent to-stone-600/70 dark:to-slate-500/60 blur-[0.5px]" />
    </div>
  );
}

function TechPills({ items }: { items: readonly string[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {items.map((tech) => (
        <span
          key={tech}
          className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-200"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white dark:bg-transparent"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-4 panel">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Experience and background
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-3xl">
            Software Engineer II in Milwaukee. Enterprise work, training, and
            earlier roles.
          </p>
        </div>

        <div className="group-panel grid lg:grid-cols-[280px_1fr] gap-4 items-start mb-8">
          <div className="relative w-full max-w-xs mx-auto lg:mx-0 aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
            <Image
              src="/profile.png"
              alt="Brian Hufnus"
              fill
              className="object-cover object-[center_18%]"
              sizes="280px"
              priority
            />
          </div>
          <div className="panel space-y-4 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {siteConfig.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <SectionHeading>Experience</SectionHeading>
          <div className="group-panel space-y-4">
            {siteConfig.experience.map((item) => (
              <article
                key={`${item.company}-${item.title}`}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h4 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.period}
                  </p>
                </div>
                <p className="text-blue-700 dark:text-blue-300 font-medium mt-1">
                  {item.company} · {item.location}
                </p>
                <p className="text-slate-700 dark:text-slate-300 mt-3">
                  {item.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-slate-700 dark:text-slate-300 flex gap-2"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <TechPills items={item.technologies} />
              </article>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <SectionHeading>Education</SectionHeading>
          <div className="group-panel grid md:grid-cols-2 gap-4">
            {siteConfig.education.map((item) => (
              <article
                key={item.degree}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 p-5"
              >
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {item.degree}
                </h4>
                <p className="text-blue-700 dark:text-blue-300 mt-1">
                  {item.school}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {item.period}
                </p>
                <p className="text-slate-700 dark:text-slate-300 mt-3">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading>Certificates</SectionHeading>
          <ul className="group-panel space-y-3">
            {siteConfig.certificates.map((item) => (
              <li
                key={item.title}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 px-4 py-3"
              >
                <p className="font-medium text-slate-900 dark:text-white">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-700 dark:hover:text-blue-300"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {item.issuer} · {item.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
