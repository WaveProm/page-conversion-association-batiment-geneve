import Image from "next/image";
import { CallToAction } from "@/components/call_to_action";
import styles from "@/components/card.module.css";
import { ContactForm } from "@/components/contact_form";
import { Glyph, type glyph_name } from "@/components/glyph";
import { Hero, HeroTitle } from "@/components/hero";
import { Photo } from "@/components/photo";
import { AuthorityProof, Badge, BadgeRow } from "@/components/proof";
import { SectionTitle, SplitSection } from "@/components/split_section";
import { kept_images } from "@/lib/kept_images";
import { kept_videos } from "@/lib/kept_videos";

export const LandingHero = () => (
  <Hero
    video={kept_videos.power_team}
    heading={
      <HeroTitle
        eyebrow="Entrepreneurs du bâtiment genevois :"
        title={
          <>
            Rejoignez le réseau qui transforme un{" "}
            <br className="max-sm:hidden" />
            déjeuner par mois en chiffre d'affaires
          </>
        }
      />
    }
    proof={
      <BadgeRow>
        <Badge>
          <Glyph name="shield" className="size-[1.25em] bg-star" />
          <span>
            Depuis <span className="text-star">2023</span>
          </span>
        </Badge>
        <Badge>
          <Image
            src="/symbols/google2025.svg"
            alt=""
            width={20}
            height={20}
            className="size-[1.25em] shrink-0"
          />
          <Glyph name="stars" className="aspect-[128/24] h-[0.875em] bg-star" />
          <span>Entreprises membres&nbsp;: 4,8/5 · 294&nbsp;avis</span>
        </Badge>
      </BadgeRow>
    }
    actions={
      <>
        <CallToAction href="#rejoindre">Je rejoins le réseau</CallToAction>
        <CallToAction href="/evenement">
          Je participe le mercredi 2&nbsp;décembre
        </CallToAction>
      </>
    }
    details={
      <>
        <span>Construction, bâtiment et immobilier</span>
        <span>Un déjeuner le premier mercredi du mois</span>
      </>
    }
  />
);

const Situation = ({ children }: { children: React.ReactNode }) => (
  <li className="border-t border-(--card-line-low) py-4 text-[17px] leading-snug first:border-t-0 sm:text-lg">
    {children}
  </li>
);

export const LandingPain = () => (
  <SplitSection video={kept_videos.city_lights}>
    <SectionTitle>Vos affaires dépendent encore du hasard&nbsp;?</SectionTitle>
    <ul className={styles.root}>
      <Situation>
        Vous passez vos journées sur le terrain et vos soirées au bureau.
      </Situation>
      <Situation>
        Vous portez seul les décisions et les coups durs de votre entreprise.
      </Situation>
      <Situation>
        Vous cherchez un professionnel fiable à recommander, sans savoir à qui
        faire confiance.
      </Situation>
    </ul>
  </SplitSection>
);

export const LandingAuthority = () => (
  <section className={`${styles.root} bg-frame`}>
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-2xl">
          <SectionTitle>
            Créé par des dirigeants du bâtiment genevois, pour des dirigeants
            comme vous.
          </SectionTitle>
          <p className="text-[17px] leading-snug text-muted sm:text-lg">
            En 2023, des dirigeants genevois de la construction, du bâtiment et
            de l&apos;immobilier ont fait le même constat&nbsp;: aucun réseau
            n&apos;était fait pour eux. Alors ils l&apos;ont créé.
          </p>
          <AuthorityProof />
        </div>
        <figure className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] lg:aspect-auto lg:min-h-full">
          <Photo
            image={kept_images.meeting_support}
            alt="Des dirigeants assis en rangs écoutent attentivement une présentation"
            sizes="(min-width: 1024px) 50vw, 100vw"
            position="object-[50%_50%]"
          />
        </figure>
      </div>
    </div>
  </section>
);

const Benefit = ({
  glyph,
  title,
  children,
}: {
  glyph: glyph_name;
  title: string;
  children: React.ReactNode;
}) => (
  <li
    className={`${styles.card} grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 p-5 sm:gap-x-5 sm:p-6`}
  >
    <Glyph name={glyph} className="mt-0.5 size-8 bg-ink" />
    <div className="min-w-0">
      <h3 className="text-xl font-medium tracking-tight sm:text-[1.375rem]">
        {title}
      </h3>
      <p className="mt-1 text-[15px] leading-snug text-(--card-muted)">
        {children}
      </p>
    </div>
  </li>
);

