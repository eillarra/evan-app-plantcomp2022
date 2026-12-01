# PlantComp 2022

[![docker-image](https://github.com/eillarra/evan-app-plantcomp2022/actions/workflows/docker-image.yml/badge.svg)](https://github.com/eillarra/evan-app-plantcomp2022/actions/workflows/docker-image.yml)

Website of [PlantComp 2022](https://plantcomp.ugent.be), the workshop on plant sensing and computing
held at De Krook in Ghent on 10-11 October 2022.

The site was migrated from the legacy Flask shell in this repository to a Quasar (Vue 3 + Vite) SPA
that consumes the [Evan](https://evan.ugent.be) API, following the pattern of the
[Kesterite 2018 archive](https://github.com/eillarra/johan-kesterite-app). The visual design — the
fixed drawer with the section menu, the UGent-blue right border, Raleway typography and the
one-page section layout — is kept from the legacy site.

## Content

All event content lives in Evan as the `plantcomp2022` event:

- the event presentation, dates, city, fees, sponsors and venue from the Evan event;
- content blocks such as `abstract_submission`, `frontiers`, `organisers`, `photos`,
  `program.intro`, `program.workshops`, `registration`, `venue.reach`, `venue.accommodation` and
  `venue.transportation`, including their public files;
- the program, invited speakers (the `keynotes` track) and workshops (the `workshops` track) from
  the event sessions.

Nothing event-specific is hardcoded in the pages; only the stable design assets (`logo.svg`,
`frontiers.svg`, `de-krook.jpg`, `transport.jpg`) are served from `public/`.

## Legacy application

The retired Flask application, templates, styles and requirements are kept locally under `legacy/`
for reference only. It is ignored by git and is not part of the build or the Docker image.

## Development

Node 24 and Yarn 4 (via corepack):

```bash
corepack enable
yarn
```

Use the archived snapshot (the default, and what the Docker image serves):

```bash
yarn dev
```

Use the live Evan API:

```bash
yarn dev:live
```

```bash
yarn lint         # ESLint
yarn type-check   # vue-tsc
yarn build        # static SPA in dist/spa (live Evan API)
```

## Archive

The public snapshot in `public/data/` is committed so the site can be served without the Evan API.
It was generated from Evan and the example abstract templates were redacted before committing.

```bash
yarn build:archived   # build a snapshot-backed SPA
```

`yarn archive` refreshes the raw Evan data. Because that downloads the original abstract templates
(including their example contact details and screenshots), review and redact the snapshot before
committing it again.

The Dockerfile builds the archived version by default. Use `--build-arg ARCHIVED=false` for a build
that reads the live Evan API.

## Routes

The legacy hash URLs keep working: `/#/abstract-submission/` is redirected to
`/abstract-submission/`, and the history-mode paths preserve the old section names:

- `/`
- `/registration/`
- `/abstract-submission/`
- `/frontiers/`
- `/program/`
- `/speakers/`
- `/workshops/`
- `/venue/`
- `/accommodation/`
- `/transportation/`
- `/organisers/`
- `/photos/`

## Deployment

The multi-stage `Dockerfile` builds the SPA and serves it with nginx. History-mode fallback and
cache headers are in `deploy/nginx.conf`. The default build uses the committed archive; use
`--build-arg ARCHIVED=false` to serve the live API instead.

The `docker-image` workflow publishes `ghcr.io/eillarra/evan-app-plantcomp2022:latest` on every push
to `main`, always built in archive mode:

```bash
docker run --rm -p 8080:80 ghcr.io/eillarra/evan-app-plantcomp2022:latest
```

## Privacy

Only public workshop content is displayed. No registrations, abstracts, users or private files are
part of this repository.
