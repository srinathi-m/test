module.exports = {
  title: 'Ticket Management System',
  tagline: 'Streamline customer support',
  url: 'https://your-domain.com',
  baseUrl: '/',
  favicon: 'img/favicon.ico',
  organizationName: 'your-org',
  projectName: 'ticket-docs',
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Ticket System',
      logo: {
        alt: 'Ticket System Logo',
        src: 'img/logo.png',
      },
    },
    sidebar: {
      hideable: true,
      autoCollapseCategories: true,
    },
  },
};
