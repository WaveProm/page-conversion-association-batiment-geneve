import { Bento, Card } from "@/components/bento/bento";
import { Button } from "@/components/bento/button";
import { Field } from "@/components/bento/field";
import { GrowthChart } from "@/components/bento/growth_chart";
import { KeyFigure } from "@/components/bento/key_figure";
import { CardPhoto, SplitPhoto } from "@/components/bento/photo";
import { PhotoCard } from "@/components/bento/photo_card";
import { Quote } from "@/components/bento/quote";
import { SectionFrame } from "@/components/bento/section_frame";
import { Step } from "@/components/bento/step";
import { ItemTitle, SectionTitle } from "@/components/bento/title_block";
import { LeadForm } from "@/components/lead_form";
import { bento_photos } from "@/lib/kept_images";
import { trade_field } from "@/lib/lead_forms/lead_forms";

const half_width = "(min-width: 64rem) 50vw, 100vw";

export const LandingReturns = () => (
  <SectionFrame>
    <SectionTitle title="Ce qu'un an à la table des patrons genevois vous rapporte" />
    <div className="grid gap-6 lg:grid-cols-2">
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.desk_laughter}
            sizes={half_width}
            crop="object-center"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle title="Rencontrez les patrons de votre domaine">
            <p>
              Chaque mois, autour de la même table, des patrons qui parlent
              votre langage.
            </p>
          </ItemTitle>
        </Card>
        <KeyFigure
          figure="+2,2"
          label="patrons de plus qui vous recommandent"
          source="Après un an de réunions mensuelles, chaque patron recevait des recommandations de 2,2&nbsp;membres de plus que d'un groupe rencontré une seule fois. Essai tiré au sort, Chine, 2014 (Cai et Szeidl, Quarterly Journal of Economics, 2018)."
        />
      </PhotoCard>
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.site_plans}
            sizes={half_width}
            crop="object-center"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle title="Dépassez vos objectifs, entouré de vos pairs">
            <p>
              Des dirigeants qui vivent les mêmes contraintes que vous partagent
              leurs solutions.
            </p>
          </ItemTitle>
        </Card>
        <KeyFigure
          figure="53&nbsp;%"
          label="des patrons entourés de pairs dépassent leurs attentes de chiffre d'affaires, contre 37&nbsp;% de ceux qui avancent seuls"
          source="Pendant le Covid, 53&nbsp;% des patrons réunis en petits groupes pour partager leurs difficultés ont vu leur chiffre d'affaires dépasser leurs attentes, contre 37&nbsp;% des patrons comparables hors groupe. Évaluation Peer Networks, Angleterre, 2020 à 2021."
        />
      </PhotoCard>
    </div>
  </SectionFrame>
);

export const LandingRevenue = () => (
  <SectionFrame
    media={
      <SplitPhoto
        photo={bento_photos.phone_laughter}
        crop="object-[50%_22%] lg:object-center"
      />
    }
  >
    <ItemTitle title="Faites monter votre chiffre d'affaires">
      <p>
        Les membres se recommandent entre eux et font grandir leur carnet
        d'adresses.
      </p>
    </ItemTitle>
    <Bento className="mt-5">
      <Card className="@container min-w-0 p-5 sm:p-7">
        <p className="text-body leading-snug font-light sm:text-lg">
          Chiffre d'affaires des entreprises dont les patrons se réunissent
          chaque mois, comparé aux entreprises sans réunions
        </p>
        <p className="mt-6 text-display leading-none font-extralight tracking-tight text-gain-bright tabular-nums sm:mt-8">
          +10,3&nbsp;%
        </p>
        <GrowthChart
          label="Chiffre d'affaires des entreprises dont les patrons se réunissent chaque mois, comparé aux entreprises sans réunions"
          points={[
            { year: "2013", value: 0, label: "0 %" },
            { year: "2014", value: 8.1, label: "+8,1 %" },
            { year: "2015", value: 10.3, label: "+10,3 %" },
          ]}
          ticks={[
            { value: 0, label: "0 %" },
            { value: 7.5, label: "+7,5 %" },
            { value: 15, label: "+15 %" },
          ]}
        />
        <p className="border-t border-line-low pt-3 text-xs leading-relaxed text-muted">
          Essai tiré au sort sur 2&nbsp;820 jeunes entreprises chinoises, 2013 à
          2015 : groupes de dix patrons réunis chaque mois pendant un an,
          comparés à des entreprises sans réunions (Cai et Szeidl, Quarterly
          Journal of Economics, 2018).
        </p>
      </Card>
    </Bento>
  </SectionFrame>
);

export const LandingExclusivity = () => (
  <SectionFrame
    media={
      <SplitPhoto
        photo={bento_photos.empty_restaurant}
        crop="lg:object-right"
      />
    }
  >
    <SectionTitle title="Vous serez la seule entreprise de votre métier dans votre futur réseau" />
    <Bento>
      <KeyFigure
        figure="3&nbsp;013"
        label="entreprises de construction à Genève, pour une seule place par métier"
        source="Office fédéral de la statistique, STATENT, 2024."
        tone="ink"
      />
      <Card className="p-5 sm:p-6">
        <p className="text-xs">Les métiers déjà à la table</p>
        <ul className="mt-3 flex flex-wrap gap-control text-label">
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Architecture
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Sanitaire
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Sécurité
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Immobilier
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Vitrerie et stores
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Peinture et papier peint
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Ventilation
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Travaux en hauteur
          </li>
          <li className="rounded-control border border-line-low px-3 py-1.5">
            Thermographie du bâtiment
          </li>
        </ul>
        <p className="mt-5 border-t border-line-low pt-4 text-body leading-snug">
          Votre métier n'y figure pas ? Sa place est libre, pour vous ou pour un
          concurrent.
        </p>
      </Card>
      <Button href="#rejoindre">Je demande la place de mon métier</Button>
    </Bento>
  </SectionFrame>
);

