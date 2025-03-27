"use client";

import React, { createContext, useContext, useState } from "react";

const NavContext = createContext(null);

export const NavProvider = ({ children }) => {
  const [collapsed, setCollapsed] = useState(true);
  const [userFields, setUserFields] = useState(null);
  const [totalStations, setTotalStations] = useState(0);
  const [completedStations, setCompletedStations] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [modules, setModules] = useState(null);
  const [active, setActive] = useState("dashboard");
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
    modules,
    setModules,
  };

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
};

export const useNavContext = () => {
  return useContext(NavContext);
};
