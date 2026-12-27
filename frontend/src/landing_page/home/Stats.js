import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-5">
          <p className="text-uppercase fw-semibold text-primary mb-2">
            Your practice, connected
          </p>
          <h2 className="mb-3">From a watchlist to a clear portfolio view</h2>
          <p className="text-muted">
            Explore a symbol, simulate an order, and review the resulting
            holdings, positions, and order history from one dashboard.
          </p>
          <Link to="/product" className="text-decoration-none">
            See what you can do{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        <div className="col-lg-7">
          <div className="row g-3">
            {[
              ["01", "Explore", "Use the dashboard watchlist to find a symbol."],
              ["02", "Simulate", "Place a buy or sell order in the sandbox."],
              ["03", "Review", "See your account-specific portfolio update."],
            ].map(([number, title, description]) => (
              <div className="col-md-4" key={number}>
                <article className="h-100 rounded-4 border p-3">
                  <span className="text-primary fw-semibold">{number}</span>
                  <h3 className="h5 mt-3">{title}</h3>
                  <p className="text-muted small mb-0">{description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
