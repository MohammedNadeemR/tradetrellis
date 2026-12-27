import React from "react";
import { Link } from "react-router-dom";
import Hero from "./hero";
import Workflow from "./Workflow";

function ProductPage() {
  return (
    <main>
      <Hero />
      <section className="container pb-5">
        <div className="row g-3">
          <article className="col-md-4">
            <div className="h-100 rounded-4 border p-4">
              <i className="fa-solid fa-magnifying-glass fs-3 text-primary" aria-hidden="true" />
              <h2 className="h5 mt-3">Explore a watchlist</h2>
              <p className="text-muted mb-0">
                Review available symbols and start a simulated order from the
                dashboard.
              </p>
            </div>
          </article>
          <article className="col-md-4">
            <div className="h-100 rounded-4 border p-4">
              <i className="fa-solid fa-arrows-rotate fs-3 text-primary" aria-hidden="true" />
              <h2 className="h5 mt-3">Practice an order</h2>
              <p className="text-muted mb-0">
                Buy and sell flows validate quantities and save each simulated
                order to your account.
              </p>
            </div>
          </article>
          <article className="col-md-4">
            <div className="h-100 rounded-4 border p-4">
              <i className="fa-solid fa-chart-pie fs-3 text-primary" aria-hidden="true" />
              <h2 className="h5 mt-3">Review your portfolio</h2>
              <p className="text-muted mb-0">
                Follow holdings, positions, and order history in one place.
              </p>
            </div>
          </article>
        </div>
        <div className="text-center mt-4">
          <Link to="/pricing" className="text-decoration-none">
            How the simulator works{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <Workflow />
    </main>
  );
}

export default ProductPage;