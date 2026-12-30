import React, { useRef, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Briefcase,
  ExternalLink,
  FolderOpen,
  GraduationCap,
} from 'lucide-react';
import { DESKTOP_ITEMS, FolderId, portfolioContent } from '../data/portfolioData';
import {
  ChromeAppView,
  ContactsAppView,
  FinderView,
  PhotosAppView,
  PptxView,
  ResumePdfView,
  TechStackTerminalView,
} from './AppViews';

export type AppWindowId =
  | FolderId
  | 'finder'
  | 'terminal'
  | 'contacts'
  | 'photos'
  | 'chrome'
  | 'notes';

interface MacWindowProps {
  id: AppWindowId;
  zIndex: number;
  initialOffset?: { x: number; y: number };
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onOpenApp: (id: AppWindowId) => void;
}

const WINDOW_TITLES: Record<AppWindowId, string> = {
  finder: 'Finder — Muskan’s Portfolio',
  projects: 'Projects',
  experience: 'Experience',
  certificates: 'Certificates',
  awards: 'Awards',
  education: 'Education',
  about_pptx: 'about_me.pptx',
  resume_pdf: 'resume.pdf',
  terminal: 'Tech Stack',
  contacts: 'Contacts',
  photos: 'Photos',
  chrome: 'Google Chrome',
  notes: 'Notes',
};

