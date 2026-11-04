"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/constants";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  if (!SITE.eventDateISO) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const diff = new Date(SITE.eventDateISO).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!SITE.eventDateISO) return null;

  if (!mounted) {
    return <div className="flex justify-center gap-4 py-4" aria-hidden />;
  }

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div className="flex justify-center gap-4" role="timer" aria-label="Countdown to event">
      {units.map((u) => (
        <div key={u.label} className="flex flex-col items-center">
          <span className="text-3xl font-bold text-brand-red md:text-5xl">
            {String(u.value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-xs font-medium uppercase tracking-wider text-brand-ink/60">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
