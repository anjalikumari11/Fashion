import React from 'react'
import banner from '../../assets/banner.jpg'
function Banner() {
  return (
    <div>
      <img src={banner} className="img-fluid" style={{width:"100%"}}/>
    </div>
  )
}

export default Banner
