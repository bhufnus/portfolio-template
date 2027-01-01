"use client";

import { siteConfig } from "@/config/site";

const groups = [
  { title: "Daily work", key: "daily" as const },
  { title: "Familiar", key: "familiar" as const },
  { title: "Currently studying", key: "exploring" as const }
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-transparent"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="group-panel">
          <div className="mb-5 px-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              Skills
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-3xl">
              Grouped by how I use them.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
          {groups.map((group) => (
            <div
              key={group.key}
              className="h-full bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-700 p-6 rounded-xl"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {siteConfig.skills[group.key].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
