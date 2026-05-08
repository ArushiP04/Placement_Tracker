import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

function AnalyticsDashboard({ placements }) {
  const statusCount = {
    Applied: 0,
    OA: 0,
    Technical: 0,
    HR: 0,
    Rejected: 0
  };

  placements.forEach((p) => {
    if (statusCount[p.currentStage] !== undefined) {
      statusCount[p.currentStage]++;
    }
  });

  const pieData = Object.keys(statusCount).map((key) => ({
    name: key,
    value: statusCount[key]
  }));

  const COLORS = [
    "#facc15",
    "#3b82f6",
    "#a855f7",
    "#22c55e",
    "#ef4444"
  ];

  const barData = [
    { name: "Offers", value: statusCount.HR },
    { name: "Rejected", value: statusCount.Rejected },
    {
      name: "Interviews",
      value: placements.reduce(
        (sum, p) => sum + Number(p.interviews || 0),
        0
      )
    }
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginBottom: "30px"
      }}
    >
      {/* Pie Chart */}
      <div className="card">
        <h3>Status Distribution</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="card">
        <h3>Performance Summary</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;