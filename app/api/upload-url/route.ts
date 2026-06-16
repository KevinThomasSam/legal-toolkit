import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/db";
import { isAllowedUpload, MAX_UPLOAD_BYTES, requireSession } from "@/lib/security";
import { createPresignedPutUrl, makeStorageKey } from "@/lib/s3";
import { Document } from "@/models/Document";

export const runtime = "nodejs";

const UploadRequest = z.object({
  fileName: z.string().min(1).max(180),
  contentType: z.string().min(1),
  fileSize: z.number().int().positive().max(MAX_UPLOAD_BYTES)
});

export async function POST(request: Request) {
  const { session, response } = await requireSession();
  if (response) return response;

  const parsed = UploadRequest.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  }

  if (!isAllowedUpload(parsed.data.contentType, parsed.data.fileSize)) {
    return NextResponse.json({ error: "Unsupported file type or size." }, { status: 400 });
  }

  await connectToDatabase();

  const key = makeStorageKey(parsed.data.fileName);
  const signedUrl = await createPresignedPutUrl(key, parsed.data.contentType);

  const document = await Document.create({
    ownerId: session.user.id,
    fileName: parsed.data.fileName,
    contentType: parsed.data.contentType,
    storageKey: key,
    status: "pending_upload"
  });

  return NextResponse.json({
    signedUrl,
    key,
    documentId: document._id.toString()
  });
}
