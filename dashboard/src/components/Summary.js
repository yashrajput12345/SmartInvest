import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const Summary = () => {
  const [summaryData, setSummaryData] = useState({
    marginAvailable: 3740,
    marginsUsed: 0,
    openingBalance: 3740,
    holdingsCount: 0,
    currentValue: 0,
    investment: 0,
    pnl: 0,
    pnlPercentage: 0,
  });

  const { summaryRefreshTrigger } = useContext(GeneralContext);

  const fetchSummaryData = async () => {
    try {
      // Fetch holdings data to calculate summary
      const holdingsResponse = await axios.get("http://localhost:3002/allHoldings");
      const holdings = holdingsResponse.data || [];

      // Calculate dynamic values
      let totalInvestment = 0;
      let totalCurrentValue = 0;

      holdings.forEach(stock => {
        const investment = (stock.avg || 0) * (stock.qty || 0);
        const currentValue = (stock.price || 0) * (stock.qty || 0);
        
        totalInvestment += investment;
        totalCurrentValue += currentValue;
      });

      const pnl = totalCurrentValue - totalInvestment;
      const pnlPercentage = totalInvestment > 0 ? ((pnl / totalInvestment) * 100) : 0;

      setSummaryData({
        marginAvailable: 3740, // This could also be dynamic
        marginsUsed: 0,
        openingBalance: 3740,
        holdingsCount: holdings.length,
        currentValue: totalCurrentValue,
        investment: totalInvestment,
        pnl: pnl,
        pnlPercentage: pnlPercentage,
      });
    } catch (error) {
      console.error("Failed to fetch summary data:", error);
    }
  };

  // Fetch data on mount and when refresh trigger changes
  useEffect(() => {
    fetchSummaryData();
  }, [summaryRefreshTrigger]);

  const formatCurrency = (amount) => {
    if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(2)}k`;
    }
    return `₹${amount.toFixed(0)}`;
  };

  const getPnlClass = () => {
    return summaryData.pnl >= 0 ? "profit" : "loss";
  };

  return (
    <>
      <div className="username">
        <h6>Hi, User!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatCurrency(summaryData.marginAvailable)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatCurrency(summaryData.marginsUsed)}</span>
            </p>
            <p>
              Opening balance <span>{formatCurrency(summaryData.openingBalance)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({summaryData.holdingsCount})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={getPnlClass()}>
              {formatCurrency(summaryData.pnl)} 
              <small>
                {summaryData.pnlPercentage >= 0 ? '+' : ''}
                {summaryData.pnlPercentage.toFixed(2)}%
              </small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current value <span>{formatCurrency(summaryData.currentValue)}</span>
            </p>
            <p>
              Investment <span>{formatCurrency(summaryData.investment)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
