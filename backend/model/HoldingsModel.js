const mongoose = require("mongoose");

const { HoldingsSchema } = require("../Schema/HoldingsSchema");

const HoldingsModel = mongoose.model("holding", HoldingsSchema);

module.exports = { HoldingsModel };
