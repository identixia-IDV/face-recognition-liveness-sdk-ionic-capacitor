import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Android application id (iOS bundle id is set to com.identixia.facefullsdk.app in Xcode).
  appId: 'com.identixia.facefullsdk',
  appName: 'Face SDK Demo',
  webDir: 'dist',
  // Face SDK is Android + iOS only (no web / Electron host).
  android: {
    allowMixedContent: false,
  },
  ios: {
    contentInset: 'automatic',
  },
};

export default config;
