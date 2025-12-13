import "dotenv/config";

export default {
  expo: {
    name: "Flavour Finder",
    slug: "flavour-finder",
    scheme: "flavourfinder",
    version: "1.0.0",
    orientation: "portrait",
    description: "Find the best flavours near you with Flavour Finder!",

    android: {
      package: "com.anonymous.mobile",
      icon: "./assets/icon.png", // Your square app icon
      adaptiveIcon: {
        foregroundImage: "./assets/images/adaptive-icon.png", // optional
        backgroundColor: "#ffffff",
      },
    },

    ios: {
      bundleIdentifier: "com.anonymous.mobile",
      icon: "./assets/icon.png",
    },

    splash: {
      image: "./assets/splash.png", // Your splash image
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },

    extra: {
      API_URL:
        process.env.EXPO_PUBLIC_API_URL ||
        "https://flavour-finder-bg8j.onrender.com/api",
      eas: {
        projectId: "890d8a44-c0ee-4f08-9685-d541390aa323",
      },
    },
  },
};
