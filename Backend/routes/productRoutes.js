import express from "express";
import products from "../data/products.js";

const router = express.Router();

// GET all products
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        totalProducts: products.length,
        products,
    });
});

// GET single product
router.get("/:id", (req, res) => {
    const product = products.find(
        (p) => p.id === parseInt(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found",
        });
    }

    res.status(200).json({
        success: true,
        product,
    });
});

export default router;