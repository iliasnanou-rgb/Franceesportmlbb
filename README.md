# Site ENC France et VK Academy

Site statique, sans build. Déploiement : poussez ce dossier sur GitHub, puis sur Netlify choisissez "Import from Git" (commande de build vide, dossier de publication `.`).

## Mettre à jour les données
Tout est dans `data/` (matchs.json, joueurs.json, equipe.json, calendrier.json, scrims.json).
Le plus simple : ouvrez `/admin/`, saisissez les résultats, téléchargez le fichier JSON et remplacez-le dans `data/` via GitHub. Les captures vont dans `assets/matchs/`.

## Annonces de scrims
Le formulaire utilise Netlify Forms (activer la détection des formulaires dans Netlify). Les annonces arrivent dans Forms, le staff les publie via `/admin/`.

## À savoir
- `/admin/` n'est pas protégé par mot de passe : activez la protection par mot de passe de Netlify sur ce chemin.
- Le site n'est pas affilié à l'organisateur officiel de l'ENC.

## Structure
index.html, enc/, vk/, scrims/, admin/, data/, assets/, css/, js/, netlify.toml
