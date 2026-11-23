export type kept_video = {
  src: `/videos/${string}.mp4`;
  poster: `/videos/${string}.jpg`;
};

export const kept_videos = {
  power_team: {
    src: "/videos/power_team.mp4",
    poster: "/videos/power_team_poster.jpg",
  },
  wine_glasses: {
    src: "/videos/wine_glasses.mp4",
    poster: "/videos/wine_glasses_poster.jpg",
  },
  city_lights: {
    src: "/videos/city_lights.mp4",
    poster: "/videos/city_lights_poster.jpg",
  },
} satisfies Record<string, kept_video>;
