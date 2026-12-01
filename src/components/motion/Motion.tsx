"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLenis } from "./lenis";
import { setLenis } from "./lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * All page motion in one place, driven by data attributes in server components:
 *
 *  data-intro                 hidden until the hero intro reveals it
 *  data-intro-title           hero headline: words rise in
 *  data-split="words"         heading words rise in on scroll
 *  data-scrub-words           paragraph words go from dim to full while scrolling
 *  data-reveal                fade + rise on scroll
 *  data-stagger               direct children fade + rise one after another
 *  data-parallax="0.15"       moves against scroll (fraction of its height)
 *  data-clip-reveal           wipes open from the bottom; inner [data-clip-img] scales down
 *  data-counter="61"          counts up from 0 once in view
 *  data-route / -clip / -stop route path draws with scroll, stops pop in
 *  data-rail-fill             mobile route rail fills with scroll
 *  data-hscroll / -track      pinned horizontal scroll (desktop)
 *  data-magnetic              element follows the cursor slightly (fine pointers)
 *
 * Everything is skipped under prefers-reduced-motion.
 */
export function Motion() {
  const pathname = usePathname();

  /* Lenis lives for the whole session. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("motion");
      return;
    }
    /* ---------- smooth scroll ---------- */
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // anchor links go through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -20 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  /* Animations are rebuilt for every page (client navigation swaps the DOM). */
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("motion");
      return;
    }
    getLenis()?.scrollTo(0, { immediate: true });
    let ctx: gsap.Context | undefined;
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    // Wait for fonts (SplitText measures text) and two frames so hydration has settled.
    const ready = document.fonts.ready.then(
      () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
    );
    ready.then(() => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        /* ---------- hero intro ---------- */
        const intro = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
        gsap.set("[data-intro]", { autoAlpha: 1 });
        root.classList.remove("motion");

        const title = document.querySelector<HTMLElement>("[data-intro-title]");
        if (title) {
          const split = SplitText.create(title, { type: "words" });
          intro.from(split.words, { yPercent: 70, autoAlpha: 0, rotate: 3, duration: 1.5, stagger: 0.07 }, 0);
        }
        intro.from("[data-intro-fade]", { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 0.35);
        intro.from("[data-intro-logo]", { clipPath: "inset(100% 0% 0% 0%)", y: 40, duration: 1.8 }, 0.2);
        intro.from("[data-intro-line]", { scaleX: 0, transformOrigin: "left center", duration: 1.6 }, 0.5);

        /* ---------- headings: words rise ---------- */
        gsap.utils.toArray<HTMLElement>('[data-split="words"]').forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.from(split.words, {
            yPercent: 60,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        /* ---------- paragraph: words light up with scroll ---------- */
        gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });

        /* ---------- simple reveals ---------- */
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 50,
            autoAlpha: 0,
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
          gsap.from(el.children, {
            y: 50,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        /* ---------- parallax ---------- */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || "0.15");
          gsap.to(el, {
            yPercent: -amount * 100,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        /* ---------- image wipe ---------- */
        gsap.utils.toArray<HTMLElement>("[data-clip-reveal]").forEach((el) => {
          const img = el.querySelector("[data-clip-img]");
          gsap.from(el, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.1, yPercent: -2.5 },
              {
                scale: 1.02,
                yPercent: 2.5,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        });

        /* ---------- counters ---------- */
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          const target = parseFloat(el.dataset.counter || "0");
          const obj = { v: 0 };
          el.textContent = "0";
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = Math.round(obj.v).toLocaleString("cs-CZ");
            },
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        /* ---------- route: desktop band ---------- */
        const band = document.querySelector<HTMLElement>("[data-route]");
        if (band) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: band, start: "top 85%", end: "bottom 55%", scrub: 0.8 },
          });
          tl.fromTo("[data-route-clip]", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", ease: "none", duration: 1 }, 0);
          gsap.utils.toArray<HTMLElement>("[data-route-stop]").forEach((stop, i, all) => {
            tl.from(stop, { scale: 0, duration: 0.12, ease: "back.out(3)" }, (i / all.length) * 0.9 + 0.05);
          });
          gsap.from("[data-route-item]", {
            y: 30,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: band, start: "top 80%", once: true },
          });
        }

        /* ---------- route: mobile rail ---------- */
        gsap.utils.toArray<HTMLElement>("[data-rail-fill]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
            },
          );
        });
      });

      /* ---------- desktop-only ---------- */
      mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        // pinned horizontal scroll
        gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((section) => {
          const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
          if (!track) return;
          const distance = () => track.scrollWidth - window.innerWidth;
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      // magnetic elements (mouse / trackpad only)
      if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
      }

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      mm?.revert();
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
