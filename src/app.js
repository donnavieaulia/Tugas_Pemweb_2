import express from 'express';
import productRouter from './routes/productRoutes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());

app.use('/products', productRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
