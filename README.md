# He Honglei's Blog

A modern, multilingual personal blog built with **Astro 5**, **Tailwind CSS**, and **Pagefind** search. Features AI-powered content translation, Decap CMS integration, and a clean component architecture inspired by FireflyBlog.

> 🚀 Live at [astr.hehonglei.cn](https://astr.hehonglei.cn)

## ✨ Features

- **⚡ Astro 5** — Static site generation with excellent performance and zero-JS-by-default philosophy
- **🎨 Tailwind CSS** — Utility-first CSS framework for rapid UI development
- **🔍 Full-text Search** — Powered by [Pagefind](https://pagefind.app/), with a navbar search panel and dedicated search page
- **🌐 20 Languages** — Multilingual support with AI-powered auto-translation via `ai-i18n-tools`
- **📝 Decap CMS** — Git-based headless CMS for content management
- **📱 Responsive + Dark Mode** — Mobile-first design with system/light/dark theme support
- **📡 RSS + Sitemap** — Auto-generated RSS feed and XML sitemap
- **🐳 Docker** — Dockerfile with nginx for containerized deployment
- **🔄 PM2** — Process manager config for production deployment

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17.1+ or 20.3.0+ or ≥21.0.0
- **npm**

### Install & Run

```bash
git clone https://github.com/HONGLEI111/astroblog.git
cd astroblog/virtual-venus

npm install
npm run dev          # → http://localhost:4321
npm run build        # Production build (Astro + Pagefind indexing)
npm run preview      # Preview production build locally
```

### Docker

```bash
docker compose up -d   # → http://localhost:8080
```

## 📁 Project Structure

```
virtual-venus/
├── src/
│   ├── components/
│   │   ├── analytics/       # Analytics tracking (Google, Splitbee)
│   │   ├── common/          # Shared components (Button, Image, Logo, Form...)
│   │   ├── controls/        # Interactive controls (ThemeToggle, SearchPanel...)
│   │   ├── layout/          # Layout components (Header, Footer, PostPage...)
│   │   └── widget/          # Page section widgets (Hero, Features, Contact...)
│   ├── content/posts/       # Blog posts organized by language (zh/, en/, ja/, ...)
│   ├── i18n/                # Locale files + translation utilities
│   ├── layouts/             # Base layouts (Layout, PageLayout, LandingLayout)
│   ├── pages/               # Route pages with [lang] prefix for i18n routing
│   ├── utils/               # Utility functions
│   ├── config.yaml          # Site-wide configuration
│   └── navigation.ts        # Navigation menu data
├── public/                  # Static assets + Decap CMS admin config
├── pagefind.yml             # Pagefind search configuration
├── astro.config.ts          # Astro configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── Dockerfile + nginx/      # Docker deployment
└── ecosystem.config.cjs     # PM2 deployment
```

## 🛠️ Configuration

Edit **`src/config.yaml`** to customize your blog:

```yaml
site:
  name: 'Your Site Name'
  site: 'https://your-domain.com'

metadata:
  title:
    default: 'Your Site Name'
    template: '%s — Your Site Name'
  description: 'Your site description'

apps:
  blog:
    isEnabled: true
    postsPerPage: 6
    isRelatedPostsEnabled: true

analytics:
  vendors:
    googleAnalytics:
      id: null   # Set your G-XXXXXXXXXX ID

ui:
  theme: 'system'   # system | light | dark | light:only | dark:only
```

## 🌍 Internationalization (i18n)

20 languages supported:

| Type | Languages |
|------|-----------|
| **Curated** (committed to Git) | Chinese (`zh`), English (`en`), Japanese (`ja`) |
| **AI-translated** (generated at build) | Korean, French, German, Spanish, Portuguese, Russian, Arabic, Hindi, Thai, Vietnamese, Indonesian, Turkish, Italian, Dutch, Polish, Ukrainian, Swedish |

```bash
npm run translate    # AI-translate all non-curated languages
npm run build:all    # Translate first, then build
```

## 🔍 Search (Pagefind)

Full-text static search integrated into every page:

- **Navbar panel** — Quick search bar in the header with floating results dropdown
- **Search page** — `/zh/search` with detailed results and URL query support (`?q=keyword`)
- **Zero runtime cost** — Search index built at compile time, no server needed

```bash
npm run build    # Astro build + Pagefind index generation
```

## 📝 Writing Blog Posts

Create `.md` or `.mdx` files under `src/content/posts/{lang}/`:

```yaml
---
title: "Hello World"
publishDate: 2024-06-01
excerpt: "My first post"
image: ~/assets/images/cover.png
category: Tutorials
tags: [astro, web]
author: author-name
draft: false
---

Your content here...
```

## 🚢 Deployment

### Vercel / Netlify

Set build command to `npm run build` and publish directory to `dist`.

### Docker

```bash
docker build -t blog .
docker run -p 8080:8080 blog
```

### PM2

```bash
pm2 start ecosystem.config.cjs
```

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a Pull Request.

## 📄 License

MIT — see [LICENSE](LICENSE.md).

## 🙏 Acknowledgments

- Forked from [AstroWind](https://github.com/onwidget/astrowind)
- Component architecture inspired by [FireflyBlog](https://github.com/Arthelokyo/FireflyBlog)
- Search powered by [Pagefind](https://pagefind.app/)
- AI translation by [ai-i18n-tools](https://www.npmjs.com/package/ai-i18n-tools)
