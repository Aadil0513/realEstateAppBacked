import bcrypt, { hash } from "bcryptjs";
import prisma from "../lib/prisma.js";

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();

    return res.status(200).json(users);
    // console.log("its work")
  } catch (error) {
    res.status(500).json({
      message: "failed to get users",
    });
  }
};

export const getUser = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    return res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: "failed to get user",
    });
  }
};

export const updateUser = async (req, res) => {
  const id = req.params.id;
  const tokenUserID = req.userId;
  const {password,avatar, ...inputs} = req.body

  const body = req.body;
  if (id !== tokenUserID) {
      return res.status(401).json({
          message: "Not Authorize",
        });
    }
    const updatePassword = null

  try {

    if(password){

        const updatePassword = await bcrypt.hash(password, 10)


    }
    const updateUser = await prisma.user.update({
      where: { id },
      data: {
        ...inputs ,
        ...(updatePassword  && {password:updatePassword}),
        ...(avatar  && {avatar})
      },
    });

    console.log("updated user", updateUser);

    res.status(200).json(updateUser);
  } catch (error) {
    res.status(500).json({
      message: "failed to update user",
    });
  }
};

export const deleteUser = async (req, res) => {

  const id = req.params.id;
  const tokenUserID = req.userId;

   if (id !== tokenUserID) {
      return res.status(401).json({
          message: "Not Authorize",
        });
    }

  try {

    await prisma.user.delete({
        where : {id}
    })

    res.status(200).json({message: "user deleted!"})
    
  } catch (error) {
    res.status(500).json({
      message: "failed to delete  user",
    });
  }
};


 

export const savedPost = async (req, res) => {

    const postId = req.body.postId
    const tokenUserId = req.userId
 

  try {

    const savedPost = await prisma.savedPost.findUnique({
        where :{
            userId_postId:{
                userId:tokenUserId,
                postId
            }
        }
    })

    if(savedPost){

        await prisma.savedPost.delete({

            where:{
                id:savedPost.id ,
            }
        })

        res.status(200).json({
        message : "Post removed from saved list" 
    })
    }
    else{

        await prisma.savedPost.create({

            data :{
                userId: tokenUserId,
                postId
            }


        })

        res.status(200).json({
        message : "Post saved" 
    })
    }

    



   
    
  } catch (error) {
    res.status(500).json({
      message: "failed to delete  user",
    });
  }
};


  


export const profilePosts = async (req, res) => {
  const tokenUserId = req.params.userId
  try {
    const userPost = await prisma.post .findUnique({
      where: { userId:tokenUserId},
      include:{
        post:true
      }
    });

    const savedPosts= saved .map(item=>item.post)

    return res.status(200).json({userPosts,savedPosts });
  } catch (error) {
    res.status(500).json({
      message: "failed to get profile posts",
    });
  }
};
