# SSOP - les sections de la v3 collées dans la v2, après la section autorité de l'événement et de la landing

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| inscription à l'événement | `FormData` du formulaire collé de `EventBooking` | `submit_lead` lié au form id `evenement` par le `LeadForm` de la v2 | `lead_form_of` puis `ghl_submission_of` de `lib/lead_forms/lead_forms.ts`, inchangés | clés `given-name`, `family-name`, `email`, `tel`, `organization` du dictionnaire, et `trade_field` pour le corps de métier | un corps de métier posté sous `organization-title`, clé hors du dictionnaire que GoHighLevel ne lit jamais |
| demande d'adhésion | `FormData` du formulaire collé de `LandingJoin` | `submit_lead` lié au form id `rejoindre` | les mêmes | clés `given-name`, `family-name`, `email`, `organization`, et `trade_field` pour le métier | le même métier perdu; une action serveur de la v3 dans la v2 |
| nom d'un champ | le JSX des deux formulaires collés | l'attribut `name` et les attributs d'autocomplétion du `Field` collé | le type checker | `field_key` = `Exclude<dictionary_key, "freetext">` ou `typeof trade_field`, `freetext` gardé pour la zone de texte | un champ dont le nom n'a pas d'attributs, un nom que `ghl_submission_of` ne sait pas lire |
| photo collée | `public/images/{04,05,06,07,08,09,14,15,16,17}.jpg` et `public/{geneva_aerial_view,geneva_aerial_view_blurred,vieux_grenadiers_blurred}.jpg`, `public/vieux_grenadiers.webp` de la v3 à `a6ab21f`, `18.jpg` identique à `09.jpg` | `next/image` | le build, qui échoue sur un fichier absent | `bento_photo` = `src`, `width`, `height` sous `/images/`; `veiled_photo` = `bento_photo` et `veil`, la classe `[--photo-mask:#hex]` de sa teinte dominante | une photo de carte ou de scène sans la teinte de son voile, un voile posé sur une photo de split ou du lieu |
| icône collée | `public/icons/{calendar-event-fill,clock-fill,geo-alt-fill,p-square-fill,sign-turn-right}.svg` de la v3 | un masque CSS | le build | `icon_name`, union des cinq noms | une icône sans fichier sous `public/symbols/` |
| position de la copie floue | les `DOMRect` du navigateur | les variables `--copy-*` de la copie | `align_with_backdrop` de la v3, inchangé | quatre longueurs en px et un `object-position` | une copie visible avant d'être alignée sur son fond |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `bento_photos`, `bento_photo`, `veiled_photo` | les fichiers de `public/images/` | none | les photos collées, déclarées à côté de `kept_images` | `src/lib/kept_images.ts` |
| `cn` | les jetons du thème | `...classes: ClassNameValue[]` | `string` | `src/lib/utils.ts` |
| `growth_curve` | none | `points`, `ticks` | `curve` | `src/lib/growth_curve.ts` |
| `align_with_backdrop` | none | `copy: HTMLElement` | `() => void` | `src/lib/align_with_backdrop.ts` |
| jetons de la v3, `context-dark`, `font-system` | none | none | classes Tailwind | `src/app/globals.css` |
| `Bento`, `Card` | `cn` | `as`, `className`, `children` | JSX | `src/components/bento/bento.tsx` |
| `SectionTitle`, `ItemTitle` | none | `title`, `children` | JSX | `src/components/bento/title_block.tsx` |
| `Icon` | les icônes de `public/symbols/` | `name: icon_name` | JSX | `src/components/bento/bootstrap_icon.tsx` |
| `Button` | `cn` | `tone`, `href`, `children` | JSX | `src/components/bento/button.tsx` |
| `SectionFrame`, `SceneFrame` | none | `id`, `media` ou `photo`, `children` | JSX | `src/components/bento/section_frame.tsx`, `scene_frame.tsx` |
| `ScenePhoto`, `SplitPhoto`, `CardPhoto` | `bento_photo`, `veiled_photo`, `cn` | `photo`, `sizes`, `crop` | JSX | `src/components/bento/photo.tsx` |
| `Field` | `dictionary_key`, `trade_field`, `cn` | `name: field_key`, `label`, `required`, `className` | JSX | `src/components/bento/field.tsx` |
| `GrowthChart` | `growth_curve` | `label`, `points`, `ticks` | JSX | `src/components/bento/growth_chart.tsx` |
| `GlassCopy` | `align_with_backdrop`, `bento_photo` | `bento_photo` | JSX | `src/components/bento/glass_copy.tsx` |
| `Chips`, `Chip`, `Pill`, `Quote`, `PhotoCard`, `KeyFigure`, `Step` | `Bento`, `Card`, `Icon`, `ItemTitle`, `cn` | leurs props de la v3 | JSX | `src/components/bento/{chip,pill,quote,photo_card,key_figure,step}.tsx` |
| `GlassBento`, `GlassPill` | `GlassCopy` | `copy`, `mark`, `action`, `children` | JSX | `src/components/bento/event_glass.tsx` |
| `EventVenue` | `Icon`, `GlassBento`, `GlassPill`, `GlassCopy`, `bento_photos`, `directions_url` | none | JSX | `src/components/bento/event_venue.tsx` |
| `EventIntroductions`, `EventTimeline`, `EventGuests`, `EventBooking` | les composants de `bento/`, `LeadForm` de la v2, `trade_field` | none | JSX | `src/sections/event_bento.tsx` |
| `LandingReturns`, `LandingRevenue`, `LandingExclusivity`, `LandingSteps`, `LandingFit`, `LandingJoin` | les composants de `bento/`, `LeadForm` de la v2, `trade_field` | none | JSX | `src/sections/landing_bento.tsx` |
| les deux pages | les sections de la v2 jusqu'à l'autorité, les sections collées, `font-system` | none | pages | `src/app/evenement/page.tsx`, `src/app/page.tsx` |

