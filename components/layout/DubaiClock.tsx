'use client';

import { useEffect, useState } from 'react';

export default function DubaiClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-AE', {
      timeZone: 'Asia/Dubai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const updateTime = () => setTime(formatter.format(new Date()));

    updateTime();
    const intervalId = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="flex items-center justify-between gap-4 text-xs">
      <span className="font-semibold uppercase tracking-eyebrow text-gold-200">Dubai local time</span>
      <time className="tabular-nums text-secondary">{time ? `${time} GST` : '—'}</time>
    </div>
  );
}
