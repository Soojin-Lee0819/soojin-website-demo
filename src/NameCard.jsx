import { useState } from 'react'
import avatar from './assets/soojin-face.png'

// --- Inline brand / contact icons (so nothing ever renders broken) ---

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M16.5 3c.3 2.1 1.6 3.8 3.8 4.2v2.5c-1.4.1-2.7-.3-3.9-1v5.9c0 3.3-2.4 5.9-5.6 5.9-3 0-5.3-2.3-5.3-5.2 0-3.1 2.6-5.4 6.1-5v2.6c-.4-.1-.9-.2-1.3-.2-1.5 0-2.5 1.1-2.4 2.6.1 1.4 1.2 2.3 2.5 2.3 1.5 0 2.5-1.1 2.5-2.8V3h3.1Z" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.96-1.8-2.96-1.8 0-2.08 1.4-2.08 2.86V21H10V9Z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

// --- Social links (edit / remove any you don't use) ---
const socials = [
  { label: 'Email', href: 'mailto:soojinmedia@gmail.com', Icon: MailIcon },
  { label: 'Instagram', href: 'https://instagram.com/soojintech', Icon: InstagramIcon },
  { label: 'TikTok', href: 'https://tiktok.com/@soojintech', Icon: TikTokIcon },
  { label: 'YouTube', href: 'https://youtube.com/@soojintech', Icon: YouTubeIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/YOURHANDLE', Icon: LinkedInIcon },
]

export default function NameCard() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? 'dark' : ''}>
      <main className="relative min-h-screen w-full overflow-hidden bg-[#faf7f2] px-6 py-16 text-slate-800 transition-colors duration-500 dark:bg-[#0c0a12] dark:text-slate-100">
        {/* Theme toggle — pinned top-right */}
        <button
          type="button"
          onClick={() => setDark((v) => !v)}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/70 bg-white/60 text-slate-700 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-purple-400 dark:hover:text-purple-300"
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>

        {/* Card */}
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-4xl flex-col items-center justify-center gap-10 text-center md:flex-row md:gap-16 md:text-left">
          {/* Avatar with purple glow */}
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/50 blur-3xl md:h-72 md:w-72 dark:bg-purple-600/40"
            />
            <img
              src={avatar}
              alt="Soojin"
              className="relative z-10 h-40 w-40 rounded-full object-cover ring-4 ring-white/80 shadow-xl sm:h-48 sm:w-48 md:h-60 md:w-60 dark:ring-white/10"
            />
          </div>

          {/* Text + social */}
          <div className="flex max-w-md flex-col items-center gap-5 md:items-start">
            <h1 className="font-sans text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              hi, i'm Soojin
            </h1>

            <p className="max-w-sm font-mono text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
              NYC-based software engineer and host of SoojinTech (80K+ followers),
              passionate about making AI approachable and applicable.
            </p>

            {/* Social buttons */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition duration-300 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-600 hover:shadow-md dark:border-white/15 dark:text-slate-300 dark:hover:border-purple-400 dark:hover:bg-purple-500/10 dark:hover:text-purple-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
