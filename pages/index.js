import dynamic from 'next/dynamic'
import Head from 'next/head'

const ChatWidget = dynamic(() => import('../src/components/ChatWidget'), { ssr: false })

export default function Home() {
  return (
    <div className="min-h-screen bg-hai-900">
      <Head>
        <title>HaiIntel Chat Companion — Next.js</title>
      </Head>
      <header className="p-6 text-hai-accent">
        <h1 className="text-2xl font-semibold">HaiIntel — Next.js Demo</h1>
      </header>
      <main className="p-6 text-gray-300">
        <p>This is a Next.js demo page. The chat widget floats at bottom-right.</p>
      </main>
      <ChatWidget />
    </div>
  )
}