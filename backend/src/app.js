const express = require("express");
require("dotenv").config();
const productRoutes = require("./routes/product.routes");
const paymentRoutes = require("./routes/payment.routes");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/products", productRoutes); // ProductRoutes
app.use("/api/payments", paymentRoutes); // PaymentRoutes


module.exports = app;