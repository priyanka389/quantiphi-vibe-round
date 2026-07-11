function SortDropdown({ sortBy, setSortBy }) {
  return (
    <div className="sort-container">
      <label>Sort By :</label>

      <select
        className="sort-select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="low">💰 Price: Low to High</option>
        <option value="high">💰 Price: High to Low</option>
        <option value="rating">⭐ Top Rated First</option>
      </select>
    </div>
  );
}

export default SortDropdown;