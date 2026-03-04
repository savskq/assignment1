const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const itemsRoutes = require("./routes/items");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "REST API is running 🚀" });
});

app.use(itemsRoutes);

async function start() {
  const backend = (process.env.DB_BACKEND || "memory").toLowerCase();

  if (backend === "mongo") {
    const mongoUrl =
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017/assigment1";

await mongoose.connect(mongoUrl, {
  serverSelectionTimeoutMS: 3000,
  connectTimeoutMS: 3000,
});
    console.log(`Connected to MongoDB: ${mongoUrl}`);
  } else {
    console.log("Using in-memory backend");
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});