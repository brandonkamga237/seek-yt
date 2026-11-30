function Row({ mine = false, lines }: { mine?: boolean; lines: string[] }) {
  return (
    <div className={`flex items-end gap-2.5 ${mine ? 'flex-row-reverse' : ''}`}>
      <div className="skeleton size-9 shrink-0 !rounded-xl" />
      <div className={`skeleton flex w-full flex-col gap-2.5 !rounded-2xl px-4 py-4 ${mine ? '!rounded-br-md' : '!rounded-bl-md'}`} style={{ maxWidth: mine ? '52%' : '78%' }}>
        {lines.map((w, i) => (
          <div key={i} className="skeleton-line bg-paper/70" style={{ width: w }} />
        ))}
      </div>
    </div>
  )
}

export function ChatSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-4 overflow-hidden p-4 sm:p-5" aria-busy="true" aria-label="Chargement de la conversation">
      <Row lines={['100%', '92%', '64%']} />
      <div className="mt-1 flex flex-wrap gap-2 pl-[46px]">
        {[210, 190, 230, 170].map((w) => (
          <div key={w} className="skeleton !rounded-full" style={{ width: w, height: 28 }} />
        ))}
      </div>
    </div>
  )
}
