export const appConfig = {
  // For Android emulator use 10.0.2.2. For a physical device use your computer LAN IP.
  apiBaseUrl: 'http://10.0.2.2:8000/api',
  broadcastAuthUrl: 'http://10.0.2.2:8000/broadcasting/auth',
  reverbKey: 'local-app-key',
  reverbHost: '10.0.2.2',
  reverbPort: 8080,
  reverbScheme: 'http' as 'http' | 'https',
};