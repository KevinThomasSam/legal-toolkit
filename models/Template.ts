import { Schema, model, models } from "mongoose";

const TemplateSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: String,
    schema: { type: Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

export const Template = models.Template || model("Template", TemplateSchema);
