import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { User } from "@/models/User";

type AuthenticatedSession = {
  user: {
    id: string;
    email?: string | null;
  };
};

export const ALLOWED_UPLOAD_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain"
];

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export async function requireSession() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      session: null,
      response: NextResponse.json({ error: "Authentication required." }, { status: 401 })
    };
  }

  return { session: session as AuthenticatedSession, response: null };
}

export async function requireAdmin() {
  const { session, response } = await requireSession();
  if (response) return { session: null, isAdmin: false };

  const user = await User.findById(session.user.id).select("role").lean<{ role?: string }>();
  return {
    session,
    isAdmin: user?.role === "admin"
  };
}

export function isAllowedUpload(contentType: string, fileSize: number) {
  return ALLOWED_UPLOAD_TYPES.includes(contentType) && fileSize > 0 && fileSize <= MAX_UPLOAD_BYTES;
}
