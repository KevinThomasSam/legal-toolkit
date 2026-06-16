import { Schema, model, models } from "mongoose";

const ReviewRequestSchema = new Schema(
  {
    documentId: { type: Schema.Types.ObjectId, ref: "Document", required: true },
    requesterEmail: String,
    stripeSessionId: String,
    status: {
      type: String,
      enum: ["draft", "checkout_started", "paid", "in_review", "complete"],
      default: "draft"
    }
  },
  { timestamps: true }
);

export const ReviewRequest =
  models.ReviewRequest || model("ReviewRequest", ReviewRequestSchema);
