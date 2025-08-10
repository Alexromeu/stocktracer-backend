import { Router } from "express";
import { fetchIntraday } from "../controllers/intradayController";

const router = Router();

router.post("/fetch-intraday/:symbol/:interval", fetchIntraday);

export default router;
