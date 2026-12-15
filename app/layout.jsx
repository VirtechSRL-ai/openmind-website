import OptionalAnalytics from "../components/OptionalAnalytics";
import localFont from "next/font/local";
import Script from "next/script";
import JsonLd from "../components/JsonLd";
import "./globals.css";
import "./experience.css";
import "./resources.css";
import { SITE_URL } from "../lib/site";
import { ardPath, description, siteStructuredData, siteTitle, socialImage } from "../lib/discovery";

/* Tipografia: DM Sans per la struttura dei titoli e i numeri grandi,
   DM Serif Display (corsivo) solo per le parole evidenziate nei titoli,
   Inter per testo, interfaccia, label e navigazione. */
const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-dmsans",
});

const dmSerif = localFont({
  src: [
    { path: "./fonts/dm-serif-display-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-serif-display-latin-italic.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-dmserif",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-inter",
});

export const viewport = {
  themeColor: "#0c101e",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: "%s — OpenMind",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "OpenMind",
    locale: "it_IT",
    type: "website",
    images: [socialImage],
    url: "/",
    title: siteTitle,
    description,
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`js ${dmSans.variable} ${dmSerif.variable} ${inter.variable}`}>
      <head>
        <link rel="ard" href={`${SITE_URL}${ardPath}`} />
      </head>
      <body>
        <JsonLd data={siteStructuredData} />
        {/* Prima del primo paint: attiva il sipario d'apertura (IntroVeil) solo
            alla prima visita della sessione e mai con animazioni ridotte.
            Senza JS lo script non gira e il velo resta nascosto. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(!sessionStorage.getItem("om-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}',
          }}
        />
        <noscript>
          {/* Senza JS il contenuto resta sempre visibile */}
          <style>{`.js .reveal{opacity:1;transform:none}.js .chat-body [data-step]{opacity:1;transform:none}.js .msg-status{display:none}`}</style>
        </noscript>
        {children}
        <Script src="/cookie-options.js" strategy="afterInteractive" />
        <OptionalAnalytics />
      </body>
    </html>
  );
}
