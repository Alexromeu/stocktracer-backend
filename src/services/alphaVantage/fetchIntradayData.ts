import axios from "axios";
import { TimeSeries } from "../../types/AlphaVantageResponse"
import { parseIntradayTimeSeries } from "../alphaVantage/helpers"
import type { PriceEntry } from "../../types/AlphaVantageResponse"

const ALPHA_VANTAGE_URL = "https://www.alphavantage.co/query";
const API_KEY = process.env.ALPHA_VANTAGE_KEY;


export async function fetchIntradayData(symbol: string, interval: string = "30min", limit : number = 10) {
  const response = await axios.get(ALPHA_VANTAGE_URL, {
    params: {
      function: "TIME_SERIES_INTRADAY",
      symbol,
      interval,
      apikey: API_KEY,
      outputsize: "full"
    },
  });
  
  const rawData = response.data[`Time Series (${interval})`] as TimeSeries;
  if (!rawData) throw new Error("Invalid intraday response");

  const timestamps = Object.keys(rawData).sort((a,b) => new Date(b).getTime() - new Date(a).getTime());
   const sliced = timestamps.slice(0, limit);

  const filteredData: Record<string, PriceEntry> = {};
  for (const time of sliced) {
    filteredData[time] = rawData[time]
  }

  return parseIntradayTimeSeries(rawData, symbol, interval);
}