import React from 'react';
import gem1 from '/assets/discount/diamond 1.png';
import gem2 from '/assets/discount/discount 1.png';

function Discount() {
    return (
        <div className='container mt-4'>
            <div className='row g-4 justify-content-center gap-3'>
                <div className='col-lg-5 col-md-6 col-12 py-5 d-flex justify-content-center' style={{ background: "#CCCEA7" }}>
                    <div className='text-center'>
                        <div className='d-flex flex-column align-items-center gap-2'>
                            <img src={gem1} className="img-fluid" style={{ height: "150px", width: "150px" }} alt="Gem 1" />
                            <h4>Hurry Up!</h4>
                            <h1 style={{ fontSize: "48px" }}>8<sub>5</sub>% OFF</h1>
                            <h4>Sale</h4>
                        </div>
                        <button className="btn btn-outline-light px-4 py-2 mt-3">SHOP NOW</button>
                    </div>
                </div>

                <div className='col-lg-5 col-md-6 col-12 py-5 d-flex justify-content-center' style={{ background: "#D6BEBE" }}>
                    <div className='text-center'>
                        <div className='d-flex flex-column align-items-center gap-2'>
                            <img src={gem2} className="img-fluid" style={{ height: "150px", width: "150px" }} alt="Gem 2" />
                            <h4>Hurry Up!</h4>
                            <h1 style={{ fontSize: "48px" }}>75% OFF</h1>
                            <h4>Sale</h4>
                        </div>
                        <button className="btn btn-outline-light px-4 py-2 mt-3">SHOP NOW</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Discount;
