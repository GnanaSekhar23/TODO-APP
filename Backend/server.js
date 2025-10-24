import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import cors from "cors";
import { connectDB } from './config/db.js';
import todoRoutes from './routes/todo.route.js'
import { fileURLToPath } from "url";
const PORT = process.env.PORT || 5000;

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/todos", todoRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "..", "Frontend", "vite-project", "dist")));
    app.get(/^(?!\/api).*/, (req, res) => {
        res.sendFile(path.join(__dirname, "..", "Frontend", "vite-project", "dist", "index.html"));
    });


}

app.listen(PORT, () => {
    connectDB();
    console.log("App started on http://localhost:5000");
});

