import { CallToAction } from "@/components/call_to_action";
import styles from "@/components/card.module.css";
import { ContactForm } from "@/components/contact_form";
import { Glyph, type glyph_name } from "@/components/glyph";
import { Hero, HeroTitle } from "@/components/hero";
import { Photo } from "@/components/photo";
import { AuthorityProof, Badge, Badges } from "@/components/proof";
import { SectionTitle, SplitSection } from "@/components/split_section";
import { directions_url } from "@/lib/event";
import { kept_images } from "@/lib/kept_images";

export const EventHero = () => (
  <Hero
    image={kept_images.standing_lunch}
    alt="Lors d'un repas debout, une patronne et un patron échangent leurs cartes de visite"
    position="object-[45%_40%]"
    heading={
      <HeroTitle title="Présentez votre entreprise aux patrons du bâtiment genevois">
        <p>+ Mercredi 2&nbsp;décembre, de 12&nbsp;h à 14&nbsp;h</p>
        <p>+ Aux Vieux-Grenadiers, à Genève</p>
      </HeroTitle>
    }
    proof={
      <Badges>
        <Badge>
          <Glyph name="ticket" className="size-[1.25em] bg-star" />
          <span>
            Entrée <span className="text-star">gratuite</span>
          </span>
        </Badge>
        <Badge>
          <Glyph name="people" className="size-[1.25em] bg-star" />
          <span>
            <span className="text-star">30</span> places
          </span>
        </Badge>
        <Badge wide>
          <Glyph name="calendar" className="size-[1.25em] bg-star" />
          <span>
            Inscription jusqu&apos;au{" "}
            <span className="text-star">lundi 30&nbsp;novembre</span>
          </span>
        </Badge>
      </Badges>
    }
    actions={
      <>
        <CallToAction href="#inscription">Je réserve ma place</CallToAction>
        <CallToAction href="#programme" tone="secondary">
          Voir le programme
        </CallToAction>
      </>
    }
    details={
      <>
        <span>Pour les patrons et les représentants d&apos;entreprise</span>
        <span>Construction, bâtiment et immobilier</span>
      </>
    }
  />
);

const Situation = ({ children }: { children: React.ReactNode }) => (
  <li className="border-t border-(--card-line-low) py-4 text-[17px] leading-snug first:border-t-0 sm:text-lg">
    {children}
  </li>
);

export const EventPain = () => (
  <SplitSection
    image={kept_images.van_lunch}
    alt="À midi, un patron mange seul un sandwich dans sa camionnette au bord d'un chantier"
    position="object-[60%_50%]"
  >
    <SectionTitle>Ces situations vous parlent&nbsp;?</SectionTitle>
    <ul className={styles.root}>
      <Situation>
        Votre pause de midi se passe seul, entre deux chantiers.
      </Situation>
      <Situation>
        Les soirées de réseautage généralistes vous laissent sans un seul
        contact du métier.
      </Situation>
      <Situation>
        Vous cherchez un professionnel fiable à recommander, sans savoir à qui
        faire confiance.
      </Situation>
    </ul>
  </SplitSection>
);

export const EventAuthority = () => (
  <section className={`${styles.root} bg-frame`}>
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-2xl">
          <SectionTitle>
            Une table tenue par les patrons du bâtiment genevois depuis 2023
          </SectionTitle>
          <p className="text-[17px] leading-snug text-muted sm:text-lg">
            Chaque mois, les membres de l&apos;Association Bâtiment Genève
            déjeunent ensemble. Chaque trimestre, ils ouvrent leur table aux
            patrons qui veulent les découvrir.
          </p>
          <AuthorityProof />
        </div>
        <figure className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] lg:aspect-auto lg:min-h-full">
          <Photo
            image={kept_images.round_table}
            alt="Un patron présente son entreprise aux membres réunis autour de la table"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </figure>
      </div>
    </div>
  </section>
);

const Moment = ({
  time,
  glyph,
  children,
}: {
  time?: string;
  glyph: glyph_name;
  children: React.ReactNode;
}) => (
  <li
    className={`${styles.card} grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-4 px-5 py-4`}
  >
    <Glyph name={glyph} className="size-6 bg-ink" />
    <span className="text-[17px] leading-snug">{children}</span>
    <span className="text-[15px] font-light text-(--card-muted) tabular-nums">
      {time}
    </span>
  </li>
);

