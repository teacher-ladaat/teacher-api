import { Router } from "express";
import { getFromOtherServer } from "../controllers/proxy.controller.js";

const router = Router();

router.use('/', getFromOtherServer);

export default router;