const { Schema } = require("mongoose");
const positionschemas = new Schema({
  product: String,
  instrument: String,
  qty: Number,
  avg: Number,
  ltp: Number,
  pnl: Number,
  chg: Number,
});
module.exports = { positionschemas };
