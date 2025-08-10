import { PriceEntry } from "../../types/AlphaVantageResponse";

export function parseTimeSeries(
  rawData: Record<string, PriceEntry>,
  symbol: string

) {
  
  return Object.entries(rawData).map(([timestamp, prices]) => ({
    symbol,
    timestamp: new Date(timestamp),
    open: parseFloat(prices["1. open"]),
    high: parseFloat(prices["2. high"]),
    low: parseFloat(prices["3. low"]),
    close: parseFloat(prices["4. close"]),
    volume: parseInt(prices["5. volume"], 10),
  }));
}

export function parseIntradayTimeSeries(
  rawData: Record<string, PriceEntry>,
  symbol: string,
  interval: string
) {
  return Object.entries(rawData).map(([timestamp, prices]) => ({
    symbol,
    interval,
    timestamp: new Date(timestamp),
    open: parseFloat(prices["1. open"]),
    high: parseFloat(prices["2. high"]),
    low: parseFloat(prices["3. low"]),
    close: parseFloat(prices["4. close"]),
    volume: parseInt(prices["5. volume"], 10),
  }));
}