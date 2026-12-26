"use server";

import { isHttpUrl, site } from "@/content/site";
import type { ContactField, ContactState } from "@/lib/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_NAME = 120;
const MAX_EMAIL = 160;
const MAX_MESSAGE = 4000;

function readField(formData: FormData, key: ContactField): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function buildMailto(name: string, email: string, message: string): string {
  const subject = `Portfolio inquiry from ${name}`;
  const body = `${message}\n\n—\n${name}\n${email}`;
  const params = new URLSearchParams({ subject, body });
  // RFC 6068 mailto prefers %20 over + for spaces across mail clients.
  return `mailto:${site.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot trap for basic bots.
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return { status: "sent", delivery: "webhook" };
  }

  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const message = readField(formData, "message");

  const fieldErrors: Partial<Record<ContactField, string>> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length > MAX_NAME) {
    fieldErrors.name = `Name must be ${MAX_NAME} characters or fewer.`;
  }

  if (!EMAIL_RE.test(email) || email.length > MAX_EMAIL) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (message.length < 10) {
    fieldErrors.message = "Please include a short message (at least 10 characters).";
  } else if (message.length > MAX_MESSAGE) {
    fieldErrors.message = `Message must be ${MAX_MESSAGE} characters or fewer.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors };
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl && isHttpUrl(webhookUrl)) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          message,
          sentAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        return {
          status: "error",
          fieldErrors: {},
          formError:
            "Message delivery failed on the server. Please email me directly instead.",
        };
      }

      return { status: "sent", delivery: "webhook" };
    } catch {
      return {
        status: "error",
        fieldErrors: {},
        formError:
          "Could not reach the message endpoint right now. Please email me directly instead.",
      };
    }
  }

  return {
    status: "sent",
    delivery: "mailto",
    href: buildMailto(name, email, message),
  };
}
