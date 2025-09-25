import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import "./config/instrument.js";
import * as Sentry from "@sentry/node";
import clerkWebhooks from "./controllers/webhooks.js";
import companyRoutes from "./routes/companyRoutes.js";
import connectCloudinary from "./config/cloudinary.js";

// Initilize Express App
const app = express();
dotenv.config();

//MongoDB Connection
await connectDB();
await connectCloudinary();

// Middleware
app.use(cors());
app.use(express.json());

//Routes
app.get("/", (req, res) => {
  res.send("API WORKING!");
});
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post("/webhooks", clerkWebhooks);
app.use("/api/company", companyRoutes);

//Port
const PORT = process.env.PORT || 3000;
Sentry.setupExpressErrorHandler(app);

//Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
