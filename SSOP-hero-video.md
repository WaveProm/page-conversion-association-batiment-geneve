# SSOP - the video behind the hero of both pages

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| hero video | `public/videos/hero.mp4`, the H.264 encode of the desktop film of https://power-team-cbi.ch/, and its first frame `public/videos/hero_poster.jpg` | the `<video>` behind the hero | the build, which serves both files from `public/` | `src` and `poster`, two paths | a hero with no poster, a black frame while nothing plays |
| outcome of `play()` | the browser | `keep_playing` | the rejection of the promise `play()` returns | `DOMException` whose `name` is `NotAllowedError`, `AbortError` or another | a refusal swallowed in silence, a refusal never unlocked by the next gesture |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `keep_playing` | a mounted `HTMLVideoElement` | `video: HTMLVideoElement` | `() => void`, which stops every listener | `src/lib/background_video.ts` |
| `HeroVideo` | `keep_playing` | `src: string, poster: string` | JSX | `src/components/hero_video.tsx` |
| `Hero` | `HeroVideo` | `heading, proof, actions, details` | JSX | `src/components/hero.tsx` |
| `LandingHero`, `EventHero` | `Hero` | none | JSX | `src/sections/landing.tsx`, `src/sections/event.tsx` |

Edges: `HeroVideo` needs `keep_playing`; `Hero` needs `HeroVideo`; both heroes need `Hero`.
Boundary data: the two files of `public/videos/`, the outcome of `play()`.

Sort:

1. `background_video.ts`
2. `hero_video.tsx`
3. `hero.tsx`
4. `landing.tsx`, `event.tsx`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `background_video` | how a muted background video starts and keeps playing on every engine, the refusals of WebKit included | `keep_playing(video)` starts it, retries on media and page events, unlocks it on the first gesture after a refusal, and returns the function that removes its listeners |
| `hero_video` | which file plays behind the hero, its poster and its fit | `src` and `poster` |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| `play()` was refused, a gesture unlock is armed | `keep_playing`, one closure per element | its gesture listeners | `keep_playing` |
| retries left before the next `playing` event | `keep_playing` | its media event listeners | `keep_playing` |

## Amendments
- `src/lib/kept_videos.ts` holds each kept video with its poster, `SplitSection` takes an image or a video, `LoopingVideo` plays both; it began as `hero_videos.ts`, `Hero` takes one by its `video` prop: the landing plays `power_team`, the film of the old page, the event page plays `wine_glasses`, the Artlist shot the human chose on 23.11.
- Les heros des deux pages jouent `power_team`, désormais l'encodage de « Power Team sans sous-titres », sans texte incrusté; `wine_glasses` reste dans `kept_videos`, inutilisé.
