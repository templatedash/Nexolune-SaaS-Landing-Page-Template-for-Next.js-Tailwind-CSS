// Hand-drawn inline SVG icons — original to this template, no icon pack required.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Brand mark: two overlapping rounded leaves. */
export const LogoMark = (p: P) => (
  <svg {...base} viewBox="0 0 32 32" stroke="none" {...p}>
    <path d="M6 26C6 14.95 14.95 6 26 6c0 11.05-8.95 20-20 20z" fill="currentColor" />
    <path d="M6 26c0-6.6 5.4-12 12-12" stroke="var(--color-lime)" strokeWidth="2.6" strokeLinecap="round" fill="none" />
  </svg>
);

export const Arrow = (p: P) => (
  <svg {...base} {...p}><path d="M7 17L17 7M9 7h8v8" /></svg>
);
export const Check = (p: P) => (
  <svg {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const Menu = (p: P) => (
  <svg {...base} {...p}><path d="M4 8h16M4 16h16" /></svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Clock = (p: P) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const Mail = (p: P) => (
  <svg {...base} {...p}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4 7l8 6 8-6" /></svg>
);
export const Filter = (p: P) => (
  <svg {...base} {...p}><path d="M4 5h16l-6 7.5V19l-4-2v-4.5L4 5z" /></svg>
);
