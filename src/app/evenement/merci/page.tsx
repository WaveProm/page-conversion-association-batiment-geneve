import type { Metadata } from "next";
import { CallToAction } from "@/components/call_to_action";
import styles from "@/components/card.module.css";
import { Confirmation } from "@/components/confirmation";
import { Glyph } from "@/components/glyph";
import { calendar_url, directions_url } from "@/lib/event";
import { kept_images } from "@/lib/kept_images";

export const metadata: Metadata = {
  title: "Votre place est réservée",
  robots: { index: false },
};

const EventConfirmationPage = () => (
  <Confirmation
    image={kept_images.business_cards}
    alt="Une main tient en éventail les cartes de visite des invités"
    title="Votre place est réservée"
    lead={
      <>
        Mercredi 2&nbsp;décembre, de 12&nbsp;h à 14&nbsp;h, Aux
        Vieux-Grenadiers, rue de Carouge&nbsp;92 à Genève.
      </>
    }
  >
    <div className={`${styles.card} p-5`}>
      <p className="text-[13px] text-(--card-muted)">À prévoir</p>
      <ul className="mt-2 grid gap-3">
        <li className="flex gap-3">
          <Glyph name="card" className="mt-0.5 size-5 bg-current" />
          <span>
            <span className="font-medium">Vos cartes de visite</span>
            <span className="block text-[15px] text-(--card-muted)">
              Une pour chaque invité.
            </span>
          </span>
        </li>
        <li className="flex gap-3">
          <Glyph name="exchange" className="mt-0.5 size-5 bg-current" />
          <span>
            <span className="font-medium">
              Votre présentation de 30&nbsp;secondes
            </span>
            <span className="block text-[15px] text-(--card-muted)">
              Votre métier et le client que vous cherchez.
            </span>
          </span>
        </li>
      </ul>
    </div>
    <CallToAction href={calendar_url} external>
      Ajouter à mon agenda
    </CallToAction>
    <CallToAction href={directions_url} tone="secondary" external>
      Itinéraire
    </CallToAction>
  </Confirmation>
);

export default EventConfirmationPage;
