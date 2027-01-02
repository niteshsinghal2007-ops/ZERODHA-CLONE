require("dotenv").config();

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const mongoose = require("mongoose");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3002;
const uri = process.env.MONGODB_URL;

app.listen(PORT, () => {
  console.log(`app is listening at port : ${PORT}`);
});
app.use(express.json());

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

// Create a new order
app.post("/newOrder", async (req, res) => {
  console.log("re.body = ", req.body);
  let { name, qty, price, mode } = req.body;
  // await OrdersModel.deleteMany({});
  let result = await OrdersModel.insertOne({
    name,
    qty,
    price,
    mode,
  });
  console.log("result = ", result);
  res.send("Order successsful");
});
// New sell order creation
app.post("/sellItem", async (req, res) => {
  console.log("req.body = ", req.body);
  let { name, qty, price, mode } = req.body;
  // await OrdersModel.deleteMany({});
  let result = await OrdersModel.insertOne({
    name,
    qty,
    price,
    mode,
  });
  console.log("result = ", result);
  res.send("Order successsful");
});
