import supabaseClient from "@/lib/supabaseClient";


export async function getAllStations() {
  try {
    const { data, error } = await supabaseClient
      .from("stations")
      .select(`
        station_id,
        station_name,
        simulation_data_patient_script,
        simulation_data_ideas,
        simulation_data_concerns,
        simulation_data_expectations,
        simulation_data_key_information,
        metadata_diagnosis,
        metadata_knowledge
      `);

    if (error) {
      // Log the Supabase error details
      console.error("Supabase error in getAllStations:", error);
      // Throw a new Error to be caught in your UI or higher-level function
      throw new Error("Failed to fetch stations");
    }

    // Transform / map the data if needed
    const stations = data.map((station) => ({
      id: station.station_id,
      name: station.station_name,
      script: station.simulation_data_patient_script,
      ideas: station.simulation_data_ideas,
      concerns: station.simulation_data_concerns,
      expectations: station.simulation_data_expectations,
      keyInfo: station.simulation_data_key_information,
      diagnosis: station.metadata_diagnosis,
      relevantKnowledge: station.metadata_knowledge,
    }));

    return stations;
  } catch (err) {
    // In case the request fails (network error, etc.)
    console.error("Error in getAllStations:", err);
    // You may throw again or return an empty array
    throw err;
  }
}



export async function getStationForAssessment(stationId: string, supabaseServer) {
  // 1. Query the `stations` table, plus all related child tables
  const { data, error } = await supabaseServer
    .from("stations")
    .select(
      `
      id,
      station_id,
      station_name,

      metadata_instructions_where_you_are,
      metadata_instructions_who_the_patient_is,
      metadata_instructions_additional_information,
      metadata_instructions_special_note,
      metadata_instructions_what_you_must_do,

      metadata_diagnosis,
      metadata_knowledge,

      metadata_veto_veto_criteria,
      metadata_veto_max_veto_score,

      simulation_data_patient_script,
      simulation_data_ideas,
      simulation_data_concerns,
      simulation_data_expectations,
      simulation_data_key_information,

      dataGathering:stations_metadata_assessment_criteria_data_gathering(*),
      ips:stations_metadata_assessment_criteria_ips(*),
      management:stations_metadata_assessment_criteria_management(*),

      examFindings:stations_metadata_findings_exams(*),
      labFindings:stations_metadata_findings_labs(*)
    `
    )
    .eq("station_id", stationId) 
    .single();

  if (error) {
    console.error("Supabase error:", error);
    throw new Error(`Failed to fetch station ${stationId}.`);
  }

  // 2. Destructure all fields we need from the query result
  const {
    station_id,
    station_name,
    metadata_instructions_where_you_are,
    metadata_instructions_who_the_patient_is,
    metadata_instructions_additional_information,
    metadata_instructions_special_note,
    metadata_instructions_what_you_must_do,
    metadata_diagnosis,
    metadata_knowledge,
    metadata_veto_veto_criteria,
    metadata_veto_max_veto_score,
    simulation_data_patient_script,
    simulation_data_ideas,
    simulation_data_concerns,
    simulation_data_expectations,
    simulation_data_key_information,

    // Child table arrays
    dataGathering,
    ips,
    management,
    examFindings,
    labFindings,
  } = data;

  // 3. Convert child arrays to simpler arrays of strings (only the fields you need)
  const dataGatheringArr = dataGathering?.map((item) => item.criterion) || [];
  const ipsArr = ips?.map((item) => item.criterion) || [];
  const managementArr = management?.map((item) => item.criterion) || [];
  const examsArr = examFindings?.map((item) => item.exam) || [];
  const labsArr = labFindings?.map((item) => item.lab) || [];

  const processed = {
    stationId: station_id,
    stationName: station_name,

    instructions: {
      whereYouAre: metadata_instructions_where_you_are,
      whoThePatientIs: metadata_instructions_who_the_patient_is,
      additionalInformation: metadata_instructions_additional_information,
      specialNote: metadata_instructions_special_note,
      whatYouMustDo: metadata_instructions_what_you_must_do,
    },

    diagnosis: metadata_diagnosis,
    relevantKnowledge: metadata_knowledge,

    veto: {
      score: metadata_veto_max_veto_score,
      criterion: metadata_veto_veto_criteria,
    },

    patientInfo: {
      script: simulation_data_patient_script,
      ideas: simulation_data_ideas,
      concerns: simulation_data_concerns,
      expectations: simulation_data_expectations,
      keyInformation: simulation_data_key_information,
    },


    uniqueCriteria: {
      dataGathering: dataGatheringArr,
      interPersonalSkills: ipsArr,
      management: managementArr,
    },


    findings: {
      exams: examsArr,
      labs: labsArr,
    },
  };


  return processed;
}
