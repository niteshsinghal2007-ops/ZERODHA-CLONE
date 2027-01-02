import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import { Link } from "react-router-dom";
import axios from "axios";
function SellActionWindow({ uid }) {
  const generalContext = useContext(GeneralContext);
  const handleCancelClick = (uid) => {
    generalContext.closeSellWindow();
  };
  const [stockQty, setstockQty] = useState(1);
  const [stockPrice, setstockPrice] = useState(0.0);
  const handleSellClick = async () => {
    // Sending POST request to /sellItem or backend.
    await axios.post("http://localhost:3002/sellItem", {
      name: uid,
      qty: stockQty,
      price: stockPrice,
      mode: "Sell",
    });
    await axios.patch("http://localhost:3002/updateHoldingsSell", {
      name: uid,
      qty: stockQty,
      price: stockPrice,
      mode: "Sell",
    });
    generalContext.refreshHoldings();
    generalContext.closeSellWindow();
  };
  return (
    <div className="container">
      <div className="sell-order">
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
          <Link className="btn btn-blue" onClick={handleSellClick}>
            Sell
          </Link>
          <Link className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SellActionWindow;
