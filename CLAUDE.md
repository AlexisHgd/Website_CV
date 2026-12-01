# Website_CV

Site CV/portfolio statique d'Alexis. Aucun build, aucune dépendance : HTML/CSS/JS vanilla.

## Fichiers
- `index.html` : sections `#about`, `#projects` (grille de projets), `#demo` (démo traitement d'image), `#contact`
- `style.css` : variables CSS sur `:root` (`--bg`, `--surface`, `--text`, `--muted`, `--header`, `--accent`, `--accent-dark`, `--tag-bg`, `--shadow`), redéfinies pour le thème sombre
- `script.js` : démo canvas (niveaux de gris, flou gaussien, Sobel, seuil)
- `images/` : assets du site

## Conventions
- Pas de framework ni de lib externe sans accord explicite.
- Toujours utiliser les variables CSS ; ne jamais coder une couleur en dur.
- Mobile first, pas de scroll horizontal ; tester à 375px et 1280px.
- HTML sémantique, attributs `alt`, contraste AA, navigation clavier.
- Textes du site en français.

## Commandes
- Servir le site : `python3 -m http.server 8000`
- Vérifier le rendu / la qualité : skill `/web-qa`

## Économie de tokens
- Le projet est petit : lire directement les fichiers, pas de sous-agents ni d'exploration large.
- Lire uniquement la partie utile d'un fichier quand la zone est connue.
- Captures d'écran à `deviceScaleFactor: 1` sauf si elles sont destinées à l'utilisateur.
- Réponses courtes : résumer ce qui a changé, sans recopier le code.
