import { links, org } from "@/content/site";
import { Container, EmailText, SmartLink } from "./ui";

const footerNav = [
  { label: "O spolku", href: links.about },
  { label: "Kniha", href: links.bookDonation },
  { label: "Diskuzní fórum", href: links.forum },
  { label: "Akce a kurzy", href: links.events },
  { label: "Kontakt", href: links.contact },
  { label: "Facebook", href: links.facebookGroup },
  { label: "Instagram", href: links.instagram },
];

export function Footer() {
  return (
    <footer className="-mt-10 overflow-hidden bg-petrol-deep pt-10 text-white">
      <Container className="grid gap-10 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-x-6">
        <div className="flex flex-col gap-2 lg:col-span-5">
          <span className="label text-mint">{org.tagline}</span>
          <p className="max-w-[26rem] text-white/70">
            Prosazujeme práva lidí s obezitou a sdílíme zkušenosti na cestě k léčbě. Nejste na to sami.
          </p>
        </div>
        <nav aria-label="Patička" className="flex flex-col gap-1 lg:col-span-3 lg:col-start-7">
          {footerNav.map((item) => (
            <SmartLink key={item.label} href={item.href} className="link-line self-start py-1.5 text-[15px] text-white/85 hover:text-white">
              {item.label}
            </SmartLink>
          ))}
        </nav>
        <div className="flex flex-col gap-1.5 text-[15px] text-white/85 lg:col-span-3 lg:col-start-10">
          <span className="label mb-2 text-white/45">kontakt</span>
          <a href={org.contact.phoneHref} className="link-line self-start hover:text-white">
            {org.contact.phone}
          </a>
          <a href={`mailto:${org.contact.email}`} className="link-line self-start hover:text-white">
            <EmailText email={org.contact.email} />
          </a>
        </div>
      </Container>

      {/* giant wordmark — sized from the container width (cqw), so it always fits edge to edge
          inside the side gutters, scrollbar or not. 5.9 ≈ the phrase's width in ems in Gambarino. */}
      <div className="@container mt-14 px-5 md:mt-20 md:px-10 xl:px-14">
        <div
          aria-hidden="true"
          data-split="words"
          className="display pb-[0.14em] text-center text-[calc(100cqw/5.9)] leading-[1.05] whitespace-nowrap text-white"
        >
          cesta z obezity
        </div>
      </div>

      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-white/50 md:flex-row md:justify-between">
        <span>
          © {org.year} {org.name} · IČO {org.ico}
        </span>
        <span>
          Hosting s podporou{" "}
          <SmartLink href={links.active24} className="link-line hover:text-white">
            Active24.cz
          </SmartLink>
        </span>
      </Container>
    </footer>
  );
}
