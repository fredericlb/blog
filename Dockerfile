# Generation du site Astro, puis image nginx avec le seul resultat statique
FROM node:24.24.0-alpine AS build
WORKDIR /site
ENV ASTRO_TELEMETRY_DISABLED=1
ENV SITE_URL=https://frediver.se
# npm ci avant le contenu : un nouvel article ne reinstalle pas les dependances
COPY site/package.json site/package-lock.json ./
COPY site/packages/gen/package.json packages/gen/
COPY site/packages/manager/package.json packages/manager/
COPY site/packages/shared/package.json packages/shared/
COPY site/packages/template-astro/package.json packages/template-astro/
RUN npm ci --no-audit --no-fund
COPY site/ ./
RUN npm run build

FROM nginx:1.30.9-alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /site/dist /usr/share/nginx/html
USER nginx
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO /dev/null http://127.0.0.1:8080/healthz || exit 1
