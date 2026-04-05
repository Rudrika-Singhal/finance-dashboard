import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const Charts = ({ transactions }) => {
  const expenses = transactions.filter((t) => t.type === "expense");

  const dataMap = {};

  expenses.forEach((t) => {
    dataMap[t.category] = (dataMap[t.category] || 0) + t.amount;
  });

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  const COLORS = ["#ff4d4d", "#ff944d", "#4d79ff", "#4dff88"];

  return (
    <div style={{ background: "white", padding: "20px", marginTop: "30px" }}>
      <h3>Spending Breakdown</h3>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default Charts;