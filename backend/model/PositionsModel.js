const { model } = require("mongoose");
const { PositionsSchema } = require("../Schema/PositionsSchema");

const PositionsModel = model("position", PositionsSchema);

module.exports = { PositionsModel };
