# snapscreen.advenoh.pe.kr

Landing site for [SnapScreen](https://github.com/kenshin579/snapscreen) — a free, open-source screenshot capture & annotation tool for macOS.

**Live site:** https://snapscreen.advenoh.pe.kr

## Stack

- [Next.js](https://nextjs.org/) (App Router) with `output: 'export'` — fully static site
- TypeScript, Tailwind CSS (utilities only) + custom design tokens (`styles/`)
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode
- Deployed as [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) static assets

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # next build → out/
npm run check    # tsc --noEmit
```

## Routes & i18n

| Route | Content |
|---|---|
| `/` | Landing page (English, default) |
| `/ko/` | Landing page (Korean) |

- Visitors with a Korean OS locale are redirected to `/ko/` once; an explicit EN/KO toggle choice is remembered in `localStorage`.
- Landing UI copy lives in typed dictionaries (`lib/i18n/en.ts` is the source of truth; `lib/i18n/ko.ts` must match its shape — a mismatch is a compile error).

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: it builds with Node 22 (`npm ci --legacy-peer-deps`, `npm run build`) and `cloudflare/wrangler-action` uploads `out/` as Workers static assets using `wrangler.jsonc` (unknown paths serve `out/404.html`).

- Host: the `routes` entry in `wrangler.jsonc` (`snapscreen.advenoh.pe.kr/*`). The DNS record is managed by external-dns in `kenshin579/charts` and must be proxied for the route to receive requests.
- GitHub secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- Google Analytics is enabled when `NEXT_PUBLIC_GA_ID` is set at build time. `deploy.yml` does not set it today, so GA is off in production.

## Related

- App repository: [kenshin579/snapscreen](https://github.com/kenshin579/snapscreen)

## License

[MIT](https://github.com/kenshin579/snapscreen/blob/main/LICENSE) — same as the SnapScreen app.
