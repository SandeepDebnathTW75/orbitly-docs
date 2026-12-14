// Navigation for the Guides sidebar. Changing navigation is a reviewed pull request.
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Get started',
      collapsed: false,
      items: ['intro', 'guides/gateway-quick-start'],
    },
    {
      type: 'category',
      label: 'Guides',
      items: ['guides/install', 'guides/calibrate-sensors'],
    },
    {
      type: 'category',
      label: 'Reference',
      items: ['reference/devices-api', 'reference/sensor-sdk'],
    },
    {
      type: 'category',
      label: 'Troubleshooting',
      items: ['troubleshooting/gateway-offline', 'troubleshooting/readings-drift'],
    },
    'release-notes',
    {
      type: 'category',
      label: 'Contribute',
      items: ['contributing/docs-workflow', 'contributing/style-guide'],
    },
  ],
};
