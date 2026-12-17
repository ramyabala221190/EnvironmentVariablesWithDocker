import express from 'express';
import cors from 'cors';

const app=express();

app.use(cors());

app.get('/',(req,res,next)=>{
    res.status(200).json({message:`Node Application Server  running on port ${process.env.PORT}`});
})

app.listen(process.env.PORT,()=>{
    console.log(`Server listening on port ${process.env.PORT}`);
})