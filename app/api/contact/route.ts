import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DISCORD_WEBHOOK_PREFIXES = [
  "https://discord.com/api/webhooks/",
  "https://discordapp.com/api/webhooks/"
] as const;
const FALLBACK_EMAIL = "brian.hufnus@gmail.com";
const MAX_NAME = 100;
const MAX_EMAIL = 120;
const MAX_MESSAGE = 4000;
const EMBED_DESCRIPTION_MAX = 4096;
const EMBED_FIELD_MAX = 1024;

type ContactFields = {
  name: string;
  email: string;
  message: string;
};

function jsonError(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

function clip(text: string, max: number) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}…`;
}

function escapeDiscord(text: string) {
  return text.replace(/@/g, "@\u200b");
}

function isAllowedWebhook(url: string) {
  return DISCORD_WEBHOOK_PREFIXES.some((prefix) => url.startsWith(prefix));
}

function parseFields(body: unknown): ContactFields | { error: string } {
  if (!body || typeof body !== "object") {
    return { error: "Name, email, and message are required." };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";

  if (!name || !email || !message) {
    return { error: "Name, email, and message are required." };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    message.length > MAX_MESSAGE
  ) {
    return { error: "Please shorten the form fields and try again." };
  }

  return { name, email, message };
}

function buildDiscordPayload(fields: ContactFields) {
  return {
    allowed_mentions: { parse: [] as string[] },
    embeds: [
      {
        title: "Portfolio contact",
        description: clip(escapeDiscord(fields.message), EMBED_DESCRIPTION_MAX),
        fields: [
          {
            name: "Name",
            value: clip(escapeDiscord(fields.name), EMBED_FIELD_MAX)
          },
          {
            name: "Email",
            value: clip(escapeDiscord(fields.email), EMBED_FIELD_MAX)
          }
        ]
      }
    ]
  };
}

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonError("Name, email, and message are required.", 400);
    }

    const parsed = parseFields(body);
    if ("error" in parsed) {
      return jsonError(parsed.error, 400);
    }

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim() ?? "";
    if (!webhookUrl || !isAllowedWebhook(webhookUrl)) {
      return jsonError(
        `The form is unavailable. Email ${FALLBACK_EMAIL}.`,
        503
      );
    }

    const discordResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildDiscordPayload(parsed))
    });

    if (!discordResponse.ok) {
      return jsonError(
        `The form did not send. Email ${FALLBACK_EMAIL} instead.`,
        502
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return jsonError(
      `The form did not send. Email ${FALLBACK_EMAIL} instead.`,
      502
    );
  }
}
