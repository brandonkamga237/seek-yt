import { motion } from 'motion/react'

const ITEMS = [
  { label: 'Rust', bg: 'var(--color-orange)', cls: 'left-[46%] -top-6', rotate: -6, delay: 0.1 },
  { label: 'IA', bg: 'var(--color-pink)', cls: '-right-3 top-[34%]', rotate: 7, delay: 0.25 },
  { label: 'Docker', bg: 'var(--color-blue)', cls: 'left-[58%] -bottom-6', rotate: -4, delay: 0.4 },
]

/** Topic stickers that pop in around the chat, then bob gently. Desktop only. */
export function Stickers({ show }: { show: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 max-xl:hidden" aria-hidden>
      {ITEMS.map((s, i) => (
        <motion.span
          key={s.label}
          className={`absolute whitespace-nowrap rounded-full border-[2.5px] border-ink px-4 py-1.5 text-[15px] font-extrabold shadow-[var(--sh-sm)] ${s.cls}`}
          style={{ background: s.bg, rotate: s.rotate }}
          initial={{ scale: 0, opacity: 0 }}
          animate={show ? { scale: 1, opacity: 1, y: [0, i % 2 ? 8 : -8, 0] } : { scale: 0, opacity: 0 }}
          transition={{
            scale: { type: 'spring', stiffness: 380, damping: 12, delay: s.delay },
            opacity: { duration: 0.15, delay: s.delay },
            y: { duration: 3.2 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: s.delay + 0.5 },
          }}
        >
          {s.label}
        </motion.span>
      ))}
    </div>
  )
}
