import { differenceInDays, differenceInMonths } from "date-fns";

export default function transformSessionsToChartData(sessions, mode) {
  return sessions.map((session) => {
    const created = new Date(session.created_at);
    let score = session.total || 0;

    // Example: if mode is "week", label as 1d ago, 2d ago
    // If mode is "month", label as 1 month ago, 2 months ago
    let label = "Today";
    if (mode === "week") {
      const daysAgo = differenceInDays(new Date(), created);
      if (daysAgo > 0) label = `${daysAgo}d ago`;
    } else if (mode === "month") {
      const monthsAgo = differenceInMonths(new Date(), created);
      if (monthsAgo > 0) label = `${monthsAgo} month${monthsAgo > 1 ? "s" : ""} ago`;
    }

    return {
      date: label,
      score,
    };
  });
}