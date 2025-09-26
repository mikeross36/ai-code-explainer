import express from "express";
import { explainCode } from "../controllers/explainerController";

const explainerRouter = express.Router();

explainerRouter.post("/explain-code", explainCode);

export default explainerRouter;
