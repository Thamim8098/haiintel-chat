import React from 'react'
export default function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" />
      <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse delay-150" />
      <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse delay-300" />
    </div>
  )
}