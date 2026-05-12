const jwt = require("jsonwebtoken");

function authMiddleware(req,res,next){
    const token = req.header.token;

    const decoded = jwt.verify(token, "company_password");
    const userId = decoded.userId;
    if(userId){
        req.userId = userId;
        next();
    }else{
        res.status(401).json({
            message: "unauthorized"
        })
    }
}

module.exports ={
    authMiddleware: authMiddleware
}