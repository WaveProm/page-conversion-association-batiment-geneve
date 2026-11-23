import type { Metadata } from "next";
import { Suspense } from "react";
import { PageView } from "@/components/page_view";
import { SiteFooter } from "@/components/site_footer";
import { share_preview } from "@/lib/share_preview";
import "./globals.css";

const site_title = "Association Bâtiment Genève";

const site_description =
  "Le réseau d'affaires des patrons genevois de la construction, du bâtiment et de l'immobilier : un déjeuner par mois, une seule entreprise par métier.";

export const metadata: Metadata = {
  metadataBase: new URL("https://association-batiment-geneve-v2.vercel.app"),
  title: {
    default: site_title,
    template: `%s | ${site_title}`,
  },
  description: site_description,
  ...share_preview(site_title, site_description),
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="fr">
    <body className="min-h-dvh bg-white font-sans text-ink antialiased">
      {children}
      <SiteFooter />
      <Suspense fallback={null}>
        <PageView />
      </Suspense>
    </body>
  </html>
);

export default RootLayout;
