import { createRootRoute, Link, Outlet, useNavigate, useLocation } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { useEffect } from 'react'
import { Route as BlogDetailRoute } from './blog/$blogId';
import {Route as IndexRoute} from "./index";


const RootLayout = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const location = useLocation(); // useLocation() instead of useRouterState().location

  useEffect(() => {
    const publicPaths = ['/login', '/register'];
    const isPublicPath = publicPaths.includes(location.pathname);

    if (!isAuthenticated && !isPublicPath) {
      console.log('Redirecting to /login');
      navigate({ to: '/login', replace: true });
    }

    // Optional: Auto-redirect from /login to / after login
    if ((isAuthenticated || user) && location.pathname === '/login') {
      console.log('Redirecting from /login to /');
      navigate({ to: '/', replace: true });
    }
  }, [isAuthenticated, location.pathname, navigate]);

  return (
    <>
      {isAuthenticated && (
        <>
          <Navbar />
          <hr />
        </>
      )}
      <Outlet />
      <TanStackRouterDevtools />
    </>
  );
};


export const Route = createRootRoute({ component: RootLayout, children: [IndexRoute, BlogDetailRoute] })
