import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Helper to parse imageUrls (stored as JSON string)
const parseProduct = (product: any) => {
    try {
        return {
            ...product,
            price: Number(product.price), // Convert Decimal to Number
            originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
            alcoholPercent: Number(product.alcoholPercent),
            imageUrls: product.imageUrls ? JSON.parse(product.imageUrls) : []
        };
    } catch (e) {
        return { ...product, imageUrls: [] };
    }
};

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(products.map(parseProduct));
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

export const getProductBySlug = async (req: Request, res: Response) => {
    try {
        const { slug } = req.params;
        const product = await prisma.product.findUnique({
            where: { slug }
        });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(parseProduct(product));
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch product' });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const {
            name, slug, description, shortDescription, price,
            originalPrice, imageUrls, volume, origin, alcoholPercent, stock
        } = req.body;

        const product = await prisma.product.create({
            data: {
                name,
                slug,
                description,
                shortDescription,
                price: Number(price),
                originalPrice: originalPrice ? Number(originalPrice) : null,
                imageUrls: JSON.stringify(imageUrls || []),
                volume: Number(volume),
                origin,
                alcoholPercent: Number(alcoholPercent),
                stock: Number(stock)
            }
        });
        res.status(201).json(parseProduct(product));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create product' });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const {
            name, slug, description, shortDescription, price,
            originalPrice, imageUrls, volume, origin, alcoholPercent, stock, isActive
        } = req.body;

        const product = await prisma.product.update({
            where: { id },
            data: {
                name,
                slug,
                description,
                shortDescription,
                price: price !== undefined ? Number(price) : undefined,
                originalPrice: originalPrice !== undefined ? Number(originalPrice) : undefined,
                imageUrls: imageUrls ? JSON.stringify(imageUrls) : undefined,
                volume: volume !== undefined ? Number(volume) : undefined,
                origin,
                alcoholPercent: alcoholPercent !== undefined ? Number(alcoholPercent) : undefined,
                stock: stock !== undefined ? Number(stock) : undefined,
                isActive
            }
        });
        res.json(parseProduct(product));
    } catch (error) {
        res.status(500).json({ error: 'Failed to update product' });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.product.delete({ where: { id } });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
};
