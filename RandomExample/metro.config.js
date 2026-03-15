const path = require("path");
const { getDefaultConfig } = require("expo/metro-config"); // or @react-native/metro-config

const config = getDefaultConfig(__dirname);

// 1. Point to the root of your library
const libraryRoot = path.resolve(__dirname, "..");

// 2. Add the library root to watched folders
config.watchFolders = [libraryRoot];

// 3. Make sure it resolves node_modules from the example AND the root
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, "node_modules"),
  path.resolve(libraryRoot, "node_modules"),
];

module.exports = config;
