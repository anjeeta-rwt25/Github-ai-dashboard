import "dotenv/config";
import cors from "cors";
import express from "express";
import aiRouter from "./src/routes/ai.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/ai", aiRouter);

app.listen(5000, () => console.log("Server running on port 5000"));
