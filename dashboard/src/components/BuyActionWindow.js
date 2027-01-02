import React, { useState, useContext, useEffect } from "react";
import GeneralContext from "./GeneralContext";
import { Link } from "react-router-dom";
import "./BuyActionWindow.css";
import axios from "axios";
function BuyActionWindow({ uid }) {
  const [stockQty, setstockQty] = useState(1);
  const [stockPrice, setstockPrice] = useState(0.0);
  const generalContext = useContext(GeneralContext);
  const handleBuyClick = async (event) => {
    console.log(event.target);
    // Sending POST request to /new order Or backend.
    await axios.post("http://localhost:3002/newOrder", {
      name: uid,
      qty: stockQty,
      price: stockPrice,
      mode: "Buy",
    });
    await axios.patch("http://localhost:3002/updateHolding", {
      name: uid,
      qty: stockQty,
      price: stockPrice,
      mode: "Buy",
    });
    generalContext.refreshHoldings(); //generalContext.refreshHoldings(); Calls the function in GeneralContextProvider,which increments the holding refresh state by 1.
    generalContext.closeBuyWindow();
  };

  // const updateHoldings = async (uid) => {
  //   let allHoldings = HoldingsModel.find({ uid });
  // };
  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };
  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              value={stockQty}
              onChange={(event) => {
                setstockQty(event.target.value);
              }}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(event) => {
                setstockPrice(event.target.value);
              }}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <Link className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </Link>
          <Link className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BuyActionWindow;
