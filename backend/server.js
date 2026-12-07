import express from "express";
import cors from "cors";
import { tools, facts, currencyRates } from "./data.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "toolbox-api" }));
app.get("/api/tools", (_req, res) => res.json({ count: tools.length, tools }));
app.get("/api/facts", (_req, res) => res.json({ count: facts.length, facts }));
app.get("/api/currency-rates", (_req, res) => res.json({
  base: "INR",
  rates: currencyRates,
  disclaimer: "Demonstration rates only; these are not live market rates."
}));

app.use((req, res) => res.status(404).json({ error: `Endpoint not found: ${req.method} ${req.path}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`Toolbox API listening on http://localhost:${PORT}`));
