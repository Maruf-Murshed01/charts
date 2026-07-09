const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

const WEB_BLOCKLIST = [
  "@shopify/react-native-skia",
  "react-native-worklets",
];

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web" && WEB_BLOCKLIST.includes(moduleName)) {
    return { type: "empty" };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
