---
version: alpha
name: alexis.vision — Lab
description: Portfolio de recherche en vision par ordinateur. Direction par défaut « Lab » ; variantes « paper » et « field » dans style.css.
colors:
  light:
    background: "#f6f8fb"
    surface: "#ffffff"
    surface-2: "#eef2f7"
    text: "#0f172a"
    muted: "#526075"
    border: "#dbe2ec"
    accent: "#0e7490"
    accent-strong: "#0b5d74"
    on-accent: "#ffffff"
    accent-soft: "#e0f2f7"
  dark:
    background: "#0b0f14"
    surface: "#121821"
    surface-2: "#18202b"
    text: "#e6edf5"
    muted: "#93a1b3"
    border: "#233041"
    accent: "#22d3ee"
    accent-strong: "#67e8f9"
    on-accent: "#04222a"
    accent-soft: "#0f2a33"
typography:
  display:
    fontFamily: Inter
    fontSize: 3.4rem
    fontWeight: 700
    letterSpacing: -0.025em
    lineHeight: 1.2
  h2:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 700
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    lineHeight: 1.65
  prose:
    fontFamily: Inter
    fontSize: 1.05rem
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 0.8rem
    fontWeight: 500
rounded:
  sm: 4px
  md: 10px
  pill: 999px
spacing:
  gutter: 16px
  max-width: 1120px
  section-y: 4.5rem
components:
  button-primary:
    backgroundColor: "{colors.light.accent}"
    textColor: "{colors.light.on-accent}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.light.surface}"
    borderColor: "{colors.light.border}"
    rounded: "{rounded.md}"
  chip:
    backgroundColor: "{colors.light.accent-soft}"
    textColor: "{colors.light.accent-strong}"
    rounded: "{rounded.pill}"
---

## Overview

Un carnet de laboratoire moderne : sobre, précis, orienté lecture longue. Le contenu (mathématiques, code, schémas) est la vedette ; l'interface s'efface. Sombre et clair sont tous deux de première classe (`prefers-color-scheme`).

## Colors

- **Accent cyan** : seule couleur d'interaction (liens, boutons, éléments actifs, `em` du titre). Jamais décoratif en aplat large.
- **Neutres froids** (slate) pour le texte et les bordures ; `muted` pour les textes secondaires.
- **accent-soft** uniquement pour les chips, badges et encadrés (`.callout`).
- Toujours passer par les variables CSS (`var(--accent)`) ; aucune couleur codée en dur dans les composants.

## Typography

- Inter pour tout le texte ; JetBrains Mono pour les étiquettes techniques (eyebrow, chips, numéros d'étape) et le code.
- Titres resserrés (`letter-spacing` négatif), tailles fluides avec `clamp()`.
- Formules : KaTeX (`\( … \)` en ligne, `\[ … \]` en bloc), auto-hébergé dans `vendor/katex`.

## Layout

- Conteneur max 1120px, gouttière 16px, sections espacées de 2.5–4.5rem.
- Grilles `auto-fill/auto-fit` avec `minmax(min(100%, Xpx), 1fr)` : pas de breakpoint nécessaire pour les cartes.
- Breakpoints : 760px (menu burger, colonnes empilées), 860px (hero), 960px (sommaire de l'article).
- Aucun scroll horizontal de page : les blocs larges (`pre`, tableaux, formules) défilent dans leur propre boîte.

## Elevation & Depth

Bordures 1px plutôt qu'ombres. Une seule ombre portée forte, sur le visuel du hero. Survol des cartes : bordure accent + translation de 2–3px.

## Shapes

Rayon 10px pour cartes, boutons et champs ; pilule pour chips, badges et sélecteur de langue.

## Components

- **Sélecteur de langue** : pilule EN | FR, état actif en aplat accent (`aria-pressed`).
- **Carte projet** : image 16:10, badge optionnel (« In progress »), titre, description, tags mono, liens texte avec flèche.
- **Bandeau feature** (AgriVision) : image + texte en 2 colonnes, empilé sur mobile.
- **Article** : sommaire collant à gauche (desktop), prose limitée à 46rem, `.callout` pour les points clés.

## Do's and Don'ts

- Do : texte bilingue via `<span lang="en">…</span><span lang="fr">…</span>` ; attributs via `data-i18n`.
- Do : images avec `alt`, focus visible, contraste AA dans les deux thèmes.
- Don't : ajouter une nouvelle couleur d'accent, une police ou une dépendance externe sans mettre à jour ce fichier.
- Don't : charger des ressources depuis un CDN (polices et libs sont auto-hébergées dans `vendor/`).
