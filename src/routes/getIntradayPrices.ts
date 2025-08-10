import { Router } from "express";
import { getIntradayPrices } from "../controllers/getIntradayController";

const router = Router();

router.get("/intraday/:symbol/:interval", getIntradayPrices);

export default router;