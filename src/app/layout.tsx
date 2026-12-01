import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

// Root layout = <html>/<body> only. The website chrome (header, footer, smooth scroll)
// lives in app/(site)/layout.tsx so the Sanity Studio at /studio stays clean.
//
// Fonts are self-hosted (no requests to Google): Geist via the `geist` package,
// Gambarino + Bebas Neue as @font-face in globals.css (bundled from src/fonts, so they work under any basePath).

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cestazobezity.cz"),
  title: {
    default: "Cesta z obezity z.s. – pacientský spolek",
    template: "%s – Cesta z obezity",
  },
  description:
    "Pacientský spolek lidí léčících se s obezitou. Prosazujeme uznání obezity jako nemoci, léčbu u praktického lékaře a hrazení moderních léků. Nejste na to sami.",
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: "Cesta z obezity",
  },
};

export const viewport: Viewport = {
  themeColor: "#04303b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        {/* Flag motion before paint so intro elements don't flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion');setTimeout(function(){document.documentElement.classList.remove('motion')},4000)`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