export const MacWindow: React.FC<MacWindowProps> = ({
  id,
  zIndex,
  initialOffset = { x: 0, y: 0 },
  onFocus,
  onClose,
  onMinimize,
  onOpenApp,
}) => {
  const [pos, setPos] = useState(initialOffset);
  const [maximized, setMaximized] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    if (maximized) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    setPos({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const isCleanMacApp =
    id === 'terminal' || id === 'contacts' || id === 'chrome' || id === 'photos';
  const showFinderSidebar =
    id === 'finder' ||
    id === 'projects' ||
    id === 'experience' ||
    id === 'certificates' ||
    id === 'awards' ||
    id === 'education';

  return (
    <div
      onMouseDown={onFocus}
      style={{
        zIndex,
        transform: maximized
          ? 'translate(0px, 0px)'
          : `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
      }}
      className={`animate-window-in fixed flex flex-col overflow-hidden border border-black/15 bg-white/95 shadow-[0_24px_60px_rgba(10,30,45,0.28)] backdrop-blur-xl transition-shadow ${
        maximized
          ? 'inset-x-3 top-9 bottom-20 rounded-xl'
          : 'left-1/2 top-1/2 max-h-[78dvh] w-[94vw] max-w-3xl rounded-xl'
      }`}
    >
      {/* macOS Title Bar */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`flex cursor-grab items-center justify-between border-b border-slate-200/80 px-4 py-2.5 active:cursor-grabbing ${
          isCleanMacApp
            ? 'bg-white'
            : 'bg-gradient-to-r from-[#eef6fc] via-[#f5f3ff] to-[#fdf2f8]'
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close window"
            className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10 transition hover:brightness-90"
          />
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize window"
            className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/10 transition hover:brightness-90"
          />
          <button
            type="button"
            onClick={() => setMaximized((m) => !m)}
            aria-label={maximized ? 'Restore window' : 'Maximize window'}
            className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/10 transition hover:brightness-90"
          />
        </div>

        <span className="text-xs font-semibold text-slate-600">
          {WINDOW_TITLES[id]}
        </span>

        <div className="w-12" />
      </div>

      {/* Window Body */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {showFinderSidebar && (
          <aside className="hidden w-44 shrink-0 border-r border-slate-200/80 bg-slate-50/85 p-3 sm:block">
            <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Favorites
            </p>
            <nav className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => onOpenApp('finder')}
                className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                  id === 'finder'
                    ? 'bg-[#007aff] text-white'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                All Files
              </button>
              {DESKTOP_ITEMS.map((item) => {
                const active = item.id === id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenApp(item.id)}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                      active
                        ? 'bg-[#007aff] text-white'
                        : 'text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        )}

        <div className="flex-1 overflow-y-auto p-5 text-[#0d3b4c] sm:p-6">
          <WindowBody id={id} onOpenApp={onOpenApp} />
        </div>
      </div>
    </div>
  );
};

const ProjectPreviewBanner: React.FC<{
  theme: 'pond' | 'sentinel' | 'packet';
  highlight: string;
}> = ({ theme, highlight }) => {
  if (theme === 'pond') {
    return (
      <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#0d3b4c]/15 bg-gradient-to-br from-[#0d3b4c] via-[#1b5f7a] to-[#4f9cb8] p-4 text-[#fdfaf3]">
        <div className="absolute right-6 top-4 h-10 w-10 rounded-full border border-white/30" />
        <div className="absolute bottom-3 right-10 h-4 w-7 rounded-full bg-emerald-300/75" />
        <div className="absolute bottom-6 right-20 h-2 w-4 rounded-full bg-[#f9a8d4]" />
        <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 font-pixel text-[10px]">
          {highlight}
        </span>
        <p className="mt-3 font-serif text-xl font-medium">Enchanted Pond &amp; MuskanOS</p>
      </div>
    );
  }
  if (theme === 'sentinel') {
    return (
      <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#0d3b4c]/15 bg-gradient-to-br from-[#312e81] via-[#5b21b6] to-[#9d174d] p-4 text-[#fdfaf3]">
        <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 font-pixel text-[10px]">
          {highlight}
        </span>
        <p className="mt-3 font-serif text-xl font-medium">LLM Guardrail &amp; Telemetry</p>
      </div>
    );
  }
  return (
    <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#0d3b4c]/15 bg-gradient-to-br from-[#0f766e] via-[#0369a1] to-[#38bdf8] p-4 text-[#fdfaf3]">
      <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 font-pixel text-[10px]">
        {highlight}
      </span>
      <p className="mt-3 font-serif text-xl font-medium">Network Flow Inspector</p>
    </div>
  );
};

const WindowBody: React.FC<{ id: AppWindowId; onOpenApp: (id: AppWindowId) => void }> = ({
  id,
  onOpenApp,
}) => {
  switch (id) {
    case 'finder':
      return <FinderView onOpenApp={onOpenApp} />;
    case 'about_pptx':
      return <PptxView />;
    case 'resume_pdf':
      return <ResumePdfView />;
    case 'terminal':
      return <TechStackTerminalView onOpenApp={onOpenApp} />;
    case 'contacts':
      return <ContactsAppView />;
    case 'photos':
      return <PhotosAppView />;
    case 'chrome':
      return <ChromeAppView onOpenApp={onOpenApp} />;

    case 'projects':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-[#1d4ed8]" />
            <h2 className="text-lg font-bold">Projects</h2>
          </div>
          <div className="grid gap-4">
            {portfolioContent.projects.map((proj) => (
              <article
                key={proj.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <ProjectPreviewBanner theme={proj.previewTheme} highlight={proj.highlight} />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#0d3b4c]">{proj.title}</h3>
                  <span className="text-xs text-slate-400">{proj.year}</span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{proj.description}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#007aff] px-3 py-1 text-xs font-semibold text-white hover:bg-blue-600"
                  >
                    View <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      );

    case 'experience':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-[#5b21b6]" />
            <h2 className="text-lg font-bold">Experience</h2>
          </div>
          <div className="space-y-3">
            {portfolioContent.experience.map((exp, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{exp.role}</h3>
                  <span className="text-xs font-medium text-purple-700">{exp.period}</span>
                </div>
                <p className="text-xs text-slate-500">{exp.org}</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );

    case 'certificates':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-[#0369a1]" />
            <h2 className="text-lg font-bold">Certificates</h2>
          </div>
          <div className="space-y-2.5">
            {portfolioContent.certificates.map((cert, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{cert.name}</h3>
                  <p className="text-xs text-slate-500">
                    {cert.issuer} · {cert.credentialId}
                  </p>
                </div>
                <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-800">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'awards':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#b45309]" />
            <h2 className="text-lg font-bold">Awards</h2>
          </div>
          <div className="space-y-3">
            {portfolioContent.awards.map((award, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-amber-50/50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{award.title}</h3>
                  <span className="text-xs font-semibold text-amber-700">{award.year}</span>
                </div>
                <p className="text-xs text-slate-500">{award.org}</p>
                <p className="mt-1.5 text-xs text-slate-700">{award.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'education':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#be185d]" />
            <h2 className="text-lg font-bold">Education</h2>
          </div>
          <div className="space-y-3">
            {portfolioContent.education.map((edu, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-pink-50/50 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{edu.school}</h3>
                  <span className="text-xs font-semibold text-pink-700">{edu.period}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-700">{edu.degree}</p>
                <p className="mt-1.5 text-xs text-slate-600">{edu.focus}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'notes':
      return (
        <div className="space-y-3 rounded-xl border border-amber-200 bg-[#fef9c3]/70 p-4 text-[#0d3b4c]">
          <h2 className="font-script text-2xl font-medium">MuskanOS Guide ✨</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700">
            <li>Use <strong>WASD</strong> or <strong>Arrow Keys</strong> to walk the pixel duck around the pond &amp; picnic!</li>
            <li>Walk up to <strong>Ribbit, Mochi, Biscuit, or Shelly</strong> (or click them) to chat.</li>
            <li>Click any folder/file on the left (<strong>Projects</strong>, <strong>resume.pdf</strong>, <strong>about_me.pptx</strong>, etc.) to open it.</li>
            <li>Use the bottom Dock for <strong>Finder</strong>, <strong>Chrome</strong>, <strong>Photos</strong>, <strong>Terminal</strong> (Tech Stack), and <strong>Contacts</strong>.</li>
          </ul>
        </div>
      );
  }
};
