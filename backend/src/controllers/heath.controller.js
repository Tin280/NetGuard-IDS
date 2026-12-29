import prisma from "../config/database.js";

export const checkHealth = async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({ 
            success: true,
            application: "NetGuard-IDS",
            status: "Healthy",
            database: "Connected",
            timestamp: new Date().toISOString(),
         });
    }
    catch (error) {
        console.error("Health check failed:", error.message);
        return res.status(500).json({
            success: false,
            application: "NetGuard-IDS",
            status: "Degraded",
            database: "Disconnected",
            timestamp: new Date().toISOString(),
        });
    }
};