import express from "express"
import morgan from "morgan"

const app = express()
app.use(morgan("dev"))

app.get("/", (req , res)=>{
    res.send("This is clay-server-images:v2 running... V:2")
})

export default app

// use this command for windows
//  docker run -p 8080:3000 -e CHOKIDAR_USEPOLLING=true -v  "${PWD}/src:/app/src" clay-server:v2


