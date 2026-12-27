import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container text-center py-5">
      <p className="text-uppercase fw-semibold text-primary mb-2">
        The TradeTrellis workflow
      </p>
      <h1>One connected paper-trading workspace</h1>
      <h2 className="text-muted fs-5 mt-3">
        Explore, simulate, and review your portfolio without sending real orders.
      </h2>
      <Link to="/signup" className="btn btn-primary mt-3">
        Create a practice account
      </Link>
    </div>
  );
}

export default Hero;