import React, { useState } from "react";

export default function XDictionary() {
  // Initial dictionary
  const [dictionary] = useState([
    { word: "React", meaning: "A JavaScript library for building user interfaces." },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." }
  ]);

  // State for search input and result
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState("");

  // Handle search
  const handleSearch = () => {
    const found = dictionary.find(
      (entry) => entry.word.toLowerCase() === searchTerm.trim().toLowerCase()
    );

    if (found) {
      setResult(
        <div>
          <h3>Definition:</h3>
          <p>{found.meaning}</p>
        </div>
      );
    } else {
      setResult("Word not found in the dictionary.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>XDictionary</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Enter a word..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={handleSearch} style={{ padding: "8px 16px" }}>
        Search
      </button>

      {/* Result */}
      <div style={{ marginTop: "20px" }}>{result}</div>
    </div>
  );
}
