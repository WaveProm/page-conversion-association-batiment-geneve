import type { Metadata } from "next";
import { CallToAction } from "@/components/call_to_action";
import styles from "@/components/card.module.css";
import { Confirmation } from "@/components/confirmation";
import { kept_images } from "@/lib/kept_images";

export const metadata: Metadata = {
  title: "Votre demande est envoyée",
  robots: { index: false },
};

const JoinConfirmationPage = () => (
  <Confirmation
    photo={{
      image: kept_images.lunch_table,
      alt: "Des professionnels du bâtiment genevois déjeunent ensemble",
    }}
    title="Votre demande est envoyée"
    lead="Le comité vous recontacte pour vous inviter à votre premier déjeuner des membres."
  >
    <div className={`${styles.card} p-5`}>
      <p className="text-[13px] text-(--card-muted)">En attendant</p>
      <p className="mt-1 text-xl leading-snug font-medium tracking-tight">
        Rencontrez les membres le mercredi 2&nbsp;décembre, de 12&nbsp;h à
        14&nbsp;h, Aux Vieux-Grenadiers
      </p>
    </div>
    <CallToAction href="/evenement">Je réserve ma place</CallToAction>
    <CallToAction href="/">Retour à l&apos;accueil</CallToAction>
  </Confirmation>
);

export default JoinConfirmationPage;
