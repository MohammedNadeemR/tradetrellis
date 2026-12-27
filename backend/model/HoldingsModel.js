const { model } = require("mongoose");
const { HoldingSchema } = require("../schemas/HoldingSchema");

const HoldingsMModel = model("Holding", HoldingSchema);

module.exports = { HoldingsMModel };