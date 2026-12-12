import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { startNativeBridge } from './lib/nativeBridge';
import { initializeAnalytics } from './lib/analytics';
import { SmoothScrollProvider } from './providers/SmoothScrollProvider';
import { AppErrorBoundary } from './components/AppErrorBoundary';

// On the web this does nothing. On Android it wires the back button, the
// external links and the OAuth deep link into the native shell.
startNativeBridge();

// Google Analytics 4 starts as soon as the application loads. The tag itself
// is requested by the module, and the page views are reported when the route
// is known — see `src/lib/analytics.ts`.
initializeAnalytics();

// A failure while the application boots used to leave an empty document, which
// reads as a site that is down. The boundary is the outermost element so any
// such failure is shown, with a reload, instead of nothing.
createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <SmoothScrollProvider>
      <App />
    </SmoothScrollProvider>
  </AppErrorBoundary>
);
