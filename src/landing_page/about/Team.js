import React from "react";

function Team() {
  return (
    <>
      <div className="container">
        <h2 className="text-center">People</h2>
        <div className="row">
          <div className="col text-center mt-5">
            <img
              src="https://zerodha.com/static/images/nithin-kamath.jpg"
              alt="Nithin Kamath, CEO"
              style={{
                borderRadius: "50%",
                height: "295px",
                marginBottom: "10px",
              }}
            />
            <h5>Nithin Kamath</h5>
            <p class="text-grey">Founder, CEO</p>
          </div>
          <div className="col  mt-5">
            <div>
              <p>
                Nithin bootstrapped and founded Zerodha in 2010 to overcome the
                hurdles he faced during his decade long stint as a trader.
                Today, Zerodha has changed the landscape of the Indian broking
                industry.
              </p>

              <p>
                He is a member of the SEBI Secondary Market Advisory Committee
                (SMAC) and the Market Data Advisory Committee (MDAC).
              </p>

              <p>Playing basketball is his zen.</p>

              <p>
                Connect on{" "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://nithinkamath.me/"
                  title="Homepage"
                >
                  Homepage
                </a>
                {" / "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://tradingqna.com/u/nithin/summary"
                  title="TradingQnA"
                >
                  TradingQnA
                </a>
                {" / "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://twitter.com/Nithin0dha"
                  title="Twitter"
                >
                  Twitter
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Team;
