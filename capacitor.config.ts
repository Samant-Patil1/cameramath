import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.samantpatil.cameramath',
  appName: 'CameraMath',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
