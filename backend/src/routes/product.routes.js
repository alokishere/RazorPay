const express = require("express");
const router = express.Router();

const { createProduct } = require("../controllers/product.controller"); // ProductController.createProduct
const { getItem } = require("../controllers/product.controller"); // ProductController.getItem

router.post("/", createProduct); // ProductController.createProduct
router.get("/get-item", getItem);


module.exports = router;
