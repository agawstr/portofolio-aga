"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  if (!email) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="link-retract font-serif text-xl text-fg transition-colors hover:text-accent md:text-2xl">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="glass inline-flex items-center gap-1.5 rounded-full border-line px-3 py-1 text-xs font-medium text-fg/85 transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
