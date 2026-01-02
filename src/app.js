const express = require("express")


const app = express()


app.use("/test", (req, res)=>{
    res.send("response handler")

})
app.get('/', (req, res) => {
  res.send('server is up')
})

// app.get("/app" , function(req , res){
//     res.send("app route")
// } )


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})