import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="container-fluid border-top mt-5 bg-light">
      <div className="container py-5">
        <div className="row align-items-start g-4">
          <div className="col-md-7">
            <img
              src="/media/images/logo.svg"
              alt="TradeTrellis"
              style={{ width: "190px", maxWidth: "100%" }}
            />
            <p className="text-muted mt-3 mb-0">
              Build better habits in a paper market.
            </p>
          </div>
          <nav className="col-md-5 d-flex flex-wrap gap-3" aria-label="Footer">
            <Link to="/about">About</Link>
            <Link to="/product">Product</Link>
            <Link to="/pricing">Simulator</Link>
            <Link to="/support">Help</Link>
            <Link to="/login">Sign in</Link>
          </nav>
        </div>
        <hr className="my-4" />
        <p className="small text-muted">
          TradeTrellis is an independent educational project. It is not a
          brokerage, does not route real trades, and does not provide financial
          advice. Prices and portfolio outcomes are for demonstration only.
        </p>
        <p className="small text-muted mb-0">
          &copy; {new Date().getFullYear()} TradeTrellis. Built for learning.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
