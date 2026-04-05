import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";
import transactions from "../data/transactions";

function Dashboard() {

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  const highestExpense = transactions
    .filter(t => t.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  const totalTransactions = transactions.length;

  return (
    <div className="p-3 sm:p-4 space-y-4 bg-gray-100 min-h-screen">

      <Navbar />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <SummaryCard title="Balance" amount={balance} color="bg-indigo-500" />
        <SummaryCard title="Income" amount={income} color="bg-green-500" />
        <SummaryCard title="Expense" amount={expense} color="bg-red-500" />
      </div>

      <Charts />

      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow">
        <h2 className="font-semibold text-base sm:text-lg mb-2">
          Insights
        </h2>

        <p className="text-sm text-gray-600">
          Highest Spending:{" "}
          <span className="font-medium text-red-500">
            {highestExpense?.category} (₹ {highestExpense?.amount})
          </span>
        </p>

        <p className="text-sm text-gray-600 mt-1">
          Total Transactions:{" "}
          <span className="font-medium">
            {totalTransactions}
          </span>
        </p>

        <p className="text-sm text-gray-600 mt-1">
          Net Balance:{" "}
          <span className="font-medium text-indigo-500">
            ₹ {balance}
          </span>
        </p>
      </div>
      
      <TransactionTable />
    </div>
  );
}

export default Dashboard;