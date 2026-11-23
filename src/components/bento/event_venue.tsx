import Image from "next/image";
import { directions_url } from "@/lib/event";
import { bento_photos } from "@/lib/kept_images";
import { Icon } from "./bootstrap_icon";
import { GlassBento, GlassPill } from "./event_glass";
import scene from "./event_scene.module.css";
import styles from "./event_venue.module.css";
import { GlassCopy } from "./glass_copy";

const aerial_copy = bento_photos.geneva_aerial_view_blurred;

export const EventVenue = () => (
  <section className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:py-20">
    <div
      data-glass-scene
      className={`${scene.scene} ${styles.scene} ${scene.hairline} ${scene.light} rounded-(--radius-scene) text-white`}
    >
      <div aria-hidden="true" className={styles.geo}>
        <div data-glass-backdrop className={styles.aerial}>
          <Image
            src={bento_photos.geneva_aerial_view.src}
            alt=""
            fill
            sizes="(min-width: 64rem) 91rem, 153rem"
            quality={100}
            className={styles.aerialPhoto}
          />
        </div>
      </div>

      <div className="grid gap-(--pad-scene) p-(--pad-scene) lg:grid-cols-[minmax(0,var(--card-w))_minmax(0,1fr)]">
        <div
          data-glass-scene
          className={`${scene.hairline} ${scene.light} ${styles.photo} @container flex h-(--card-h) flex-col justify-end rounded-(--radius-bento) p-[calc(var(--pad-bento)+var(--pad-card))]`}
        >
          <Image
            src={bento_photos.vieux_grenadiers.src}
            alt="La façade rose de la Société des Vieux-Grenadiers et sa terrasse"
            fill
            sizes="(min-width: 1024px) 440px, 100vw"
            quality={100}
            data-glass-backdrop
            className="object-cover object-[60%_50%]"
          />
          <div
            className={`${styles.scrim} relative z-1 flex flex-col items-start gap-(--pad-card)`}
          >
            <h2 className="text-[calc(100cqw/14)] leading-[1.08] font-light tracking-[-0.03em] whitespace-nowrap">
              Restaurant des Vieux-Grenadiers
            </h2>
            <div className="flex flex-col items-center gap-(--pad-card)">
              <time
                dateTime="2026-12-02"
                className={`${scene.hairline} ${scene.hairlineY} ${scene.light} ${scene.frost} flex aspect-square w-[calc(6*var(--radius-box))] flex-col rounded-(--radius-box)`}
              >
                <GlassCopy {...bento_photos.vieux_grenadiers_blurred} />
                <span
                  className={`${styles.band} py-1.5 text-center text-[13px] font-medium text-white`}
                >
                  Mercredi
                </span>
                <span className="flex flex-1 flex-col items-center justify-center">
                  <span className="text-[3.5rem] leading-none font-light tracking-[-0.04em]">
                    2
                  </span>
                  <span className="text-sm">décembre</span>
                </span>
              </time>
              <p className="text-[clamp(1.875rem,7.5vw,2.25rem)] leading-[1.08] font-light tracking-[-0.03em]">
                12h-14h
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-(--pad-scene) lg:items-end">
          <GlassBento copy={aerial_copy}>
            <ul className="grid gap-(--pad-bento)">
              <GlassPill
                copy={aerial_copy}
                mark={<Icon name="geo-alt-fill" />}
                action={
                  <a
                    href={directions_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${scene.hairline} ${scene.soft} ${scene.action} flex h-[calc(2*var(--radius-box)+var(--pad-bento))] w-full shrink-0 items-center justify-center gap-2 rounded-(--radius-box) px-[calc(var(--pad-card)+var(--pad-bento))] text-sm sm:w-auto lg:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                  >
                    <Icon name="sign-turn-right" />
                    Découvrir mon itinéraire
                  </a>
                }
              >
                <p>Rue de Carouge&nbsp;92, 1205&nbsp;Genève</p>
              </GlassPill>
              <GlassPill
                copy={aerial_copy}
                mark={<Icon name="p-square-fill" />}
              >
                <p>Parking Migros de la rue Dancet</p>
                <p className="text-sm font-light text-white/90">
                  4&nbsp;min à pied
                </p>
              </GlassPill>
              <GlassPill
                copy={aerial_copy}
                mark={<Icon name="train-lightrail-front-fill" />}
              >
                <p>Tram&nbsp;12 et&nbsp;18, bus&nbsp;91</p>
                <p className="text-sm font-light text-white/90">
                  Arrêt Augustins, 1&nbsp;min à pied
                </p>
              </GlassPill>
            </ul>
          </GlassBento>
        </div>
      </div>
    </div>
  </section>
);
