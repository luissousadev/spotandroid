import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.spotandroid.app',
  appName: 'Spot Android',
  webDir: 'www',
  android: {
    allowMixedContent: false,
  },
};

export default config;
