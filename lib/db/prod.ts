import { supabase } from "@/lib/supabaseClient";

export async function updateUserField(
  userId: string,
  fieldName: string,
  newValue: any
) {
  try {
    const { data, error } = await supabase
      .from("users")
      .update({ [fieldName]: newValue })
      .eq("id", userId);

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error updating user field:", err);
    throw err;
  }
}


export async function getUserFields(userId: string) {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error fetching user data:", err);
    throw err;
  }
}


export async function getModulePageMap(userId, page = 1, pageSize = 10) {
  try {
    console.log("Fetching modules with stats for user:", userId);
    const from = (page - 1) * pageSize;
    const to = page * pageSize - 1;

    const { data, error, count } = await supabase
      .from("modules")
      .select(
        `
        id,
        name,
        image,
        stations!metadata_module_id(count),
        attempts!left(stations)
      `,
        { count: "exact" }
      )
      .eq("attempts.user_id", userId)
      .order("id", { ascending: true })
      .range(from, to);

    if (error) {
      console.error("Supabase error:", error);
      throw error;
    }

    if (!data) {
      throw new Error("No data returned from query");
    }

    const modules = data.map((mod) => {
      const total = mod.stations?.[0]?.count ?? 0;
      const done = mod.attempts?.[0]?.stations?.length ?? 0;
      const status =
        done === 0
          ? "not started"
          : done < total
          ? "in-progress"
          : "complete";

      return {
        moduleId: mod.id,
        module: mod.name,
        image: mod.image,
        stats: total,
        completed: done,
        status,
      };
    });

    return { modules, total: count };
  } catch (err) {
    console.error("Error in getModulePageMap:", err);
    throw err;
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
            total,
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
            (acc, curr) => acc + (curr.total ?? 0),
            0
          );
          averageScore = totalScore / sessions.length;
        }

        // Determine grade
        let grade = "needs work";
        if (averageScore <= 3) grade = "needs work";
        else if (averageScore <= 6) grade = "average";
        else if (averageScore <= 9) grade = "good";
        else if (averageScore <= 12) grade = "excellent";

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

export async function getStationMap(stationIdString, userId) {
  // 1) Get user's station_time
  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("station_time")
    .eq("id", userId)
    .single();

  if (userError) {
    console.error("Error fetching user:", userError);
    throw userError;
  }
  if (!userData) {
    throw new Error("User not found");
  }

  // 2) Get station record (including station primary key `id`,
  //    which is needed to fetch labs + exams).
  //    We also grab the filename from `cms_media`.
  const { data: stationData, error: stationError } = await supabase
    .from("stations")
    .select(
      `
      id,
      station_name,
      metadata_module_id,
      metadata_instructions_where_you_are,
      metadata_instructions_who_the_patient_is,
      metadata_instructions_additional_information,
      metadata_instructions_special_note,
      metadata_instructions_what_you_must_do,
      metadata_diagnosis,
      metadata_knowledge,
      metadata_images_id,
      cms_media(filename),
      metadata_veto_veto_criteria,
      metadata_veto_max_veto_score,
      simulation_data_patient_script,
      simulation_data_ideas,
      simulation_data_concerns,
      simulation_data_expectations,
      simulation_data_key_information
    `
    )
    .eq("station_id", stationIdString) // station_id is the TEXT field
    .single();

  if (stationError) {
    console.error("Error fetching station:", stationError);
    throw stationError;
  }
  if (!stationData) {
    throw new Error("Station not found");
  }

  // 3) Fetch the module name from `modules`, using stationData.metadata_module_id
  let moduleName = null;
  if (stationData.metadata_module_id) {
    const { data: moduleData, error: moduleError } = await supabase
      .from("modules")
      .select("name")
      .eq("id", stationData.metadata_module_id)
      .single();

    if (moduleError) {
      console.error("Error fetching module:", moduleError);
      throw moduleError;
    }

    // moduleData could be null if no module found, so handle that:
    moduleName = moduleData?.name ?? null;
  }

  // 4) Fetch labs array from `stations_metadata_findings_labs`
  //    using the station table's PK (stationData.id) as _parent_id
  let labs = [];
  if (stationData.id) {
    const { data: labsData, error: labsError } = await supabase
      .from("stations_metadata_findings_labs")
      .select("lab")
      .eq("_parent_id", stationData.id);

    if (labsError) {
      console.error("Error fetching labs:", labsError);
      throw labsError;
    }
    // labsData is an array of objects: { lab: "some-lab-value" }
    labs = labsData.map((item) => item.lab).filter(Boolean);
  }

  // 5) Fetch exams array from `stations_metadata_findings_exams`
  //    using the station table's PK (stationData.id) as _parent_id
  let exams = [];
  if (stationData.id) {
    const { data: examsData, error: examsError } = await supabase
      .from("stations_metadata_findings_exams")
      .select("exam")
      .eq("_parent_id", stationData.id);

    if (examsError) {
      console.error("Error fetching exams:", examsError);
      throw examsError;
    }
    // examsData is an array of objects: { exam: "some-exam-value" }
    exams = examsData.map((item) => item.exam).filter(Boolean);
  }

  // 6) Build a public URL for the file if filename exists
  let imageUrl = null;
  /* @ts-ignore */
  if (stationData.cms_media?.filename) {
    /* @ts-ignore */
    const filePath = `cms_media/${stationData.cms_media.filename}`;

    // For a public bucket:

    /* @ts-ignore */
    const { data: publicData, error: publicError } = await supabase.storage
      .from("payload-cms") // your bucket name
      .getPublicUrl(filePath);

    if (!publicError && publicData) {
      imageUrl = publicData.publicUrl;
    }
  }

  // 7) Combine everything into one final object
  return {
    time: userData.station_time,
    name: stationData.station_name,
    moduleId: stationData.metadata_module_id,
    whereYouAre: stationData.metadata_instructions_where_you_are,
    whoThePatientIs: stationData.metadata_instructions_who_the_patient_is,
    additionalInfo: stationData.metadata_instructions_additional_information,
    additionalNote: stationData.metadata_instructions_special_note,
    whatYouMustDo: stationData.metadata_instructions_what_you_must_do,
    diagnosis: stationData.metadata_diagnosis,
    knowledge: stationData.metadata_knowledge,
    imageId: stationData.metadata_images_id,
    /* @ts-ignore */
    imageName: stationData.cms_media?.filename ?? null,
    vetoCriteria: stationData.metadata_veto_veto_criteria,
    vetoScore: stationData.metadata_veto_max_veto_score,
    patientScript: stationData.simulation_data_patient_script,
    ideas: stationData.simulation_data_ideas,
    concerns: stationData.simulation_data_concerns,
    expectations: stationData.simulation_data_expectations,
    keyInfo: stationData.simulation_data_key_information,
    moduleName,
    labs,
    exams,
    imageUrl,
  };
}

