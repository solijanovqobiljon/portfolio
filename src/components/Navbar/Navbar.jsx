import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        Azimjon Ibrohimov
      </div>
      <div className="pages">
      <Link className="nav-link" to="/">Bosh Sahifa </Link>
      <Link className="nav-link" to="/about">Advakatlik Faoliyati</Link>
      <Link className="nav-link" to="/contact">Ilmiy Faoliyat</Link>
      </div>
      
    </nav>
  )
}

export default Navbar