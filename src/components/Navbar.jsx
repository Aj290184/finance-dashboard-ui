import React from "react";
import { useAppContext } from "../context/AppContext";

function Navbar() {
  const { role, setRole } = useAppContext();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 rounded-2xl shadow">

      <h1 className="text-lg sm:text-xl font-bold text-gray-800">
        Finance Dashboard
      </h1>

      <div className="flex items-center justify-between sm:justify-end gap-2">
        <span className="text-sm text-gray-500 hidden sm:block">
          Role:
        </span>

        <select value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <span className={`text-xs px-2 py-1 rounded ${
            role === "admin" ? "bg-indigo-100 text-indigo-600"
              : "bg-gray-100 text-gray-600"}`}>
          {role}
        </span>
      </div>
    </div>
  );
}

export default Navbar;