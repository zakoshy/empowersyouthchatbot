'use client'

import { ChatBubble } from './components/ChatBubble'  // <-- use { }

export const runtime = 'edge'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-gray-100">
      <ChatBubble />
    </main>
  )
}
