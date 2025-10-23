import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import cors from "cors";
import { connectDB } from './config/db.js';
import todoRoutes from './routes/todo.route.js'
const PORT = process.env.PORT || 5000;


dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/todos", todoRoutes);

const __dirname = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "Frontend", "vite-project", "dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "Frontend", "vite-project", "dist", "index.html"));
  });
}

app.listen(PORT, ()=>{
    connectDB();
    console.log("App started on http://localhost:5000");
});

