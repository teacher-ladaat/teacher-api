import { Router } from "express";
import { getAllSites, getSiteById } from "../controllers/sites.controller.js";

const router = Router();

router.get('/', getAllSites);

router.get('/:id', getSiteById);

export default router;