import React from "react";

function SummaryCard({ title, amount, color }) {
  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow hover:shadow-lg transition duration-300">
      
      <p className="text-xs sm:text-sm text-gray-500">
        {title}
      </p>

      <h2 className="text-xl sm:text-2xl font-bold mt-1 sm:mt-2 text-gray-800">
        ₹ {amount}
      </h2>

      <div className="flex items-center justify-between mt-3 sm:mt-4">
        <div className={`h-1 w-1/2 rounded-full ${color}`} />
        <span className="text-xs text-gray-400">
          Updated
        </span>
      </div>
    </div>
  );
}

export default SummaryCard;