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
                    className="fixed bottom-4 right-4 z-50 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-colors"
                >
                    <FaComments size={20} className="sm:size-6" />
                </button>
            )}

            {/* Chat window - Responsive */}
            {isOpen && (
                <div className="fixed inset-0 sm:inset-auto z-50 flex flex-col sm:bottom-4 sm:right-4 sm:h-[500px] sm:w-96 md:h-[600px] md:w-[450px] lg:w-96 rounded-none sm:rounded-xl bg-white shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between bg-yellow-800 p-3 sm:p-4 text-white flex-shrink-0">
                        <h2 className="flex-1 text-base sm:text-lg font-bold pr-2 truncate">The Empowers Youth Group Assistant</h2>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="flex-shrink-0 hover:opacity-80 transition-opacity"
                        >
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
