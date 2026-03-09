const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const qrRoutes = require("./routes/qr");
const redirectRoutes = require("./routes/redirect");


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", "./views");

app.get("/signup", (req,res)=>{
 res.render("signup");
});

app.get("/login", (req,res)=>{
 res.render("login");
});

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.use("/api/auth",authRoutes);
app.use("/api/qr",qrRoutes);
app.use("/",redirectRoutes);
app.get("/", (req,res)=>{
 res.render("login");
});

app.listen(3000,()=>{
 console.log("Server running on port 3000");
});