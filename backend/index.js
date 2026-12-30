require("dotenv").config();

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const mongoose = require("mongoose");
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGODB_URL;

app.listen(PORT, () => {
  console.log(`app is listening at port : ${PORT}`);
});
async function main() {
  await mongoose.connect(uri);
}
main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => console.log(err));

const cors = require("cors");
app.use(cors());

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});
