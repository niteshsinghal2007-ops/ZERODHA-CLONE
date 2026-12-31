import React, { useState, useContext } from "react";
import { Tooltip, Grow } from "@mui/material";
import GeneralContext from "./GeneralContext";
import { BarChartOutlined, MoreHoriz } from "@mui/icons-material";
import { KeyboardArrowDown, KeyboardArrowUp, Watch } from "@mui/icons-material";
function WatchListItem({ stock, key }) {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };
  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span>{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {/* This watch list actions is returning an actions division which. Has been given CSS properties. That enables it to. Be seen at each row when being hovered. One hour it becomes display flags and before hour it. Act as display none. Each list tag is given position relative. */}
      {<WatchListActions uid={stock.name} />}
    </li>
  );
}

const WatchListActions = ({ uid }) => {
  // This gives you access to the functions provided by GeneralContextProvider.
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  const handleSellClick = () => {
    generalContext.openSellWindow(uid);
  };

  return (
    <span className="actions">
      <span style={{ display: "flex" }}>
        <Tooltip
          title="Buy(B)"
          placement="top"
          arrow
          slot={{ transition: Grow }}
          slotProps={{
            transition: { timeout: 1000 },
          }}
          onClick={handleBuyClick}
        >
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          slot={{ transition: Grow }}
          slotProps={{
            transition: { timeout: 1000 },
          }}
          onClick={handleSellClick}
        >
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          slot={{ transition: Grow }}
          slotProps={{
            transition: { timeout: 1000 },
          }}
        >
          <button className="action">
            {" "}
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip
          title="More"
          placement="top"
          arrow
          slot={{ transition: Grow }}
          slotProps={{
            transition: { timeout: 1000 },
          }}
        >
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};
export default WatchListItem;
