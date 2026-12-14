/**
 * Baby Love Growth → GitHub pull request (draft article for review)
 * ------------------------------------------------------------------
 * POST /api/blg-webhook   Authorization: Bearer <BLG_WEBHOOK_TOKEN>
 *
 * Baby Love Growth's "Webhook Integration" sends each article with a Bearer
 * token. This function never publishes anything. It:
 *   1. checks the token,
 *   2. turns the article into a Markdown file with `status: in-review`,
 *   3. commits it to a new branch and opens a pull request.
 * Netlify builds a Deploy Preview for the PR (drafts are visible there).
 * A reviewer checks the clinical content, sets `status: published` and
 * `clinicalReviewer`, and merges. Only then does it go live.
 *
 * IMPORTANT: Baby Love Growth does not publicly document its payload format.
 * The field mapping below accepts the most likely names and records which
 * fields arrived in the PR description. Verify against a real test delivery
 * before relying on it (docs/BABYLOVEGROWTH.md).
 *
 * Environment variables (Netlify → Site configuration → Environment variables):
 *   BLG_WEBHOOK_TOKEN   shared secret, also pasted into Baby Love Growth
 *   GITHUB_TOKEN        fine-grained token: Contents + Pull requests (read/write) on this repo only
 *   GITHUB_REPO         owner/repo, e.g. tytrumbull/dental-tourism-growth-template
 *   GITHUB_BASE_BRANCH  optional, defaults to main
 *   BLG_DEFAULT_AUTHOR  optional, defaults to the clinic name below
 */
import type { Config } from '@netlify/functions';

const DEFAULT_AUTHOR = 'Riviera Dental Studio';

const pick = (o: Record<string, unknown>, keys: string[]): string => {
  for (const k of keys) {
    const v = k.split('.').reduce<unknown>((acc, part) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[part] : undefined), o);
    if (typeof v === 'string' && v.trim()) return v.trim();
  }
  return '';
};

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

const yaml = (s: string) => JSON.stringify(s); // JSON strings are valid YAML scalars

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function gh(path: string, init: RequestInit = {}) {
  const res = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`GitHub ${path} ${res.status}: ${JSON.stringify(body).slice(0, 300)}`);
  return body as Record<string, any>;
}

export default async (req: Request) => {
  if (req.method === 'GET') return Response.json({ ok: true, service: 'blg-webhook' });
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const { BLG_WEBHOOK_TOKEN, GITHUB_TOKEN, GITHUB_REPO } = process.env;
  if (!BLG_WEBHOOK_TOKEN || !GITHUB_TOKEN || !GITHUB_REPO) {
    return Response.json({ ok: false, error: 'Integration not configured' }, { status: 503 });
  }
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace(/^Bearer\s+/i, '');
  if (!safeEqual(token, BLG_WEBHOOK_TOKEN)) return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }
  const p = (payload.article && typeof payload.article === 'object' ? payload.article : payload.data && typeof payload.data === 'object' ? payload.data : payload) as Record<string, unknown>;

  const title = pick(p, ['title', 'headline', 'name']);
  const body = pick(p, ['content_markdown', 'markdown', 'content', 'content_html', 'html', 'body']);
  if (!title || !body) return Response.json({ ok: false, error: 'Missing title or content', receivedFields: Object.keys(p) }, { status: 422 });

  const langRaw = pick(p, ['language', 'lang', 'locale']).toLowerCase();
  const lang = langRaw.startsWith('es') ? 'es' : 'en';
  const slug = slugify(pick(p, ['slug']) || title);
  const description = (pick(p, ['meta_description', 'metaDescription', 'excerpt', 'description', 'summary']) || title).slice(0, 165);
  const image = pick(p, ['featured_image', 'featuredImage', 'hero_image', 'image_url', 'image', 'featured_image.url', 'image.url']);
  const imageAlt = pick(p, ['featured_image_alt', 'image_alt', 'hero_image_alt', 'alt']);
  const category = pick(p, ['category', 'categories.0']) || (lang === 'es' ? 'Guías' : 'Guides');
  const today = new Date().toISOString().slice(0, 10);

  const frontmatter = [
    '---',
    `title: ${yaml(title)}`,
    `description: ${yaml(description)}`,
    `lang: ${lang}`,
    `translationKey: ${yaml(pick(p, ['translation_key', 'translationKey', 'group_id']) || slug)}`,
    `status: in-review`,
    `publishedAt: ${today}`,
    `category: ${yaml(category)}`,
    `author: ${yaml(process.env.BLG_DEFAULT_AUTHOR || DEFAULT_AUTHOR)}`,
    `clinicalReviewer: "[Clinical reviewer]"`,
    image ? `featuredImageUrl: ${yaml(image)}` : null,
    imageAlt ? `featuredImageAlt: ${yaml(imageAlt)}` : null,
    `relatedTreatments: []`,
    `source: babylovegrowth`,
    '---',
    '',
  ].filter(Boolean).join('\n');
  const file = `${frontmatter}${body}\n`;

  const base = process.env.GITHUB_BASE_BRANCH || 'main';
  const branch = `blg/${slug}-${Date.now().toString(36)}`;
  const path = `src/content/blog/${lang}/${slug}.md`;

  try {
    const ref = await gh(`/git/ref/heads/${base}`);
    await gh('/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: ref.object.sha }) });
    await gh(`/contents/${path}`, {
      method: 'PUT',
      body: JSON.stringify({ message: `Blog draft for review: ${title}`, content: Buffer.from(file, 'utf8').toString('base64'), branch }),
    });
    const pr = await gh('/pulls', {
      method: 'POST',
      body: JSON.stringify({
        title: `Blog draft for review: ${title}`,
        head: branch,
        base,
        draft: false,
        body: [
          'Article received from Baby Love Growth. **Not published.**',
          '',
          'Before merging:',
          '- [ ] Clinical content reviewed by a licensed dentist',
          '- [ ] No guarantees, success rates or unverified prices',
          '- [ ] `clinicalReviewer` filled in and `status` changed to `published`',
          '- [ ] `relatedTreatments` and `translationKey` set',
          '',
          `Fields received: \`${Object.keys(p).join('`, `')}\``,
        ].join('\n'),
      }),
    });
    return Response.json({ ok: true, status: 'in-review', pullRequest: pr.html_url, path }, { status: 202 });
  } catch (err) {
    console.error(err);
    return Response.json({ ok: false, error: 'Could not create pull request' }, { status: 502 });
  }
};

export const config: Config = { path: '/api/blg-webhook' };
