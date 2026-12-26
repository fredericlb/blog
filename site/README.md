# Site frediver.se

D'après [Chronicle](https://github.com/vanvanhasnophi/chronicle) 4.1.1 (licence MIT, voir `LICENSE`).

```sh
npm ci
npm run dev       # le site, http://localhost:4321
npm run dev:cms   # l'éditeur, http://localhost:5173
npm run build     # site statique dans dist/
```

- `data/posts/<id>/index.md` : les articles, avec leurs images et vidéos à côté.
- `data/posts/<id>/stories.yml` : le carrousel affiché dans l'article.
- `data/site.yml` et `data/plugins/*/config.yml` : les réglages.

## Différences avec Chronicle

- `packages/template-astro/src/plugins/stories/` : carrousel de stories.
- `src/locales/fr.json` et `plugins/*/locales/fr.json` : traduction française.
- L'accueil est la liste des articles (`src/pages/index.astro`) ; la page `/blogs` n'existe plus.
- RSS : articles complets avec images, et détection automatique du flux.
- Quelques textes codés en dur traduits (menu, 404, RSS, recherche).
