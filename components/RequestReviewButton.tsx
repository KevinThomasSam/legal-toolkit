"use client";

import { useState } from "react";

export function RequestReviewButton() {
  const [documentId, setDocumentId] = useState("");
  const [message, setMessage] = useState("");

  async function requestReview() {
    setMessage("Starting checkout...");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId })
    });

    if (!response.ok) {
      setMessage("Checkout failed. Add a document id and check environment values.");
      return;
    }

    const result = await response.json();
    window.location.href = result.checkoutUrl;
  }

  return (
    <section className="rounded-md border border-stone-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-ink">Request review</h2>
      <p className="mt-1 text-sm text-stone-600">Stripe sandbox checkout stub for human review.</p>
      <label className="mt-4 grid gap-2 text-sm font-medium text-stone-700">
        Document id
        <input value={documentId} onChange={(event) => setDocumentId(event.target.value)} placeholder="Paste document id" />
      </label>
      <button
        type="button"
        onClick={requestReview}
        disabled={!documentId}
        className="mt-4 bg-clay text-white hover:bg-clay/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Request review
      </button>
      {message ? <p className="mt-3 text-sm text-stone-600">{message}</p> : null}
    </section>
  );
}
