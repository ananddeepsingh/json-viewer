import { useState } from "react";
import JsonInput from "./components/jsonInput";
import TreeView from "./components/treeView";
import SearchBar from "./components/searchBar";
import "./App.css";

export default function App() {
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const handleVisualize = (text) => {
    try {
      const parsed = JSON.parse(text);
      setJsonData(parsed);
      setError("");
    } catch (e) {
      setError("Invalid JSON format");
    }
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>JSON Viewer</h2>
        <JsonInput onVisualize={handleVisualize} />
        {error && <p className="error">{error}</p>}
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </div>
      <div className="main-panel">
        <TreeView jsonData={jsonData} searchTerm={searchTerm} />
      </div>
    </div>
  );
}
