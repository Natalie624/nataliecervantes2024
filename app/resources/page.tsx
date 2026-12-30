// app/resources/page.tsx

import { resources } from "@/content/resources";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 md:px-20 text-gray-800 pt-[120px]">
      {/* Header */}
      <section className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            Resources
          </span>
        </h1>
        <p className="text-lg text-gray-600">
          Download helpful resources and materials.
        </p>
      </section>

      {/* Resources Grid */}
      <section className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 auto-rows-max">
          {resources.map((resource) => (
            <a
              key={resource.file}
              href={resource.file}
              download
              className={`block ${resource.gradientClass} rounded-lg p-6 text-white hover:shadow-xl hover:scale-105 transition-all duration-300`}
            >
              <div className="flex flex-col items-center text-center h-full justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h2 className="text-xl font-bold mb-2">{resource.title}</h2>
                <p className="text-sm opacity-90">{resource.description}</p>
                <p className="mt-3 text-xs font-medium opacity-90">{resource.date}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
