import type { ReactNode } from 'react'
import { Logo } from './Logo'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 btn">Aller au contenu</a>
      <header className="sticky top-0 z-40 border-b-[2.5px] border-ink bg-bg">
        <div className="wrap flex h-[72px] items-center justify-between">
          <Logo />
          <span className="tag !bg-yellow !text-[13px]"><span className="size-2 rounded-full bg-ink" /> Prototype · sans compte</span>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="bg-ink px-6 py-6 text-sm text-[#d8d4e4]">
        <div className="mx-auto flex max-w-[var(--col)] flex-wrap items-center justify-between gap-3">
          <Logo dark />
          <p className="mono">Découverte de créateurs YouTube tech · {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  )
}
