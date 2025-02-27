"use client";

import React, { useState, useEffect } from "react";
import { getAllStations } from "@/lib/db/dev";
import { Search } from "lucide-react";

export default function StationsList({
  isSessionActive,
  startSession,
  stopSession,
}) {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [activeStation, setActiveStation] = useState(null);

  // Fetch station data on mount
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const all = await getAllStations();
        setStations(all);
      } catch (err) {
        console.error("Error fetching stations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, []);

  // Filter logic for search
  const filteredStations = searchTerm
    ? stations.filter((stn) =>
        stn.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : stations;

  // Limit to 10 if no search
  const displayedStations = searchTerm
    ? filteredStations
    : filteredStations.slice(0, 10);

  // Handle Practice button logic
  const handlePractice = (station) => {
    // No session is active => start new session
    if (!isSessionActive) {
      startSession(station); // Pass the entire station object to startSession
      setActiveStation(station);
      return;
    }

    // If a session is active on the same station => stop it
    if (activeStation?.id === station.id) {
      stopSession();
      setActiveStation(null);
      return;
    }

    // If a different station is active => alert user
    alert("Another station is currently active. Please stop it first.");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full py-8">
        <p className="text-gray-600 text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto py-6">
      <h2 className="text-2xl font-bold mb-4">Practice Stations</h2>

      {/* Search bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Search stations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4">
        {searchTerm ? (
          <>
            Showing {displayedStations.length} result
            {displayedStations.length === 1 ? "" : "s"} for &quot;{searchTerm}
            &quot;
          </>
        ) : (
          <>
            Showing {displayedStations.length} of {stations.length} stations
          </>
        )}
      </p>

      {/* List of stations */}
      {displayedStations.length > 0 ? (
        <ul className="space-y-3">
          {displayedStations.map((station) => {
            // Station is considered active if it matches activeStation and a session is active
            const isActive =
              activeStation?.id === station.id && isSessionActive;

            return (
              <li
                key={station.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-white text-gray-900 shadow-sm"
              >
                <span className="font-medium">{station.name}</span>
                <button
                  onClick={() => handlePractice(station)}
                  className={`${
                    isActive
                      ? "bg-red-600 hover:bg-red-500"
                      : "bg-black hover:bg-gray-800"
                  } text-white px-4 py-2 rounded-md focus:outline-none`}
                >
                  {isActive ? "Stop" : "Practice"}
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No stations found matching &quot;{searchTerm}&quot;
        </div>
      )}
    </div>
  );
}
