"use client";

import { useEffect, useState } from "react";

const NEEDS = [
  "Softy / ice-cream premix",
  "Bakery premixes & improvers",
  "Beverage premixes",
  "Dessert & confectionery premixes",
  "Contract / private-label manufacturing",
  "Something else",
];

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [need, setNeed] = useState(NEEDS[0]);

  /* The "What are you making?" chapter pre-fills this select */
  useEffect(() => {
    function onNeed(e: Event) {
      const value = (e as CustomEvent<string>).detail;
      if (NEEDS.includes(value)) setNeed(value);
    }
    window.addEventListener("vintop:need", onNeed);
    return () => window.removeEventListener("vintop:need", onNeed);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const need = String(data.get("need") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const subject = `Enquiry: ${need} — ${company || name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company || "—"}`,
      `Phone: ${phone}`,
      `Looking for: ${need}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:sales@vintop.co.in?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex min-w-0 flex-col gap-1.5">
          <span className="text-sm font-semibold">Your name</span>
          <input
            name="name"
            required
            autoComplete="name"
            className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-ink placeholder:text-soft focus-visible:border-accent"
            placeholder="Anita Rao"
          />
        </label>
        <label className="flex min-w-0 flex-col gap-1.5">
          <span className="text-sm font-semibold">Company</span>
          <input
            name="company"
            autoComplete="organization"
            className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-ink placeholder:text-soft focus-visible:border-accent"
            placeholder="Sunrise Bakers"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex min-w-0 flex-col gap-1.5">
          <span className="text-sm font-semibold">Phone</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-ink placeholder:text-soft focus-visible:border-accent"
            placeholder="+91 98XXX XXXXX"
          />
        </label>
        <label className="flex min-w-0 flex-col gap-1.5">
          <span className="text-sm font-semibold">What do you need?</span>
          <select
            name="need"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            className="w-full min-w-0 rounded-lg border border-line bg-bg px-3.5 py-2.5 text-ink focus-visible:border-accent"
          >
            {NEEDS.map((need) => (
              <option key={need}>{need}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">Anything else?</span>
        <textarea
          name="message"
          rows={3}
          className="rounded-lg border border-line bg-bg px-3.5 py-2.5 text-ink placeholder:text-soft focus-visible:border-accent"
          placeholder="Volumes, flavours, timelines — whatever helps us respond faster."
        />
      </label>

      <button
        type="submit"
        className="mt-1 rounded-full bg-brand px-6 py-3 text-base font-semibold text-on-brand transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
      >
        Send enquiry
      </button>

      <p aria-live="polite" className="min-h-5 text-sm text-soft">
        {sent
          ? "Your email app should open with the enquiry drafted. If it doesn't, write to sales@vintop.co.in directly."
          : "Submitting opens your email app with the enquiry pre-filled — nothing is sent behind your back."}
      </p>
    </form>
  );
}
