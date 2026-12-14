import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../config/types';

export type Post = CollectionEntry<'blog'>;

export const postSlug = (p: Post) => p.data.slug || p.id.split('/').pop()!;

/** Published posts, newest first. In-review posts appear only on Netlify Deploy Previews (PUBLIC_SHOW_DRAFTS). */
export async function getPosts(locale?: Locale): Promise<Post[]> {
  const showDrafts = import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';
  const visible = (status: string) => status === 'published' || (showDrafts && status === 'in-review');
  const all = await getCollection('blog', (p) => visible(p.data.status) && (!locale || p.data.lang === locale));
  return all.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getTranslation(post: Post): Promise<Post | undefined> {
  const other = post.data.lang === 'en' ? 'es' : 'en';
  const posts = await getPosts(other);
  return posts.find((p) => p.data.translationKey === post.data.translationKey);
}
