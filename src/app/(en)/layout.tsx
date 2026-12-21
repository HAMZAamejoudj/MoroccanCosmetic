import type { Metadata } from "next";
import "@/app/globals.css";
import { albertSans } from "@/lib/fonts";
import SiteShell from "@/components/layout/SiteShell";
import { baseSiteMetadata } from "@/lib/siteMetadata";

export const metadata: Metadata = baseSiteMetadata;

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${albertSans.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col antialiased bg-background text-foreground">
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  );
}
