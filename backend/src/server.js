import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import healthRoutes from "./routes/health.routes.js";
import prisma from "./config/database.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to NetGuard IDS API",
    version: "1.0.0",
  });
});

app.use("/api/health", healthRoutes);

const server = app.listen(PORT, "127.0.0.1", () => {
  console.log(`NetGuard API running on http://127.0.0.1:${PORT}`);
});

const shutdown = async () => {
  console.log("Shutting down NetGuard IDS...");

  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);