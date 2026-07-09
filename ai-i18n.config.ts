/**
 * ai-i18n-tools configuration
 *
 * AI translation pipeline at build time:
 * 1. translate-docs: Translate Markdown article content
 * 2. translate-ui: Translate UI string JSON
 *
 * Usage:
 *   npx ai-i18n-tools sync   # One-click translate all
 *   npm run translate         # Same as above
 */
export default {
  locales: {
    source: 'zh',
    targets: [
      'en', 'ja', 'ko', 'fr', 'de', 'es', 'pt', 'ru',
      'ar', 'hi', 'th', 'vi', 'id', 'tr', 'it', 'nl', 'pl', 'uk', 'sv',
    ],
    // Manually maintained languages (committed to Git)
    curated: ['zh', 'en', 'ja'],
  },

  // Article content translation config
  docs: {
    input: 'src/content/posts/zh',
    output: 'src/content/posts',
    pattern: ['**/*.md', '**/*.mdx'],
    // Don't translate drafts
    ignoreDrafts: true,
  },

  // UI string translation config
  ui: {
    input: 'src/i18n/locales/zh.json',
    output: 'src/i18n/locales',
  },

  // SQLite cache, only translate changed content
  cache: true,
};
