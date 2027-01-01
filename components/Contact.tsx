"use client";

import { useState, FormEvent } from "react";
import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { siteConfig } from "@/config/site";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus("idle");
    setFormError("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFormError("Name, email, and message are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Enter a valid email address.");
      return;
    }
    if (name.length > 100 || email.length > 120 || message.length > 4000) {
      setFormError("Please shorten the form fields and try again.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({ name, email, message })
      });

      let data: { ok?: boolean; error?: string } | null = null;
      try {
        data = (await response.json()) as { ok?: boolean; error?: string };
      } catch {
        data = null;
      }

      if (response.ok && data?.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
        setFormError(
          data?.error ||
            `The form did not send. Email ${siteConfig.email} instead.`
        );
      }
    } catch {
      setSubmitStatus("error");
      setFormError(`The form did not send. Email ${siteConfig.email} instead.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section
      id="contact"
      className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white dark:bg-transparent"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="group-panel">
          <div className="mb-5 px-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              Contact
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
              I am a Software Engineer II in Milwaukee. Email or LinkedIn is the
              fastest path. The form sends me a message.
            </p>
          </div>

          <div className="grid md:grid-cols-[minmax(16rem,22rem)_1fr] gap-4 items-start">
          <div className="panel space-y-4">
            <div className="space-y-3">
              <a
                href={siteConfig.social.email}
                className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 rounded-lg">
                  <EnvelopeIcon className="w-6 h-6 text-blue-700 dark:text-blue-300" />
                </div>
                <span>{siteConfig.email}</span>
              </a>

              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  <MapPinIcon className="w-6 h-6 text-slate-700 dark:text-slate-300" />
                </div>
                <span>{siteConfig.location}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-400 text-slate-800 dark:text-slate-100 hover:border-blue-700 dark:hover:border-blue-300"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-400 text-slate-800 dark:text-slate-100 hover:border-blue-700 dark:hover:border-blue-300"
              >
                GitHub
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-slate-50 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-700 p-5 sm:p-6 rounded-xl"
            noValidate
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  autoComplete="name"
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={120}
                  autoComplete="email"
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={4000}
                  rows={6}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-slate-800 text-slate-900 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send message"}
              </button>

              {formError ? (
                <p className="text-red-600 dark:text-red-400 text-center">
                  {formError}
                </p>
              ) : null}

              {submitStatus === "success" ? (
                <p className="text-green-700 dark:text-green-400 text-center">
                  Message sent. I will reply by email.
                </p>
              ) : null}

              {submitStatus === "error" && !formError ? (
                <p className="text-red-600 dark:text-red-400 text-center">
                  The form did not send. Email {siteConfig.email} instead.
                </p>
              ) : null}
            </div>
          </form>
        </div>
        </div>
      </div>
    </section>
  );
}
