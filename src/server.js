import dotenv from "dotenv"
dotenv.config()
import app from "./app.js"

const port = process.env.PORT || "4000"

app.listen(port,() => {
    console.log(`🚀 Server running on http://localhost:${port}`);
    console.log(`⚡ Test your route at: http://localhost:${port}/api/welcome`);
})