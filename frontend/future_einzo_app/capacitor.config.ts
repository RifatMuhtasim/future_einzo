import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.futureeinzo.app',
  appName: 'Future Einzo',
  // Points at the Vite build output.
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
}

export default config
