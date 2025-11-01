import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { routeTree } from './routeTree.gen'
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './components/ThemeProvider'
import ErrorBoundary from './components/ErrorBoundary';

const router = createRouter({
  routeTree,
  defaultContext: { auth: { isAuthenticated: false, isLoading: true } },
});

function AppRouter() {
  const auth = useAuth();

  // Update router context without recreating the router
  console.log('AppRouter: auth=', auth);
  return <RouterProvider router={router} context={{ auth }} />;
}


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <AppRouter/>
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
