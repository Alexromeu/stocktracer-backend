import { Request, Response } from "express";
import StockPriceModel from "../models/StockPrice";
import { sequelize } from "../models/db";
import { fetchDailyData } from "../services/alphaVantage/fetchDailyData";

const Stock = StockPriceModel(sequelize);

export const getPrices = async (req: Request, res: Response) => {
  const { symbol } = req.params;
  const limit = Number(req.query.limit) || 5;
  const days = limit; // Use limit as the fallback fetch range

  try {
    let prices = await Stock.findAll({
      where: { symbol },
      order: [["timestamp", "DESC"]],
      limit,
    });

    if (prices.length < limit) {
      console.warn(`📡 No DB data for ${symbol}. Fetching from Alpha Vantage...`);
      
      const dailyData = await fetchDailyData(symbol, days);

      if (!dailyData.length) {
        return res.status(404).json({ error: `No external data found for symbol: ${symbol}` });
      }

      await Stock.bulkCreate(dailyData, { ignoreDuplicates: true });

      prices = await Stock.findAll({
        where: { symbol },
        order: [["timestamp", "DESC"]],
        limit,
      });
    }

    res.json(prices);
  } catch (error) {
    console.error("❌ Error retrieving prices:", error);
    res.status(500).json({ error: "Failed to retrieve or fetch data" });
  }
};
