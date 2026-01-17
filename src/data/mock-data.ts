import { ShieldCheck, Star, Truck, Gift } from "lucide-react";
import { Product } from "@/types";

export const PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Chateau Dalat Signature",
        slug: "chateau-dalat-signature",
        description: "Hương vị đậm đà, cấu trúc cân bằng, hậu vị sâu lắng.",
        shortDescription: "Vang Đỏ Signature cao cấp",
        price: 1250000,
        originalPrice: 1500000,
        imageUrls: ["https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800"],
        volume: 750,
        origin: "Việt Nam",
        alcoholPercent: 13.5,
        stock: 100,
        isActive: true,
    },
    {
        id: "2",
        name: "Sauvignon Blanc Reserve",
        slug: "sauvignon-blanc-reserve",
        description: "Tươi mát, hương cam chanh và cỏ tươi, độ chua thanh thoát.",
        shortDescription: "Vang Trắng tươi mát",
        price: 890000,
        originalPrice: 1100000,
        imageUrls: ["https://images.unsplash.com/photo-1572569992850-2521f7c78472?auto=format&fit=crop&q=80&w=800"],
        volume: 750,
        origin: "Chile",
        alcoholPercent: 12.5,
        stock: 50,
        isActive: true,
    },
    {
        id: "3",
        name: "Dom Perignon Vintage",
        slug: "dom-perignon-vintage",
        description: "Huyền thoại Champagne, bọt sủi mịn màng, hương bánh nướng và hoa quả.",
        shortDescription: "Champagne đẳng cấp",
        price: 3500000,
        originalPrice: 4000000,
        imageUrls: ["https://images.unsplash.com/photo-1598155523122-3842334d6c10?auto=format&fit=crop&q=80&w=800"],
        volume: 750,
        origin: "Pháp",
        alcoholPercent: 12.0,
        stock: 10,
        isActive: true,
    },
];

export const TRUST_INDICATORS = [
    { icon: ShieldCheck, text: "Nhập Khẩu Nguyên Chai" },
    { icon: Star, text: "Bảo Quản 24/7 (16-18°C)" },
    { icon: Truck, text: "Giao Hỏa Tốc 2H" },
    { icon: Gift, text: "Đổi Trả Miễn Phí" },
];
