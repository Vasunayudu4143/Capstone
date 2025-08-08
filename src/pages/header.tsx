import React from "react";

function Header()
{

    return(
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
              placeholder="Search for products, brands and more"
              aria-label="Search"
            />
            <button className="btn btn-warning rounded-0" type="submit">
              Search
            </button>
          </form>
  
          {/* Login & Cart */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link text-white" href="#">
                Hello, Sign In
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link text-white" href="#">
                Returns & Orders
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white d-flex align-items-center" href="#">
                <i className="bi bi-cart4 me-1"></i>
                🛒Cart
              </a>
            </li>
          </ul>
        </div>
      </nav>
    )
}

export default Header;