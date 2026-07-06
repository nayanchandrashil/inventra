import "dotenv/config";
import app from "./app.js";
import prisma from "./src/prisma_client.js";

const PORT = process.env.PORT || 5000;

const startServer = () => {
  try {
    const server = app.listen(PORT, () => {
      console.log(`INVENTRA SERVER IS LIVE ON PORT: ${PORT}`);
    });

    const gracefulShutdown = async () => {
      console.log("\n Shutting down gracefully...");

      try {
        await prisma.$disconnect();
        console.log("Database connection closed successfully.");
        server.close(() => {
          console.log("HTTP server closed.");
          process.exit(0);
        });
      } catch (error) {
        console.error("Error during database disconnection:", error);
        process.exit(1);
      }
    };

    process.on("SIGINT", gracefulShutdown);
    process.on("SIGTERM", gracefulShutdown);
  } catch (error) {
    console.error("Failed to start the server:", error);
    process.exit(1);
  }
};

startServer();
