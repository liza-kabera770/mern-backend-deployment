// src/controllers/productController.js
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";

const ProductController = {
  create: async (req, res, next) => {
    try {
      const { name, description, price, inStock, tags } = req.body;
      if (!name || price === undefined) throw new ApiError(400, "Name and price are required");
      const product = new Product({ name, description, price, inStock, tags });
      await product.save();
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
  },

  list: async (req, res, next) => {
    try {
      // basic pagination & filtering
      const { page = 1, limit = 50, q, minPrice, maxPrice } = req.query;
      const filter = {};
      if (q) filter.$or = [
        { name: new RegExp(q, "i") },
        { description: new RegExp(q, "i") },
        { tags: new RegExp(q, "i") }
      ];
      if (minPrice !== undefined) filter.price = { ...filter.price, $gte: Number(minPrice) };
      if (maxPrice !== undefined) filter.price = { ...filter.price, $lte: Number(maxPrice) };

      const docs = await Product.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit))
        .lean();
      const total = await Product.countDocuments(filter);
      res.json({ data: docs, meta: { total, page: Number(page), limit: Number(limit) } });
    } catch (err) { next(err); }
  },

  getOne: async (req, res, next) => {
    try {
      const product = await Product.findById(req.params.id).lean();
      if (!product) throw new ApiError(404, "Product not found");
      res.json(product);
    } catch (err) { next(err); }
  },

  update: async (req, res, next) => {
    try {
      const updates = req.body;
      updates.updatedAt = Date.now();
      const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).lean();
      if (!product) throw new ApiError(404, "Product not found");
      res.json(product);
    } catch (err) { next(err); }
  },

  remove: async (req, res, next) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id).lean();
      if (!product) throw new ApiError(404, "Product not found");
      res.json({ message: "Deleted", id: product._id });
    } catch (err) { next(err); }
  }
};

export default ProductController;
