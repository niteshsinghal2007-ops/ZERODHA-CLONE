import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col mt-5 p-5" style={{ lineHeight: "2rem" }}>
          <h2>{productName}</h2>
          <p className="mb-3">{productDescription}</p>
          <div>
            <a href={learnMore}>
              Learn More{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="col ">
          <img src={imageUrl} alt={productName} />
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
