import express from "express"
import morgan from "morgan"

const app = express()
app.use(morgan("dev"))

app.get("/", (req , res)=>{
    res.send("This is clay-server-IMGAGE running... V:2")
})

export default app