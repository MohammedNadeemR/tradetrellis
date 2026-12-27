import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  const pricingHighlights = [
    {
      icon: "fa-coins",
      title: "No real funds",
      description: "Deposits and withdrawals are not supported.",
    },
    {
      icon: "fa-arrow-right-arrow-left",
      title: "Simulated orders",
      description: "Practice buy and sell flows; no exchange orders are placed.",
    },
    {
      icon: "fa-chart-pie",
      title: "Portfolio tracking",
      description: "Review holdings, positions, and order history for your account.",
    },
  ];

  return (
    <section className="container py-5 text-center">
      <h1>Practice without real-money costs</h1>
      <p className="fs-5 text-muted mt-3">
        TradeTrellis is a free educational paper-trading simulator.
      </p>
      <p className="text-muted">
        No real investments, deposits, withdrawals, or brokerage services are offered.
      </p>
      <Link to="/signup" className="btn btn-primary mt-3">
        Create a practice account
      </Link>
      <div className="row g-4 mt-4">
        {pricingHighlights.map((highlight) => (
          <div className="col-md-4" key={highlight.description}>
            <div className="h-100 border rounded p-4">
              <i
                className={`fa-solid ${highlight.icon} fs-2 text-primary mb-3`}
                aria-hidden="true"
              />
              <h2 className="h4">{highlight.title}</h2>
              <p className="text-muted mb-0">{highlight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;