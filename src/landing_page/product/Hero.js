import React from "react";
function Hero() {
  return (
    <div className="container">
      <div
        className="row border-bottom text-center mb-5 mt-5"
        style={{ padding: "100px 20px 100px 20px" }}
      >
        <h1 className="fs-2">Zerodha Products</h1>
        <p className="fs-5">Sleek, modern, and intuitive trading platforms</p>
        <p className="fs-5">
          Check out our{" "}
          <a href="/investmentOfferings">
            investment offerings&nbsp;
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
