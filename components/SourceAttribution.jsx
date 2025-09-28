import React from "react"

export const SourceAttribution = ({ sources }) => {
  if (sources.length === 0) {
    return null
  }

  return (
    <div className="bg-black/20 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/10 mt-8">
      <h4 className="font-semibold text-lg mb-2 text-blue-100">Data Sources</h4>
      <ul className="list-disc list-inside space-y-1">
        {sources.map((source, index) => (
          <li key={index} className="truncate">
            <a
              href={source.uri}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-200 underline transition-colors"
              title={source.title}
            >
              {source.title || new URL(source.uri).hostname}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
