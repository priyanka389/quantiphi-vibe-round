import { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import SortDropdown from "./components/SortDropdown";
import productsData from "./data/products";
import "./App.css";

function App() {
  const [products] = useState(productsData);

  // Category
  const [selectedCategory, setSelectedCategory] = useState("");

  // Price
  const [priceRange, setPriceRange] = useState({
    min: 0,
    max: 100000,
  });

  // Rating
  const [selectedRating, setSelectedRating] = useState(0);

  // Sort
  const [sortBy, setSortBy] = useState("default");

  // Filter + Sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== "") {
      result = result.filter(
        (item) => item.category === selectedCategory
      );
    }

    // Price Filter
    result = result.filter(
      (item) =>
        item.price >= priceRange.min &&
        item.price <= priceRange.max
    );

    // Rating Filter
    result = result.filter(
      (item) => item.rating >= selectedRating
    );

    // Sorting
    switch (sortBy) {
      case "low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return result;
  }, [
    products,
    selectedCategory,
    priceRange,
    selectedRating,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory("");

    setPriceRange({
      min: 0,
      max: 100000,
    });

    setSelectedRating(0);

    setSortBy("default");
  };

  return (
    <div className="container">

      {/* Sidebar */}

      <Sidebar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}

        priceRange={priceRange}
        setPriceRange={setPriceRange}

        selectedRating={selectedRating}
        setSelectedRating={setSelectedRating}

        resetFilters={resetFilters}
      />

      {/* Right Section */}

      <div className="right-section">

        <div className="top-bar">

          <div>

            <h1>🛍 ShopEase Store</h1>

            <p>
              {filteredProducts.length} Products Found
            </p>

          </div>

          <SortDropdown
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

        </div>

        <ProductGrid
          products={filteredProducts}
          resetFilters={resetFilters}
        />

      </div>

    </div>
  );
}

export default App;