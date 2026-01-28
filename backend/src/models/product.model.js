const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    price: {
        amount: {
            type: Number,
            min: 1
        },
        currency: {
            type: String,
            default: "INR",
            enum:["INR", "USD"]
        }
    },
    description: String,
    image: String,
    category: String
});


const ProductModel = mongoose.model("Product", productSchema);


module.exports = ProductModel;
