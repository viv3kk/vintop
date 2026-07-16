"use client";

import { useSyncExternalStore } from "react";

type ThemeName = "daylight" | "factory";
type TypeName = "archivo" | "anton" | "young" | "mono";

const THEMES: { value: ThemeName; label: string; hint: string }[] = [
  { value: "daylight", label: "Daylight", hint: "White, raspberry-forward" },
  { value: "factory", label: "Factory", hint: "Dark, low-light industrial" },
];

const TYPES: { value: TypeName; label: string; hint: string }[] = [
  { value: "archivo", label: "Archivo", hint: "Industrial signage — expanded grotesque" },
  { value: "anton", label: "Anton", hint: "Condensed poster caps + humanist body" },
  { value: "young", label: "Serif", hint: "Young Serif display — food heritage warmth" },
  { value: "mono", label: "Mono", hint: "Archivo + Spline Sans Mono spec data" },
];

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getTheme(): ThemeName {
  return document.documentElement.dataset.theme === "daylight"
    ? "daylight"
    : "factory";
}

function getType(): TypeName {
  const value = document.documentElement.dataset.type;
  return value === "anton" || value === "young" || value === "mono"
    ? value
    : "archivo";
}

function applyTheme(next: ThemeName) {
  if (next === "daylight") {
    document.documentElement.dataset.theme = "daylight";
  } else {
    delete document.documentElement.dataset.theme;
  }
  try {
    localStorage.setItem("vintop-theme", next);
  } catch {
    /* private browsing: applies for this visit only */
  }
  listeners.forEach((listener) => listener());
}

function applyType(next: TypeName) {
  if (next === "archivo") {
    delete document.documentElement.dataset.type;
  } else {
    document.documentElement.dataset.type = next;
  }
  try {
    localStorage.setItem("vintop-type", next);
  } catch {
    /* private browsing: applies for this visit only */
  }
  listeners.forEach((listener) => listener());
}

function Row<T extends string>({
  label,
  options,
  active,
  onPick,
}: {
  label: string;
  options: { value: T; label: string; hint: string }[];
  active: T;
  onPick: (value: T) => void;
}) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={label}>
      <span className="w-11 pl-2 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-soft">
        {label}
      </span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onPick(option.value)}
          aria-pressed={active === option.value}
          title={option.hint}
          className={`rounded-full px-2.5 py-1.5 text-[0.75rem] font-semibold transition-colors duration-200 ${
            active === option.value
              ? "bg-brand text-on-brand"
              : "text-soft hover:text-ink"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function ThemeWidget() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "factory" as const);
  const type = useSyncExternalStore(subscribe, getType, () => "archivo" as const);

  return (
    <div className="fixed bottom-5 right-5 z-(--z-toast) flex flex-col gap-0.5 rounded-2xl border border-line bg-bg p-1.5 shadow-lg shadow-black/10">
      <Row label="Theme" options={THEMES} active={theme} onPick={applyTheme} />
      <Row label="Type" options={TYPES} active={type} onPick={applyType} />
    </div>
  );
}
