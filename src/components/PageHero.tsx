import Image from "next/image";
import type { ReactNode } from "react";
import logo from "@/assets/logo.png";
import { Container } from "./ui";

/** Petrol, rounded-bottom hero shared by subpages. Same motion hooks as the homepage hero. */
export function PageHero({
  label,
  titleLead,
  titleAccent,
  lead,
  children,
}: {
  label: string;
  titleLead: string;
  titleAccent: string;
  lead: string;
  /** optional row under the lead (actions, meta) */
  children?: ReactNode;
}) {
  return (
    <section className="relative z-10 overflow-hidden rounded-b-[2rem] bg-petrol pt-[104px] text-white md:rounded-b-[2.5rem] md:pt-[136px]">
      <div className="pointer-events-none absolute top-[120px] right-[3vw] hidden lg:block" data-parallax="0.25">
        <Image src={logo} alt="" priority sizes="10vw" data-intro data-intro-logo className="h-[22vw] max-h-[420px] w-auto opacity-90" />
      </div>
      <Container className="relative pb-14 md:pb-20">
        <div data-intro data-intro-fade>
          <span className="label rounded-full border border-mint/40 px-3.5 py-2 text-mint">{label}</span>
        </div>
        <h1
          data-intro
          data-intro-title
          className="display mt-8 max-w-[14ch] text-[13.6vw] leading-[1.02] tracking-[-0.02em] md:mt-10 md:text-[9.2vw] lg:max-w-[16ch] lg:text-[6.8vw] lg:leading-[1]"
        >
          {titleLead} <em className="text-mint">{titleAccent}</em>
        </h1>
        <div aria-hidden="true" className="mt-10 h-px origin-left bg-white/15 md:mt-14" data-intro data-intro-line />
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-x-6">
          <p data-intro data-intro-fade className="max-w-[40rem] text-[17px] leading-[1.6] text-white/80 md:text-lg lg:col-span-6 lg:text-[19px]">
            {lead}
          </p>
          {children && (
            <div data-intro data-intro-fade className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9 lg:self-end">
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Light content area that sits under a rounded hero and rounds off above the footer. */
export function PaperBody({ children }: { children: ReactNode }) {
  return <div className="relative z-[5] -mt-10 rounded-b-[2rem] bg-paper pt-10 md:rounded-b-[2.5rem]">{children}</div>;
}
