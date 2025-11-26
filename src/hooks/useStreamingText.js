import { useEffect, useState } from 'react'
export default function useStreamingText(fullText, speed = 20) {
  const [text, setText] = useState('')
  useEffect(() => {
    setText('')
    if (!fullText) return
    let i = 0
    const id = setInterval(() => {
      i++
      setText(fullText.slice(0, i))
      if (i >= fullText.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [fullText, speed])
  return text
}