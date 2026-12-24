import express, { type Application } from "express";
import cors from "./middlewares/corsMiddleware";
import notFoundHandler from "./middlewares/notFoundHandler";
import errorHandler from "./middlewares/errorHandler";
import mainRouter from "./routes/mainRoutes";
import pino from "./middlewares/loggerMiddleware";
const app: Application = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(pino);
app.use(cors);

// routes
app.use("/api/v1", mainRouter);

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
