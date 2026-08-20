"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TimerProps {
  onTimeUp: () => void;
  isLocked: boolean;
  onTimeChange?: (timeLeft: number) => void;
}

export function Timer({ onTimeUp, isLocked, onTimeChange }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isLocked || timeLeft <= 0) {
      if (timeLeft <= 0 && !isLocked) {
        onTimeUp();
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (onTimeChange) onTimeChange(next);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isLocked, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const isDanger = timeLeft <= 60; // Less than 1 minute

  if (!isMounted) {
    return (
      <div className="comic-panel-border p-4 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm rounded-xl transition-colors duration-500 border-white/20 min-w-[150px] min-h-[100px]">
        <span className="text-sm font-comic opacity-80 mb-1 uppercase tracking-wider">Time Remaining</span>
        <div className="text-4xl md:text-5xl font-dela stroke-text comic-float tracking-widest text-white">
          --:--
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "comic-panel-border p-4 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm rounded-xl transition-colors duration-500",
      isDanger ? "border-red-500 bg-red-950/40" : "border-white/20"
    )}>
      <span className="text-sm font-comic opacity-80 mb-1 uppercase tracking-wider">Time Remaining</span>
      <div className={cn(
        "text-4xl md:text-5xl font-dela stroke-text comic-float tracking-widest",
        isDanger ? "text-red-400" : "text-white"
      )}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
      {isDanger && timeLeft > 0 && (
        <span className="absolute -top-4 -right-4 bg-red-600 font-comic px-3 py-1 rounded-full text-xs animate-pulse rotate-12 shadow-lg">Hurry!</span>
      )}
      {timeLeft === 0 && (
        <span className="absolute -top-4 -right-4 bg-red-600 font-dela px-3 py-1 rounded-full text-xs rotate-[-12deg] shadow-lg comic-float">TIME'S UP!</span>
      )}
    </div>
  );
}
