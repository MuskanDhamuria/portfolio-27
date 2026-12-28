import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  AtSign,
  Instagram,
  Wifi,
  BatteryFull,
  Signal,
} from 'lucide-react';
import { PORTFOLIO_DATA, NotificationLink } from '../data/portfolioData';
import { playSoftPop } from '../utils/sound';

interface PhoneProps {
  isFocused: boolean;
  onClick: () => void;
}

const renderIcon = (key: NotificationLink['iconKey']) => {
  switch (key) {
    case 'github':
      return <Github className="w-4 h-4 text-white" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4 text-white" />;
    case 'mail':
      return <Mail className="w-4 h-4 text-white" />;
    case 'x':
      return (
        <span className="text-[13px] font-black text-white leading-none">𝕏</span>
      );
    case 'threads':
      return <AtSign className="w-4 h-4 text-white" />;
    case 'instagram':
      return <Instagram className="w-4 h-4 text-white" />;
  }
};

export const Phone: React.FC<PhoneProps> = ({ isFocused, onClick }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const hours = now.getHours().toString().padStart(2, '0');
  const mins = now.getMinutes().toString().padStart(2, '0');
  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <motion.div
      onClick={(e) => {
        e.stopPropagation();
        if (!isFocused) onClick();
      }}
      whileHover={isFocused ? undefined : { y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`relative select-none ${isFocused ? 'cursor-default' : 'cursor-pointer'}`}
      style={{ width: isFocused ? 268 : 138, height: isFocused ? 536 : 272 }}
      role="button"
      tabIndex={0}
      aria-label={isFocused ? 'Smartphone lock screen with links' : 'Pick up smartphone'}
    >
      {!isFocused ? (
        <img className="desk-phone-photo" src={import.meta.env.BASE_URL + 'phone-glass-photo.png'}
          alt="" draggable={false} />
      ) : <>
      {/* Shadow */}
      <div
        className="absolute inset-0 rounded-[36px] pointer-events-none"
        style={{
          background: 'rgba(0,0,0,0.58)',
          filter: 'blur(20px)',
          transform: isFocused ? 'translate(0, 26px)' : 'translate(10px, 16px)',
        }}
      />

      {/* Titanium chassis */}
      <div
        className="relative w-full h-full rounded-[34px] p-[6px] transition-all duration-300"
        style={{
          background: 'linear-gradient(145deg, #4b4d52 0%, #1d1e21 45%, #37393d 100%)',
          boxShadow: isFocused
            ? '0 32px 72px rgba(0,0,0,0.78), inset 0 1px 1px rgba(255,255,255,0.35)'
            : '0 10px 22px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.28)',
        }}
      >
        {/* Inner screen */}
        <div
          className="relative w-full h-full rounded-[29px] overflow-hidden"
          style={{
            background: isFocused
              ? 'linear-gradient(180deg, #1b1124 0%, #2b1831 32%, #191326 68%, #0f111c 100%)'
              : 'linear-gradient(145deg, #161618 0%, #09090a 55%, #121215 100%)',
          }}
        >
          {/* Ambient glass reflection when idle */}
          {!isFocused && (
            <>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 32%, transparent 65%, rgba(255,255,255,0.06) 100%)',
                }}
              />
              {/* Subtle dynamic island */}
              <div className="mx-auto mt-2.5 w-[36px] h-[10px] rounded-full bg-black/90" />
              <div className="absolute inset-x-0 bottom-5 text-center opacity-0 hover:opacity-100 transition-opacity">
                <span className="text-[9px] font-mono-tech text-white/70">tap to wake</span>
              </div>
            </>
          )}

          {/* Awake interactive lock screen */}
          {isFocused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full flex flex-col px-3 pt-2.5 pb-2.5 text-white relative"
            >
              {/* Soft wallpaper glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 20%, rgba(244, 114, 182, 0.28) 0%, transparent 55%), radial-gradient(circle at 80% 78%, rgba(129, 140, 248, 0.22) 0%, transparent 45%)',
                }}
              />

              {/* Status bar + Dynamic Island */}
              <div className="relative z-10 flex items-center justify-between px-1 text-[10px] font-semibold">
                <span className="w-[42px] opacity-90">{`${hours}:${mins}`}</span>
                <div className="w-[68px] h-[18px] rounded-full bg-black flex items-center justify-end pr-2 shadow-inner">
                  <div className="w-[6px] h-[6px] rounded-full bg-[#1e293b]" />
                </div>
                <div className="w-[42px] flex items-center justify-end gap-1 opacity-90">
                  <Signal className="w-3 h-3" />
                  <Wifi className="w-3 h-3" />
                  <BatteryFull className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Date + Big Pink Clock */}
              <div className="relative z-10 text-center mt-4 mb-3">
                <div className="text-[11px] font-medium text-pink-100/90 tracking-wide">
                  {dateLabel}
                </div>
                <div
                  className="text-[54px] font-extrabold leading-none tracking-tight mt-0.5"
                  style={{
                    color: '#f9a8d4',
                    textShadow: '0 4px 20px rgba(244, 114, 182, 0.35)',
                  }}
                >
                  {`${hours}:${mins}`}
                </div>
                <div className="text-[9.5px] font-mono-tech text-pink-100/75 mt-1">
                  Tap any notification to connect
                </div>
              </div>

              {/* Notifications list */}
              <div className="relative z-10 flex-1 flex flex-col gap-[7px] overflow-y-auto pr-0.5">
                {PORTFOLIO_DATA.links.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={item.url}
                    target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      playSoftPop(540 + idx * 25);
                    }}
                    className="flex items-center gap-2.5 p-2 rounded-[14px] transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background: 'rgba(255, 255, 255, 0.14)',
                      backdropFilter: 'blur(14px)',
                      border: '1px solid rgba(255,255,255,0.16)',
                    }}
                  >
                    <div
                      className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center shrink-0 shadow-sm"
                      style={{ background: item.bgColor }}
                    >
                      {renderIcon(item.iconKey)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold text-white truncate">
                          {item.title}
                        </span>
                        <span className="text-[8.5px] text-white/60 shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <div className="text-[9.5px] text-white/80 truncate leading-tight">
                        {item.subtitle}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Home indicator */}
              <div className="relative z-10 mx-auto mt-2.5 w-[90px] h-[4px] rounded-full bg-white/75" />
            </motion.div>
          )}
        </div>
      </div>
      </>}
    </motion.div>
  );
};
