import express from "express";
import { ENV } from "../config/env.js";

const app = express();
const PORT = ENV.PORT || 3000;

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
