import express from "express"
import path from "path"
import fileUpload from "express-fileupload"
import { fileURLToPath } from "url";


import connectDB from "./src/config/db.js"

import productRoutes from "./src/routes/productRoutes.js"
import userRoutes from "./src/routes/userRoutes.js"


const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)



const app = express()

connectDB()

app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))



app.use("/api/product" , productRoutes)
app.use("/api/user" , userRoutes)

// Frontend is served by the same Express server as the API (port 6000).
app.use(express.static(path.resolve(__dirname, "frontend")))
app.get("*path", (req, res, next) => {
    if (req.path.startsWith("/api/") || req.path.startsWith("/uploads/")) return next()
    res.sendFile(path.resolve(__dirname, "frontend", "index.html"))
})


const PORT = 6000

app.listen(PORT, ()=>{
    console.log("Сервер успешно запущен на порту: " + PORT);
    
})

