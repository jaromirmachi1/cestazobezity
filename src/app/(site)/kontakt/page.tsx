import type { Metadata } from "next";
import { PageHero, PaperBody } from "@/components/PageHero";
import { Community, ContactRows } from "@/components/Sections";
import { Container, CtaButton, Label } from "@/components/ui";
import { contactPage, org } from "@/content/site";

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  const { hero, availability, official } = contactPage;

  return (
    <>
      <PageHero label={hero.label} titleLead={hero.titleLead} titleAccent={hero.titleAccent} lead={hero.lead}>
        <div data-magnetic>
          <CtaButton href={org.contact.phoneHref}>Zavolat {org.contact.phone}</CtaButton>
        </div>
        <CtaButton href={`mailto:${org.contact.email}`} tone="ghost">
          Napsat e-mail
        </CtaButton>
      </PageHero>

      <PaperBody>
        <section aria-labelledby="person-title" className="pt-16 md:pt-28">
          <Container className="grid gap-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Label>předseda spolku</Label>
              <h2 id="person-title" data-split="words" className="display text-[clamp(2.6rem,4.5vw,4.5rem)] leading-[1] text-petrol">
                {org.contact.name}
              </h2>
              <span className="text-muted">{org.name}</span>
            </div>
            <ContactRows className="lg:col-span-8" />
          </Container>
        </section>

        <section aria-label="Dostupnost a oficiální údaje" className="px-3 pt-10 pb-24 md:px-5 md:pt-16 md:pb-36">
          <div className="grid gap-3 md:gap-4 lg:grid-cols-12">
            <article data-reveal className="flex min-h-[320px] flex-col justify-between gap-10 rounded-[2rem] bg-teal p-8 text-white md:rounded-[2.5rem] md:p-12 lg:col-span-5">
              <Label className="text-white/80">{availability.label}</Label>
              <div className="flex flex-col gap-4">
                <p className="display text-[clamp(2.2rem,3.6vw,3.75rem)] leading-[1.02]">{availability.hours}</p>
                <p className="max-w-[26rem] text-white/85">{availability.note}</p>
              </div>
            </article>

            <article data-reveal className="flex flex-col gap-6 rounded-[2rem] border border-line bg-white p-8 md:rounded-[2.5rem] md:p-12 lg:col-span-7">
              <Label>{official.label}</Label>
              <dl className="flex flex-col">
                {official.rows.map((r) => (
                  <div key={r.k} className="grid gap-1 border-b border-line py-4 last:border-b-0 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <dt className="label pt-1 text-muted">{r.k}</dt>
                    <dd className="display text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.15] text-petrol">{r.v}</dd>
                  </div>
                ))}
              </dl>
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
