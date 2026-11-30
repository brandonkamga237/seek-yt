import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { Logo } from './Logo'

export function Layout({ children, show = true }: { children: ReactNode; show?: boolean }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 btn">Aller au contenu</a>
      <motion.header
        className="sticky top-0 z-40 border-b-[2.5px] border-ink bg-bg"
        initial={{ y: -80 }}
        animate={{ y: show ? 0 : -80 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Logo />
          <motion.button type="button" className="btn" whileHover={{ rotate: -2 }} whileTap={{ scale: 0.95 }}>Se connecter</motion.button>
        </div>
      </motion.header>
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
