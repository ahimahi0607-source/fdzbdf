import { Router } from "express";

import ProductController from "../controllers/ProductController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/" , ProductController.GetAll)
router.post("/create", auth.authUser ,  ProductController.Create);
router.patch("/edit/:id" , auth.authUser, ProductController.editProduct)
router.delete("/delete/:id" , auth.authUser, ProductController.Delete)


export default router;
