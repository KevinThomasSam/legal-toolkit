"use client";

import { useMemo, useState } from "react";
import type { TemplateDefinition } from "@/lib/templates";

export function TemplateLibrary({ templates }: { templates: TemplateDefinition[] }) {
  const [selectedSlug, setSelectedSlug] = useState(templates[0]?.slug);
  const [values, setValues] = useState<Record<string, string>>({});

  const selected = useMemo(
    () => templates.find((template) => template.slug === selectedSlug) ?? templates[0],
    [selectedSlug, templates]
  );

  const fields = Object.entries(selected.schema.properties);

  function updateValue(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="space-y-3">
        {templates.map((template) => (
          <button
            key={template.slug}
            type="button"
            onClick={() => {
              setSelectedSlug(template.slug);
              setValues({});
            }}
            className={`w-full justify-start border text-left ${
              selected.slug === template.slug
                ? "border-moss bg-moss text-white"
                : "border-stone-200 bg-white text-ink hover:bg-stone-50"
            }`}
          >
            <span>
              <span className="block font-semibold">{template.title}</span>
              <span className="block text-xs opacity-80">{template.description}</span>
            </span>
          </button>
        ))}
      </div>

      <section className="rounded-md border border-stone-200 bg-white p-5">
        <h2 className="text-xl font-semibold text-ink">{selected.title}</h2>
        <p className="mt-1 text-sm text-stone-600">{selected.description}</p>

        <form className="mt-5 grid gap-4 sm:grid-cols-2">
          {fields.map(([name, field]) => (
            <label key={name} className="grid gap-2 text-sm font-medium text-stone-700">
              {field.title}
              <input
                type={field.format === "date" ? "date" : field.type === "number" ? "number" : "text"}
                value={values[name] ?? ""}
                onChange={(event) => updateValue(name, event.target.value)}
                required={selected.schema.required?.includes(name)}
              />
            </label>
          ))}
        </form>

        <div className="mt-5 rounded-md bg-stone-950 p-4 text-xs text-stone-100">
          <pre className="overflow-auto">{JSON.stringify({ template: selected.slug, data: values }, null, 2)}</pre>
        </div>
      </section>
    </div>
  );
}
