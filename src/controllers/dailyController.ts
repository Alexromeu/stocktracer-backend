import { Request, Response } from "express";
import StockPriceModel from "../models/StockPrice";
import { sequelize } from "../models/db";
import { fetchDailyData } from "../services/alphaVantage/fetchDailyData"; 

const Stock = StockPriceModel(sequelize);

export const fetchDaily = async (req: Request, res: Response) => {
  const { symbol, days } = req.body;

  try {
    
    const dailyData = await fetchDailyData(symbol, days);

    const created = await Stock.bulkCreate(dailyData, {
      ignoreDuplicates: true,
    });

    res.status(201).json({
      message: `${created.length} daily entries saved`,
      symbol,
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch or save daily data" });
  }
};
