const Product = require("../models/Product");

// Create a new product
const createProduct = async (productData) => {
    const product = await Product.create(productData);
    return product;
};

// Get all products
const getAllProducts = async () => {
    const products = await Product.find().sort({ createdAt: -1 });
    return products;
};

// Get a single product by ID
const getProductById = async (productId) => {
    const product = await Product.findById(productId);

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

// Update a product
const updateProduct = async (productId, updateData) => {
    const product = await Product.findByIdAndUpdate(
        productId,
        updateData,
        {
            new: true,
            runValidators: true,
        }
    );

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

// Delete a product
const deleteProduct = async (productId) => {
    const product = await Product.findByIdAndDelete(productId);

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};