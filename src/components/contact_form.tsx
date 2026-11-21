import type { lead_form_id } from "@/lib/lead_forms/lead_forms";
import { trade_field } from "@/lib/lead_forms/lead_forms";
import { Chevrons, call_to_action_classes } from "./call_to_action";
import styles from "./card.module.css";
import { LeadForm } from "./lead_form";
import { TextField } from "./text_field";

export const ContactForm = ({
  form_id,
  submit,
}: {
  form_id: lead_form_id;
  submit: string;
}) => (
  <LeadForm
    form_id={form_id}
    className={`${styles.root} ${styles.light} ${styles.bento} grid-cols-1 sm:grid-cols-2`}
    failure={
      <p
        role="alert"
        className="px-2 pb-1 text-[13px] text-[#c62828] sm:col-span-2"
      >
        L&apos;envoi n&apos;a pas abouti. Réessayez dans un instant.
      </p>
    }
  >
    <TextField name="given-name" label="Prénom" autoComplete="given-name" />
    <TextField name="family-name" label="Nom" autoComplete="family-name" />
    <TextField
      name="email"
      label="Courriel"
      type="email"
      inputMode="email"
      autoComplete="email"
    />
    <TextField
      name="tel"
      label="Téléphone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
    />
    <TextField
      name="organization"
      label="Entreprise"
      autoComplete="organization"
    />
    <TextField
      name={trade_field}
      label="Métier"
      autoComplete="organization-title"
    />
    <button
      type="submit"
      className={`${call_to_action_classes()} sm:col-span-2`}
    >
      <span className="min-w-0">{submit}</span>
      <Chevrons />
    </button>
  </LeadForm>
);
