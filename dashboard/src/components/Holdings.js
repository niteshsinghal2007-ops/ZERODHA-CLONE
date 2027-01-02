import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
const Holdings = () => {
  let generalContext = useContext(GeneralContext);
  let [holdings, setholdings] = useState([]);
  // console.log("holdings is rendered ", holdings);
  useEffect(() => {
    axios.get("http://localhost:3002/allHoldings").then((res) => {
      console.log(" Holdings API Gold");
      setholdings(res.data);
      // console.log("holdings inside useeffect ", holdings);
    });
  }, [generalContext.isHoldingRefreshed]); // General Context.refresh holdings is the dependency which will always get change by generalcontext.Js each time of updation and When this dependency will change, the API call will Run again on re render the whole holding page. But when the dependency becomes constant, it doesn't run the api call again.
  return (
    <>
      <h3 className="title">Holdings ({holdings.length})</h3>
      {/* React cant render objects or array of obejects directly but can render strings ,numbers etc.so use .map */}

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>
                Avg. cost <br />
                (cost at which stocks were bought)
              </th>
              <th>LTP(Latest price)</th>
              <th>Cur. val of my purchased stocks</th>
              <th>P&L</th>
              <th>
                Net chg.(Percentage change in the current stock price compared
                to your average buying price.)
              </th>
              <th>
                Day chg.(- Percentage change in the current stock price compared
                to the previous day's closing price.)
              </th>
            </tr>
          </thead>
          {holdings.map((stock, index) => {
            const currValue = stock.price * stock.qty;
            const avg =
              (stock.qty * stock.price + stock.qty * stock.avg) /
              (stock.qty + Number(stock.qty));
            const isProfit = currValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";
            return (
              <tr>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{currValue.toFixed(3)}</td>
                <td className={profClass}>
                  {(currValue - stock.avg * stock.qty).toFixed(3)}
                </td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
    </>
  );
};

export default Holdings;
