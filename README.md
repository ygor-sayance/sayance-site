# sayance.fr

Site vitrine de Sayance : conseil en stratégie et application d'engagement.

- `index.html` et `styles.css` : la page d'accueil
- `mission/` : la carte holographique « Mission n°1 » (sayance.fr/mission)
- `docs/sayance-presentation.pdf` : la présentation téléchargeable
- `img/` : fonds irisés, captures de l'application, photos et icônes

Site statique sans étape de construction. Il est publié par Netlify à chaque envoi sur la branche `main`.

## Mise en cache

GitHub Pages autorise les navigateurs à garder les fichiers 10 minutes. Après une modification de `styles.css` ou d'une image, mettre à jour le numéro `?v=` dans `index.html` pour que les visiteurs voient la nouvelle version tout de suite.
