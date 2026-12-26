# frediver.se

Sources de https://frediver.se (site statique [Astro](https://docs.astro.build), thème
[Chronicle](https://github.com/vanvanhasnophi/chronicle)).

Les articles sont dans `site/data/posts/` (détails : `site/README.md`). Tout push sur `main` construit l'image
`ghcr.io/fredericlb/frediverse-www`, que le serveur récupère automatiquement.

Aperçu en local (Node 22.23.4 ou plus récent) :

```sh
cd site
npm ci
npm run dev       # le site
npm run dev:cms   # l'éditeur
```
