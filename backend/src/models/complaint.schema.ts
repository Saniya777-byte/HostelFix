import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    roomNo: {
      type: String,
      required: true,
      trim: true,
    },
    complaintType: {
      type: String,
      required: true,
      enum: ["electricity", "water", "cleaning", "internet", "others"],
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "resolved"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const ComplaintModel = mongoose.model("Complaint", complaintSchema);
