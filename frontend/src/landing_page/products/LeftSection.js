import React from "react";
import { Link } from "react-router-dom";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryLink,
  learnMoreLink,
  googlePlay,
  googlePlayLink,
  appStore,
  appStoreLink,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
          <img src={imageUrl} alt={productName} className="img-fluid" />
        </div>
        <div className="col-md-6 p-4">
          <h2>{productName}</h2>
          <p className="text-muted">{productDescription}</p>
          <div className="d-flex gap-4 mb-3">
            {tryLink && (
              <Link to={tryLink} style={{ textDecoration: "none" }}>
                Try now{" "}
                <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
              </Link>
            )}
            {learnMoreLink && (
              <Link to={learnMoreLink} style={{ textDecoration: "none" }}>
                Learn more{" "}
                <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
              </Link>
            )}
            {googlePlay && googlePlayLink && (
              <a href={googlePlayLink} target="_blank" rel="noreferrer">
                <img
                  src={googlePlay}
                  alt="Get it on Google Play"
                  className="img-fluid"
                  style={{ height: "40px", width: "auto" }}
                />
              </a>
            )}
            {appStore && appStoreLink && (
              <a href={appStoreLink} target="_blank" rel="noreferrer">
                <img
                  src={appStore}
                  alt="Download on the App Store"
                  className="img-fluid"
                  style={{ height: "40px", width: "auto" }}
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
