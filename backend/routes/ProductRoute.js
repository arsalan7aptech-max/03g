import express from 'express';
import {
    CreateProduct,
    GetProducts,
    DeleteProduct,
    GetProductsById,
    UpdateProduct
} from "../controllers/ProductController.js";
import upload from '../middlewares/upload.js';

const ProductRouter = express.Router();

ProductRouter.post("/product",upload.single('image'), CreateProduct);
ProductRouter.get("/product", GetProducts);
ProductRouter.delete("/product/:id", DeleteProduct);
ProductRouter.get("/product/:id", GetProductsById);
ProductRouter.put("/product/:id",upload.single('image'), UpdateProduct);

export default ProductRouter;