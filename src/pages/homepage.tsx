import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [priceRange, setPriceRange] = useState<number[]>([0, Infinity]);

  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('http://localhost:8084/product')
      .then((response) => {
        const fetched = response.data.data;
        setProducts(fetched);
        setFilteredProducts(fetched);
      })
      .catch((error) => {
        console.error('Fetch error:', error.message);
      });
  }, []);

  const uniqueMakes = Array.from(new Set(products.map((p) => p.make)));
  const uniqueRatings = Array.from(new Set(products.map((p) => p.prodRating)));

  useEffect(() => {
    let temp = [...products];

    if (searchTerm.trim()) {
      temp = temp.filter((p) =>
        p.prodName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedMake) {
      temp = temp.filter((p) => p.make === selectedMake);
    }

    if (selectedRating) {
      temp = temp.filter((p) => p.prodRating == selectedRating);
    }

    temp = temp.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    setFilteredProducts(temp);
  }, [searchTerm, selectedMake, selectedRating, priceRange, products]);

  const handlePriceFilter = (range: number[]) => {
    setPriceRange(range);
  };

  const goToDetails = (id: number) => {
    navigate(`/product/${id}`);
  };

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  const handleLogout = () => {
    // Clear auth tokens/session here if needed
    navigate('/login');
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 py-2">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand fw-bold" href="#">
            🛒 Capstone
          </a>

          {/* Search bar */}
          <form className="d-flex flex-grow-1 mx-3" style={{ maxWidth: '600px' }}>
            <input
              className="form-control rounded-0"
              type="search"
              placeholder="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-warning rounded-0" type="button">
              Search
            </button>
          </form>

          {/* Profile & Cart */}
          <ul className="navbar-nav ms-auto position-relative">
            <li className="nav-item mx-2 dropdown">
              <a
                className="nav-link text-white d-flex align-items-center"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  toggleDropdown();
                }}
                style={{ cursor: 'pointer' }}
              >
                <i className="bi bi-person-circle me-1"></i> Profile
                <i
                  className={`bi ms-1 ${
                    showDropdown ? 'bi-caret-up-fill' : 'bi-caret-down-fill'
                  }`}
                ></i>
              </a>
              {showDropdown && (
                <ul
                  className="dropdown-menu dropdown-menu-end show"
                  style={{ position: 'absolute', right: 0 }}
                >
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              )}
            </li>

            <li className="nav-item">
              <a className="nav-link text-white d-flex align-items-center" href="#">
              <Link to="/cart" className="text-white d-flex align-items-center">
  <i className="bi bi-cart4 me-1"></i> 🛒Cart
</Link>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main content */}
      <div className="container-fluid mt-4">
        <div className="row">
          {/* Filters Sidebar */}
          <div className="col-md-3">
            <div className="border p-3 bg-light rounded-3">
              <h5>Filters</h5>

              {/* Make Filter */}
              <div className="mb-3">
                <label className="form-label">Make</label>
                <select
                  className="form-select"
                  value={selectedMake}
                  onChange={(e) => setSelectedMake(e.target.value)}
                >
                  <option value="">All</option>
                  {uniqueMakes.map((make, idx) => (
                    <option key={idx} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div className="mb-3">
                <label className="form-label">Rating</label>
                <select
                  className="form-select"
                  value={selectedRating}
                  onChange={(e) => setSelectedRating(e.target.value)}
                >
                  <option value="">All</option>
                  {uniqueRatings.map((rating, idx) => (
                    <option key={idx} value={rating}>
                      ⭐ {rating}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-3">
                <label className="form-label">Price</label>
                <div className="d-flex flex-column gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handlePriceFilter([0, 500])}
                    type="button"
                  >
                    Under ₹500
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handlePriceFilter([500, 1000])}
                    type="button"
                  >
                    ₹500 - ₹1000
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handlePriceFilter([1000, 5000])}
                    type="button"
                  >
                    ₹1000 - ₹5000
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handlePriceFilter([0, Infinity])}
                    type="button"
                  >
                    All
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Product Listing */}
          <div className="col-md-9">
            <h4 className="mb-3">Top Deals for You</h4>
            <div className="row g-3">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <div className="col-sm-6 col-md-4 col-lg-3" key={index}>
                    <div className="card h-100 shadow-sm">
                      <img
                        src={product?.imageUrl}
                        className="card-img-top p-2"
                        alt={product?.prodName}
                        style={{ height: '200px', objectFit: 'contain' }}
                      />
                      <div className="card-body d-flex flex-column">
                        <h6 className="card-title">{product.prodName}</h6>
                        <p className="fw-bold text-success mb-1">₹{product.price}</p>
                        <p className="text-muted small">{product.prodDesc}</p>
                        <p className="mb-1">Brand: {product.make}</p>
                        <p className="mb-2">⭐ {product.prodRating}</p>
                        <button
                          className="btn btn-sm btn-warning mt-auto"
                          onClick={() => goToDetails(product.id)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No matching products found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
