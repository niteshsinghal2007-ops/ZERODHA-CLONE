const { Model } = require("mongoose");

const OrdersSchema = require("../Schema/OrdersSchema");

const OrdersModel = Model("order", "OrdersSchema");

module.exports = { OrdersModel };
