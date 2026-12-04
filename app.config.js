export default {
  expo: {
    name: 'NKUMU Music',
    slug: 'nkumu-music',
    version: '1.1.0',
    orientation: 'portrait',
    scheme: 'nkumu',

    // Splash screen
    splash: {
      image: './assets/splash.png',
      backgroundColor: '#0A0A0A',
      resizeMode: 'contain',
    },

    // App icons can be replaced with final artwork before store submission
    icon: './assets/icon.png',
    userInterfaceStyle: 'dark',

    ios: {
      supportsTablet: false,
      bundleIdentifier: 'com.nkumu.music',
      buildNumber: '1',

    },

    android: {
      package: 'com.nkumu.music',
      versionCode: 1,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0A0A0A',
      },
    },

    plugins: ['expo-router', 'expo-secure-store'],

    extra: {
      apiUrl: process.env.API_URL || 'https://api.nkumu.com',
      eas: {
        projectId: '657fc641-53a9-4142-a358-1945c1c816b0',
      },
    },
  },
};
