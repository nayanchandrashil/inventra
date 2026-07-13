import express from "express";
import cors from "cors";
import staffRoutes from "./src/routes/staff_routes.js";
import categoryRoutes from "./src/routes/category_routes.js";
import supplierRoutes from "./src/routes/supplier_routes.js";
import productRoutes from "./src/routes/product_routes.js";
import salesRoutes from "./src/routes/sales_routes.js";
import analyticRoutes from "./src/routes/analytic_routes.js";
import authRoutes from "./src/routes/auth_route.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/staff", staffRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/suppliers", supplierRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/sales", salesRoutes);
app.use("/api/v1/analytics", analyticRoutes);
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Inventra backend is running perfectly!",
    timestamp: new Date(),
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});

export default app;
