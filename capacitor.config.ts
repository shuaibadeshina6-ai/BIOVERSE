import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.bioverse.science",
  appName: "BIOVERSE",
  webDir: "dist",

  bundledWebRuntime: false,

  android: {
    backgroundColor: "#073b2b"
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 2500,
      launchAutoHide: true,
      backgroundColor: "#073b2b",
      showSpinner: false
    }
  }
};

export default config;