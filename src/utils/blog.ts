import type { PaginateFunction } from 'astro';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Post } from '~/types';
import { APP_BLOG } from 'astrowind:config';
import { cleanSlug, trimSlash, BLOG_BASE, POST_PERMALINK_PATTERN, CATEGORY_BASE, TAG_BASE } from './permalinks';
import { defaultLocale, type Locale, locales } from '~/i18n/index';

const generatePermalink = async ({
  id,
  slug,
  publishDate,
  category,
}: {
  id: string;
  slug: string;
  publishDate: Date;
  category: string | undefined;
}) => {
  const year = String(publishDate.getFullYear()).padStart(4, '0');
  const month = String(publishDate.getMonth() + 1).padStart(2, '0');
  const day = String(publishDate.getDate()).padStart(2, '0');
  const hour = String(publishDate.getHours()).padStart(2, '0');
  const minute = String(publishDate.getMinutes()).padStart(2, '0');
  const second = String(publishDate.getSeconds()).padStart(2, '0');

  const permalink = POST_PERMALINK_PATTERN.replace('%slug%', slug)
    .replace('%id%', id)
    .replace('%category%', category || '')
    .replace('%year%', year)
    .replace('%month%', month)
    .replace('%day%', day)
    .replace('%hour%', hour)
    .replace('%minute%', minute)
    .replace('%second%', second);

  return permalink
    .split('/')
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
};

const getNormalizedPost = async (post: CollectionEntry<'post'>): Promise<Post> => {
  const { id, data } = post;
  const { Content, remarkPluginFrontmatter } = await render(post);

  const {
    publishDate: rawPublishDate = new Date(),
    updateDate: rawUpdateDate,
    title,
    excerpt,
    image,
    tags: rawTags = [],
    category: rawCategory,
    author,
    draft = false,
    metadata = {},
  } = data;

  // Remove language prefix (e.g. "zh/my-post" → "my-post")
  const idWithoutLocale = id.includes('/') ? id.split('/').slice(1).join('/') : id;
  const slug = cleanSlug(idWithoutLocale);
  const publishDate = new Date(rawPublishDate);
  const updateDate = rawUpdateDate ? new Date(rawUpdateDate) : undefined;

  const category = rawCategory
    ? {
        slug: cleanSlug(rawCategory),
        title: rawCategory,
      }
    : undefined;

  const tags = rawTags.map((tag: string) => ({
    slug: cleanSlug(tag),
    title: tag,
  }));

  return {
    id: id,
    slug: slug,
    permalink: await generatePermalink({ id, slug, publishDate, category: category?.slug }),

    publishDate: publishDate,
    updateDate: updateDate,

    title: title,
    excerpt: excerpt,
    image: image,

    category: category,
    tags: tags,
    author: author,

    draft: draft,

    metadata,

    Content: Content,
    // or 'content' in case you consume from API

    readingTime: remarkPluginFrontmatter?.readingTime,
  };
};

const load = async function (locale?: string): Promise<Array<Post>> {
  const posts = await getCollection('post');
  const normalizedPosts = posts
    .filter((post) => {
      // Filter by language directory: post.id format is "zh/my-post" or "en/my-post"
      if (locale) {
        return post.id.startsWith(`${locale}/`);
      }
      return true;
    })
    .map(async (post) => await getNormalizedPost(post));

  const results = (await Promise.all(normalizedPosts))
    .sort((a, b) => b.publishDate.valueOf() - a.publishDate.valueOf())
    .filter((post) => !post.draft);

  return results;
};

let _postsCache = new Map<string, Array<Post>>();

/** */
export const isBlogEnabled = APP_BLOG.isEnabled;
export const isRelatedPostsEnabled = APP_BLOG.isRelatedPostsEnabled;
export const isBlogListRouteEnabled = APP_BLOG.list.isEnabled;
export const isBlogPostRouteEnabled = APP_BLOG.post.isEnabled;
export const isBlogCategoryRouteEnabled = APP_BLOG.category.isEnabled;
export const isBlogTagRouteEnabled = APP_BLOG.tag.isEnabled;

export const blogListRobots = APP_BLOG.list.robots;
export const blogPostRobots = APP_BLOG.post.robots;
export const blogCategoryRobots = APP_BLOG.category.robots;
export const blogTagRobots = APP_BLOG.tag.robots;

export const blogPostsPerPage = APP_BLOG?.postsPerPage;

/** */
export const fetchPosts = async (locale?: string): Promise<Array<Post>> => {
  const key = locale || '__all__';
  if (!_postsCache.has(key)) {
    _postsCache.set(key, await load(locale));
  }
  return _postsCache.get(key)!;
};

