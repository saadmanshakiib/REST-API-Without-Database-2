require("dotenv").config();
const app = require("./app");
const productRouter = require("./Routes/product.router");

app.use(productRouter);

// app.use((req,res,next)=>{
//     res.sendStatus(404).json({
//         message : "Error Finding Page",
//         tips : "Try another end point"
//     })
// })

// app.use((err,req,res,next)=>{
//     res.sendStatus(500).json({
//         message : "Server Error ",
//         tips : "Focus on backend"
//     })
// })


const port = process.env.PORT || 2000;
app.listen(port,()=>{
    console.log(`Server is running at ${port}`);
});

module.exports = app;