export async function getStationById(stationId) {
  try {
    const { data, error } = await supabase
      .from("stations")
      .select(
        `
        station_id,
        station_name,
        simulation_data_patient_script,
        simulation_data_ideas,
        simulation_data_concerns,
        simulation_data_expectations,
        simulation_data_key_information,
        metadata_diagnosis,
        metadata_knowledge
      `
      )
      .eq("station_id", stationId)
      .single(); // returns a single object instead of an array

    if (error) {
      console.error("Supabase error in getStationById:", error);
      throw new Error("Failed to fetch station");
    }

    // Transform the returned record into your desired shape:
    return {
      id: data.station_id,
      name: data.station_name,
      script: data.simulation_data_patient_script,
      ideas: data.simulation_data_ideas,
      concerns: data.simulation_data_concerns,
      expectations: data.simulation_data_expectations,
      keyInfo: data.simulation_data_key_information,
      diagnosis: data.metadata_diagnosis,
      relevantKnowledge: data.metadata_knowledge,
    };
  } catch (err) {
    console.error("Error in getStationById:", err);
  }
}

export async function insertCompletedSession(
  apiResponse,
  userId,
  moduleId,
  stationId,
  time,
  mock = undefined,
  conversationData = [],
  where = "completed_sessions"
) {
  try {
    const parsedData = apiResponse;
    const ipsData =
      parsedData.domains.find((d) => d.domain === "Interpersonal Skills") || {};
    const dataGData =
      parsedData.domains.find((d) => d.domain === "Data Gathering") || {};
    const mgtData =
      parsedData.domains.find((d) => d.domain === "Management") || {};
    const totalScore = Math.round(
      (ipsData.score || 0) + (dataGData.score || 0) + (mgtData.score || 0)
    );

    const insertObj = {
      user: userId,
      module: moduleId,
      station: stationId,
      total: totalScore,
      ips_score: ipsData.score || 0,
      data_g_score: dataGData.score || 0,
      mgt_score: mgtData.score || 0,
      ips_strength: ipsData.strengths || [],
      ips_weakness: ipsData.weaknesses || [],
      ips_recommendation: ipsData.recommendations || [],
      data_g_strength: dataGData.strengths || [],
      data_g_weakness: dataGData.weaknesses || [],
      data_g_recommendation: dataGData.recommendations || [],
      mgt_strength: mgtData.strengths || [],
      mgt_weakness: mgtData.weaknesses || [],
      mgt_recommendation: mgtData.recommendations || [],
      conversation: conversationData,
      time: time,
    };

    if (mock) {
      /* @ts-ignore */
      insertObj.mock_id = mock;
    }

    const { data, error } = await supabase
      .from(where)
      .insert([insertObj])
      .select("id");

    if (error) {
      throw new Error(`Error inserting row: ${error.message}`);
    }

    return data?.[0]?.id;
  } catch (err) {
    console.error("Failed to insert completed session:", err);
    throw err;
  }
}

