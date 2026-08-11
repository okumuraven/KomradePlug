"use client";

import { useEffect, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { getPushSubscriptionStatus, subscribeToPush, unsubscribeFromPush, PushPermissionStatus } from '@/lib/push';

export default function NotificationPrompt() {
  const [status, setStatus] = useState<PushPermissionStatus | 'loading'>('loading');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getPushSubscriptionStatus().then(setStatus);
  }, []);

  const handleEnable = async () => {
    setBusy(true);
    const success = await subscribeToPush();
    setStatus(success ? 'granted' : await getPushSubscriptionStatus());
    setBusy(false);
  };

  const handleDisable = async () => {
    setBusy(true);
    await unsubscribeFromPush();
    setStatus('default');
    setBusy(false);
  };

  if (status === 'unsupported' || status === 'loading') return null;

  if (status === 'denied') {
    return (
      <div className="card p-4 text-sm text-gray-500">
        Notifications are blocked in your browser settings. Enable them there to get pinged when comrades you follow post events.
      </div>
    );
  }

  if (status === 'granted') {
    return (
      <button
        onClick={handleDisable}
        disabled={busy}
        className="w-full card p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Bell size={20} className="text-primary" />
          <span className="font-bold text-gray-300">Notifications on</span>
        </div>
        <span className="text-xs font-bold text-gray-500 uppercase">{busy ? '...' : 'Turn off'}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleEnable}
      disabled={busy}
      className="w-full card p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
    >
      <div className="flex items-center gap-3">
        <BellOff size={20} className="text-gray-500" />
        <span className="font-bold text-gray-300">Enable notifications</span>
      </div>
      <span className="text-xs font-bold text-primary uppercase">{busy ? '...' : 'Turn on'}</span>
    </button>
  );
}
