import { Schema, model, models } from "mongoose";

const DocumentSchema = new Schema(
  {
    ownerId: String,
    fileName: { type: String, required: true },
    contentType: String,
    storageKey: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending_upload", "uploaded", "checked", "review_requested"],
      default: "pending_upload"
    }
  },
  { timestamps: true }
);

export const Document = models.Document || model("Document", DocumentSchema);
