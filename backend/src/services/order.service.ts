import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

interface CreateOrderParams {
    customerName: string;
    phone: string;
    address: string;
    note?: string;
    items: { productId: string; quantity: number }[];
}

export const createOrder = async (data: CreateOrderParams) => {
    return await prisma.$transaction(async (tx) => {
        let totalAmount = 0;
        const orderItemsData = [];

        // 1. Fetch products to get current prices and validate stock
        for (const item of data.items) {
            const product = await tx.product.findUnique({
                where: { id: item.productId },
            });

            if (!product) {
                throw new Error(`Product with ID ${item.productId} not found`);
            }

            if (!product.isActive) { // Optional check
                throw new Error(`Product ${product.name} is no longer available`);
            }

            // Calculate item total
            const price = Number(product.price);
            totalAmount += price * item.quantity;

            orderItemsData.push({
                productId: item.productId,
                quantity: item.quantity,
                price: product.price, // Store Decimal as is from DB
            });
        }

        // 2. Create Order
        const order = await tx.order.create({
            data: {
                customerName: data.customerName,
                phone: data.phone,
                address: data.address,
                note: data.note,
                totalAmount: totalAmount,
                items: {
                    create: orderItemsData
                }
            },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });

        // 3. Update stock (Optional - implement later or now)
        // for (const item of data.items) {
        //     await tx.product.update({
        //         where: { id: item.productId },
        //         data: { stock: { decrement: item.quantity } }
        //     });
        // }

        return order;
    });
};

export const getAllOrders = async () => {
    return await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            items: {
                include: {
                    product: true
                }
            }
        }
    });
};

export const getOrderById = async (id: string) => {
    return await prisma.order.findUnique({
        where: { id },
        include: {
            items: {
                include: {
                    product: true
                }
            }
        }
    });
};
