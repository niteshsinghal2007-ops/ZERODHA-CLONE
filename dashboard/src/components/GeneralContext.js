import React, { useState, useContext } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";
const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
});

function GeneralContextProvider(props) {
  const [isBuyWindowOpen, setisBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setisSellWindowOpen] = useState(false);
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
  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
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
