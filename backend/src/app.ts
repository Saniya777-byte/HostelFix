import express from "express";
import cors from "cors";
import complaintRoutes from "./routes/complaint.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "HostelFix API running",
  });
});

app.use("/api", complaintRoutes);

export default app;
