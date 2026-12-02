import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.identixia.facesdk.demo',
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
