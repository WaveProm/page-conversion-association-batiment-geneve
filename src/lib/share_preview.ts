import type { Metadata } from "next";

const site_name = "Association Bâtiment Genève";

const preview_image = {
  url: "/share_preview.jpg",
  width: 1200,
  height: 630,
  alt: "Une porte ouverte sur une salle où des professionnels du bâtiment discutent debout",
};

export const share_preview = (
  title: string,
  description: string,
): Pick<Metadata, "openGraph" | "twitter"> => ({
  openGraph: {
    type: "website",
    locale: "fr_CH",
    siteName: site_name,
    title,
    description,
    images: [preview_image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [preview_image],
  },
});
