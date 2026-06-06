import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";

import corsOptions from "./config/cors.config.js";
import limiter from "./middlewares/rateLimit.middleware.js"
import errorHandler from "./middlewares/error.middleware.js";
import notFound from "./middlewares/notFound.middleware.js";

import freeJobRouter from "./modules/jobs/jobs.routes.js";
import prisma from "./config/db.js";

dotenv.config();
const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors(corsOptions));
app.use(limiter);

// Utility Middlewares
app.use(morgan("combined"));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


// Health Check Routes
app.get("/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            message: "Server Healthy ✅",
            database: "connected",
            uptime: process.uptime(),
            timestamp: new Date(),
        });
    } catch {
        res.status(503).json({
            success: false,
            message: "Server running but database unavailable",
            database: "disconnected",
            uptime: process.uptime(),
            timestamp: new Date(),
        });
    }
})

// API Routes
app.use("/api/v1/jobs", freeJobRouter);

// Not Found Middleware
app.use(notFound);

// Error Handling Middleware
app.use(errorHandler);

export default app;