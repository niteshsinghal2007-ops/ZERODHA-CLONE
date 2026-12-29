import React from "react";

function CreateTicket() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-8">
          <div class="accordion accordion-flush" id="accordionFlushExample">
            <div className="accordion-item">
              <div className="d-flex align-items-center justify-content-center">
                <div
                  style={{
                    backgroundColor: "#F7FBFE",
                    // height: "100%!important",
                    padding: "0 20px",
                  }}
                  className="d-flex align-items-center justify-content-center"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#387ed1"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v8M8 12h8" strokeLinecap="round" />
                  </svg>
                </div>

                <h2 className="accordion-header" style={{ flex: 1 }}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseOne"
                    aria-expanded="false"
                    aria-controls="flush-collapseOne"
                  >
                    Account opening
                  </button>
                </h2>
              </div>

              <div
                id="flush-collapseOne"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <ul>
                    <li>
                      <a href="#">Resident individual</a>
                    </li>
                    <li>
                      <a href="#">Minor</a>
                    </li>
                    <li>
                      <a href="#">Non Resident Indian (NRI)</a>
                    </li>
                    <li>
                      <a href="#">Company, Partnership, HUF and LLP</a>
                    </li>
                    <li>
                      <a href="#">Glossary</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <div className="d-flex align-items-center justify-content-center">
                <div
                  style={{
                    backgroundColor: "#F7FBFE",

                    padding: "0 20px",
                  }}
                  className="d-flex align-items-center"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#387ed1"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="9.5" r="2.5" />
                    <path
                      d="M6.8 18.2a5.5 5.5 0 0 1 10.4 0"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h2 className="accordion-header" style={{ flex: 1 }}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseTwo"
                    aria-expanded="false"
                    aria-controls="flush-collapseTwo"
                  >
                    Your Zerodha Account
                  </button>
                </h2>
              </div>
              <div
                id="flush-collapseTwo"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <ul>
                    <li>
                      <a href="#">Your Profile</a>
                    </li>
                    <li>
                      <a href="#">Account modification</a>
                    </li>
                    <li>
                      <a href="#">
                        Client Master Report (CMR) and Depository Participant
                        (DP)
                      </a>
                    </li>
                    <li>
                      <a href="#">Nomination</a>
                    </li>
                    <li>
                      <a href="#">Transfer and conversion of securities</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <div className="d-flex align-items-center justify-content-center">
                <div
                  style={{
                    backgroundColor: "#F7FBFE",

                    padding: "0 20px",
                  }}
                  className="d-flex align-items-center"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#387ed1"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      d="M15.5 8.5L9.5 12l6 3.5-1.5-3.5 1.5-3.5z"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2 className="accordion-header" style={{ flex: 1 }}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseThree"
                    aria-expanded="false"
                    aria-controls="flush-collapseThree"
                  >
                    Kite
                  </button>
                </h2>
              </div>
              <div
                id="flush-collapseThree"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <ul>
                    <li>
                      <a href="#">IPO</a>
                    </li>
                    <li>
                      <a href="#">Trading FAQs</a>
                    </li>
                    <li>
                      <a href="#">Margin Trading Facility (MTF) and Margins</a>
                    </li>
                    <li>
                      <a href="#">Charts and orders</a>
                    </li>
                    <li>
                      <a href="#">Alerts and Nudges</a>
                    </li>
                    <li>
                      <a href="#">General</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <div className="d-flex align-items-center justify-content-center">
                <div
                  style={{
                    backgroundColor: "#F7FBFE",

                    padding: "0 20px",
                  }}
                  className="d-flex align-items-center"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#387ed1"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      d="M9 8.5h6M9 11.5h6M13.5 8.5a2.5 2.5 0 0 1 0 3L9.5 16.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2 className="accordion-header" style={{ flex: 1 }}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseFour"
                    aria-expanded="false"
                    aria-controls="flush-collapseFour"
                  >
                    Funds
                  </button>
                </h2>
              </div>
              <div
                id="flush-collapseFour"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <ul>
                    <li>
                      <a href="#">Add money</a>
                    </li>
                    <li>
                      <a href="#">Withdraw money</a>
                    </li>
                    <li>
                      <a href="#">Add bank accounts</a>
                    </li>
                    <li>
                      <a href="#">eMandates</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <div className="d-flex align-items-center justify-content-center">
                <div
                  style={{
                    backgroundColor: "#F7FBFE",

                    padding: "0 20px",
                  }}
                  className="d-flex align-items-center"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#387ed1"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M15.2 8.8l2.4-2.4" strokeLinecap="round" />
                  </svg>
                </div>
                <h2 className="accordion-header" style={{ flex: 1 }}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseFive"
                    aria-expanded="false"
                    aria-controls="flush-collapseFive"
                  >
                    Console
                  </button>
                </h2>
              </div>
              <div
                id="flush-collapseFive"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <ul>
                    <li>
                      <a href="#">Portfolio</a>
                    </li>
                    <li>
                      <a href="#">Corporate actions</a>
                    </li>
                    <li>
                      <a href="#">Funds statement</a>
                    </li>
                    <li>
                      <a href="#">Reports</a>
                    </li>
                    <li>
                      <a href="#">Profile</a>
                    </li>
                    <li>
                      <a href="#">Segments</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <div className="d-flex align-items-center justify-content-center">
                <div
                  style={{
                    backgroundColor: "#F7FBFE",

                    padding: "0 20px",
                  }}
                  className="d-flex align-items-center"
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#387ed1"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8a4 4 0 0 1 4 4" strokeLinecap="round" />
                  </svg>
                </div>
                <h2 className="accordion-header" style={{ flex: 1 }}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseSix"
                    aria-expanded="false"
                    aria-controls="flush-collapseSix"
                  >
                    Coin
                  </button>
                </h2>
              </div>
              <div
                id="flush-collapseSix"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <ul>
                    <li>
                      <a href="#">Mutual funds</a>
                    </li>
                    <li>
                      <a href="#">National Pension Scheme (NPS)</a>
                    </li>
                    <li>
                      <a href="#">Fixed Deposit (FD)</a>
                    </li>
                    <li>
                      <a href="#">Features on Coin</a>
                    </li>
                    <li>
                      <a href="#">Payments and Orders</a>
                    </li>
                    <li>
                      <a href="#">General</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>{" "}
          </div>
        </div>
        <div className="col-4">
          <div className="d-flex flex-column">
            <div
              className="marketUpdates mb-5 d-flex flex-column gap-2"
              style={{
                backgroundColor: "#FFF4E5",
                textDecoration: "underline",
                textDecorationColor: "#397DD0",
                borderLeft: "8px solid rgb(255, 145, 0)",
                padding: "12px 20px 12px 20px",
                height: "10rem",
                width: "90%",
              }}
            >
              <ul>
                <li className="mb-3 mt-2" style={{ color: "#397DD0" }}>
                  <a href="" style={{ color: "#397DD0" }}>
                    Adjustment of F&O contracts of IOC due to dividend
                  </a>
                </li>
                <li className="mb-2" style={{ color: "#397DD0" }}>
                  <a href="" style={{ color: "#397DD0" }}>
                    Open Market Buybacks - December 2026
                  </a>
                </li>
              </ul>
            </div>
            <div className="card quickLinks" style={{ width: "90%" }}>
              <div class="card-header" style={{ backgroundColor: "#F6F6F6" }}>
                Quick Links
              </div>
              <ol className="list-group list-group-flush">
                <li className="list-group-item ">
                  <a href="#">1. Track account opening</a>
                </li>
                <li className="list-group-item ">
                  <a href="#">2. Track segment activation</a>
                </li>
                <li className="list-group-item ">
                  <a href="#">3. Intraday margins</a>
                </li>
                <li className="list-group-item ">
                  <a href="#">4. Kite User manual</a>
                </li>
                <li className="list-group-item ">
                  <a href="#">5. Learn how to create a ticket</a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
{
  /* <div className="row">
        <h2>To create a ticket, select a relevant topic.</h2>
      </div> */
}
{
  /* <div className="row mt-4">
        <div className="col" style={{ fontWeight: "300" }}>
          <h5>Account Opening</h5>
          <p>
            <a href="">Online Account Opening</a>
          </p>
          <p>
            <a href="">Offline Account Opening</a>
          </p>
          <p>
            <a href="">Company, Partnership and HUF Account Opening</a>
          </p>
          <p>
            <a href="">NRI Account Opening</a>
          </p>
          <p>
            <a href="">Charges at Zerodha</a>
          </p>
          <p>
            <a href="">Zerodha IDFC FIRST Bank 3-in-1 Account</a>
          </p>
          <p>
            <a href="">Getting Started</a>
          </p>
        </div>
        <div className="col">
          <h5>Your Zerodha Account</h5>

          <p>
            <a href="">Login Credentials</a>
          </p>
          <p>
            <a href="">Account Modification and Segment Addition</a>
          </p>
          <p>
            <a href="">DP ID and bank details</a>
          </p>
          <p>
            <a href="">Your Profile</a>
          </p>
          <p>
            <a href="">Transfer and conversion of shares</a>
          </p>
        </div>
        <div className="col">
          <h5>Using Your Zerodha Account</h5>

          <p>
            <a href="">Margin/leverage, Product and Order types</a>
          </p>
          <p>
            <a href="">Kite Web and Mobile</a>
          </p>
          <p>
            <a href="">Trading FAQs</a>
          </p>
          <p>
            <a href="">Corporate Actions</a>
          </p>
          <p>
            <a href="">Sentinel</a>
          </p>
          <p>
            <a href="">Kite API</a>
          </p>
          <p>
            <a href="">Pi and other platform</a>
          </p>
          <p>
            <a href="">Stockreports+</a>
          </p>
          <p>
            <a href="">GTT</a>
          </p>
        </div>
      </div> */
}
