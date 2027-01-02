import React, { useState, useContext } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";
const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
  refreshHoldings: () => {},
});

function GeneralContextProvider(props) {
  const [isBuyWindowOpen, setisBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setisSellWindowOpen] = useState(false);
  const [isHoldingRefreshed, setisHoldingRefreshed] = useState(0);
  const [selectedStockName, setselectedStockName] = useState("");
  function handleOpenBuyWindow(uid) {
    setisBuyWindowOpen(true);
    setselectedStockName(uid);
  }
  function handleCloseBuyWindow() {
    setisBuyWindowOpen(false);
    setselectedStockName("");
  }
  function handleOpenSellWindow(uid) {
    setisSellWindowOpen(true);
    setselectedStockName(uid);
  }
  function handleCloseSellWindow() {
    setisSellWindowOpen(false);
    setselectedStockName("");
  }
  function holdingRefresh() {
    setisHoldingRefreshed((prev) => prev + 1); //This increments the state by 1. Since the provider shares this state through value, Holdings.js receives the updated value through useContext(). Since this state is passed as a. Argument in a use context in holdings.Js, so on state change the holding.Js will rerender.
    console.log(" Refresh function called");
  }
  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
        refreshHoldings: holdingRefresh,
        isHoldingRefreshed: isHoldingRefreshed,
      }}
    >
      {props.children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockName} />}
      {isSellWindowOpen && <SellActionWindow uid={selectedStockName} />}
    </GeneralContext.Provider>
  );
}
export { GeneralContextProvider };
export default GeneralContext;
