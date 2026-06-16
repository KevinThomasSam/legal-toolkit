import { FileUploader } from "@/components/FileUploader";
import { RequestReviewButton } from "@/components/RequestReviewButton";

export default function WorkspacePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase text-clay">Workspace</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Upload and check documents</h1>
        <p className="mt-3 max-w-2xl text-stone-700">
          This flow uses presigned S3 PUT URLs and mocked issue generation. TODO: add auth and document ownership checks.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <FileUploader />
        <RequestReviewButton />
      </div>
    </section>
  );
}
