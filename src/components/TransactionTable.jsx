import React, { useState } from "react";
import transactionsData from "../data/transactions";
import { useAppContext } from "../context/AppContext";

function TransactionTable() {
  const [transactions] = useState(transactionsData);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { role } = useAppContext();

  const filteredData = transactions.filter((item) => {
    const matchesType = filter === "all" || item.type === filter;
    const matchesSearch = item.category
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="font-semibold text-base sm:text-lg text-gray-800">
          Transactions
        </h2>

        <div className="flex flex-wrap gap-2">
          <input placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"/>

          <select value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {role === "admin" && (
            <button className="bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-indigo-600 transition">
              + Add
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[500px]">
          
          <thead>
            <tr className="border-b text-gray-500">
              <th className="py-2">Date</th>
              <th>Category</th>
              <th className="text-right">Amount</th>
              <th className="text-center">Type</th>
              {role === "admin" && (
                <th className="text-center">Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-2">{item.date}</td>
                  <td>{item.category}</td>

                  <td
                    className={`text-right font-medium ${
                      item.type === "income"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    ₹ {item.amount}
                  </td>

                  <td className="text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        item.type === "income"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>

                  {role === "admin" && (
                    <td className="text-center space-x-2">
                      <button className="text-blue-500 hover:underline text-xs">
                        Edit
                      </button>
                      <button className="text-red-500 hover:underline text-xs">
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-4 text-gray-400"
                >
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;