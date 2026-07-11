// import ProductCard from "./ProductCard";

// function ProductGrid({ products }) {

//   return (

//     <div className="product-grid">

//       {
//         products.map((product) => (

//           <ProductCard
//             key={product.id}
//             product={product}
//           />

//         ))
//       }

//     </div>

//   );

// }

// export default ProductGrid;


import ProductCard from "./ProductCard";

function ProductGrid({ products, resetFilters }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <h2>😔 No items match your criteria</h2>

        <button onClick={resetFilters}>
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

export default ProductGrid;