/** */
export const findPostsBySlugs = async (slugs: Array<string>, locale?: string): Promise<Array<Post>> => {
  if (!Array.isArray(slugs)) return [];

  const posts = await fetchPosts(locale);

  return slugs.reduce(function (r: Array<Post>, slug: string) {
    posts.some(function (post: Post) {
      return slug === post.slug && r.push(post);
    });
    return r;
  }, []);
};

/** */
export const findPostsByIds = async (ids: Array<string>): Promise<Array<Post>> => {
  if (!Array.isArray(ids)) return [];

  const posts = await fetchPosts();

  return ids.reduce(function (r: Array<Post>, id: string) {
    posts.some(function (post: Post) {
      return id === post.id && r.push(post);
    });
    return r;
  }, []);
};

/** */
export const findLatestPosts = async ({ count, locale }: { count?: number; locale?: string }): Promise<Array<Post>> => {
  const _count = count || 4;
  const posts = await fetchPosts(locale);

  return posts ? posts.slice(0, _count) : [];
};

/** */
export const getStaticPathsBlogList = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogListRouteEnabled) return [];
  const paths: Array<{ params: { lang: string; page: string | undefined }; props: { page: unknown } }> = [];
  for (const lang of locales) {
    const posts = await fetchPosts(lang);
    const paginated = paginate(posts, {
      params: { lang, blog: BLOG_BASE || undefined },
      pageSize: blogPostsPerPage,
    });
    paths.push(...paginated);
  }
  return paths;
};

/** */
export const getStaticPathsBlogPost = async () => {
  if (!isBlogEnabled || !isBlogPostRouteEnabled) return [];
  const paths: Array<{ params: { lang: string; slug: string }; props: { post: Post } }> = [];
  for (const lang of locales) {
    const posts = await fetchPosts(lang);
    for (const post of posts) {
      paths.push({
        params: { lang, slug: post.slug },
        props: { post },
      });
    }
  }
  return paths;
};

/** */
export const getStaticPathsBlogCategory = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogCategoryRouteEnabled) return [];
  const paths: Array<{ params: { lang: string; category: string; page: string | undefined }; props: { category: unknown } }> = [];

  for (const lang of locales) {
    const posts = await fetchPosts(lang);
    const categories = new Map<string, unknown>();
    for (const post of posts) {
      if (post.category?.slug && !categories.has(post.category.slug)) {
        categories.set(post.category.slug, post.category);
      }
    }

    for (const [categorySlug, category] of categories) {
      const filtered = posts.filter((post) => post.category?.slug === categorySlug);
      const paginated = paginate(filtered, {
        params: { lang, category: categorySlug, blog: CATEGORY_BASE || undefined },
        pageSize: blogPostsPerPage,
        props: { category },
      });
      paths.push(...paginated);
    }
  }
  return paths;
};

/** */
export const getStaticPathsBlogTag = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogTagRouteEnabled) return [];
  const paths: Array<{ params: { lang: string; tag: string; page: string | undefined }; props: { tag: unknown } }> = [];

  for (const lang of locales) {
    const posts = await fetchPosts(lang);
    const tags = new Map<string, unknown>();
    for (const post of posts) {
      if (Array.isArray(post.tags)) {
        for (const tag of post.tags) {
          if (tag?.slug && !tags.has(tag.slug)) {
            tags.set(tag.slug, tag);
          }
        }
      }
    }

    for (const [tagSlug, tag] of tags) {
      const filtered = posts.filter(
        (post) => Array.isArray(post.tags) && post.tags.find((elem) => elem.slug === tagSlug)
      );
      const paginated = paginate(filtered, {
        params: { lang, tag: tagSlug, blog: TAG_BASE || undefined },
        pageSize: blogPostsPerPage,
        props: { tag },
      });
      paths.push(...paginated);
    }
  }
  return paths;
};

/** */
export async function getRelatedPosts(originalPost: Post, maxResults: number = 4): Promise<Post[]> {
  const allPosts = await fetchPosts();
  const originalTagsSet = new Set(originalPost.tags ? originalPost.tags.map((tag) => tag.slug) : []);

  const postsWithScores = allPosts.reduce((acc: { post: Post; score: number }[], iteratedPost: Post) => {
    if (iteratedPost.slug === originalPost.slug) return acc;

    let score = 0;
    if (iteratedPost.category && originalPost.category && iteratedPost.category.slug === originalPost.category.slug) {
      score += 5;
    }

    if (iteratedPost.tags) {
      iteratedPost.tags.forEach((tag) => {
        if (originalTagsSet.has(tag.slug)) {
          score += 1;
        }
      });
    }

    acc.push({ post: iteratedPost, score });
    return acc;
  }, []);

  postsWithScores.sort((a, b) => b.score - a.score);

  const selectedPosts: Post[] = [];
  let i = 0;
  while (selectedPosts.length < maxResults && i < postsWithScores.length) {
    selectedPosts.push(postsWithScores[i].post);
    i++;
  }

  return selectedPosts;
}
