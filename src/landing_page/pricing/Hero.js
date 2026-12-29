import React from "react";

function Hero() {
  return (
    <div className="container mt-5">
      <div className="row text-center mb-5">
        <h2>Charges</h2>
        <p className="text-muted fs-4">List of all charges and taxes</p>
      </div>
      <div className="row">
        <div className="col p-3 text-center">
          <img
            src="../media/images/pricing0.svg"
            style={{ width: "60%" }}
            alt=""
          />
          <h2>Free equity delivery</h2>
          <p>
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col p-3 text-center">
          <img
            src="../media/images/intradayTrades.svg"
            style={{ width: "60%" }}
            alt=""
          />
          <h2>Intraday and F&O trades</h2>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col p-3  text-center">
          <img
            src="../media/images/pricingEquity.svg"
            style={{ width: "60%" }}
            alt=""
          />
          <h2>Free direct MF</h2>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
