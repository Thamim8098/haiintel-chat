import React, { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import TypingDots from './TypingDots'

export default function ChatWindow({ messages, aiTyping }) {
  const ref = useRef(null)
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight
  }, [messages, aiTyping])

  return (
    <div className="w-80 md:w-96 h-96 bg-hai-800 rounded-xl shadow-xl flex flex-col overflow-hidden">
      <div className="p-3 border-b border-gray-700 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-hai-accent" />
        <div>
          <div className="text-sm font-semibold">HaiIntel Assistant</div>
          <div className="text-xs text-gray-400">AI Companion</div>
        </div>
      </div>
      <div ref={ref} className="flex-1 p-3 flex flex-col overflow-auto chat-scroll" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
            <MessageBubble role={m.role}>
              {m.stream ? m.stream : m.text}
            </MessageBubble>
          </div>
        ))}
        {aiTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-800 p-2 rounded-2xl">
              <TypingDots />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}