import { TemplateLibrary } from "@/components/TemplateLibrary";
import { templates } from "@/lib/templates";

export default function TemplatesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase text-clay">Template Library</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">JSON-backed starter templates</h1>
        <p className="mt-3 max-w-2xl text-stone-700">
          Pick a template and fill the schema-driven form. TODO: render finalized documents from these values.
        </p>
      </div>
      <TemplateLibrary templates={templates} />
    </section>
  );
}
