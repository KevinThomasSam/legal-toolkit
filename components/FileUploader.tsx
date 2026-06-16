"use client";

import { useState } from "react";
import type { AiIssue } from "@/lib/ai-checks";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export function FileUploader() {
  const [documentId, setDocumentId] = useState("");
  const [status, setStatus] = useState("Choose a document to upload.");
  const [issues, setIssues] = useState<AiIssue[]>([]);

  async function uploadFile(file: File) {
    if (file.size > MAX_UPLOAD_BYTES) {
      setStatus("File is too large. Choose a file under 10 MB.");
      return;
    }

    setStatus("Requesting upload URL...");

    const presignResponse = await fetch("/api/upload-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName: file.name,
        contentType: file.type || "application/octet-stream",
        fileSize: file.size
      })
    });

    if (!presignResponse.ok) {
      setStatus("Upload URL failed. Check S3 and MongoDB environment values.");
      return;
    }

    const { signedUrl, documentId: newDocumentId } = await presignResponse.json();

    setStatus("Uploading directly to storage...");
    const uploadResponse = await fetch(signedUrl, {
      method: "PUT",
      headers: { "Content-Type": file.type || "application/octet-stream" },
      body: file
    });

    if (!uploadResponse.ok) {
      setStatus("Direct upload failed. Check bucket CORS and credentials.");
      return;
    }

    setDocumentId(newDocumentId);
    setStatus("Uploaded. Ready for mocked AI checks.");
  }

  async function runCheck() {
    if (!documentId) return;

    setStatus("Running mocked AI check...");
    const response = await fetch("/api/ai-check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId })
    });
    const result = await response.json();
    setIssues(result.issues ?? []);
    setStatus("Mock check complete.");
  }

  return (
    <section className="rounded-md border border-stone-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-ink">Upload document</h2>
      <p className="mt-1 text-sm text-stone-600">{status}</p>

      <input
        className="mt-4 w-full"
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void uploadFile(file);
        }}
      />

      {documentId ? (
        <div className="mt-4 rounded-md border border-stone-200 p-3 text-sm">
          <p className="font-medium text-ink">Document id</p>
          <p className="break-all text-stone-600">{documentId}</p>
          <button type="button" onClick={runCheck} className="mt-3 bg-moss text-white hover:bg-moss/90">
            Run AI check
          </button>
        </div>
      ) : null}

      {issues.length > 0 ? (
        <div className="mt-5 space-y-3">
          <h3 className="font-semibold text-ink">AI checklist</h3>
          {issues.map((issue) => (
            <article key={`${issue.title}-${issue.location}`} className="rounded-md border border-stone-200 p-3">
              <p className="text-xs font-semibold uppercase text-clay">{issue.severity}</p>
              <h4 className="mt-1 font-medium text-ink">{issue.title}</h4>
              <p className="mt-1 text-sm text-stone-600">{issue.message}</p>
              <p className="mt-2 text-xs text-stone-500">{issue.location}</p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
