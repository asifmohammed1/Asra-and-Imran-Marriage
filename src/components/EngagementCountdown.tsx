import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface EngagementCountdownProps {
  targetIso: string;
  dividerSrc: string;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getCountdownParts(targetMs: number): CountdownParts {
  const diff = targetMs - Date.now();
  const isPast = diff <= 0;
  const abs = Math.abs(diff);
  return {
    days: Math.floor(abs / (1000 * 60 * 60 * 24)),
    hours: Math.floor((abs / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((abs / (1000 * 60)) % 60),
    seconds: Math.floor((abs / 1000) % 60),
    isPast,
  };
}

export const EngagementCountdown: React.FC<EngagementCountdownProps> = ({
  targetIso,
  dividerSrc,
}) => {
  const targetMs = new Date(targetIso).getTime();
  const [parts, setParts] = useState<CountdownParts>(() => getCountdownParts(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => {
      setParts(getCountdownParts(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const items = [
    { label: 'Days', value: String(parts.days).padStart(2, '0') },
    { label: 'Hours', value: String(parts.hours).padStart(2, '0') },
    { label: 'Mins', value: String(parts.minutes).padStart(2, '0') },
    { label: 'Secs', value: String(parts.seconds).padStart(2, '0') },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75 }}
      className="w-full max-w-[380px] mx-auto flex flex-col items-center text-center"
    >
      <h2 className="gld-script text-[38px] md:text-[44px] text-[#7C1220] mb-1">
        {parts.isPast ? 'Alhamdulillah' : 'Days to Go'}
      </h2>
      <div className="flex justify-center mb-6 w-full">
        <img
          src={dividerSrc}
          alt="divider"
          className="h-[18px] md:h-[22px] object-contain opacity-90 drop-shadow-sm crimson-ornament"
        />
      </div>

      {parts.isPast ? (
        <div className="w-full border-y border-[#7C1220]/25 py-5 px-4">
          <p className="gld-cinzel text-xs uppercase tracking-[0.2em] font-bold text-[#7C1220]">
            Saturday · 31st October 2026
          </p>
          <p className="font-sans text-xs text-[#7C1220]/80 mt-1.5 leading-relaxed">
            Celebrating our blessed engagement ({parts.days}{' '}
            {parts.days === 1 ? 'day' : 'days'} since the ceremony, Insha Allah).
          </p>
        </div>
      ) : (
        <div className="w-full grid grid-cols-4 divide-x divide-[#7C1220]/20 border-y border-[#7C1220]/25 py-4">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col items-center px-1">
              <span className="gld-cinzel text-2xl sm:text-3xl font-bold text-[#7C1220] tabular-nums leading-none">
                {item.value}
              </span>
              <span className="gld-cinzel text-[9px] uppercase tracking-[0.2em] text-[#7C1220]/75 mt-1.5">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
