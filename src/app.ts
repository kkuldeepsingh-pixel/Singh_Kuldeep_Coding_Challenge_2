import express from "express";
import eventRoutes from "./api/v1/routes/eventRoutes";
import healthRoutes from "./api/v1/routes/healthRoutes";

const app = express();

app.use(express.json()); 
app.use("/api/v1", eventRoutes);
app.use("/api/v1", healthRoutes);
export default app;
