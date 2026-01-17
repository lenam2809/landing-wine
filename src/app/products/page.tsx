'use client';

import { useEffect, useState } from 'react';
import { ProductCard } from '@/components/ui/ProductCard';
import { Product } from '@/types';
import { PRODUCTS } from "@/data/mock-data";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('http://localhost:4000/api/products');
                if (!res.ok) throw new Error('API failed');
                const data = await res.json();
                // Basic validation
                if (Array.isArray(data)) {
                    setProducts(data);
                } else {
                    setProducts(PRODUCTS);
                }
            } catch (error) {
                console.warn('Failed to fetch from API, using mock data:', error);
                setProducts(PRODUCTS);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen bg-[#1C1C1C]">
            {/* Header Space */}
            <div className="h-24"></div>

            <div className="container mx-auto px-6 py-12">
                <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Bộ Sưu Tập Rượu Vang</h1>
                <p className="text-white/60 mb-12 max-w-2xl font-light">
                    Khám phá những chai rượu vang hảo hạng được tuyển chọn từ các vùng nho trứ danh trên thế giới.
                </p>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="aspect-[3/4] bg-white/5 animate-pulse rounded-sm"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
