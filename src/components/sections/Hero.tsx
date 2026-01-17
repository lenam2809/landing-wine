import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-rich-black">
            {/* Background with Gradient/Image Placeholder */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=1600"
                    alt="Wine Cellar Background"
                    fill
                    priority
                    className="object-cover opacity-60"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/50 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-wine)_0%,_transparent_70%)] opacity-30 mix-blend-overlay" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center pt-20">
                <span className="inline-block py-1 px-3 mb-6 border border-white/20 rounded-full text-xs font-medium tracking-[0.2em] text-gold uppercase animate-fade-in">
                    Premium Wine Collection 2024
                </span>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-8 leading-tight animate-slide-up">
                    Tuyệt Tác <br />
                    <span className="italic text-white/50">Nâng Tầm</span> Vị Giác
                </h1>

                <p className="max-w-2xl mx-auto text-lg text-white/80 mb-10 font-light leading-relaxed animate-slide-up [animation-delay:200ms]">
                    Khám phá bộ sưu tập rượu vang nhập khẩu nguyên chai từ Pháp, Ý, Chile.
                    Cam kết chính hãng, bảo quản chuẩn chuyên gia, mang đến trải nghiệm thưởng thức trọn vẹn nhất.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-slide-up [animation-delay:400ms]">
                    <button className="group relative px-8 py-4 bg-gold text-rich-black font-serif font-bold tracking-wider hover:bg-white transition-all duration-300">
                        <span className="flex items-center gap-2">
                            KHÁM PHÁ BỘ SƯU TẬP
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>

                    <button className="px-8 py-4 border border-white/20 text-white font-serif tracking-wider hover:border-gold hover:text-gold transition-colors duration-300">
                        LIÊN HỆ SOMMELIER
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
                <ChevronDown size={32} strokeWidth={1} />
            </div>
        </section>
    );
}
