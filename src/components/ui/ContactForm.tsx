"use client";
import { useState } from "react";
import { profile } from "@/data/profile";
// Tanpa backend: form membuka aplikasi email lewat mailto (tidak mengklaim "terkirim").
export default function ContactForm() {
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const [name, email, msg] = ["name", "email", "message"].map((k) => String(d.get(k) ?? "").trim());
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || msg.length < 10) { setErr("Enter your name, a valid email, and a message (at least 10 characters)."); setOk(false); return; }
    if (!profile.email) { setErr("No destination email has been set up yet."); return; }
    setErr(""); setOk(true);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Message from " + name)}&body=${encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")")}`;
  };
  const f = "w-full border-b border-line bg-transparent py-3 outline-none focus-visible:outline-none focus:border-accent";
  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <label className="block text-sm text-muted">Name<input name="name" autoComplete="name" required className={f} /></label>
      <label className="block text-sm text-muted">Email<input name="email" autoComplete="email" required type="email" className={f} /></label>
      <label className="block text-sm text-muted">Message<textarea name="message" required rows={4} className={`${f} resize-none`} /></label>
      <button className="rounded-full bg-fg px-6 py-3 text-sm text-bg hover:bg-accent">Open in email app</button>
      <p role="status" className={err ? "text-sm text-red-600 dark:text-red-400" : "text-sm text-accent"}>{err || (ok ? "Opening your email app…" : "")}</p>
    </form>
  );
}
