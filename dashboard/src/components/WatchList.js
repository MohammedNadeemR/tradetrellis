import React, { useState } from "react";
import { Tooltip } from "@mui/material";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import FormatListBulletedOutlinedIcon from "@mui/icons-material/FormatListBulletedOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { watchlist } from "../data/data";
import BuyOrderDialog from "./BuyOrderDialog";
import SellOrderDialog from "./SellOrderDialog";

const WatchList = ({ onOrderPlaced }) => {
  const [buyStock, setBuyStock] = useState(null);
  const [sellStock, setSellStock] = useState(null);

  return (
    <>
      <div className="watchlist-container">
        <div className="search-container">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
            className="search"
          />
          <span className="counts"> {watchlist.length} / 50</span>
        </div>

        <ul className="list">
          {watchlist.map((stock) => (
            <WatchlistItem
              stock={stock}
              key={stock.name}
              onBuy={() => setBuyStock(stock)}
              onSell={() => setSellStock(stock)}
            />
          ))}
        </ul>
      </div>
      {buyStock && (
        <BuyOrderDialog
          stock={buyStock}
          onClose={() => setBuyStock(null)}
          onOrderPlaced={onOrderPlaced}
        />
      )}
      {sellStock && (
        <SellOrderDialog
          stock={sellStock}
          onClose={() => setSellStock(null)}
          onOrderPlaced={onOrderPlaced}
        />
      )}
    </>
  );
};

export default WatchList;

const WatchlistItem = ({ stock, onBuy, onSell }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li
      className={`list-item${isHovered ? " is-hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="item-info">
        <span className="stock-symbol">{stock.name}</span>
        <span className={`stock-change ${stock.isDown ? "down" : "up"}`}>
          {stock.percent}
          {stock.isDown ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
        </span>
        <span className="stock-price">{stock.price.toFixed(2)}</span>
      </div>
      <div className="actions" role="group" aria-label={`${stock.name} actions`}>
        <Tooltip title={`Buy ${stock.name}`} placement="top">
          <button
            className="buy"
            type="button"
            aria-label={`Buy ${stock.name}`}
            onClick={onBuy}
          >
            B
          </button>
        </Tooltip>
        <Tooltip title={`Sell ${stock.name}`} placement="top">
          <button
            className="sell"
            type="button"
            aria-label={`Sell ${stock.name}`}
            onClick={onSell}
          >
            S
          </button>
        </Tooltip>
        <Tooltip title="Market depth" placement="top">
          <button className="action" type="button" aria-label={`${stock.name} market depth`}>
            <FormatListBulletedOutlinedIcon />
          </button>
        </Tooltip>
        <Tooltip title="Chart" placement="top">
          <button className="action" type="button" aria-label={`View ${stock.name} chart`}>
            <BarChartOutlinedIcon />
          </button>
        </Tooltip>
        <Tooltip title="Remove from watchlist" placement="top">
          <button className="action" type="button" aria-label={`Remove ${stock.name} from watchlist`}>
            <DeleteOutlineIcon />
          </button>
        </Tooltip>
        <Tooltip title="More actions" placement="top">
          <button className="action" type="button" aria-label={`More actions for ${stock.name}`}>
            <MoreHorizIcon />
          </button>
        </Tooltip>
      </div>
    </li>
  );
};