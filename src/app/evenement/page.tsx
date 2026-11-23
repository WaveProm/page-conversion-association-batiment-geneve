import type { Metadata } from "next";
import { EventVenue } from "@/components/bento/event_venue";
import { EventHero, EventMemberQuote } from "@/sections/event";
import {
  EventBooking,
  EventQuestions,
  EventTimeline,
} from "@/sections/event_bento";

export const metadata: Metadata = {
  title: "Mercredi 2 décembre, Aux Vieux-Grenadiers",
  description:
    "Mercredi 2 décembre, de 12 h à 14 h, Aux Vieux-Grenadiers à Genève : présentez votre entreprise aux patrons de la construction, du bâtiment et de l'immobilier. 30 places.",
};

const EventPage = () => (
  <main>
    <EventHero />
    <EventMemberQuote />
    <div className="font-system">
      <EventTimeline />
      <EventVenue />
      <EventQuestions />
      <EventBooking />
    </div>
  </main>
);

export default EventPage;
