import { useState, useEffect } from "react";
import JsonInput from "./components/jsonInput";
import TreeView from "./components/treeView";
import SearchBar from "./components/searchBar";
import "./App.css";

export default function App() {
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const handleVisualize = (text) => {
    try {
      const parsed = JSON.parse(text);
      setJsonData(parsed);
      setError("");
    } catch (e) {
      setError("Invalid JSON format");
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app-container ${theme}`}>
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>JSON Viewer</h2>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        <JsonInput onVisualize={handleVisualize} />
        {error && <p className="error">{error}</p>}
        <SearchBar onSearch={setSearchTerm} />
      </div>

      <div className="main-panel">
        <TreeView jsonData={jsonData} searchTerm={searchTerm} theme={theme} />
      </div>
    </div>
  );
}
