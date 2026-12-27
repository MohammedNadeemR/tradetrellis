import React from "react";

function Hero({ search, onSearchChange }) {
  return (
    <section className="support-hero">
      <div className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <p className="support-hero-eyebrow mb-2">WE&apos;RE HERE TO HELP</p>
            <h1 className="display-5 fw-semibold mb-3">How can we help you?</h1>
            <p className="support-hero-copy mb-4">
              Find answers, explore help topics, or tell us what you need help with.
            </p>
            <label className="support-search d-flex align-items-center" htmlFor="support-search-input">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                id="support-search-input"
                type="search"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search for articles, questions, or topics"
                autoComplete="off"
              />
              <span className="support-search-shortcut d-none d-sm-inline">Search</span>
            </label>
            <p className="support-search-hint mt-2 mb-0">
              Try “add funds”, “login”, or “order rejected”
            </p>
          </div>
          <div className="col-lg-5">
            <div className="support-hero-card">
              <span className="support-hero-icon" aria-hidden="true">
                <i className="fa-solid fa-headset" />
              </span>
              <div>
                <h2 className="h5 mb-2">Need more help?</h2>
                <p className="mb-3">
                  Share a few details and we&apos;ll guide you through the next steps.
                </p>
                <a className="btn btn-light" href="#create-ticket">
                  Create a support request
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
