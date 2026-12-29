import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row">
        <p className="mb-5 fs-5 text-center">
          Want to know more about our technology stack? Check out the
          Zerodha.tech blog.
        </p>
        <div className="text-center">
          <h3>The Zerodha Universe</h3>
          <p>
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
      </div>
      <div className="d-flex flex-row gap-3 align-items-baseline">
        <div className="p-5 text-center">
          <img
            src="../media/images/zerodhaFundhouse.png"
            style={{ height: "40px", width: "160.425px" }}
            alt="Zerodha Fund House"
          />
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="p-5 text-center">
          <img
            src="../media/images/sensibullLogo.svg"
            style={{ height: "40px", width: "160.425px" }}
            alt="Sensibull"
          />
          <p>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="p-5 text-center">
          <img
            src="https://zerodha.com/static/images/partners/tijori.svg"
            style={{ height: "40px", width: "160.425px" }}
            alt="Tijori"
          />
          <p>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
      </div>
      <div className="d-flex flex-row gap-3">
        <div className="p-5 text-center">
          <img
            src="../media/images/streakLogo.png"
            style={{ height: "40px", width: "160.425px" }}
            alt="Streak"
          />
          <p>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="p-5 text-center">
          <img
            src="../media/images/smallcaseLogo.png"
            style={{ height: "40px", width: "160.425px" }}
            alt="smallcase"
          />
          <p>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="p-5 text-center">
          <img
            src="../media/images/dittoLogo.png"
            style={{ height: "40px", width: "160.425px" }}
            alt="ditto"
          />
          <p>
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
      </div>{" "}
      <button
        style={{
          display: "block",
          backgroundColor: " #387ed1",
          borderRadius: "3px",
          border: "1px solid rgba(0, 0, 0, 0)",
          padding: "10px 30px 10px 30px",
          width: "203.762px",
          height: "45px",
          fontWeight: "600",
        }}
        className="btn btn-primary mx-auto"
      >
        <h5>Sign up for free</h5>
      </button>
    </div>
  );
}

export default Universe;
