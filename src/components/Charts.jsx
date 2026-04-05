import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const lineData = [
  { month: "Jan", balance: 4000 },
  { month: "Feb", balance: 3000 },
  { month: "Mar", balance: 5000 },
  { month: "Apr", balance: 7000 },
];

const pieData = [
  { name: "Food", value: 2000 },
  { name: "Rent", value: 3000 },
  { name: "Travel", value: 1000 },
];

const COLORS = ["#6366f1", "#22c55e", "#f59e0b"];

function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      
      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow">
        <h2 className="font-semibold text-base sm:text-lg mb-3">
          Balance Trend
        </h2>

        <div className="w-full h-[220px] sm:h-[260px]">
          <ResponsiveContainer>
            <LineChart data={lineData}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line dataKey="balance"
                stroke="#6366f1"
                strokeWidth={2}
                dot={{ r: 3 }}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow">
        <h2 className="font-semibold text-base sm:text-lg mb-3">
          Spending Breakdown
        </h2>

        <div className="w-full h-[220px] sm:h-[260px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData}
                dataKey="value"
                outerRadius={80}
                label={{ fontSize: 12 }}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Charts;