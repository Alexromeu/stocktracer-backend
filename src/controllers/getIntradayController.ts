import { Request, Response } from "express";
import ItradayPriceModel from "../models/IntradayPrice";
import { sequelize } from "../models/db";
import { fetchIntradayData } from "../services/alphaVantage/fetchIntradayData";

const Stock = ItradayPriceModel(sequelize);

export const getIntradayPrices = async (req: Request, res: Response) => {
  const { symbol, interval } = req.params;
  const limit = Number(req.query.limit) || 50;

  try {
    let prices = await Stock.findAll({
      where: { symbol, interval },
      order: [["timestamp", "DESC"]],
      limit,
    });

    if (prices.length < limit) {
      console.warn(`📡 Not enough intraday data for ${symbol} (${interval}). Fetching from Alpha Vantage...`);

      const intradayData = await fetchIntradayData(symbol, interval, limit);

      if (!intradayData.length) {
        return res.status(404).json({ error: `No external intraday data found for symbol: ${symbol}` });
      }

      await Stock.bulkCreate(intradayData, { ignoreDuplicates: true });

      prices = await Stock.findAll({
        where: { symbol, interval },
        order: [["timestamp", "DESC"]],
        limit,
      });
    }

    res.json(prices);
  } catch (error) {
    console.error("❌ Error retrieving intraday prices:", error);
    res.status(500).json({ error: "Failed to retrieve or fetch intraday data" });
  }
};
