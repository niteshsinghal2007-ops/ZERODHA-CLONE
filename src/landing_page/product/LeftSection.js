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
        <div className="col m-5">
          <img src={imageUrl} alt={productName} />
        </div>
        <div className="col mt-5 p-5" style={{ lineHeight: "2rem" }}>
          <h2>{productName}</h2>
          <p className="mb-3">{productDescription}</p>
          <div>
            <a className="me-4" href={tryDemo}>
              Trydemo <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href={learnMore}>
              Learn More{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="mt-4 mb-3">
            <a className="me-4" href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" alt="" />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                style={{ width: "129px", height: "42px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
