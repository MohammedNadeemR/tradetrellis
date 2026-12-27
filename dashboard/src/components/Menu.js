import React from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", to: "/", end: true },
  { label: "Orders", to: "/orders" },
  { label: "Holdings", to: "/holdings" },
  { label: "Positions", to: "/positions" },
  { label: "Funds", to: "/funds" },
  { label: "Apps", to: "/apps" },
];

const Menu = () => {
  return (
    <div className="menu-container">
      <img className="dashboard-wordmark" src="/logo.svg" alt="TradeTrellis" />
      <div className="menus">
        <ul>
          {menuItems.map(({ label, to, end }) => (
            <li key={to}>
              <NavLink
                className={({ isActive }) =>
                  `menu${isActive ? " selected" : ""}`
                }
                to={to}
                end={end}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <hr />
        <div className="profile">
          <div className="avatar">TT</div>
          <p className="username">Paper account</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
