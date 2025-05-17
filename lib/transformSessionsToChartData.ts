import { differenceInDays } from "date-fns";

export default function transformSessionsToChartData(sessions) {
  const sorted = [...sessions].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  return sorted.map((session) => {
    const created  = new Date(session.created_at);
    const daysAgo  = differenceInDays(new Date(), created);

    let label = "Today";
    if (daysAgo === 1) label = "Yesterday";
    else if (daysAgo > 1) label = `${daysAgo} days ago`;

    return { date: label, score: session.total ?? 0 };
  });
}
