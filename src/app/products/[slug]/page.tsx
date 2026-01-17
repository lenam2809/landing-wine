'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/lib/CartContext';
import { PRODUCTS } from "@/data/mock-data";
import { ShoppingCart, Star, Check, Globe, Droplet } from 'lucide-react';

export default function ProductDetailPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);

    useEffect(() => {
        if (!slug) return;
        const fetchProduct = async () => {
            try {
                const res = await fetch(`http://localhost:4000/api/products/${slug}`);
                if (!res.ok) throw new Error('API failed');
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.warn('Using mock data fallback');
                const found = PRODUCTS.find(p => p.slug === slug);
                setProduct(found || null);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart(product, quantity);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    if (loading) return (
        <div className="min-h-screen bg-[#1C1C1C] pt-32 px-6 container mx-auto text-center">
            Loading...
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-[#1C1C1C] pt-32 px-6 container mx-auto text-center">
            <h1 className="text-2xl text-white">Product not found</h1>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#1C1C1C]">
            {/* Header Space */}
            <div className="h-24"></div>

            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left: Images */}
                    <div className="space-y-4">
                        <div className="relative aspect-[3/4] bg-white/5 rounded-sm overflow-hidden">
                            <Image
                                src={product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls[0] : '/placeholder-wine.jpg'}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Thumbnails if any (Not implemented fully yet, showing placeholder logic) */}
                    </div>

                    {/* Right: Info */}
                    <div className="text-white space-y-8">
                        <div>
                            <span className="text-gold text-sm tracking-widest uppercase block mb-2">{product.origin}</span>
                            <h1 className="text-4xl md:text-5xl font-serif mb-4">{product.name}</h1>
                            <div className="flex items-center gap-4">
                                <span className="text-3xl font-medium text-gold">{formatPrice(product.price)}</span>
                                {product.originalPrice && (
                                    <span className="text-xl text-white/40 line-through">{formatPrice(product.originalPrice)}</span>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-6 py-6 border-y border-white/10 text-sm">
                            <div className="flex items-center gap-2">
                                <Globe size={18} className="text-gold" />
                                <span>{product.origin}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Droplet size={18} className="text-gold" />
                                <span>{product.alcoholPercent}% ABV</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Check size={18} className="text-gold" />
                                <span>{product.volume}ml</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-lg font-serif">Mô Tả</h3>
                            <p className="text-white/70 font-light leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        <div className="space-y-6 pt-6">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                                >
                                    -
                                </button>
                                <span className="text-xl w-8 text-center">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className={`w-full md:w-auto px-12 py-4 font-semibold text-lg shadow-lg flex items-center justify-center gap-3 transition-all ${isAdded ? 'bg-green-600 text-white' : 'bg-gold text-rich-black hover:bg-white'}`}
                            >
                                {isAdded ? 'ĐÃ THÊM VÀO GIỎ' : (
                                    <>
                                        <ShoppingCart /> THÊM VÀO GIỎ NGAY
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
