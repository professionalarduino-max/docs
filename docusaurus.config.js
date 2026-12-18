/** @type {import('@docusaurus/types').DocusaurusConfig} */
module.exports = {
  title: 'JumpBlocks Documentation',
  url: 'https://professionalarduino-max.github.io',
  baseUrl: '/docs/',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  organizationName: 'professionalarduino-max',
  projectName: 'docs',
  trailingSlash: false,
  themeConfig: {
    navbar: {
      title: 'JumpBlocks Docs',
      items: [
        {
          to: '/packager/',
          label: 'Packager',
          position: 'left',
        },
        {
          to: '/development/',
          label: 'Development',
          position: 'left',
        },
        {
          href: 'https://professionalarduino-max.github.io/extensions/',
          label: 'Extensions',
          position: 'left',
        },
        {
          href: 'https://professionalarduino-max.github.io/',
          label: 'JumpBlocks',
          position: 'right',
        },
        {
          href: 'https://github.com/professionalarduino-max',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
    prism: {
      theme: require('./code-themes/light'),
      darkTheme: require('./code-themes/dark'),
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          editUrl: 'https://github.com/professionalarduino-max/docs/edit/master/',
          breadcrumbs: false,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};
