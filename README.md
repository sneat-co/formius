# Formius

> **Enter once. Reuse everywhere.**

Formius is the **reusable personal-profile platform of [Sneat](https://sneat.co)** —
a reusable personal profile and browser/AI assistant that lets you enter
structured information once and securely reuse it across websites, applications,
AI agents and other Sneat products. Shipped as a **Sneat frontend extension** (Nx
workspace, Angular + Ionic app) that mounts on the standard Sneat app shell (auth,
spaces, UI). Hosted at **[formius.app](https://formius.app)**.

Instead of retyping the same details into hundreds of forms, you keep one secure
profile you own and reuse it everywhere — always with your permission.
**Autofilling forms is one important feature (via the browser extension), not the
product itself:** the product is the reusable, consent-governed profile. It
applies the developer principle **DRY (Don't Repeat Yourself)** to everyday life.

Formius composes your profile from the canonical Sneat modules (`contactus`
people, `Assetus` vehicles/properties) and stores only the identity fields
nothing else owns. Other Sneat products — starting with
[ReQuoter](https://github.com/sneat-co/requoter) — request a consented view of
your profile rather than re-asking for the same data. Product vision:
[`backstage/spec/ideas/formius.md`](https://github.com/sneat-co/backstage/blob/main/spec/ideas/formius.md).

It is the frontend counterpart to [`sneat-mod-template`](https://github.com/sneat-co/sneat-mod-template)
(which scaffolds the Go module/backend).

## Stack

- **Nx** workspace (`@nx/angular` 22)
- **Angular 21** + **Ionic 8**
- **Firebase** auth via the shared Sneat platform packages (`@sneat/app`,
  `@sneat/auth-ui`, …)
- **Vitest** unit tests, **Playwright** e2e
- **Astro** static landing site (`landings/`)

## Layout

```
apps/
  formius-app/        # the Ionic app (composition root)
  formius-app-e2e/    # Playwright e2e
libs/extensions/formius/
  runtime/             # @sneat/extension-formius — implementation, UI, and provideFormius()
landings/              # static Astro marketing site (formius.app) — see docs/HOSTING.md
```

The public `@sneat/extension-formius-contract` package owns Formius tokens and
DTOs; this private repository owns the runtime implementation. The app is the
composition root and calls `provideFormius()` at bootstrap.

## Develop

```sh
pnpm install
pnpm exec nx serve formius-app          # dev server
pnpm exec nx build formius-app          # production build -> dist/apps/formius-app/browser
pnpm exec nx run-many -t lint test build
```

## Landing site (`landings/`)

A static **Astro** marketing site that owns the public apex domain
**formius.app**, deployed to Cloudflare separately from the app (the
**site-hosting-pattern**: landing at `/`, app under `/app/`) — hosted the same
way as [requoter](https://github.com/sneat-co/requoter).

```sh
cd landings && pnpm install && pnpm dev
```

`formius.app` and `www.formius.app` are attached to the Cloudflare worker as
**Custom Domains** (declared in [`landings/wrangler.jsonc`](landings/wrangler.jsonc));
deploy is the manual `Deploy landings (Cloudflare)` workflow once the
`CLOUDFLARE_*` repo secrets are set. **Read [`docs/HOSTING.md`](docs/HOSTING.md)
before deploying** — it covers custom domains, the `www → apex` redirect, and the
Cloudflare token scopes each step needs.

## Notes

- The app's `appId` is cast `as SneatApp` because the `formius` id isn't yet in
  `@sneat/core`'s `SneatApp` union. Once it's registered (or `SneatApp` accepts
  any string), the cast can be dropped.
- Dependency updates are managed by Renovate via `.github/renovate.json`
  (`extends: github>sneat-co/sneat-renovate-nx`).

## Standards

This is a **Sneat extension** — build it against the shared platform standards:

- **[Sneat extension standards](https://github.com/sneat-co/sneat-libs/blob/main/docs/extension-standards/README.md)** — backend wiring, frontend apps, and UX conventions.
- **[Frontend UX standards](https://github.com/sneat-co/sneat-specs/blob/main/standards/frontend-ux/README.md)** — cards, buttons, lists, page layout, forms, modals, and loading/empty/error states.
- **[Screen flows & the UI component checklist](https://github.com/sneat-co/sneat-specs/blob/main/standards/frontend-ux/flows.md)** — read **before** building any form, page, or wizard: it covers how screens connect (entry → action → exit) so they don't end up orphaned.
