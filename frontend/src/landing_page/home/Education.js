import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-md-6">
          <div className="education-visual" aria-hidden="true">
            <div className="education-visual-step">
              <i className="fa-solid fa-magnifying-glass" />
              <span>Explore</span>
            </div>
            <div className="education-visual-step">
              <i className="fa-solid fa-arrow-right-arrow-left" />
              <span>Practice</span>
            </div>
            <div className="education-visual-step">
              <i className="fa-solid fa-chart-pie" />
              <span>Review</span>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <p className="text-uppercase fw-semibold text-primary mb-2">
            Learn by doing
          </p>
          <h2 className="mb-3">Understand the trade lifecycle hands-on</h2>
          <p className="text-muted">
            Place simulated buy and sell orders, then follow how they change
            your holdings and positions. TradeTrellis is designed for practice,
            not real-money investing.
          </p>
          <Link to="/product" className="text-decoration-none">
            Explore the workflow{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Education;