import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * `brand` matches the loan / calculator icon badges (sea → petrol gradient, soft ring).
 * `glass` is a translucent white ring for petrol/ink surfaces (mobile menu header).
 */
type RoundTone = "light" | "dark" | "brand" | "glass";
/** `default` is 52 px (carousel arrows); `md` is 48 px (badges); `sm` is 46 px (header menu toggle); `xs` is 44 px. */
type RoundSize = "default" | "md" | "sm" | "xs";

const sizes: Record<RoundSize, string> = {
  default: "size-[52px]",
  md: "size-12",
  sm: "size-[46px]",
  xs: "size-11",
};

const tones: Record<RoundTone, string> = {
  light: "bg-white text-ink shadow-float hover:bg-sand",
  dark: "bg-ink text-white shadow-float hover:bg-petrol",
  brand:
    "bg-linear-to-br from-sea to-petrol text-white shadow-[0_6px_16px_-6px_var(--color-petrol)] ring-4 ring-petrol/8 hover:from-petrol hover:to-ink",
  glass: "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20",
};

function roundClasses(tone: RoundTone, size: RoundSize, className?: string) {
  return cn(
    "grid shrink-0 cursor-pointer place-items-center rounded-full text-xl no-underline",
    sizes[size],
    "transition-[transform,background-color] duration-150 ease-out-soft hover:-translate-y-px",
    tones[tone],
    className,
  );
}

type RoundButtonProps = ComponentProps<"button"> & {
  tone?: RoundTone;
  size?: RoundSize;
  /** Accessible name; round buttons show only an icon. */
  label: string;
};

/** Circular icon button (carousel arrows, menu toggle). Size is a prop — `cn` does not merge. */
export function RoundButton({
  tone = "light",
  size = "default",
  label,
  className,
  type = "button",
  ...props
}: RoundButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={roundClasses(tone, size, className)}
      {...props}
    />
  );
}

type RoundLinkProps = ComponentProps<typeof Link> & {
  tone?: RoundTone;
  size?: RoundSize;
  label: string;
};

/** Circular icon link (card and caption arrows). */
export function RoundLink({
  tone = "light",
  size = "default",
  label,
  className,
  ...props
}: RoundLinkProps) {
  return <Link aria-label={label} className={roundClasses(tone, size, className)} {...props} />;
}
