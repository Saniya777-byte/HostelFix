import { Router } from "express";
import complaintController from "../controllers/complaint.controller";

const router = Router();

router.use("/complaints", complaintController);

export default router;
