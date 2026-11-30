import { useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function Composer({ onSend, disabled }: { onSend: (text: string) => void; disabled: boolean }) {
  const [value, setValue] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)
  const canSend = value.trim().length > 0 && !disabled

  function submit() {
    if (!canSend) return
    onSend(value.trim())
    setValue('')
    ref.current?.focus()
  }

  return (
    <form
      className="flex items-end gap-3 border-t-[2.5px] border-ink bg-bg p-3 sm:p-4"
      onSubmit={(e) => { e.preventDefault(); submit() }}
    >
      <textarea
        ref={ref}
        value={value}
        rows={1}
        maxLength={1000}
        placeholder="Ex : je veux apprendre Docker, niveau débutant, en français…"
        aria-label="Ton message"
        className="field-sizing-content max-h-40 min-h-[46px] flex-1 resize-none rounded-xl border-[2.5px] border-ink bg-paper px-3.5 py-2.5 text-[16px] font-semibold placeholder:font-medium placeholder:text-muted"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() }
        }}
      />
      <button type="submit" className="btn group !min-h-[46px] !px-4" disabled={!canSend} aria-label="Envoyer">
        <ArrowUp size={20} strokeWidth={3} className="transition-transform duration-200 group-enabled:group-hover:-translate-y-1 group-active:-translate-y-2" />
      </button>
    </form>
  )
}
