export default function FilterBar({
  languages,
  selectedLang,
  onLangChange,
  timeframes,
  selectedTime,
  onTimeChange,
}) {
  return (
    <div className="flex flex-wrap gap-4 mb-8 justify-center">
      <select
        value={selectedLang}
        onChange={(e) => onLangChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      >
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>

      <select
        value={selectedTime}
        onChange={(e) => onTimeChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      >
        {timeframes.map((tf) => (
          <option key={tf} value={tf}>
            {tf}
          </option>
        ))}
      </select>
    </div>
  );
}
