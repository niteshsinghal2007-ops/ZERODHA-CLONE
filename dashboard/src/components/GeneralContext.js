import React, { useState, useContext } from "react";
import BuyActionWindow from "./BuyActionWindow";
const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
});

function GeneralContextProvider(props) {
  const [isBuyWindowOpen, setisBuyWindowOpen] = useState(false);
  const [selectedStockName, setselectedStockName] = useState("");
  function handleOpenBuyWindow(uid) {
    setisBuyWindowOpen(true);
    setselectedStockName(uid);
  }
  function handleCloseBuyWindow() {
    setisBuyWindowOpen(false);
    setselectedStockName("");
  }
  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
      }}
    >
      {props.children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockName} />}
    </GeneralContext.Provider>
  );
}
export { GeneralContextProvider };
export default GeneralContext;
