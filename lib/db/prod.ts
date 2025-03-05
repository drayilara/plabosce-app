import supabase from "@/lib/supabaseClient";

export async function updateUserField(
  userId: string,
  fieldName: string,
  newValue: any
) {
  const { data, error } = await supabase
    .from("users")
    .update({ [fieldName]: newValue })
    .eq("id", userId);

  if (error) {
    console.error("Error updating user field:", error);
    return null;
  }
  return data;
}


export async function getModulePageMap(userId) {
  try {
    const { data, error } = await supabase
      .from("modules")
      .select(
        `
        id,
        name,
        stations!metadata_module_id(count),
        attempts!left(
          stations
        )
      `
      )
      // Filter attempts for the specified user
      .eq("attempts.user_id", userId)
      // Sort modules by ID for a stable order
      .order("id", { ascending: true });

    if (error) throw error;

    // 3) Transform each module into your desired object shape
    const modules = data.map((mod) => {
      // Total number of stations for this module
      const totalStations = mod.stations?.[0]?.count ?? 0;
      // How many stations this user has completed (from attempts table)
      const userStations = mod.attempts?.[0]?.stations?.length ?? 0;

      // 4) Determine status
      let status = "not started";
      if (userStations > 0 && userStations < totalStations) {
        status = "in-Progress";
      } else if (userStations === totalStations && totalStations > 0) {
        status = "complete";
      }

      return {
        moduleId: mod.id,
        module: mod.name,
        stats: totalStations,
        status,
      };
    });

    return modules;
  } catch (err) {
    console.error("Error fetching modules with stats:", err);
    return [];
  }
}


export async function getStationsMap(moduleId, userId) {
  try {
    // Query the modules table, then join stations and completed_sessions
    const { data, error } = await supabase
      .from("modules")
      .select(
        `
        name,
        stations!metadata_module_id(
          station_id,
          station_name,
          completed_sessions!left(
            score,
            "user"
          )
        )
      `
      )
      .eq("id", moduleId)
      .eq("stations.completed_sessions.user", userId)
      .single(); // Expect exactly one module

    if (error) throw error;


    return {
      moduleName: data.name,
      stations: data.stations.map((station) => {
        // All completed sessions for this station & user
        const sessions = station.completed_sessions ?? [];
        const attempted = sessions.length > 0;

        // Calculate average score
        let averageScore = 0;
        if (attempted) {
          const totalScore = sessions.reduce(
            (acc, curr) => acc + (curr.score ?? 0),
            0
          );
          averageScore = totalScore / sessions.length;
        }

        // Determine grade
        let grade = "not attemped";
        if (averageScore === 0) grade = "not attempted";
        else if (averageScore < 2) grade = "needs work";
        else if (averageScore === 2) grade = "average";
        else if (averageScore === 3) grade = "good";
        else if (averageScore === 4) grade = "excellent";


        return {
          name: station.station_name,
          id: station.station_id,
          attempted,
          averageScore,
          grade,
        };
      }),
    };
  } catch (err) {
    console.log("Error fetching module stations with user data:", err);
    return null;
  }
}
