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
    throw err;
  }
}


export async function getUserFields(userId: string) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    console.log("Error fetching user data:", error);
    return null;
  }

  return data;
}

export async function getModulePageMap(userId, page = 1, pageSize = 5) {
  try {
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

    if (error) throw error;

    const modules = data.map((mod) => {
      const total = mod.stations?.[0]?.count ?? 0;
      const done = mod.attempts?.[0]?.stations?.length ?? 0;
      const status =
        done === 0 ? "not started" : done < total ? "in-progress" : "complete";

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
          metadata_diagnosis,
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
          diagnosis: station.metadata_diagnosis,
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
      voice,
      voice_style,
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
    .eq("station_id", stationIdString)
    .single();

  if (stationError) {
    console.error("Error fetching station:", stationError);
    throw stationError;
  }
  if (!stationData) {
    throw new Error("Station not found");
  }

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

    moduleName = moduleData?.name ?? null;
  }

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

    labs = labsData.map((item) => item.lab).filter(Boolean);
  }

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

    exams = examsData.map((item) => item.exam).filter(Boolean);
  }

  let imageUrl = null;
  /* @ts-ignore */
  if (stationData.cms_media?.filename) {
    /* @ts-ignore */
    const filePath = `cms_media/${stationData.cms_media.filename}`;

    /* @ts-ignore */
    const { data: publicData, error: publicError } = await supabase.storage
      .from("payload-cms")
      .getPublicUrl(filePath);

    if (!publicError && publicData) {
      imageUrl = publicData.publicUrl;
    }
  }

  return {
    time: userData.station_time,
    name: stationData.station_name,
    moduleId: stationData.metadata_module_id,
    whereYouAre: stationData.metadata_instructions_where_you_are,
    whoThePatientIs: stationData.metadata_instructions_who_the_patient_is,
    additionalInfo: stationData.metadata_instructions_additional_information,
    additionalNote: stationData.metadata_instructions_special_note,
    whatYouMustDo: stationData.metadata_instructions_what_you_must_do,
    voice: stationData.voice,
    style: stationData.voice_style,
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
      .single();

    if (error) {
      console.error("Supabase error in getStationById:", error);
      throw new Error("Failed to fetch station");
    }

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

export async function getInitialResultPayload(sessionId, table) {
  const { data, error } = await supabase
    .from(table)
    .select(
      `
      ips_score,
      data_g_score,
      mgt_score,
      time,
      total,
      notes,
      stations ( metadata_diagnosis, station_id ),
      modules ( name, id )
    `
    )
    .eq("id", sessionId)
    .single();

  console.log(data);
  if (error) throw new Error(error.message);
  return data;
}

/* ---------- 1. IPS performance ---------- */
export async function fetchIpsPerformance(sessionId) {
  const { data, error } = await supabase
    .from('completed_sessions')
    .select(
      'ips_strength, ips_weakness, ips_recommendation, ips_score'
    )
    .eq('id', sessionId)
    .single();

  if (error) throw new Error(error.message);

  return {
    strength: data?.ips_strength ?? [],
    weakness: data?.ips_weakness ?? [],
    recommendation: data?.ips_recommendation ?? [],
    score: String(data?.ips_score ?? 0),
  };
}

/* ---------- 2. DATA-G performance ---------- */
export async function fetchDataGPerformance(sessionId) {
  const { data, error } = await supabase
    .from('completed_sessions')
    .select(
      'data_g_strength, data_g_weakness, data_g_recommendation, data_g_score'
    )
    .eq('id', sessionId)
    .single();

  if (error) throw new Error(error.message);

  return {
    strength: data?.data_g_strength ?? [],
    weakness: data?.data_g_weakness ?? [],
    recommendation: data?.data_g_recommendation ?? [],
    score: String(data?.data_g_score ?? 0),
  };
}

/* ---------- 3. MGT performance ---------- */
export async function fetchMgtPerformance(sessionId) {
  const { data, error } = await supabase
    .from('completed_sessions')
    .select(
      'mgt_strength, mgt_weakness, mgt_recommendation, mgt_score'
    )
    .eq('id', sessionId)
    .single();

  if (error) throw new Error(error.message);

  return {
    strength: data?.mgt_strength ?? [],
    weakness: data?.mgt_weakness ?? [],
    recommendation: data?.mgt_recommendation ?? [],
    score: String(data?.mgt_score ?? 0),
  };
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
        metadata_diagnosis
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

export const isNewUser = async (newUser) => {
  const { data, error } = await supabase
    .from("users")
    .select("id")
    .eq("id", newUser.id)
    .maybeSingle();

  if (error) throw error;
  return !data;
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

  // Return the final payload object
  return { stations, mockId };
}

export async function getStationsCount() {
  const { count, error } = await supabase
    .from("stations")
    .select("id", { count: "exact", head: true });

  if (error) throw error;
  return count ?? 0;
}

export async function getUserSubscriptionStatus(userId: string) {
  console.log("called writer: ")
  // pull the subscription JSONB for this user
  const { data, error } = await supabase
    .from("users")
    .select("subscription")
    .eq("id", userId)
    .single();

  if (error || !data?.subscription) return null;

  let { status, expiration_date } = data.subscription;

  // if it was “paid” but has passed its expiration date, mark as “expired”
  if ((status === "paid" || status === "tester") && expiration_date) {
    console.log("entered writer conditions... ")
    const expired = new Date(expiration_date) < new Date();
    if (expired) {
      console.log("entered writer conditions and set status to expired... ")
      status = "expired";
      await supabase
        .from("users")
        .update({
          subscription: { ...data.subscription, status, plan: null },
          stripe: null
        })
        .eq("id", userId);
    }
  }

  return status; // "paid" | "trial" | "expired"  | "tester" | "extended"
}

/* ===== user event tracking ===== */


export async function writeUserEvent(id: string, updates: Record<string, any>) {
  const payload = { id, ...updates };
  return supabase
    .from("user_events")
    .upsert(payload, { onConflict: "id" });
}

export async function fetchUserEvent(
  id: string,
  columns: string = '*',              // e.g. 'last_session_date, hit_limit_date'
) {
  return supabase
    .from('user_events')
    .select(columns)
    .eq('id', id)
    .single();                        // one row → { data, error }
}

/* example usage */
/* await writeUserEvent("user-uuid", {
  last_session_date: new Date().toISOString().split("T")[0],
  hit_limit_date: null,
  payment_date: null,
  custom_field: "value",
}); */

export async function cacheMock({ db, userId, success, mock, mockId }) {
  // Input validation
  if (!db || !userId || typeof success !== 'boolean' || !mock || !mockId) {
    const reason = "Invalid input: 'db' instance and all other parameters are required and must be the correct type.";
    console.error(reason);
    return { success: false, reason: reason };
  }

  try {
    // 1. Fetch the user's current 'cached_mocks' array using the provided db instance.
    const { data: userData, error: fetchError } = await db
      .from('users')
      .select('cached_mocks')
      .eq('id', userId)
      .single();

    if (fetchError) {
      console.error('Error fetching user data:', fetchError);
      return { success: false, reason: `Failed to fetch user data: ${fetchError.message}`, error: fetchError };
    }

    // 2. Prepare the new array of cached mocks.
    // If 'cached_mocks' is null or undefined, start with an empty array.
    const existingMocks = userData?.cached_mocks || [];

    // 3. Create the new entry for the cache.
    const newMockEntry = {
      mockId,
      success,
      mock,
      cachedAt: new Date().toISOString(), // Add a timestamp for the cache entry.
    };

    // 4. Append the new mock entry to the array.
    const updatedMocks = [...existingMocks, newMockEntry];

    // 5. Update the user's record with the new 'cached_mocks' array.
    const { data: updateData, error: updateError } = await db
      .from('users')
      .update({ cached_mocks: updatedMocks })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) {
      console.error('Error updating user mocks:', updateError);
      return { success: false, reason: `Failed to update user mocks: ${updateError.message}`, error: updateError };
    }

    console.log('Successfully cached mock result for user:', userId);
    return { success: true, data: updateData };

  } catch (error) {
    // This is a catch-all for any other unexpected synchronous errors.
    console.error('An unexpected error occurred during cache operation:', error);
    return { success: false, reason: `An unexpected error occurred: ${error.message}`, error };
  }
}

export async function updateCachedMockSuccessStatus({ db, userId, mockId, success }) {
  // Input validation
  if (!db || !userId || !mockId || typeof success !== 'boolean') {
    const reason = "Invalid input: 'db', 'userId', 'mockId', and 'success' are required and must be the correct type.";
    console.error(reason);
    return { success: false, reason: reason };
  }

  try {
    // 1. Fetch the user's current 'cached_mocks' array.
    const { data: userData, error: fetchError } = await db
      .from('users')
      .select('cached_mocks')
      .eq('id', userId)
      .single();

    if (fetchError) {
      console.error('Error fetching user data:', fetchError);
      return { success: false, reason: `Failed to fetch user data: ${fetchError.message}`, error: fetchError };
    }

    const existingMocks = userData?.cached_mocks || [];
    
    // 2. Find the index of the mock to update.
    const mockIndex = existingMocks.findIndex(m => m.mockId === mockId);

    if (mockIndex === -1) {
      const reason = `Mock with ID '${mockId}' not found for user '${userId}'.`;
      console.error(reason);
      return { success: false, reason: reason };
    }

    // 3. Create a new array with the updated mock to avoid direct mutation.
    const updatedMocks = [...existingMocks];
    updatedMocks[mockIndex] = {
      ...updatedMocks[mockIndex], // Preserve existing fields
      success: success,            // Update the success field
      updatedAt: new Date().toISOString() // Add an update timestamp
    };

    // 4. Update the user's record with the modified 'cached_mocks' array.
    const { data: updateData, error: updateError } = await db
      .from('users')
      .update({ cached_mocks: updatedMocks })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) {
      console.error('Error updating user mocks:', updateError);
      return { success: false, reason: `Failed to update user mock status: ${updateError.message}`, error: updateError };
    }

    console.log(`Successfully updated mock '${mockId}' for user:`, userId);
    return { success: true, data: updateData };

  } catch (error) {
    // This is a catch-all for any other unexpected synchronous errors.
    console.error('An unexpected error occurred during the update operation:', error);
    return { success: false, reason: `An unexpected error occurred: ${error.message}`, error };
  }
}