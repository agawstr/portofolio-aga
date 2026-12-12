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
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || msg.length < 10) { setErr("Isi nama, email valid, dan pesan (min. 10 karakter)."); setOk(false); return; }
    if (!profile.email) { setErr("Alamat email tujuan belum diatur di src/data/profile.ts."); return; }
    setErr(""); setOk(true);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Message from " + name)}&body=${encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")")}`;
  };
  const f = "w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent";
  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <label className="block text-sm text-muted">Name<input name="name" className={f} /></label>
      <label className="block text-sm text-muted">Email<input name="email" type="email" className={f} /></label>
      <label className="block text-sm text-muted">Message<textarea name="message" rows={4} className={f} /></label>
      <button className="rounded-full bg-fg px-6 py-3 text-sm text-bg hover:bg-accent">Open in email app</button>
      <p role="status" className={err ? "text-sm text-red-600" : "text-sm text-accent"}>{err || (ok ? "Membuka aplikasi email Anda…" : "")}</p>
    </form>
  );
}
