const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Explicitly add ts and tsx to sourceExts to help resolve imports in node_modules
config.resolver.sourceExts.push("ts", "tsx", "svg", "mjs", "cjs");

module.exports = withNativeWind(config, { input: "./global.css" });
