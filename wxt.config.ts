import { defineConfig } from 'wxt';

export default defineConfig({
  extensionApi: 'chrome',
  manifest: {
    name: "Liste clients IAD",
    icons: {
      16: "/icon/icon-16.png",
      48: "/icon/icon-48.png",
      128: "/icon/icon-128.png",
    },
    version: "1.0.3",
    description: "Allows you to easily look all playiad customer with the Bearer authorization token from the active tab.",
    browser_specific_settings: {
      gecko: {
        id: "playiad-customers-list@playiad.local",
        data_collection_permissions: {
          required: ["websiteContent"],
        },
      },
    },
    permissions: [
      'webRequest',
      'clipboardWrite',
      'activeTab'
    ],
    host_permissions: ['<all_urls>'],
  },
});
