import React from 'react';
import image1 from '/assets/ads/image 2.png';
import image2 from '/assets/ads/image 3.png';
import image3 from '/assets/ads/image 4.png';
import image4 from '/assets/ads/image 5.png';
import image5 from '/assets/ads/image 6.png';

function Ads() {
  return (
    <div className='container my-4'> 
      <div className='row gy-3'> 
        <div className='col-lg-6 col-md-6 col-12'>
          <img src={image1} className='img-fluid w-100' />
        </div>
        <div className='col-lg-6 col-md-6 col-12'>
          <img src={image2} className='img-fluid w-100' />
        </div>
      </div>

      <div className='row gy-3 mt-3'> 
        <div className='col-lg-4 col-md-4 col-6'>
          <img src={image3} className='img-fluid w-100' />
        </div>
        <div className='col-lg-4 col-md-4 col-6'>
          <img src={image4} className='img-fluid w-100' />
        </div>
        <div className='col-lg-4 col-md-4 col-12'>
          <img src={image5} className='img-fluid w-100' />
        </div>
      </div>
    </div>
  );
}

export default Ads;
