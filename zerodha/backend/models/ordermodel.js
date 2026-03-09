const { model } = require("mongoose");
const { orderschemas } = require("../schemas/orderschemas");

const ordermodel = new model("orders", orderschemas);
module.exports = { ordermodel };
