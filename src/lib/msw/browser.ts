import { setupWorker } from 'msw/browser';

import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

let workerStartPromise: Promise<ServiceWorkerRegistration | undefined> | null = null;

export function startMockWorker() {
  if (!import.meta.env.DEV) {
    return Promise.resolve(undefined);
  }

  if (!workerStartPromise) {
    workerStartPromise = worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js',
      },
    });
  }

  return workerStartPromise;
}
