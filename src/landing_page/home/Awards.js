import React from "react";
function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 cols-sm-12">
          <img src="media/images/largestBroker.svg" alt="Awards" />
        </div>
        <div className="col-6 mt-5">
          <h1>Largest stock broker in India</h1>

          <p className="mb-5">
            2+ million Zerodha clients contribute to over 15% of all volumes in
            India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6 p-4">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6 p-4">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Government Securities</li>
              </ul>
            </div>
            <img
              style={{ width: "90%" }}
              src="media/images/presslogos.png"
              alt="Awards"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
