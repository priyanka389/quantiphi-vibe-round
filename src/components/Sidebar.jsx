// function Sidebar() {
//   return (
//     <div className="sidebar">
//       <h2>Filters</h2>

//       <h3>Category</h3>

//       <label>
//         <input type="checkbox" />
//         Electronics
//       </label>

//       <label>
//         <input type="checkbox" />
//         Apparel
//       </label>

//       <label>
//         <input type="checkbox" />
//         Footwear
//       </label>

//       <h3>Price Range</h3>

//       <input type="range" />

//       <h3>Minimum Rating</h3>

//       <label><input type="radio" name="rating" />1 Star</label>

//       <label><input type="radio" name="rating" />2 Stars</label>

//       <label><input type="radio" name="rating" />3 Stars</label>

//       <label><input type="radio" name="rating" />4 Stars</label>

//       <label><input type="radio" name="rating" />5 Stars</label>
//     </div>
//   );
// }

// export default Sidebar;


import SortDropdown from "./SortDropdown";

function Sidebar({
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedRating,
  setSelectedRating,
  sortBy,
  setSortBy,
  resetFilters,
}) {
  const categories = [
    "Electronics",
    "Apparel",
    "Footwear",
  ];

  return (
    <div className="sidebar">

      <h2>🛍 Filters</h2>

      {/* CATEGORY */}

      <div className="filter-section">

        <h3>Category</h3>

        {categories.map((category) => (

          <label key={category} className="filter-label">

            <input
              type="radio"
              name="category"
              value={category}
              checked={selectedCategory === category}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }
            />

            {category}

          </label>

        ))}

        <button
          className="clear-btn"
          onClick={() => setSelectedCategory("")}
        >
          Clear Category
        </button>

      </div>

      {/* PRICE */}

      <div className="filter-section">

        <h3>Price Range</h3>

        <p className="price-text">
          ₹ {priceRange.min} - ₹ {priceRange.max}
        </p>

        <label>

          Min Price

          <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={priceRange.min}
            onChange={(e) =>
              setPriceRange({
                ...priceRange,
                min: Number(e.target.value),
              })
            }
          />

        </label>

        <label>

          Max Price

          <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={priceRange.max}
            onChange={(e) =>
              setPriceRange({
                ...priceRange,
                max: Number(e.target.value),
              })
            }
          />

        </label>

      </div>

      {/* RATING */}

      <div className="filter-section">

        <h3>Minimum Rating</h3>

        {[5, 4, 3, 2, 1].map((rating) => (

          <label key={rating} className="filter-label">

            <input
              type="radio"
              name="rating"
              checked={selectedRating === rating}
              onChange={() =>
                setSelectedRating(rating)
              }
            />

            {rating} ⭐

          </label>

        ))}

        <button
          className="clear-btn"
          onClick={() => setSelectedRating(0)}
        >
          Clear Rating
        </button>

      </div>

      {/* SORT */}

      <div className="filter-section">

        <h3>Sort By</h3>

        <SortDropdown
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

      </div>

      {/* RESET */}

      <button
        className="reset-btn"
        onClick={resetFilters}
      >
        Reset All Filters
      </button>

    </div>
  );
}

export default Sidebar;