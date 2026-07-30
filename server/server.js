const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const productRoutes = require("./routes/productRoutes");

const connectDB = require("./config/db");





dotenv.config();

connectDB();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://mern-ecommerce-shopmart.vercel.app",
    ],
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/products", productRoutes);

// Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);


app.get("/", (req, res) => {
  res.send("🚀 MERN E-Commerce API is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});