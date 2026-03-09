const { Schema } = require("mongoose");
const orderschemas = new Schema({
  Time: "2023-05-09 13:39:12",
  Type: String,
  Instrument: String,
  Product: String,
  Qty: String,
  LTP: Number,
  Price: Number,
  Status: String,
});
module.exports = { orderschemas };
