import "server-only";
import { calendar_url } from "@/lib/event";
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
  subject:
    "🟢 Ta place du mercredi 2 décembre est réservée, réponds « OK » pour la confirmer",
  text: [
    greeting(fields.given_name),
    "",
    "Ta place est réservée pour le déjeuner de l'Association Bâtiment Genève.",
    "Pour la confirmer, réponds « OK » à ce mail.",
    "",
    "Mercredi 2 décembre, de 12h à 14h",
    "Restaurant des Vieux-Grenadiers, Rue de Carouge 92, 1205 Genève",
    "Entrée offerte, fondue à 42 CHF, hors boissons",
    "",
    "Au programme, un tour de présentation : chaque patron présente son entreprise en 30 secondes.",
    "Prends tes cartes de visite, une pour chaque invité.",
    "",
    "Pour venir :",
    "Tram 12 et 18, bus 91, arrêt Augustins, à 1 min à pied",
    "Parking Migros de la rue Dancet, à 4 min à pied",
    "",
    `Ajoute le 2 décembre à ton agenda : ${calendar_url}`,
    "",
    "Un empêchement ? Réponds à ce mail, et nous libérerons ta place pour un autre patron.",
    "",
    "Au plaisir de t'accueillir à notre table,",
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
