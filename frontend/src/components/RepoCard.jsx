export default function RepoCard({ repo }) {
  return (
    <div className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-lg rounded-xl p-6 hover:scale-105 hover:shadow-2xl transition-transform duration-300">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-blue-500">
        <a href={repo.url} target="_blank" rel="noopener noreferrer">
          {repo.name}
        </a>
      </h2>
      <p className="text-gray-700 dark:text-gray-300 mb-4 min-h-[48px]">
        {repo.description || "No description"}
      </p>
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09L5.5 11.545 1 7.91l6.061-.91L10 2l2.939 5.0 6.061.91-4.5 3.635 1.378 6.545z" />
          </svg>
          {repo.stars}
        </span>
        <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-xs">
          {repo.language_tag || "Unknown"}
        </span>
      </div>
    </div>
  );
}
