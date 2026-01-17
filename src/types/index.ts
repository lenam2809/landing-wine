export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    price: number;
    originalPrice?: number | null;
    imageUrls: string[];
    volume: number;
    origin: string;
    alcoholPercent: number;
    stock: number;
    isActive: boolean;
}
