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
