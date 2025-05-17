import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

const PerformanceChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eeeeee" />
          <XAxis dataKey="date" hide />                                 {/* keep x-value */}
            <Tooltip
              labelFormatter={(value: number | string) =>
                value === 0 || value === "Today" ? "Today" : `${value}`
              }
            />
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="30%" stopColor="#0627ee" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="score"
                stroke="#0627ee"
                strokeWidth={2}
                fill="url(#lineGradient)"
                activeDot={{ r: 4, stroke: "#0627ee", fill: "#fff", strokeWidth: 2 }}
              />
          </AreaChart>
    </ResponsiveContainer>
  );
};

export default PerformanceChart;

export const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const { date, score } = payload[0].payload;
    return (
      <div className="flex flex-col justify-center items-center">
        <Polygon />
        <div className="px-2 py-1 bg-[#0627ee] rounded-[100px] flex justify-center items-center gap-1 font-medium leading-[14px]">
          <div className="text-center justify-start">
            <span className="text-white text-xs leading-none">{score}</span>
            <span className="text-white/60 text-[10px]   ">/12</span>
          </div>
          <div className="w-[2.50px] h-[2.50px] bg-white/60 rounded-full" />
          <div className="text-center justify-start text-white text-[10px]">
            {date}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const Polygon = () => {
  return (
    <svg
      width="12"
      height="10"
      viewBox="0 0 12 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.23026 1.33333C5.5724 0.740741 6.42773 0.740741 6.76987 1.33333L11.0038 8.66667C11.3459 9.25926 10.9182 10 10.234 10H1.76616C1.0819 10 0.654229 9.25926 0.996363 8.66667L5.23026 1.33333Z"
        fill="#0627EE"
      />
    </svg>
  );
};
