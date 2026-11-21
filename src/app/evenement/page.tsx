import type { Metadata } from "next";
import {
  EventAuthority,
  EventHero,
  EventPain,
  EventPractical,
  EventProgram,
  EventRegistration,
} from "@/sections/event";

export const metadata: Metadata = {
  title: "Mercredi 2 décembre, Aux Vieux-Grenadiers",
  description:
    "Mercredi 2 décembre, de 12 h à 14 h, Aux Vieux-Grenadiers à Genève : présentez votre entreprise aux patrons de la construction, du bâtiment et de l'immobilier. Entrée gratuite, 30 places.",
};

const EventPage = () => (
  <main>
    <EventHero />
    <EventPain />
    <EventAuthority />
    <EventProgram />
    <EventPractical />
    <EventRegistration />
  </main>
);

export default EventPage;
