import { Router } from "express";
import { fetchDaily } from "../controllers/dailyController";

const router = Router();

router.post("/fetch-daily", fetchDaily);

export default router;