export const LandingBenefits = () => (
  <SplitSection
    image={kept_images.recommended_plumber}
    alt="Une architecte présente un patron sanitaire au propriétaire de l'appartement qu'elle rénove"
    position="object-[50%_45%]"
  >
    <div className={styles.root}>
      <SectionTitle>
        Votre carnet d&apos;adresses travaille pour vous
      </SectionTitle>
      <ol className={`${styles.bento} mt-2`}>
        <Benefit
          glyph="people"
          title="Rencontrez enfin les dirigeants de votre domaine"
        >
          Le premier mercredi de chaque mois à midi, autour de la même table,
          des professionnels qui parlent votre langage.
        </Benefit>
        <Benefit glyph="chart" title="Recevez des clients recommandés">
          Les membres se recommandent entre eux auprès de leurs clients.
        </Benefit>
        <Benefit glyph="exchange" title="Recommandez des partenaires sûrs">
          Votre client cherche un vitrier, un architecte, un agent
          immobilier&nbsp;: vous avez son nom.
        </Benefit>
        <Benefit glyph="shield" title="Avancez soutenu">
          Des dirigeants qui vivent vos contraintes partagent leurs solutions.
        </Benefit>
      </ol>
    </div>
  </SplitSection>
);

const Step = ({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) => (
  <li className={`${styles.card} flex flex-col p-5 sm:p-6`}>
    <span className="text-[13px] font-medium text-(--card-muted) tabular-nums">
      {number}
    </span>
    <h3 className="mt-6 text-xl font-medium tracking-tight sm:text-[1.375rem]">
      {title}
    </h3>
    <p className="mt-1 text-[15px] leading-snug text-(--card-muted)">
      {children}
    </p>
  </li>
);

const Answer = ({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) => (
  <div className="border-t border-(--card-line-low) py-5">
    <dt className="text-[17px] font-medium tracking-tight">{question}</dt>
    <dd className="mt-1 text-[15px] leading-snug text-(--card-muted)">
      {children}
    </dd>
  </div>
);

export const LandingPlan = () => (
  <section className={`${styles.root} bg-white`}>
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <SectionTitle>
        De votre premier déjeuner à vos premières recommandations
      </SectionTitle>
      <ol className={`${styles.bento} mt-6 sm:grid-cols-3`}>
        <Step number="01" title="Venez à un événement">
          Découvrez le réseau sur invitation, sans engagement.
        </Step>
        <Step number="02" title="Présentez votre entreprise">
          Trente secondes pour dire votre métier et le client que vous cherchez.
        </Step>
        <Step number="03" title="Rejoignez le réseau">
          Retrouvez les membres chaque mois et développez vos affaires ensemble.
        </Step>
      </ol>
      <dl className="mt-10 grid max-w-3xl">
        <Answer question="Combien de temps cela vous demande&nbsp;?">
          Un déjeuner par mois, le premier mercredi à midi, et un événement par
          trimestre.
        </Answer>
        <Answer question="Un concurrent peut-il entrer&nbsp;?">
          Une seule entreprise par métier&nbsp;: les autres membres sont vos
          partenaires.
        </Answer>
        <Answer question="Voulez-vous voir le réseau avant de vous engager&nbsp;?">
          Venez le mercredi 2&nbsp;décembre, sans engagement.
        </Answer>
      </dl>
    </div>
  </section>
);

export const LandingFinal = () => (
  <section
    id="rejoindre"
    className={`${styles.root} ${styles.dark} relative overflow-hidden bg-ink`}
  >
    <Photo
      image={kept_images.card_handover}
      alt="Une carte de visite passe d'une main à l'autre au-dessus d'une table de café"
      sizes="100vw"
      position="object-[60%_50%]"
    />
    <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
    <div className="relative mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <h2 className="mb-8 max-w-3xl text-[1.875rem] leading-tight font-medium tracking-tight text-balance text-white sm:text-[2.5rem]">
        Prenez votre place à la table
      </h2>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className={`${styles.bento} content-start`}>
          <div className={`${styles.card} p-5 sm:p-6`}>
            <p className="flex items-center gap-2 text-[13px] text-(--card-muted)">
              <Glyph name="calendar" className="size-4 bg-current" />
              Le prochain événement
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight">
              Mercredi 2&nbsp;décembre, de 12&nbsp;h à 14&nbsp;h
            </h3>
            <p className="mt-1 text-[15px] leading-snug text-(--card-muted)">
              Aux Vieux-Grenadiers, Genève. 30&nbsp;places.
            </p>
          </div>
          <CallToAction href="/evenement">Je réserve ma place</CallToAction>
        </div>
        <div>
          <div className={`${styles.card} mb-2 p-5 sm:p-6`}>
            <h3 className="text-2xl font-medium tracking-tight">
              Rejoignez le réseau
            </h3>
            <p className="mt-1 text-[15px] leading-snug text-(--card-muted)">
              Le comité vous recontacte pour vous inviter au prochain déjeuner
              des membres.
            </p>
          </div>
          <ContactForm form_id="rejoindre" submit="Je rejoins le réseau" />
        </div>
      </div>
    </div>
  </section>
);
