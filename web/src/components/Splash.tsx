import { useEffect, useEffectEvent, useRef } from 'react'
import { gsap } from 'gsap'
import { LogoMark } from './Logo'

const COLS = 7
const COL_COLORS = ['#ffe14d', '#ff9ecf', '#8ff0c4', '#8db7ff', '#ff9a5c']

// Topics floating around the intro. Positions are % of the viewport.
const STICKERS = [
  { label: 'Rust', bg: 'var(--color-orange)', x: 9, y: 16, r: -9 },
  { label: 'Docker', bg: 'var(--color-blue)', x: 74, y: 12, r: 7 },
  { label: 'IA', bg: 'var(--color-pink)', x: 84, y: 40, r: -6 },
  { label: 'Kubernetes', bg: 'var(--color-mint)', x: 5, y: 46, r: 6 },
  { label: 'Python', bg: 'var(--color-yellow)', x: 16, y: 76, r: -5 },
  { label: 'Linux', bg: 'var(--color-paper)', x: 70, y: 80, r: 8 },
  { label: 'React', bg: 'var(--color-blue)', x: 40, y: 8, r: -4 },
  { label: 'Go', bg: 'var(--color-mint)', x: 48, y: 88, r: 5 },
]

const WORD = 'seek-yt'

/**
 * Startup sequence (GSAP timeline): the logo drops and squashes, the wordmark
 * rises letter by letter, topic stickers pop around, a counter fills, then the
 * screen flashes in colour and lifts away column by column.
 * `onReveal` fires as the columns start lifting, `onDone` once the overlay can go.
 */
export function Splash({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const reveal = useEffectEvent(onReveal)
  const done = useEffectEvent(onDone)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal()
      done()
      return
    }

    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root)
      const progress = { v: 0 }

      gsap.set(q('[data-mark]'), { y: -700, rotation: -30, opacity: 1 })
      gsap.set(q('[data-letter]'), { yPercent: 130, rotation: 8 })
      gsap.set(q('[data-sticker]'), { scale: 0, rotation: 0 })
      gsap.set(q('[data-fade]'), { opacity: 0, y: 12 })
      gsap.set(q('[data-bar]'), { scaleX: 0, transformOrigin: '0 50%' })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tlRef.current = tl

      tl.to(q('[data-mark]'), { y: 0, rotation: 0, duration: 0.85, ease: 'bounce.out' })
        .to(q('[data-mark]'), { scaleX: 1.22, scaleY: 0.78, duration: 0.1, transformOrigin: '50% 100%', ease: 'power2.out' }, '-=0.28')
        .to(q('[data-mark]'), { scaleX: 1, scaleY: 1, duration: 0.7, ease: 'elastic.out(1, 0.35)' })
        .to(q('.logo-lens'), { scale: 1.2, svgOrigin: '14 14', duration: 0.22, yoyo: true, repeat: 3, ease: 'sine.inOut' }, '-=0.55')
        .to(q('[data-letter]'), { yPercent: 0, rotation: 0, duration: 0.7, stagger: 0.055, ease: 'back.out(2.2)' }, '-=0.9')
        .to(
          q('[data-sticker]'),
          { scale: 1, rotation: (i) => STICKERS[i].r, duration: 0.55, stagger: { each: 0.07, from: 'random' }, ease: 'back.out(2.6)' },
          '-=0.6',
        )
        .to(q('[data-fade]'), { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.5')
        .to(q('[data-bar]'), { scaleX: 1, duration: 1.2, ease: 'power1.inOut' }, '-=0.7')
        .to(
          progress,
          {
            v: 100,
            duration: 1.2,
            ease: 'power1.inOut',
            onUpdate: () => {
              if (counter.current) counter.current.textContent = `${String(Math.round(progress.v)).padStart(3, '0')}%`
            },
          },
          '<',
        )
        // exit: content shrinks, columns flash through the palette, then lift away
        .addLabel('exit', '+=0.2')
        .to(q('[data-content]'), { scale: 0.92, opacity: 0, duration: 0.4, ease: 'power2.in' }, 'exit')
        .to(
          q('[data-col]'),
          { backgroundColor: (i) => COL_COLORS[i % COL_COLORS.length], duration: 0.18, stagger: 0.05, ease: 'none' },
          'exit-=0.05',
        )
        .call(() => reveal(), undefined, '>+0.05')
        .to(q('[data-col]'), { yPercent: -101, duration: 0.85, stagger: 0.07, ease: 'power4.inOut' }, '<')
        .call(() => done())

      // idle float for the stickers while the intro plays
      gsap.to(q('[data-sticker-float]'), {
        y: (i) => (i % 2 ? 9 : -9),
        duration: 1.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.15, from: 'random' },
      })
    }, root)

    return () => {
      ctx.revert()
      tlRef.current = null
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div ref={root} className="fixed inset-0 z-[100]" role="status" aria-label="Chargement de seek-yt">
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLS }, (_, i) => (
          <i key={i} data-col className={`h-full flex-1 bg-bg ${i < COLS - 1 ? 'border-r-[2.5px] border-ink' : ''}`} />
        ))}
      </div>

      <div data-content className="absolute inset-0 grid place-items-center overflow-hidden">
        {STICKERS.map((s) => (
          <div key={s.label} className="absolute max-sm:hidden" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <div data-sticker-float>
              <span
                data-sticker
                className="inline-block whitespace-nowrap rounded-full border-[2.5px] border-ink px-4 py-2 text-[17px] font-extrabold shadow-[var(--sh-sm)]"
                style={{ background: s.bg }}
              >
                {s.label}
              </span>
            </div>
          </div>
        ))}

        <div className="flex flex-col items-center px-6">
          <div data-mark className="opacity-0 drop-shadow-[6px_6px_0_var(--color-ink)]">
            <LogoMark className="size-[104px] sm:size-[128px]" />
          </div>
          <h1 className="mt-6 flex overflow-hidden pb-[0.12em] text-[clamp(56px,13vw,132px)] font-extrabold leading-[0.95] tracking-[-0.06em]" aria-label={WORD}>
            {WORD.split('').map((c, i) => (
              <span key={i} data-letter aria-hidden className="inline-block">{c}</span>
            ))}
          </h1>
          <p data-fade className="mono mt-1 text-center text-[13px] uppercase tracking-[.08em] text-ink-2 sm:text-sm">
            Les bons créateurs tech, trouvés pour toi
          </p>
          <div data-fade className="mt-8 flex w-[min(360px,80vw)] items-center gap-3">
            <div className="h-[22px] flex-1 overflow-hidden rounded-lg border-2 border-ink bg-paper">
              <div data-bar className="h-full border-r-2 border-ink bg-yellow" />
            </div>
            <span ref={counter} className="mono w-[4ch] text-sm font-medium tabular-nums">000%</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="mono absolute bottom-5 right-5 z-10 rounded-lg border-2 border-ink bg-paper px-3 py-1.5 text-[13px] font-medium shadow-[2px_2px_0_var(--color-ink)] transition hover:-translate-x-px hover:-translate-y-px"
        onClick={() => tlRef.current?.timeScale(3)}
      >
        Passer
      </button>
    </div>
  )
}
