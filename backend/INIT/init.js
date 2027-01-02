require("dotenv").config({
  path: require("path").join(__dirname, "../.env"),
});
// console.log(process.env.MONGODB_URL ? "URL loaded" : "URL missing");
const uri = process.env.MONGODB_URL;
const mongoose = require("mongoose");
async function main() {
  await mongoose.connect(uri);
}
main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => console.log(err.error));

const { HoldingsData } = require("./HoldingsData");
const { HoldingsModel } = require("../model//HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { PositionsData } = require("./PositionsData");

const initDb = async () => {
  await HoldingsModel.deleteMany({});
  await PositionsModel.deleteMany({});
  await HoldingsModel.insertMany(HoldingsData);
  await PositionsModel.insertMany(PositionsData);
  console.log("data  initialised");
};
initDb()
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
