
import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import mongoose from 'mongoose';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';


const app = express();
mongoose.connect(process.env.MONGODB_URI)
    .then(()=> console.log("Database Connected Successfully"))
    .catch((error) => console.log(`MongoDb Connection Error : ${error.message}`))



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

