import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export interface NavLink {
  text?: string;
  key?: string;    // i18n key for translation
  href?: string;
  ariaLabel?: string;
  icon?: string;
  links?: NavLink[];
}

export const headerData = {
  links: [
    {
      text: '首页',
      key: 'home',
      href: '/',
    },
    {
      text: '文章',
      key: 'blog',
      href: getBlogPermalink(),
    },
    {
      text: '算法',
      key: 'alg',
      links: [
        {
          text: '算法目录',
          key: 'algCat',
          href: getBlogPermalink(),
        },
      ],
    },
    {
      text: '笔记',
      key: 'notes',
      links: [
        {
          text: 'Category Page',
          href: getPermalink('tutorials', 'category'),
        },
        {
          text: 'Tag Page',
          href: getPermalink('astro', 'tag'),
        },
      ],
    },
  ],
  actions: [{ text: 'Download', key: 'download', href: 'https://github.com/arthelokyo/astrowind', target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Features', key: 'features', href: '#' },
        { text: 'Pricing', key: 'pricing', href: '#' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', key: 'terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', key: 'privacy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/arthelokyo/astrowind' },
  ],
  footNote: `
    <span data-i18n="madeBy">Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/arthelokyo"> Arthelokyo</a> · All rights reserved.</span>
  `,
};
