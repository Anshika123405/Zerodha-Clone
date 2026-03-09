const { model } = require("mongoose");
const { positionschemas } = require("../schemas/positionschemas");
const positionmodel = new model("position", positionschemas);
module.exports = { positionmodel };
