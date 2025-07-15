import { Router } from 'express'
import { getRepoContents } from '../controllers/github.controller.js';

const router = Router();

router.get('/', getRepoContents);

export default router;