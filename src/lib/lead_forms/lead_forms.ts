import { z } from "zod";

const lead_form_id_schema = z.enum(["rejoindre", "evenement"]);

export type lead_form_id = z.infer<typeof lead_form_id_schema>;

export type lead_form = {
  id: lead_form_id;
  label: string;
  confirmation: "/merci" | "/evenement/merci";
  destination: "ghl" | "sheet";
};

const lead_forms: Record<lead_form_id, lead_form> = {
  rejoindre: {
    id: "rejoindre",
    label: "Demande d'adhésion au réseau",
    confirmation: "/merci",
    destination: "ghl",
  },
  evenement: {
    id: "evenement",
    label: "Inscription à l'événement du mercredi 2 décembre 2026",
    confirmation: "/evenement/merci",
    destination: "sheet",
  },
};

export const trade_field = "trade";

export const lead_form_of = (form_id: string): lead_form | undefined => {
  const parsed = lead_form_id_schema.safeParse(form_id);
  return parsed.success ? lead_forms[parsed.data] : undefined;
};

const text_of = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value.trim() : "";

export const submission_of = (
  form: lead_form,
  form_data: FormData,
): FormData => {
  const submission = new FormData();
  for (const [key, value] of form_data) {
    if (key !== trade_field && key !== "freetext")
      submission.append(key, value);
  }
  const trade = text_of(form_data.get(trade_field));
  const lines = [`Formulaire : ${form.label}`];
  if (trade) lines.push(`Métier : ${trade}`);
  submission.append("freetext", lines.join("\n"));
  return submission;
};
