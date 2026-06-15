
import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import mongoose from 'mongoose';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';


const app = express();

// Database Connection
const connectDB = async () => {
    try {
        // Fail quickly (5s) instead of buffering indefinitely if connection is down
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000, 
        });
        console.log("Database Connected Successfully");
    } catch (error) {
        console.error(`MongoDb Connection Error: ${error.message}`);
        // Optional: uncomment the line below if you want the app to crash when the DB fails
        // process.exit(1); 
    }
};


// Execute Database Connection
await connectDB();


// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173","https://quick-blog-yrxx.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "token"],
    credentials: true
}))
app.use(express.json())


// Routes

app.get("/", (req, res)=>{ res.send("Api is working fine")})
app.use('/api/admin', adminRouter)
app.use('/api/blog/', blogRouter)


export default app;

