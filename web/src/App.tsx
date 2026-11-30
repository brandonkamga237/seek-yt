import { Check } from 'lucide-react'
import { Chat } from './components/Chat'
import { Layout } from './components/Layout'

const POINTS = ['Décris ton besoin en langage naturel', 'Niveau, langue, durée, style : tout compte', 'Chaque créateur est expliqué']

export default function App() {
  return (
    <Layout>
      <section className="wrap flex min-h-[calc(100dvh-72px-80px)] items-center py-6">
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div className="text-center lg:text-left">
            <span className="tag !text-[13px] max-sm:hidden"><span className="size-2 rounded-full bg-ink" /> Gratuit · sans inscription</span>
            <h1 className="text-[clamp(32px,4.6vw,56px)] sm:mt-4">
              Trouve les <span className="mark mark-yellow">créateurs</span> tech qui te <span className="mark mark-pink">parlent</span>.
            </h1>
            <p className="mx-auto mt-4 max-w-[520px] text-[17px] text-ink-2 max-lg:hidden lg:mx-0">
              Dis ce que tu veux apprendre. L’agent trouve les chaînes YouTube les plus pertinentes et t’explique pourquoi.
            </p>
            <ul className="mt-5 hidden flex-col gap-2 text-[15px] font-semibold lg:flex">
              {POINTS.map((c) => (
                <li key={c} className="flex items-center gap-2"><span className="grid size-5 shrink-0 place-items-center rounded-md border-2 border-ink bg-mint"><Check size={12} strokeWidth={4} /></span>{c}</li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-[680px] pb-2 pr-2 lg:max-w-none">
            <Chat />
          </div>
        </div>
      </section>
    </Layout>
  )
}
