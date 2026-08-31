require('dotenv').config();
const express=require('express'); const cors=require('cors'); const connectDB=require('./config/db');
const authRoutes=require('./routes/authRoutes'); const taskRoutes=require('./routes/taskRoutes');
const app=express(); app.use(cors()); app.use(express.json());
app.get('/',(req,res)=>res.json({message:'Week 3 Todo API'})); app.use('/api/auth',authRoutes); app.use('/api/tasks',taskRoutes);
connectDB().then(()=>app.listen(process.env.PORT||5001,()=>console.log(`Server running on ${process.env.PORT||5001}`))).catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1)});
