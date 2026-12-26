# frediver.se

Sources de https://frediver.se ([Astro](https://docs.astro.build), site statique).

Les pages sont dans `site/src/pages/`. Tout push sur `main` construit l'image
`ghcr.io/fredericlb/frediverse-www`, que le serveur récupère automatiquement.

Aperçu en local (Node 22.23.4 ou plus récent) :

```sh
cd site
npm ci
npm run dev
```
