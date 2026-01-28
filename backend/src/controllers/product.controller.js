const ProductModel = require("../models/product.model");


async function createProduct(req, res) {
    const { name, price : { amount, currency }, description, image, category } = req.body;
    try {
        const product = await ProductModel.create({ name, price : { amount, currency }, description, image, category });
        return res.status(201).json({
            message: "Product created successfully",
            product
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to create product",
            error: error.message
        });
    }
}

async function getItem(req, res) {
    try {
        const product = await ProductModel.find();
        return res.status(200).json({
            message: "Product fetched successfully",
            product
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch product",
            error: error.message
        });
    }
}

module.exports = {
    createProduct,
    getItem
}
