import { mockTrending } from "./mockTrending";

export const getTrending = async (language = "All", timeframe = "daily") => {
    if (language === "All") return mockTrending;

    return mockTrending.filter(repo => repo.language === language);
};
