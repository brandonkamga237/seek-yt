export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="#ffe14d" stroke="#151515" strokeWidth="2.5" />
      <circle className="logo-lens" cx="14" cy="14" r="6.5" fill="#fffdf7" stroke="#151515" strokeWidth="2.5" />
      <path d="M12.5 11.5v5l4-2.5z" fill="#151515" />
      <path d="M19 19l5.5 5.5" stroke="#151515" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="/" className={`group inline-flex items-center gap-2 text-[26px] font-extrabold tracking-[-0.05em] ${dark ? 'text-paper' : ''}`}>
      <LogoMark className="size-8 transition-transform duration-300 group-hover:-rotate-10 group-hover:scale-110" />
      seek-yt
    </a>
  )
}
