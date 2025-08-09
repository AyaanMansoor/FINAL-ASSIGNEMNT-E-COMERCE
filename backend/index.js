import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
// Routes
import blogRoutes from './routes/blogRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;
// MongoDB connection
const dbConnection = async()=>{
    try{
    await mongoose.connect(MONGODB_URI)
    console.log("db connected sucessfully")

    }
    catch(error){
        console.log(error)
    }
}

dbConnection()

 
app.use('/blogs', blogRoutes);
app.use('/auth', authRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
