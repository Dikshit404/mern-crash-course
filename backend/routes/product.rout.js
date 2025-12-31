import express from 'express';

import { getProducts, createProduct, updateProduct, deleteProduct } from '../controllers/product.controller.js';
const router = express.Router();
// GET /api/products - get all products
router.get('/', getProducts);

// POST /api/products - create a product
router.post('/',createProduct);
router.put("/:id",updateProduct);


// DELETE /api/products/:id - delete a product
router.delete('/:id',deleteProduct);
export default router;