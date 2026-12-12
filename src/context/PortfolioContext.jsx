import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { sanityClient } from "../lib/sanity";
import { PORTFOLIO_QUERY } from "../lib/queries";

// Create global context
const PortfolioContext = createContext(null);

// Provider
export function PortfolioProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    sanityClient
      .fetch(PORTFOLIO_QUERY)
      .then((result) => {
        setData(result);
        // console.log(result)
      })
      .catch((err) => {
        console.error("Sanity API Error:", err);
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{ data, loading, error }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

// Custom hook
export function usePortfolio() {
  return useContext(PortfolioContext);
}
