import React,{useState,useEffect} from "react";
import axios from "axios";




const Holdings = ({ refreshKey }) => {

  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL || "http://localhost:3002"}/allHoldings`, { withCredentials: true })
      .then((response) => {
        setHoldings(response.data);
      })
      .catch((error) => {
        console.error("Error fetching holdings:", error);
      });
  }, [refreshKey]);

  const totalInvestment = holdings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );
  const currentValue = holdings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );
  const profitLoss = currentValue - totalInvestment;
  const profitLossPercent = totalInvestment
    ? (profitLoss / totalInvestment) * 100
    : 0;
  const formatAmount = (amount) =>
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <>
      <h3 className="title">Holdings ({holdings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((stock, index) => {
              const currValue = stock.price * stock.qty;
              const profitLoss = currValue - stock.avg * stock.qty;
              const profClass = profitLoss >= 0 ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{currValue.toFixed(2)}</td>
                  <td className={profClass}>{profitLoss.toFixed(2)}</td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{formatAmount(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{formatAmount(currentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            {formatAmount(profitLoss)} ({profitLossPercent.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>
    </>
  );
};

export default Holdings;
