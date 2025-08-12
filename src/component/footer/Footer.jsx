import React from 'react';
import fb from '/assets/footer/Group 230.png';
import twitter from '/assets/footer/Group 231.png';
import insta from '/assets/footer/Group 232.png';
import linkedIn from '/assets/footer/Group 233.png';
import pin from '/assets/footer/Group 234.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';

function Footer() {
  return (
    <footer className='mt-4' style={{ borderTop: "1px solid #E0DFDE" }}>
      <div className='container py-4'>
        <div className='row'>

          <div className='col-md-3 mb-4'>
            <p className='small'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries....
            </p>
            <div className='d-flex gap-2 mt-2'>
              <img src={fb} alt='Facebook' width={30} className='img-fuild' />
              <img src={twitter} alt='Twitter' width={30} className='img-fuild' />
              <img src={insta} alt='Instagram' width={30} className='img-fuild' />
              <img src={linkedIn} alt='LinkedIn' width={30} className='img-fuild' />
              <img src={pin} alt='Pinterest' width={30} className='img-fuild' />
            </div>
          </div>

          <div className='col-md-3 mb-4'>
            <h5 className='text-danger mb-3'>ONLINE SHOPPING</h5>
            <p>Men’s T-Shirts</p>
            <p>Women’s Wear</p>
            <p>Winter Collections</p>
            <p>Hooded T-Shirts</p>
            <p>Streetwear Collections</p>
          </div>

          <div className='col-md-3 mb-4'>
            <h5 className='text-danger mb-3'>CUSTOMER POLICY</h5>
            <p>About Us</p>
            <p>Terms & Conditions</p>
            <p>Shipping & Delivery</p>
            <p>Cancellation and Refund</p>
            <p>Contact Us</p>
          </div>

          <div className='col-md-3 mb-4'>
            <h5 className='text-danger mb-3'>STORE INFORMATION</h5>
            <p>
              <FontAwesomeIcon icon={faLocationDot} className='me-2' />
              Lorem Ipsum is simply dummy text.
            </p>
            <p>
              <FontAwesomeIcon icon={faPhone} className='me-2' />
              Call Us: 1234567890
            </p>
            <p>
              <FontAwesomeIcon icon={faEnvelope} className='me-2' />
              Email Us: info@yourmail.com
            </p>
          </div>

        </div>
       
      </div>
       <div className='bg-dark text-light py-2 text-center'>
          <p>©2022-23 Powered By dummy team</p>
        </div>
    </footer>
  );
}

export default Footer;
