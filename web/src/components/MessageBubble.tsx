import { Bot, User } from 'lucide-react'
import type { ChatMessage } from '../lib/chat'

export function MessageBubble({ message, offline = false }: { message: ChatMessage; offline?: boolean }) {
  const mine = message.role === 'user'
  return (
    <div className={`flex items-end gap-2.5 ${mine ? 'flex-row-reverse' : ''}`}>
      <span
        className="grid size-9 shrink-0 place-items-center rounded-xl border-[2.5px] border-ink"
        style={{ background: mine ? 'var(--color-pink)' : 'var(--color-mint)' }}
        aria-hidden
      >
        {mine ? <User size={18} /> : <Bot size={18} />}
      </span>
      <div
        className={`max-w-[82%] whitespace-pre-wrap rounded-2xl border-[2.5px] border-ink px-4 py-3 text-[16px] leading-snug shadow-[var(--sh-sm)] ${
          mine ? 'rounded-br-md bg-yellow font-semibold' : 'rounded-bl-md bg-paper'
        }`}
      >
        {offline && <span className="mono mb-1.5 block text-[12px] uppercase tracking-[.06em] text-muted">agent hors ligne</span>}
        {message.text}
      </div>
    </div>
  )
}

export function TypingBubble() {
  return (
    <div className="flex items-end gap-2.5" aria-label="L’agent écrit">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl border-[2.5px] border-ink bg-mint" aria-hidden><Bot size={18} /></span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border-[2.5px] border-ink bg-paper px-4 py-4 shadow-[var(--sh-sm)]">
        {[0, 1, 2].map((i) => (
          <i key={i} className="size-2 rounded-full bg-ink" style={{ animation: 'bounce-dot 1s var(--ease) infinite', animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}
