import "server-only";
import type { mail_config } from "./config";
import {
  copy_labels,
  type mail_field,
  mail_field_schema,
  type mail_fields,
  sender_name_of,
} from "./form_table";

export type mail_message = {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
};

export type lead_fields = mail_fields & { email: string };

const greeting = (given_name: string | undefined) =>
  given_name ? `Bonjour ${given_name},` : "Bonjour,";

export const confirmation_message = (
  fields: lead_fields,
  config: mail_config,
): mail_message => ({
  from: config.from,
  to: fields.email,
  replyTo: config.inbox,
  subject: "🟢 Ta place au déjeuner du mercredi 2 décembre est réservée",
  text: [
    greeting(fields.given_name),
    "",
    "Ta place au déjeuner des patrons du bâtiment est réservée.",
    "",
    "Mercredi 2 décembre, 12h-14h, Aux Vieux-Grenadiers, Rue de Carouge 92, 1205 Genève.",
    "",
    "Un empêchement ? Réponds simplement à ce mail.",
    "",
    "Erik Wagenaar",
    "Président de l'Association Bâtiment Genève",
  ].join("\n"),
});

const copy_line = (field: mail_field, fields: mail_fields) =>
  `${copy_labels[field]} : ${fields[field] ?? ""}`;

export const copy_message = (
  fields: mail_fields,
  config: mail_config,
): mail_message => ({
  from: config.from,
  to: config.inbox,
  replyTo: fields.email ?? config.inbox,
  subject: `Nouvelle demande de ${sender_name_of(fields)}`,
  text: mail_field_schema.options
    .map((field) => copy_line(field, fields))
    .join("\n"),
});
