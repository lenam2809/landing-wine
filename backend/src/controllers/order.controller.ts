import { Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import * as orderService from '../services/order.service';
import { Parser } from 'json2csv';

export const createOrder = async (req: Request, res: Response): Promise<void> => {
    try {
        const { customerName, phone, address, note, items } = req.body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            res.status(400).json({ message: 'Order must have at least one item' });
            return;
        }

        const newOrder = await orderService.createOrder({
            customerName,
            phone,
            address,
            note,
            items
        });
        res.status(201).json(newOrder);
    } catch (error: any) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: error.message || 'Internal Server Error' });
    }
};

export const getOrders = async (req: Request, res: Response): Promise<void> => {
    try {
        const orders = await orderService.getAllOrders();
        res.json(orders);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getOrderById = async (req: Request, res: Response): Promise<void> => {
    try {
        const order = await orderService.getOrderById(req.params.id as string);
        if (!order) {
            res.status(404).json({ message: 'Order not found' });
            return;
        }
        res.json(order);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const exportOrdersCsv = async (req: Request, res: Response): Promise<void> => {
    try {
        const orders = await orderService.getAllOrders();

        if (orders.length === 0) {
            res.status(404).json({ message: 'No orders found to export' });
            return;
        }

        const fields = ['id', 'customerName', 'phone', 'productName', 'quantity', 'note', 'status', 'createdAt'];
        const opts = { fields };

        try {
            const parser = new Parser(opts);
            const csv = parser.parse(orders);

            res.header('Content-Type', 'text/csv');
            res.attachment('orders.csv');
            res.send(csv);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Error generating CSV' });
        }

    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
