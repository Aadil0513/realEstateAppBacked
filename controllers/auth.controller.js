import bcrypt from "bcryptjs"

export const register = async (req , res)=>{ 

    const {name , email , password} = req.body

    console.log("req", req.body)

    const hashPassword = await bcrypt.hash(password , 10)

  console.log("password" ,hashPassword)

} 



export const login = (req , res)=>{ 

}  



export const logout = (req , res)=>{ 

}  