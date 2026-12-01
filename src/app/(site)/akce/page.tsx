import type { Metadata } from "next";
import { PageHero, PaperBody } from "@/components/PageHero";
import { ArrowUpRight, Container, CtaButton, Label, SmartLink } from "@/components/ui";
import { eventsPage, links, type EventItem } from "@/content/site";

export const metadata: Metadata = {
  title: eventsPage.meta.title,
  description: eventsPage.meta.description,
  alternates: { canonical: "/akce" },
};

const num = (i: number) => String(i + 1).padStart(2, "0");

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  return {
    day: d.toLocaleDateString("cs-CZ", { day: "numeric" }),
    month: d.toLocaleDateString("cs-CZ", { month: "long" }),
    weekday: d.toLocaleDateString("cs-CZ", { weekday: "long" }),
  };
}

function EventCard({ event }: { event: EventItem }) {
  const date = formatDate(event.date);
  const meta = [
    ["Čas", event.time],
    ["Místo", event.place],
    ...(event.lecturer ? [["Lektor", event.lecturer]] : []),
    ["Cena", event.price],
  ];
  return (
    <li data-reveal>
      <article className="group grid gap-6 rounded-[1.75rem] border border-line bg-white p-3 transition-[border-color] duration-500 hover:border-petrol md:grid-cols-12 md:gap-8 md:rounded-[2rem] md:p-4">
        <div className="flex flex-row items-end justify-between gap-4 rounded-[1.25rem] bg-petrol p-6 text-white md:col-span-3 md:flex-col md:items-start md:rounded-[1.5rem]">
          <span className="label rounded-full border border-mint/40 px-3 py-1.5 text-mint">{event.type}</span>
          <div className="flex flex-col">
            <span className="display text-[72px] leading-[0.9]">{date.day}.</span>
            <span className="display text-2xl text-white/80">{date.month}</span>
            <span className="label mt-1 text-white/50">{date.weekday}</span>
          </div>
        </div>
        <div className="flex flex-col gap-5 px-3 pb-3 md:col-span-9 md:px-2 md:py-4 md:pr-6">
          <h3 className="display text-[clamp(1.9rem,3vw,3rem)] leading-[1.05] text-petrol">{event.title}</h3>
          <p className="max-w-[40rem] text-base leading-[1.6] text-muted">{event.description}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 lg:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <dt className="label text-muted">{k}</dt>
                <dd className="text-[15px] text-petrol">{v}</dd>
              </div>
            ))}
          </dl>
          <SmartLink
            href={event.signupHref}
            className="mt-1 inline-flex h-12 items-center gap-2 self-start rounded-full bg-mint px-6 text-[15px] font-semibold text-petrol transition-colors hover:bg-mint-hover"
          >
            Přihlásit se <ArrowUpRight />
          </SmartLink>
        </div>
      </article>
    </li>
  );
}

export default function EventsPage() {
  const { hero, upcoming, formats, empty } = eventsPage;

  return (
    <>
      <PageHero label={hero.label} titleLead={hero.titleLead} titleAccent={hero.titleAccent} lead={hero.lead}>
        <div data-magnetic>
          <CtaButton href={links.register} external>
            Registrace přátel spolku
          </CtaButton>
        </div>
      </PageHero>

      <PaperBody>
        <section aria-labelledby="upcoming-title" className="pt-16 md:pt-28">
          <Container className="flex items-end justify-between gap-6 pb-8 md:pb-10">
            <h2 id="upcoming-title" data-split="words" className="display text-[clamp(3rem,7vw,7.5rem)] leading-[0.95] text-petrol">
              nadcházející akce
            </h2>
            {upcoming.length > 0 && <span className="label pb-3 text-muted">{upcoming.length} v plánu</span>}
          </Container>

          <div className="px-3 md:px-5">
            {upcoming.length > 0 ? (
              <ol className="flex flex-col gap-3 md:gap-4">
                {upcoming.map((e) => (
                  <EventCard key={`${e.date}-${e.title}`} event={e} />
                ))}
              </ol>
            ) : (
              <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-petrol p-8 text-white md:rounded-[2.5rem] md:p-14">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
                  <div className="flex flex-col gap-5 lg:col-span-7">
                    <Label className="text-mint">připravujeme</Label>
                    <h3 className="display text-[clamp(2.4rem,5vw,5rem)] leading-[1]">{empty.title}</h3>
                    <p className="max-w-[32rem] text-lg leading-[1.6] text-white/80">{empty.text}</p>
                  </div>
                  <div className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9">
                    <div data-magnetic>
                      <CtaButton href={links.register} external>
                        Registrovat se zdarma
                      </CtaButton>
                    </div>
                    <CtaButton href={links.facebookGroup} tone="ghost" external>
                      Sledovat na Facebooku
                    </CtaButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="formats-title" className="pt-24 pb-24 md:pt-36 md:pb-36">
          <Container className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between md:pb-10">
            <h2 id="formats-title" data-split="words" className="display text-[clamp(3rem,7vw,7.5rem)] leading-[0.95] text-petrol">
              co chystáme
            </h2>
            <p className="max-w-[24rem] text-muted md:pb-4">Tři formáty, ve kterých se budeme potkávat.</p>
          </Container>
          <ul data-stagger className="grid gap-2.5 px-3 md:grid-cols-3 md:gap-4 md:px-5">
            {formats.map((f, i) => (
              <li
                key={f.title}
                className="group relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] md:min-h-[340px] border border-line bg-white p-7 transition-[border-color,transform] duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-[inherit] before:bg-petrol before:transition-transform before:duration-700 before:ease-out-expo hover:-translate-y-1.5 hover:border-petrol hover:before:scale-y-100 md:rounded-[2rem] md:p-10"
              >
                <span className="display text-[clamp(4rem,6vw,6.5rem)] leading-none text-teal transition-colors duration-500 group-hover:text-mint">{num(i)}</span>
                <div className="flex flex-col gap-3">
                  <h3 className="display text-[clamp(2rem,2.8vw,2.75rem)] leading-[1.05] text-petrol transition-colors duration-500 group-hover:text-white">{f.title}</h3>
                  <p className="text-[15px] leading-normal text-muted transition-colors duration-500 group-hover:text-white/75 md:text-base">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </PaperBody>
    </>
  );
}