export const LandingSteps = () => (
  <SectionFrame>
    <SectionTitle
      title={
        <>
          Trois étapes jusqu'à votre place, la première le mercredi{" "}
          <span className="whitespace-nowrap">2 décembre</span>
        </>
      }
    />
    <Bento as="ol" className="lg:grid-cols-3">
      <Step
        mark="#1"
        title={
          <>
            Participez au déjeuner du mercredi{" "}
            <span className="whitespace-nowrap">2 décembre</span>
          </>
        }
      >
        De 12&nbsp;h à 14&nbsp;h, au Restaurant des Vieux&#8209;Grenadiers, sans
        engagement.
      </Step>
      <Step mark="#2" title="Rencontrez les membres">
        Présentez votre entreprise en 30&nbsp;secondes à chaque patron de la
        table.
      </Step>
      <Step mark="#3" title="Rejoignez le réseau">
        Prenez la place de votre métier et retrouvez les membres chaque mois.
      </Step>
    </Bento>
  </SectionFrame>
);

export const LandingFit = () => (
  <SectionFrame>
    <div className="w-full max-w-2xl lg:max-w-none">
      <SectionTitle title="Si vous êtes arrivé jusqu'ici, ce réseau genevois est fait pour vous" />
      <Bento>
        <ol className="grid gap-gutter lg:grid-cols-3">
          <Card as="li" className="p-5 sm:p-6">
            <ItemTitle title="Pouvez-vous réserver un déjeuner par mois à vos affaires ?">
              <p>
                Le premier mercredi du mois, à midi : c'est tout ce que le
                réseau vous demande, avec un événement par trimestre.
              </p>
            </ItemTitle>
          </Card>
          <Card as="li" className="p-5 sm:p-6">
            <ItemTitle title="Êtes-vous prêt à recevoir des clients recommandés par d'autres patrons de votre domaine ?">
              <p>
                Tous les membres travaillent dans le bâtiment ou l'immobilier, à
                Genève.
              </p>
            </ItemTitle>
          </Card>
          <Card as="li" className="p-5 sm:p-6">
            <ItemTitle title="Voulez-vous voir le réseau avant de vous engager ?">
              <p>
                Venez au déjeuner du mercredi 2&nbsp;décembre, sans engagement.
              </p>
            </ItemTitle>
          </Card>
        </ol>
        <Button href="#rejoindre">Oui, je commence</Button>
      </Bento>
    </div>
  </SectionFrame>
);

export const LandingJoin = () => (
  <SectionFrame id="rejoindre">
    <SectionTitle title="Votre place à la table des patrons genevois commence ici" />
    <div className="grid gap-6 lg:grid-cols-2">
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.smiling_craftsman}
            sizes={half_width}
            crop="lg:object-right"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle title="Rejoignez le réseau">
            <p>
              Retrouvez chaque mois les patrons du bâtiment genevois, seule
              entreprise de votre métier à leur table.
            </p>
          </ItemTitle>
        </Card>
        <LeadForm
          form_id="rejoindre"
          className="grid gap-gutter"
          failure={
            <p role="alert" className="text-label leading-relaxed text-loss">
              L'envoi de votre demande a échoué. Réessayez dans un instant.
            </p>
          }
        >
          <Card className="grid gap-gutter p-gutter sm:grid-cols-2">
            <Field name="given-name" label="Prénom" required />
            <Field name="family-name" label="Nom" required />
            <Field name="email" label="Courriel" required />
            <Field name="organization" label="Entreprise" required />
            <Field
              name={trade_field}
              label="Métier"
              required
              className="sm:col-span-2"
            />
          </Card>
          <Button>Je rejoins le réseau</Button>
        </LeadForm>
      </PhotoCard>
      <PhotoCard
        photo={
          <CardPhoto
            photo={bento_photos.glass_buffet}
            sizes={half_width}
            crop="object-center"
          />
        }
      >
        <Card className="p-5 sm:p-6">
          <ItemTitle
            title={
              <>
                Découvrez le réseau le mercredi{" "}
                <span className="whitespace-nowrap">2 décembre</span>
              </>
            }
          >
            <p>
              Un déjeuner de 12&nbsp;h à 14&nbsp;h au Restaurant des
              Vieux&#8209;Grenadiers. 30&nbsp;places, inscriptions jusqu'au
              lundi 30&nbsp;novembre.
            </p>
          </ItemTitle>
        </Card>
        <Quote author="Christian Neef, NEEF Services, ventilation">
          <span className="whitespace-nowrap">« Sa</span> synergie est sa force,
          et cela me plaît dans ce monde si{" "}
          <span className="whitespace-nowrap">concurrentiel. »</span>
        </Quote>
        <Button href="/evenement" tone="secondary">
          Je participe le mercredi{" "}
          <span className="whitespace-nowrap">2 décembre</span>
        </Button>
      </PhotoCard>
    </div>
  </SectionFrame>
);
