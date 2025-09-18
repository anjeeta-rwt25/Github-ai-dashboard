import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  return (
    <div className="flex space-x-2">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="px-4 py-2 rounded-lg text-black focus:outline-none"
      />
      <button
        onClick={() => onSearch(username)}
        className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold transition duration-300"
      >
        Analyze
      </button>
    </div>
  );
}
