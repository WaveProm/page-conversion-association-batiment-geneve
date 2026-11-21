const glyph_masks = {
  shield:
    "[mask:url(/symbols/symbol-checkmark-shield-fill.svg)_center/contain_no-repeat]",
  stars: "[mask:url(/symbols/five-stars.svg)_center/contain_no-repeat]",
  calendar: "[mask:url(/symbols/calendar.svg)_center/contain_no-repeat]",
  pin: "[mask:url(/symbols/pin.svg)_center/contain_no-repeat]",
  people: "[mask:url(/symbols/people.svg)_center/contain_no-repeat]",
  card: "[mask:url(/symbols/card.svg)_center/contain_no-repeat]",
  ticket: "[mask:url(/symbols/ticket.svg)_center/contain_no-repeat]",
  exchange: "[mask:url(/symbols/handshake.svg)_center/contain_no-repeat]",
  chart: "[mask:url(/symbols/chart.svg)_center/contain_no-repeat]",
};

export type glyph_name = keyof typeof glyph_masks;

export const Glyph = ({
  name,
  className = "size-[1.25em] bg-current",
}: {
  name: glyph_name;
  className?: string;
}) => (
  <span
    aria-hidden="true"
    className={`inline-block shrink-0 ${glyph_masks[name]} ${className}`}
  />
);
