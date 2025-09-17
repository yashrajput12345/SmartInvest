import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6 col-12 p-5">
          <img src="media/images/award2.png" 
           alt="Largest Broker"
           style={{ width: "100%" }}/>
        </div>
        <div className="col-md-6 col-12 p-5 mt-5">
          <h1>Engineering the future of discount broking</h1>
          <p className="mb-5">
           Built by BTech students, Smart Invest demonstrates 
           next-generation trading technology through:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>
                  <p>Futures and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>
                  <p>Stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img src="media/images/pressLogos.png" style={{ width: "90%" }} />
        </div>
      </div>
    </div>
  );
}

export default Awards;
