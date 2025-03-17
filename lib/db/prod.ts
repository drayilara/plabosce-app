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

export async function getUserFields(userId: string) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Error fetching user data:", error);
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
  if (stationData.cms_media?.filename) {
    const filePath = `cms_media/${stationData.cms_media.filename}`;

    // For a public bucket:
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
