// src/routes/productRoutes.js
import express from "express";
import ProductController from "../controllers/productController.js";

const router = express.Router();

router.post("/", ProductController.create);
router.get("/", ProductController.list);
router.get("/:id", ProductController.getOne);
router.put("/:id", ProductController.update);
router.delete("/:id", ProductController.remove);

export default router;
