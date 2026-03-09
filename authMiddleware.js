const jwt = require("jsonwebtoken");

module.exports = function(req,res,next){

 const token = req.headers.authorization?.split(" ")[1];

 if(!token){
  return res.redirect("/login");
 }

 try{
  const decoded = jwt.verify(token,process.env.JWT_SECRET);

  req.user = decoded;

  next();

 }catch(err){

  return res.redirect("/login");

 }

};