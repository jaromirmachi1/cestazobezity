import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Motion } from "./motion/Motion";

/** Header, footer, skip link and motion — shared by every public page (and the 404). */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#obsah"
        className="sr-only z-[60] rounded-full bg-mint px-5 py-3 font-semibold text-petrol focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Přeskočit na obsah
      </a>
      <Header />
      <main id="obsah">{children}</main>
      <Footer />
      <Motion />
    </>
  );
}
