const express = require("express")

const app = express()
const productsRouter = require("./routes/productsRouter.js")

app.use("/api/products",productsRouter)
app.use((req,res)=>{
    res.status(404).send("Page Not Found")
})
const port = 3000
app.listen(port,()=>{
    console.log(`the server is running on http://localhost:${port}`)
})
