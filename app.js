import express from 'express'
import cors from 'cors'
import schedule from 'node-schedule';

const app=express();
app.use(express.json())
app.use(cors())

const Data=[];

app.post("/",(req,res)=>{
    // for atter 24 hours
    const completionTime24 = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);
    //for start 2 minutes
    const completionTime = new Date(Date.now() + 2 * 60 * 1000);
    Data.push(req.body);
    schedule.scheduleJob(completionTime,()=>{
        Data.pop();
    });

    res.json("Data posted")
})

app.get("/",(req,res)=>{
    res.json({message:"Hello i am running",data:Data})
})
app.listen(3000,()=>{
    console.log("app running at 3000")
})