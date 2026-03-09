const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const router = express.Router();

/* SIGNUP */
router.post("/signup", async (req,res)=>{

 const {email,password} = req.body;

 if(!email || !password){
  return res.send("Email and password required");
 }

 const existingUser = await User.findOne({email});

 if(existingUser){
  return res.send("User already exists");
 }

 const hashedPassword = await bcrypt.hash(password,10);

 await User.create({
  email,
  password: hashedPassword
 });

 res.redirect("/login");

});

/* LOGIN */
router.post("/login", async (req,res)=>{

 const {email,password} = req.body;

 const user = await User.findOne({email});

 if(!user){
  return res.send("User not found");
 }

 const validPassword = await bcrypt.compare(password,user.password);

 if(!validPassword){
  return res.send("Invalid password");
 }

 const token = jwt.sign(
  {id:user._id},
  process.env.JWT_SECRET,
  {expiresIn:"7d"}
 );

 res.cookie("token",token,{
  httpOnly:true
 });

 res.redirect("/api/qr/dashboard");

});

/* LOGOUT */
router.get("/logout",(req,res)=>{

 res.clearCookie("token");

 res.redirect("/login");

});

module.exports = router;