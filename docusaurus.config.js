// @ts-check
// Site configuration for the Orbitly Docs sample project.
// URL values come from environment variables so the same config works
// locally, in pull request checks, and on GitHub Pages.
const { themes: prismThemes } = require('prism-react-renderer');

const repo = process.env.GITHUB_REPOSITORY || 'your-username/orbitly-docs';
const [owner, repoName] = repo.split('/');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Orbitly Docs',
  tagline: 'Guides, API reference, and SDK reference for the fictitious Orbitly Edge platform',
  favicon: 'img/logo.svg',
  url: process.env.SITE_URL || `https://${owner.toLowerCase()}.github.io`,
  baseUrl: process.env.BASE_URL || `/${repoName}/`,
  organizationName: owner,
  projectName: repoName,
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: `https://github.com/${repo}/edit/main/`,
          showLastUpdateTime: true,
          lastVersion: 'current',
          versions: {
            current: { label: '2.4', banner: 'none' },
            '2.3': { label: '2.3', banner: 'unmaintained' },
          },
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      { hashed: true, indexDocs: true, indexPages: true, highlightSearchTermsOnTargetPage: true },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Orbitly Docs',
        logo: { alt: 'Orbitly Docs logo', src: 'img/logo.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'docs', label: 'Guides', position: 'left' },
          { href: 'pathname:///api/devices/', label: 'API', position: 'left' },
          { href: 'pathname:///sdk/c/index.html', label: 'SDK', position: 'left' },
          { to: '/docs/release-notes', label: 'Release notes', position: 'left' },
          { type: 'docsVersionDropdown', position: 'right' },
          { href: `https://github.com/${repo}`, label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Get started', to: '/docs/intro' },
              { label: 'Contribute to the docs', to: '/docs/contributing/docs-workflow' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'Devices API', href: 'pathname:///api/devices/' },
              { label: 'Sensor SDK (C)', href: 'pathname:///sdk/c/index.html' },
            ],
          },
        ],
        copyright:
          'Sample portfolio project by Sandeep Kumar Debnath. Orbitly Edge is a fictitious product; all names, data, and URLs are for illustration only.',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'c', 'json', 'yaml'],
      },
      colorMode: { respectPrefersColorScheme: true },
    }),
};

module.exports = config;
