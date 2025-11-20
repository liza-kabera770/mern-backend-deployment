// src/routes/index.js
import express from "express";
import userRoutes from "./userRoutes.js"; // if exists
import productRoutes from "./productRoutes.js";

const router = express.Router();

router.use("/users", userRoutes); // keep if you have it
router.use("/products", productRoutes);

router.get("/", (req, res) => res.json({ message: "API root" }));

export default router;
