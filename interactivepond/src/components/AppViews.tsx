import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Flag,
  Folder,
  Globe,
  Image as ImageIcon,
  Linkedin,
  Mail,
  Presentation,
  Search,
  Terminal as TerminalIcon,
} from 'lucide-react';
import {
  DESKTOP_ITEMS,
  FolderId,
  PHOTO_GALLERY,
  portfolioContent,
  TECH_STACK_CATEGORIES,
} from '../data/portfolioData';
import type { AppWindowId } from './MacWindow';

/* -------------------------------------------------------------------------- */
/* 1. Finder (Linked to everything)                                           */
/* -------------------------------------------------------------------------- */
export const FinderView: React.FC<{ onOpenApp: (id: AppWindowId) => void }> = ({
  onOpenApp,
}) => {
  const [query, setQuery] = useState('');
  const filtered = DESKTOP_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#0d3b4c]">Muskan’s Desktop — All Files</h2>
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
          <Search className="h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter files..."
            className="w-36 text-xs text-slate-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenApp(item.id)}
            className="flex flex-col items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-[#007aff]/50 hover:bg-sky-50/50"
          >
            <div className="flex items-center gap-2">
              {item.kind === 'folder' && <Folder className="h-5 w-5 text-sky-500" />}
              {item.kind === 'pdf' && <FileText className="h-5 w-5 text-rose-500" />}
              {item.kind === 'pptx' && <Presentation className="h-5 w-5 text-orange-500" />}
              <span className="text-xs font-bold text-slate-800">{item.label}</span>
            </div>
            <span className="text-[11px] text-slate-500">{item.subtitle}</span>
          </button>
        ))}
      </div>

      <div className="border-t border-slate-200 pt-3">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Applications
        </p>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['terminal', 'Terminal (Tech Stack)'],
              ['photos', 'Photos'],
              ['chrome', 'Chrome'],
              ['contacts', 'Contacts'],
              ['notes', 'Notes'],
            ] as [AppWindowId, string][]
          ).map(([appId, label]) => (
            <button
              key={appId}
              type="button"
              onClick={() => onOpenApp(appId)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. about_me.pptx (Interactive Slide Deck)                                  */
/* -------------------------------------------------------------------------- */
export const PptxView: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = portfolioContent.about.slides;
  const current = slides[slideIdx];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Presentation className="h-5 w-5 text-orange-500" />
          <span className="text-sm font-bold text-slate-800">about_me.pptx</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            className="rounded border border-slate-200 p-1 hover:bg-slate-100 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span>
            Slide {slideIdx + 1} / {slides.length}
          </span>
          <button
            type="button"
            disabled={slideIdx === slides.length - 1}
            onClick={() => setSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
            className="rounded border border-slate-200 p-1 hover:bg-slate-100 disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
        {/* Slide Thumbnails */}
        <div className="flex gap-2 overflow-x-auto sm:flex-col">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setSlideIdx(idx)}
              className={`shrink-0 rounded-lg border p-2 text-left transition ${
                idx === slideIdx
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <p className="text-[10px] font-bold text-slate-700">{s.title}</p>
              <p className="mt-0.5 truncate text-[9px] text-slate-500">{s.subtitle}</p>
            </button>
          ))}
        </div>

        {/* Active Slide Canvas */}
        <div className="flex min-h-[240px] flex-col justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-[#fdfaf3] via-[#f4f9fb] to-[#ede9fe] p-6 shadow-inner">
          <div>
            <p className="font-pixel text-[10px] uppercase tracking-wider text-orange-600">
              {current.subtitle}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0d3b4c]">
              {current.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {current.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-right text-[10px] text-slate-400">
            Muskan · Portfolio Deck
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. resume.pdf (Clean Preview Viewer)                                       */
/* -------------------------------------------------------------------------- */
export const ResumePdfView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-rose-500" />
          <span className="text-xs font-semibold text-slate-600">
            resume.pdf — Preview
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Print / Save PDF
        </button>
      </div>

      {/* Paper Sheet */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 text-slate-800 shadow-sm">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xl font-bold text-[#0d3b4c]">Muskan</h2>
          <p className="text-xs text-slate-600">
            {portfolioContent.contact.title} · {portfolioContent.contact.location} ·{' '}
            {portfolioContent.contact.email}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Education
          </h3>
          {portfolioContent.education.map((e, i) => (
            <div key={i} className="mt-1.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span>{e.school}</span>
                <span>{e.period}</span>
              </div>
              <p className="text-slate-600">{e.degree}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Experience
          </h3>
          <div className="mt-1.5 space-y-2">
            {portfolioContent.experience.map((exp, i) => (
              <div key={i} className="text-xs">
                <div className="flex justify-between font-semibold">
                  <span>
                    {exp.role} — {exp.org}
                  </span>
                  <span>{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc pl-4 text-slate-600">
                  {exp.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Selected Projects
          </h3>
          <div className="mt-1.5 space-y-1.5 text-xs">
            {portfolioContent.projects.map((p) => (
              <div key={p.title}>
                <span className="font-semibold">{p.title}</span>{' '}
                <span className="text-slate-500">({p.tags.join(', ')})</span> —{' '}
                <span className="text-slate-600">{p.description}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Terminal — Tech Stack (Matching Image 2!)                               */
/* -------------------------------------------------------------------------- */
export const TechStackTerminalView: React.FC<{
  onOpenApp: (id: AppWindowId) => void;
}> = ({ onOpenApp }) => {
  const [cmdInput, setCmdInput] = useState('');
  const [logs, setLogs] = useState<string[]>([]);

  const handleCmd = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = cmdInput.trim();
    if (!raw) return;
    const lower = raw.toLowerCase();
    const next = [...logs, `@muskan % ${raw}`];

    if (lower === 'help') {
      next.push('Commands: show tech stack, ls, open <item>, quack, clear');
    } else if (lower === 'ls') {
      next.push(DESKTOP_ITEMS.map((d) => d.label).join('   '));
    } else if (lower === 'quack') {
      next.push('🦆 quack! all stacks running smoothly.');
    } else if (lower === 'clear') {
      setLogs([]);
      setCmdInput('');
      return;
    } else if (lower.startsWith('open ')) {
      const target = lower.replace('open ', '').trim();
      const found = DESKTOP_ITEMS.find(
        (d) => d.id === target || d.label.toLowerCase() === target
      );
      if (found) {
        next.push(`Opening ${found.label}...`);
        onOpenApp(found.id as FolderId);
      } else {
        next.push(`Not found: ${target}`);
      }
    } else if (lower === 'show tech stack') {
      next.push('✓ Tech stack table is already displayed above (100%).');
    } else {
      next.push(`zsh: command not found: ${raw}`);
    }

    setLogs(next);
    setCmdInput('');
  };

  return (
    <div className="space-y-4 bg-white font-mono text-xs text-neutral-800">
      <p className="font-semibold text-neutral-900">@muskan % show tech stack</p>

      <div className="grid grid-cols-[120px_1fr] gap-4 px-2 text-neutral-600">
        <span>Category</span>
        <span>Technologies</span>
      </div>

      <div className="border-t border-dashed border-neutral-300" />

      <div className="space-y-3.5 py-1">
        {TECH_STACK_CATEGORIES.map((row) => (
          <div
            key={row.category}
            className="grid grid-cols-1 items-start gap-2 sm:grid-cols-[120px_1fr]"
          >
            <span className="pt-1 font-sans text-xs font-semibold text-emerald-600">
              {row.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {row.items.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-md bg-neutral-200/85 px-2.5 py-1 font-sans text-xs font-medium text-neutral-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-neutral-300" />

      <div className="space-y-1 text-xs">
        <p className="flex items-center gap-2 font-medium text-emerald-600">
          <Check className="h-3.5 w-3.5" />
          {TECH_STACK_CATEGORIES.length} of {TECH_STACK_CATEGORIES.length} stacks loaded
          successfully (100%)
        </p>
        <p className="flex items-center gap-2 text-neutral-700">
          <Flag className="h-3.5 w-3.5" />
          Render time: 6ms
        </p>
      </div>

      {logs.length > 0 && (
        <div className="space-y-1 border-t border-dashed border-neutral-200 pt-2 text-neutral-600">
          {logs.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      )}

      <form onSubmit={handleCmd} className="flex items-center gap-2 pt-1">
        <span className="font-semibold text-neutral-900">@muskan %</span>
        <input
          type="text"
          value={cmdInput}
          onChange={(e) => setCmdInput(e.target.value)}
          placeholder="type 'help', 'ls', or 'quack'..."
          className="flex-1 bg-transparent text-neutral-800 placeholder-neutral-400 focus:outline-none"
        />
        <TerminalIcon className="h-3.5 w-3.5 text-neutral-400" />
      </form>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Contacts App (Matching Image 3!)                                        */
/* -------------------------------------------------------------------------- */
export const ContactsAppView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);
  const { name, title, email, linkedin, github, location, university, note } =
    portfolioContent.contact;

  const entries = [
    { id: 'muskan', label: name, sub: 'Primary Card' },
    { id: 'email', label: 'Email', sub: email },
    { id: 'linkedin', label: 'LinkedIn', sub: 'Profile' },
    { id: 'github', label: 'GitHub', sub: '@MuskanDhamuria' },
  ].filter(
    (e) =>
      e.label.toLowerCase().includes(search.toLowerCase()) ||
      e.sub.toLowerCase().includes(search.toLowerCase())
  );

  const [selected, setSelected] = useState('muskan');

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid min-h-[340px] grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-[210px_1fr]">
      {/* Left Contacts Sidebar */}
      <div className="border-b border-slate-200 bg-slate-50/70 p-2.5 sm:border-b-0 sm:border-r">
        <div className="mb-3 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
          <Search className="h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-xs text-slate-700 focus:outline-none"
          />
        </div>

        <p className="mb-1 px-2 text-[10px] font-bold text-slate-400">M</p>
        <div className="space-y-0.5">
          {entries.map((entry) => {
            const active = selected === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelected(entry.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                  active ? 'bg-[#007aff] text-white' : 'text-slate-700 hover:bg-slate-200/60'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    active ? 'bg-white/25 text-white' : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  {entry.label[0]}
                </span>
                <span className="truncate">{entry.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Contact Card (Image 3 style) */}
      <div className="flex flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-indigo-400 to-pink-400 text-xl font-bold text-white shadow">
                M
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">{name}</h2>
                <p className="text-xs text-slate-500">{title}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1 rounded-full bg-[#007aff] px-3 py-1 text-xs font-semibold text-white transition hover:bg-blue-600"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Copied' : 'Copy Email'}
            </button>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-100 pt-4 text-xs">
            <div className="grid grid-cols-[90px_1fr] items-center gap-3">
              <span className="text-right font-medium text-[#007aff]">email</span>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 font-medium text-slate-800 hover:underline"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {email}
              </a>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-center gap-3">
              <span className="text-right font-medium text-[#007aff]">linkedin</span>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-800 hover:underline"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-600" />
                linkedin.com/in/muskan <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-center gap-3">
              <span className="text-right font-medium text-[#007aff]">github</span>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-800 hover:underline"
              >
                <Globe className="h-3.5 w-3.5 text-slate-500" />
                github.com/MuskanDhamuria <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-center gap-3">
              <span className="text-right font-medium text-slate-400">university</span>
              <span className="text-slate-700">{university}</span>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-center gap-3">
              <span className="text-right font-medium text-slate-400">location</span>
              <span className="text-slate-700">{location}</span>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-start gap-3">
              <span className="text-right font-medium text-slate-400">note</span>
              <span className="text-slate-600">{note}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Photos App (Working Dock App)                                           */
/* -------------------------------------------------------------------------- */
export const PhotosAppView: React.FC = () => {
  const [album, setAlbum] = useState<'All' | 'Pond' | 'Moments'>('All');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);

  const items = PHOTO_GALLERY.filter((p) => album === 'All' || p.album === album);
  const activePhoto = PHOTO_GALLERY.find((p) => p.id === activePhotoId);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5 text-pink-500" />
          <h2 className="text-base font-bold text-slate-800">Photos</h2>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
          {(['All', 'Pond', 'Moments'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setAlbum(tab)}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                album === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activePhoto ? (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setActivePhotoId(null)}
            className="text-xs font-semibold text-[#007aff] hover:underline"
          >
            ← Back to Library
          </button>
          <div
            className={`flex h-56 flex-col justify-between rounded-2xl bg-gradient-to-br ${activePhoto.gradient} p-6 text-white shadow`}
          >
            <span className="w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] backdrop-blur-xs">
              {activePhoto.badge} · {activePhoto.date}
            </span>
            <div>
              <h3 className="font-serif text-2xl font-semibold">{activePhoto.title}</h3>
              <p className="mt-1 text-xs text-white/85">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {items.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhotoId(photo.id)}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition hover:shadow-md"
            >
              <div
                className={`flex h-28 items-end bg-gradient-to-br ${photo.gradient} p-3 text-white`}
              >
                <span className="rounded bg-black/25 px-1.5 py-0.5 text-[10px]">
                  {photo.badge}
                </span>
              </div>
              <div className="p-2.5">
                <p className="text-xs font-bold text-slate-800">{photo.title}</p>
                <p className="text-[11px] text-slate-500">{photo.date}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. Chrome App (Working Dock App)                                           */
/* -------------------------------------------------------------------------- */
export const ChromeAppView: React.FC<{ onOpenApp: (id: AppWindowId) => void }> = ({
  onOpenApp,
}) => {
  const bookmarks = [
    {
      name: 'GitHub',
      url: portfolioContent.contact.github,
      desc: 'Source code, Interactive Pond & security tools',
    },
    {
      name: 'LinkedIn',
      url: portfolioContent.contact.linkedin,
      desc: 'Connect professionally & view experience',
    },
    {
      name: 'Interactive Pond Repo',
      url: 'https://github.com/MuskanDhamuria/interactivepond',
      desc: 'WebGL water shaders & MuskanOS repository',
    },
  ];
  const [url, setUrl] = useState(bookmarks[0].url);

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Chrome Address Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2">
        <Globe className="h-4 w-4 text-sky-600" />
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 focus:outline-none"
        />
        <a
          href={url.startsWith('http') ? url : `https://${url}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-[#007aff] px-3 py-1 text-xs font-semibold text-white hover:bg-blue-600"
        >
          Open <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Bookmarks Bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px]">
        {bookmarks.map((b) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setUrl(b.url)}
            className="rounded px-2 py-0.5 font-medium text-slate-600 hover:bg-slate-200/70"
          >
            ★ {b.name}
          </button>
        ))}
      </div>

      {/* New Tab / Quick Links */}
      <div className="space-y-4 p-5">
        <div className="text-center">
          <h3 className="font-serif text-2xl font-semibold text-[#0d3b4c]">
            Muskan’s Web Portal
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Select a bookmark above or jump to any link in a new browser tab.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          {bookmarks.map((b) => (
            <a
              key={b.name}
              href={b.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-[#007aff] hover:bg-sky-50/40"
            >
              <p className="flex items-center justify-between text-xs font-bold text-slate-800">
                {b.name}
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </p>
              <p className="mt-1 text-[11px] text-slate-500">{b.desc}</p>
            </a>
          ))}
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="text-xs font-semibold text-[#007aff] hover:underline"
          >
            Or browse local Projects folder →
          </button>
        </div>
      </div>
    </div>
  );
};
