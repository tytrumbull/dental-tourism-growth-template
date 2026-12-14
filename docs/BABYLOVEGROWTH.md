# Baby Love Growth blog automation

**Status: prepared, not activated.** No Baby Love Growth subscription is required to use the blog; articles can be added by hand.

## Workflow

Baby Love Growth → webhook → **pull request with a draft article** → clinical review → merge → Netlify deploys.

Nothing Baby Love Growth sends is published automatically.

## How it works

- Articles are Markdown files in `src/content/blog/en/` and `src/content/blog/es/`.
- `status` controls visibility: `published` is live; `in-review` shows only on Netlify Deploy Previews; `draft` is never built.
- English and Spanish versions share a `translationKey`, so the language switcher and hreflang link them.
- Frontmatter supports title, description, category, author, clinical reviewer and date, featured image (local or URL), related treatments and source.

## The webhook

`netlify/functions/blg-webhook.mts` is served at `https://YOURSITE/api/blg-webhook`. It checks a Bearer token, converts the article to Markdown with `status: in-review`, commits it to a new branch and opens a pull request. Netlify builds a Deploy Preview for the PR, where the draft is visible.

### Activate it

1. Create a GitHub fine-grained personal access token limited to this repository, with **Contents: read and write** and **Pull requests: read and write**.
2. In Netlify, set environment variables (mark them as secret):
   - `BLG_WEBHOOK_TOKEN`: a long random string
   - `GITHUB_TOKEN`: the token from step 1
   - `GITHUB_REPO`: `owner/repo`
   - optionally `GITHUB_BASE_BRANCH` and `BLG_DEFAULT_AUTHOR`
3. Redeploy. `GET https://YOURSITE/api/blg-webhook` should return `{"ok":true}`.
4. In Baby Love Growth, open its webhook integration and enter the endpoint URL and the Bearer token.
5. Send one test article and check the pull request.

### Verify the payload first

Baby Love Growth's public material confirms that it publishes through a webhook with a Bearer token (its WordPress plugin works this way), but it does not publish the JSON field names. The function accepts the most likely names (`title`, `content`/`content_markdown`/`content_html`, `slug`, `meta_description`/`excerpt`, `featured_image`, `language`) and lists the fields it received in each PR description. After the first test delivery, compare and adjust the `pick(...)` lists in the function if needed. Check Baby Love Growth's current documentation or support before activating.

## Reviewing a draft

1. Open the PR and its Deploy Preview.
2. Have a licensed dentist review the clinical content. Remove guarantees, success rates, unverified prices and anything that reads as medical advice for an individual.
3. In the Markdown file set `clinicalReviewer`, `reviewedAt`, `relatedTreatments`, and change `status` to `published`.
4. Merge. Netlify deploys the live site.
