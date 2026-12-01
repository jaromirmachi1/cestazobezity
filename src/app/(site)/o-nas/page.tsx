import type { Metadata } from "next";
import Image from "next/image";
import logo from "@/assets/logo.png";
import vojta from "@/assets/vojta-pred-po.jpg";
import { PageHero, PaperBody } from "@/components/PageHero";
import { Community } from "@/components/Sections";
import { Container, CtaButton, EmailText, Label, MailIcon } from "@/components/ui";
import { aboutPage, links, org } from "@/content/site";

export const metadata: Metadata = {
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  alternates: { canonical: "/o-nas" },
};

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function AboutPage() {
  const { hero, mission, vision, values, story, timeline, team } = aboutPage;

  return (
    <>
      <PageHero label={hero.label} titleLead={hero.titleLead} titleAccent={hero.titleAccent} lead={hero.lead}>
        <div data-magnetic>
          <CtaButton href={links.facebookGroup} external>
            Facebooková skupina
          </CtaButton>
        </div>
        <CtaButton href={links.forum} tone="ghost" external>
          Diskuzní fórum
        </CtaButton>
      </PageHero>

      <PaperBody>
        {/* mission + vision */}
        <section aria-label="Mise a vize" className="px-3 pt-16 md:px-5 md:pt-28">
          <div className="grid gap-3 md:gap-4 lg:grid-cols-2">
            <article data-reveal className="flex min-h-[420px] flex-col justify-between gap-10 rounded-[2rem] bg-petrol p-8 text-white md:rounded-[2.5rem] md:p-12">
              <Label className="text-mint">{mission.label}</Label>
              <p className="display text-[clamp(1.9rem,3vw,3.25rem)] leading-[1.1] tracking-[-0.015em]">{mission.text}</p>
            </article>
            <article data-reveal className="flex min-h-[420px] flex-col justify-between gap-10 rounded-[2rem] border border-line bg-white p-8 md:rounded-[2.5rem] md:p-12">
              <Label>{vision.label}</Label>
              <p className="display text-[clamp(1.9rem,3vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-petrol">{vision.text}</p>
            </article>
          </div>
        </section>

        {/* values */}
        <section aria-labelledby="values-title" className="pt-24 md:pt-36">
          <Container className="pb-8 md:pb-10">
            <h2 id="values-title" data-split="words" className="display text-[clamp(3rem,8vw,8.5rem)] leading-[0.95] text-petrol">
              {values.title}
            </h2>
          </Container>
          <ul data-stagger className="grid gap-2.5 px-3 sm:grid-cols-2 md:gap-4 md:px-5 xl:grid-cols-4">
            {values.items.map((v, i) => (
              <li
                key={v.title}
                className="group relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] md:min-h-[300px] border border-line bg-white p-7 transition-[border-color,transform] duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-[inherit] before:bg-teal before:transition-transform before:duration-700 before:ease-out-expo hover:-translate-y-1.5 hover:border-teal hover:before:scale-y-100 md:rounded-[2rem] md:p-9"
              >
                <span className="display text-[64px] leading-none text-teal transition-colors duration-500 group-hover:text-white">{num(i)}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="display text-[30px] leading-[1.05] text-petrol transition-colors duration-500 group-hover:text-white">
                    {v.title.toLowerCase()}
                  </h3>
                  <p className="text-[15px] leading-normal text-muted transition-colors duration-500 group-hover:text-white/80">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* founder story */}
        <section aria-labelledby="story-title" className="px-3 pt-24 md:px-5 md:pt-36">
          <div className="grid gap-3 rounded-[2rem] border border-line bg-white p-2.5 md:rounded-[2.5rem] md:p-4 lg:grid-cols-12 lg:gap-4">
            <div className="lg:col-span-5">
              <div data-clip-reveal className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-petrol md:rounded-[2rem] lg:sticky lg:top-24 lg:aspect-[4/5]">
                <div data-clip-img className="absolute inset-0">
                  <Image src={vojta} alt="Vojtěch Krepindl před a po zhubnutí" fill sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" className="object-cover object-[50%_30%]" />
                </div>
                <span className="label absolute top-4 left-4 rounded-full bg-vh-black/70 px-3 py-2 text-white backdrop-blur-sm md:top-6 md:left-6">dřív</span>
                <span className="label absolute top-4 left-[calc(50%+16px)] rounded-full bg-vh-black/70 px-3 py-2 text-white backdrop-blur-sm md:top-6 md:left-[calc(50%+24px)]">dnes</span>
              </div>
            </div>

            <div className="flex flex-col gap-8 px-3 pt-6 pb-3 md:px-8 md:pt-10 md:pb-6 lg:col-span-7 xl:px-12">
              <Label>{story.label}</Label>
              <h2 id="story-title" data-split="words" className="display text-[clamp(2.6rem,5vw,5.5rem)] leading-[1] text-petrol">
                {story.title}
              </h2>
              <div className="flex flex-col gap-5 text-lg leading-[1.65] text-muted">
                {story.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} data-reveal>
                    {p}
                  </p>
                ))}
              </div>

              <ul className="grid grid-cols-3 gap-2.5 md:gap-3">
                {story.stats.map((s) => (
                  <li key={s.label} className="flex flex-col gap-1 rounded-[1.25rem] bg-paper p-4 md:rounded-[1.5rem] md:p-6">
                    <span className="display text-[clamp(2rem,4vw,4rem)] leading-none whitespace-nowrap text-teal">
                      {s.prefix}
                      <span data-counter={s.value}>{s.value.toLocaleString("cs-CZ")}</span>
                      {s.suffix}
                    </span>
                    <span className="label text-[10px] text-muted md:text-[11px]">{s.label}</span>
                  </li>
                ))}
              </ul>

              <figure data-reveal className="flex flex-col gap-6 rounded-[1.5rem] bg-petrol p-7 text-white md:rounded-[2rem] md:p-10">
                <span aria-hidden="true" className="display text-[96px] leading-[0.5] text-mint">“</span>
                <blockquote className="display text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.15] tracking-[-0.01em]">{story.quote}</blockquote>
                <figcaption className="flex flex-col gap-0.5">
                  <span className="font-semibold">{story.author}</span>
                  <span className="label text-white/55">{story.role}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* timeline */}
        <section aria-labelledby="timeline-title" className="pt-24 md:pt-36">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
            <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <h2 id="timeline-title" data-split="words" className="display text-[clamp(3rem,7vw,7.5rem)] leading-[0.95] text-petrol">
                {timeline.title}
              </h2>
              <p data-reveal className="max-w-[24rem] text-lg leading-[1.6] text-muted">
                {timeline.lead}
              </p>
            </div>
            <ol className="relative flex flex-col gap-3 lg:col-span-7 lg:col-start-6">
              <span aria-hidden="true" className="absolute top-8 bottom-8 left-[27px] w-px bg-line md:left-[35px]" />
              <span aria-hidden="true" data-rail-fill className="absolute top-8 bottom-8 left-[27px] w-px bg-teal md:left-[35px]" />
              {timeline.items.map((t) => (
                <li key={t.date} data-reveal className="relative flex gap-5 rounded-[1.5rem] border border-line bg-white p-5 pl-4 md:gap-7 md:rounded-[2rem] md:p-8 md:pl-6">
                  <span className="relative z-10 mt-1 size-6 shrink-0 rounded-full border-[5px] border-teal/20 bg-teal bg-clip-padding md:size-[22px]" />
                  <div className="flex flex-col gap-2">
                    <span className="label self-start rounded-full bg-paper px-3 py-1.5 text-teal">{t.date}</span>
                    <h3 className="display text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.05] text-petrol">{t.title.toLowerCase()}</h3>
                    <p className="max-w-[34rem] text-[15px] leading-normal text-muted md:text-base">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* team */}
        <section aria-labelledby="team-title" className="pt-24 pb-24 md:pt-36 md:pb-36">
          <Container className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between md:pb-10">
            <h2 id="team-title" data-split="words" className="display text-[clamp(3rem,8vw,8.5rem)] leading-[0.95] text-petrol">
              {team.title}
            </h2>
            <p className="max-w-[26rem] text-muted md:pb-4">{team.lead}</p>
          </Container>
          <div className="grid gap-3 px-3 md:gap-4 md:px-5 lg:grid-cols-2">
            <article data-reveal className="flex flex-col gap-8 rounded-[2rem] border border-line bg-white p-7 md:rounded-[2.5rem] md:p-10">
              <div className="flex items-center gap-5">
                <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-petrol">
                  <Image src={logo} alt="" sizes="24px" className="h-12 w-auto" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="display text-[clamp(2rem,3vw,3rem)] leading-none text-petrol">{team.member.name}</h3>
                  <span className="label text-teal">{team.member.role}</span>
                </div>
              </div>
              <p className="max-w-[34rem] text-lg leading-[1.6] text-muted">{team.member.text}</p>
              <a
                href={`mailto:${org.contact.email}`}
                className="group mt-auto flex items-center gap-3 self-start rounded-full bg-paper py-3 pr-5 pl-4 text-[15px] font-medium text-petrol transition-colors duration-300 hover:bg-petrol hover:text-white"
              >
                <MailIcon className="size-[18px] shrink-0 text-teal transition-colors group-hover:text-mint" />
                <EmailText email={org.contact.email} />
              </a>
            </article>
            <article data-reveal className="flex flex-col justify-between gap-10 rounded-[2rem] bg-teal p-7 text-white md:rounded-[2.5rem] md:p-10">
              <div className="flex flex-col gap-5">
                <h3 className="display text-[clamp(2.6rem,5vw,5rem)] leading-[0.98]">{team.join.title}</h3>
                <p className="max-w-[30rem] text-lg leading-[1.6] text-white/85">{team.join.text}</p>
              </div>
              <div className="flex max-w-[26rem] flex-col gap-3">
                <div data-magnetic>
                  <CtaButton href={links.contact}>Kontaktujte nás</CtaButton>
                </div>
                <CtaButton href={links.facebookGroup} tone="ghost" external>
                  Připojte se na Facebooku
                </CtaButton>
              </div>
            </article>
          </div>
        </section>
        <div className="pb-3 md:pb-5">
          <Community />
        </div>
      </PaperBody>
    </>
  );
}
