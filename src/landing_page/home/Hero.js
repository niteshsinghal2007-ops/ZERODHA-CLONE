import React from "react";
function Hero() {
  return (
    <div className="conatiner text-center">
      <div className="row">
        <img
          src="media/images/homeHero.png"
          alt="hero Image"
          className="mb-5"
        />
        <h1 className="mt-5">Invest in Everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <button
          style={{ width: "20%", margin: "0 auto" }}
          className="mb-5 p-2 btn btn-primary fs-5"
        >
          Signup now
        </button>
      </div>
    </div>
  );
}
export default Hero;
