import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import logger from "./config/logger.js";

const PORT = process.env.PORT || 5000;

// Ensure MONGO_URI exists
if (!process.env.MONGO_URI) {
  logger.error("MongoDB URI not provided");
  process.exit(1);
}

// Connect to database
connectDB();

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
