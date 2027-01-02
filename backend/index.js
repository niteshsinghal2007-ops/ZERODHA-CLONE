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
// Update Holding(buy)
app.patch("/updateHolding", async (req, res) => {
  try {
    let { name, qty: buyingQty, price: buyingPrice } = req.body;
    let holding = await HoldingsModel.findOne({ name: name });
    // console.log(holding);
    let previousClose = 100; // dummy value
    if (holding) {
      // console.log("holding exist.");
      let avg =
        (buyingQty * buyingPrice + holding.qty * holding.avg) /
        (holding.qty + Number(buyingQty));
      let net = ((buyingPrice - avg) / avg) * 100;
      let day = ((buyingPrice - previousClose) / previousClose) * 100;
      let result = await HoldingsModel.updateOne(
        { name: name },
        {
          $inc: { qty: Number(buyingQty) },
          $set: {
            avg: avg,
            price: buyingPrice,
            net: net,
            day: day,
          },
        },
      );
    } else {
      // Create  new holding
      // console.log("Holding Does not exist.");
      const avg = (buyingQty * buyingPrice) / Number(buyingQty);
      let result = await HoldingsModel.insertOne({
        name,
        qty: buyingQty,
        price: buyingPrice,
        avg: avg,
        net: ((buyingPrice - avg) / avg) * 100,
        day: ((buyingPrice - previousClose) / previousClose) * 100,
      });
    }
  } catch (err) {
    console.log("err = ", err);
  }
  res.send("Order Updated");
});
// UPdate holdings (sell)
app.patch("/updateHoldingsSell", async (req, res) => {
  const previousClose = 100;
  let { name, qty: sellingQty } = req.body;
  let holding = await HoldingsModel.findOne({ name: name });
  if (holding) {
    if (sellingQty > holding.qty) {
      return res.status(400).send("Insufficient quantity");
    }
    console.log("holding = ", holding);
    let result = await HoldingsModel.updateOne(
      { name: name },
      {
        $inc: { qty: -Number(sellingQty) },
      },
    );
    res.send(" Order updated");
  } else {
    res.send(" You can't sell this holding because you have not bought it");
  }
});
