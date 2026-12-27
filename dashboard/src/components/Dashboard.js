import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";

const Dashboard = () => {
  const [portfolioRefreshKey, setPortfolioRefreshKey] = useState(0);

  return (
    <div className="dashboard-container">
      <WatchList
        onOrderPlaced={() => setPortfolioRefreshKey((key) => key + 1)}
      />
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route
            path="/orders"
            element={<Orders refreshKey={portfolioRefreshKey} />}
          />
          <Route
            path="/holdings"
            element={<Holdings refreshKey={portfolioRefreshKey} />}
          />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
