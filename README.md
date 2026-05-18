# wacrm-site

> Marketing site for [wacrm.tech](https://wacrm.tech) — the public-facing
> landing page and self-host docs for the [wacrm](https://github.com/ArnasDon/wacrm)
> CRM template.

[![License: MIT](https://img.shields.io/badge/License-MIT-violet.svg)](./LICENSE)
[![CI](https://github.com/ArnasDon/wacrm-site/actions/workflows/ci.yml/badge.svg)](https://github.com/ArnasDon/wacrm-site/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)

## What this repo is

This repo holds the marketing site and documentation that lives at
**wacrm.tech**. It is intentionally separate from the
[wacrm](https://github.com/ArnasDon/wacrm) repo so anyone forking the
CRM template gets only the product, not the branded landing copy.

- `/` — marketing landing page
- `/docs` — self-host documentation
- No auth, no Supabase, no WhatsApp integration — purely static
  marketing content.

If you want the CRM itself, go to
[github.com/ArnasDon/wacrm](https://github.com/ArnasDon/wacrm).

## Quick start

```bash
git clone https://github.com/ArnasDon/wacrm-site.git
cd wacrm-site
npm install
npm run dev
```

Open <http://localhost:3000>.

## Stack

- **App** — Next.js 16 (App Router), React 19, TypeScript, Tailwind v4
- **Docs** — Markdown files in `docs/`, rendered server-side via `marked`
- **Deploy** — Hostinger Managed Node.js Hosting (Git-based deploy)

## License

[MIT](./LICENSE).
# chatofy_ui
