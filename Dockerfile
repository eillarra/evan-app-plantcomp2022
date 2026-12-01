FROM node:24-slim AS build

RUN corepack enable && corepack prepare yarn@stable --activate

WORKDIR /app

COPY . .
RUN yarn install --immutable

ARG ARCHIVED=true
RUN if [ "$ARCHIVED" = "true" ]; then yarn build:archived; else yarn build; fi

FROM nginx:1-alpine
RUN sed -i 's/^worker_processes .*/worker_processes 1;/' /etc/nginx/nginx.conf

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/spa /usr/share/nginx/html

EXPOSE 80
