import { Schema } from "mongoose";
const holdingschemas = new Schema({
  instrument: String,
  qty: Number,
  avgCost: Number,
  ltp: Number,
  curVal: Number,
  pnl: Number,
  netChg: Number,
  dayChg: Number,
});
module.exports = { holdingschemas };
