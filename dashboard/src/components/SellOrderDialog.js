import React, { useState } from "react";
import axios from "axios";

const SellOrderDialog = ({ stock, onClose, onOrderPlaced }) => {
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState(String(stock.price));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const estimatedProceeds = (Number(quantity) || 0) * (Number(price) || 0);

  const submitOrder = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL || "http://localhost:3002"}/newOrder`,
        {
          name: stock.name,
          qty: Number(quantity),
          price: Number(price),
          mode: "SELL",
        },
        { withCredentials: true }
      );
      setOrderPlaced(true);
      onOrderPlaced();
    } catch (requestError) {
      console.error("Failed to place sell order:", requestError);
      setError(
        requestError.response?.data?.error ||
          "Could not place the order. Check that the backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="buy-order-backdrop"
      onMouseDown={isSubmitting ? undefined : onClose}
    >
      <form
        className="buy-order-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Sell ${stock.name}`}
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={submitOrder}
      >
        {orderPlaced ? (
          <div className="buy-order-success" role="status">
            <p>
              Sell order placed: {quantity} {stock.name} at ₹
              {Number(price).toFixed(2)}.
            </p>
            <button
              className="buy-order-cancel"
              type="button"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="buy-order-fields">
              <fieldset className="buy-order-field">
                <legend>Qty.</legend>
                <input
                  aria-label="Quantity"
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  required
                />
              </fieldset>
              <fieldset className="buy-order-field">
                <legend>Price</legend>
                <input
                  aria-label="Price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  required
                />
              </fieldset>
            </div>
            {error && (
              <p className="buy-order-error" role="alert">
                {error}
              </p>
            )}
            <div className="buy-order-footer">
              <span className="buy-order-margin">
                Estimated proceeds ₹{estimatedProceeds.toFixed(2)}
              </span>
              <div className="buy-order-buttons">
                <button
                  className="sell-order-submit"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Placing..." : "Sell"}
                </button>
                <button
                  className="buy-order-cancel"
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default SellOrderDialog;