export async function getResult(sessionId, table) {
  const { data, error } = await supabase
    .from(table)
    .select(
      `
      *,
      stations ( station_name, station_id ),
      modules ( name, id )
    `
    )
    .eq("id", sessionId)
    .single();

  console.log(data);
  if (error) throw new Error(error.message);
  return data;
}

export async function updateResult(sessionId, text, table) {
  const { data, error } = await supabase
    .from(table)
    .update({ notes: text })
    .eq("id", sessionId);

  if (error) console.error("Failed to update notes:", error.message);
}

export async function addStationAttempt(userId, moduleId, stationId) {
  // 1) Check if there's already a row for this user + module
  let { data: attempt, error } = await supabase
    .from("attempts")
    .select("*")
    .eq("user_id", userId)
    .eq("module_id", moduleId)
    .single();

  if (error && error.code !== "PGRST116") {
    // "PGRST116" => no rows returned from single().
    // If the error is something else, we handle/throw it.
    console.log("Eror: ", error);
    throw new Error(error.message);
  }

  // 2) If no existing attempt record for (userId, moduleId), insert a new one
  if (!attempt) {
    const { data: newAttempt, error: insertErr } = await supabase
      .from("attempts")
      .insert({
        user_id: userId,
        module_id: moduleId,
        stations: [stationId],
      })
      .single();

    if (insertErr) {
      console.log("Eror: ", insertErr);
      throw new Error(insertErr.message);
    }
    return newAttempt;
  }

  // 3) If we do have an existing row, check if station already in array
  const currentStations = attempt.stations || [];
  if (currentStations.includes(stationId)) {
    // Station already present, abort.
    return;
  }

  // 4) Otherwise, push new station to stations array
  currentStations.push(stationId);

  const { data: updatedAttempt, error: updateErr } = await supabase
    .from("attempts")
    .update({ stations: currentStations })
    .eq("id", attempt.id)
    .single();

  if (updateErr) {
    throw new Error(updateErr.message);
  }

  return updatedAttempt;
}

export async function getCompletedSessionsForStation(userId, stationId) {
  const { data, error } = await supabase
    .from("completed_sessions")
    .select(
      `
      *,
      station_table:station (
        station_name
      )
    `
    )
    .eq("user", userId)
    .eq("station", stationId);

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function getMocksCompletedByUser(userId) {
  const { data, error } = await supabase
    .from("users")
    .select("mocks_and_sessions")
    .eq("id", userId)
    .single();
  if (error) console.log(error);
  return data?.mocks_and_sessions;
}

export async function addUniqueMockForUser(userId, mock, sessions) {
  const { data, error } = await supabase
    .from("users")
    .select("mocks_and_sessions")
    .eq("id", userId)
    .single();
  if (error) throw error;
  const currentEntries = data?.mocks_and_sessions || [];
  if (currentEntries.some((entry) => entry.mock === mock)) return;
  const newEntries = [...currentEntries, { mock, sessions }];
  const { error: updateError } = await supabase
    .from("users")
    .update({ mocks_and_sessions: newEntries })
    .eq("id", userId);
  if (updateError) throw updateError;
}

export async function getSessionsForMock(userId, mockId) {
  const { data, error } = await supabase
    .from("users")
    .select("mocks_and_sessions")
    .eq("id", userId)
    .single();

  if (error) throw error;

  const entries = data?.mocks_and_sessions || [];
  const entry = entries.find((item) => item.mock === mockId);
  return entry ? entry.sessions : [];
}

export async function getMockSessionsRecords(sessionIds) {
  const { data, error } = await supabase
    .from("mock_sessions")
    .select("*, station:stations(metadata_diagnosis)")
    .in("id", sessionIds);

  if (error) throw error;

  return data.map((record) => ({
    ...record,
    diagnosis: record.station ? record.station.metadata_diagnosis : null,
  }));
}

export async function getAllCompletedStations(userId) {
  const { data, error } = await supabase
    .from("completed_sessions")
    .select(
      `
      *,
      station_table:station (
        station_name
      )
    `
    )
    .eq("user", userId);

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function getSubscription(userId: string) {
  if (!userId) {
    console.log("No user ID provided.");
    return null;
  }

  const { data, error } = await supabase
    .from("users")
    .select("subscription")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Error fetching subscription:", error);
    return null;
  }

  return data?.subscription || null;
}

export async function getSubData(userId: string) {
  if (!userId) throw new Error("No user ID provided");

  const { data, error } = await supabase
    .from("users")
    .select("subscription")
    .eq("id", userId)
    .single();

  if (error) throw error;

  return data?.subscription ?? null;
}


export async function checkIfUserHasSubscription(userId: string) {
  if (!userId) {
    console.log("No user ID provided.");
    return false;
  }

  const { data, error } = await supabase
    .from("users")
    .select("subscription")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Error fetching subscription:", error);
    return false;
  }

  if (!data?.subscription) {
    console.log("No subscription found for user.");
    return false;
  }

  const { expiration_date, status } = data.subscription;
  const expirationDate = new Date(expiration_date);
  const now = new Date();

  if (status === "expired") {
    console.log("Subscription expired.");
    return false;
  }

  if (now > expirationDate) {
    console.log("Subscription expired.");

    await supabase
      .from("users")
      .update({ subscription: { ...data.subscription, status: "expired" } })
      .eq("id", userId);

    return false;
  }

  console.log("Subscription active.");
  return true;
}

