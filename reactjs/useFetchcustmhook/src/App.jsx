import React, { useState } from "react";
import useFetch from "./hooks/useFetch";

function App() {
  const [query, setQuery] = useState("");

  // Construct API URL dynamically
  const apiUrl = query ? `https://api.github.com/search/users?q=${query}` : null;

  // Use custom hook
  const { data, loading, error } = useFetch(apiUrl, [apiUrl]);

  return (
    <div className="container">
      <h1>Dynamic Fetch with Custom Hook</h1>

      <input
        type="text"
        placeholder="Search GitHub Users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      {data && data.items && (
        <ul className="results">
          {data.items.map((user) => (
            <li key={user.id}>
              <img src={user.avatar_url} alt={user.login} />
              <p>{user.login}</p>
              <a href={user.html_url} target="_blank" rel="noreferrer">
                Profile
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
