import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { connectToDatabase } from "@/lib/db";
import { requireSession } from "@/lib/security";
import { Document } from "@/models/Document";
import { ReviewRequest } from "@/models/ReviewRequest";

export const runtime = "nodejs";

const CheckoutRequest = z.object({
  documentId: z.string().min(1)
});

export async function POST(request: Request) {
  const { session: authSession, response } = await requireSession();
  if (response) return response;

  const parsed = CheckoutRequest.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "documentId is required." }, { status: 400 });
  }

  await connectToDatabase();

  const document = await Document.findOne({
    _id: parsed.data.documentId,
    ownerId: authSession.user.id
  });

  if (!document) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  const review = await ReviewRequest.create({
    documentId: parsed.data.documentId,
    requesterEmail: authSession.user.email,
    status: "checkout_started"
  });

  const secretKey = process.env.STRIPE_SECRET_KEY || "";
  const priceId = process.env.STRIPE_REVIEW_PRICE_ID || "";

  if (!secretKey || secretKey.includes("replace") || !priceId || priceId.includes("replace")) {
    return NextResponse.json({
      checkoutUrl: `/workspace?checkout=stub&review=${review._id.toString()}`,
      reviewRequestId: review._id.toString()
    });
  }

  const stripe = new Stripe(secretKey);
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: process.env.STRIPE_SUCCESS_URL,
    cancel_url: process.env.STRIPE_CANCEL_URL,
    metadata: {
      reviewRequestId: review._id.toString(),
      documentId: parsed.data.documentId
    }
  });

  review.stripeSessionId = checkoutSession.id;
  await review.save();

  return NextResponse.json({
    checkoutUrl: checkoutSession.url,
    reviewRequestId: review._id.toString()
  });
}
