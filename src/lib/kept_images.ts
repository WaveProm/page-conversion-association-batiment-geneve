export type kept_image = {
  src: `/images/${string}.${"png" | "jpg"}`;
  width: number;
  height: number;
  mask: string;
  aspect: string;
};

export const kept_images = {
  lunch_table: {
    src: "/images/lunch_table.png",
    width: 2688,
    height: 1520,
    mask: "from-[#111419]",
    aspect: "aspect-[2688/1520]",
  },
  alone_at_night: {
    src: "/images/alone_at_night.png",
    width: 1792,
    height: 2240,
    mask: "from-[#10141e]",
    aspect: "aspect-[4/5]",
  },
  meeting_support: {
    src: "/images/meeting_support.jpg",
    width: 2400,
    height: 1600,
    mask: "from-[#73655b]",
    aspect: "aspect-[3/2]",
  },
  round_table: {
    src: "/images/round_table.png",
    width: 2048,
    height: 1360,
    mask: "from-[#111419]",
    aspect: "aspect-[2048/1360]",
  },
  recommended_plumber: {
    src: "/images/recommended_plumber.png",
    width: 1792,
    height: 2240,
    mask: "from-[#111419]",
    aspect: "aspect-[4/5]",
  },
  card_handover: {
    src: "/images/card_handover.png",
    width: 2688,
    height: 1520,
    mask: "from-[#10161e]",
    aspect: "aspect-[2688/1520]",
  },
  standing_lunch: {
    src: "/images/standing_lunch.png",
    width: 2688,
    height: 1520,
    mask: "from-[#111419]",
    aspect: "aspect-[2688/1520]",
  },
  van_lunch: {
    src: "/images/van_lunch.png",
    width: 1792,
    height: 2240,
    mask: "from-[#10141e]",
    aspect: "aspect-[4/5]",
  },
  business_cards: {
    src: "/images/business_cards.png",
    width: 1792,
    height: 2240,
    mask: "from-[#10131e]",
    aspect: "aspect-[4/5]",
  },
  pitch_circle: {
    src: "/images/pitch_circle.png",
    width: 2048,
    height: 1360,
    mask: "from-[#10111e]",
    aspect: "aspect-[2048/1360]",
  },
  carouge_street: {
    src: "/images/carouge_street.png",
    width: 1792,
    height: 2240,
    mask: "from-[#10141e]",
    aspect: "aspect-[4/5]",
  },
} satisfies Record<string, kept_image>;
