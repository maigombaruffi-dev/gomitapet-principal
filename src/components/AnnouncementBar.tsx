/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';

export default function AnnouncementBar() {
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutos em segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 900));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      id="announcement-bar"
      className="bg-orange-100/65 text-slate-850 py-2 px-4 text-xs font-semibold text-center border-b border-orange-200/40 flex items-center justify-center gap-2 flex-wrap transition-all backdrop-blur-sm"
    >
      <span className="inline-flex items-center gap-1 bg-orange-500 text-white px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-sm">
        <Flame className="w-3 h-3 fill-white text-orange-200 animate-pulse" />
        OFERTA POR TEMPO LIMITADO - APENAS $14,90 USD HOJE
      </span>
      <span className="hidden sm:inline-block font-mono bg-slate-900 text-white px-2 py-0.5 rounded ml-1 font-bold text-[11px] shadow-sm">
        {formatTime(timeLeft)}
      </span>
    </div>
  );
}
