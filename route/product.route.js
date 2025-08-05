import { Router } from "express";
import auth from "../middleware/auth.js";
import { createProductController, deleteProductDetails, getProductDetails,getProductByCategory, getProductByCategoryAndSubCategory ,getProductController, updateProductDetails, searchProduct } from "../controllers/product.controller.js";
import { admin } from "../middleware/Admin.js";
import { vendor } from "../middleware/vendor.js";

const productRouter = Router();

productRouter.post("/create", auth, vendor, createProductController);
productRouter.post("/get", getProductController);
productRouter.post("/get-product-by-category", getProductByCategory);
productRouter.post("/get-product-by-category-and-subCategory", getProductByCategoryAndSubCategory);
productRouter.post("/get-product-details", getProductDetails); 

//update product
productRouter.put("/update-product-details", auth, vendor, updateProductDetails);
//delete product
productRouter.delete("/delete-product", auth, admin, deleteProductDetails);
//search product
productRouter.post("/search-product", searchProduct);

export default productRouter;                
