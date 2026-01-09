'use client'

import { useState } from 'react'
import { Chat } from './chat'
import { FaComments, FaTimes } from 'react-icons/fa'

export function ChatBubble() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {/* Floating bubble button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-4 right-4 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                >
                    <FaComments size={24} />
                </button>
            )}

            {/* Chat window */}
            {isOpen && (
                <div className="fixed bottom-4 right-4 z-50 h-[500px] w-96 rounded-xl bg-white shadow-xl flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between bg-yellow-800 p-3 text-white">
                        <h2 className="text-lg font-bold">Empowers Youth Group Assistant</h2>
                        <button onClick={() => setIsOpen(false)}>
                            <FaTimes size={18} />
                        </button>
                    </div>

                    {/* Chat content */}
                    <div className="flex-1 overflow-hidden">
                        <Chat />
                    </div>
                </div>
            )}
        </>
    )
}
