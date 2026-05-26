// models/Product.js

import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {

        productId: {
            type: String,
            required: true,
            unique: true
        },
        name: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        oldPrice: Number,

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category"
        },

        brand: String,
        images: [String],
        rating: {
            type: Number,
            default: 0
        },
        numReviews: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Product", productSchema);