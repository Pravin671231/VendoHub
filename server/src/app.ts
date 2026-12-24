import express, { type Application } from "express";

const app: Application = express();

// 1. Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;