export const EventProgram = () => (
  <section id="programme" className={`${styles.root} bg-white`}>
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <SectionTitle>
        Repartez à 14&nbsp;h avec la carte de visite de chaque invité
      </SectionTitle>
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
        <div className={`${styles.bento} content-start`}>
          <div
            className={`${styles.card} relative overflow-hidden ${kept_images.pitch_circle.aspect}`}
          >
            <Photo
              image={kept_images.pitch_circle}
              alt="Une patronne présente son entreprise en trente secondes au cercle des invités"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
          <ol className="grid gap-(--card-gutter)">
            <Moment time="12 h" glyph="people">
              Accueil des invités
            </Moment>
            <Moment glyph="shield">Présentation de l&apos;association</Moment>
            <Moment glyph="exchange">
              Tour de table&nbsp;: votre entreprise en 30&nbsp;secondes
            </Moment>
            <Moment glyph="ticket">Repas debout</Moment>
            <Moment time="14 h" glyph="card">
              Réseautage libre
            </Moment>
          </ol>
        </div>
        <figure
          className={`relative overflow-hidden rounded-[1.75rem] ${kept_images.business_cards.aspect} lg:aspect-auto`}
        >
          <Photo
            image={kept_images.business_cards}
            alt="Une main tient en éventail les cartes de visite des invités de différents métiers"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </figure>
      </div>
    </div>
  </section>
);

const Information = ({
  glyph,
  children,
}: {
  glyph: glyph_name;
  children: React.ReactNode;
}) => (
  <li className="flex gap-3 border-t border-(--card-line-low) py-4 text-[17px] leading-snug first:border-t-0">
    <Glyph name={glyph} className="mt-0.5 size-5 bg-ink" />
    <span>{children}</span>
  </li>
);

export const EventPractical = () => (
  <SplitSection
    image={kept_images.carouge_street}
    alt="La rue de Carouge à Genève un jour gris de décembre"
    position="object-[50%_60%]"
  >
    <div className={styles.root}>
      <SectionTitle>
        Mercredi 2&nbsp;décembre, Aux Vieux-Grenadiers
      </SectionTitle>
      <div className={`${styles.bento} mt-2`}>
        <div className={`${styles.card} p-5 sm:p-6`}>
          <p className="text-xl font-medium tracking-tight">
            Restaurant des Vieux-Grenadiers
          </p>
          <p className="mt-1 text-[15px] text-(--card-muted)">
            Rue de Carouge&nbsp;92, 1205&nbsp;Genève · Parking de l&apos;Octroi
          </p>
        </div>
        <CallToAction href={directions_url} tone="secondary" external>
          Itinéraire
        </CallToAction>
      </div>
      <ul className="mt-6">
        <Information glyph="ticket">
          Entrée gratuite&nbsp;: vous réglez seulement votre repas et vos
          consommations.
        </Information>
        <Information glyph="people">
          Pour les patrons et les représentants d&apos;entreprise.
        </Information>
        <Information glyph="shield">
          Votre métier est déjà représenté dans le réseau&nbsp;? Venez comme
          invité.
        </Information>
        <Information glyph="card">
          À apporter&nbsp;: vos cartes de visite et votre présentation de
          30&nbsp;secondes.
        </Information>
      </ul>
    </div>
  </SplitSection>
);

export const EventRegistration = () => (
  <section
    id="inscription"
    className={`${styles.root} ${styles.dark} relative overflow-hidden bg-ink`}
  >
    <Photo
      image={kept_images.standing_lunch}
      alt=""
      sizes="100vw"
      position="object-[45%_40%]"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
    />
    <div className="relative mx-auto grid max-w-[1440px] gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:py-24">
      <div>
        <h2 className="text-[1.875rem] leading-tight font-medium tracking-tight text-balance text-white sm:text-[2.5rem]">
          Réservez votre place
        </h2>
        <p className="mt-3 text-lg leading-snug text-white/80">
          30&nbsp;places. Inscription jusqu&apos;au lundi 30&nbsp;novembre.
        </p>
        <p className="mt-6 flex items-center gap-2 text-[15px] text-white/80">
          <Glyph name="calendar" className="size-4 bg-current" />
          Mercredi 2&nbsp;décembre, de 12&nbsp;h à 14&nbsp;h
        </p>
        <p className="mt-2 flex items-center gap-2 text-[15px] text-white/80">
          <Glyph name="pin" className="size-4 bg-current" />
          Aux Vieux-Grenadiers, rue de Carouge&nbsp;92, Genève
        </p>
      </div>
      <ContactForm form_id="evenement" submit="Je réserve ma place" />
    </div>
  </section>
);
