# Website_CV

Site portfolio statique d'Alexis sur la vision par ordinateur. Aucun build : HTML/CSS/JS vanilla.
Design : lire `DESIGN.md` avant toute modification visuelle.

## Fichiers
- `index.html` : hero, `#about`, `#learn`, `#projects`, `#agrivision` (lien futur site), `#demo`, `#contact`
- `computer-vision.html` : article long (intuition → maths → code PyTorch), formules KaTeX
- `style.css` : tokens par design (`[data-design="lab|paper|field"]`, clair + sombre), puis composants
- `main.js` : langue EN/FR, menu mobile, sommaire actif, formulaire de contact
- `script.js` : démo canvas (niveaux de gris, flou gaussien, Sobel, seuil)
- `images/` : illustrations SVG (provisoires, marquées « placeholder »)
- `vendor/` : KaTeX et polices auto-hébergés (pas de CDN)

## Conventions
- Pas de framework ni de lib externe sans accord explicite ; tout est auto-hébergé dans `vendor/`.
- Bilingue : anglais par défaut. Tout texte visible existe en `<span lang="en">` + `<span lang="fr">` (ou `<p lang>`) ; attributs et `<option>` via `data-i18n='{"text":["EN","FR"]}'`. Le français vouvoie.
- Toujours utiliser les variables CSS ; ne jamais coder une couleur en dur.
- Mobile first, pas de scroll horizontal ; tester à 375px et 1280px.
- HTML sémantique, attributs `alt`, contraste AA, navigation clavier.

## Commandes
- Servir le site : `python3 -m http.server 8000`
- Vérifier le rendu / la qualité : skill `/web-qa`

## Économie de tokens
- Le projet est petit : lire directement les fichiers, pas de sous-agents ni d'exploration large.
- Lire uniquement la partie utile d'un fichier quand la zone est connue.
- Captures d'écran à `deviceScaleFactor: 1` sauf si elles sont destinées à l'utilisateur.
- Réponses courtes : résumer ce qui a changé, sans recopier le code.
