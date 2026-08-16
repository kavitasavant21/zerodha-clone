import React from "react";

export const Brokerage = () => {
  return (
    <div className="container ">
      <div className="row p-5  text-center border-top">
        <div className="col-6 p-4">
          <h4 style={{textAlign:"left"}}>Charges explained</h4>
          <h5 className="text-muted mt-5" style={{fontSize:"17px",textAlign:"left"}}>Securities/Commodities transaction tax</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O. When
            trading at Zerodha, STT/CTT can be a lot more than the brokerage we
            charge. Important to keep a tab.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Transaction/Turnover Charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions. BSE has revised transaction charges in XC, XD, XT, Z
            and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD
            groups have been merged into a new group X w.e.f 01.12.2017) BSE has
            revised transaction charges in SS and ST groups to ₹1,00,000 per
            crore of gross turnover. BSE has revised transaction charges for
            group A, B and other non exclusive scrips (non-exclusive scrips from
            group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat
            rate basis w.e.f. December 1, 2022. BSE has revised transaction
            charges in M, MT, TS and MS groups to ₹275 per crore of gross
            turnover.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Call & trade</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            Additional charges of ₹50 per order for orders placed through a
            dealer at Zerodha including auto square off orders.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Stamp charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transacting in instruments on the stock exchanges and
            depositories.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>NRI brokerage charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            <ul>
              <li>
                For a non-PIS account, 0.5% or ₹50 per executed order for equity
                and F&O (whichever is lower).
              </li>
              <li>
                For a PIS account, 0.5% or ₹200 per executed order for equity
                (whichever is lower).
              </li>
              <li>
                ₹500 + GST as yearly account maintenance charges (AMC) charges.
              </li>
            </ul>
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Account with debit balance</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            If the account is in debit balance, any order placed will be charged
            ₹40 per executed order instead of ₹20 per executed order.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Charges for Investor's Protection Fund Trust (IPFT) by NSE</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            <ul>
              <li>
                Equity and Futures - ₹0.01 per crore + GST of the traded value.
              </li>
              <li>
                Options - ₹0.01 per crore + GST traded value (premium value).
              </li>
              <li>
                Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2
                per lakh + GST of premium for Options.
              </li>
            </ul>
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Margin Trading Facility (MTF)</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            <ul>
              <li>
                MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount.
                The interest is applied from T+1 day until the day MTF stocks
                are sold.
              </li>
              <li>
                MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is
                lower.
              </li>
              <li>
                MTF pledge charge: ₹15 + GST per pledge and unpledge request per
                ISIN.
              </li>
            </ul>
          </p>
        </div>

        <div className="col-6 p-4">
          <h4 style={{textAlign:"left"}}>List of Charges charges</h4>

        <h5 className="text-muted mt-5" style={{fontSize:"17px",textAlign:"left"}}>GST</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
          Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>SEBI Charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>DP (Depository participant) charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.

Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee.

Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL fee.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Pledging charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
           ₹30 + GST per pledge request per ISIN.
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>AMC (Account maintenance charges)</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
           Free for the first year on all new resident individual accounts.

For BSDA demat account: Zero charges if the holding value is less than ₹4,00,000. To learn more about BSDA.

For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn more about AMC
          </p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Corporate action order charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
            ₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</p>

          <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Off-market transfer charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
           ₹25 per transaction.
          </p>

           <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Physical CMR request</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
          First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.
          </p>

           <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Payment gateway charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
          ₹9 + GST (Not levied on transfers done via UPI)
          </p>

           <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Delayed Payment Charges</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
          Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account.
          </p>

           <h5 className="text-muted" style={{fontSize:"17px",textAlign:"left"}}>Trading using 3-in-1 account with block functionality</h5>
          <p className="text-muted" style={{fontSize:"13px",textAlign:"left"}}>
           <ul>
            <li>Delivery & MTF Brokerage: 0.5% per executed order.</li>
            <li>Intraday Brokerage: 0.05% per executed order.</li>
           </ul>
          </p>
        </div>
      </div>
    </div>
  );
};
