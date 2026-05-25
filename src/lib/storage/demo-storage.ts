import { createDemoSeedState, type DemoSeedState } from '@/lib/seed/demo-data';

export const DEMO_STORE_STORAGE_KEY = 'agribox-demo-store';

export function getFreshDemoSeedState(): DemoSeedState {
  return createDemoSeedState();
}
