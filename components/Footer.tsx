"use client";

import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-10 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 md:pr-16">
        <p>
          © {currentYear} {siteConfig.name}. {siteConfig.title}.
        </p>
        <div className="flex gap-4 text-sm">
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>
          <a href={siteConfig.social.email} className="hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
