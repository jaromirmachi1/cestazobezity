import Image from "next/image";
import logo from "@/assets/logo.png";
import { hero } from "@/content/site";
import { RouteBand, RouteList } from "./RoutePath";
import { Container, CtaButton } from "./ui";

export function Hero() {
  return (
    <section className="relative z-10 overflow-hidden rounded-b-[2rem] bg-petrol pt-[104px] pb-3 text-white md:rounded-b-[2.5rem] md:pt-[136px] md:pb-5">
      <Container>
        {/* top meta row */}
        <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4" data-intro data-intro-fade>
          <span className="label rounded-full border border-mint/40 px-3.5 py-2 text-mint">{hero.eyebrow}</span>
          <span className="label text-white/55">{hero.community}</span>
        </div>
        <div aria-hidden="true" className="mt-4 h-px origin-left bg-white/15" data-intro data-intro-line />

        {/* headline */}
        <div className="relative">
          <h1
            data-intro
            data-intro-title
            className="display pt-8 text-[16.4vw] leading-[1.02] tracking-[-0.02em] md:pt-10 md:text-[12.4vw] lg:text-[10.2vw] lg:leading-[1]"
          >
            <span className="block">{hero.titleLine1}</span>
            <span className="block lg:text-right">
              {hero.titleLine2Lead} <em className="text-mint">{hero.titleLine2Accent}</em>
            </span>
          </h1>
          <div className="pointer-events-none absolute top-[1.6vw] right-[1vw] hidden lg:block" data-parallax="0.2">
            <Image
              src={logo}
              alt=""
              priority
              sizes="12vw"
              data-intro
              data-intro-logo
              className="h-[10.5vw] w-auto"
            />
          </div>
        </div>

        {/* lead + actions */}
        <div className="mt-10 grid gap-10 pb-12 md:mt-14 md:pb-16 lg:grid-cols-12 lg:gap-x-6">
          <p data-intro data-intro-fade className="max-w-[38rem] text-[17px] leading-[1.6] text-white/80 md:text-lg lg:col-span-5 lg:text-[19px]">
            {hero.lead}
          </p>
          <div data-intro data-intro-fade className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9 lg:self-end">
            <div data-magnetic>
              <CtaButton href={hero.primaryCta.href}>{hero.primaryCta.label}</CtaButton>
            </div>
            <CtaButton href={hero.secondaryCta.href} tone="ghost" external>
              {hero.secondaryCta.label}
            </CtaButton>
          </div>
        </div>
      </Container>

      <div className="px-3 md:px-5">
        <div className="hidden lg:block">
          <RouteBand />
        </div>
        <div className="lg:hidden">
          <RouteList />
        </div>
      </div>
    </section>
  );
}
