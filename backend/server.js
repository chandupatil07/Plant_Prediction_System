import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";

// import predictRouter from "./routes/predict.js";
import recommendRouter from "./routes/recommend.js";
import connectCloudinary from "./config/cloudinary.js";
// import detectRoute from "./routes/detect.js";   // ✅ FIXED
// import decisionRoutes from "./routes/decision.routes.js";
import decisionRoutes from "./routes/decisionRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB + Cloudinary
// connectDB();  // not need for till yet ML 
connectCloudinary();

// Routes
// app.use("/api/predict", predictRouter);
app.use("/api/recommend", recommendRouter);
// npm start  // ✅ FIXED

app.use("/api/crop", predictionRoutes);
// app.use("/api/decision", decisionRoutes);
app.use("/api/decision", decisionRoutes);
// Health check
app.get("/", (req, res) => {
  res.send({ status: "ok", message: "Backend is running" });
});

// Start server
const PORT = process.env.BACKEND_PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
