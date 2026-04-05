// import {
//   PieChart, Pie, Cell,
//   BarChart, Bar, XAxis, YAxis, Tooltip,
//   LineChart, Line
// } from "recharts";

// const data = [
//   { name: "Food", value: 400 },
//   { name: "Rent", value: 800 },
//   { name: "Travel", value: 200 },
// ];

// const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

// const monthlyData = [
//   { month: "Jan", expense: 1000 },
//   { month: "Feb", expense: 1200 },
//   { month: "Mar", expense: 900 },
// ];

// export default function Charts() {
//   return (
//     <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
      
//       {/* Pie Chart */}
//       <PieChart width={300} height={300}>
//         <Pie data={data} dataKey="value" outerRadius={100}>
//           {data.map((entry, index) => (
//             <Cell key={index} fill={COLORS[index % COLORS.length]} />
//           ))}
//         </Pie>
//       </PieChart>

//       {/* Bar Chart */}
//       <BarChart width={300} height={300} data={monthlyData}>
//         <XAxis dataKey="month" />
//         <YAxis />
//         <Tooltip />
//         <Bar dataKey="expense" fill="#8884d8" />
//       </BarChart>

//       {/* Line Chart */}
//       <LineChart width={300} height={300} data={monthlyData}>
//         <XAxis dataKey="month" />
//         <YAxis />
//         <Tooltip />
//         <Line type="monotone" dataKey="expense" stroke="#82ca9d" />
//       </LineChart>

//     </div>
//   );
// }

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  LineChart, Line, CartesianGrid, Legend
} from "recharts";

export default function Charts({ expenses }) {

  // CATEGORY WISE DATA
  const categoryData = {};

  expenses.forEach((exp) => {
    if (!categoryData[exp.category]) {
      categoryData[exp.category] = 0;
    }
    categoryData[exp.category] += exp.amount;
  });

  const pieData = Object.keys(categoryData).map((key) => ({
    name: key,
    value: categoryData[key],
  }));

  // MONTHLY DATA (better visualization)
  const monthlyData = expenses.map((exp, index) => ({
    name: `Txn ${index + 1}`,
    expense: exp.amount,
  }));

  const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EF4444", "#06B6D4"];

  return (
    <div style={{
      display: "flex",
      gap: "30px",
      flexWrap: "wrap",
      justifyContent: "center",
      marginTop: "20px"
    }}>

      {/* PIE CHART CARD */}
      <div style={chartCard}>
        <h3 style={titleStyle}>Category Split</h3>
        <PieChart width={300} height={250}>
          <Pie
            data={pieData}
            dataKey="value"
            outerRadius={90}
            label
          >
            {pieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* BAR CHART CARD */}
      <div style={chartCard}>
        <h3 style={titleStyle}>Transactions Overview</h3>
        <BarChart width={300} height={250} data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="expense" fill="#4F46E5" />
        </BarChart>
      </div>

      {/* LINE CHART CARD */}
      <div style={chartCard}>
        <h3 style={titleStyle}>Spending Trend</h3>
        <LineChart width={300} height={250} data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="expense"
            stroke="#22C55E"
            strokeWidth={3}
          />
        </LineChart>
      </div>

    </div>
  );
}

// STYLES
const chartCard = {
  background: "white",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "10px",
};