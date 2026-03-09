const express = require("express");
const QRModel = require("../models/QRCode");

const router = express.Router();

router.get("/r/:id", async (req,res)=>{

 const qr = await QRModel.findOne({ shortId: req.params.id });

 if(!qr){
  return res.send("Invalid QR");
 }

 qr.scanCount += 1;

 await qr.save();

 res.redirect(qr.text);

});

module.exports = router;