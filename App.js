import { useState } from "react";
import { products } from "./data/products";
import ProductCard from "./components/productcard";
import Filters from "./components/filters";
import "./styles.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const filteredProducts = products
    // search filter
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    // category filter
    .filter((p) => (category === "All" ? true : p.category === category))
    // sorting
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating-asc") return a.rating - b.rating;
      if (sort === "rating-desc") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="container">
      <h1>Product Listing</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      <div className="product-grid">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default App;
