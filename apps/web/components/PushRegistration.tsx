"use client";

import { useEffect } from 'react';
import { registerServiceWorker } from '@/lib/push';

/** Registers the service worker on app load so it's ready before the user opts into push. */
export default function PushRegistration() {
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return null;
}
