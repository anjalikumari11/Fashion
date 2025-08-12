import React from 'react';
import border from '/assets/subscribe/Mask-group.png';
import inputbox from '/assets/subscribe/Group 213.png';
import content from '/assets/subscribe/text.png';
function Contact() {
    return (
        <div className='responsive-container text-light p-0 mt-4'>

            <div className='position-relative' style={{ backgroundImage: 'linear-gradient(#AB001E, #770015)',minHeight: '300px'}}>

                <img src={border} alt="decorative border" className='img-fluid w-100' />
                
                <div className="position-absolute top-50 start-50 translate-middle text-center px-3" style={{ width: '100%' }} >
                    <img
                        src={content}
                        className="img-fluid mb-4"
                        style={{ maxWidth: '90%', height: 'auto' }}
                        alt="Subscribe Content"
                    />

                    <div className="container px-0">
                        <div
                            className="mx-auto d-flex flex-column flex-md-row align-items-stretch rounded p-3 gap-2"
                            style={{
                                maxWidth: '600px',
                                backgroundColor: '#dc6a74',
                                opacity: 0.9,
                            }}
                        >
                            <input
                                type="email"
                                className="form-control border-0"
                                placeholder="Enter your email"
                                style={{
                                    backgroundColor: 'transparent',
                                    color: 'white',
                                    boxShadow: 'none',
                                }}
                            />
                            <button
                                className="btn text-danger fw-semibold"
                                style={{
                                    backgroundColor: 'white',
                                    border: '1px solid #f5727f',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>



            </div>
        </div>
    );
}

export default Contact;
