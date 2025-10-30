export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search JSON path (e.g. $.user.address.city)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
