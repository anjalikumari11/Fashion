import React from 'react'
import bar from '../../assets/bar.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDashboard, faHeart, faHome, faSearch, faUser } from '@fortawesome/free-solid-svg-icons'
import logo from '../../assets/logo1.png'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <img src={logo} className="navbar-brand" height={50}/>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <img src={bar} alt="bar" />
        </button>

        <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
          
          <div className="mx-auto">
            <form className="d-flex">
              <input className="form-control me-2 px-5" type="search" placeholder="Search" aria-label="Search" />
              <button className="btn btn-outline-success" type="submit">
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </form>
          </div>

          <ul className="navbar-nav ms-auto px-4">
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to={'/'}><FontAwesomeIcon className='mx-2' icon={faHome}/>Home</NavLink>
            </li>
            <li className="nav-item">
              {/* <a className="nav-link" href="#"><FontAwesomeIcon className='mx-2' icon={faHeart}/>fav</a> */}
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to={'/dashboard'}><FontAwesomeIcon className='mx-2' icon={faDashboard}/>Dashboard</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to={'/login'}><FontAwesomeIcon className='mx-2' icon={faUser}/>Login</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
