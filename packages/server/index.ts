import express from "express";
import cors from "cors";
import helmet from "helmet";
import logger from "./utils/logger";
import type { Request, Response, NextFunction } from "express";
import explainerRouter from "./routes/explainerRoutes";

const clientOrigin = process.env.CLIENT_ORIGIN as string;

const app = express();

app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
    methods: ["GET", "POST"],
  })
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/explainer", explainerRouter);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  return res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => logger.info(`Server is runnin on port ${PORT}`));
