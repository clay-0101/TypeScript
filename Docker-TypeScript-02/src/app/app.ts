import express from "express"

const app = express()

app.get("/", (req , res)=>{
    res.send("This is docker-second-img running... V:2")
})

export default app