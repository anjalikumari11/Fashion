import React from 'react';
import { TshirtData } from './TshirtData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartArrowDown, faShare } from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import "./Trending.css"

function TrendingTshirt({ name, motion }) {
    return (
        <div className='container mt-4'>
            <div className='TshirtLine text-center mb-3'>
                <h3>{name}</h3>
            </div>

            <div className='row' data-aos={motion}>
                {TshirtData.map ((data, index) => (
                    <div
                        key={index}
                        className='col-lg-3 col-md-4 col-sm-6 col-6 mb-4'
                    >
                        <div className='overflow-hidden cardHover position-relative'>
                            <img src={data.image} alt={data.title}
                                className='img-fluid w-100'
                            />
                            <div className='frontBlur position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center gap-3'>
                                <div className='rounded-circle p-2 iconHover '>
                                    <FontAwesomeIcon icon={faCartArrowDown} />
                                </div>
                                <div className=' rounded-circle p-2 iconHover'>
                                    <FontAwesomeIcon icon={faHeart} />
                                </div>
                                <div className=' rounded-circle p-2 iconHover'>
                                    <FontAwesomeIcon icon={faShare} />
                                </div>
                            </div>
                        </div>
                        
                        <p className='mt-2 mb-1 fw-bold'>{data.title}</p>
                        <div className='d-flex gap-2 justify-content-center mb-2'>
                            <h5 className='mb-0'>₹{data.price}</h5>
                            <h6 className='mb-0 text-decoration-line-through text-danger'>
                                ₹{data.price * 2}
                            </h6>
                        </div>

                        <div className='size-buttons-wrapper d-flex flex-wrap gap-2 justify-content-center mt-2'>
                            {['S', 'M', 'L', 'XL'].map((size) => (
                                <button className='size-button px-2 py-1 border rounded' key={size} type='button'>
                                    {size}
                                </button>
                            ))}
                        </div>

                    </div>
                ))}
            </div>

            <div className='d-flex justify-content-center my-4'>
                <span
                    className='px-5 py-2 text-light rounded'
                    style={{ backgroundColor: '#770015', cursor: 'pointer' }}
                >
                    View All
                </span>
            </div>
        </div>
    );
}

export default TrendingTshirt;
