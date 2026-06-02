import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getCategories } from "../services/categoryService";
import { getProducts, searchProducts } from "../services/productService";
import { slugify } from "../utils/format";
import { m } from "framer-motion";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout, user } = useAuth();
  const { itemCount } = useCart();
  const { count } = useWishlist();
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 40);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setCategories([]);
      return;
    }

    getCategories().then(setCategories).catch(() => setCategories([]));
  }, [isAuthenticated]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!isAuthenticated) {
        setSuggestions([]);
        setSearching(false);
        return;
      }

      if (!query.trim()) {
        setSuggestions([]);
        return;
      }

      setSearching(true);

      try {
        let result = await searchProducts(query.trim());

        if (!result.content.length) {
          result = await getProducts({ page: 0, size: 8, sortBy: "id", direction: "desc" });
          result.content = result.content.filter((item) =>
            item?.name?.toLowerCase().includes(query.trim().toLowerCase())
          );
        }

        setSuggestions(result.content.slice(0, 6));
      } catch {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [isAuthenticated, query]);

  const navItems = useMemo(
    () => [
      { label: "Store", to: "/", auth: true },
      { label: "Orders", to: "/orders", auth: true },
      // { label: "Wishlist", to: "/wishlist", auth: true },
      { label: "Admin", to: "/admin", admin: true },
    ],
    []
  );

  const filteredNavItems = navItems.filter((item) => {
    if (item.admin) return isAdmin;
    if (item.auth) return isAuthenticated;
    return true;
  });

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    if (!query.trim()) return;

    navigate(`/?search=${encodeURIComponent(query.trim())}`);
    setSuggestions([]);
  };

  return (
    <header className="sticky-top px-3 px-lg-4 pt-3 app-navbar-wrap">
    {/* <header className={`sticky-top px-3 px-lg-4 pt-3 app-navbar-wrap ${scrolled ? "scrolled" : ""}`}> */}
      <nav className="navbar navbar-expand-lg premium-shell glass-panel rounded-4 px-3 px-lg-4 py-3">
        <Link className="navbar-brand brand-wordmark fw-semibold" to={isAuthenticated ? "/" : "/login"}>
          ASILO
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#appNavbar"
          aria-controls="appNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="appNavbar">
          <ul className="navbar-nav ms-lg-4 mb-3 mb-lg-0 gap-lg-2">
            {filteredNavItems.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink className="nav-link px-3 rounded-pill nav-pill" to={item.to}>
                  {item.label}
                </NavLink>
              </li>
            ))}

            {isAuthenticated && (
              <li className="nav-item dropdown">
                <button
                  className="btn nav-link px-3 rounded-pill nav-pill dropdown-toggle"
                  data-bs-toggle="dropdown"
                  type="button"
                >
                  Categories
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-4 p-2">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link className="dropdown-item rounded-3" to={`/category/${slugify(category.name)}`}>
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )}
          </ul>

          {isAuthenticated && (
            <form className="ms-lg-auto me-lg-3 position-relative navbar-search" onSubmit={handleSearchSubmit}>
              <div className="input-group">
                <span className="input-group-text border-0 bg-transparent">
                  <i className="bi bi-search text-muted" />
                </span>
                <input
                  className="form-control border-0 shadow-none"
                  placeholder="Search products, collections, ideas"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>

              {(query || searching) && (
                <div className="search-surface shadow-sm">
                  {searching && <div className="small text-muted px-3 py-2">Searching...</div>}
                  {!searching && suggestions.length === 0 && (
                    <div className="small text-muted px-3 py-2">No matching products</div>
                  )}
                  {!searching &&
                    suggestions.map((product) => (
                      <button
                        key={product.id}
                        className="btn search-result-item text-start w-100"
                        type="button"
                        onClick={() => {
                          navigate(`/product/${product.id}`);
                          setQuery("");
                          setSuggestions([]);
                        }}
                      >
                        <span className="fw-medium d-block">{product.name}</span>
                        <span className="small text-muted">{product.category}</span>
                      </button>
                    ))}
                </div>
              )}
            </form>
          )}

          <div className="d-flex align-items-center gap-2 gap-lg-3">
            {isAuthenticated && (
              <>
                <Link className="icon-link-badge" to="/wishlist">
                  <i className="bi bi-heart" />
                  {count > 0 && <span className="badge-count">{count}</span>}
                </Link>
                <Link className="icon-link-badge" to="/cart">
                  <i className="bi bi-bag" />
                  {itemCount > 0 && <span className="badge-count">{itemCount}</span>}
                </Link>
              </>
            )}

            {isAuthenticated ? (
              <div className="dropdown">
                <button
                  className="btn btn-light rounded-pill px-3 border-0 shadow-sm dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  {user?.name || user?.email?.split("@")[0] || "Account"}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-4 p-2">
                  <li>
                    <span className="dropdown-item-text text-muted small">{user?.email}</span>
                  </li>
                  {isAdmin && (
                    <li>
                      <Link className="dropdown-item rounded-3" to="/admin">
                        Admin dashboard
                      </Link>
                    </li>
                  )}
                  <li>
                    <button
                      className="dropdown-item rounded-3"
                      type="button"
                      onClick={() => {
                        logout();
                        navigate("/login");
                      }}
                    >
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2 ms-lg-auto">
                <Link className="btn btn-light rounded-pill px-3 border-0 shadow-sm" to="/login">
                  Sign in
                </Link>
                <Link className="btn btn-dark rounded-pill px-3" to="/signup">
                  Create account
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
