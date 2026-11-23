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

export type bento_photo = {
  src: `/images/${string}.${"jpg" | "webp"}`;
  width: number;
  height: number;
};

export type veiled_photo = bento_photo & {
  veil: `[--photo-mask:#${string}]`;
};

export const bento_photos = {
  desk_laughter: {
    src: "/images/desk_laughter.jpg",
    width: 3200,
    height: 2133,
    veil: "[--photo-mask:#15181e]",
  },
  site_plans: {
    src: "/images/site_plans.jpg",
    width: 3200,
    height: 2134,
    veil: "[--photo-mask:#1e1915]",
  },
  phone_laughter: {
    src: "/images/phone_laughter.jpg",
    width: 2143,
    height: 3200,
  },
  empty_restaurant: {
    src: "/images/empty_restaurant.jpg",
    width: 3200,
    height: 2145,
  },
  smiling_craftsman: {
    src: "/images/smiling_craftsman.jpg",
    width: 3200,
    height: 2227,
    veil: "[--photo-mask:#1b151e]",
  },
  glass_buffet: {
    src: "/images/glass_buffet.jpg",
    width: 3200,
    height: 1798,
    veil: "[--photo-mask:#151a1e]",
  },
  standing_chat: {
    src: "/images/standing_chat.jpg",
    width: 3200,
    height: 2134,
    veil: "[--photo-mask:#151a1e]",
  },
  evening_table: {
    src: "/images/evening_table.jpg",
    width: 3200,
    height: 2145,
    veil: "[--photo-mask:#1e1516]",
  },
  blank_cards: {
    src: "/images/blank_cards.jpg",
    width: 3200,
    height: 2133,
    veil: "[--photo-mask:#131920]",
  },
  glass_hall: {
    src: "/images/glass_hall.jpg",
    width: 3200,
    height: 2130,
    veil: "[--photo-mask:#151a1e]",
  },
  geneva_aerial_view: {
    src: "/images/geneva_aerial_view.jpg",
    width: 3680,
    height: 2560,
  },
  geneva_aerial_view_blurred: {
    src: "/images/geneva_aerial_view_blurred.jpg",
    width: 700,
    height: 487,
  },
  vieux_grenadiers: {
    src: "/images/vieux_grenadiers.webp",
    width: 1000,
    height: 1350,
  },
  vieux_grenadiers_blurred: {
    src: "/images/vieux_grenadiers_blurred.jpg",
    width: 700,
    height: 945,
  },
} satisfies Record<string, bento_photo | veiled_photo>;
