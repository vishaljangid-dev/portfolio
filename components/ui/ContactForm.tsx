"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

const TOPICS = [
  "Project delivery",
  "Technical advisory",
  "Architecture review",
  "Something else",
];

const AREAS = [
  "Integration",
  "Permissions & audit",
  "Legacy system",
  "AI feature",
  "Not sure yet",
];

const BUDGETS = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure"];

/**
 * Ruled lines instead of boxes, so the form reads as part of the page rather
 * than a widget dropped onto it.
 */
const line =
  "w-full rounded-none border-0 border-b border-border bg-transparent px-0 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted/70 hover:border-muted focus:border-accent";

const label =
  "block font-mono text-[10px] uppercase tracking-[0.18em] text-muted";

/**
 * Single-select pill group — replaces a native <select>, which can't be styled
 * to match the ruled fields and looks like a foreign control on the page.
 * `clearable` lets optional groups be deselected.
 */
function PillGroup({
  options,
  value,
  onChange,
  clearable = false,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  clearable?: boolean;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(on && clearable ? "" : opt)}
            aria-pressed={on}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              on
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-muted hover:border-muted hover:text-foreground"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [area, setArea] = useState("");
  const [budget, setBudget] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const message = String(data.get("message") || "");

    const subject = `${topic} — ${name}${company ? ` (${company})` : ""}`;
    const body = [
      `Name: ${name}`,
      company && `Company: ${company}`,
      `About: ${topic}`,
      area && `Area: ${area}`,
      budget && `Budget: ${budget}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          Structured intake
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          ~2 min
        </span>
      </div>

      <div className="mt-9 space-y-9">
        <div className="grid gap-9 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              className={`${line} mt-1`}
            />
          </div>
          <div>
            <label htmlFor="email" className={label}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className={`${line} mt-1`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="company" className={label}>
            Company <span className="normal-case">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Where you work"
            className={`${line} mt-1`}
          />
        </div>

        <fieldset>
          <legend className={label}>What&apos;s this about?</legend>
          <PillGroup options={TOPICS} value={topic} onChange={setTopic} />
        </fieldset>

        <fieldset>
          <legend className={label}>Where does it hurt?</legend>
          <PillGroup options={AREAS} value={area} onChange={setArea} clearable />
        </fieldset>

        <div>
          <label htmlFor="message" className={label}>
            Tell me about it
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="What's the system, what's going wrong, and what does done look like?"
            className={`${line} mt-1 resize-y leading-relaxed`}
          />
        </div>

        <fieldset>
          <legend className={label}>
            Rough budget <span className="normal-case">(optional)</span>
          </legend>
          <PillGroup
            options={BUDGETS}
            value={budget}
            onChange={setBudget}
            clearable
          />
        </fieldset>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          className="group inline-flex items-baseline gap-2 text-xl font-normal tracking-tight underline decoration-border decoration-1 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
        >
          Send it
          <ArrowRight className="h-5 w-5 self-center transition-transform group-hover:translate-x-1" />
        </button>
        <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-muted">
          Opens your mail app, pre-filled
          <br />
          nothing sends until you do
        </p>
      </div>
    </form>
  );
}
