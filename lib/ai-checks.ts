export type AiIssue = {
  severity: "low" | "medium" | "high";
  title: string;
  message: string;
  location: string;
};

export function mockDocumentIssues(documentId: string): AiIssue[] {
  // TODO: Replace with deterministic checks or a real LLM call using the document text.
  return [
    {
      severity: "high",
      title: "Missing governing law",
      message: "The document does not clearly identify the applicable state law.",
      location: "General terms"
    },
    {
      severity: "medium",
      title: "Undefined effective date",
      message: "Add a concrete effective date or define when the agreement starts.",
      location: "Opening paragraph"
    },
    {
      severity: "low",
      title: "Review signature block",
      message: `Confirm authorized signer details for document ${documentId}.`,
      location: "Signature section"
    }
  ];
}
