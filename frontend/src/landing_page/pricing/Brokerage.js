import React from "react";

function Brokerage() {
  const activities = [
    { activity: "Create a TradeTrellis account", behavior: "Free for this demo" },
    { activity: "Simulated buy or sell", behavior: "No real order is routed" },
    { activity: "Portfolio tracking", behavior: "Sample data; no brokerage account required" },
  ];

  return (
    <section className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <h2 className="text-center mb-4">How the simulator works</h2>
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Activity</th>
                  <th scope="col">TradeTrellis behavior</th>
                </tr>
              </thead>
              <tbody>
                {activities.map(({ activity, behavior }) => (
                  <tr key={activity}>
                    <th scope="row" className="fw-normal">
                      {activity}
                    </th>
                    <td>{behavior}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small text-muted mt-3">
            This is an educational simulator, not a brokerage or financial
            service. It does not accept deposits, provide live market data, or
            send orders to an exchange.
          </p>
          <p className="small text-muted">
            Values and outcomes are for demonstration only and are not
            investment advice.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Brokerage;