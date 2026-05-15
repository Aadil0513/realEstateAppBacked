import express from "express"
import cookieParser from "cookie-parser"
import "dotenv/config"
import mongoose from "mongoose"
import Authroute from "./routes/auth.route.js"
import testRoute from "./routes/test.route.js"
import userRoute from "./routes/user.route.js"
import postRoute from "./routes/post.route.js"
import prisma from "./lib/prisma.js"


const app = express()
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT ||  300

// console.log("PORT", PORT)

// body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors());


async function checkConnection() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully! ✅");
  } catch (e) {
    console.error("Database connection failed! ❌", e);
  }
}

checkConnection();


app.use("/api/auth"  , Authroute)
app.use("/api/users"  , userRoute) 
app.use("/api/posts"  , postRoute)
app.use("/api/test"  , testRoute)


app.listen(PORT , console.log(`http://localhost:${PORT}`))