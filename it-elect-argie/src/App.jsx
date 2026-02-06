import { useEffect, useState, useCallback } from "react";
import { HiShoppingCart } from "react-icons/hi";
import Card from "./components/Card";
import Cart from "./components/Addcart";

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const [sort, setSort] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [category, setCategory] = useState("All");

  const [categories, setCategories] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
        setFiltered(data.products);

        const cats = [...new Set(data.products.map((p) => p.category))];
        setCategories(cats);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 900);
    return () => clearTimeout(timer);
  }, [search]);

  const filterAndSort = useCallback(() => {
    let result = [...products];

    if (debouncedSearch.trim() !== "") {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    const minPrice = Math.min(priceRange[0], priceRange[1]);
    const maxPrice = Math.max(priceRange[0], priceRange[1]);
    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, debouncedSearch, category, priceRange, sort]);

  useEffect(() => {
    const result = filterAndSort();
    setFiltered(result);
    setCurrentPage(1);
  }, [filterAndSort]);

  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const goToPage = (n) => setCurrentPage(n < 1 ? 1 : n);

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleBuy = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const handleRemoveFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleBuyAll = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty. Please add items.");
      return;
    }

    alert("Item successfully purchased!");
    setCartItems([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-pink-300">
      {/* Header with Title and Filters */}
      <header className="header-bar flex justify-between items-center flex-wrap gap-4 px-6 py-4 fixed top-0 left-0 w-full z-10 shadow-md bg-gradient-to-r from-pink-600 via-pink-700 to-pink-800">
        {/* Left: Title */}
        <h1 className="text-white text-3xl font-semibold">JARAINE  SHOP</h1>

        {/* Right: Filters */}
        <div className="flex flex-wrap gap-3 items-center justify-end">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-1 w-48"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border rounded px-3 py-1"
          >
            <option value="">Sort by</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>

          <input
            type="number"
            placeholder="Min"
            value={priceRange[0]}
            onChange={(e) =>
              setPriceRange([
                e.target.value === "" ? 0 : Number(e.target.value),
                priceRange[1],
              ])
            }
            className="border rounded px-3 py-1 w-20"
            min={0}
          />

          <input
            type="number"
            placeholder="Max"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([
                priceRange[0],
                e.target.value === "" ? 1000 : Number(e.target.value),
              ])
            }
            className="border rounded px-3 py-1 w-20"
            max={1000}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded px-3 py-1"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Product Grid */}
      <main className="product-grid p-4 mt-40 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {paginated.length === 0 ? (
          <p className="text-center col-span-full text-gray-600">
            No products found.
          </p>
        ) : (
          paginated.map((product) => (
            <Card key={product.id} product={product} onBuy={handleBuy} />
          ))
        )}
      </main>

      {/* Pagination */}
      <div className="pagination flex justify-center gap-4 mb-8">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50"
        >
          Prev
        </button>
        <span className="current-page self-center">{currentPage}</span>
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={paginated.length < pageSize}
          className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Cart Button */}
      <div className="cart-button fixed bottom-6 right-6">
        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
        >
          <HiShoppingCart className="icon" />
          <span>Cart</span>
          <span className="cart-count bg-white text-blue-700 rounded-full px-2 py-0.5 text-sm ml-1">
            {cartItems.length}
          </span>
        </button>
      </div>

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="cart-modal-backdrop fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="cart-modal bg-white rounded-2xl shadow-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-auto">
            <div className="cart-modal-header flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">
                Your Cart ({cartItems.length})
              </h3>
              <div className="flex gap-2">
                <button
                  className="buy-all-btn bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  onClick={handleBuyAll}
                >
                  Buy all
                </button>
                <button
                  className="close-btn bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                  onClick={() => setIsCartOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
            <Cart items={cartItems} onRemove={handleRemoveFromCart} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
