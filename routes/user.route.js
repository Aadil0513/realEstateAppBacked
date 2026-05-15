  import express from "express"
import { deleteUser, getUser, getUsers, updateUser,savePost , profilePosts } from "../controllers/user.controller.js"

import { verifyToken  } from "../middleware/verifyToken.js"

const router = express.Router()


 
router.get("/", getUsers)
// router.get("/search/:id",verifyToken, getUser) 
router.put("/:id",verifyToken, updateUser)
router.post("/:id",verifyToken, deleteUser)
router.post("/save",verifyToken, savePost)
router.get("/profilePosts",verifyToken, profilePosts)
 
// authRoute.post("/signup" , signupController) 




export default router