import { Albert_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";

/** Albert Sans: the single typeface of the O&3 reference design (text, titles, buttons). */
export const albertSans = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
});
