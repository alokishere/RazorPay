const express = require("express");
const router = express.Router();

const { createOrder, verifyPayment } = require("../controllers/payment.controller"); // PaymentController.createOrder

router.post("/create-order", createOrder); // PaymentController.createOrder
router.post("/verify", verifyPayment); // PaymentController.verifyPayment

module.exports = router