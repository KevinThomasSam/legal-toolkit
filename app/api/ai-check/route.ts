import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/db";
import { mockDocumentIssues } from "@/lib/ai-checks";
import { requireSession } from "@/lib/security";
import { Document } from "@/models/Document";

const CheckRequest = z.object({
  documentId: z.string().min(1)
});

export async function POST(request: Request) {
  const { session, response } = await requireSession();
  if (response) return response;

  const parsed = CheckRequest.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "documentId is required." }, { status: 400 });
  }

  await connectToDatabase();

  const document = await Document.findOne({
    _id: parsed.data.documentId,
    ownerId: session.user.id
  });

  if (!document) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  return NextResponse.json({
    documentId: parsed.data.documentId,
    issues: mockDocumentIssues(parsed.data.documentId)
  });
}
