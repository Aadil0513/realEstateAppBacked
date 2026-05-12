import express from "express"
import mongoose from "mongoose"



const app = express()

const PORT = process.env.PORT ||  300

// body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors());



// const URI = process.env.URI

// console.log(URI)
// mongoose.connect(URI)
// .then(()=>console.log("mongoDb connected successfully"))
// .catch((error)=>{
//     console.log("error" , error)
// })


app.listen(PORT , console.log(`http://localhost:${PORT}`))