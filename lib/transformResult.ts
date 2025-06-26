export function transformPrimaryFetch(session: any) {
  return {
    performanceFeedBack: {
      interpersonalSkills: { score: String(session.ips_score || 0) },
      dataGathering: { score: String(session.data_g_score || 0) },
      management: { score: String(session.mgt_score || 0) },
      timetaken: { time: session.time || "00:00" },
    },

    station: session.stations?.metadata_diagnosis || "",
    stationId: session.stations?.station_id || "",
    moduleId: session.modules?.id || "",
    module: session.modules?.name || "",
    score: String(session.total || 0),
    text: session.notes || "",
  };
}


export function transformSecondaryFetch(session: any) {
  return {
    performanceDetails: {
      ips: {
        strength: session.ips_strength || [],
        weakness: session.ips_weakness || [],
        recommendation: session.ips_recommendation || [],
        score: String(session.ips_score || 0),
      },
      data_g: {
        strength: session.data_g_strength || [],
        weakness: session.data_g_weakness || [],
        recommendation: session.data_g_recommendation || [],
        score: String(session.data_g_score || 0),
      },
      mgt: {
        strength: session.mgt_strength || [],
        weakness: session.mgt_weakness || [],
        recommendation: session.mgt_recommendation || [],
        score: String(session.mgt_score || 0),
      },
    },
  };
}
