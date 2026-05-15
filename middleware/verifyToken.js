import jwt from "jsonwebtoken"


export const verifyToken = (req, res , next)=>{

try {

    const token = req.cookies.token;
    
      if (!token) {
        return res.status(401).json({
          message: "Not Authenticated!",
        });
      }
    
    jwt.verify(token,process.env.JWT_SECRET_KEY, async (err, payload)=>{
       
        if(err) return res.status(403).json({
            message: "token is not Valid"
        })
    
        if(!payload.isAdmin)return res.status(403).json({
            message: "not authorized!"
        })

        req.userId = payload.id

        next()
    
    })
    
  
    
} catch (error) {

    return res.status(500).json({
        message : error.message || "something went wrong!"
    })
    
}

}