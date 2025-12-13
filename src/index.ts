import express, { Request, Response } from 'express'
const app=express()
const PORT=3000;

app.get('/',(req:Request,res:Response)=>{
    res.json({
        message:"hello from home route"
    })
})


app.listen(PORT,()=>console.log("App is running at Port ",PORT));