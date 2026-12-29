import { Router } from 'express';
import {
  listProducts,
  showProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';

const productRouter = Router();

productRouter.route('/')
  .get(listProducts)
  .post(createProduct)
  .put(updateProduct)
  .delete(deleteProduct);

productRouter.route('/:id')
  .get(showProduct)
  .put(updateProduct)
  .delete(deleteProduct);

export default productRouter;
