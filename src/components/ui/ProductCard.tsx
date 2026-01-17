"use client";

import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/lib/CartContext";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000); // Simple feedback
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    return (
        <Link href={`/products/${product.slug}`} className="group relative block">
            {/* Image Container */}
            <div className="aspect-[3/4] bg-white/5 relative overflow-hidden mb-6 rounded-sm">
                <Image
                    src={product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls[0] : '/placeholder-wine.jpg'} // Fallback
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Add to Cart Button */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300">
                    <button
                        onClick={handleAddToCart}
                        className={`w-full py-3 font-semibold transition-colors shadow-lg flex items-center justify-center gap-2 ${isAdded ? 'bg-green-600 text-white' : 'bg-gold text-rich-black hover:bg-white'}`}
                    >
                        {isAdded ? 'ĐÃ THÊM' : (
                            <>
                                <ShoppingCart size={18} />
                                THÊM VÀO GIỎ
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Info */}
            <div className="space-y-1">
                <span className="text-xs text-gold uppercase tracking-wider">
                    {product.origin} • {product.volume}ml
                </span>
                <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center gap-3 text-sm">
                    {product.originalPrice && (
                        <span className="text-white/40 line-through">{formatPrice(product.originalPrice)}</span>
                    )}
                    <span className="text-white font-medium text-lg">{formatPrice(product.price)}</span>
                </div>
            </div>
        </Link>
    );
}

