import React, { useState } from "react";

function CreateTicket() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="support-ticket mt-5" id="create-ticket" aria-labelledby="create-ticket-heading">
      <div className="row g-4 align-items-start">
        <div className="col-lg-5">
          <p className="support-eyebrow mb-2">CONTACT SUPPORT</p>
          <h2 id="create-ticket-heading" className="h3">
            Still need help?
          </h2>
          <p className="text-muted">
            Tell us what happened and choose the topic that best matches your question.
          </p>
          <div className="support-security-note">
            <i className="fa-solid fa-shield-halved" aria-hidden="true" />
            <span>
              For your security, never share your password, PIN, or one-time password.
            </span>
          </div>
        </div>

        <div className="col-lg-7">
          {submitted ? (
            <div className="support-form-notice" role="status">
              <h3 className="h5">Thanks for trying the support form</h3>
              <p className="mb-3">
                This demo isn&apos;t connected to a ticketing service, so your request was not sent.
              </p>
              <button className="btn btn-outline-primary" type="button" onClick={() => setSubmitted(false)}>
                Submit another demo request
              </button>
            </div>
          ) : (
            <form className="support-form" onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="support-name">
                    Name
                  </label>
                  <input
                    className="form-control"
                    id="support-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="support-email">
                    Email address
                  </label>
                  <input
                    className="form-control"
                    id="support-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="support-category">
                    What do you need help with?
                  </label>
                  <select className="form-select" id="support-category" name="category" required defaultValue="">
                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option value="account">Accounts</option>
                    <option value="funds">Demo balances</option>
                    <option value="platform">Workspace</option>
                    <option value="orders">Orders</option>
                    <option value="holdings">Holdings</option>
                    <option value="positions">Positions</option>
                    <option value="other">Something else</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="support-message">
                    Describe your question
                  </label>
                  <textarea
                    className="form-control"
                    id="support-message"
                    name="message"
                    rows="4"
                    minLength="10"
                    maxLength="1000"
                    placeholder="Include relevant details, but don't share passwords or OTPs."
                    required
                  />
                  <div className="form-text">10–1000 characters. Do not include sensitive account credentials.</div>
                </div>
                <div className="col-12 d-flex flex-wrap align-items-center gap-3">
                  <button className="btn btn-primary px-4" type="submit">
                    Preview request
                  </button>
                  <span className="text-muted small">Demo only — no request will be sent.</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default CreateTicket;
