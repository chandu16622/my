import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-body-secondary p-3 sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold text-black" to="/">My Portfolio</Link>


          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
               <Link className="nav-link text-primary" to="/">Home</Link>
              <Link className="nav-link text-primary" to="/Intro">Intro</Link>
              <Link className="nav-link text-primary" to="/education">Education</Link>
              <Link className="nav-link text-primary" to="/Study">Study</Link>
              <Link className="nav-link text-primary" to="/Enquiry">Enquiry</Link>
              <Link className="nav-link text-primary" to="/Card">Card</Link>

            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Header
