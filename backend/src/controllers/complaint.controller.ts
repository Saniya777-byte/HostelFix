import { Router, Request, Response } from "express";
import { ComplaintService } from "../services/complaint.service";

const router = Router();
const complaintService = new ComplaintService();

router.post("/", async (req: Request, res: Response) => {
  try {
    const complaint = await complaintService.createComplaint(req.body);

    return res.status(201).json({
      success: true,
      message: "Complaint created",
      data: complaint,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/", async (req: Request, res: Response) => {
  try {
    const complaints = await complaintService.getAllComplaints(req.query as any);

    return res.status(200).json({
      success: true,
      message: "Complaints fetched",
      data: complaints,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const complaint = await complaintService.getComplaintById(req.params.id as string);

    return res.status(200).json({
      success: true,
      message: "Complaint fetched",
      data: complaint,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const updated = await complaintService.updateComplaint(req.params.id as string, req.body);

    return res.status(200).json({
      success: true,
      message: "Complaint updated",
      data: updated,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const deleted = await complaintService.deleteComplaint(req.params.id as string);

    return res.status(200).json({
      success: true,
      message: "Complaint deleted",
      data: deleted,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
