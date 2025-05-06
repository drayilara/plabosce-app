"use client";

import React, { createContext, useContext, useState } from "react";

const NavContext = createContext(null);

export const NavProvider = ({ children }) => {
  const [collapsed, setCollapsed] = useState(true);
  const [userFields, setUserFields] = useState(null);
  const [totalStations, setTotalStations] = useState(0);
  const [completedStations, setCompletedStations] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [active, setActive] = useState("dashboard");

  console.log("still looping. from nav..")
  
  const value = {
    collapsed,
    setCollapsed,
    userFields,
    setUserFields,
    totalStations,
    setTotalStations,
    completedStations,
    setCompletedStations,
    chartData,
    setChartData,
    active,
    setActive,
  };

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
};

export const useNavContext = () => {
  return useContext(NavContext);
};
