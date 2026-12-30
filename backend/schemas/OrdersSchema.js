const { Schema } = require("mongoose");

const OrdersSchema = new Schema({
  name: String,
  qty: Number,
  price: number,
  mode: String,
});

module.exports = { OrdersSchema };
