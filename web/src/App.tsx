import { useState } from 'react'
import { Check, CirclePlay } from 'lucide-react'
import { MotionConfig, motion, type Variants } from 'motion/react'
import { Chat } from './components/Chat'
import { Layout } from './components/Layout'
import { Splash } from './components/Splash'

const POINTS = [
  'Trouve les créateurs qui correspondent à tes objectifs',
  'Choisis selon ton niveau, ta langue et ta façon d’apprendre',
  'Découvre pourquoi chaque créateur mérite ton attention',
]

type Phase = 'intro' | 'loading' | 'ready'

const spring = { type: 'spring', stiffness: 220, damping: 20 } as const
const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}
const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: spring },
}
// Highlighted words stamp in after the title lands.
const stamp: Variants = {
  hidden: { scale: 0 },
  show: (i: number) => ({ scale: 1, transition: { type: 'spring', stiffness: 420, damping: 13, delay: 0.3 + i * 0.12 } }),
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [splash, setSplash] = useState(true)
  const started = phase !== 'intro'

  // The splash lifts: the page starts loading underneath, then the skeleton resolves.
  function reveal() {
    setPhase('loading')
    window.setTimeout(() => setPhase('ready'), 1300)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-dots" aria-hidden />
      {splash && <Splash onReveal={reveal} onDone={() => setSplash(false)} />}
      <Layout show={started}>
        <section className="wrap flex min-h-[calc(100dvh-72px-80px)] items-center py-6">
          <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,470px)_minmax(0,1fr)] lg:items-center lg:gap-10">
            <motion.div className="text-center lg:text-left" variants={stack} initial="hidden" animate={started ? 'show' : 'hidden'}>
              <motion.span variants={rise} className="tag !text-[13px] max-sm:hidden"><CirclePlay size={16} strokeWidth={2.5} /> Créateurs YouTube · 100 % tech</motion.span>
              <motion.h1 variants={rise} className="text-[clamp(32px,4.4vw,52px)] lg:text-[clamp(34px,3.7vw,46px)] sm:mt-4">
                Trouve les créateurs <motion.span variants={stamp} custom={0} className="mark mark-yellow">YouTube tech</motion.span> qui te{' '}
                <motion.span variants={stamp} custom={1} className="mark mark-pink">parlent</motion.span>.
              </motion.h1>
              <motion.p variants={rise} className="mx-auto mt-4 max-w-[520px] text-[16px] leading-snug text-ink-2 max-lg:hidden lg:mx-0">
                Dis-nous ce que tu souhaites apprendre. Découvre les créateurs YouTube qui peuvent t’aider à progresser, avec des recommandations adaptées à tes objectifs et des explications pour faire le bon choix.
              </motion.p>
              <ul className="mt-5 hidden flex-col gap-2 text-[14px] font-semibold lg:flex">
                {POINTS.map((c) => (
                  <motion.li key={c} variants={rise} className="flex items-center gap-2">
                    <motion.span
                      variants={{ hidden: { scale: 0, rotate: -90 }, show: { scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 500, damping: 14 } } }}
                      className="grid size-5 shrink-0 place-items-center rounded-md border-2 border-ink bg-mint"
                    >
                      <Check size={12} strokeWidth={4} />
                    </motion.span>
                    {c}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className="relative mx-auto w-full max-w-[680px] pb-2 pr-2 lg:max-w-none"
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              animate={started ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 160, damping: 20, delay: 0.15 }}
            >
              <Chat loading={phase !== 'ready'} />
            </motion.div>
          </div>
        </section>
      </Layout>
    </MotionConfig>
  )
}
