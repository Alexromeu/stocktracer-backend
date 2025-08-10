import intradayRoutes from "./intradayRoute";
import dailyRoutes from "./dailyRoute";
import getPrices from "./getDataRoute"
import express, { Application } from 'express';
import getIntradayPrices from "./getIntradayPrices"
import cors from "cors"

export const app: Application = express();

app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"]
}))


app.use("/api", getIntradayPrices)
app.use("/api", intradayRoutes);
app.use("/api", dailyRoutes);
app.use("/api", getPrices);


