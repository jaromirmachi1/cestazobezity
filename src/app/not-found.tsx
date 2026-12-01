import { PageHero } from "@/components/PageHero";
import { SiteChrome } from "@/components/SiteChrome";
import { CtaButton } from "@/components/ui";
import { links } from "@/content/site";

export default function NotFound() {
  return (
    <SiteChrome>
    <PageHero
      label="404"
      titleLead="tahle cesta"
      titleAccent="nikam nevede."
      lead="Stránka, kterou hledáte, neexistuje nebo byla přesunuta. Zkuste to z úvodní stránky, nebo se zeptejte komunity na fóru."
    >
      <CtaButton href="/">Zpět na úvod</CtaButton>
      <CtaButton href={links.forum} tone="ghost" external>
        Diskuzní fórum
      </CtaButton>
    </PageHero>
    </SiteChrome>
  );
}
