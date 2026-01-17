"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import { ShoppingBag, Search, Menu, User } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { totalItems } = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-black/20 border-b border-white/10">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-serif font-bold text-gold tracking-wider z-50">
                        VINOY
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {["Vang Đỏ", "Vang Trắng", "Champagne", "Quà Tặng", "Phụ Kiện"].map((item) => (
                            <Link
                                key={item}
                                href="/products"
                                className="text-sm uppercase tracking-widest hover:text-gold transition-colors text-white/90"
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center space-x-6 text-white/90 z-50">
                        <button aria-label="Tìm kiếm" className="hover:text-gold transition-colors">
                            <Search size={20} strokeWidth={1.5} />
                        </button>
                        <button aria-label="Tài khoản" className="hover:text-gold transition-colors">
                            <User size={20} strokeWidth={1.5} />
                        </button>
                        <Link href="/cart" aria-label="Giỏ hàng" className="relative hover:text-gold transition-colors">
                            <ShoppingBag size={20} strokeWidth={1.5} />
                            {mounted && totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-wine text-[10px] font-bold text-white">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <button
                            aria-label="Menu"
                            className="md:hidden hover:text-gold transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu size={24} strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-rich-black/95 backdrop-blur-xl md:hidden pt-24 px-6 animate-fade-in">
                    <nav className="flex flex-col space-y-6 text-center">
                        {["Vang Đỏ", "Vang Trắng", "Champagne", "Quà Tặng", "Phụ Kiện"].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className="text-xl font-serif text-white hover:text-gold transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                        <hr className="border-white/10 my-4" />
                        <Link
                            href="#"
                            className="text-gold tracking-widest uppercase hover:text-white transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Liên Hệ Tư Vấn
                        </Link>
                    </nav>
                </div>
            )}
        </>
    );
}
