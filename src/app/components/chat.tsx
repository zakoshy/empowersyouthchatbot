'use client'

import { useEffect, useRef } from 'react'
import { useChat } from 'ai/react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function Chat() {
    const { messages, input, handleInputChange, handleSubmit, isLoading } =
        useChat({
            api: '/api/chat',
            onError: (error) => {
                console.error('Chat error:', error)
            }
        })

    const chatRef = useRef<HTMLUListElement>(null)

    // Auto-scroll to latest message
    useEffect(() => {
        chatRef.current?.scrollTo({
            top: chatRef.current.scrollHeight,
            behavior: 'smooth'
        })
    }, [messages])

    return (
        <div className="flex flex-col h-full w-full">
            {/* Messages */}
            <ul
                ref={chatRef}
                className="flex flex-col gap-2 sm:gap-3 overflow-y-auto p-3 sm:p-4 flex-1"
            >
                {messages.map((message) => (
                    <li
                        key={message.id}
                        className={`flex ${message.role === 'user' ? 'justify-start' : 'justify-end'
                            }`}
                    >
                        <div
                            className={`max-w-[85%] sm:max-w-[75%] md:max-w-[70%] rounded-lg sm:rounded-xl p-2 sm:p-3 shadow-md ${message.role === 'user' ? 'bg-gray-200' : 'bg-blue-100'
                                }`}
                        >
                            <p className="text-xs sm:text-sm md:text-base leading-relaxed break-words">{message.content}</p>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Input */}
            <form
                onSubmit={handleSubmit}
                className="flex gap-1 sm:gap-2 border-t p-2 sm:p-3 items-center flex-shrink-0"
            >
                <Input
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Ask..."
                    className="flex-1 text-xs sm:text-sm"
                    disabled={isLoading}
                />
                <Button
                    type="submit"
                    disabled={isLoading}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2 whitespace-nowrap"
                >
                    {isLoading ? '…' : 'Send'}
                </Button>
            </form>
        </div>
    )
}
