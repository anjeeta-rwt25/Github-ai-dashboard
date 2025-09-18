import React from "react";

export default function Suggestions({ suggestions }) {
  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">Suggestions</h2>
      {suggestions.length === 0 ? (
        <p>Great job! Your portfolio looks strong.</p>
      ) : (
        <ul className="list-disc pl-5 space-y-2">
          {suggestions.map((s, idx) => (
            <li
              key={idx}
              className="hover:text-purple-600 transition duration-200"
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
