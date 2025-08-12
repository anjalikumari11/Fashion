import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone} from '@fortawesome/free-solid-svg-icons';
import "./header.css"

function Header() {
  return (
    <div className='headerBody'>
      <marquee className="text-light bg-dark p-2">
        <div className='d-flex' style={{width:"100%", justifyContent:"space-between"}}>
          <div> Welcome to Our Store</div> <span className=''><FontAwesomeIcon icon={faPhone} /> Call Us: 1234567890</span>
        </div>
      </marquee>
    </div>
  )
}

export default Header
