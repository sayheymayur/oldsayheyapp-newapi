const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const config = {
  resolver: {
    // optional: if you're using symlinks (like with monorepo or local packages)
    unstable_enableSymlinks: true,
  },
  watchFolders: [
    path.resolve(__dirname, 'node_modules'), // Add this if watchman is flaky
  ],
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
