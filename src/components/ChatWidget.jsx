import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ChatWindow from './ChatWindow'
import MessageInput from './MessageInput'

function idGen(){ return Math.random().toString(36).slice(2,9) }

export default function ChatWidget(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(()=> {
    try { return JSON.parse(localStorage.getItem('haiintel_messages')) || [] } catch { return [] }
  })
  const [aiTyping, setAiTyping] = useState(false)

  useEffect(()=> localStorage.setItem('haiintel_messages', JSON.stringify(messages)), [messages])

  const simulateAI = async (userText) => {
    setAiTyping(true)
    const resp = await fetch('/api/respond', {
      method: 'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ message: userText })
    })
    const data = await resp.json()
    const reply = data.reply
    const followups = data.followups

    const aiId = idGen()
    setMessages(prev => [...prev, {id: aiId, role:'ai', text:'', stream:''}])

    let i = 0
    const interval = setInterval(()=>{
      i += Math.ceil(Math.random()*3)
      const part = reply.slice(0,i)
      setMessages(prev => prev.map(m=> m.id===aiId ? {...m, stream:part} : m))
      if(i>=reply.length){
        clearInterval(interval)
        setMessages(prev => prev.map(m=> m.id===aiId ? {...m, text:reply, stream:''} : m))
        const fId = idGen()
        setMessages(prev => [...prev, {id:fId, role:'ai', text:'Suggestions:', followups}])
        setAiTyping(false)
      }
    },40)
  }

  const onSend = text => {
    const mid = idGen()
    setMessages(m=>[...m,{id:mid,role:'user',text}])
    simulateAI(text)
  }

  const clearChat = () => {
    setMessages([])
    localStorage.removeItem('haiintel_messages')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div initial={{scale:0.9,opacity:0,y:20}} animate={{scale:1,opacity:1,y:0}} exit={{scale:0.9,opacity:0,y:20}} className="mb-3">
            <ChatWindow messages={messages} aiTyping={aiTyping} />
            <MessageInput onSend={onSend} />
            <div className="flex gap-2 p-2 justify-between">
              <button className="text-sm text-gray-400" onClick={clearChat}>Clear</button>
              <button className="text-sm text-gray-400" onClick={()=>setOpen(false)}>Close</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button whileTap={{scale:0.95}} onClick={()=>setOpen(o=>!o)} className="w-14 h-14 rounded-full bg-hai-accent flex items-center justify-center shadow-lg">
        <svg width="24" height="24" viewBox="0 0 24 24"><path fill="#000" d="M12 3C7 3 3 6 3 10c0 1.9.92 3.63 2.5 4.83V20l3.22-1.75C10.1 18.4 11 18.5 12 18.5c5 0 9-3 9-8.5S17 3 12 3z"/></svg>
      </motion.button>
    </div>
  )
}