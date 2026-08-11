"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

/**
 * Redirects to /login once the persisted auth store has hydrated and the
 * user turns out not to be authenticated. `isReady` stays false during
 * hydration and during the redirect, so callers can hold off rendering
 * protected content instead of flashing it before the redirect fires.
 */
export function useRequireAuth() {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.replace('/login');
    }
  }, [hasHydrated, isAuthenticated, router]);

  return { isReady: hasHydrated && isAuthenticated };
}

/** Redirects away from auth pages (login/signup) once already authenticated. */
export function useRedirectIfAuthenticated(redirectTo = '/feed') {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (hasHydrated && isAuthenticated) {
      router.replace(redirectTo);
    }
  }, [hasHydrated, isAuthenticated, router, redirectTo]);
}
