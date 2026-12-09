"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.png";
import { links, nav, org, partner } from "@/content/site";
import { getLenis } from "./motion/lenis";
import { ArrowUpRight, CtaButton, SmartLink } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Pill bar after leaving the top; hide while scrolling down, show on the way up.
  // Direction only flips after a few px of travel, so Lenis' tiny easing
  // movements don't make the bar flicker in and out.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastY.current;
      if (Math.abs(delta) < 8) return;
      setHidden(delta > 0 && y > 300);
      lastY.current = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Mobile menu: pause smooth scroll, close on Escape.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 text-white transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-6 backdrop-blur-xl transition-[margin,height,padding,border-radius,background-color,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "mx-2 mt-2 h-16 rounded-[2rem] bg-petrol/85 pr-2 pl-4 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)] md:mx-4 md:mt-3 md:h-[72px] md:pr-3 md:pl-6"
              : "mx-0 mt-0 h-[72px] rounded-none bg-petrol/0 px-5 shadow-none md:h-[88px] md:px-10 xl:px-14"
          }`}
        >
          <Brand />

          <nav aria-label="Hlavní" className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/6 p-1 backdrop-blur-md lg:flex">
            {nav.map((item) => (
              <SmartLink
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="rounded-full px-3.5 py-3 text-[15px] text-white/80 transition-colors duration-300 hover:bg-white/10 hover:text-white xl:px-[18px] aria-[current=page]:bg-white/10 aria-[current=page]:text-white"
              >
                {item.label}
              </SmartLink>
            ))}
          </nav>

          <div className="hidden lg:block" data-magnetic>
            <SmartLink
              href={links.register}
              className="flex h-12 items-center rounded-full bg-mint px-[22px] text-[15px] font-semibold text-petrol transition-colors duration-300 hover:bg-mint-hover"
            >
              Registrace
            </SmartLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Otevřít menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex size-12 flex-col items-end justify-center gap-[7px] p-2 lg:hidden"
          >
            <span className="h-px w-7 bg-white" />
            <span className="h-px w-[18px] bg-white" />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-0 z-50 flex h-dvh max-h-dvh flex-col overflow-hidden bg-petrol text-white transition-[clip-path] duration-700 ease-out-expo lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="shrink-0 px-5 pt-[env(safe-area-inset-top)]">
          <div className="flex h-16 items-center justify-between">
          <Brand onNavigate={() => setOpen(false)} tabbable={open} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Zavřít menu"
            tabIndex={open ? 0 : -1}
            className="-mr-2 flex size-12 items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true" className="size-6">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
          </div>
        </div>

        <nav aria-label="Hlavní" className="min-h-0 flex-1 overflow-y-auto px-5">
          <div className="flex min-h-full flex-col justify-center">
          {nav.map((item, i) => (
            <SmartLink
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className={`display shrink-0 border-b border-white/12 py-[0.28em] text-[clamp(1.7rem,4.6dvh,2.75rem)] leading-none transition-[transform,opacity] duration-700 ease-out-expo ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              } ${isActive(item.href) ? "text-mint" : "text-white"}`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              {item.label.toLowerCase()}
            </SmartLink>
          ))}
          </div>
        </nav>

        <div className="flex shrink-0 flex-col gap-3 px-5 pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <SmartLink
            href={links.penwise}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className={`flex items-center justify-between gap-3 border-t border-white/12 pt-4 transition-[transform,opacity] duration-700 ease-out-expo ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: open ? "320ms" : "0ms" }}
          >
            <span className="font-vh text-[15px] leading-none tracking-[0.02em]">PENWISE</span>
            <ArrowUpRight className="size-3.5 shrink-0 text-white/55" />
          </SmartLink>

          <SmartLink
            href={links.vojtaHubne}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            aria-label={`${partner.brand} — ${partner.menuNote}`}
            className={`flex items-center justify-between gap-3 border-t border-white/12 pt-3 transition-[transform,opacity] duration-700 ease-out-expo ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: open ? "360ms" : "0ms" }}
          >
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="font-vh text-[15px] leading-none tracking-[0.02em] text-vh-gold">{partner.brand}</span>
              <span className="truncate text-[13px] text-white/50">{partner.menuNote}</span>
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 text-vh-gold/70" />
          </SmartLink>

          <div
            className={`flex items-center gap-4 text-[13px] transition-[transform,opacity] duration-700 ease-out-expo ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: open ? "400ms" : "0ms" }}
          >
            <SmartLink
              href={links.instagram}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="text-white/55 transition-colors duration-300 hover:text-white"
            >
              Instagram
            </SmartLink>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <SmartLink
              href={links.facebookGroup}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="text-white/55 transition-colors duration-300 hover:text-white"
            >
              Facebook
            </SmartLink>
          </div>

          <div className="flex flex-col gap-3">
            <CtaButton href={links.register}>Registrace do fóra</CtaButton>
            <CtaButton href={org.contact.phoneHref} tone="ghost">
              Zavolat {org.contact.phone}
            </CtaButton>
          </div>
        </div>
      </div>
    </>
  );
}

function Brand({ onNavigate, tabbable = true }: { onNavigate?: () => void; tabbable?: boolean }) {
  return (
    <Link href="/" onClick={onNavigate} tabIndex={tabbable ? 0 : -1} className="flex items-center gap-2.5 text-white md:gap-3">
      <Image src={logo} alt="" priority className="h-10 w-auto md:h-12" />
      <span className="display text-[22px] leading-none tracking-[-0.01em] md:text-2xl">{org.short}</span>
      <span className="sr-only">– domů</span>
    </Link>
  );
}
