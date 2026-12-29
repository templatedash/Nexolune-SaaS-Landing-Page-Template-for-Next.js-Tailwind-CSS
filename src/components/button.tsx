import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "lime" | "dark" | "ghost";

const styles: Record<Variant, string> = {
  lime: "bg-lime text-ink hover:bg-[#d6f78a]",
  dark: "bg-forest text-cream hover:bg-forest-2",
  ghost: "text-ink ring-1 ring-inset ring-ink/20 hover:bg-ink hover:text-cream",
};

export function Button({
  variant = "dark",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
