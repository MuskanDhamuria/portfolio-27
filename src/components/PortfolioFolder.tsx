import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { playPaperClick } from '../utils/sound';

export type FolderNoteId = 'experience' | 'organizations' | 'education' | 'hello' | null;

interface PortfolioFolderProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  showSpread: boolean;
  onOpenSpread: () => void;
  activeNote: FolderNoteId;
  onSelectNote: (note: FolderNoteId) => void;
  onPickUpPhone: () => void;
}

export const PortfolioFolder: React.FC<PortfolioFolderProps> = ({
  isOpen,
  onToggleOpen,
  showSpread,
  onOpenSpread,
  activeNote,
  onSelectNote,
  onPickUpPhone,
}) => {
  const { profile, experience, organizations, education, sayHello } = PORTFOLIO_DATA;

  return (
    <div className="relative" style={{ width: 572, height: 392 }}>
      {/* Peeking back tabs inside the folder */}
      <div
        className="absolute -top-[34px] left-[28px] right-[48px] flex items-end gap-2 z-10 pointer-events-none"
      >
        <div
          className="h-[46px] flex-1 torn-paper paper-grain px-3 pt-1.5 shadow-sm border border-black/10"
          style={{ backgroundColor: '#91a8ce', transform: 'rotate(-2.7deg)' }}
        >
          <span className="font-hand text-[16px] font-bold text-[#18293d]">experience</span>
        </div>
        <div
          className="h-[52px] flex-[1.15] torn-paper paper-grain px-3 pt-1.5 shadow-sm border border-black/10"
          style={{ backgroundColor: '#d49a68', transform: 'rotate(1.2deg)' }}
        >
          <span className="font-hand text-[16px] font-bold text-[#382312]">organizations</span>
        </div>
        <div
          className="h-[54px] flex-[1.25] torn-paper paper-grain px-3 pt-1.5 shadow-sm border border-black/10"
          style={{ backgroundColor: '#e5c76b', transform: 'rotate(-.7deg)' }}
        >
          <span className="font-hand text-[15px] font-bold text-[#382f0a]">
            school &amp; certificates
          </span>
        </div>
      </div>

      {/* Back cover of pink folder */}
      <div
        className="absolute inset-[4px] rounded-[5px] paper-grain"
        style={{
          background: '#e59ab0',
          boxShadow: '2px 4px 6px #1d111875',
        }}
      />

      {/* Front cover (slides down/rotates away when open) */}
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          playPaperClick();
          onToggleOpen();
        }}
        animate={
          isOpen
            ? { y: 120, opacity: 0.92, scale: 0.98, rotateX: -28 }
            : { y: 0, opacity: 1, scale: 1, rotateX: 0 }
        }
        whileHover={isOpen ? undefined : { y: -1 }}
        transition={{ type: 'spring', stiffness: 210, damping: 24 }}
        className="absolute inset-0 z-20 cursor-inherit text-left origin-bottom"
        aria-label="Open portfolio folder"
      >
        <img className="folder-cover-photo" src={import.meta.env.BASE_URL + 'cardstock-cover-photo.png'}
          alt="" draggable={false} />
        <span className="cover-sticky-ink font-hand">note to self: ship cool things &amp; enjoy the build!</span>
        <span className="cover-heart-ink font-hand">YOU<br />GOT<br />THIS!</span>
      </motion.button>

      {/* OPEN FOLDER OVERLAY: Personal File Card + Torn Notes Spread */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: -12, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            className="absolute inset-0 z-30 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {!showSpread ? (
              /* PERSONAL FILE CARD */
              <div
                className="relative w-[548px] bg-[#f8f4ee] rounded-[4px] px-7 py-6 shadow-[0_26px_60px_rgba(0,0,0,0.62)] border border-[#d6cec2]"
                style={{
                  transform: 'rotate(-1.5deg)',
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(160,145,130,0.16) 28px)',
                }}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-neutral-500">
                      personal file
                    </div>
                    <h2 className="font-hand text-[44px] leading-none text-[#1e1a18] mt-1 mb-3">
                      hi, I'm {profile.firstName}
                    </h2>
                    <p className="font-hand text-[19px] leading-[1.32] text-[#2a2422]">
                      {profile.bio}
                    </p>
                  </div>

                  {/* Polaroid / ID photo placeholder */}
                  <div
                    className="w-[126px] shrink-0 bg-white p-2 pb-4 shadow-md border border-neutral-200 flex flex-col items-center"
                    style={{ transform: 'rotate(3deg)' }}
                  >
                    <div className="w-full h-[126px] bg-gradient-to-br from-[#fce7f3] via-[#f5d0fe] to-[#dbeafe] flex items-center justify-center overflow-hidden rounded-[2px]">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle cx="50" cy="39" r="20" fill="#2a2125" />
                        <circle cx="50" cy="40" r="16" fill="#f6d5c9" />
                        <path
                          d="M32 42 Q32 18 50 18 Q68 18 68 42 L68 58 L62 58 L62 38 Q50 28 38 38 L38 58 L32 58 Z"
                          fill="#1c1618"
                        />
                        <circle cx="44" cy="41" r="2" fill="#1c1618" />
                        <circle cx="56" cy="41" r="2" fill="#1c1618" />
                        <path d="M45 48 Q50 52 55 48" fill="none" stroke="#1c1618" strokeWidth="2" strokeLinecap="round" />
                        <path d="M22 98 Q26 64 50 64 Q74 64 78 98 Z" fill="#f49ab0" />
                      </svg>
                    </div>
                    <div className="font-mono-tech text-[9px] text-neutral-600 mt-2">
                      {profile.handle}
                    </div>
                  </div>
                </div>

                {/* Action buttons on bottom of personal card */}
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      playPaperClick();
                      onOpenSpread();
                    }}
                    className="font-hand text-[22px] font-bold text-[#1f1a18] hover:text-[#be185d] underline decoration-[#f472b6] decoration-2 underline-offset-4 cursor-pointer flex items-center gap-1"
                  >
                    résumé &amp; background <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playPaperClick();
                      onPickUpPhone();
                    }}
                    className="font-hand text-[22px] font-bold text-[#1f1a18] hover:text-[#be185d] underline decoration-[#f472b6] decoration-2 underline-offset-4 cursor-pointer flex items-center gap-1"
                  >
                    contact me <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Close X */}
                <button
                  type="button"
                  onClick={onToggleOpen}
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#241d20] text-white flex items-center justify-center shadow-lg hover:bg-black cursor-pointer"
                  aria-label="Close folder"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              /* SPREAD OF 4 TORN NOTES (matches video!) */
              <div className="relative w-[780px] max-w-[92vw] flex items-center justify-center gap-4 flex-wrap md:flex-nowrap">
                {/* EXPERIENCE (Blue) */}
                <motion.button
                  type="button"
                  onClick={() => {
                    playPaperClick();
                    onSelectNote(activeNote === 'experience' ? null : 'experience');
                  }}
                  animate={{
                    scale: activeNote === 'experience' ? 1.24 : 1,
                    zIndex: activeNote === 'experience' ? 50 : 10,
                    rotate: activeNote === 'experience' ? 0 : -2.5,
                  }}
                  whileHover={{ y: -6 }}
                  className="torn-paper w-[210px] min-h-[275px] bg-[#8eb4e3] text-left p-4 shadow-xl cursor-pointer focus:outline-none relative"
                >
                  <div className="font-hand text-[28px] leading-none text-[#162335] mb-3 border-b border-[#162335]/20 pb-1">
                    {experience.title}
                  </div>
                  {experience.entries.map((entry) => (
                    <div key={entry.org} className="mb-3">
                      <div className="font-hand text-[19px] font-bold leading-tight text-[#111c2d]">
                        {entry.org}
                      </div>
                      <div className="text-[10px] font-semibold text-[#1e3a5f]">
                        {entry.role}
                      </div>
                      <div className="font-mono-tech text-[8.5px] text-[#284b7a] mb-1">
                        {entry.date}
                      </div>
                      <p className="font-hand text-[13.5px] leading-[1.18] text-[#172536]">
                        {entry.description}
                      </p>
                    </div>
                  ))}
                  <div className="pt-1 border-t border-[#162335]/15">
                    <div className="font-hand text-[17px] font-bold text-[#111c2d]">
                      {experience.hackathonsTitle}
                    </div>
                    <div className="text-[9.5px] text-[#1e3a5f] mb-1">
                      {experience.hackathonsSubtitle}
                    </div>
                    <ul className="space-y-0.5 font-hand text-[12px] leading-[1.15] text-[#172536]">
                      {experience.hackathons.map((h) => (
                        <li key={h}>– {h}</li>
                      ))}
                    </ul>
                  </div>
                </motion.button>

                {/* ORGANIZATIONS (Tan) */}
                <motion.button
                  type="button"
                  onClick={() => {
                    playPaperClick();
                    onSelectNote(activeNote === 'organizations' ? null : 'organizations');
                  }}
                  animate={{
                    scale: activeNote === 'organizations' ? 1.24 : 1,
                    zIndex: activeNote === 'organizations' ? 50 : 12,
                    rotate: activeNote === 'organizations' ? 0 : 1.5,
                  }}
                  whileHover={{ y: -6 }}
                  className="torn-paper w-[210px] min-h-[275px] bg-[#d8a77b] text-left p-4 shadow-xl cursor-pointer focus:outline-none relative"
                >
                  <div className="font-hand text-[28px] leading-none text-[#36200d] mb-3 border-b border-[#36200d]/20 pb-1">
                    {organizations.title}
                  </div>
                  <div className="space-y-3.5">
                    {organizations.entries.map((org) => (
                      <div key={org.name}>
                        <div className="font-hand text-[18px] font-bold leading-tight text-[#2b180a]">
                          {org.name}
                        </div>
                        <div className="text-[10px] font-semibold text-[#543214]">
                          {org.role}
                        </div>
                        <div className="font-mono-tech text-[8.5px] text-[#6a411c] mb-1">
                          {org.date}
                        </div>
                        <p className="font-hand text-[13.5px] leading-[1.18] text-[#35200e]">
                          {org.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.button>

                {/* SCHOOL & CERTIFICATES (Yellow) */}
                <motion.button
                  type="button"
                  onClick={() => {
                    playPaperClick();
                    onSelectNote(activeNote === 'education' ? null : 'education');
                  }}
                  animate={{
                    scale: activeNote === 'education' ? 1.24 : 1,
                    zIndex: activeNote === 'education' ? 50 : 11,
                    rotate: activeNote === 'education' ? 0 : -1.2,
                  }}
                  whileHover={{ y: -6 }}
                  className="torn-paper w-[210px] min-h-[275px] bg-[#eed76b] text-left p-4 shadow-xl cursor-pointer focus:outline-none relative"
                >
                  <div className="font-hand text-[24px] leading-none text-[#342a06] mb-3 border-b border-[#342a06]/20 pb-1">
                    {education.title}
                  </div>
                  <div className="mb-3">
                    <div className="font-hand text-[18px] font-bold leading-tight text-[#2b2204]">
                      {education.degree.school}
                    </div>
                    <div className="text-[10px] font-semibold text-[#5c4b0e]">
                      {education.degree.track}
                    </div>
                    <div className="font-mono-tech text-[8.5px] text-[#6e5a13] mb-1">
                      {education.degree.date}
                    </div>
                    <ul className="space-y-0.5 font-hand text-[12.5px] leading-[1.15] text-[#332a07]">
                      {education.degree.bullets.map((b) => (
                        <li key={b}>– {b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1 border-t border-[#342a06]/15">
                    <div className="font-hand text-[18px] font-bold leading-tight text-[#2b2204]">
                      {education.certificates.issuer}
                    </div>
                    <div className="text-[9.5px] font-semibold text-[#5c4b0e]">
                      {education.certificates.summary}
                    </div>
                    <div className="font-mono-tech text-[8.5px] text-[#6e5a13] mb-1">
                      {education.certificates.date}
                    </div>
                    <ul className="space-y-0.5 font-hand text-[12px] leading-[1.15] text-[#332a07]">
                      {education.certificates.bullets.map((b) => (
                        <li key={b}>– {b}</li>
                      ))}
                    </ul>
                  </div>
                </motion.button>

                {/* SAY HELLO (Pink sticky) */}
                <motion.div
                  animate={{
                    rotate: 3,
                    scale: activeNote === 'hello' ? 1.15 : 1,
                  }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="torn-paper w-[178px] min-h-[168px] bg-[#f69fbe] text-left p-4 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="font-hand text-[28px] leading-none text-[#3d1323] mb-2">
                      {sayHello.title}
                    </div>
                    <p className="font-hand text-[14.5px] leading-[1.2] text-[#451728]">
                      {sayHello.body}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playPaperClick();
                      onPickUpPhone();
                    }}
                    className="mt-3 font-hand text-[17px] font-bold text-[#2f0d1a] underline decoration-[#831843] underline-offset-4 cursor-pointer text-left hover:text-black"
                  >
                    {sayHello.cta}
                  </button>
                </motion.div>

                {/* Close spread button */}
                <button
                  type="button"
                  onClick={() => {
                    onSelectNote(null);
                    onToggleOpen();
                  }}
                  className="absolute -top-11 right-2 bg-[#1e191b]/90 text-[#fce7f3] text-[11px] font-mono-tech px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-black cursor-pointer shadow-lg border border-white/15"
                >
                  <X className="w-3.5 h-3.5" /> close folder
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
