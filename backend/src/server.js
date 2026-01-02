import express from 'express';
import cors from 'cors';
import taskRoute from './routes/taskRouters.js';
import dotenv from 'dotenv';
import { connectDB } from "./config/db.js";
dotenv.config({ path: "./.env" })

const PORT = process.env.PORT || 5001;

const app = express();

// CORS middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());

app.use("/api/tasks", taskRoute)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log('server bat dau chay tren cong ${PORT}');
    });
});


