'use client';

import { useCart } from '@/lib/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
    const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-[#1C1C1C] pt-32 px-6 container mx-auto text-center">
                <h1 className="text-3xl font-serif text-white mb-6">Giỏ Hàng Của Bạn</h1>
                <p className="text-white/60 mb-8">Chưa có sản phẩm nào trong giỏ hàng.</p>
                <Link href="/products" className="inline-block px-8 py-3 bg-gold text-rich-black font-semibold hover:bg-white transition-colors">
                    TIẾP TỤC MUA SẮM
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#1C1C1C]">
            <div className="h-24"></div>

            <div className="container mx-auto px-6 py-12">
                <h1 className="text-3xl md:text-4xl font-serif text-white mb-8">Giỏ Hàng ({totalItems})</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-6 p-4 bg-white/5 rounded-sm relative group">
                                <div className="relative w-24 h-32 flex-shrink-0 bg-white/5">
                                    <Image
                                        src={item.image || '/placeholder-wine.jpg'}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-lg font-serif text-white mb-1">
                                            <Link href={`/products/${item.slug}`} className="hover:text-gold transition-colors">
                                                {item.name}
                                            </Link>
                                        </h3>
                                        <p className="text-gold">{formatPrice(item.price)}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border border-white/20 rounded-sm">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-2 hover:bg-white/10 transition-colors"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-2 hover:bg-white/10 transition-colors"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="absolute top-4 right-4 text-white/40 hover:text-red-500 transition-colors p-2"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/5 p-8 rounded-sm sticky top-24">
                            <h3 className="text-xl font-serif text-white mb-6">Tổng Đơn Hàng</h3>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-white/60">
                                    <span>Tạm tính</span>
                                    <span>{formatPrice(totalPrice)}</span>
                                </div>
                                <div className="flex justify-between text-white/60">
                                    <span>Vận chuyển</span>
                                    <span>0đ</span>
                                </div>
                                <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-medium text-gold">
                                    <span>Tổng cộng</span>
                                    <span>{formatPrice(totalPrice)}</span>
                                </div>
                            </div>
                            <Link href="/checkout" className="w-full py-4 bg-gold text-rich-black font-semibold hover:bg-white transition-colors shadow-lg flex items-center justify-center gap-2">
                                THANH TOÁN <ArrowRight size={18} />
                            </Link>
                            <p className="text-xs text-white/40 mt-4 text-center">
                                *Đã bao gồm VAT. Miễn phí vận chuyển cho đơn hàng trên 2.000.000đ.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
