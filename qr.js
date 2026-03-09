const express = require("express");
const QRCode = require("qrcode");
const QRModel = require("../models/QRCode");

const router = express.Router();

/* GENERATE QR */
router.post("/generate", async (req,res)=>{

 const {type,text,email,phone,ssid,password,name} = req.body;

 let qrData = "";

 if(type === "url"){
  qrData = text;
 }

 else if(type === "text"){
  qrData = text;
 }

 else if(type === "email"){
  qrData = `mailto:${email}`;
 }

 else if(type === "phone"){
  qrData = `tel:${phone}`;
 }

 else if(type === "wifi"){
  qrData = `WIFI:T:WPA;S:${ssid};P:${password};;`;
 }

 else if(type === "contact"){
  qrData = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL:${phone}
EMAIL:${email}
END:VCARD`;
 }

 const qrImage = await QRCode.toDataURL(qrData);

 await QRModel.create({
  text: qrData,
  type
 });

 const qrs = await QRModel.find();

 res.render("dashboard",{ qrs, qrImage });

});

/* DASHBOARD */
router.get("/dashboard", async (req,res)=>{

 const qrs = await QRModel.find();

 res.render("dashboard",{ qrs, qrImage:null });

});

/* DELETE QR */
router.post("/delete/:id", async (req,res)=>{

 await QRModel.findByIdAndDelete(req.params.id);

 res.redirect("/api/qr/dashboard");

});


module.exports = router;
