"use client";

import { useState } from "react";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        note: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) {
            newErrors.name = "Vui lòng nhập họ tên";
        }
        if (!formData.phone.trim()) {
            newErrors.phone = "Vui lòng nhập số điện thoại";
        } else if (!/^(0[3|5|7|8|9])+([0-9]{8})$/.test(formData.phone)) {
            newErrors.phone = "Số điện thoại không hợp lệ";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);
        setErrors({}); // Clear previous errors if any

        try {
            const response = await fetch("http://localhost:4000/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customerName: formData.name,
                    phone: formData.phone,
                    note: formData.note,
                    productName: "Khách cần tư vấn", // Default value for consultation
                    quantity: 1, // Default quantity
                }),
            });

            if (!response.ok) {
                throw new Error("Có lỗi xảy ra, vui lòng thử lại sau.");
            }

            setIsSuccess(true);
            setFormData({ name: "", phone: "", note: "" });
        } catch (error) {
            console.error("Submission error:", error);
            setErrors({ form: "Không thể gửi thông tin. Vui lòng kiểm tra kết nối mạng và thử lại." });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="py-24 bg-[radial-gradient(ellipse_at_top,_var(--color-wine)_0%,_var(--color-rich-black)_60%)] relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-xl relative z-10">
                <div className="text-center mb-10">
                    <span className="text-gold text-sm tracking-widest uppercase mb-4 block animate-fade-in">Liên Hệ Tư Vấn</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Nhận Báo Giá Ưu Đãi</h2>
                    <p className="text-white/60 font-light">
                        Để lại thông tin, Sommelier của Vinoy sẽ liên hệ tư vấn dòng rượu phù hợp nhất cho bạn trong vòng 30 phút.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 md:p-10 rounded-2xl shadow-2xl">
                    {isSuccess ? (
                        <div className="text-center py-10 space-y-4 animate-fade-in">
                            <div className="flex justify-center mb-4">
                                <CheckCircle className="text-green-500 w-16 h-16" />
                            </div>
                            <h3 className="text-2xl font-serif text-white">Gửi thông tin thành công!</h3>
                            <p className="text-white/70">
                                Cảm ơn bạn đã quan tâm. Chúng tôi sẽ liên hệ lại sớm nhất.
                            </p>
                            <button
                                onClick={() => setIsSuccess(false)}
                                className="mt-6 text-gold hover:text-white underline underline-offset-4 transition-colors"
                            >
                                Gửi yêu cầu khác
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {errors.form && (
                                <div className="bg-red-500/10 border border-red-500/30 text-red-200 text-sm p-3 rounded-lg flex items-center gap-2">
                                    <AlertCircle size={16} />
                                    {errors.form}
                                </div>
                            )}
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-white/80 uppercase tracking-wide">
                                    Họ và tên <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => {
                                        setFormData({ ...formData, name: e.target.value });
                                        if (errors.name) setErrors({ ...errors, name: "" });
                                    }}
                                    className={cn(
                                        "w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-gold transition-colors",
                                        errors.name && "border-red-500/50 focus:border-red-500"
                                    )}
                                    placeholder="Ví dụ: Nguyễn Văn A"
                                />
                                {errors.name && (
                                    <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                                        <AlertCircle size={12} /> {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-medium text-white/80 uppercase tracking-wide">
                                    Số điện thoại <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => {
                                        setFormData({ ...formData, phone: e.target.value });
                                        if (errors.phone) setErrors({ ...errors, phone: "" });
                                    }}
                                    className={cn(
                                        "w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-gold transition-colors",
                                        errors.phone && "border-red-500/50 focus:border-red-500"
                                    )}
                                    placeholder="Ví dụ: 0912345678"
                                />
                                {errors.phone && (
                                    <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                                        <AlertCircle size={12} /> {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="note" className="text-sm font-medium text-white/80 uppercase tracking-wide">
                                    Nhu cầu / Ghi chú
                                </label>
                                <textarea
                                    id="note"
                                    rows={3}
                                    value={formData.note}
                                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-gold transition-colors resize-none"
                                    placeholder="Ví dụ: Tư vấn rượu vang đỏ Pháp tầm giá 2 triệu..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-gold hover:bg-white text-rich-black font-serif font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="animate-spin" />
                                ) : (
                                    <>
                                        NHẬN TƯ VẤN NGAY
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
