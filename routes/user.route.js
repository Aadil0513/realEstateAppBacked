 import express from "express"
import { signupController , loginController } from "../Controllers/authControoler.js";


const router = express.Router()



router.post("/register" , (req , res)=>{
    console.log("router is working!")

})

// authRoute.post("/signup" , signupController) 




export default router