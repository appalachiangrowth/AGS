import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_8px_24px_-8px_rgb(91_76_255/0.6)] hover:bg-brand-600 hover:shadow-[0_12px_32px_-8px_rgb(91_76_255/0.7)]",
  outline: "border border-brand/40 text-brand bg-white/70 backdrop-blur hover:border-brand hover:bg-white",
  ghost: "text-ink hover:bg-ink/5",
  light: "bg-white text-ink hover:bg-white/90 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.35)]",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = false,
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-5 text-[15px]", lg: "h-13 px-7 text-base" };
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-all duration-300 ${sizes[size]} ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
          <path d="M1 7h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
          <path d="M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Link>
  );
}
