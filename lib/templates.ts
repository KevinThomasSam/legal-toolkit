import nda from "@/data/templates/nda.json";
import contractor from "@/data/templates/contractor-agreement.json";
import operating from "@/data/templates/operating-agreement.json";

export type TemplateField = {
  type: "string" | "number";
  title: string;
  format?: string;
};

export type TemplateDefinition = {
  slug: string;
  title: string;
  description: string;
  schema: {
    type: "object";
    required?: string[];
    properties: Record<string, TemplateField>;
  };
};

export const templates = [nda, contractor, operating] as TemplateDefinition[];
