---
version: alpha
name: alexis.vision — Field
description: Portfolio de recherche en vision par ordinateur, ancré dans l'agriculture et l'environnement.
colors:
  light:
    background: "#f4f6f0"
    surface: "#ffffff"
    surface-2: "#e9eee2"
    text: "#1d2a1f"
    muted: "#5b6b5d"
    border: "#d9e0d2"
    accent: "#3f7d3a"
    accent-strong: "#2f6230"
    on-accent: "#ffffff"
    accent-soft: "#e3eedb"
  dark:
    background: "#111611"
    surface: "#1a211a"
    surface-2: "#222b22"
    text: "#e4ebe0"
    muted: "#9fae9c"
    border: "#2c372b"
    accent: "#8cc97f"
    accent-strong: "#b2e0a7"
    on-accent: "#0f1a0e"
    accent-soft: "#233322"
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 3.4rem
    fontWeight: 700
    letterSpacing: -0.02em
    lineHeight: 1.2
  h2:
    fontFamily: Space Grotesk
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
  md: 16px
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

Un carnet de terrain moderne : naturel, lumineux, orienté lecture longue. Les verts évoquent les parcelles agricoles, fil rouge des projets (AgriVision). Le contenu (mathématiques, code, schémas) est la vedette ; l'interface s'efface. Sombre et clair sont tous deux de première classe (`prefers-color-scheme`).

## Colors

- **Accent vert** : seule couleur d'interaction (liens, boutons, éléments actifs, `em` du titre). Jamais décoratif en aplat large.
- **Neutres verdâtres** pour le texte et les bordures ; `muted` pour les textes secondaires.
- **accent-soft** uniquement pour les chips, badges et encadrés (`.callout`).
- Toujours passer par les variables CSS (`var(--accent)`) ; aucune couleur codée en dur dans les composants.

## Typography

- Space Grotesk pour les titres, Inter pour le texte courant ; JetBrains Mono pour les étiquettes techniques (eyebrow, chips, numéros d'étape) et le code.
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

Rayon 16px pour cartes, boutons et champs ; pilule pour chips, badges et sélecteur de langue.

## Components

- **Sélecteur de langue** : pilule EN | FR, état actif en aplat accent (`aria-pressed`).
- **Carte projet** : image 16:10, badge optionnel (« In progress »), titre, description, tags mono, liens texte avec flèche.
- **Bandeau feature** (AgriVision) : image + texte en 2 colonnes, empilé sur mobile.
- **Article** : sommaire collant à gauche (desktop), prose limitée à 46rem, `.callout` pour les points clés.

## Do's and Don'ts

- Do : texte bilingue via `<span lang="en">…</span><span lang="fr">…</span>` ; attributs via `data-i18n`.
- Do : images avec `alt`, focus visible, contraste AA dans les deux thèmes.
- Don't : réintroduire d'autres directions (lab, paper) ou une nouvelle couleur d'accent, une police ou une dépendance externe sans mettre à jour ce fichier.
- Don't : charger des ressources depuis un CDN (polices et libs sont auto-hébergées dans `vendor/`).
