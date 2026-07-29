import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.obralux.app",
  appName: "Obralux",
  webDir: ".output/public",
  server: {
    androidScheme: "https",
    cleartext: true,
  },
};

export default config;
