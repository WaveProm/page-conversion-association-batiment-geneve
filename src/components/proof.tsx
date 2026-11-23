import type { ReactNode } from "react";
import styles from "./card.module.css";
import { Glyph } from "./glyph";

export const Badge = ({
  wide = false,
  children,
}: {
  wide?: boolean;
  children: ReactNode;
}) => (
  <li
    className={`${styles.card} flex min-w-0 grow items-center justify-center gap-[0.4em] px-4 py-3 text-center text-balance ${wide ? "col-span-2" : ""}`}
  >
    {children}
  </li>
);

export const BadgeRow = ({ children }: { children: ReactNode }) => (
  <ul className="flex flex-wrap gap-(--card-gutter) text-[13px] leading-snug font-light tabular-nums sm:text-[15px]">
    {children}
  </ul>
);

export const Badges = ({ children }: { children: ReactNode }) => (
  <ul className="grid grid-cols-2 gap-(--card-gutter) text-[13px] leading-snug font-light tabular-nums sm:text-[15px]">
    {children}
  </ul>
);

export const GoogleRating = () => (
  <>
    <span className="font-medium">Google</span>
    <Glyph name="stars" className="aspect-[128/24] h-[0.875em] bg-star" />
    <span>
      <span className="text-star">4,8/5</span> · 294&nbsp;avis
    </span>
  </>
);

export const MemberQuote = ({
  className = `${styles.card} p-5`,
}: {
  className?: string;
}) => (
  <figure className={className}>
    <blockquote className="text-[17px] leading-snug font-light text-balance">
      «&nbsp;Sa synergie est sa force, et cela me plaît dans ce monde si
      concurrentiel.&nbsp;»
    </blockquote>
    <figcaption className="mt-3 text-[13px] text-(--card-muted)">
      <span className="font-medium text-(--card-ink)">Christian Neef</span>,
      NEEF Services, ventilation
    </figcaption>
  </figure>
);

const Member = ({ name, trade }: { name: string; trade: string }) => (
  <li className="flex min-w-0 flex-col py-2.5">
    <span className="text-[15px] font-medium">{name}</span>
    <span className="text-[13px] text-(--card-muted)">{trade}</span>
  </li>
);

export const Members = () => (
  <ul className="grid grid-cols-2 gap-x-4 divide-(--card-line-low) sm:grid-cols-3">
    <Member name="Scale" trade="Architecture" />
    <Member name="Ozan Sanitaire" trade="Sanitaire" />
    <Member name="General Protec" trade="Sécurité" />
    <Member name="Beaulieu Immobilier" trade="Immobilier" />
    <Member name="Lamelle Glass & Store" trade="Vitrerie et stores" />
    <Member name="Entreprise Lazzurri" trade="Peinture et papier peint" />
    <Member name="NEEF Services" trade="Ventilation" />
    <Member name="AHTC Léman" trade="Travaux en hauteur" />
    <Member name="JFP Solutions" trade="Thermographie du bâtiment" />
  </ul>
);

const Stat = ({
  figure,
  children,
}: {
  figure: string;
  children: ReactNode;
}) => (
  <div className={`${styles.card} @container flex min-w-0 flex-col p-5`}>
    <p className="text-[clamp(2rem,16cqw,3rem)] leading-none font-extralight tracking-tight tabular-nums">
      {figure}
    </p>
    <p className="mt-2 text-[14px] leading-snug text-(--card-muted)">
      {children}
    </p>
  </div>
);

export const AuthorityProof = () => (
  <div className={`${styles.bento} mt-8`}>
    <div className="grid grid-cols-2 gap-(--card-gutter)">
      <Stat figure="4,8/5">
        la note Google moyenne des entreprises membres, sur 294&nbsp;avis
      </Stat>
      <Stat figure="9 métiers">
        autour de la même table, une seule entreprise par métier
      </Stat>
    </div>
    <div className={`${styles.card} px-5 py-2`}>
      <Members />
    </div>
    <MemberQuote />
  </div>
);
