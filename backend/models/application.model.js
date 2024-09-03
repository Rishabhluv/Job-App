import mongoose from "mongoose";
import { Job } from "./job.model.js";
import { User } from "./user.model.js";

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId, // from which job this application is from
      ref: "Job",
      required: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId, // person who applied for this job
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);
export const Application = mongoose.model("Application", applicationSchema);
