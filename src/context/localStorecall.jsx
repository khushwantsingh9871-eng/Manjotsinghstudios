import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { sanityClient } from "../lib/sanity";
import { PORTFOLIO_QUERY } from "../lib/queries";

const PortfolioContext = createContext(null);
const CACHE_KEY = "manjot_portfolio_cache";
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function getCacheEntry() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const entry = JSON.parse(raw);
    if (Date.now() - entry.timestamp >= CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return entry;
  } catch {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
}

export function PortfolioProvider({ children }) {
  const initialEntry = getCacheEntry();

  const [data, setData] = useState(initialEntry ? initialEntry.data : null);
  const [loading, setLoading] = useState(!initialEntry);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    let clearTimer;

    const scheduleClear = (delay) => {
      clearTimer = setTimeout(() => {
        localStorage.removeItem(CACHE_KEY);
      }, Math.max(0, delay));
    };

    const existing = getCacheEntry();

    if (existing) {
      // Clear localStorage after the remaining time left in the 5-minute window
      const remainingTime = CACHE_DURATION - (Date.now() - existing.timestamp);
      scheduleClear(remainingTime);
    } else {
      sanityClient
        .fetch(PORTFOLIO_QUERY)
        .then((result) => {
          if (!isMounted) return;
          setData(result);

          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ data: result, timestamp: Date.now() })
            );
            // Clear localStorage automatically 5 minutes from now
            scheduleClear(CACHE_DURATION);
          } catch {
            // Ignore storage quota errors
          }
        })
        .catch((err) => {
          if (!isMounted) return;
          console.error("Sanity API Error:", err);
          setError(err);
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    }

    return () => {
      isMounted = false;
      clearTimeout(clearTimer);
    };
  }, []);

  const value = useMemo(() => ({ data, loading, error }), [data, loading, error]);

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}