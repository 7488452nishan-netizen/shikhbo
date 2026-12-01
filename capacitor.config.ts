import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shikbo.app',
  appName: 'Shikbo',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    // Shards load from the live Cloudflare Pages origin (VITE_DATA_BASE_URL),
    // which serves /data/* with Access-Control-Allow-Origin: * (public/_headers).
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#0D5F54',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'DARK',
      overlaysWebView: false,
      backgroundColor: '#E9EEEB',
    },
    Keyboard: {
      resize: 'body',
      style: 'dark',
      resizeOnFullScreen: true,
    },
  },
};

export default config;
