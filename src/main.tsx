
import { createRoot } from 'react-dom/client';

import App from './app/App.tsx';
import './styles/index.css';

async function bootstrap() {
  if (import.meta.env.DEV) {
    const { startMockWorker } = await import('./lib/msw/browser');
    await startMockWorker();
  }

  createRoot(document.getElementById('root')!).render(<App />);
}

void bootstrap();
  
