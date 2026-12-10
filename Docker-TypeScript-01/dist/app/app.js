import express from "express";
import morgan from "morgan";
const app = express();
app.use(morgan("dev"));
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Carry's Docker-Test Sever is running on port 3000"
    });
});
export default app;
//# sourceMappingURL=app.js.map