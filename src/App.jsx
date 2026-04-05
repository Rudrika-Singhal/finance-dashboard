// import Charts from "./components/Charts";
// import { useState } from "react";

// function App() {
//   const [role, setRole] = useState("viewer");

//   const [transactions, setTransactions] = useState([
//     { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
//     { id: 2, date: "2026-04-02", amount: 1000, category: "Food", type: "expense" },
//     { id: 3, date: "2026-04-03", amount: 2000, category: "Shopping", type: "expense" },
//   ]);

//   const [search, setSearch] = useState("");

//   const addTransaction = () => {
//     const newTx = {
//       id: Date.now(),
//       date: "2026-04-04",
//       amount: 1500,
//       category: "New",
//       type: "expense",
//     };
//     setTransactions([newTx, ...transactions]);
//   };

//   const filtered = transactions.filter((t) =>
//     t.category.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ display: "flex", fontFamily: "Arial" }}>
      
//       {/* Sidebar */}
//       <div style={{
//         width: "200px",
//         height: "100vh",
//         background: "#1e293b",
//         color: "white",
//         padding: "20px"
//       }}>
//         <h2>💰 Finance</h2>
//         <p>Dashboard</p>
//         <p>Transactions</p>
//         <p>Insights</p>
//       </div>

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: "20px", background: "#f1f5f9" }}>
        
//         <h1>Dashboard</h1>

//         {/* Role Switch */}
//         <div style={{ marginBottom: "20px" }}>
//           <label>Role: </label>
//           <select value={role} onChange={(e) => setRole(e.target.value)}>
//             <option value="viewer">Viewer</option>
//             <option value="admin">Admin</option>
//           </select>
//         </div>

//         {/* Cards */}
//         <div style={{ display: "flex", gap: "20px" }}>
//           <div style={cardStyle}>
//             <h3>Total Balance</h3>
//             <p>₹50,000</p>
//           </div>

//           <div style={cardStyle}>
//             <h3>Income</h3>
//             <p style={{ color: "green" }}>₹80,000</p>
//           </div>

//           <div style={cardStyle}>
//             <h3>Expenses</h3>
//             <p style={{ color: "red" }}>₹30,000</p>
//           </div>
//         </div>

//         {/* Transactions */}
//         <h2 style={{ marginTop: "40px" }}>Transactions</h2>
//         <Charts transactions={transactions} />
//         {/* Admin Button */}
//         {role === "admin" && (
//           <button onClick={addTransaction} style={{ marginBottom: "10px" }}>
//             ➕ Add Transaction
//           </button>
//         )}

//         <input
//           type="text"
//           placeholder="Search category..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           style={{ padding: "8px", marginBottom: "20px" }}
//         />

//         <table style={{ width: "100%", background: "white" }}>
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Category</th>
//               <th>Amount</th>
//               <th>Type</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filtered.map((t) => (
//               <tr key={t.id}>
//                 <td>{t.date}</td>
//                 <td>{t.category}</td>
//                 <td>₹{t.amount}</td>
//                 <td style={{ color: t.type === "income" ? "green" : "red" }}>
//                   {t.type}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>
//     </div>
//   );
// }

// const cardStyle = {
//   background: "white",
//   padding: "20px",
//   borderRadius: "10px",
//   width: "200px",
//   boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
// };

// export default App;



// 










import { useState, useEffect } from "react";
import Charts from "./components/Charts";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("expense");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("admin");

  // LOAD DATA
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (saved) setTransactions(saved);
  }, []);

  // SAVE DATA
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = () => {
    if (!amount || !category) return;

    const newTxn = {
      id: Date.now(),
      amount: Number(amount),
      category,
      type,
      date: new Date().toLocaleDateString(),
    };

    setTransactions([...transactions, newTxn]);
    setAmount("");
    setCategory("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // FILTER
  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // CALCULATIONS
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const highest = transactions.reduce(
    (max, t) => (t.amount > (max?.amount || 0) ? t : max),
    null
  );

  return (
    <div style={container}>
      <h1 style={title}>💰 Finance Dashboard</h1>

      {/* ROLE SWITCH */}
      <div style={center}>
        <label style={{ marginRight: "10px" }}>Role:</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} style={input}>
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>

      {/* CARDS */}
      <div style={cardContainer}>
        <div style={card}>💰 Total: ₹{total.toLocaleString()}</div>
        <div style={card}>📈 Income: ₹{income.toLocaleString()}</div>
        <div style={card}>📉 Expense: ₹{expense.toLocaleString()}</div>
      </div>

      {/* FORM */}
      {role === "admin" && (
        <div style={formCard}>
          <input
            style={input}
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            style={input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Rent</option>
            <option>Travel</option>
            <option>Shopping</option>
          </select>

          <select
            style={input}
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button style={button} onClick={addTransaction}>
            Add
          </button>
        </div>
      )}

      {/* SEARCH */}
      <div style={center}>
        <input
          placeholder="🔍 Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={input}
        />
      </div>

      {/* CHARTS */}
      <div style={section}>
        <h2>📊 Analytics</h2>
        <Charts expenses={transactions} />
      </div>

      {/* INSIGHTS */}
      <div style={section}>
        <h2>🧠 Insights</h2>
        <p>
          Highest Spending:{" "}
          {highest
            ? `${highest.category} (₹${highest.amount.toLocaleString()})`
            : "No data"}
        </p>
      </div>

      {/* EMPTY STATE */}
      {transactions.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          🚀 No transactions yet. Add your first one!
        </p>
      )}

      {/* TABLE */}
      {transactions.length > 0 && (
        <div style={section}>
          <h2>📋 Transactions</h2>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>Amount</th>
                <th style={th}>Category</th>
                <th style={th}>Type</th>
                {role === "admin" && <th style={th}>Action</th>}
              </tr>
            </thead>

            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td style={td}>{t.date}</td>
                  <td style={td}>₹{t.amount.toLocaleString()}</td>
                  <td style={td}>{t.category}</td>
                  <td style={td}>{t.type}</td>

                  {role === "admin" && (
                    <td style={td}>
                      <button
                        style={deleteBtn}
                        onClick={() => deleteTransaction(t.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* STYLES */

const container = {
  padding: "20px",
  background: "#f3f4f6",
  minHeight: "100vh",
};

const title = {
  textAlign: "center",
  marginBottom: "20px",
};

const center = {
  textAlign: "center",
  marginBottom: "15px",
};

const cardContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  flexWrap: "wrap",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  fontWeight: "bold",
  minWidth: "150px",
  textAlign: "center",
};

const formCard = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  margin: "20px 0",
  flexWrap: "wrap",
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const button = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "0.2s",
};

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const section = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  padding: "10px",
  borderBottom: "1px solid #ddd",
  textAlign: "left",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #ddd",
};

export default App;