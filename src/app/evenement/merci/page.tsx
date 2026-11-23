import type { Metadata } from "next";
import styles from "@/components/card.module.css";
import { Confirmation } from "@/components/confirmation";

export const metadata: Metadata = {
  title: "Vous avez presque terminé",
  robots: { index: false },
};

const EventConfirmationPage = () => (
  <Confirmation title="Vous avez presque terminé">
    <div className={`${styles.card} p-5`}>
      <ol className="grid gap-3">
        <li className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-current/15 text-[13px] font-medium">
            1
          </span>
          <span>
            <span className="font-medium">
              Répondez «&nbsp;OK&nbsp;» au mail que nous venons de vous envoyer
              pour confirmer votre intérêt.
            </span>
            <span className="block text-[15px] text-(--card-muted)">
              Si vous ne le trouvez pas, regardez dans votre dossier Spams ou
              Courrier indésirable.
            </span>
          </span>
        </li>
        <li className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-current/15 text-[13px] font-medium">
            2
          </span>
          <span className="font-medium">
            N'oubliez pas vos cartes de visite et votre bonne humeur.
          </span>
        </li>
      </ol>
    </div>
  </Confirmation>
);

export default EventConfirmationPage;
