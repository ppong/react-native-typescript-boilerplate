const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const {
    wrapWithAudioAPIMetroConfig,
} = require('react-native-audio-api/metro-config');

let config = getDefaultConfig(__dirname)
config = withNativeWind(config, { input: './global.css' })
config = wrapWithAudioAPIMetroConfig(config);
module.exports = config;
