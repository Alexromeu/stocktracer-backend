import axios from "axios";
import { TimeSeries } from "../../types/AlphaVantageResponse"
import { parseTimeSeries } from "../alphaVantage/helpers"
import type { PriceEntry } from "../../types/AlphaVantageResponse"

const ALPHA_VANTAGE_URL = "https://www.alphavantage.co/query"
const API_KEY = process.env.ALPHA_VANTAGE_KEY

export async function fetchDailyData(symbol: string, days: number) {
  const response = await axios.get(ALPHA_VANTAGE_URL, {
    params: {
      function: "TIME_SERIES_DAILY",
      symbol,
      apikey: API_KEY,
      outputsize: "full"
    },
  });


  const rawData = response.data["Time Series (Daily)"] as TimeSeries;
  const dates = Object.keys(rawData).sort((a, b) => new Date(b).getTime() - new Date (a).getTime());
  const slicedDates = dates.slice(0, days);

  const filteredData: Record<string, PriceEntry> = {};
  for (const date of slicedDates) {
    filteredData[date] = rawData[date]; 
  }

  if (!rawData) throw new Error("Invalid response");
  
  return parseTimeSeries(filteredData, symbol);
}

