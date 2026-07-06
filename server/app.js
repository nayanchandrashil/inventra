import express from "express";
import cors from "cors";
import staffRoutes from "./src/routes/staff_routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/v1/staff", staffRoutes);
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
