import { formatDistanceToNow } from "date-fns";

export default function transformSessionsToAttempts(sessions) {
  return sessions.map((item) => {
    const total = item.total || 0;
    let grade = "needs work";
    if (total <= 3) grade = "needs work";
    else if (total <= 6) grade = "average";
    else if (total <= 9) grade = "good";
    else if (total <= 12) grade = "excellent";

    return {
      session: item.id,
      name: item.station_table?.metadata_diagnosis || "Unknown station",
      score: String(total),
      grade,
      date: formatDistanceToNow(new Date(item.created_at), { addSuffix: true }),
    };
  });
}
