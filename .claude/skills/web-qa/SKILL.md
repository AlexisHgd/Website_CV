---
name: web-qa
description: Vérifie le site, pages index et computer-vision (captures mobile/tablette/desktop, scroll horizontal, images sans alt, liens internes cassés, erreurs console, équilibre des traductions EN/FR). Utiliser après une modification visuelle ou avant un commit/déploiement, ou quand l'utilisateur demande de tester/vérifier le site.
---

# web-qa

1. Lancer depuis la racine du repo :
   `node .claude/skills/web-qa/qa.js [dossier_sortie]`
   (sortie par défaut : le scratchpad ou `/tmp/web-qa`). Le script sert le site lui-même, pas besoin de serveur.
2. Lire le rapport texte affiché. Ne regarder les captures que si un problème visuel est signalé ou si l'utilisateur veut voir le rendu.
3. Rapporter en quelques lignes : OK / problèmes avec `fichier:ligne` et correctif proposé. Ne pas recopier tout le rapport.
