import type { Metadata } from "next";
import { EventVenue } from "@/components/bento/event_venue";
import { share_preview } from "@/lib/share_preview";
import { EventHero, EventMemberQuote } from "@/sections/event";
import {
  EventBooking,
  EventQuestions,
  EventTimeline,
} from "@/sections/event_bento";

const title = "Mercredi 2 décembre, Aux Vieux-Grenadiers";

const description =
  "Mercredi 2 décembre, de 12 h à 14 h, Aux Vieux-Grenadiers à Genève : présentez votre entreprise aux dirigeants de la construction, du bâtiment et de l'immobilier. 30 places.";

export const metadata: Metadata = {
  title,
  description,
  ...share_preview(title, description),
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
