import React from "react";

const differentiators = [
  {
    title: "Every account has its own portfolio",
    description:
      "Holdings, positions, and order history are scoped to the signed-in user.",
  },
  {
    title: "Buy orders update average cost",
    description:
      "Add to a simulated holding and see its weighted-average purchase price recalculate.",
  },
  {
    title: "Sell orders respect your quantity",
    description:
      "The simulator rejects oversells and removes a holding when it is fully closed.",
  },
];

function Highlights() {
  return (
    <section className="container py-5" aria-labelledby="practice-features">
      <div className="text-center mb-4">
        <p className="text-uppercase fw-semibold text-primary mb-2">
          Made for hands-on practice
        </p>
        <h2 id="practice-features">A complete trade workflow, not a static mockup</h2>
      </div>
      <div className="row g-3">
        {differentiators.map(({ title, description }) => (
          <div className="col-md-4" key={title}>
            <article className="h-100 rounded-4 border bg-light p-4">
              <h3 className="h5">{title}</h3>
              <p className="text-muted mb-0">{description}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlights;