'use client';

import { useCart } from '@/lib/CartContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';

export default function CheckoutPage() {
    const { cartItems, totalPrice, totalItems } = useCart();
    const router = useRouter();

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        note: ''
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Format Price
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    // Handle Input Change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Validation
    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.name.trim()) newErrors.name = 'Vui lòng nhập họ tên';
        if (!formData.phone.trim()) {
            newErrors.phone = 'Vui lòng nhập số điện thoại';
        } else if (!/^\d{10,11}$/.test(formData.phone.trim())) {
            newErrors.phone = 'Số điện thoại không hợp lệ';
        }
        if (!formData.address.trim()) newErrors.address = 'Vui lòng nhập địa chỉ giao hàng';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle Submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;
        if (cartItems.length === 0) {
            alert('Giỏ hàng trống');
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = {
                customerName: formData.name,
                phone: formData.phone,
                address: formData.address,
                note: formData.note,
                items: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                }))
            };

            const res = await fetch('http://localhost:4000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                throw new Error('Đơn hàng thất bại');
            }

            const data = await res.json();

            // Success
            alert(`Đặt hàng thành công! Mã đơn: ${data.id}`);
            // Clear cart logic (we might need to expose clearCart from context if not available, checking context...)
            localStorage.removeItem('cart'); // Force clear for now or use context method if available
            window.location.href = '/'; // Simple redirect
        } catch (error) {
            console.error('Checkout failed', error);
            alert('Có lỗi xảy ra, vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#1C1C1C]">
            <div className="h-24"></div>

            <div className="container mx-auto px-6 py-12">
                <h1 className="text-3xl md:text-4xl font-serif text-white mb-12 text-center">Thanh Toán</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
                    {/* Left: Form */}
                    <div className="bg-white/5 p-8 rounded-sm h-fit">
                        <h2 className="text-xl font-serif text-white mb-6 border-b border-white/10 pb-4">Thông Tin Giao Hàng</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm text-gold uppercase tracking-wider mb-2">Họ tên *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full bg-black/20 border ${errors.name ? 'border-red-500' : 'border-white/10'} p-3 text-white focus:outline-none focus:border-gold transition-colors`}
                                    placeholder="Nguyễn Văn A"
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm text-gold uppercase tracking-wider mb-2">Số điện thoại *</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={`w-full bg-black/20 border ${errors.phone ? 'border-red-500' : 'border-white/10'} p-3 text-white focus:outline-none focus:border-gold transition-colors`}
                                    placeholder="0912345678"
                                />
                                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="block text-sm text-gold uppercase tracking-wider mb-2">Địa chỉ *</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className={`w-full bg-black/20 border ${errors.address ? 'border-red-500' : 'border-white/10'} p-3 text-white focus:outline-none focus:border-gold transition-colors`}
                                    placeholder="Số nhà, đường, phường/xã..."
                                />
                                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                            </div>

                            <div>
                                <label className="block text-sm text-gold uppercase tracking-wider mb-2">Ghi chú</label>
                                <textarea
                                    name="note"
                                    value={formData.note}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full bg-black/20 border border-white/10 p-3 text-white focus:outline-none focus:border-gold transition-colors"
                                    placeholder="Ghi chú thêm về đơn hàng (ví dụ: giao giờ hành chính)..."
                                />
                            </div>
                        </form>
                    </div>

                    {/* Right: Summary */}
                    <div>
                        <h2 className="text-xl font-serif text-white mb-6 border-b border-white/10 pb-4">Đơn Hàng Của Bạn ({totalItems})</h2>
                        <div className="space-y-4 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4 items-center">
                                    <div className="relative w-16 h-20 bg-white/5 flex-shrink-0 border border-white/10">
                                        <Image
                                            src={item.image || '/placeholder-wine.jpg'}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-white text-sm font-medium line-clamp-1">{item.name}</h4>
                                        <p className="text-white/60 text-xs">{item.quantity} x {formatPrice(item.price)}</p>
                                    </div>
                                    <span className="text-gold font-medium">{formatPrice(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white/5 p-6 rounded-sm">
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-white/60 text-sm">
                                    <span>Tạm tính</span>
                                    <span>{formatPrice(totalPrice)}</span>
                                </div>
                                <div className="flex justify-between text-white/60 text-sm">
                                    <span>Vận chuyển</span>
                                    <span>0đ</span>
                                </div>
                                <div className="border-t border-white/10 pt-4 flex justify-between text-lg font-medium text-gold">
                                    <span>Tổng cộng</span>
                                    <span>{formatPrice(totalPrice)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting || cartItems.length === 0}
                                className="w-full py-4 bg-gold text-rich-black font-semibold hover:bg-white transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'ĐANG XỬ LÝ...' : 'HOÀN TẤT ĐẶT HÀNG'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
