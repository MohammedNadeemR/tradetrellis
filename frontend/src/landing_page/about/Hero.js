import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5">
        <h1 className="text-center fs-1 mt-5">
          Built to make market practice feel real
        </h1>
      </div>
      <hr></hr>
      <div className="row p-5 text-muted" style={{lineHeight:'1.8', fontSize:'1.2em'}}>
        <div className="col-6 p-5">
          <p>
            TradeTrellis is an independent paper-trading project built to
            connect the pieces of a portfolio workflow: account access,
            watchlists, simulated orders, holdings, and positions.
          </p>
          <p>
            Instead of presenting a static trading mockup, the project stores
            each account&apos;s portfolio and applies buy and sell rules to its
            simulated trades.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            The goal is to make full-stack concepts visible: React interfaces,
            Express APIs, MongoDB models, authentication, and portfolio
            calculations working together.
          </p>
          <p>
            TradeTrellis is a learning simulator. It is not a brokerage, does
            not route real orders, and does not provide investment advice.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
