import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ---------- icons (stroke, inherit currentColor) ---------- */

type IconProps = { className?: string };

export function ArrowRight({ className = "size-[18px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className = "size-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function PhoneIcon({ className = "size-[18px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function MailIcon({ className = "size-[18px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function HeartIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  );
}

export function PersonIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </svg>
  );
}

export function CheckIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * E-mail that only ever wraps before the "@" (never mid-word):
 * "vojtech.krepindl" / "@cestazobezity.cz" on narrow screens, one line otherwise.
 */
export function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return <span className="whitespace-nowrap">{email}</span>;
  return (
    <span>
      <span className="whitespace-nowrap">{email.slice(0, at)}</span>
      <wbr />
      <span className="whitespace-nowrap">{email.slice(at)}</span>
    </span>
  );
}

/* ---------- links ---------- */

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** next/link for internal routes, plain <a> for external/mailto/tel. */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

type Tone = "dark" | "ghost";

/**
 * Pill CTA: label left, round arrow badge right.
 * Hover: a fill sweeps in from the left and the arrow slides through the badge.
 * `ghost` = outlined variant with the same layout, so both actions line up.
 */
export function CtaButton({
  href,
  children,
  tone = "dark",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  /** show ↗ instead of → */
  external?: boolean;
  className?: string;
}) {
  const colors =
    tone === "dark"
      ? "bg-mint text-petrol before:bg-mint-hover"
      : "border border-white/25 text-white before:bg-white/10";
  const badge = tone === "dark" ? "bg-petrol text-mint" : "border border-white/25 text-white";
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <SmartLink
      href={href}
      className={`group relative isolate flex min-h-14 items-center justify-between gap-6 overflow-hidden rounded-full py-2 pr-2 pl-6 text-[15px] font-semibold before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:rounded-full before:transition-transform before:duration-700 before:ease-out-expo hover:before:scale-x-100 md:min-h-[60px] ${colors} ${className}`}
    >
      <span>{children}</span>
      <span className={`relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full ${badge}`} aria-hidden="true">
        <Icon className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-7" />
        <Icon className="absolute size-4 -translate-x-7 transition-transform duration-500 ease-out-expo group-hover:translate-x-0" />
      </span>
    </SmartLink>
  );
}

/** Small text link with a growing underline and arrow. */
export function LineLink({
  href,
  children,
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <SmartLink href={href} className={`group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold ${className}`}>
      <span className="link-line pb-0.5">{children}</span>
      <span aria-hidden="true" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-0.5">
        {external ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5" />}
      </span>
    </SmartLink>
  );
}

/* ---------- layout + type helpers ---------- */

/** Full-bleed with fluid side gutters. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`w-full px-5 md:px-10 xl:px-14 ${className}`}>{children}</div>;
}

export function Label({ children, className = "text-teal" }: { children: ReactNode; className?: string }) {
  return <span className={`label ${className}`}>{children}</span>;
}
