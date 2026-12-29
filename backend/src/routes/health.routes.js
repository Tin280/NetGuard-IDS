import express from "express";
import {checkHealth} from "../controllers/heath.controller.js";

const router = express.Router();

router.get("/", checkHealth);

export default router;