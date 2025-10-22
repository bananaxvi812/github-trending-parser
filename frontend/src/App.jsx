import TrendingPage from "./components/TrendingPage";
import { FaGithub } from "react-icons/fa";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      {/* Header */}
      <header className="relative overflow-hidden py-12 px-4">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 animate-gradient-x opacity-80 blur-2xl -z-10"></div>

        {/* Header content */}
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-center drop-shadow-lg">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
              GitHub Trending
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-200 text-lg text-center max-w-2xl">
            Explore trending repositories every day, week, or month. Built with React, Tailwind, and React Query.
          </p>

          {/* GitHub Button */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <FaGithub className="w-5 h-5" />
            Go to GitHub
          </a>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow py-8 px-4">
        <TrendingPage />
      </main>

      {/* Footer */}
      <footer className="text-center p-4 text-gray-400 bg-gray-800">
          🛠️ GitHub Trending Parser – explore repositories effortlessly. 
          Created with ❤️ by <span className="font-semibold">банан812</span>.
      </footer>
    </div>
  );
}
