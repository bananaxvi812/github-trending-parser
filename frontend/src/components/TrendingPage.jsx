import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import RepoCard from "../components/RepoCard";
import { languages } from "../data/languages";

function FilterBar({
  languages,
  selectedLang,
  onLangChange,
  timeframes,
  selectedTime,
  onTimeChange,
}) {
  const [searchLang, setSearchLang] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredLanguages = languages.filter((lang) =>
    lang.name.toLowerCase().includes(searchLang.toLowerCase())
  );

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 relative">
      {/* Селектор языков */}
      <div className="relative">
        <button
          onClick={() => setIsOpen((p) => !p)}
          className="border border-gray-300 rounded-xl px-3 py-2 w-56 bg-white text-gray-800 flex justify-between items-center hover:bg-gray-50 focus:ring-2 focus:ring-blue-500"
        >
          <span>{selectedLang}</span>
          <svg
            className={`w-4 h-4 ml-2 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute bg-white border border-gray-200 rounded-xl shadow-lg mt-2 w-72 max-h-72 overflow-y-auto z-20 text-gray-800">
            {/* Поиск */}
            <div className="sticky top-0 bg-white p-2 border-b">
              <input
                type="text"
                placeholder="Search languages..."
                value={searchLang}
                onChange={(e) => setSearchLang(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
              />
            </div>

            {/* Список языков */}
            {filteredLanguages.length ? (
              filteredLanguages.map((lang) => (
                <button
                  key={lang.name}
                  onClick={() => {
                    onLangChange(lang.name);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-2 w-full text-left px-4 py-2 transition hover:bg-blue-50 ${
                    selectedLang === lang.name
                      ? "bg-blue-100 font-semibold text-blue-800"
                      : "text-gray-800"
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-gray-200"
                    style={{ backgroundColor: lang.color }}
                  ></span>
                  {lang.name}
                </button>
              ))
            ) : (
              <p className="text-gray-400 text-sm px-4 py-3">No results</p>
            )}
          </div>
        )}
      </div>

      {/* Временные промежутки */}
      <div className="flex gap-2">
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => onTimeChange(tf)}
            className={`px-3 py-2 rounded-xl border transition ${
              selectedTime === tf
                ? "bg-blue-500 text-white border-blue-500"
                : "border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {tf.charAt(0).toUpperCase() + tf.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function TrendingPage() {
  const [language, setLanguage] = useState("All");
  const [timeframe, setTimeframe] = useState("daily");

  const { data = [], isLoading, error } = useQuery({
    queryKey: ["trending", language, timeframe],
    queryFn: async () => {
      const res = await fetch(
        `http://localhost:8000/trending?language=${language}&timeframe=${timeframe}`
      );
      if (!res.ok) throw new Error("Failed to fetch trending repos");
      return res.json();
    },
    keepPreviousData: true,
  });

  const timeframes = ["daily", "weekly", "monthly"];

  const filteredData =
    language === "All"
      ? data
      : data.filter(
          (repo) =>
            repo.language_tag &&
            repo.language_tag.toLowerCase() === language.toLowerCase()
        );

  if (isLoading)
    return <p className="text-center mt-10 text-lg">Loading trending repos...</p>;

  if (error)
    return (
      <p className="text-center mt-10 text-lg text-red-500">
        Error fetching repos: {error.message}
      </p>
    );

  return (
    <div className="max-w-7xl mx-auto px-4">
      <FilterBar
        languages={languages}
        selectedLang={language}
        onLangChange={setLanguage}
        timeframes={timeframes}
        selectedTime={timeframe}
        onTimeChange={setTimeframe}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filteredData.length ? (
          filteredData.map((repo) => <RepoCard key={repo.url} repo={repo} />)
        ) : (
          <p className="text-center col-span-full text-gray-400">
            No repositories found.
          </p>
        )}
      </div>
    </div>
  );
}
