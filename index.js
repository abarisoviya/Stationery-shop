const express=require('express')
const PORT=3000;

const app=express();
app.use(express.json())//parse json

    app.get("/", (req,res) => {
    res.json("hello world","welcome to the world")
    })
app.listen(PORT, ()=> {
    console.log(`success, running in http://localhost:${PORT}`)
})


