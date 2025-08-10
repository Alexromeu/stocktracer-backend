import { Request, Response } from "express";
import ItradayPriceModel from "../models/IntradayPrice";
import { sequelize } from "../models/db";
import { fetchIntradayData } from "../services/alphaVantage/fetchIntradayData";

const Stock = ItradayPriceModel(sequelize);

export const fetchIntraday = async (req: Request, res: Response) => {
  const { symbol, interval } = req.params;
  const limit = parseInt(req.query.limit as string, 10) || 50;
 

  try {
    const stockData = await fetchIntradayData(symbol, interval, limit);
    const created = await Stock.bulkCreate(stockData, {
      ignoreDuplicates: true,
    });

    res.status(201).json({
      message: `${created.length} intraday entries saved`,
      symbol,
      interval,
      limit
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch or save intraday data" });
  }
};

