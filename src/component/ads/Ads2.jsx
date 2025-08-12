import React from 'react';
import img1 from '/assets/ads2/Group 50.png';
import img2 from '/assets/ads2/Group 51.png';
import img3 from '/assets/ads2/Group 52.png';
import "./Ads.css";

function Ads2() {
    return (
        <div className='container mt-4 mb-4'>
            <div className='row g-3' data-aos="zoom-in-up">
                {[img1, img2, img3].map((img, i) => (
                    <div className='col-lg-4 col-sm-6' key={i}>
                        <div className='image-wrapper position-relative overflow-hidden'>
                            <img
                                src={img}
                                className='img-fluid w-100 h-100'
                                alt="ad"
                                style={{ objectFit: 'cover' }}
                            />
                            <div className='bottom-blur d-flex text-light'>
                                {['Streetwear Collections', 'Striped T-Shirts', 'Rounded Neck T-Shirt'][i]}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Ads2;
