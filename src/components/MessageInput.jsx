import React, { useState } from 'react'
export default function MessageInput({ onSend }) {
  const [value, setValue] = useState('')
  const send = () => {
    if (!value.trim()) return
    onSend(value.trim())
    setValue('')
  }
  return (
    <div className="flex gap-2 p-3 bg-gray-900">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && send()}
        className="flex-1 rounded-md p-2 bg-gray-800 text-gray-100 outline-none"
        placeholder="Ask HaiIntel..."
      />
      <button className="px-4 py-2 rounded-md bg-hai-accent text-black" onClick={send}>Send</button>
    </div>
  )
}