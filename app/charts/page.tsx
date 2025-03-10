"use client";
import PerformanceChart from "@/components/stations/Charts";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Past Attempts</h2>
      <PerformanceChart />
    </div>
  );
}
