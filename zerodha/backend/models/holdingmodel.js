const { model } = require("mongoose");
const { holdingschemas } = require("../schemas/holdingschemas");
const holdingmodel = new model("holdings", holdingschemas);
module.exports = { holdingmodel };
