import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import rehypeTableLabels from './src/plugins/rehype-table-labels.mjs';
import structuredDataCheck from './src/plugins/structured-data-check.mjs';

const config: Config = {
  title: 'PQC Handbook',
  tagline:
    'Practical, source-backed guidance for planning, prioritizing, and evidencing a post-quantum cryptography migration',
  favicon: 'img/favicon.svg',
  // PNG and Apple touch icons for browsers and platforms that do not use the SVG favicon.
  headTags: [
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '32x32', href: '/img/favicon-32.png'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/img/apple-touch-icon.png'}},
  ],
  future: {v4: true},
  url: 'https://pqchandbook.com',
  baseUrl: '/',
  trailingSlash: true,
  organizationName: 'pqc-community',
  projectName: 'handbook',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    mermaid: true,
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  // US English: sets <html lang>, hreflang and og:locale; the locale key stays 'en' for search.
  i18n: {defaultLocale: 'en', locales: ['en'], localeConfigs: {en: {htmlLang: 'en-US'}}},
  presets: [
    [
      'classic',
      {
        docs: {routeBasePath: '/', sidebarPath: './sidebars.ts', rehypePlugins: [rehypeTableLabels]},
        // News and analysis (purpose-and-positioning.md). Posts live at blog/<year>/<slug>.md
        // with their date in front matter, so URLs are /news/<year>/<slug>/.
        blog: {
          path: 'blog',
          routeBasePath: 'news',
          blogTitle: 'News and analysis',
          blogDescription:
            'Dated news and analysis on the post-quantum transition: authority updates, standards, and deployment milestones, linked to the handbook.',
          blogSidebarTitle: 'All posts',
          blogSidebarCount: 'ALL',
          postsPerPage: 10,
          archiveBasePath: null,
          showReadingTime: false,
          authorsMapPath: 'authors.yml',
          tags: 'tags.yml',
          onInlineTags: 'throw',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'PQC Handbook: News and analysis',
            description:
              'Dated news and analysis on the post-quantum transition, with authority updates as a main focus.',
            copyright: `Copyright © ${new Date().getFullYear()} PQC Handbook contributors. CC BY-SA 4.0.`,
            language: 'en-US',
            // Every post, not the default 20.
            limit: false,
          },
        },
        theme: {customCss: './src/css/custom.css'},
        // Google ignores changefreq and priority. The search page and the blog's tag
        // and author listings are not indexed.
        sitemap: {
          changefreq: null,
          priority: null,
          ignorePatterns: ['/search/**', '/news/tags/**', '/news/authors/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],
  // Fails the build on slashless page URLs in JSON-LD (src/lib/structuredData.ts).
  plugins: [structuredDataCheck],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Source+Code+Pro:wght@500&display=swap',
  ],
  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        // News posts are dated snapshots, so site search stays on the reference pages.
        indexBlog: false,
        docsRouteBasePath: '/',
      },
    ],
  ],
  themeConfig: {
    // Social platforms do not render SVG previews; social-card.svg is the source for this PNG.
    image: 'img/social-card.png',
    metadata: [
      {property: 'og:site_name', content: 'PQC Handbook'},
      {property: 'og:type', content: 'website'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {property: 'og:image:alt', content: 'PQC Handbook: practical guidance for a post-quantum cryptography migration'},
      {name: 'twitter:image:alt', content: 'PQC Handbook: practical guidance for a post-quantum cryptography migration'},
    ],
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'PQC Handbook',
      logo: {alt: 'PQC Handbook', src: 'img/logo.svg'},
      style: 'dark',
      items: [
        {type: 'docSidebar', sidebarId: 'learnSidebar', position: 'left', label: 'Learn the basics'},
        {type: 'docSidebar', sidebarId: 'journeySidebar', position: 'left', label: 'Plan your migration'},
        {type: 'docSidebar', sidebarId: 'technologyOptionsSidebar', position: 'left', label: 'Technology options'},
        {type: 'docSidebar', sidebarId: 'standardsSidebar', position: 'left', label: 'Standards'},
        {type: 'docSidebar', sidebarId: 'templatesSidebar', position: 'left', label: 'Templates'},
        {href: 'https://github.com/pqc-community/handbook', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learn',
          items: [
            {label: 'Learn the basics', to: '/learn/'},
            {label: 'Glossary', to: '/learn/glossary/'},
          ],
        },
        {
          title: 'Plan your migration',
          items: [
            {label: 'Which plan you need', to: '/plan/'},
            {label: 'Core actions', to: '/plan/core-actions/'},
            {label: 'Program', to: '/plan/program/'},
          ],
        },
        {
          title: 'Reference',
          items: [
            {label: 'Technology options', to: '/technology-options/'},
            {label: 'Standards', to: '/standards/'},
            {label: 'Templates', to: '/templates/'},
            {label: 'News and analysis', to: '/news/'},
            // The feed is a file the blog plugin writes, not a page, so pathname:// skips
            // client-side routing and the broken-link check.
            {label: 'News feed (RSS)', to: 'pathname:///news/rss.xml'},
          ],
        },
      ],
      // The handbook is community-based: the line on every page says so and links to how to take part.
      copyright: `Copyright © ${new Date().getFullYear()} PQC Handbook contributors. A community-based handbook, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. <a href="https://github.com/pqc-community/handbook/blob/main/CONTRIBUTING.md">Contribute on GitHub</a>.`,
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig & {
    mermaid: {theme: {light: 'neutral'; dark: 'dark'}};
  },
};

export default config;
