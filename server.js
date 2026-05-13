import express from "express"
import "dotenv/config"
import mongoose from "mongoose"
import Authrouter from "./routes/auth.route.js"


const app = express()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT ||  300

// console.log("PORT", PORT)

// body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors());


console.log("hello2");


app.use("/api/auth"  , Authrouter)


app.listen(PORT , console.log(`http://localhost:${PORT}`))