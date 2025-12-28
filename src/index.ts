import {httpServerHandler} from 'cloudflare:node'
import express, { Request, Response } from 'express'
const app=express()
const PORT=3000;


app.get('/',(req:Request,res:Response)=>{
    res.json({
        message:"hello from home route"
    })
})

app.get('/cloudflare',(req:Request,res:Response)=>{
        res.json({
                message:"working on cloudflare deployment"
        })})
app.get('/hi',(req:Request,res:Response)=>{
        res.json({
                message:"hi"
        })})


app.listen(PORT,()=>console.log("App is running at Port ",PORT));
export default httpServerHandler({ port: PORT });
