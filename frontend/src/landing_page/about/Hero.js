import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
         This angle changes the focus from low-cost trading to helping new users build long-term wealth without stress.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            Founded by Yash Kumar, Smart Invest started operations on August 2, 2025. Our mission is to break down every barrier that traders and
            investors in India face, including high costs, poor support, and confusing technology.
            We chose the name Smart Invest because we believe everyone deserves access to intelligent tools that make investing simple and effective.
            We are here to help you invest wisely and confidently.
          </p>
          <p>
            Today, our disruptive pricing models and in-house technology have allowed us to set a new standard for the Indian broking industry.
          </p>
          
        </div>
        <div className="col-6 p-5">
          <p>
            With a goal of reaching over 1 Crore clients, our platforms are engineered to 
            handle millions of orders daily. We are rapidly growing our user base and aim to 
            become a significant contributor to 
            India's retail trading volume through our superior technology and low fees.
          </p>
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our blog or see what the media is saying about
            us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
