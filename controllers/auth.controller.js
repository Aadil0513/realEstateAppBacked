import bcrypt from "bcryptjs";
import prisma from "../lib/prisma.js";
import jwt  from "jsonwebtoken"
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    console.log("req", req.body);

    // hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // console.log("password", hashPassword);

    // create a new user  and save to db
    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashPassword,
      },
    });

    // console.log("newuser", newUser);
    return res.status(200).json({
      message: "user successfully created!",
      status: true,
      data: newUser,
    });
  } catch (error) {

    return res.status(500).json({
      message:"failed to create user!" ,
      status : false ,
      data : null

    })
  }
};



export const login = async(req, res) => {

  try {

    const {username , password} = req.body

    // check if user exist 
    const user = await prisma.user.findUnique({
      where:{username}
    })

    console.log("userlogin",user)

    if(!user){
      return res.status(401).json({
        message : "Invalid credientials!"
      })
    }

    // if password correct 
    
    const isPasswordValid = await bcrypt.compare(password , user.password)

    if(!isPasswordValid){
        return res.status(401).json({
        message : "Invalid credientials!"
      })
    }

    const age = 1000*60*60*24 *7

    // console.log(user.id)
     
    // generate to token 
    const token = jwt.sign({
      id:user.id,
      isAdmin : true
    }, process.env.JWT_SECRET_KEY,{
      expiresIn:age
    })

    console.log("token",token)

    // res.setHeader("Set-Cookie","test=" + "myValue").json("success")

    res.cookie("token", token,{
    httpOnly :true,
    //  secure:true,
    maxAge: age
    }).status(200).json({
      message : "login Successful "
    })
    
  } catch (error) {
    return res.status(500).json({
      message:"failed to create user!" ,
      status : false ,
      data : null

    })
  }


};

export const logout = (req, res) => {

  res.clearCookie("token").status(200).json({
    message: "logout   successfully "
  })
};
