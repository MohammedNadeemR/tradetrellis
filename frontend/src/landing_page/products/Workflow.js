import React from "react";
import { Link } from "react-router-dom";

function Workflow() {
  const steps = [
    { number: "01", name: "Explore", description: "Choose a symbol from the dashboard watchlist." },
    { number: "02", name: "Simulate", description: "Submit a buy or sell order for practice." },
    { number: "03", name: "Track", description: "See account-specific holdings and positions." },
    { number: "04", name: "Review", description: "Use the saved order history to follow your activity." },
  ];

  return (
    <div className="container py-5 text-center">
      <p className="text-uppercase fw-semibold text-primary mb-2">
        A connected workflow
      </p>
      <h2>Your trade, from first click to portfolio view</h2>
      <p className="text-muted">
        Each step is part of the same simulated account experience.
      </p>
      <div className="row justify-content-center mt-4">
        {steps.map((step) => (
          <div className="col-md-3 p-3" key={step.number}>
            <div className="h-100 rounded-4 border p-4 text-start">
              <span className="text-primary fw-semibold">{step.number}</span>
              <h3 className="h5 mt-3">{step.name}</h3>
              <p className="text-muted mb-0">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Link className="btn btn-primary mt-3" to="/signup">
        Build a practice portfolio
      </Link>
    </div>
  );
}

export default Workflow;