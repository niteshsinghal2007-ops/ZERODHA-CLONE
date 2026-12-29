import React from "react";
function Education() {
  return (
    <div className="container mb-5">
      <div className="row mt-5">
        <div className="col-6 text-center">
          <img src="media/images/education.svg" alt="" />
        </div>
        <div className="col-6">
          <h1 className="mb-5 fs-2">Free and open market education</h1>
          <div className="mb-5">
            <p>
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              Versity <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div>
            <p>
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.{" "}
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              TradingQ&A <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Education;
