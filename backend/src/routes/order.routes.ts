import { Router } from 'express';
import { createOrder, getOrders, getOrderById, exportOrdersCsv } from '../controllers/order.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     AdminToken:
 *       type: apiKey
 *       in: header
 *       name: x-admin-token
 *   schemas:
 *     Order:
 *       type: object
 *       required:
 *         - customerName
 *         - phone
 *         - productName
 *         - quantity
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the order
 *         customerName:
 *           type: string
 *           description: Name of the customer
 *         phone:
 *           type: string
 *           description: Phone number of the customer
 *         productName:
 *           type: string
 *           description: Name of the wine product
 *         quantity:
 *           type: integer
 *           description: Quantity of bottles
 *         note:
 *           type: string
 *           description: Optional note
 *         status:
 *           type: string
 *           enum: [NEW, CONFIRMED, SHIPPED]
 *           default: NEW
 *         createdAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customerName
 *               - phone
 *               - productName
 *               - quantity
 *             properties:
 *               customerName:
 *                 type: string
 *               phone:
 *                 type: string
 *               productName:
 *                 type: string
 *               quantity:
 *                 type: integer
 *               note:
 *                 type: string
 *     responses:
 *       201:
 *         description: The order was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       500:
 *         description: Some server error
 *   get:
 *     summary: Returns the list of all orders (Admin only)
 *     tags: [Orders]
 *     security:
 *       - AdminToken: []
 *     responses:
 *       200:
 *         description: The list of the orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 *       401:
 *         description: Missing authentication token
 *       403:
 *         description: Invalid authentication token
 */

/**
 * @swagger
 * /orders/export:
 *   get:
 *     summary: Export orders to CSV (Admin only)
 *     tags: [Orders]
 *     security:
 *       - AdminToken: []
 *     responses:
 *       200:
 *         description: CSV file downloading
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *               format: binary
 *       401:
 *         description: Missing authentication token
 *       403:
 *         description: Invalid authentication token
 */

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get the order by id
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The order id
 *     responses:
 *       200:
 *         description: The order description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       404:
 *         description: The order was not found
 */

router.post('/', createOrder);
router.get('/export', authMiddleware, exportOrdersCsv); // Specific path before param path
router.get('/', authMiddleware, getOrders);
router.get('/:id', getOrderById);

export default router;
