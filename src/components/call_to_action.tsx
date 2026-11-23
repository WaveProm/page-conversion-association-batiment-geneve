import type { ReactNode } from "react";
import styles from "./call_to_action.module.css";

const tone_classes = {
  principal:
    "border-(--card-selected) bg-(--card-selected) text-(--card-on-selected)",
  secondary: "border-(--card-line-low) bg-(--card-wash) text-(--card-ink)",
  brand: "border-logo-red bg-logo-red text-white",
};

export const Chevrons = () => (
  <span
    aria-hidden="true"
    className="ml-auto flex shrink-0 gap-0.5 pl-3.5 text-[20px] leading-none font-light sm:text-[18px]"
  >
    <span className={styles.chevron}>&rsaquo;</span>
    <span className={styles.chevron}>&rsaquo;</span>
    <span className={styles.chevron}>&rsaquo;</span>
  </span>
);

export const call_to_action_classes = (
  tone: keyof typeof tone_classes = "principal",
) =>
  `flex min-h-14 w-full min-w-0 cursor-pointer items-center rounded-(--card-radius) border px-4 py-3.5 text-left text-[16px] leading-snug font-medium sm:min-h-12 sm:py-3 sm:text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--card-ink) disabled:opacity-60 ${tone_classes[tone]}`;

export const CallToAction = ({
  href,
  tone = "principal",
  external = false,
  children,
}: {
  href: string;
  tone?: keyof typeof tone_classes;
  external?: boolean;
  children: ReactNode;
}) => (
  <a
    href={href}
    className={call_to_action_classes(tone)}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    <span className="min-w-0">{children}</span>
    <Chevrons />
  </a>
);
