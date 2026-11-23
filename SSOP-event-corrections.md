# SSOP - les corrections de Gray du 23.11 sur les heros des deux pages et le lieu de l'événement

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| sur-titre du hero | les mots de Gray, un littéral de la section | le `p` au-dessus du titre de `HeroTitle` | le type checker | `eyebrow?: ReactNode`, l'italique porté par une classe de la section qui l'écrit | un sur-titre en italique sur la landing, que Gray n'a pas demandé |
| lignes sous les boutons du hero | un littéral de la section | le `p` sous les boutons de `Hero` | le type checker | `details?: ReactNode`, le `p` rendu seulement s'il y en a | un `p` vide qui garde sa marge sous les boutons de l'événement |
| pill du hero | un littéral de la section | `Badge` dans `BadgeRow` | aucune, des classes Tailwind | padding horizontal 16 px, vertical 12 px | un pill dont le texte touche ses bords |
| ligne d'accès du lieu | la PR #4 de la v3 : Fondation des Parkings, horaire officiel suisse du 2.12.2026, OpenStreetMap | une ligne `GlassPill` de `EventVenue` | aucune, des littéraux du JSX | le nom, puis le temps de marche ; pour le tram, les lignes, puis l'arrêt et le temps de marche | un parking ou un arrêt nommé sans son temps de marche |
| nom d'icône | un littéral du JSX | `Icon` | le type checker | `icon_name`, plus `train-lightrail-front-fill` | une icône sans fichier sous `public/symbols/` |
| fait de l'événement | les mots de Gray, des littéraux du JSX | le pill du hero, la carte des invités | aucune | texte | une page qui annonce « Entrée libre » |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `Hero`, `HeroTitle` | `LoopingVideo` | `details?: ReactNode`, `eyebrow?: ReactNode`, le reste inchangé | JSX | `src/components/hero.tsx` |
| `Badge` | `card.module.css` | inchangés | JSX | `src/components/proof.tsx` |
| `Icon` | le fichier SVG de bootstrap-icons 1.13.1 | inchangés | JSX | `src/components/bento/bootstrap_icon.tsx`, `.module.css`, `public/symbols/train-lightrail-front-fill.svg` |
| `EventVenue` | `Icon`, `GlassPill` | none | JSX | `src/components/bento/event_venue.tsx` |
| `EventHero`, `EventPractical` | `Hero`, `HeroTitle`, `Badge` | none | JSX | `src/sections/event.tsx` |
| `EventGuests` | `Card` | none | JSX | `src/sections/event_bento.tsx` |

Edges: `EventHero` lit `Hero`, `HeroTitle` et `Badge`; `LandingHero` lit les mêmes, sans changement de ses mots; `EventVenue` lit `Icon`.
Boundary data: les mots de Gray, le parking, l'arrêt et leurs temps de marche établis dans la PR #4 de la v3.

Sort:

1. `hero.tsx`, `proof.tsx`, `bootstrap_icon.tsx` et son fichier
2. `event_venue.tsx`
3. `event.tsx`, puis `event_bento.tsx`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `hero` | la mise en page du hero, son sur-titre et ses lignes sous les boutons | `eyebrow` est un nœud, sa forme vient de l'appelant; sans `details`, aucune ligne sous les boutons |
| `proof` `Badge` | l'aspect d'un pill du hero | inchangé |
| `bento/bootstrap_icon` | quel fichier dessine une icône, teintée par la couleur du texte | `name` est une des icônes copiées, le tram parmi elles |
| `bento/event_venue` | les mots des lignes d'accès; la mise en page, la vue aérienne, le bento et les jetons restent ceux de la v3 | rien, le composant est autonome |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun | - | - | - |

## Amendments
- L'icône tram reçoit un `<title>` comme les autres icônes copiées : sans lui, la règle `noSvgWithoutTitle` de Biome refuse le fichier.
- Le sur-titre de l'événement garde la taille de celui de la landing, déjà plus petit que le titre : seul l'italique le distingue.
- `Badge` prend `grow` : les pills remplissent chaque rangée de `BadgeRow`, sans espace vide en bout de rangée, à la demande de Gray.
