import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import newsletterRoutes from "./routes/newsletter.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/newsletter", newsletterRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
