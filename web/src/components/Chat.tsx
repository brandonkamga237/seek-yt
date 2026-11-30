import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { Composer } from './Composer'
import { ChatSkeleton } from './ChatSkeleton'
import { MessageBubble, TypingBubble } from './MessageBubble'
import { newId, OFFLINE_REPLY, SUGGESTIONS, WELCOME, type ChatMessage } from '../lib/chat'

/**
 * Chat shell only: nothing is sent anywhere. The "agent" answers with a fixed
 * offline notice until the API and the LLM are plugged in.
 */
export function Chat({ loading = false }: { loading?: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME])
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages, typing])

  function send(text: string) {
    setMessages((m) => [...m, { id: newId(), role: 'user', text }])
    setTyping(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { id: newId(), role: 'assistant', text: OFFLINE_REPLY }])
    }, 900)
  }

  function reset() {
    window.clearTimeout(timer.current)
    setTyping(false)
    setMessages([WELCOME])
  }

  const fresh = messages.length === 1

  return (
    <div className="panel flex h-[min(680px,calc(100dvh-72px-48px))] min-h-[460px] flex-col">
      <div className="panel-bar">
        <div className="dots" aria-hidden><i /><i /><i /></div>
        <span className="mono text-sm font-medium">seek-yt / chat</span>
        <button className="btn btn-outline btn-sm group ml-auto" onClick={reset} disabled={loading || (fresh && !typing)} aria-label="Nouvelle conversation">
          <RotateCcw size={15} className="transition-transform duration-500 group-hover:-rotate-[360deg]" /> <span className="max-sm:hidden">Nouveau</span>
        </button>
      </div>

      {loading ? <ChatSkeleton /> : (
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-5" aria-live="polite">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} offline={m.text === OFFLINE_REPLY} />
        ))}
        {typing && <TypingBubble />}
        {fresh && !typing && (
          <motion.div
            className="mt-1 flex flex-wrap gap-2 pl-[46px]"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
          >
            {SUGGESTIONS.map((s) => (
              <motion.button
                key={s}
                className="chip cursor-pointer text-left transition-colors hover:bg-yellow"
                variants={{ hidden: { opacity: 0, y: 12, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 18 } } }}
                whileHover={{ y: -3, rotate: -1.5 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => send(s)}
              >
                {s}
              </motion.button>
            ))}
          </motion.div>
        )}
        <div ref={endRef} />
      </div>
      )}

      <Composer onSend={send} disabled={typing || loading} />
    </div>
  )
}
