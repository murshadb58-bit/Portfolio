"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Info, Loader2, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

interface ContactProps {
  subject: string;
  onSubjectChange: (value: string) => void;
  noticeMessage?: string | null;
}

export function Contact({
  subject,
  onSubjectChange,
  noticeMessage = null,
}: ContactProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const configuredEmail = profile.contact.email.trim();
  const hasEmail = configuredEmail.length > 0;

  const buildFormattedBody = () => {
    return [
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      "",
      message.trim(),
    ].join("\n");
  };

  const validateForm = () => {
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError(null);
    return true;
  };

  const getMailtoHref = () => {
    const finalSubject =
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const bodyText = buildFormattedBody();
    return `mailto:${encodeURIComponent(configuredEmail)}?subject=${encodeURIComponent(
      finalSubject,
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    setFeedback(null);
    setShowMailtoFallback(false);
    if (!validateForm()) return;

    const finalSubject =
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    setIsSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          subject: finalSubject,
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(
          payload.error ||
            "Could not deliver your message via SMTP. You can copy it or open your email client below.",
        );
        if (hasEmail) {
          setShowMailtoFallback(true);
        }
        return;
      }

      setError(null);
      setFeedback(
        payload.message ||
          "Your message has been delivered to my email inbox. Thank you for reaching out!",
      );
      setName("");
      setSenderEmail("");
      setMessage("");
      onSubjectChange("");
    } catch {
      setError(
        "Network error while sending message. Please try again or use your email client below.",
      );
      if (hasEmail) {
        setShowMailtoFallback(true);
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyMessage = async (
    customSubject?: string,
    customBody?: string,
  ) => {
    if (!customBody && !validateForm()) return;

    const finalSubject =
      customSubject ??
      (subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const bodyText = customBody ?? buildFormattedBody();
    const fullText = `Subject: ${finalSubject}\n\n${bodyText}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      setFeedback(
        hasEmail
          ? "Formatted message copied to your clipboard."
          : "No recipient email is configured yet in src/data/profile.ts. Your formatted inquiry has been copied to the clipboard.",
      );
      setTimeout(() => setCopiedMessage(false), 3000);
    } catch {
      setError(
        "Could not access clipboard automatically. Please copy manually.",
      );
    }
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(configuredEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/6 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect and build something great."
          description="Open to discussing software engineering roles, full-stack web projects, and technical collaboration."
        />

        {noticeMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex items-start gap-3 rounded-2xl border border-[#b8ff2c]/35 bg-[#b8ff2c]/10 p-4 text-sm text-[#e5e7eb]"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#b8ff2c]"
              aria-hidden="true"
            />
            <span>{noticeMessage}</span>
          </motion.div>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Channel Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 text-[#b8ff2c]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-mono text-xs text-[#717884] uppercase">
                      Email
                    </div>
                    {hasEmail ? (
                      <a
                        href={`mailto:${configuredEmail}`}
                        className="text-sm font-medium text-[#f4f6f8] transition-colors hover:text-[#b8ff2c]"
                      >
                        {configuredEmail}
                      </a>
                    ) : (
                      <span className="text-sm text-[#a1a8b3]">
                        Configure in{" "}
                        <code className="font-mono text-xs text-[#b8ff2c]">
                          src/data/profile.ts
                        </code>
                      </span>
                    )}
                  </div>
                </div>

                {hasEmail && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-[#d1d5db] transition-colors hover:border-[#b8ff2c]/40 hover:text-[#b8ff2c]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#b8ff2c]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#d1d5db]">
                    <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-mono text-xs text-[#717884] uppercase">
                      LinkedIn
                    </div>
                    {profile.social.linkedin ? (
                      <a
                        href={profile.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#f4f6f8] transition-colors hover:text-[#b8ff2c]"
                      >
                        View LinkedIn Profile
                      </a>
                    ) : (
                      <span className="text-sm text-[#a1a8b3]">
                        Configure in{" "}
                        <code className="font-mono text-xs text-[#b8ff2c]">
                          src/data/profile.ts
                        </code>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* GitHub Card (only shown when configured) */}
            {profile.social.github && (
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#d1d5db]">
                      <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-xs text-[#717884] uppercase">
                        GitHub
                      </div>
                      <a
                        href={profile.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#f4f6f8] transition-colors hover:text-[#b8ff2c]"
                      >
                        View GitHub Repositories
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Location Info */}
            <div className="rounded-2xl border border-white/8 bg-[#0d0f13]/70 p-5">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#b8ff2c]" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#f4f6f8]">
                    Based in {profile.location}
                  </div>
                  <p className="text-xs text-[#a1a8b3]">
                    Available for local and international remote engineering
                    collaboration.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Honest Mailto / Clipboard Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#f4f6f8]">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-[#a1a8b3] sm:text-sm">
                  Send your inquiry directly to my inbox via SMTP, or copy the
                  formatted message below.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#d1d5db]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or colleague name"
                    className="w-full rounded-xl border border-white/10 bg-[#07080a] px-4 py-3 text-sm text-[#f4f6f8] placeholder-[#717884] transition-colors focus:border-[#b8ff2c] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#d1d5db]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#07080a] px-4 py-3 text-sm text-[#f4f6f8] placeholder-[#717884] transition-colors focus:border-[#b8ff2c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#d1d5db]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => onSubjectChange(e.target.value)}
                  placeholder="Full Stack Role / Project Inquiry"
                  className="w-full rounded-xl border border-white/10 bg-[#07080a] px-4 py-3 text-sm text-[#f4f6f8] placeholder-[#717884] transition-colors focus:border-[#b8ff2c] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#d1d5db]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or collaboration..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#07080a] px-4 py-3 text-sm text-[#f4f6f8] placeholder-[#717884] transition-colors focus:border-[#b8ff2c] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs font-medium text-rose-300"
                >
                  <span>{error}</span>
                  {showMailtoFallback && hasEmail && (
                    <a
                      href={getMailtoHref()}
                      className="underline decoration-rose-300/70 underline-offset-4 hover:text-white"
                    >
                      Open in Email Client
                    </a>
                  )}
                </div>
              )}

              {feedback && (
                <p
                  role="status"
                  className="rounded-xl border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 px-4 py-3 text-xs font-medium text-[#b8ff2c]"
                >
                  {feedback}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b8ff2c] px-5 py-3 text-sm font-semibold text-[#07080a] transition-colors hover:bg-[#c9ff5c] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSending ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyMessage()}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#f4f6f8] transition-colors hover:border-[#b8ff2c]/45 hover:text-[#b8ff2c]"
                >
                  {copiedMessage ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#b8ff2c]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
