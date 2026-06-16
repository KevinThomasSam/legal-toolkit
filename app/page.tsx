import Link from "next/link";

const states = ["CA", "DE", "FL", "NY", "TX", "WA"];

const businessTypes = [
  "LLC",
  "Corporation",
  "Sole Proprietor",
  "Partnership",
  "Nonprofit",
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-stone-50">
      {/* Grid Background */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(to_right,#d6d3d1_1px,transparent_1px),linear-gradient(to_bottom,#d6d3d1_1px,transparent_1px)]
          bg-[size:48px_48px]
          opacity-20
        "
      />

      {/* Ambient Glow Left */}
      <div
        className="
          absolute
          -left-40
          -top-40
          h-[700px]
          w-[700px]
          rounded-full
          bg-orange-100
          opacity-40
          blur-3xl
        "
      />

      {/* Ambient Glow Right */}
      <div
        className="
          absolute
          right-0
          top-20
          h-[600px]
          w-[600px]
          rounded-full
          bg-blue-100
          opacity-25
          blur-3xl
        "
      />

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left Section */}
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-white/60 bg-white/80 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm backdrop-blur">
              AI-Powered Legal Workspace
            </div>

            <h1
              className="
                max-w-4xl
                text-5xl
                font-bold
                tracking-tight
                text-transparent
                bg-gradient-to-r
                from-stone-900
                via-stone-800
                to-stone-500
                bg-clip-text
                md:text-7xl
              "
            >
              Create, review, and manage business documents with confidence.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-600">
              Prepare professional agreements, organize important business
              documents, and receive intelligent review recommendations before
              finalizing critical decisions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/templates"
                className="
                  rounded-xl
                  bg-stone-900
                  px-6
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  hover:scale-[1.02]
                  hover:shadow-xl
                "
              >
                Create Document
              </Link>

              <Link
                href="/workspace"
                className="
                  rounded-xl
                  border
                  border-stone-300
                  bg-white/80
                  px-6
                  py-3
                  font-semibold
                  text-stone-800
                  backdrop-blur
                  transition-all
                  hover:bg-white
                "
              >
                Open Workspace
              </Link>
            </div>

            {/* Form Card */}
            <div
              className="
                mt-12
                rounded-3xl
                border
                border-white/60
                bg-white/80
                p-6
                shadow-xl
                backdrop-blur-md
              "
            >
              <h2 className="mb-5 text-lg font-semibold text-stone-900">
                Start a New Document
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-stone-700">
                    State
                  </span>

                  <select
                    name="state"
                    defaultValue="DE"
                    className="
                      rounded-xl
                      border
                      border-stone-300
                      bg-white
                      px-4
                      py-3
                    "
                  >
                    {states.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-stone-700">
                    Business Type
                  </span>

                  <select
                    name="businessType"
                    defaultValue="LLC"
                    className="
                      rounded-xl
                      border
                      border-stone-300
                      bg-white
                      px-4
                      py-3
                    "
                  >
                    {businessTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-6">
            <div
              className="
                rounded-3xl
                border
                border-white/60
                bg-white/80
                p-6
                shadow-2xl
                backdrop-blur-md
              "
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-stone-900">
                  Document Review Insights
                </h2>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  Analysis Complete
                </span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "Missing Party Information",
                    risk: "Medium Risk",
                  },
                  {
                    title: "Effective Date Not Defined",
                    risk: "High Risk",
                  },
                  {
                    title: "Signature Requirements Need Review",
                    risk: "Low Risk",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="
                      rounded-2xl
                      border
                      border-stone-200
                      bg-white
                      p-4
                      transition-all
                      hover:shadow-md
                    "
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-stone-900">
                        {item.title}
                      </h3>

                      <span className="text-xs font-semibold text-amber-700">
                        {item.risk}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-stone-500">
                      Review recommended before final execution.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid gap-4 md:grid-cols-3">
              <div
                className="
                  rounded-2xl
                  border
                  border-white/60
                  bg-white/80
                  p-5
                  shadow-lg
                  backdrop-blur
                "
              >
                <h3 className="font-semibold text-stone-900">
                  Smart Templates
                </h3>

                <p className="mt-2 text-sm text-stone-600">
                  Professionally structured business agreements.
                </p>
              </div>

              <div
                className="
                  rounded-2xl
                  border
                  border-white/60
                  bg-white/80
                  p-5
                  shadow-lg
                  backdrop-blur
                "
              >
                <h3 className="font-semibold text-stone-900">
                  AI Review
                </h3>

                <p className="mt-2 text-sm text-stone-600">
                  Automated issue detection and review suggestions.
                </p>
              </div>

              <div
                className="
                  rounded-2xl
                  border
                  border-white/60
                  bg-white/80
                  p-5
                  shadow-lg
                  backdrop-blur
                "
              >
                <h3 className="font-semibold text-stone-900">
                  Secure Workspace
                </h3>

                <p className="mt-2 text-sm text-stone-600">
                  Manage and organize all business documents in one place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}