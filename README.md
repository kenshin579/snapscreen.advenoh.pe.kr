# snapscreen.advenoh.pe.kr

Landing site for [SnapScreen](https://github.com/kenshin579/snapscreen) — a free, open-source screenshot capture & annotation tool for macOS.

**Live site:** https://snapscreen.advenoh.pe.kr

## Stack

- [Next.js](https://nextjs.org/) (App Router) with `output: 'export'` — fully static site
- TypeScript, Tailwind CSS (utilities only) + custom design tokens (`styles/`)
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode
- Deployed on [Netlify](https://www.netlify.com/)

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

Netlify builds `main` with `npm run build` and publishes `out/` (see `netlify.toml`). Google Analytics is enabled by setting the `NEXT_PUBLIC_GA_ID` environment variable in the Netlify UI.

## Related

- App repository: [kenshin579/snapscreen](https://github.com/kenshin579/snapscreen)
- Design spec & implementation plan: `docs/superpowers/`

## License

[MIT](https://github.com/kenshin579/snapscreen/blob/main/LICENSE) — same as the SnapScreen app.