Edges: les photos et `EventVenue` lisent `bento_photos`; `Bento`, `Card`, `Button`, `KeyFigure`, `Step`, `Field`, `Chip` et les photos lisent `cn`; `GrowthChart` lit `growth_curve`; `GlassCopy` lit `align_with_backdrop`; `Chip`, `Pill`, `Quote`, `PhotoCard`, `KeyFigure`, `Step` lisent `Bento` ou `Card`; `GlassBento` et `GlassPill` lisent `GlassCopy`; `EventVenue` lit les surfaces de verre; les sections lisent les composants et `LeadForm`; les pages lisent les sections.
Boundary data: les fichiers de `public/`, le `FormData`, les `DOMRect`.

Sort:

1. `kept_images.ts`, `utils.ts`, `growth_curve.ts`, `align_with_backdrop.ts`, `globals.css`, les fichiers de `public/`
2. `bento.tsx`, `title_block.tsx`, `bootstrap_icon.tsx`, `button.tsx`, `section_frame.tsx`, `scene_frame.tsx`, `photo.tsx`, `field.tsx`, `growth_chart.tsx`, `glass_copy.tsx`
3. `chip.tsx`, `pill.tsx`, `quote.tsx`, `photo_card.tsx`, `key_figure.tsx`, `step.tsx`, `event_glass.tsx`
4. `event_venue.tsx`
5. `event_bento.tsx`, puis `landing_bento.tsx`
6. `evenement/page.tsx`, puis `page.tsx`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `kept_images` | quel fichier se montre où et sous quel masque, désormais aussi la teinte du voile de chaque photo collée | `bento_photos.<nom>` donne `src`, `width`, `height`, et `veil` pour une photo de carte ou de scène |
| `utils` | quelles classes en écrasent d'autres, sachant les jetons du thème | `cn(...)` fusionne comme Tailwind les ordonne |
| `globals.css` | les jetons de la v3, son contexte sombre et sa pile de polices, sans toucher un jeton de la v2 | les noms des jetons; `context-dark` change les couleurs de son sous-arbre; `font-system` pose la police de la v3 |
| `bento/bento` | l'aspect d'un cadre et d'une carte de la v3 | `as`, `className` |
| `bento/photo` | comment une photo collée se dessine: optimiseur, recadrage, voile selon le cadre | `photo`, `sizes`, `crop` |
| `bento/field` | les attributs d'autocomplétion de chaque clé et l'aspect d'un champ de la v3 | `name`, `label`, `required`; le métier passe par `trade_field` |
| `bento/button` | l'aspect d'un bouton de la v3, lien ou envoi | `href` absent rend un bouton d'envoi; `tone` |
| `bento/event_venue` | comment la scène du lieu se dessine: photo aérienne ancrée sur la rade, façade, verre | rien, le composant est autonome; il lit `directions_url` |
| `bento/glass_copy` et `align_with_backdrop` | comment la copie floue suit son fond | un parent `data-glass-scene` qui contient un `data-glass-backdrop` |
| `growth_curve` | la géométrie de la courbe de croissance | `points` et `ticks`, au moins deux de chaque |
| `event_bento`, `landing_bento` | le texte, l'ordre et la composition des sections collées | rien, chaque section est une composition sans props |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| un envoi est en cours | `LeadForm` de la v2 (`useActionState`) | son fieldset | `LeadForm` |
| un envoi a échoué | `LeadForm` de la v2 | la notice d'échec passée par la section | `submit_lead` par `LeadForm` |
| la position de chaque copie floue | `align_with_backdrop`, une closure par copie | la copie, par ses variables `--copy-*` | `align_with_backdrop` |

## Amendments
