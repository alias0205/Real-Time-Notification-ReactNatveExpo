import Echo from 'laravel-echo';
import PusherModule from 'pusher-js/react-native';

import { appConfig } from './config';

const Pusher = ((PusherModule as unknown as { Pusher?: unknown }).Pusher ?? PusherModule) as any;

(globalThis as typeof globalThis & { Pusher?: typeof Pusher }).Pusher = Pusher;

export function createEcho(token: string) {
  return new Echo({
    broadcaster: 'reverb',
    key: appConfig.reverbKey,
    Pusher,
    authEndpoint: appConfig.broadcastAuthUrl,
    authTransport: 'ajax',
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    },
    wsHost: appConfig.reverbHost,
    wsPort: appConfig.reverbPort,
    wssPort: appConfig.reverbPort,
    forceTLS: appConfig.reverbScheme === 'https',
    enabledTransports: ['ws', 'wss'],
    disableStats: true,
  });
}