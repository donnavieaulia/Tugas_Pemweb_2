import { Router } from 'express';
import { listProducts, showProduct, createProduct } from '../controllers/productController.js';

const productRouter = Router();

productRouter.route('/')
  .get(listProducts)
  .post(createProduct);

productRouter.get('/:id', showProduct);

export default productRouter;
