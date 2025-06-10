import {supabase} from "@/lib/supabaseClient";


export async function getAllStations() {
  try {
    const { data, error } = await supabase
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



export async function getStationForAssessment(stationId: string) {
  const { data, error } = await supabase
    .rpc("get_station_for_assessment", { station_id_param: stationId })
    .single();

    console.log("data from RPC: ", data);
  if (error) {
    console.error("Supabase RPC error:", error);
    throw new Error(`Failed to fetch and process station ${stationId}.`);
  }

  // The data is already in the exact shape you need. No more processing!
  return data;
}