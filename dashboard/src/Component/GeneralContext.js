import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},

  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
});

export const GeneralContextProvider = (props) => {

  // BUY window
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);

  // SELL window
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);

  // Selected stock
  const [selectedStockUID, setSelectedStockUID] = useState("");


  // =========================
  // BUY FUNCTIONS
  // =========================

  const handleOpenBuyWindow = (uid) => {
    setSelectedStockUID(uid);

    // Close sell window if it is open
    setIsSellWindowOpen(false);

    // Open buy window
    setIsBuyWindowOpen(true);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };


  // =========================
  // SELL FUNCTIONS
  // =========================

  const handleOpenSellWindow = (uid) => {
    setSelectedStockUID(uid);

    // Close buy window if it is open
    setIsBuyWindowOpen(false);

    // Open sell window
    setIsSellWindowOpen(true);
  };

  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
  };


  return (
    <GeneralContext.Provider
      value={{
        // BUY
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,

        // SELL
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
      }}
    >

      {props.children}

      {/* BUY WINDOW */}
      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStockUID} />
      )}

      {/* SELL WINDOW */}
      {isSellWindowOpen && (
        <SellActionWindow uid={selectedStockUID} />
      )}

    </GeneralContext.Provider>
  );
};

export default GeneralContext;