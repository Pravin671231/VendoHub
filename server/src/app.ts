import express, { type Application } from "express";
import cors from "./middlewares/corsMiddleware";
import notFoundHandler from "./middlewares/notFoundHandler";
import errorHandler from "./middlewares/errorHandler";

const app: Application = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors);


// routes



// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
