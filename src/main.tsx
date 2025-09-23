async function enableMocking() {
  if (import.meta.env.MODE === "development") {
    const { worker } = await import("@/mocks/browser");
    await worker.start({
      onUnhandledRequest: "bypass"
    });
  }
}
await enableMocking();

import '@/index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/i18n/i18n'
import { RouterProvider } from 'react-router-dom';
import { router } from './routes/router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './store/queryClient';
import ErrorBoundary from './component/ErrorBoundary';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <div className="min-h-dvh bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <RouterProvider router={router} />
        </div>
      </ErrorBoundary>
    </QueryClientProvider>
  </React.StrictMode>
);
