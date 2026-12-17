import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { profile } from "@/data/profile";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validatePayload(body: ContactPayload) {
  const name = typeof body.name === "string" ? sanitizeHeaderValue(body.name) : "";
  const email = typeof body.email === "string" ? sanitizeHeaderValue(body.email) : "";
  const rawSubject =
    typeof body.subject === "string" ? sanitizeHeaderValue(body.subject) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return { error: "Please fill in your name, email address, and message." };
  }
  if (name.length > 120) {
    return { error: "Name must be 120 characters or fewer." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { error: "Please enter a valid email address." };
  }
  if (rawSubject.length > 200) {
    return { error: "Subject must be 200 characters or fewer." };
  }
  if (message.length > 5000) {
    return { error: "Message must be 5000 characters or fewer." };
  }

  return {
    data: {
      name,
      email,
      subject: rawSubject || `Portfolio Inquiry from ${name}`,
      message,
    },
  };
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const parsedPort = Number(process.env.SMTP_PORT || "465");
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.toLowerCase() === "true"
      : port === 465;
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";
  const to =
    process.env.CONTACT_TO_EMAIL?.trim() || profile.contact.email.trim();
  const from =
    process.env.SMTP_FROM?.trim() ||
    (user ? `"${profile.name} Portfolio" <${user}>` : "");

  return { host, port, secure, user, pass, to, from };
}

/**
 * Sends a portfolio contact inquiry via SMTP using Nodemailer.
 */
export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validatePayload(body);
  if ("error" in validation) {
    return NextResponse.json(
      { ok: false, error: validation.error },
      { status: 400 }
    );
  }

  const smtp = getSmtpConfig();
  if (!smtp.user || !smtp.pass || !smtp.to) {
    return NextResponse.json(
      {
        ok: false,
        code: "SMTP_NOT_CONFIGURED",
        error:
          "SMTP email delivery is not configured on the server yet. Please set SMTP_USER and SMTP_PASS in .env.local.",
      },
      { status: 503 }
    );
  }

  const { name, email, subject, message } = validation.data;

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    await transporter.sendMail({
      from: smtp.from,
      to: smtp.to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: [
        `New portfolio inquiry from ${name} (${email})`,
        "",
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
          <h2 style="margin-bottom: 12px; color: #0f172a;">New Portfolio Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e5e7eb;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Your message has been delivered successfully.",
    });
  } catch (err) {
    console.error("SMTP sendMail error:", err);
    return NextResponse.json(
      {
        ok: false,
        code: "SMTP_SEND_FAILED",
        error:
          "Could not deliver message via SMTP right now. Please try again or use your email client / copy button.",
      },
      { status: 502 }
    );
  }
}
