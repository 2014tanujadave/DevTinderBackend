const express = require("express");
const app = express();

app.use("/test",(req,res)=>{
    res.send("My Test router is working here");
})

app.use("/",(req,res)=>{
    res.send("My first app is running")
})

app.listen(2000,()=>{
    console.log("server is runing in port 2000")
})