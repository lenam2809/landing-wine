import express, { Application } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import orderRoutes from './routes/order.routes';

import productRoutes from './routes/product.routes';

const app: Application = express();

app.use(cors());
app.use(express.json());

// Swagger definition
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Wine Landing Page API',
            version: '1.0.0',
            description: 'Simple Order API for Wine Landing Page',
        },
        servers: [
            {
                url: '/api',
            },
        ],
    },
    apis: ['./src/routes/*.ts'], // Path to the API docs
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Routes
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);

export default app;
