import { Hero } from "@/components/sections/Hero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS, TRUST_INDICATORS } from "@/data/mock-data";
import { Star, Truck, ShieldCheck, Gift, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Trust Indicators */}
      <section className="py-12 bg-black/40 border-b border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {TRUST_INDICATORS.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3 text-center text-white/80 hover:text-gold transition-colors">
              <item.icon size={28} strokeWidth={1} />
              <span className="text-sm font-medium tracking-wide uppercase">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-rich-black relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-gold text-sm tracking-widest uppercase mb-2 block">Best Sellers</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white">Được Giới Sành Vang Săn Đón</h2>
            </div>
            <button className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors pb-2 border-b border-transparent hover:border-gold">
              Xem tất cả <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Story / Values */}
      <section className="py-24 bg-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square bg-white/5 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?auto=format&fit=crop&q=80&w=800"
              alt="Sommelier pouring wine"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6">
            <span className="text-gold text-sm tracking-widest uppercase">Câu Chuyện Của Chúng Tôi</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              Hành Trình Từ Vườn Nho Cho Đến Khi Bật Nắp
            </h2>
            <p className="text-white/70 font-light leading-relaxed">
              Tại Vinoy, mỗi chai rượu đều được tuyển chọn kỹ lưỡng bởi các chuyên gia Sommelier hàng đầu.
              Chúng tôi không chỉ mang đến hương vị tuyệt hảo mà còn kể câu chuyện về văn hóa,
              thổ nhưỡng và đam mê của những người làm rượu chân chính. Từ hầm rượu vang cổ kính tại Bordeaux đến bàn tiệc của bạn, chất lượng luôn được bảo toàn trọn vẹn.
            </p>
            <button className="text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-colors">
              Tìm hiểu triết lý Vinoy
            </button>
          </div>
        </div>
      </section>

      {/* Gifting */}
      <section className="py-24 bg-rich-black text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <span className="text-gold text-sm tracking-widest uppercase mb-4 block">Gifting Solutions</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Quà Tặng Doanh Nghiệp – Trao Tâm Ý, Nhận Chân Tình</h2>
          <p className="text-white/70 mb-10 font-light text-lg">
            Dịch vụ quà tặng cao cấp với hộp gỗ sơn mài, da bò thực vật.
            Thiết kế riêng theo bộ nhận diện thương hiệu. Đáp ứng đơn hàng số lượng lớn với chiết khấu hấp dẫn.
          </p>
          <button className="px-8 py-4 bg-white/10 text-white hover:bg-gold hover:text-rich-black transition-colors border border-white/20 font-serif">
            TẢI CATALOG QUÀ TẾT 2024
          </button>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Footer */}
      <footer className="bg-black text-white/40 py-16 border-t border-white/10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm font-light">
          <div className="space-y-4">
            <span className="text-xl font-serif text-white block">VINOY</span>
            <p>Tinh hoa rượu vang nhập khẩu.</p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 uppercase tracking-wider">Sản Phẩm</h4>
            <ul className="space-y-2">
              <li>Vang Đỏ</li>
              <li>Vang Trắng</li>
              <li>Champagne</li>
              <li>Quà Tặng</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 uppercase tracking-wider">Hỗ Trợ</h4>
            <ul className="space-y-2">
              <li>Chính sách vận chuyển</li>
              <li>Chính sách đổi trả</li>
              <li>Câu hỏi thường gặp</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 uppercase tracking-wider">Liên Hệ</h4>
            <ul className="space-y-2">
              <li>Hotline: 1900 xxxx</li>
              <li>Email: contact@vinoy.vn</li>
              <li>Showroom: Quận 1, TP.HCM</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-xs">
          © 2024 Vinoy. All rights reserved.
        </div>
      </footer>
    </>
  );
}
