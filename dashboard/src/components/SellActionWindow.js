import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";
import { Link } from "react-router-dom";
function SellActionWindow() {
  const generalContext = useContext(GeneralContext);
  const handleCancelClick = (uid) => {
    generalContext.closeSellWindow();
  };

  //   const handleSellClick=()=>{

  //   }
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
              //   value={stockQty}
              //   onChange={(event) => {
              //     setstockQty(event.target.value);
              //   }}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              //   onChange={(event) => {
              //     setstockPrice(event.target.value);
              //   }}
              //   value={stockPrice}
            />
          </fieldset>
        </div>
      </div>
      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <Link className="btn btn-blue">Sell</Link>
          <Link className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SellActionWindow;
