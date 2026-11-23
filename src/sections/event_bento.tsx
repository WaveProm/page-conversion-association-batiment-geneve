import { Bento, Card } from "@/components/bento/bento";
import { Button } from "@/components/bento/button";
import { Chip, Chips } from "@/components/bento/chip";
import { Field } from "@/components/bento/field";
import { CardPhoto, ScenePhoto } from "@/components/bento/photo";
import { PhotoCard } from "@/components/bento/photo_card";
import { Pill } from "@/components/bento/pill";
import { Quote } from "@/components/bento/quote";
import { SceneFrame } from "@/components/bento/scene_frame";
import { SectionFrame } from "@/components/bento/section_frame";
import { ItemTitle, SectionTitle } from "@/components/bento/title_block";
import { LeadForm } from "@/components/lead_form";
import { bento_photos } from "@/lib/kept_images";
import { trade_field } from "@/lib/lead_forms/lead_forms";

const third_width = "(min-width: 64rem) 33vw, 100vw";

export const EventIntroductions = () => (
  <SectionFrame>
    <SectionTitle title="30&nbsp;secondes, et chaque patron de la table connaît votre entreprise" />
    <div className="grid gap-6 lg:grid-cols-3">
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.standing_chat}
            sizes={third_width}
            crop="object-center"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle title="Vous rencontrez les membres">
            <p>
              Des métiers complémentaires autour de la même table, tous actifs à
              Genève.
            </p>
          </ItemTitle>
        </Card>
      </PhotoCard>
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.evening_table}
            sizes={third_width}
            crop="object-center"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle title="Vous présentez votre entreprise">
            <p>
              Au tour de table, votre activité et le contact que vous cherchez.
            </p>
          </ItemTitle>
        </Card>
      </PhotoCard>
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.blank_cards}
            sizes={third_width}
            crop="object-center"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle title="Vous repartez avec des contacts">
            <p>Des entrepreneurs que vous pouvez rappeler dès le lendemain.</p>
          </ItemTitle>
        </Card>
      </PhotoCard>
    </div>
  </SectionFrame>
);

export const EventTimeline = () => (
  <SceneFrame
    id="programme"
    photo={<ScenePhoto photo={bento_photos.glass_hall} crop="object-center" />}
  >
    <SectionTitle
      title={
        <>
          Votre mercredi <span className="whitespace-nowrap">2 décembre</span>{" "}
          en cinq temps, de retour sur le terrain à 14&nbsp;h
        </>
      }
    />
    <Bento>
      <Card className="px-5 py-2 sm:px-6">
        <ol className="divide-y divide-line-low">
          <li className="flex items-baseline gap-4 py-3">
            <span
              aria-hidden="true"
              className="w-4 text-xl leading-none font-light text-muted tabular-nums"
            >
              1
            </span>
            <span className="text-lg leading-snug">Accueil des invités</span>
          </li>
          <li className="flex items-baseline gap-4 py-3">
            <span
              aria-hidden="true"
              className="w-4 text-xl leading-none font-light text-muted tabular-nums"
            >
              2
            </span>
            <span className="text-lg leading-snug">
              Présentation de l'association
            </span>
          </li>
          <li className="flex items-baseline gap-4 py-3">
            <span
              aria-hidden="true"
              className="w-4 text-xl leading-none font-light text-muted tabular-nums"
            >
              3
            </span>
            <span className="text-lg leading-snug">Tour de table</span>
          </li>
          <li className="flex items-baseline gap-4 py-3">
            <span
              aria-hidden="true"
              className="w-4 text-xl leading-none font-light text-muted tabular-nums"
            >
              4
            </span>
            <span className="text-lg leading-snug">Repas debout</span>
          </li>
          <li className="flex items-baseline gap-4 py-3">
            <span
              aria-hidden="true"
              className="w-4 text-xl leading-none font-light text-muted tabular-nums"
            >
              5
            </span>
            <span className="text-lg leading-snug">Réseautage libre</span>
          </li>
        </ol>
      </Card>
      <ul>
        <Pill
          icon="calendar-event-fill"
          action={
            <Button href="#inscription">Je veux développer mon réseau</Button>
          }
        >
          <time dateTime="2026-12-02T12:00" className="flex flex-col">
            <span>Mercredi 2&nbsp;décembre</span>
            <span className="text-label text-muted">12h-14h</span>
          </time>
        </Pill>
      </ul>
    </Bento>
  </SceneFrame>
);

export const EventQuestions = () => (
  <SectionFrame>
    <div className="w-full max-w-2xl lg:max-w-none">
      <SectionTitle title="Questions fréquentes" />
      <Bento as="ul" className="lg:grid-cols-2">
        <Card as="li" className="p-5 sm:p-6">
          <ItemTitle title="Ça coûte combien&nbsp;?">
            <p>
              L'entrée est offerte : vous ne réglez que votre repas et vos
              boissons, 42&nbsp;CHF seulement.
            </p>
          </ItemTitle>
          <dl className="mt-4 divide-y divide-line-low text-body">
            <div className="flex justify-between gap-4 py-3">
              <dt>Entrée</dt>
              <dd className="font-medium">Offerte</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt>Fondue</dt>
              <dd className="font-medium">42&nbsp;CHF, hors boisson</dd>
            </div>
          </dl>
        </Card>
        <Card as="li" className="p-5 sm:p-6">
          <ItemTitle title="Combien de fois je peux venir&nbsp;?">
            <p>
              Le groupe vous ouvre ses portes deux fois pour découvrir le réseau
              avant de le rejoindre.
            </p>
          </ItemTitle>
        </Card>
      </Bento>
    </div>
  </SectionFrame>
);

export const EventBooking = () => (
  <SceneFrame
    id="inscription"
    photo={
      <ScenePhoto
        photo={bento_photos.glass_buffet}
        crop="object-center lg:object-right"
      />
    }
  >
    <SectionTitle
      title={
        <>
          Réservez l'une des 30&nbsp;places du mercredi{" "}
          <span className="whitespace-nowrap">2 décembre</span>
        </>
      }
    >
      <p>Restaurant des Vieux&#8209;Grenadiers</p>
    </SectionTitle>
    <Bento>
      <Chips>
        <Chip icon="calendar-event-fill">Mercredi 2&nbsp;décembre</Chip>
        <Chip icon="clock-fill">12h-14h</Chip>
      </Chips>
      <Card className="p-5 text-body leading-snug sm:p-6">
        Inscriptions jusqu'au lundi 30&nbsp;novembre.
      </Card>
      <LeadForm
        form_id="evenement"
        className="grid gap-gutter"
        failure={
          <p role="alert" className="text-label leading-relaxed text-loss">
            L'envoi de votre réservation a échoué. Réessayez dans un instant.
          </p>
        }
      >
        <Card className="grid gap-gutter p-gutter">
          <Field name="given-name" label="Prénom" required />
          <Field name="family-name" label="Nom" required />
          <Field name="email" label="Courriel" required />
          <Field name="tel" label="Téléphone" required />
          <Field name="organization" label="Entreprise" required />
          <Field name={trade_field} label="Corps de métier" required />
        </Card>
        <Quote author="Gauthier Py, General Protec, sécurité">
          <span className="whitespace-nowrap">« J'ai</span> hâte de vous
          retrouver pour la prochaine{" "}
          <span className="whitespace-nowrap">édition !</span> Merci à tous pour
          ce superbe <span className="whitespace-nowrap">événement »</span>
        </Quote>
        <Button>Je réserve ma place</Button>
      </LeadForm>
    </Bento>
  </SceneFrame>
);
