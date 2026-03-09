const mongoose = require("mongoose");

const qrSchema = new mongoose.Schema({

 text: String,
 type: String,

 shortId: String,

 scanCount: {
  type: Number,
  default: 0
 },

 expiryDate: Date,

 password: String,

 oneTime: Boolean,

 used: {
  type: Boolean,
  default: false
 }

}, { timestamps: true });

module.exports = mongoose.model("QRCode", qrSchema);