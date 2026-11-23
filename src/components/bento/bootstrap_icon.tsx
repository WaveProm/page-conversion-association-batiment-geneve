import styles from "./bootstrap_icon.module.css";

export type icon_name =
  | "calendar-event-fill"
  | "clock-fill"
  | "geo-alt-fill"
  | "info-circle-fill"
  | "p-square-fill"
  | "sign-turn-right"
  | "train-lightrail-front-fill";

type icon_props = {
  name: icon_name;
};

export const Icon = ({ name }: icon_props) => (
  <i
    aria-hidden="true"
    className={`${styles.icon} ${styles[name]} flex size-[1em] shrink-0 bg-current`}
  />
);
