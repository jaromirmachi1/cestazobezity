import Image from "next/image";
import logo from "@/assets/logo.png";
import bookPhoto from "@/assets/kniha-cesta-z-obezity.jpg";
import vojta from "@/assets/vojta-pred-po.jpg";
import { about, book, community, founder, links, org, partner, penwise, services, whyEarly } from "@/content/site";
import { ArrowUpRight, CheckIcon, Container, EmailText, CtaButton, HeartIcon, Label, MailIcon, PersonIcon, PhoneIcon, SmartLink } from "./ui";

const num = (i: number) => String(i + 1).padStart(2, "0");

/* ---------- O spolku: statement ---------- */

export function About() {
  return (
    <section id="o-spolku" className="-mt-8 scroll-mt-6 bg-paper pt-8 md:-mt-10 md:pt-10">
      <Container className="grid gap-8 pt-24 pb-20 md:pt-36 md:pb-32 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-3">
          <Label>{about.eyebrow}</Label>
        </div>
        <div className="flex flex-col gap-10 lg:col-span-9">
          <h2 data-split="words" className="display text-[clamp(2.75rem,7.4vw,8rem)] leading-[1] text-petrol">
            {about.titleLead} <em className="text-teal">{about.titleAccent}</em>
          </h2>
          <p data-scrub-words className="max-w-[46rem] text-xl leading-[1.5] text-petrol md:text-[28px] md:leading-[1.4]">
            {about.text}
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Kniha ---------- */

export function Book() {
  return (
    <section id="kniha" aria-labelledby="book-title" className="scroll-mt-28 bg-paper px-3 pb-16 md:px-5 md:pb-28">
      <div className="grid gap-3 rounded-[2rem] border border-line bg-white p-2.5 md:rounded-[2.5rem] md:p-4 lg:grid-cols-2 lg:gap-4">
        {/* real book photo */}
        <div data-clip-reveal className="group/book relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-paper md:rounded-[2rem] lg:aspect-auto lg:min-h-[640px]">
          <div data-clip-img className="absolute inset-0">
            <Image
              src={bookPhoto}
              alt={book.photoAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover object-[60%_45%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/book:scale-[1.03]"
            />
          </div>
          <span className="absolute bottom-4 left-4 rounded-full bg-petrol px-4 py-2.5 text-sm font-semibold text-white md:bottom-6 md:left-6">
            {book.photoTag}
          </span>
        </div>

        {/* copy */}
        <div className="flex flex-col justify-center gap-7 px-3 pt-6 pb-4 md:px-8 md:py-10 xl:px-12">
          <Label>{book.label}</Label>
          <h2 id="book-title" data-split="words" className="display text-[clamp(2.6rem,5vw,5.5rem)] leading-[1] text-petrol">
            {book.titleLead} <em className="text-teal">{book.titleAccent}</em>
          </h2>
          <p data-reveal className="max-w-[30rem] text-lg leading-[1.55] text-muted">
            {book.subtitle}
          </p>
          <ul data-stagger className="flex flex-col gap-3">
            {book.points.map((pt) => (
              <li key={pt} className="flex items-center gap-3.5 text-[17px] text-ink">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-mint/20 text-teal">
                  <CheckIcon />
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <div data-reveal className="flex max-w-[30rem] flex-col gap-4 pt-2">
            <div data-magnetic>
              <CtaButton href={links.bookDonation} external>
                {book.cta}
              </CtaButton>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 px-2">
              {book.prices.map((p) => (
                <span key={p.country} className="flex items-baseline gap-2">
                  <span className="label text-muted">{p.country}</span>
                  <span className="display text-3xl leading-none text-petrol">{p.value}</span>
                </span>
              ))}
            </div>
            <span className="px-2 text-sm text-muted">{book.note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Zakladatel ---------- */

export function Founder() {
  const { projects } = founder;
  return (
    <section aria-labelledby="founder-title" className="bg-paper px-3 pb-16 md:px-5 md:pb-28">
      <div className="grid gap-3 rounded-[2rem] border border-line bg-white p-2.5 md:rounded-[2.5rem] md:p-4 lg:grid-cols-2 lg:gap-4">
        {/* photo: full-bleed half */}
        <div data-clip-reveal className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-petrol md:rounded-[2rem] lg:sticky lg:top-24 lg:self-start">
          <div data-clip-img className="absolute inset-0">
            <Image src={vojta} alt={founder.photoAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" placeholder="blur" className="object-cover object-[50%_30%]" />
          </div>
          <span className="label absolute top-4 left-4 rounded-full bg-vh-black/70 px-3 py-2 text-white backdrop-blur-sm md:top-6 md:left-6">dřív</span>
          <span className="label absolute top-4 left-[calc(50%+16px)] rounded-full bg-vh-black/70 px-3 py-2 text-white backdrop-blur-sm md:top-6 md:left-[calc(50%+24px)]">dnes</span>
          <span className="absolute bottom-4 left-4 rounded-full bg-mint px-4 py-2.5 text-sm font-semibold text-petrol md:bottom-6 md:left-6">{founder.photoTag}</span>
        </div>

        {/* story */}
        <div className="flex min-w-0 flex-col gap-7 px-3 pt-6 pb-3 md:gap-8 md:px-8 md:pt-10 md:pb-4 xl:px-12">
          <Label>{founder.eyebrow}</Label>
          <h2 id="founder-title" data-split="words" className="display text-[clamp(2.6rem,5.2vw,5.5rem)] leading-[1] text-petrol">
            {founder.titleLead} <em className="text-teal">{founder.titleAccent}</em>
          </h2>
          <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
            <span className="display text-[clamp(3.5rem,16vw,6rem)] leading-[0.85] whitespace-nowrap text-teal lg:text-[clamp(5rem,10vw,10rem)]">
              −<span data-counter="61">61</span> kg
            </span>
            <span className="label pb-3 text-muted">{founder.resultNote}</span>
          </div>
          <p data-reveal className="max-w-[36rem] text-lg leading-[1.6] text-muted">
            {founder.text}
          </p>

          {/* two projects */}
          <div className="mt-auto grid gap-2.5 sm:grid-cols-2 md:gap-3">
            <div className="flex flex-col gap-3 rounded-[1.5rem] bg-petrol p-6 text-white md:p-7">
              <HeartIcon className="size-6 text-mint" />
              <span className="display text-[32px] leading-none">{projects.spolek.title}</span>
              <span className="text-[15px] leading-normal text-white/75">{projects.spolek.text}</span>
              <span className="label mt-auto pt-3 text-mint">{projects.spolek.label}</span>
            </div>
            <SmartLink
              href={links.vojtaHubne}
              className="group relative isolate flex flex-col gap-3 overflow-hidden rounded-[1.5rem] border border-line bg-paper p-6 before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-vh-black before:transition-transform before:duration-700 before:ease-out-expo hover:border-vh-black hover:before:scale-y-100 md:p-7"
            >
              <PersonIcon className="size-6 text-vh-gold-dark transition-colors duration-500 group-hover:text-vh-gold" />
              <span className="font-vh text-[38px] leading-[0.9] tracking-[0.02em] text-vh-black transition-colors duration-500 group-hover:text-vh-gold">
                {projects.vojtaHubne.title}
              </span>
              <span className="text-[15px] leading-normal text-muted transition-colors duration-500 group-hover:text-white/75">
                {projects.vojtaHubne.text}
              </span>
              <span className="label mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3 text-muted transition-colors duration-500 group-hover:text-vh-gold">
                {projects.vojtaHubne.label}
                <span className="flex items-center gap-2 whitespace-nowrap">
                  {projects.vojtaHubne.cta}
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Co děláme: pinned horizontal scroll on desktop ---------- */

export function Services() {
  // GSAP wraps the pinned section in a pin-spacer, so it must not be a direct
  // React child of <main> — otherwise route changes fail to remove it.
  return (
    <div>
    <section data-hscroll aria-labelledby="services-title" className="overflow-hidden bg-paper lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
      <Container className="flex items-end justify-between gap-6 pt-10 pb-8 md:pt-16 md:pb-10 lg:pt-0">
        <h2 id="services-title" data-split="words" className="display text-[clamp(3rem,8vw,8.5rem)] leading-[0.95] text-petrol">
          {services.title}
        </h2>
        <span className="label hidden pb-4 text-muted md:block">
          {services.note} · 01—0{services.items.length}
        </span>
      </Container>

      <div className="lg:pl-14">
        <ul data-hscroll-track className="flex flex-col gap-2.5 px-3 md:px-5 lg:w-max lg:flex-row lg:gap-4 lg:px-0">
          {services.items.map((item, i) => (
            <li
              key={item.title}
              className="group relative isolate overflow-hidden rounded-[1.75rem] border border-line bg-white transition-[border-color,transform] duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-[inherit] before:bg-petrol before:transition-transform before:duration-700 before:ease-out-expo hover:border-petrol hover:before:scale-y-100 lg:h-[56svh] lg:w-[max(28vw,360px)] lg:rounded-[2rem] lg:hover:-translate-y-2"
            >
              <div className="flex h-full gap-5 p-6 md:p-8 lg:flex-col lg:justify-between lg:p-10">
                <span className="display text-[44px] leading-none text-teal transition-colors duration-500 group-hover:text-mint lg:text-[clamp(4rem,6vw,7rem)]">
                  {num(i)}
                </span>
                <div className="flex flex-col gap-2 lg:gap-3">
                  <h3 className="display text-[30px] leading-[1.05] text-petrol transition-colors duration-500 group-hover:text-white lg:text-[clamp(2rem,2.6vw,2.75rem)]">
                    {item.title.toLowerCase()}
                  </h3>
                  <p className="max-w-[26rem] text-[15px] leading-normal text-muted transition-colors duration-500 group-hover:text-white/75 lg:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
          {/* end spacer so the last card can scroll fully into view */}
          <li aria-hidden="true" className="hidden lg:block lg:w-10" />
        </ul>
      </div>
    </section>
    </div>
  );
}

/* ---------- Proč léčit včas + marquee ---------- */

export function WhyEarly() {
  const items = whyEarly.conditions;
  return (
    <section aria-labelledby="why-title" className="bg-paper">
      <Container className="grid gap-10 pt-24 pb-14 md:pt-36 lg:grid-cols-12 lg:gap-x-6">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <Label>{whyEarly.eyebrow}</Label>
          <h2 id="why-title" data-split="words" className="display text-[clamp(2.6rem,6vw,6.5rem)] leading-[1] text-petrol">
            {whyEarly.title}
          </h2>
          <p data-reveal className="max-w-[34rem] text-lg leading-[1.6] text-muted">
            {whyEarly.text}
          </p>
        </div>
        <div data-reveal className="flex flex-col justify-between gap-10 rounded-[1.75rem] bg-teal p-8 text-white md:rounded-[2rem] md:p-10 lg:col-span-5">
          <Label className="text-white/80">{whyEarly.callout.eyebrow}</Label>
          <p className="display text-[clamp(2rem,3vw,3.25rem)] leading-[1.05] tracking-[-0.01em]">{whyEarly.callout.text}</p>
        </div>
      </Container>

      {/* conditions marquee */}
      <div className="mx-3 overflow-hidden rounded-[1.75rem] border border-line bg-white py-6 md:mx-5 md:rounded-[2rem] md:py-8">
        <ul className="sr-only">
          {items.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div aria-hidden="true" className="flex w-max animate-marquee" style={{ ["--marquee-duration" as string]: "38s" }}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {items.map((c) => (
                <span key={c} className="display flex items-center text-[clamp(2.5rem,6vw,6rem)] leading-none whitespace-nowrap text-petrol">
                  <span className="px-[0.35em]">{c}</span>
                  <span className="text-[0.5em] text-mint">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Penwise: private GLP-1 diary ---------- */

export function Penwise() {
  return (
    <section aria-labelledby="penwise-title" className="scroll-mt-28 bg-paper px-3 pb-2 md:px-5">
      <div className="flex flex-col gap-6 rounded-[1.75rem] border border-line bg-white px-6 py-8 md:flex-row md:items-end md:justify-between md:gap-10 md:rounded-[2rem] md:px-12 md:py-10">
        <div className="flex max-w-[40rem] flex-col gap-3">
          <h2 id="penwise-title" className="font-vh text-[clamp(2.4rem,4vw,3.2rem)] leading-[0.85] tracking-[0.01em] text-petrol">
            {penwise.title}
          </h2>
          <p className="text-[17px] leading-[1.55] text-muted">{penwise.text}</p>
          <p className="text-sm text-muted">{penwise.note}</p>
        </div>
        <div data-magnetic className="w-full shrink-0 md:w-auto">
          <CtaButton href={links.penwise} external>
            {penwise.cta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

/* ---------- Partner: 5 Kč z každého produktu ---------- */

export function Partner() {
  // Whole band links to the e-shop; layout: [VOJTA HUBNE × cesta z obezity] | [5 Kč z každého produktu v objednávce]
  return (
    <section aria-label="Partner spolku Vojta Hubne" className="bg-paper px-3 py-10 md:px-5 md:py-16">
      <SmartLink
        href={links.vojtaHubne}
        aria-label={`${partner.amount} ${partner.headline} na ${partner.linkLabel} jde ${partner.text}`}
        className="group relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-[1.75rem] bg-petrol px-6 py-10 text-white transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 md:flex-row md:justify-between md:gap-10 md:rounded-[2rem] md:px-12 md:py-12 lg:px-16"
      >
        <span aria-hidden="true" className="absolute -top-1/2 -right-[10%] -z-10 size-[60%] rounded-full bg-mint/10 blur-3xl transition-opacity duration-700 group-hover:bg-mint/20" />

        {/* lockup */}
        <span className="flex items-center gap-5 md:gap-7">
          <span className="font-vh text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.85] tracking-[0.01em] text-vh-gold">
            VOJTA
            <br />
            HUBNE
          </span>
          <span aria-hidden="true" className="display text-3xl leading-none text-white/50 md:text-4xl">×</span>
          <span className="flex items-center gap-3">
            <Image src={logo} alt="" sizes="32px" className="h-14 w-auto md:h-[72px]" />
            <span className="display text-[clamp(2rem,3.4vw,2.9rem)] leading-[0.95]">
              cesta
              <br />
              <span className="whitespace-nowrap">z obezity</span>
            </span>
          </span>
        </span>

        {/* divider */}
        <span aria-hidden="true" className="h-px w-full max-w-[16rem] bg-white/20 md:h-24 md:w-px md:max-w-none" />

        {/* message */}
        <span className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
          <span className="display text-[clamp(2rem,3.4vw,3rem)] leading-[1] text-balance">
            <span className="whitespace-nowrap text-mint">{partner.amount}</span> {partner.headline}
          </span>
          <span className="text-[15px] text-white/70 md:text-base">{partner.text}</span>
          {partner.donatedSoFar && <span className="label mt-1 text-white/50">Zatím darováno {partner.donatedSoFar}</span>}
          <span className="label mt-2 flex items-center gap-2 text-vh-gold/80 transition-colors duration-500 group-hover:text-vh-gold">
            {partner.linkLabel}
            <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </span>
      </SmartLink>
    </section>
  );
}

/* ---------- Komunita ---------- */

export function Community() {
  return (
    <section aria-labelledby="community-title" className="bg-paper px-3 md:px-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-petrol text-white md:rounded-[2.5rem]">
      <div className="pointer-events-none absolute -right-[6vw] bottom-[-8vw] h-[70vw] opacity-90 md:h-[48vw] lg:right-[4vw]" data-parallax="0.18">
        <Image src={logo} alt="" sizes="30vw" className="h-full w-auto" />
      </div>
      <Container className="relative grid gap-10 pt-16 pb-[60vw] md:pt-28 md:pb-28 lg:grid-cols-12 lg:px-14">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <h2 id="community-title" data-split="words" className="display text-[clamp(3.5rem,10vw,11rem)] leading-[0.95]">
            {community.titleLead} <em className="text-mint">{community.titleAccent}</em>
          </h2>
          <p data-reveal className="max-w-[32rem] text-lg leading-[1.6] text-white/80">
            {community.text}
          </p>
          <div data-reveal className="flex max-w-[26rem] flex-col gap-3">
            <div data-magnetic>
              <CtaButton href={community.primaryCta.href}>{community.primaryCta.label}</CtaButton>
            </div>
            <CtaButton href={community.secondaryCta.href} tone="ghost" external>
              {community.secondaryCta.label}
            </CtaButton>
          </div>
        </div>
      </Container>
      </div>
    </section>
  );
}

/* ---------- Kontakt: big hover rows ---------- */

export function ContactRows({ className = "" }: { className?: string }) {
  const rows = [
    { label: "telefon", value: <span className="whitespace-nowrap">{org.contact.phone}</span>, href: org.contact.phoneHref, Icon: PhoneIcon },
    { label: "e-mail", value: <EmailText email={org.contact.email} />, href: `mailto:${org.contact.email}`, Icon: MailIcon },
  ];
  return (
    <ul data-stagger className={`flex flex-col gap-2.5 lg:gap-3 ${className}`}>
      {rows.map(({ label, value, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            className="group relative isolate flex items-center gap-5 overflow-hidden rounded-[1.5rem] border border-line bg-white px-5 py-5 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:rounded-[inherit] before:bg-petrol before:transition-transform before:duration-700 before:ease-out-expo hover:border-petrol hover:before:scale-x-100 md:rounded-[2rem] md:px-8 md:py-7"
          >
            <Icon className="size-5 shrink-0 text-teal transition-[color,transform] duration-500 group-hover:translate-x-4 group-hover:text-mint" />
            <span className="label hidden w-20 shrink-0 text-muted transition-colors duration-500 group-hover:text-white/60 sm:inline">{label}</span>
            <span className="display min-w-0 text-[clamp(1.3rem,5.4vw,3.25rem)] leading-[1.1] text-petrol transition-colors duration-500 group-hover:text-white md:text-[clamp(1.5rem,3.4vw,3.25rem)]">
              {value}
            </span>
            <ArrowUpRight className="ml-auto size-5 shrink-0 text-petrol transition-[color,transform] duration-500 group-hover:-translate-x-4 group-hover:text-mint" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Contact() {
  return (
    <section id="kontakt" aria-labelledby="contact-title" className="relative z-10 scroll-mt-6 rounded-b-[2rem] bg-paper md:rounded-b-[2.5rem]">
      <Container className="grid gap-8 pt-20 pb-24 md:pt-28 md:pb-32 lg:grid-cols-12 lg:gap-x-6">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <Label>kontakt</Label>
          <h2 id="contact-title" data-split="words" className="display text-[clamp(2.6rem,4.5vw,4.5rem)] leading-[1] text-petrol">
            {org.contact.name}
          </h2>
          <span className="text-muted">{org.name}</span>
        </div>
        <ContactRows className="lg:col-span-8" />
      </Container>
    </section>
  );
}
