# Deployment

## GitHub

The repository is private. `main` is production.

## Netlify

1. **Add new site → Import an existing project → GitHub**, choose the repository.
2. Build settings come from `netlify.toml` (build: `npm run build:fast`, publish: `dist`, Node 22).
3. Deploy. The free `.netlify.app` subdomain is enough for demos; rename it under **Site configuration → Site details → Change site name**.
4. Set `PUBLIC_SITE_URL` to the final URL so canonicals, hreflang and the sitemap are correct, then redeploy.

Every push to `main` deploys production. Every pull request gets a Deploy Preview URL, which is the safe way to review changes.

## Secrets

Only server-side values are secret: `BLG_WEBHOOK_TOKEN` and `GITHUB_TOKEN`. Keep them in Netlify environment variables, never in the repository. Values starting with `PUBLIC_` are visible in the browser by design (tracking IDs, form IDs).

## Free-tier limits

The demo runs within Netlify's free plan. Build minutes, bandwidth and function invocations have monthly limits; check usage in Netlify if a site starts receiving real traffic. A custom domain is purchased separately.
