import React from "react";

function Hero() {
  return (
    <div className="container-fluid">
      <div className="row p-5 mb-5" style={{ backgroundColor: "#F6F6F6" }}>
        <div className="d-flex justify-content-between">
          <h1 className="mb-4">Support Portal</h1>
          <button
            style={{
              width: "10%",
              margin: "0",
              padding: "0",
              height: "60%",
              backgroundColor: "#397DD0",
            }}
            className="btn btn-primary ticket"
          >
            My Tickets
          </button>
        </div>
        <div
          className="d-flex"
          style={{
            border: "0.8px solid rgb(224, 231, 239)",
            padding: "0",
            // height: "90%",
          }}
        >
          <div
            style={{
              height: "100%",
              position: "relative",
              backgroundColor: " white",
              width: "40px",
              padding: "0",
            }}
          >
            <i
              className="fa fa-search mx-auto"
              aria-hidden="true"
              style={{ position: "relative", top: "35%", left: "50%" }}
            ></i>
          </div>

          <form
            className="d-flex"
            style={{
              padding: "0",
              height: "80px",
              flex: "1",
            }}
            role="search"
          >
            <input
              className="form-control w-100"
              type="search"
              placeholder="Eg: How do I open my account, How do i activate F&O ..."
              aria-label="Search"
              style={{ borderRadius: "0", border: "0" }}
            />
          </form>
        </div>
      </div>
    </div>
  );
}

export default Hero;
