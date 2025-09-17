import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">Founder</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/myPhoto.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-4">Yash Kumar</h4>
        </div>
        <div className="col-6 p-3">
          <p>
             Yash Kumar started Smart Invest because he saw how difficult investing 
            was for most people. He faced high fees and confusing platforms himself and wanted
             to fix it. So, he built Smart Invest to make trading easy, fair, and low-cost for everyone.
              Our goal is to give you the confidence and tools to grow your money safely.
          </p>

          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
