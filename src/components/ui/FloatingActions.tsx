"use client";

import { Phone, MessageCircle } from "lucide-react";

export function FloatingActions() {
    return (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
            {/* Zalo Button */}
            <a
                href="https://zalo.me/0912345678" // Replace with actual Zalo link
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-blue-600 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
                aria-label="Chat Zalo"
            >
                <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping opacity-75" />
                <MessageCircle className="text-white w-6 h-6 md:w-7 md:h-7" />
                <span className="absolute right-full mr-3 bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
                    Chat Zalo
                </span>
            </a>

            {/* Phone Button */}
            <a
                href="tel:0912345678"
                className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-green-600 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
                aria-label="Gọi ngay"
            >
                <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping opacity-75 [animation-delay:0.5s]" />
                <Phone className="text-white w-6 h-6 md:w-7 md:h-7" />
                <span className="absolute right-full mr-3 bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
                    Gọi ngay
                </span>
            </a>
        </div>
    );
}
