import React, { useState } from "react"

export const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = useState("")

  const handleSearch = e => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-lg mx-auto">
      <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full shadow-lg overflow-hidden p-2">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full bg-transparent text-white placeholder-blue-100/70 focus:outline-none px-4 py-2 text-lg"
          disabled={loading}
        />
        <button
          type="submit"
          className="bg-white text-blue-600 rounded-full p-3 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
          disabled={loading}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>
    </form>
  )
}
