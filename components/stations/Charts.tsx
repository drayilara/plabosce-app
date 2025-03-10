import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "1d ago", score: 5 },
  { date: "2d ago", score: 6 },
  { date: "3d ago", score: 7 },
  { date: "4d ago", score: 8 },
  { date: "5d ago", score: 11 },
  { date: "6d ago", score: 10 },
  { date: "Today", score: 6 },
];

const PerformanceChart = () => {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <Tooltip content={(props) => <CustomTooltip {...props} />} />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#007bff"
          strokeWidth={2}
          dot={{ r: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PerformanceChart;

export const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const { date, score } = payload[0].payload;
    return (
      <div className="bg-white shadow-md rounded-lg px-3 py-2 text-xs border border-gray-300">
        <p className="text-gray-600 font-semibold">{date}</p>
        <p className="text-blue-500 font-bold">{score} / 12</p>
      </div>
    );
  }
  return null;
};
