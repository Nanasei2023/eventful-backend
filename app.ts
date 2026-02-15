import express from "express";
import authRoutes from "./routes/authRoutes";
import eventRoutes from "./routes/eventRoutes";

const app = express();
app.use(express.json());

app.use("/api/events", eventRoutes);

app.get("/", (req, res) => {
  res.send("Server is working");
});

app.use("/api/auth", authRoutes);

export default app;