export const createUserIfNew = async (newUser) => {
  console.log("createUserIfNew was called");
  try {
    // 1. Check if user row already exists
    const { data: existingUser, error: fetchError } = await supabase
      .from("users")
      .select("*")
      .eq("id", newUser.id)
      .maybeSingle();

    if (fetchError) console.log("user existence check error: ", fetchError);

    console.log("existingUser: ", existingUser);
    // 2. If user does not exist, insert them
    if (!existingUser) {
      const { error: insertError } = await supabase.from("users").insert({
        id: newUser.id,
        email: newUser.email,
      });
      if (insertError) console.log("User insertion error: ", insertError);

      // Return true indicating we inserted a brand-new user
      return true;
    }

    // If user already exists, return false (not new)
    return false;
  } catch (error) {
    console.log("This error is expecterd:", error);
  }
};

export async function getUserCompletedSessions(userId: string) {
  if (!userId) {
    console.error("User ID is required.");
    return [];
  }

  const { data, error } = await supabase
    .from("completed_sessions")
    .select("*")
    .eq("user", userId);

  if (error) {
    console.error("Error fetching sessions:", error);
    return [];
  }

  return data;
}

export async function createMockStations(stationIds, mockId) {
  // Query the stations table to fetch the module value for each station.
  const { data, error } = await supabase
    .from("stations")
    .select("station_id, metadata_module_id")
    .in("station_id", stationIds);

  if (error) {
    console.error("Error fetching stations:", error);
    throw error;
  }

  // Create a lookup map from station_id to its module (metadata_module_id).
  const stationMap = data.reduce((map, item) => {
    map[item.station_id] = item.metadata_module_id;
    return map;
  }, {});

  // Build the stations array with the "STN-" prefix, progressive position, and module.
  const stations = stationIds.map((stationId, index) => ({
    station: `${stationId}`, // Append "STN-" prefix.
    mock_id: mockId,
    module: stationMap[stationId] || null, // Fallback to null if not found.
    position: index + 1,
  }));

  // Return the final payload object.
  return { stations, mockId };
}

export async function getDashboardData(userId: string) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  try {
    // Get user data
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (userError) throw userError;

    // Get unique completed stations count
    const { data: completedData, error: completedError } = await supabase
      .from("completed_sessions")
      .select("station")
      .eq("user", userId);

    if (completedError) throw completedError;

    // Count unique stations
    const uniqueCompletedStations = new Set(completedData.map(session => session.station)).size;

    // Get total stations count
    const { count: totalStations, error: stationsError } = await supabase
      .from("stations")
      .select("*", { count: "exact", head: true });

    if (stationsError) throw stationsError;

    // Get all completed sessions for the chart
    const { data: recentSessions, error: sessionsError } = await supabase
      .from("completed_sessions")
      .select(`
        *,
        station_table:station (
          station_name
        )
      `)
      .eq("user", userId)
      .order("created_at", { ascending: true });

    if (sessionsError) throw sessionsError;

    return {
      userFields: userData,
      completedStations: uniqueCompletedStations,
      totalStations: totalStations || 0,
      recentSessions: recentSessions || []
    };
  } catch (err) {
    console.error("Error fetching dashboard data:", err);
    throw err;
  }
}
