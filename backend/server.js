// server.mjs (or set "type": "module" in package.json)

// Import dependencies
import express from "express";
import dotenv from 'dotenv';
import mongoose from "mongoose"
import botRout from "./routes/botRoute.js"
import cors from "cors";

// Create app
const app = express();
dotenv.config()
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json()); // to parse JSON bodies
app.use(cors());


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("database connected successfully")
    }).catch((error) => {
        console.log("error in connecting database", error)
    })

// Routes
app.use("/bot/v1", botRout)


// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
