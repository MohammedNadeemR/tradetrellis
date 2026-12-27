import React from "react";

const Funds = () => {
  return (
    <main className="funds-page">
      <header className="funds-header">
        <div>
          <h1>Funds</h1>
          <p>
            Sample account figures for practice. Deposits and withdrawals are
            not connected in this demo.
          </p>
        </div>
        <div
          className="funds-actions"
          role="group"
          aria-label="Unavailable demo actions"
        >
          <button type="button" disabled>
            Add funds
          </button>
          <button type="button" disabled>
            Withdraw
          </button>
        </div>
      </header>

      <div className="funds-grid">
        <section className="funds-card" aria-labelledby="equity-funds-heading">
          <h2 id="equity-funds-heading">Equity account</h2>
          <p className="funds-card-note">Sample figures · not linked to trades</p>
          <dl className="funds-balance-list">
            <div className="funds-balance-row funds-balance-highlight">
              <dt>Available margin</dt>
              <dd>₹4,043.10</dd>
            </div>
            <div className="funds-balance-row">
              <dt>Used margin</dt>
              <dd>₹3,757.30</dd>
            </div>
            <div className="funds-balance-row">
              <dt>Available cash</dt>
              <dd>₹4,043.10</dd>
            </div>
            <div className="funds-balance-row">
              <dt>Opening balance</dt>
              <dd>₹3,736.40</dd>
            </div>
            <div className="funds-balance-row">
              <dt>Pay-in</dt>
              <dd>₹4,064.00</dd>
            </div>
          </dl>
        </section>

        <section className="funds-card funds-commodity-card" aria-labelledby="commodity-heading">
          <h2 id="commodity-heading">Commodity account</h2>
          <p>Commodity trading is not included in this practice demo.</p>
        </section>
      </div>
    </main>
  );
};

export default Funds;
