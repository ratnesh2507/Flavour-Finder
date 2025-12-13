import "dotenv/config";

export default {
  expo: {
    name: "Flavour Finder",
    slug: "flavour-finder",
    scheme: "flavourfinder",
    version: "1.0.0",
    orientation: "portrait",

    android: {
      package: "com.anonymous.mobile",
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
