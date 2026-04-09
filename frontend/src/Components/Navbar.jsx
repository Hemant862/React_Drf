import React from 'react'

function Navbar() {
  return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top px-4 py-3">
      <div className="container-fluid">
        {/* Brand Logo */}
        <a className="navbar-brand fw-bold text-primary" href="/" style={{ letterSpacing: '-1px', fontSize: '1.5rem' }}>
          Store<span className="text-dark">Dash</span>
        </a>

        {/* Hamburger Toggle for Mobile */}
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item px-2">
              <a className="nav-link fw-medium text-secondary" href="/">Home</a>
            </li>
            
            <li className="nav-item px-2">
              <a className="nav-link fw-medium text-secondary" href="/show">Show</a>
            </li>

            {/* Aesthetic "Add Product" Button */}
            <li className="nav-item px-2">
              <a className="btn btn-primary rounded-pill px-4 shadow-sm" href="/add" role="button">
                + Add Product
              </a>
            </li>

            {/* Logout Link */}
            <li className="nav-item ps-3">
              <a className="nav-link text-danger fw-semibold" href="/logout" style={{ fontSize: '0.9rem' }}>
                Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>


    </div>
  )
}

export default Navbar