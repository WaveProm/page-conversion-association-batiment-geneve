import type { Metadata } from "next";
import { Suspense } from "react";
import { PageView } from "@/components/page_view";
import { SiteFooter } from "@/components/site_footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Association Bâtiment Genève",
    template: "%s | Association Bâtiment Genève",
  },
  description:
    "Le réseau d'affaires des patrons genevois de la construction, du bâtiment et de l'immobilier : un déjeuner par mois, une seule entreprise par métier.",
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
