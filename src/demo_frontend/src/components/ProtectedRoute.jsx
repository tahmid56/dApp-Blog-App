import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react';
import { useNavigate, useLocation } from '@tanstack/react-router';


export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({
        to: '/login',
        replace: true,
        // Optional: preserve intended destination
        // state: { from: location.pathname }
      });
    }
  }, [isAuthenticated, isLoading, navigate, location]);

  if (isLoading || !isAuthenticated) {
    return null; // or a loader
  }

  return <>{children}</>;
}
