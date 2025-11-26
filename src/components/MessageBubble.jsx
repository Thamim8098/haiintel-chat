import React from 'react'
export default function MessageBubble({ role, children }) {
  const isAI = role === 'ai'
  return (
    <div className={`max-w-[75%] ${isAI ? 'self-start bg-gray-800 text-gray-200' : 'self-end bg-hai-accent text-black'} p-3 rounded-2xl my-2`}>
      {children}
    </div>
  )
}