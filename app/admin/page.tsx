import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/security";
import { ReviewRequest } from "@/models/ReviewRequest";

export const dynamic = "force-dynamic";

type ReviewRow = {
  _id: string;
  documentId: string;
  requesterEmail?: string;
  status: string;
  createdAt?: Date;
};

async function getReviewRequests(): Promise<ReviewRow[]> {
  try {
    await connectToDatabase();
    const rows = await ReviewRequest.find().sort({ createdAt: -1 }).limit(20).lean();
    return rows.map((row: any) => ({
      ...row,
      _id: row._id.toString(),
      documentId: row.documentId?.toString()
    }));
  } catch {
    return [];
  }
}

export default async function AdminPage() {
  const { isAdmin } = await requireAdmin();

  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-semibold text-ink">Admin access required</h1>
        <p className="mt-3 max-w-2xl text-stone-700">
          Sign in with an admin account to view review requests.
        </p>
      </section>
    );
  }

  const rows = await getReviewRequests();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase text-clay">Admin</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Review requests</h1>
        <p className="mt-3 max-w-2xl text-stone-700">
          Minimal queue scaffold for authenticated admin users.
        </p>
      </div>

      <div className="overflow-hidden rounded-md border border-stone-200 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-stone-100 text-stone-600">
            <tr>
              <th className="px-4 py-3">Request</th>
              <th className="px-4 py-3">Document</th>
              <th className="px-4 py-3">Requester</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="px-4 py-5 text-stone-600" colSpan={5}>
                  No review requests yet, or MongoDB is not configured.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row._id} className="border-t border-stone-200">
                  <td className="px-4 py-3 font-medium text-ink">{row._id}</td>
                  <td className="px-4 py-3 text-stone-600">{row.documentId}</td>
                  <td className="px-4 py-3 text-stone-600">{row.requesterEmail || "Not captured"}</td>
                  <td className="px-4 py-3 text-stone-600">{row.status}</td>
                  <td className="px-4 py-3 text-stone-600">
                    {row.createdAt ? new Date(row.createdAt).toLocaleString() : "-"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
